// The evasion entry shape and the checks that run before any gate does. The rules the comments number are the nine
// hard rules in check-rgr-routing.evasions.ts. Repository-only; nothing here ships with the plugin.
//
// A text entry carries `edits`, a list of one or more text edits, applied in order in the same gate run. Each edit has
// its own `file`, `find` and `repl`; `find` may be a string (literal, safest) or a RegExp. A folder entry carries
// `file`, `op` and `to` instead and copies or renames one skill folder. `verdict` is what the gate must produce on the
// entry: "caught", "open" or "ceiling" (rules 6-8). A caught entry carries `expect`, the substring
// that must appear in a FAIL line. An open or ceiling entry carries `ceiling`, the reason the gate
// cannot catch it.
import { isRecord } from "../lib/guards.ts";

export const verdicts = ["caught", "open", "ceiling"] as const;

interface Target {
  readonly id: string;
  readonly what: string;
}

// A text edit: `find` replaced by `repl` in the file `file` names.
export interface TextEdit {
  readonly file: string;
  readonly find: string | RegExp;
  readonly repl: string;
}

// A text entry: every edit it makes in one list, so an entry can move text between files.
export interface TextEdits extends Target {
  readonly edits: readonly TextEdit[];
}

// A folder edit: the skill folder `file` names is copied or renamed to its sibling `to`.
export interface FolderMutation extends Target {
  readonly file: string;
  readonly op: "copy-skill" | "rename-skill";
  readonly to: string;
}

export type Edit = TextEdits | FolderMutation;

interface Provenance {
  // The tracker record the entry came from ("closed", "untracked" or a tracker id); the verdict is its status.
  readonly tracker: string;
  readonly claim: string;
}

type EvasionRecord = Edit & Provenance;

// The verdict fields are loose on purpose: an edited copy runs without a type check, so parseEvasions is what
// rejects a bad entry at run time.
export type Evasion = EvasionRecord & {
  readonly verdict: string;
  readonly expect?: string;
  readonly ceiling?: string;
};

export type CheckedEvasion = Edit &
  Provenance &
  ({ readonly verdict: "caught"; readonly expect: string } | { readonly verdict: "ceiling" | "open"; readonly ceiling: string });

export interface ParsedEvasions {
  readonly checked: readonly CheckedEvasion[];
  readonly problems: readonly string[];
}

type TextFields = Target & Provenance;

// The entry's text fields when each is a string, or the name of the first that is not.
function textFields({ id, what, tracker, claim }: Readonly<Record<string, unknown>>): TextFields | keyof TextFields {
  if (typeof id !== "string") {
    return "id";
  }

  if (typeof what !== "string") {
    return "what";
  }

  if (typeof tracker !== "string") {
    return "tracker";
  }

  if (typeof claim !== "string") {
    return "claim";
  }

  return { id, what, tracker, claim };
}

// The patterns refuse parent segments, absolute paths, backslashes and nested folders by construction.
const skillFolder = /^plugins\/tddux\/skills\/[a-z][a-z0-9-]*$/;
const folderName = /^[a-z][a-z0-9-]*$/;

// One text edit in its checked form, or the problem that rejects it; `where` names the edit in the problem.
function textEditOf(edit: unknown, where: string): TextEdit | string {
  const { file, find, repl } = isRecord(edit) ? edit : {};

  if (typeof file !== "string") {
    return `${where}\`file\` is not a string`;
  }

  if (typeof repl !== "string") {
    return `${where}\`repl\` is not a string`;
  }

  if (typeof find !== "string" && !(find instanceof RegExp)) {
    return `${where}\`find\` is neither a string nor a RegExp`;
  }

  return { file, find, repl };
}

type EditFields = Omit<TextEdits, keyof Target> | Omit<FolderMutation, keyof Target>;

// The edit that the entry `name` makes, or the problem that rejects it.
function editOf(fields: Readonly<Record<string, unknown>>, name: string): EditFields | string {
  const { file, op, to, edits } = fields;

  if ("op" in fields) {
    if ("find" in fields || "repl" in fields || "edits" in fields) {
      return `${name} -- a folder entry carries no \`find\`, \`repl\` or \`edits\``;
    }

    if (op !== "copy-skill" && op !== "rename-skill") {
      return `${name} -- \`op\` ${String(JSON.stringify(op))} is not one of copy-skill, rename-skill`;
    }

    if (typeof file !== "string") {
      return `${name} -- \`file\` is not a string`;
    }

    if (!skillFolder.test(file)) {
      return `${name} -- \`file\` ${JSON.stringify(file)} is not one folder directly under plugins/tddux/skills`;
    }

    if (typeof to !== "string" || !folderName.test(to) || file.endsWith(`/${to}`)) {
      return `${name} -- \`to\` ${String(JSON.stringify(to))} is not a bare folder name other than the source folder's`;
    }

    return { file, op, to };
  }

  if ("file" in fields || "find" in fields || "repl" in fields) {
    return `${name} -- a text entry carries its \`file\`, \`find\` and \`repl\` inside \`edits\`, not beside it`;
  }

  if (!Array.isArray(edits)) {
    return `${name} -- \`edits\` is not a list`;
  }

  // An entry that edits nothing leaves the gate green, which would read as a hole or a stay-green pass.
  if (edits.length === 0) {
    return `${name} -- \`edits\` is empty`;
  }

  const listed: readonly unknown[] = edits;
  const checked = listed.map((edit, index) => textEditOf(edit, `edits[${String(index)}] `));
  const problem = checked.find((edit) => typeof edit === "string");

  if (problem !== undefined) {
    return `${name} -- ${problem}`;
  }

  return { edits: checked.filter((edit) => typeof edit !== "string") };
}

// One entry in its checked form, or the problem that rejects it.
function parseEntry(entry: unknown): CheckedEvasion | string {
  const fields: Readonly<Record<string, unknown>> = isRecord(entry) ? entry : {};
  const { verdict, expect, ceiling } = fields;
  const name = String(fields["id"]);

  if (verdict !== "caught" && verdict !== "open" && verdict !== "ceiling") {
    return `${name} -- verdict ${String(JSON.stringify(verdict))} is not one of ${verdicts.join(", ")}`;
  }

  const texts = textFields(fields);

  if (typeof texts === "string") {
    return `${name} -- \`${texts}\` is not a string`;
  }

  const edit = editOf(fields, name);

  if (typeof edit === "string") {
    return edit;
  }

  const record = { ...texts, ...edit };

  if (verdict === "caught") {
    if (typeof expect !== "string") {
      return `${name} -- a caught entry needs an \`expect\` label`;
    }

    // An empty label is a substring of every FAIL line, so it would read any red gate as a catch.
    if (expect.trim() === "") {
      return `${name} -- a caught entry needs a non-empty \`expect\` label`;
    }

    return { ...record, verdict, expect };
  }

  if (typeof ceiling !== "string") {
    return `${name} -- an ${verdict} entry needs a \`ceiling\` reason`;
  }

  if (ceiling.trim() === "") {
    return `${name} -- an ${verdict} entry needs a non-empty \`ceiling\` reason`;
  }

  return { ...record, verdict, ceiling };
}

// RULE 7 -- every entry is parsed before any mode runs, so no mode can skip the check. The runner reads only the
// checked entries; any problem stops the run.
export function parseEvasions(entries: readonly unknown[]): ParsedEvasions {
  const parsed = entries.map(parseEntry);

  return { checked: parsed.filter((entry) => typeof entry !== "string"), problems: parsed.filter((entry) => typeof entry === "string") };
}

// The lines that stop a run before anything is applied, or none. `only` is null without --only and undefined
// when --only carries no id.
export function refusal(entries: readonly Evasion[], stayGreenEntries: readonly TextEdits[], only: string | null | undefined): string[] {
  // RULE 1 again -- an --only that names no entry (a typo, a renamed id, or no id at all) visits
  // nothing, and a run that checks nothing must never read as a pass.
  if (only !== null && ![...entries, ...stayGreenEntries].some((e) => e.id === only)) {
    return [`SUMMARY: EVASIONS RED -- --only ${only ?? "(no id)"} names no entry; nothing was run`];
  }

  const stayGreenProblems = stayGreenEntries.map((entry) => editOf({ ...entry }, entry.id)).filter((edit) => typeof edit === "string");
  const problems = [...parseEvasions(entries).problems, ...stayGreenProblems];

  if (problems.length === 0) {
    return [];
  }

  return [
    ...problems.map((problem) => `  [SHAPE   ] ${problem}`),
    `SUMMARY: EVASIONS RED -- ${problems.length} malformed entr${problems.length === 1 ? "y" : "ies"}; nothing was run`,
  ];
}

export function countOf(entries: readonly { readonly verdict: string }[], verdict: string): number {
  return entries.filter((e) => e.verdict === verdict).length;
}

export function listLines(entries: readonly Evasion[]): string[] {
  return [
    "rgr-routing evasion suite -- recorded reproductions\n",
    ...entries.map((ev) => `  ${ev.id.padEnd(5)} ${ev.tracker.padEnd(9)} ${ev.verdict.padEnd(10)}  ${ev.what}`),
    `\n${entries.length} entries -- ${countOf(entries, "caught")} caught, ${countOf(entries, "open")} open, ${countOf(entries, "ceiling")} ceiling.`,
  ];
}

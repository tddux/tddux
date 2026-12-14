// The reverse coverage check: every sentence in a routing branch that names a destination is covered by a registered
// ask class, or is a listed role sentence. It reads the parsed branches of each surface the drift rule guards, and the
// seam, never the raw section. Repository-only; nothing here ships with the plugin.
import { type ReportLine, row, text } from "../lib/report.ts";
import { covers } from "../lib/routing/case-routing.ts";
import { destinationsIn } from "../lib/routing/destinations.ts";
import { flatten, sentenceChunks } from "../lib/routing/regions.ts";
import { type GateContext, parsedOf } from "./context.ts";
import { askClasses, omits, sourceSurface } from "./drift.ts";

// Whole sentences, flattened, measured on the shipped text, that name a destination to state what a step or skill is
// rather than to route an ask. A Map, as `omits` is, so a surface id that is an Object.prototype key reads nothing.
export const roleSentences: ReadonlyMap<string, readonly string[]> = new Map<string, readonly string[]>([
  [
    "red-narrative",
    [
      "The red step (choose and write the next failing test) is tddux-red.",
      "Making that failing test pass by changing behavior is the green / transformation step (tddux-tpp).",
    ],
  ],
  [
    "refactor-narrative",
    [
      "tddux-refactor owns the refactor step: improving the structure or readability of code without changing what it does.",
      "Its two siblings own the neighboring steps -- tddux-tpp the green / transformation step (changing behavior so that a failing test passes), tddux-red the red step (deciding and writing the next failing test).",
    ],
  ],
  [
    "tpp-narrative",
    [
      "tddux-tpp does the green / transformation step: turning a failing (red) test green by changing behavior.",
      "Deciding and writing the next failing (red) test is the red step (tddux-red).",
    ],
  ],
  [
    "laws-classify",
    [
      "- Law 3 -- the tddux-tpp handoff: write only as much production code as it takes to pass the one failing test.",
      "That is the green step, and it is tddux-tpp's job, not this skill's.",
      "tddux-red confirms the red bar fails for the right reason and hands the failing test forward; tddux-tpp then chooses the minimal transformation that turns it green.",
    ],
  ],
]);

const prefix = "[cls-05] ask-class coverage --";

const label = (surfaceId: string): string => `${prefix} ${surfaceId}`;

const shownWords = 8;

// The flattened text's first eight words, with " ..." when more follow.
export const firstWords = (text: string): string => {
  const words = flatten(text).split(" ");

  return words.length > shownWords ? `${words.slice(0, shownWords).join(" ")} ...` : words.join(" ");
};

export type SentenceRead = { readonly ok: true; readonly sentences: readonly string[] } | { readonly ok: false; readonly why: string };

// The flattened sentences of the surface's parsed branches, never its raw section; a surface that is not declared or
// does not parse is a reason to fail, never an empty list.
export function branchSentences(context: GateContext, surfaceId: string): SentenceRead {
  const surface = context.routerSurfaces.find((s) => s.id === surfaceId);

  if (surface === undefined) {
    return { ok: false, why: `the surface ${surfaceId} is not declared` };
  }

  const parsed = parsedOf(context, surface);

  if (!parsed.ok) {
    return { ok: false, why: `${surface.file}: ${parsed.why}` };
  }

  return {
    ok: true,
    sentences: parsed.branches.flatMap((branch) => sentenceChunks(branch.conditionText).map((chunk) => flatten(chunk.text))),
  };
}

// UNCOVERED: a destination sentence no class covers and the ledger does not list. STALE: a listed sentence that
// matches no such sentence on its surface.
function surfaceRow(context: GateContext, surfaceId: string, ledger: ReadonlyMap<string, readonly string[]>): ReportLine {
  const read = branchSentences(context, surfaceId);

  if (!read.ok) {
    return row(false, label(surfaceId), read.why);
  }

  const sentences = read.sentences.filter((sentence) => destinationsIn(sentence).length > 0);
  const listed = ledger.get(surfaceId) ?? [];
  const unclassed = sentences.filter((sentence) => !askClasses.some((askClass) => covers({ conditionText: sentence }, askClass)));
  const findings = [
    ...unclassed.filter((sentence) => !listed.includes(sentence)).map((sentence) => `UNCOVERED "${firstWords(sentence)}"`),
    ...listed.filter((sentence) => !unclassed.includes(sentence)).map((sentence) => `STALE "${firstWords(sentence)}"`),
  ];

  return findings.length === 0
    ? row(true, label(surfaceId), `${String(sentences.length)} destination sentences, ${String(listed.length)} role sentences`)
    : row(false, label(surfaceId), findings.join("; "));
}

export function askCoverage(context: GateContext, ledger: ReadonlyMap<string, readonly string[]> = roleSentences): ReportLine[] {
  const checked = [...omits.keys(), sourceSurface];
  const unread = [...ledger.keys()].filter((surfaceId) => !checked.includes(surfaceId));

  return [
    text(`${prefix} every sentence naming a destination is covered by a registered ask class or is a listed role sentence`),
    ...checked.map((surfaceId) => surfaceRow(context, surfaceId, ledger)),
    ...unread.map((surfaceId) => row(false, label(surfaceId), "the role-sentence ledger names a surface this check does not read")),
    text(""),
  ];
}

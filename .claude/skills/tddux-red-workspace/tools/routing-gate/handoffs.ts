// Each skill hands off only along an allowed edge: forward to the next skill in the loop (tddux-red to tddux-green,
// tddux-green to tddux-refactor, tddux-refactor to tddux-red), and back from tddux-green to tddux-red or tddux-refactor.
// Repository-only; nothing here ships with the plugin.
//
// The rule reads two phrase shapes, each checked against the edges of its own kind: forward, "hand off forward to
// <slug>" or "hands forward to <slug>"; hand-back, "hand back to <slug>" or "hands it back to <slug>". A handoff
// worded any other way is not read. Every handoff found in the skill's folder, references included, must follow an
// allowed edge; the floors count the skill's SKILL.md only, so moving a required handoff into a reference fails.
import { flatten } from "../lib/routing/regions.ts";
import { skillNames } from "../lib/routing/surfaces.ts";
import { type ReportLine, row, text } from "../lib/report.ts";
import { type GateContext, skillFile } from "./context.ts";

export type EdgeKind = "forward" | "handback";

type SkillName = (typeof skillNames)[number];

export interface Edge {
  readonly from: SkillName;
  readonly to: SkillName;
  readonly kind: EdgeKind;
}

export const allowedEdges: readonly Edge[] = [
  { from: "tddux-red", to: "tddux-green", kind: "forward" },
  { from: "tddux-green", to: "tddux-refactor", kind: "forward" },
  { from: "tddux-refactor", to: "tddux-red", kind: "forward" },
  { from: "tddux-green", to: "tddux-red", kind: "handback" },
  { from: "tddux-green", to: "tddux-refactor", kind: "handback" },
];

const targetsOf = (skill: SkillName, kind: EdgeKind): SkillName[] =>
  allowedEdges.filter((edge) => edge.from === skill && edge.kind === kind).map((edge) => edge.to);

// The handoffs of each kind each SKILL.md carried when measured on the shipped tree. More is fine; fewer fails, so
// deleting or rewording a handoff a skill has today turns the row red. A floor counts phrase occurrences, not
// targets: tddux-green's three hand-backs to tddux-red (an impasse, a contradicted expectation, a preparation) are
// three sentences, so merging two of them into one turns its row red. The report detail names each target once.
const floors: Readonly<Record<EdgeKind, Readonly<Record<SkillName, number>>>> = {
  forward: { "tddux-red": 1, "tddux-green": 0, "tddux-refactor": 0 },
  handback: { "tddux-red": 0, "tddux-green": 3, "tddux-refactor": 0 },
};

export const handoffFloor = floors.forward;

export const handbackFloor = floors.handback;

// A slug may sit inside code, emphasis or link markup: backticks, asterisks, underscores or an opening bracket before
// it are skipped.
const phrases: Readonly<Record<EdgeKind, RegExp>> = {
  forward: /\bhands? (?:off )?forward to [`*_[]*(tddux-[a-z]+)/gi,
  handback: /\bhands? (?:it )?back to [`*_[]*(tddux-[a-z]+)/gi,
};

// How each kind's rows word the handoff, its count and its absence.
const wording: Readonly<Record<EdgeKind, { readonly verb: string; readonly noun: string; readonly rule: string }>> = {
  forward: { verb: "hands forward to", noun: "forward handoff", rule: "each skill hands forward to the next skill in the loop" },
  handback: { verb: "hands back to", noun: "hand-back", rule: "each skill hands back only along an allowed hand-back edge" },
};

// The slug each match of `phrase` in `text` names, in order, lowercased, read over whitespace-flattened text.
const slugsIn = (phrase: RegExp, text: string): string[] => [...flatten(text).matchAll(phrase)].map((m) => String(m[1]).toLowerCase());

export const forwardHandoffsIn = (text: string): string[] => slugsIn(phrases.forward, text);

export const handBacksIn = (text: string): string[] => slugsIn(phrases.handback, text);

// The slugs in every Markdown file in the skill's folder, its SKILL.md and its references alike, in path order. Each
// file is read on its own, so a phrase never spans two files.
const skillSlugs = (phrase: RegExp, context: GateContext, skill: SkillName): string[] =>
  [...context.markdown].filter(([rel]) => rel.startsWith(`plugins/tddux/skills/${skill}/`)).flatMap(([, body]) => slugsIn(phrase, body));

function detail(kind: EdgeKind, found: readonly string[], allowed: readonly string[], floor: number, counted: number): string {
  const { verb, noun } = wording[kind];

  if (counted < floor) {
    return `${String(counted)} ${noun}(s) found in SKILL.md; floor ${String(floor)}`;
  }

  if (found.length === 0) {
    return `no ${noun} carried today (floor 0), so nothing to hold`;
  }

  const listed = `${verb} [${[...new Set(found)].join(", ")}]`;

  if (found.every((slug) => allowed.includes(slug))) {
    return listed;
  }

  return allowed.length === 0 ? `${listed}; allowed none` : `${listed}; allowed only [${allowed.join(", ")}]`;
}

function handoffRows(kind: EdgeKind, context: GateContext): ReportLine[] {
  const { noun, rule } = wording[kind];
  const label = `[cls-01] ${noun}`;

  return [
    text(`${label} -- ${rule}`),
    ...skillNames.map((skill) => {
      // An unread SKILL.md would otherwise pass at floor 0 whatever the skill says.
      const skillMd = context.markdown.get(skillFile(skill));

      if (!skillMd) {
        return row(false, `${label} -- ${skill}`, `${skillFile(skill)} cannot be read`);
      }

      const allowed: readonly string[] = targetsOf(skill, kind);
      const floor = floors[kind][skill];
      const found = skillSlugs(phrases[kind], context, skill);
      const counted = slugsIn(phrases[kind], skillMd).length;
      const pass = found.every((slug) => allowed.includes(slug)) && counted >= floor;

      return row(pass, `${label} -- ${skill}`, detail(kind, found, allowed, floor, counted));
    }),
    text(""),
  ];
}

export const forwardHandoffs = (context: GateContext): ReportLine[] => handoffRows("forward", context);

export const handBacks = (context: GateContext): ReportLine[] => handoffRows("handback", context);

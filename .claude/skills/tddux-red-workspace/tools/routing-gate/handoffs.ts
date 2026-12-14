// Each skill hands off only along an allowed edge: forward to the next skill in the loop (tddux-red to tddux-tpp,
// tddux-tpp to tddux-refactor, tddux-refactor to tddux-red), and back from tddux-tpp to tddux-red or tddux-refactor.
// Repository-only; nothing here ships with the plugin.
//
// The rule reads two phrase shapes, each checked against the edges of its own kind: forward, "hand off forward to
// <slug>" or "hands forward to <slug>"; hand-back, "hand back to <slug>" or "hands it back to <slug>". A handoff
// worded any other way is not read.
import { flatten } from "../lib/routing/regions.ts";
import { skillNames } from "../lib/routing/surfaces.ts";
import { type ReportLine, row, text } from "../lib/report.ts";
import { type GateContext, skillFile, textOf } from "./context.ts";

export type EdgeKind = "forward" | "handback";

export interface Edge {
  readonly from: (typeof skillNames)[number];
  readonly to: (typeof skillNames)[number];
  readonly kind: EdgeKind;
}

export const allowedEdges: readonly Edge[] = [
  { from: "tddux-red", to: "tddux-tpp", kind: "forward" },
  { from: "tddux-tpp", to: "tddux-refactor", kind: "forward" },
  { from: "tddux-refactor", to: "tddux-red", kind: "forward" },
  { from: "tddux-tpp", to: "tddux-red", kind: "handback" },
  { from: "tddux-tpp", to: "tddux-refactor", kind: "handback" },
];

const targetsOf = (skill: (typeof skillNames)[number], kind: EdgeKind): string[] =>
  allowedEdges.filter((edge) => edge.from === skill && edge.kind === kind).map((edge) => edge.to);

// The forward handoffs each SKILL.md carried when measured on the shipped tree. More is fine; fewer fails, so deleting
// or rewording a handoff a skill has today turns the row red.
export const handoffFloor: Readonly<Record<(typeof skillNames)[number], number>> = {
  "tddux-red": 1,
  "tddux-tpp": 0,
  "tddux-refactor": 0,
};

// The hand-backs each SKILL.md carried when measured on the shipped tree. More is fine; fewer fails, so deleting or
// rewording a hand-back a skill has today turns the row red.
export const handbackFloor: Readonly<Record<(typeof skillNames)[number], number>> = {
  "tddux-red": 0,
  "tddux-tpp": 1,
  "tddux-refactor": 0,
};

const forwardHandoffRe = /\bhands? (?:off )?forward to (tddux-[a-z]+)/gi;

const handBackRe = /\bhands? (?:it )?back to (tddux-[a-z]+)/gi;

// The slug each match of `phrase` in `text` names, in order, lowercased, read over whitespace-flattened text.
const slugsIn = (phrase: RegExp, text: string): string[] => [...flatten(text).matchAll(phrase)].map((m) => String(m[1]).toLowerCase());

export const forwardHandoffsIn = (text: string): string[] => slugsIn(forwardHandoffRe, text);

export const handBacksIn = (text: string): string[] => slugsIn(handBackRe, text);

function handoffDetail(found: readonly string[], wrong: readonly string[], expected: string, floor: number): string {
  if (found.length < floor) {
    return `${String(found.length)} forward handoff(s) found; floor ${String(floor)}`;
  }

  if (found.length === 0) {
    return "no forward handoff carried today (floor 0), so nothing to hold";
  }

  return wrong.length === 0 ? `hands forward to [${found.join(", ")}]` : `hands forward to [${found.join(", ")}]; expected only ${expected}`;
}

export function forwardHandoffs(context: GateContext): ReportLine[] {
  return [
    text("[cls-01] forward handoff -- each skill hands forward to the next skill in the loop"),
    ...skillNames.map((skill) => {
      const expected = targetsOf(skill, "forward");
      const floor = handoffFloor[skill];
      const found = forwardHandoffsIn(textOf(context, skillFile(skill)));
      const wrong = found.filter((slug) => !expected.includes(slug));

      return row(wrong.length === 0 && found.length >= floor, `[cls-01] forward handoff -- ${skill}`, handoffDetail(found, wrong, expected.join(", "), floor));
    }),
    text(""),
  ];
}

function handBackDetail(found: readonly string[], wrong: readonly string[], allowed: readonly string[], floor: number): string {
  if (found.length < floor) {
    return `${String(found.length)} hand-back(s) found; floor ${String(floor)}`;
  }

  if (found.length === 0) {
    return "no hand-back carried today (floor 0), so nothing to hold";
  }

  const detail = `hands back to [${found.join(", ")}]`;

  if (wrong.length === 0) {
    return detail;
  }

  return allowed.length === 0 ? `${detail}; allowed none` : `${detail}; allowed only [${allowed.join(", ")}]`;
}

export function handBacks(context: GateContext): ReportLine[] {
  return [
    text("[cls-01] hand-back -- each skill hands back only along an allowed hand-back edge"),
    ...skillNames.map((skill) => {
      const allowed = targetsOf(skill, "handback");
      const found = handBacksIn(textOf(context, skillFile(skill)));
      const wrong = found.filter((slug) => !allowed.includes(slug));
      const floor = handbackFloor[skill];

      return row(wrong.length === 0 && found.length >= floor, `[cls-01] hand-back -- ${skill}`, handBackDetail(found, wrong, allowed, floor));
    }),
    text(""),
  ];
}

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

const shownWords = 8;

// The flattened text's first eight words, with " ..." when more follow.
export const firstWords = (text: string): string => {
  const words = flatten(text).split(" ");

  return words.length > shownWords ? `${words.slice(0, shownWords).join(" ")} ...` : words.join(" ");
};

function destinationSentences(context: GateContext, surfaceId: string): string[] {
  const surface = context.routerSurfaces.find((s) => s.id === surfaceId);
  const parsed = surface === undefined ? undefined : parsedOf(context, surface);
  const branches = parsed?.ok ? parsed.branches : [];

  return branches.flatMap((branch) => sentenceChunks(branch.conditionText).map((chunk) => flatten(chunk.text))).filter((sentence) => destinationsIn(sentence).length > 0);
}

// UNCOVERED: a destination sentence no class covers and the ledger does not list. STALE: a listed sentence that
// matches no such sentence on its surface.
function surfaceRow(context: GateContext, surfaceId: string, ledger: ReadonlyMap<string, readonly string[]>): ReportLine {
  const sentences = destinationSentences(context, surfaceId);
  const listed = ledger.get(surfaceId) ?? [];
  const unclassed = sentences.filter((sentence) => !askClasses.some((askClass) => covers({ conditionText: sentence }, askClass)));
  const findings = [
    ...unclassed.filter((sentence) => !listed.includes(sentence)).map((sentence) => `UNCOVERED "${firstWords(sentence)}"`),
    ...listed.filter((sentence) => !unclassed.includes(sentence)).map((sentence) => `STALE "${firstWords(sentence)}"`),
  ];
  const label = `${prefix} ${surfaceId}`;

  return findings.length === 0
    ? row(true, label, `${String(sentences.length)} destination sentences, ${String(listed.length)} role sentences`)
    : row(false, label, findings.join("; "));
}

export function askCoverage(context: GateContext, ledger: ReadonlyMap<string, readonly string[]> = roleSentences): ReportLine[] {
  return [
    text(`${prefix} every sentence naming a destination is covered by a registered ask class or is a listed role sentence`),
    ...[...omits.keys(), sourceSurface].map((surfaceId) => surfaceRow(context, surfaceId, ledger)),
    text(""),
  ];
}

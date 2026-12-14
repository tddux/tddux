// The reverse coverage check: every sentence in a routing branch that routes to a destination -- by naming it, by
// "is (x)", or as part of its branch -- is covered by a registered ask class that the seam routes to exactly that
// destination, or is a listed role sentence. It reads the parsed branches of each surface the drift rule guards, and
// the seam, never the raw section. A catch-all that holds a class token and names that class's owner still passes.
// Repository-only; nothing here ships with the plugin.
import { type ReportLine, row, text } from "../lib/report.ts";
import { isUnresolved, routeOf, type RoutingBranch } from "../lib/routing/branches.ts";
import { covers } from "../lib/routing/case-routing.ts";
import { firstWords, sentenceChunks } from "../lib/routing/regions.ts";
import { type AskClass, askClasses, classOwner, classSurfaces, roleSentences, sourceSurface } from "./ask-classes.ts";
import { type GateContext, surfaceBranches } from "./context.ts";

const prefix = "[cls-05] ask-class coverage --";

const label = (surfaceId: string): string => `${prefix} ${surfaceId}`;

// Each class's owner on the seam, the skills joined with ">"; a class the seam does not route has none. An unread
// seam routes nothing, so every destination sentence is uncovered and the seam's own row gives the reason.
function seamOwners(context: GateContext, classes: readonly AskClass[]): ReadonlyMap<string, string> {
  const seam = surfaceBranches(context, sourceSurface);
  const branches = seam.ok ? seam.branches : [];

  return new Map(
    classes.flatMap((askClass) => {
      const route = classOwner(branches, askClass);

      return route === null || isUnresolved(route) ? [] : [[askClass.id, route.owner] as const];
    }),
  );
}

// A sentence is covered by a class whose tokens it holds and whose seam owner is exactly where the sentence routes.
const coveredBy = (sentence: string, owner: string | null, classes: readonly AskClass[], owners: ReadonlyMap<string, string>): boolean =>
  classes.some((askClass) => covers({ conditionText: sentence }, askClass) && owners.get(askClass.id) === owner);

interface RoutedSentence {
  readonly sentence: string;
  // null for a lettered reference routeOf cannot resolve: it routes, but nowhere a class can own.
  readonly owner: string | null;
}

// Each sentence of the surface's parsed branches that routes, with where it routes, as `routeOf` resolves it.
function routedSentences(branches: readonly RoutingBranch[]): RoutedSentence[] {
  return branches.flatMap((branch) =>
    sentenceChunks(branch.conditionText).flatMap((chunk): RoutedSentence[] => {
      const route = routeOf(branches, branch, chunk.text);

      if (isUnresolved(route)) {
        return [{ sentence: chunk.text, owner: null }];
      }

      return route.owner === "" ? [] : [{ sentence: chunk.text, owner: route.owner }];
    }),
  );
}

// UNCOVERED: a destination sentence no class covers and the ledger does not list. STALE: a listed sentence that
// matches no such sentence on its surface.
function surfaceRow(
  context: GateContext,
  surfaceId: string,
  ledger: ReadonlyMap<string, readonly string[]>,
  classes: readonly AskClass[],
  owners: ReadonlyMap<string, string>,
): ReportLine {
  const read = surfaceBranches(context, surfaceId);

  if (!read.ok) {
    return row(false, label(surfaceId), read.why);
  }

  const sentences = routedSentences(read.branches);
  const listed = ledger.get(surfaceId) ?? [];
  const unclassed = sentences.filter(({ sentence, owner }) => !coveredBy(sentence, owner, classes, owners)).map(({ sentence }) => sentence);
  const findings = [
    ...unclassed.filter((sentence) => !listed.includes(sentence)).map((sentence) => `UNCOVERED "${firstWords(sentence)}"`),
    ...listed.filter((sentence) => !unclassed.includes(sentence)).map((sentence) => `STALE "${firstWords(sentence)}"`),
  ];

  return findings.length === 0
    ? row(true, label(surfaceId), `${String(sentences.length)} destination sentences, ${String(listed.length)} role sentences`)
    : row(false, label(surfaceId), findings.join("; "));
}

export function askCoverage(
  context: GateContext,
  ledger: ReadonlyMap<string, readonly string[]> = roleSentences,
  classes: readonly AskClass[] = askClasses,
): ReportLine[] {
  const unread = [...ledger.keys()].filter((surfaceId) => !classSurfaces.includes(surfaceId));
  const owners = seamOwners(context, classes);

  return [
    text(`${prefix} every branch sentence that routes to a destination is covered by a registered ask class or is a listed role sentence`),
    ...classSurfaces.map((surfaceId) => surfaceRow(context, surfaceId, ledger, classes, owners)),
    ...unread.map((surfaceId) => row(false, label(surfaceId), "the role-sentence ledger names a surface this check does not read")),
    text(""),
  ];
}

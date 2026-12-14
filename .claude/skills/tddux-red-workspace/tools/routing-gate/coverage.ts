// The reverse coverage check: every sentence in a routing branch that names a destination is covered by a registered
// ask class, or is a listed role sentence. It reads the parsed branches of each surface the drift rule guards, and the
// seam, never the raw section. Repository-only; nothing here ships with the plugin.
import { type ReportLine, row, text } from "../lib/report.ts";
import { covers } from "../lib/routing/case-routing.ts";
import { destinationsIn } from "../lib/routing/destinations.ts";
import { firstWords } from "../lib/routing/regions.ts";
import { type AskClass, askClasses, classSurfaces, roleSentences } from "./ask-classes.ts";
import { type GateContext, surfaceSentences } from "./context.ts";

const prefix = "[cls-05] ask-class coverage --";

const label = (surfaceId: string): string => `${prefix} ${surfaceId}`;

// UNCOVERED: a destination sentence no class covers and the ledger does not list. STALE: a listed sentence that
// matches no such sentence on its surface.
function surfaceRow(context: GateContext, surfaceId: string, ledger: ReadonlyMap<string, readonly string[]>, classes: readonly AskClass[]): ReportLine {
  const read = surfaceSentences(context, surfaceId);

  if (!read.ok) {
    return row(false, label(surfaceId), read.why);
  }

  const sentences = read.sentences.filter((sentence) => destinationsIn(sentence).length > 0);
  const listed = ledger.get(surfaceId) ?? [];
  const unclassed = sentences.filter((sentence) => !classes.some((askClass) => covers({ conditionText: sentence }, askClass)));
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

  return [
    text(`${prefix} every sentence naming a destination is covered by a registered ask class or is a listed role sentence`),
    ...classSurfaces.map((surfaceId) => surfaceRow(context, surfaceId, ledger, classes)),
    ...unread.map((surfaceId) => row(false, label(surfaceId), "the role-sentence ledger names a surface this check does not read")),
    text(""),
  ];
}

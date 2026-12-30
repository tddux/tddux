// The seam parts check: every part of the seam holds a registered ask class or is listed connecting text, so an ask
// the seam gains without a class is reported wherever it stands, beside a registered ask or behind "no" included. It
// reads the raw section, where the coverage rule reads only the sentences that route. A second ask still passes when it
// is joined by a word such as or, and, then, or put in parentheses. Repository-only; nothing here ships with the plugin.
import { type ReportLine, row, text } from "../lib/report.ts";
import { covers } from "../lib/routing/case-routing.ts";
import { firstWords, sentenceChunks } from "../lib/routing/regions.ts";
import { sectionBody } from "../lib/section-body.ts";
import { type AskClass, askClasses, connectingParts, sourceSurface } from "./ask-classes.ts";
import { type GateContext, textOf } from "./context.ts";

const prefix = "[cls-05] seam parts --";
const label = `${prefix} ${sourceSurface}`;

// The flattened sentences, split at a comma, semicolon or colon before a space, at a double hyphen between spaces and at
// a slash between words.
const partsOf = (section: string): string[] => sentenceChunks(section).flatMap((sentence) => sentence.text.split(/[,;:] | -- | \/ |\b\/\b/));

function seamRow(context: GateContext, classes: readonly AskClass[], listed: readonly string[]): ReportLine {
  const surface = context.surfaces.find(({ id }) => id === sourceSurface);
  const section = surface === undefined ? null : sectionBody(textOf(context, surface.file), surface.heading);

  if (section === null) {
    return row(false, label, "the seam section was not found: its surface, its file or its heading is gone");
  }

  const parts = partsOf(section);
  const unclassed = parts.filter((part) => !classes.some((askClass) => covers({ conditionText: part }, askClass)));
  const findings = [
    ...unclassed.filter((part) => !listed.includes(part)).map((part) => `UNREGISTERED "${firstWords(part)}"`),
    ...listed.filter((part) => !unclassed.includes(part)).map((part) => `STALE "${firstWords(part)}"`),
  ];

  return findings.length === 0
    ? row(true, label, `${String(parts.length)} parts, ${String(listed.length)} connecting`)
    : row(false, label, findings.join("; "));
}

export function seamParts(context: GateContext, classes: readonly AskClass[] = askClasses, listed: readonly string[] = connectingParts): ReportLine[] {
  return [text(`${prefix} every part of the seam holds a registered ask class or is listed connecting text`), seamRow(context, classes, listed), text("")];
}

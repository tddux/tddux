// The seam parts check: every part of the seam holds a registered ask class or is listed connecting text, so an ask
// the seam gains without a class is reported wherever it stands, beside a registered ask or behind "no" included. It
// reads all of step 1, its lead-in included, where the coverage rule reads only the sentences that route. A second ask
// still passes when it is joined by a word such as or, and, then, or put in parentheses. Repository-only; nothing here
// ships with the plugin.
import { type ReportLine, row, text } from "../lib/report.ts";
import { covers } from "../lib/routing/case-routing.ts";
import { firstWords, letteredChunks, sentenceChunks, step1LeadIn } from "../lib/routing/regions.ts";
import { sectionBody } from "../lib/section-body.ts";
import { type AskClass, askClasses, connectingParts, sourceSurface } from "./ask-classes.ts";
import { type GateContext, textOf } from "./context.ts";

const prefix = "[cls-05] seam parts --";
const label = `${prefix} ${sourceSurface}`;

// The flattened sentences, split at a comma, semicolon or colon before a space, at a double hyphen between spaces and at
// a slash between words.
const partsOf = (section: string): string[] => sentenceChunks(section).flatMap((sentence) => sentence.text.split(/[,;:] | -- | \/ |\b\/\b/));

// Step 1 as its lead-in and the text of each lettered branch, or null when it is absent.
function step1Texts(source: string, heading: string): readonly string[] | null {
  const body = sectionBody(source, heading);
  const leadIn = step1LeadIn(source, heading);

  return body === null || leadIn === null ? null : [leadIn, ...letteredChunks(body).map((chunk) => chunk.text)];
}

function seamRow(context: GateContext, classes: readonly AskClass[], listed: readonly string[]): ReportLine {
  const surface = context.surfaces.find(({ id }) => id === sourceSurface);
  const step1 = surface === undefined ? null : step1Texts(textOf(context, surface.file), surface.heading);

  if (step1 === null) {
    return row(false, label, "step 1 was not found: its surface, its file, its heading or its number is gone");
  }

  const parts = step1.flatMap(partsOf);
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

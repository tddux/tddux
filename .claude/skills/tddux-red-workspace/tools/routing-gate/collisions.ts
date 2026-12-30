// Ask-class token collisions: no class token sits inside another class's token, and no class token sits inside a seam
// sentence that only other classes cover. Repository-only; nothing here ships with the plugin.
import { type ReportLine, row, text } from "../lib/report.ts";
import { covers, holdsToken } from "../lib/routing/case-routing.ts";
import { firstWords, flatten } from "../lib/routing/regions.ts";
import { type AskClass, askClasses, sourceSurface } from "./ask-classes.ts";
import { type GateContext, surfaceSentences } from "./context.ts";

// The finding when the shorter token sits inside the longer one, ids sorted so the registry order cannot change it.
function tokenPair(first: AskClass, a: string, second: AskClass, b: string): string[] {
  // Stryker disable next-line EqualityOperator: tokens of equal length sit inside each other only when equal, and then either order gives the same finding
  const [inner, outer] = a.length <= b.length ? [a, b] : [b, a];

  return outer.includes(inner) ? [`${[first.id, second.id].toSorted().join(" and ")}: "${inner}" sits inside "${outer}"`] : [];
}

// A blank token is the ask-class registry check's to report, so it is never compared.
const tokensOf = (askClass: AskClass): string[] => askClass.matchTokens.map((token) => flatten(token).toLowerCase()).filter((token) => token !== "");

export function tokenCollisions(classes: readonly AskClass[]): string[] {
  return classes.flatMap((first, i) =>
    classes.slice(i + 1).flatMap((second) => tokensOf(first).flatMap((a) => tokensOf(second).flatMap((b) => tokenPair(first, a, second, b)))),
  );
}

// A class whose token sits in a sentence other classes cover, without covering it itself. A sentence no class covers
// is the reverse coverage check's to report. Only a class with more than one token can fire here: a one-token class
// whose token is in the sentence covers it.
function sentenceFindings(sentence: string, classes: readonly AskClass[]): string[] {
  const flat = flatten(sentence);
  const covering = classes.filter((askClass) => covers({ conditionText: flat }, askClass));

  if (covering.length === 0) {
    return [];
  }

  const coveredBy = covering.map(({ id }) => id).join(", ");

  return classes
    .filter((askClass) => !covering.includes(askClass))
    .flatMap((askClass) =>
      tokensOf(askClass)
        .filter((token) => holdsToken(flat, token))
        .map((token) => `${askClass.id} "${token}" in "${firstWords(flat)}" (covered by ${coveredBy})`),
    );
}

export function sentenceCollisions(sentences: readonly string[], classes: readonly AskClass[]): string[] {
  return sentences.flatMap((sentence) => sentenceFindings(sentence, classes));
}

const prefix = "[cls-05] token collision --";

const findingsRow = (name: string, findings: readonly string[], passDetail: string): ReportLine =>
  findings.length === 0 ? row(true, `${prefix} ${name}`, passDetail) : row(false, `${prefix} ${name}`, findings.join("; "));

export function askClassCollisions(context: GateContext, classes: readonly AskClass[] = askClasses): ReportLine[] {
  const read = surfaceSentences(context, sourceSurface);
  const seamName = `${sourceSurface} sentences`;

  return [
    text(`${prefix} no ask class claims another class's trigger words`),
    findingsRow("registry tokens", tokenCollisions(classes), `${String(classes.length)} classes, no token inside another`),
    read.ok
      ? findingsRow(seamName, sentenceCollisions(read.sentences, classes), `${String(read.sentences.length)} sentences, no class token inside a sentence other classes cover`)
      : row(false, `${prefix} ${seamName}`, read.why),
    text(""),
  ];
}

// The green kinds index of tddux-green (references/kinds.md) and its leaves, read for the tests that hold them to
// their contract. Repository-only; nothing here ships with the plugin.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { evalRepo } from './cases.ts';
import { fold, section } from './shipped-text.ts';

export const greenReferences = join(evalRepo(process.env), 'plugins', 'tddux', 'skills', 'tddux-green', 'references');

// What a kind's GREEN line names: its own move name, two moves joined by " + ", the move the step took, or no line.
export type KindMove =
  | { readonly form: 'named'; readonly name: string }
  | { readonly form: 'pair' }
  | { readonly form: 'taken'; readonly classified: boolean }
  | { readonly form: 'none' };

export interface KindRow {
  readonly kind: string;
  readonly cue: string;
  readonly move: KindMove;
  readonly leaf: string;
}

// The move cells kinds.md may hold besides one code span of lower-case words, the kind's own move name.
const fixedMoves: ReadonlyMap<string, KindMove> = new Map<string, KindMove>([
  ['`<move> + <move>`', { form: 'pair' }],
  ['the move taken', { form: 'taken', classified: true }],
  ['the move taken (not classified at step 4)', { form: 'taken', classified: false }],
  ['none: no GREEN line', { form: 'none' }],
]);

export function parseMove(cell: string): KindMove {
  const name = /^`([a-z]+(?: [a-z]+)*)`$/.exec(cell)?.[1];

  if (name !== undefined) {
    return { form: 'named', name };
  }

  const fixed = fixedMoves.get(cell);

  if (fixed === undefined) {
    throw new Error(`unknown move cell "${cell}" in kinds.md`);
  }

  return fixed;
}

// The index's rows below its header and separator.
export function parseKindRows(text: string): KindRow[] {
  return text
    .split(/\r?\n/)
    .filter((line) => line.startsWith('| '))
    .slice(2)
    .map((line) => {
      const cells = /^\| (.+?) \| (.+?) \| (.+?) \| \[[^\]]*\]\(([^)]+)\) \|$/.exec(line);

      if (cells === null) {
        throw new Error(`a kinds.md row not in the form kind | cue | move | [leaf](leaf): ${line}`);
      }

      return { kind: String(cells[1]), cue: String(cells[2]), move: parseMove(String(cells[3])), leaf: String(cells[4]) };
    });
}

export function kindsIndex(): string {
  return readFileSync(join(greenReferences, 'kinds.md'), 'utf8');
}

// Read on each call, so a missing index fails only the tests that read it.
export function kindRows(): KindRow[] {
  return parseKindRows(kindsIndex());
}

export function leafText(leaf: string): string {
  return readFileSync(join(greenReferences, leaf), 'utf8');
}

// The kinds' own move names, in row order.
export function namedMoves(rows: readonly KindRow[]): string[] {
  return rows.flatMap(({ move }) => (move.form === 'named' ? [move.name] : []));
}

// The paragraphs of tddux-green's "Doing the step" a kind leaf may name, each by the words that open it there.
const doingParagraphs: ReadonlyMap<string, string> = new Map([
  ['undo paragraph', 'Undoing a change means'],
  ['not-open paragraph', 'When step 4 finds the code not open to the change'],
  ['stop list', 'Stop and report instead of acting'],
  ['contradicted-expectation exception', 'One case is the exception'],
]);

// Each step, step part such as 7(a), and "Doing the step" paragraph the leaf names that the skill text does not have.
export function stepReferenceProblems(leaf: string, skill: string): string[] {
  const text = fold(leaf);
  const steps = new Map<string, string>();

  section(skill, '## Decision procedure')
    .split(/^(?=\d+\. )/m)
    .forEach((part) => {
      const number = /^(\d+)\. /.exec(part)?.[1];

      if (number !== undefined) {
        steps.set(number, part);
      }
    });

  const stepProblems = [...text.matchAll(/\bsteps?\s+(\d+)(\([a-z]\))?(?:\s+(?:to|or|and)\s+(\d+)(\([a-z]\))?)?/gi)].flatMap((match) =>
    [
      [match[1], match[2]],
      [match[3], match[4]],
    ].flatMap(([number, part]) => {
      if (number === undefined) {
        return [];
      }

      const step = steps.get(number);

      if (step === undefined) {
        return [`no step ${number}`];
      }

      return part === undefined || step.includes(part) ? [] : [`no step ${number}${part}`];
    }),
  );
  const doing = fold(section(skill, '## Doing the step'));
  const paragraphProblems = [...text.matchAll(/\bthe\s+([a-z]+(?:-[a-z]+)*\s+(?:paragraph|exception)|stop\s+list)\b/gi)].flatMap((match) => {
    const name = String(match[1]).toLowerCase();
    const opening = doingParagraphs.get(name);

    return opening !== undefined && doing.includes(opening) ? [] : [`no "${name}" in "Doing the step"`];
  });

  return [...stepProblems, ...paragraphProblems];
}

// The transformation names as transformations.md lists them, without number and parentheses.
export function transformationNames(): string[] {
  return [...readFileSync(join(greenReferences, 'transformations.md'), 'utf8').matchAll(/^\d+\. `\((.+?)\)`/gm)].map(([, name]) => String(name));
}

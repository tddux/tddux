// The green kinds index of tddux-green (references/kinds.md) and its leaves, read for the tests that hold them to
// their contract. Repository-only; nothing here ships with the plugin.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { fold, pluginRoot, repoRoot, section, steps } from './shipped-text.ts';

export const greenReferences = join(repoRoot, pluginRoot, 'skills', 'tddux-green', 'references');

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

function parseMove(cell: string): KindMove {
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

// A kind's slug, which names its eval cases: the leaf file name without `kind-` and `.md`.
export function kindSlug(row: KindRow): string {
  return row.leaf.replace(/^kind-/, '').replace(/\.md$/, '');
}

// The doing green-line grader's move: no digit anywhere and no parenthesis first, so a numbered move never passes.
const anyMove = String.raw`(?![\d(])(?:(?! -- )[^\n\d])+`;
// After the move: the test that passes, in the shell or the no-shell form, as the reply's last line.
const passesLast = String.raw` -- [^\n]+ passes[^\n]*\s*$`;

// The pattern a doing case's green-line grader takes for a kind's move, or null when the kind writes no GREEN line.
// The move taken is the doing suite's own pattern, which also refuses a deviation clause that chooses a numbered move.
export function kindGreenPattern(move: KindMove): string | null {
  if (move.form === 'named') {
    return `GREEN: ${move.name}${passesLast}`;
  }

  if (move.form === 'pair') {
    return String.raw`GREEN: ${anyMove} \+ ${anyMove}${passesLast}`;
  }

  return move.form === 'taken' ? String.raw`GREEN: (?![^\n]*deviation: chose(?:(?! because)[^\n])*\d)${anyMove}${passesLast}` : null;
}

// The paragraphs of tddux-green's "Doing the step" a kind leaf may name, each by the words that open it there.
const doingParagraphs: ReadonlyMap<string, string> = new Map([
  ['undo paragraph', 'Undoing a change means'],
  ['not-open paragraph', 'When step 4 finds the code not open to the change'],
  ['stop list', 'Stop and report instead of acting'],
  ['contradicted-expectation exception', 'One case is the exception'],
]);

// Every step a folded list after "step" or "steps" names, with its part letter in lower case if any: "steps 5 to 7"
// names 5, 6 and 7, and "steps 1, 2 and 6" names all three. The list is matched ignoring case, so it is read that way.
function namedSteps(list: string): Array<readonly [string, string | undefined]> {
  const found = [...list.matchAll(/(?:^| (to) |, | (?:or|and) )(\d+)(?:\(([a-z])\))?/gi)];

  return found.flatMap(([, to, digits, letter], index) => {
    const number = Number(digits);
    // The list opens with a number, so a " to " always has a match before it. A backward range gives a negative
    // length, which Array.from reads as none.
    const previous = Number(found[index - 1]?.[2]);
    const between = to === undefined ? [] : Array.from({ length: number - previous - 1 }, (_, offset) => [String(previous + 1 + offset), undefined] as const);

    return [...between, [String(number), letter?.toLowerCase()] as const];
  });
}

// Each step, step part such as 7(a), and "Doing the step" paragraph the leaf names that the skill text does not have. A
// part exists only as a sub-step marker: "(a)" and a space, right after a colon, semicolon or full stop, the full stop
// that ends the step's number included. The leaf is folded, so one space is the only separator its regexes need.
export function stepReferenceProblems(leaf: string, skill: string): string[] {
  const text = fold(leaf);
  const skillSteps = steps(skill);
  const lists = text.matchAll(/\bsteps? (\d+(?:\([a-z]\))?(?:(?:, | (?:to|or|and) )\d+(?:\([a-z]\))?)*)/gi);
  const stepProblems = [...lists].flatMap((match) =>
    namedSteps(String(match[1])).flatMap(([number, letter]) => {
      const step = skillSteps.get(number);

      if (step === undefined) {
        return [`no step ${number}`];
      }

      const marker = new RegExp(String.raw`[:;.]\s+\(${String(letter)}\)\s`);

      return letter === undefined || marker.test(fold(step)) ? [] : [`no step ${number}(${letter})`];
    }),
  );
  const doing = fold(section(skill, '## Doing the step'));
  const paragraphProblems = [...text.matchAll(/\bthe ([a-z]+(?:-[a-z]+)* (?:paragraph|exception)|stop list)\b/gi)].flatMap((match) => {
    const name = String(match[1]).toLowerCase();
    const opening = doingParagraphs.get(name);

    return opening !== undefined && doing.includes(opening) ? [] : [`no "${name}" in "Doing the step"`];
  });

  return [...stepProblems, ...paragraphProblems];
}

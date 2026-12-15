// The green kinds index of tddux-green (references/kinds.md) and its leaves, read for the tests that hold them to
// their contract. Repository-only; nothing here ships with the plugin.
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

import { evalRepo } from './cases.ts';

export const greenReferences = join(evalRepo(process.env), 'plugins', 'tddux', 'skills', 'tddux-green', 'references');

export interface KindRow {
  readonly kind: string;
  readonly cue: string;
  readonly move: string;
  readonly leaf: string;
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

      return { kind: String(cells[1]), cue: String(cells[2]), move: String(cells[3]), leaf: String(cells[4]) };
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

// A move cell that is one code span of lower-case words is the kind's own move name; any other cell is words.
export function namedMove(cell: string): string | undefined {
  return /^`([a-z]+(?: [a-z]+)*)`$/.exec(cell)?.[1];
}

// The transformation names as transformations.md lists them, without number and parentheses.
export function transformationNames(): string[] {
  return [...readFileSync(join(greenReferences, 'transformations.md'), 'utf8').matchAll(/^\d+\. `\((.+?)\)`/gm)].map(([, name]) => String(name));
}

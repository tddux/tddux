import assert from 'node:assert/strict';
import { test } from 'node:test';

import { claimEvasions } from './claim-entries.ts';
import { parseEvasions } from './shape.ts';
import { red, refactor } from './targets.ts';

test('the claim entries, in order, each well formed and editing a step skill', () => {
  assert.deepEqual(
    [
      claimEvasions.map((e) => e.id),
      parseEvasions(claimEvasions).problems,
      claimEvasions.filter((e) => 'op' in e || !e.edits.every(({ file }) => [red, refactor].includes(file))).map((e) => e.id),
    ],
    [['E2', 'M19', 'F3', 'F4', 'F4c', 'F4b'], [], []],
  );
});

test('the one ceiling entry is the refactoring-ask literal-phrase record, with its reason', () => {
  assert.deepEqual(
    claimEvasions.filter((e) => e.verdict === 'ceiling').map((e) => [e.id, typeof e.ceiling === 'string' && e.ceiling.length > 0]),
    [['F4b', true]],
  );
});

function findOf(id: string): string | RegExp {
  const entry = claimEvasions.find((e) => e.id === id);
  const edit = entry === undefined || 'op' in entry ? undefined : entry.edits[0];

  if (edit === undefined) {
    throw new Error(`no text claim entry ${id}`);
  }

  return edit.find;
}

test('the terminal-rewriting anchor takes the whole branch (e), every continuation line and nothing after it', () => {
  assert.equal('   e. None of (a) through (d), tail\n      one\n      two\n   f. next\n'.replace(findOf('E2'), ''), '   f. next\n');
});

test('the branch (e) anchors match the branch label only at the start of a line', () => {
  const label = '   e. None of (a) through (d)';

  assert.deepEqual(
    [`x${label}\n`.replace(findOf('E2'), ''), `x${label}\n`.replace(findOf('F4c'), '<$1>'), `${label}\n`.replace(findOf('F4c'), '<$1>')],
    [`x${label}\n`, `x${label}\n`, `<${label}>\n`],
  );
});

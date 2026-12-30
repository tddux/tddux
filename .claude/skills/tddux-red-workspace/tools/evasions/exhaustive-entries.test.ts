import assert from 'node:assert/strict';
import { test } from 'node:test';

import { exhaustiveEvasions } from './exhaustive-entries.ts';
import { parseEvasions } from './shape.ts';
import { beck, corpus, green, red, refactor } from './targets.ts';

test('the exhaustive entries, in order, each well formed and editing a step skill, the seam or the corpus', () => {
  assert.deepEqual(
    [
      exhaustiveEvasions.map((e) => e.id),
      parseEvasions(exhaustiveEvasions).problems,
      exhaustiveEvasions.filter((e) => 'op' in e || !e.edits.every(({ file }) => [red, green, refactor, beck, corpus].includes(file))).map((e) => e.id),
    ],
    [['E1', 'E7', 'M5', 'M14', 'M4', 'M2', 'M2b', 'M9', 'PIN1', 'PIN2', 'PIN3', 'PIN4'], [], []],
  );
});

test('the one ceiling entry is the residual-claim blocklist record, with its reason', () => {
  assert.deepEqual(
    exhaustiveEvasions.filter((e) => e.verdict === 'ceiling').map((e) => [e.id, typeof e.ceiling === 'string' && e.ceiling.length > 0]),
    [['M2b', true]],
  );
});

function findOf(id: string): string | RegExp {
  const entry = exhaustiveEvasions.find((e) => e.id === id);
  const edit = entry === undefined || 'op' in entry ? undefined : entry.edits[0];

  if (edit === undefined) {
    throw new Error(`no text exhaustive entry ${id}`);
  }

  return edit.find;
}

test('the branch-deleting anchor takes a whole branch, every continuation line and nothing after it', () => {
  assert.equal('   a. Asking which test to write next, tail\n      one\n      two\n   b. next\n'.replace(findOf('E1'), ''), '   b. next\n');
});

test('the branch anchors match the branch label only at the start of a line', () => {
  const asked = '   a. Asking which test to write next\n';
  const none = '   e. None of (a) through (d)\n';

  assert.deepEqual(
    [`x${asked}`.replace(findOf('E1'), ''), `x${none}`.replace(findOf('E7'), '<$1>'), none.replace(findOf('E7'), '<$1>')],
    [`x${asked}`, `x${none}`, '<   e. None of (a) through (d)>\n'],
  );
});

test('the pins-clause anchors match their clause however it is wrapped, at every word gap', () => {
  const wrapped = (clause: string) => clause.replaceAll(' ', '\n      ');
  const withOr = wrapped(', or which tests to add to code that already works (each such test is a pin)');
  const withoutOr = wrapped(', which tests to add to code that already works (each such test is a pin)');

  assert.deepEqual(
    [withOr.replace(findOf('PIN1'), ''), withoutOr.replace(findOf('PIN2'), ''), withOr.replace(findOf('PIN3'), ''), withOr.replace(findOf('PIN4'), '')],
    ['', '', '', ''],
  );
});

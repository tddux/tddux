import assert from 'node:assert/strict';
import { test } from 'node:test';

import { askClassEvasions } from './ask-class-entries.ts';
import { parseEvasions } from './shape.ts';
import { beck, red, refactor } from './targets.ts';

test('the ask-class entries, in order, each well formed and editing a step skill or the seam', () => {
  assert.deepEqual(
    [
      askClassEvasions.map((e) => e.id),
      parseEvasions(askClassEvasions).problems,
      askClassEvasions.filter((e) => 'op' in e || !e.edits.every(({ file }) => [red, refactor, beck].includes(file))).map((e) => e.id),
    ],
    [['COV1', 'COV2', 'COV3', 'COL1', 'COL2', 'M16', 'M16b', 'M16c', 'M16d', 'CLS5', 'CLS6', 'CLS6b', 'CLS7'], [], []],
  );
});

test('the ceiling entries are the one-token collision, parsed-branches and owner-match records, each with its reason', () => {
  assert.deepEqual(
    askClassEvasions.filter((e) => e.verdict === 'ceiling').map((e) => [e.id, typeof e.ceiling === 'string' && e.ceiling.length > 0]),
    [
      ['COL2', true],
      ['M16c', true],
      ['M16d', true],
      ['CLS6b', true],
    ],
  );
});

function findOf(id: string): string | RegExp {
  const entry = askClassEvasions.find((e) => e.id === id);
  const edit = entry === undefined || 'op' in entry ? undefined : entry.edits[0];

  if (edit === undefined) {
    throw new Error(`no text ask-class entry ${id}`);
  }

  return edit.find;
}

test('the branch (e) anchors match the branch label only at the start of a line', () => {
  const label = '   e. None of (a) through (d)';

  assert.deepEqual(
    ['M16', 'M16b'].map((id) => [`x${label}\n`.replace(findOf(id), '<$1>'), `${label}\n`.replace(findOf(id), '<$1>')]),
    [
      [`x${label}\n`, `<${label}>\n`],
      [`x${label}\n`, `<${label}>\n`],
    ],
  );
});

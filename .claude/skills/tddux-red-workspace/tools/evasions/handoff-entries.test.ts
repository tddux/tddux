import assert from 'node:assert/strict';
import { test } from 'node:test';

import { handoffEvasions } from './handoff-entries.ts';
import { parseEvasions } from './shape.ts';
import { green, greenTransformations, red } from './targets.ts';

test('the hand-off entries, in order, each well formed and editing a step skill or a skill reference', () => {
  assert.deepEqual(
    [
      handoffEvasions.map((e) => e.id),
      parseEvasions(handoffEvasions).problems,
      handoffEvasions
        .filter((e) => ![e.file, ...('edits' in e ? (e.edits ?? []).map((edit) => edit.file) : [])].every((file) => [red, green, greenTransformations].includes(file)))
        .map((e) => e.id),
    ],
    [['EDG1', 'EDG2', 'EDG3', 'EDG4', 'EDG5', 'M11f', 'M11', 'M11b', 'M11c', 'M11d', 'M11e'], [], []],
  );
});

test('the ceiling entries are the hand-back and forward-handoff literal-phrase records, each with its reason', () => {
  assert.deepEqual(
    handoffEvasions.filter((e) => e.verdict === 'ceiling').map((e) => [e.id, typeof e.ceiling === 'string' && e.ceiling.length > 0]),
    [
      ['M11f', true],
      ['M11c', true],
    ],
  );
});

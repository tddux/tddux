import assert from 'node:assert/strict';
import { test } from 'node:test';

import { descriptionEvasions } from './description-entries.ts';
import { parseEvasions } from './shape.ts';
import { refactor } from './targets.ts';

test('the description entries, in order, each well formed, caught and editing tddux-refactor', () => {
  assert.deepEqual(
    [
      descriptionEvasions.map((e) => e.id),
      parseEvasions(descriptionEvasions).problems,
      descriptionEvasions.filter((e) => 'op' in e || !e.edits.every(({ file }) => file === refactor) ||e.verdict !== 'caught').map((e) => e.id),
    ],
    [['M17', 'M17b', 'M1'], [], []],
  );
});

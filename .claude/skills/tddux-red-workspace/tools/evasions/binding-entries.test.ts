import assert from 'node:assert/strict';
import { test } from 'node:test';

import { bindingEvasions } from './binding-entries.ts';
import { parseEvasions } from './shape.ts';
import { beck, green, red } from './targets.ts';

test('the binding entries, in order, each well formed, caught and editing a step skill or the seam', () => {
  assert.deepEqual(
    [
      bindingEvasions.map((e) => e.id),
      parseEvasions(bindingEvasions).problems,
      bindingEvasions.filter((e) => 'op' in e || !e.edits.every(({ file }) => [red, green, beck].includes(file)) ||e.verdict !== 'caught').map((e) => e.id),
    ],
    [['M14b', 'F2', 'F6'], [], []],
  );
});

import assert from 'node:assert/strict';
import { test } from 'node:test';

import { modeGateEvasions } from './mode-gate-entries.ts';
import { parseEvasions } from './shape.ts';
import { red, refactor } from './targets.ts';

test('the mode-gate entries, in order, each well formed, caught and editing a step skill', () => {
  assert.deepEqual(
    [
      modeGateEvasions.map((e) => e.id),
      parseEvasions(modeGateEvasions).problems,
      modeGateEvasions.filter((e) => 'op' in e || !e.edits.every(({ file }) => [red, refactor].includes(file)) ||e.verdict !== 'caught').map((e) => e.id),
    ],
    [['M18a', 'M18b', 'F1', 'M12'], [], []],
  );
});

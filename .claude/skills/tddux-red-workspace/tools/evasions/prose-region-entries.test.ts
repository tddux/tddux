import assert from 'node:assert/strict';
import { test } from 'node:test';

import { proseRegionEvasions } from './prose-region-entries.ts';
import { parseEvasions } from './shape.ts';
import { green, red, refactor } from './targets.ts';

test('the prose-region entries, in order, each well formed and editing a step skill', () => {
  assert.deepEqual(
    [
      proseRegionEvasions.map((e) => e.id),
      parseEvasions(proseRegionEvasions).problems,
      proseRegionEvasions.filter((e) => 'op' in e || !e.edits.every(({ file }) => [red, green, refactor].includes(file))).map((e) => e.id),
    ],
    [['E3', 'E4', 'E6', 'M6', 'F5', 'F5b', 'F5c', 'F7', 'E5', 'M8b', 'M8c'], [], []],
  );
});

test('the ceiling entries are the heading-region literal-phrase and test-state blocklist records, each with its reason', () => {
  assert.deepEqual(
    proseRegionEvasions.filter((e) => e.verdict === 'ceiling').map((e) => [e.id, typeof e.ceiling === 'string' && e.ceiling.length > 0]),
    [
      ['F5c', true],
      ['E5', true],
    ],
  );
});

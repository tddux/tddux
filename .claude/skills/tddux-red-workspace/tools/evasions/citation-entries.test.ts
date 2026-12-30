import assert from 'node:assert/strict';
import { test } from 'node:test';

import { citationEvasions } from './citation-entries.ts';
import { parseEvasions } from './shape.ts';
import { refactor } from './targets.ts';

test('the citation entries, in order, each well formed and editing tddux-refactor', () => {
  assert.deepEqual(
    [
      citationEvasions.map((e) => e.id),
      parseEvasions(citationEvasions).problems,
      citationEvasions.filter((e) => 'op' in e || !e.edits.every(({ file }) => file === refactor)).map((e) => e.id),
    ],
    [['M7b', 'M10', 'M10b'], [], []],
  );
});

test('the one ceiling entry is the doing-step literal-phrase record, with its reason', () => {
  assert.deepEqual(
    citationEvasions.filter((e) => e.verdict === 'ceiling').map((e) => [e.id, typeof e.ceiling === 'string' && e.ceiling.length > 0]),
    [['M10b', true]],
  );
});

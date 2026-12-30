import assert from 'node:assert/strict';
import { test } from 'node:test';

import { descriptionEvasions } from './description-entries.ts';
import { parseEvasions } from './shape.ts';
import { refactor } from './targets.ts';

test('the description entries, in order, with every field the suite prints', () => {
  assert.deepEqual(
    descriptionEvasions.map(({ id, tracker, verdict, expect, ceiling, what, claim }) => ({ id, tracker, verdict, label: verdict === 'caught' ? expect : ceiling, what, claim })),
    [
      {
        id: 'M17',
        tracker: 'closed',
        verdict: 'caught',
        label: 'description char cap -- tddux-refactor',
        what: 'blank line right after `description: >-` -- the fold used to return "" and the gate reported 0 chars / 1536 headroom / banned=[]',
        claim: '[cls] description char cap',
      },
      {
        id: 'M17b',
        tracker: 'closed',
        verdict: 'caught',
        label: 'description single-axis -- tddux-refactor',
        what: 'the same blank line after `description: >-`, read by the single-axis rule instead of the cap',
        claim: '[cls-03] description single-axis',
      },
      {
        id: 'M1',
        tracker: 'closed',
        verdict: 'caught',
        label: 'description char cap -- tddux-refactor',
        what: 'blank line MID-block -- the fold used to return a prefix and report headroom for a value over the cap',
        claim: '[cls] description char cap',
      },
    ],
  );
});

test('each description entry is well formed, caught and edits tddux-refactor', () => {
  assert.deepEqual(
    [
      parseEvasions(descriptionEvasions).problems,
      descriptionEvasions.filter((e) => 'op' in e || !e.edits.every(({ file }) => file === refactor) ||e.verdict !== 'caught').map((e) => e.id),
    ],
    [[], []],
  );
});

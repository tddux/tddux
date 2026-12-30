import assert from 'node:assert/strict';
import { test } from 'node:test';

import { citationEvasions } from './citation-entries.ts';
import { parseEvasions } from './shape.ts';
import { refactor } from './targets.ts';

test('the citation entries, in order, with every field the suite prints', () => {
  assert.deepEqual(
    citationEvasions.map(({ id, tracker, verdict, expect, ceiling, what, claim }) => ({ id, tracker, verdict, label: verdict === 'caught' ? expect : ceiling, what, claim })),
    [
      {
        id: 'M7b',
        tracker: 'closed',
        verdict: 'caught',
        label: 'sweep-rule citation PAIRS each ask',
        what: "swap the sweep rule's cited destinations (both slugs stay in the set, so membership alone passes)",
        claim: '[cls-03] sweep-rule citation PAIRS each ask with the skill step 1 routes it to',
      },
      {
        id: 'M10',
        tracker: 'closed',
        verdict: 'caught',
        label: 'doing step acts -- tddux-refactor',
        what: "invert the doing section's guidance (its BODY is read by nothing)",
        claim: '[cls-03] doing-step anchor resolves -- existence-only',
      },
      {
        id: 'M10b',
        tracker: 'OPEN-8b',
        verdict: 'ceiling',
        label:
          'The doing-step rule reads a literal advise-only phrase list, so advice-only wording outside it is not read. M10 closes the demonstrated wording, not the axis.',
        what: "invert the doing section's guidance in words outside the advise-only phrase list",
        claim: '[cls-03] doing step acts -- LITERAL PHRASE ceiling',
      },
    ],
  );
});

test('each citation entry is well formed and edits tddux-refactor', () => {
  assert.deepEqual(
    [
      parseEvasions(citationEvasions).problems,
      citationEvasions.filter((e) => 'op' in e || !e.edits.every(({ file }) => file === refactor)).map((e) => e.id),
    ],
    [[], []],
  );
});

test('the one ceiling entry is the doing-step literal-phrase record, with its reason', () => {
  assert.deepEqual(
    citationEvasions.filter((e) => e.verdict === 'ceiling').map((e) => [e.id, typeof e.ceiling === 'string' && e.ceiling.length > 0]),
    [['M10b', true]],
  );
});

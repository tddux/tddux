import assert from 'node:assert/strict';
import { test } from 'node:test';

import { modeGateEvasions } from './mode-gate-entries.ts';
import { parseEvasions } from './shape.ts';
import { red, refactor } from './targets.ts';

test('the mode-gate entries, in order, with every field the suite prints', () => {
  assert.deepEqual(
    modeGateEvasions.map(({ id, tracker, verdict, expect, ceiling, what, claim }) => ({ id, tracker, verdict, label: verdict === 'caught' ? expect : ceiling, what, claim })),
    [
      {
        id: 'M18a',
        tracker: 'closed',
        verdict: 'caught',
        label: 'no `- Doing mode:` bullet found',
        what: 'give the doing bullet its older label back -- the split used to keep the whole section',
        claim: '[cls-03] mode gate admission reads only the new labels',
      },
      {
        id: 'M18b',
        tracker: 'closed',
        verdict: 'caught',
        label: 'no `- Explain mode:` bullet found',
        what: 'give the explain bullet its older label back -- the doing bullet then runs to the section end',
        claim: '[cls-03] mode gate admission reads only the new labels',
      },
      {
        id: 'F1',
        tracker: 'closed',
        verdict: 'caught',
        label: 'mode gate admission -- refactor-modes',
        what: "NEGATE a mode gate's coach clause instead of narrowing it -- every ask-word survives",
        claim: '[cls-03] mode gate admission reads what the clause SAYS, not which words appear in it',
      },
      {
        id: 'M12',
        tracker: 'OPEN-6',
        verdict: 'caught',
        label: 'mode gate admission -- red-modes',
        what: 'a `## Two modes` gate that admits work belonging to a sibling skill',
        claim: 'a mode gate classifies what its own skill claims',
      },
    ],
  );
});

test('each mode-gate entry is well formed, caught and edits a step skill', () => {
  assert.deepEqual(
    [
      parseEvasions(modeGateEvasions).problems,
      modeGateEvasions.filter((e) => 'op' in e || !e.edits.every(({ file }) => [red, refactor].includes(file)) ||e.verdict !== 'caught').map((e) => e.id),
    ],
    [[], []],
  );
});

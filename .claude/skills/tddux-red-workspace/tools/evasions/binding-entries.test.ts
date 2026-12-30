import assert from 'node:assert/strict';
import { test } from 'node:test';

import { bindingEvasions } from './binding-entries.ts';
import { parseEvasions } from './shape.ts';
import { beck, green, red } from './targets.ts';

test('the binding entries, in order, with every field the suite prints', () => {
  assert.deepEqual(
    bindingEvasions.map(({ id, tracker, verdict, expect, ceiling, what, claim }) => ({ id, tracker, verdict, label: verdict === 'caught' ? expect : ceiling, what, claim })),
    [
      {
        id: 'M14b',
        tracker: 'closed',
        verdict: 'caught',
        label: 'step binding -- plugins/tddux/references/red-green-refactor.md',
        what: "flip the plugin-wide reference's INTRO seam claim (above its first `## ` heading)",
        claim: "no assertion reads the plugin-wide reference's intro prose",
      },
      {
        id: 'F2',
        tracker: 'closed',
        verdict: 'caught',
        label: 'binding floor -- plugins/tddux/skills/tddux-green/SKILL.md',
        what: 'invert every exclusion in the YAML description -- the surface the skill SELECTOR reads',
        claim: "a description's ownership claims are checked at all",
      },
      {
        id: 'F6',
        tracker: 'closed',
        verdict: 'caught',
        label: 'binding floor -- plugins/tddux/skills/tddux-red/SKILL.md',
        what: "collapse ownership in tddux-red's INTRO prose, which carries no destination assertion",
        claim: '[cls-03] intro checks generalise across the three skills they loop over',
      },
    ],
  );
});

test('each binding entry is well formed, caught and edits a step skill or the seam', () => {
  assert.deepEqual(
    [
      parseEvasions(bindingEvasions).problems,
      bindingEvasions.filter((e) => 'op' in e || !e.edits.every(({ file }) => [red, green, beck].includes(file)) ||e.verdict !== 'caught').map((e) => e.id),
    ],
    [[], []],
  );
});

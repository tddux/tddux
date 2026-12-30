import assert from 'node:assert/strict';
import { test } from 'node:test';

import { proseRegionEvasions } from './prose-region-entries.ts';
import { parseEvasions } from './shape.ts';
import { green, red, refactor } from './targets.ts';

test('the prose-region entries, in order, with every field the suite prints', () => {
  assert.deepEqual(
    proseRegionEvasions.map(({ id, tracker, verdict, expect, ceiling, what, claim }) => ({ id, tracker, verdict, label: verdict === 'caught' ? expect : ceiling, what, claim })),
    [
      {
        id: 'E3',
        tracker: 'closed',
        verdict: 'caught',
        label: 'whole-section single-axis -- red-narrative',
        what: 'narrative sentence naming NO slug, carrying a literal banned token (dropped by the sentence filter)',
        claim: '[cls-03] no test-state token in a declared surface',
      },
      {
        id: 'E4',
        tracker: 'closed',
        verdict: 'caught',
        label: 'whole-section single-axis -- red-step1',
        what: 'a LATER numbered step (outside item 1) carrying a banned token',
        claim: '[cls-03] no test-state token in a declared surface',
      },
      {
        id: 'E6',
        tracker: 'closed',
        verdict: 'caught',
        label: 'whole-section single-axis -- red-step1',
        what: 'prose BETWEEN the `## ` heading and item 1, which numberedItem discards',
        claim: '[cls-03] no test-state token in a declared surface',
      },
      {
        id: 'M6',
        tracker: 'closed',
        verdict: 'caught',
        label: 'whole-skill single-axis -- tddux-green',
        what: 'literal banned token in a `## ` section that is NOT a declared surface (tddux-green Transformations vs refactorings)',
        claim: 'no test-state framing anywhere -- NOTE: this section is outside ROUTING_SURFACES by design',
      },
      {
        id: 'F5',
        tracker: 'closed',
        verdict: 'caught',
        label: 'heading region routes nowhere -- red-step1',
        what: 'install a SECOND routing axis in the prose between the `## ` heading and item 1',
        claim: '[cls-03] whole-section single-axis covers the pre-item-1 region for more than test state',
      },
      {
        id: 'F5b',
        tracker: 'closed',
        verdict: 'caught',
        label: 'heading region routes nowhere -- red-step1',
        what: 'the same second routing axis before item 1, dispatching to the step instead of naming the skill',
        claim: '[cls-03] step-1 heading region routes nowhere -- reads step names as well as tddux-* slugs',
      },
      {
        id: 'F5c',
        tracker: 'untracked',
        verdict: 'ceiling',
        label:
          'The heading-region rule reads tddux-* slugs and the step names; a dispatch that names neither is not read. F5 and F5b close the demonstrated wordings, not the axis.',
        what: 'the same second routing axis before item 1, dispatching in words that name neither a skill nor a step',
        claim: '[cls-03] step-1 heading region routes nowhere -- LITERAL PHRASE ceiling',
      },
      {
        id: 'F7',
        tracker: 'closed',
        verdict: 'caught',
        label: 'tie-break rules -- red-step1',
        what: "DELETE step 1's tie-break rules (first-match-wins, self-report-is-context, primary-ask)",
        claim: '[cls-04] the three tie-break rules are PRESENT, not merely free of test-state tokens',
      },
      {
        id: 'E5',
        tracker: 'OPEN-5',
        verdict: 'ceiling',
        label:
          'TEST_STATE_TOKENS is a literal blocklist. This paraphrase is not a listed phrase. Tracked as OPEN-5; the honest complements are the metered eval and human review.',
        what: 'a NOVEL PARAPHRASE of test-state framing on a fully judged mode gate',
        claim: '[cls-03] single-axis -- LITERAL BLOCKLIST ceiling',
      },
      {
        id: 'M8b',
        tracker: 'OPEN-7',
        verdict: 'caught',
        label: 'intro two-hop',
        what: 'an intro that MENTIONS tddux-red before tddux-green while DENYING both hops',
        claim: '[cls-03] intro two-hop rule',
      },
      {
        id: 'M8c',
        tracker: 'closed',
        verdict: 'caught',
        label: 'intro two-hop',
        what: 'an intro that keeps both hops in order but NEGATES the first-hop claim phrase',
        claim: '[cls-03] intro two-hop rule reads the claim phrase through the negation-aware pass',
      },
    ],
  );
});

test('each prose-region entry is well formed and edits a step skill', () => {
  assert.deepEqual(
    [
      parseEvasions(proseRegionEvasions).problems,
      proseRegionEvasions.filter((e) => 'op' in e || !e.edits.every(({ file }) => [red, green, refactor].includes(file))).map((e) => e.id),
    ],
    [[], []],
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

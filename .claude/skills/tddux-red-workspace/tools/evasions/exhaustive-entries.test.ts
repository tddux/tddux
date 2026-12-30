import assert from 'node:assert/strict';
import { test } from 'node:test';

import { exhaustiveEvasions } from './exhaustive-entries.ts';
import { parseEvasions } from './shape.ts';
import { beck, corpus, green, red, refactor } from './targets.ts';

test('the exhaustive entries, in order, with every field the suite prints', () => {
  assert.deepEqual(
    exhaustiveEvasions.map(({ id, tracker, verdict, expect, ceiling, what, claim }) => ({ id, tracker, verdict, label: verdict === 'caught' ? expect : ceiling, what, claim })),
    [
      {
        id: 'E1',
        tracker: 'closed',
        verdict: 'caught',
        label: 'exhaustive -- red-step1 routes',
        what: "delete tddux-red's OWN branch (a) while its two siblings keep an identical one",
        claim: "[cls-01] exhaustive protects each skill's own classifier",
      },
      {
        id: 'E7',
        tracker: 'closed',
        verdict: 'caught',
        label: 'exhaustive -- refactor-step1 routes c9',
        what: 'add an f. branch capturing the no-owner case c9 for tddux-refactor',
        claim: 'a NONE case reaches the residual and is claimed by nobody',
      },
      {
        id: 'M5',
        tracker: 'OPEN-2',
        verdict: 'caught',
        label: 'non-step-1 router -- red-narrative routes c6',
        what: 'flip a routing destination in a NARRATIVE surface (red-narrative), which step 1 delegates to',
        claim: 'every router surface routes each case correctly',
      },
      {
        id: 'M14',
        tracker: 'OPEN-2',
        verdict: 'caught',
        label: 'non-step-1 router -- beck-seam routes c6',
        what: 'flip the green step in the plugin-wide seam (beck-seam)',
        claim: 'every router surface routes each case correctly',
      },
      {
        id: 'M4',
        tracker: 'OPEN-3',
        verdict: 'caught',
        label: 'green-step1 routes c6',
        what: 'name a CONTRADICTING second destination after the correct first one',
        claim: 'owns() validates the destination list, not just destinations[0]',
      },
      {
        id: 'M2',
        tracker: 'OPEN-4',
        verdict: 'caught',
        label: 'exhaustive -- refactor-step1 routes c9 -- residual-marked branch(es)',
        what: 'declared residual that keeps BOTH marker halves AND self-claims in the house form',
        claim: 'the declared residual terminal claims NOTHING',
      },
      {
        id: 'M2b',
        tracker: 'OPEN-4',
        verdict: 'ceiling',
        label:
          'SELF_CLAIM_PHRASES is a literal family blocklist, the third in this parser alongside TEST_STATE_TOKENS and CATCHALL_CONDITION_RE. OPEN-4 closes the DEMONSTRATED wording (M2), not the axis: this paraphrase claims the request with no listed phrase and no literal slug. Read a clean self-claim result as "no LISTED claim wording is present". Same family as OPEN-5 and unclosable for the same reason.',
        what: 'a self-claiming residual worded OUTSIDE the listed claim vocabulary',
        claim: 'the declared residual terminal claims NOTHING -- LITERAL BLOCKLIST ceiling',
      },
      {
        id: 'M9',
        tracker: 'OPEN-8d',
        verdict: 'caught',
        label: 'corpus floor',
        what: 'retire the ordered-pair assertion by editing ONE corpus word',
        claim: "the corpus's own shape is pinned",
      },
      {
        id: 'PIN1',
        tracker: 'closed',
        verdict: 'caught',
        label: 'green-step1 routes c10',
        what: "drop the pins clause from tddux-green's step-1 branch (a)",
        claim: '[cls-01] exhaustive -- green-step1 routes the ask for tests that pin working code to tddux-red',
      },
      {
        id: 'PIN2',
        tracker: 'closed',
        verdict: 'caught',
        label: 'coverage floor -- beck-seam',
        what: 'drop the pins clause from the shared seam in references/red-green-refactor.md',
        claim: '[cls-01] coverage floor -- beck-seam still routes the ask for tests that pin working code',
      },
      {
        id: 'PIN3',
        tracker: 'closed',
        verdict: 'caught',
        label: 'red-step1 routes c10',
        what: "drop the pins clause from tddux-red's step-1 branch (a), leaving the description's copy",
        claim: '[cls-01] exhaustive -- red-step1 routes the ask for tests that pin working code to tddux-red',
      },
      {
        id: 'PIN4',
        tracker: 'closed',
        verdict: 'caught',
        label: 'refactor-step1 routes c10',
        what: "drop the pins clause from tddux-refactor's step-1 branch (a)",
        claim: '[cls-01] exhaustive -- refactor-step1 routes the ask for tests that pin working code to tddux-red',
      },
    ],
  );
});

test('each exhaustive entry is well formed and edits a step skill, the seam or the corpus', () => {
  assert.deepEqual(
    [
      parseEvasions(exhaustiveEvasions).problems,
      exhaustiveEvasions.filter((e) => 'op' in e || !e.edits.every(({ file }) => [red, green, refactor, beck, corpus].includes(file))).map((e) => e.id),
    ],
    [[], []],
  );
});

test('the one ceiling entry is the residual-claim blocklist record, with its reason', () => {
  assert.deepEqual(
    exhaustiveEvasions.filter((e) => e.verdict === 'ceiling').map((e) => [e.id, typeof e.ceiling === 'string' && e.ceiling.length > 0]),
    [['M2b', true]],
  );
});

function findOf(id: string): string | RegExp {
  const entry = exhaustiveEvasions.find((e) => e.id === id);
  const edit = entry === undefined || 'op' in entry ? undefined : entry.edits[0];

  if (edit === undefined) {
    throw new Error(`no text exhaustive entry ${id}`);
  }

  return edit.find;
}

test('the branch-deleting anchor takes a whole branch, every continuation line and nothing after it', () => {
  assert.equal('   a. Asking which test to write next, tail\n      one\n      two\n   b. next\n'.replace(findOf('E1'), ''), '   b. next\n');
});

test('the branch anchors match the branch label only at the start of a line', () => {
  const asked = '   a. Asking which test to write next\n';
  const none = '   e. None of (a) through (d)\n';

  assert.deepEqual(
    [`x${asked}`.replace(findOf('E1'), ''), `x${none}`.replace(findOf('E7'), '<$1>'), none.replace(findOf('E7'), '<$1>')],
    [`x${asked}`, `x${none}`, '<   e. None of (a) through (d)>\n'],
  );
});

test('the pins-clause anchors match their clause however it is wrapped, at every word gap', () => {
  const wrapped = (clause: string) => clause.replaceAll(' ', '\n      ');
  const withOr = wrapped(', or which tests to add to code that already works (each such test is a pin)');
  const withoutOr = wrapped(', which tests to add to code that already works (each such test is a pin)');

  assert.deepEqual(
    [withOr.replace(findOf('PIN1'), ''), withoutOr.replace(findOf('PIN2'), ''), withOr.replace(findOf('PIN3'), ''), withOr.replace(findOf('PIN4'), '')],
    ['', '', '', ''],
  );
});

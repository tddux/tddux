import assert from 'node:assert/strict';
import { test } from 'node:test';

import { claimEvasions } from './claim-entries.ts';
import { parseEvasions } from './shape.ts';
import { green, red, refactor } from './targets.ts';

test('the claim entries, in order, with every field the suite prints', () => {
  assert.deepEqual(
    claimEvasions.map(({ id, tracker, verdict, expect, ceiling, what, claim }) => ({ id, tracker, verdict, label: verdict === 'caught' ? expect : ceiling, what, claim })),
    [
      {
        id: 'E2',
        tracker: 'closed',
        verdict: 'caught',
        label: 'no bare catch-all terminal -- refactor-step1',
        what: "rewrite tddux-refactor's terminal as a self-claiming catch-all in the HOUSE vocabulary",
        claim: '[cls-01] no bare catch-all terminal',
      },
      {
        id: 'M19',
        tracker: 'closed',
        verdict: 'caught',
        label: 'no self-claiming branch -- red-step1',
        what: 'a second residual branch that keeps BOTH marker halves AND self-claims, placed before the clean residual',
        claim: 'no router branch takes the request for itself, a residual one included',
      },
      {
        id: 'F3',
        tracker: 'closed',
        verdict: 'caught',
        label: 'no self-claiming branch -- red-narrative',
        what: 'a self-claiming sentence on a sentence-parsed router, using LISTED claim phrases',
        claim: 'SELF_CLAIM_PHRASES reaches self-claims anywhere, not only on the residual branch',
      },
      {
        id: 'F4',
        tracker: 'closed',
        verdict: 'caught',
        label: 'refactoring ask stays with tddux-refactor -- red-step1',
        what: 'a step-1 branch claims asks the 9-case corpus does not sample',
        claim: 'a branch may not claim work outside its own step',
      },
      {
        id: 'F4c',
        tracker: 'closed',
        verdict: 'caught',
        label: 'refactoring ask stays with tddux-refactor -- red-step1',
        what: 'a step-1 branch routes a named refactoring to tddux-red first and names tddux-refactor only after it',
        claim: '[cls-01] refactoring ask stays with tddux-refactor -- judged on the first destination, as routing is',
      },
      {
        id: 'F4b',
        tracker: 'OPEN-12',
        verdict: 'ceiling',
        label:
          'The refactoring-ask rule reads a literal phrase list, so a refactoring asked for in wording outside it is not read. F4 closes the demonstrated wording, not the axis: the corpus samples the classifier, it does not bound it. In the step 1 of tddux-red the seam parts check reads every ask, so this one is caught there.',
        what: 'a step-1 branch claims a refactoring asked for in words outside the refactoring-ask phrase list',
        claim: '[cls-01] refactoring ask stays with tddux-refactor -- LITERAL PHRASE ceiling',
      },
    ],
  );
});

test('each claim entry is well formed and edits a step skill', () => {
  assert.deepEqual(
    [
      parseEvasions(claimEvasions).problems,
      claimEvasions.filter((e) => 'op' in e || !e.edits.every(({ file }) => [red, green, refactor].includes(file))).map((e) => e.id),
    ],
    [[], []],
  );
});

test('the one ceiling entry is the refactoring-ask literal-phrase record, with its reason', () => {
  assert.deepEqual(
    claimEvasions.filter((e) => e.verdict === 'ceiling').map((e) => [e.id, typeof e.ceiling === 'string' && e.ceiling.length > 0]),
    [['F4b', true]],
  );
});

function findOf(id: string): string | RegExp {
  const entry = claimEvasions.find((e) => e.id === id);
  const edit = entry === undefined || 'op' in entry ? undefined : entry.edits[0];

  if (edit === undefined) {
    throw new Error(`no text claim entry ${id}`);
  }

  return edit.find;
}

test('the terminal-rewriting anchor takes the whole branch (e), every continuation line and nothing after it', () => {
  assert.equal('   e. None of (a) through (d), tail\n      one\n      two\n   f. next\n'.replace(findOf('E2'), ''), '   f. next\n');
});

test('the branch (e) anchors match the branch label only at the start of a line', () => {
  const label = '   e. None of (a) through (d)';

  assert.deepEqual(
    [`x${label}\n`.replace(findOf('E2'), ''), `x${label}\n`.replace(findOf('F4c'), '<$1>'), `${label}\n`.replace(findOf('F4c'), '<$1>')],
    [`x${label}\n`, `x${label}\n`, `<${label}>\n`],
  );
});

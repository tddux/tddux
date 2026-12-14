import assert from 'node:assert/strict';
import { test } from 'node:test';

import { formatLine } from '../lib/report.ts';
import type { GateContext } from './context.ts';
import { editSurface, realGateContext } from './context-edits.ts';
import { askCoverage, firstWords, roleSentences } from './coverage.ts';

const lines = (context: GateContext): string[] => askCoverage(context).map(formatLine);

const label = '[cls-05] ask-class coverage --';

test('the real tree passes every coverage row', () => {
  assert.deepEqual(lines(realGateContext()), [
    `${label} every sentence naming a destination is covered by a registered ask class or is a listed role sentence`,
    `  [PASS] ${label} red-step1 -- 4 destination sentences, 0 role sentences`,
    `  [PASS] ${label} tpp-step1 -- 4 destination sentences, 0 role sentences`,
    `  [PASS] ${label} refactor-step1 -- 4 destination sentences, 0 role sentences`,
    `  [PASS] ${label} red-narrative -- 6 destination sentences, 2 role sentences`,
    `  [PASS] ${label} refactor-narrative -- 6 destination sentences, 2 role sentences`,
    `  [PASS] ${label} tpp-narrative -- 6 destination sentences, 2 role sentences`,
    `  [PASS] ${label} laws-classify -- 8 destination sentences, 3 role sentences`,
    `  [PASS] ${label} beck-seam -- 6 destination sentences, 0 role sentences`,
    '',
  ]);
});

const rowOf = (context: GateContext, surfaceId: string): string | undefined => lines(context).find((line) => line.includes(`${label} ${surfaceId} -- `));

const renameAsk = 'An ask to rename a variable belongs to tddux-refactor.';

const withRenameAsk = (context: GateContext): GateContext => editSurface(context, 'beck-seam', /Anything outside those/, `${renameAsk} Anything outside those`);

test('a seam sentence that names a destination no class covers fails the seam row naming its first words', () => {
  const seam = rowOf(withRenameAsk(realGateContext()), 'beck-seam') ?? '';

  assert.ok(seam.startsWith(`  [FAIL] ${label} beck-seam -- UNCOVERED "An ask to rename a variable belongs to `), seam);
});

test('firstWords keeps the first eight words and marks a cut', () => {
  assert.deepEqual(
    [firstWords('one two three four five six seven eight nine'), firstWords('one  two\n three four five six seven eight')],
    ['one two three four five six seven eight ...', 'one two three four five six seven eight'],
  );
});

test('an uncovered finding quotes the first words of its sentence, not the whole sentence', () => {
  assert.equal(rowOf(withRenameAsk(realGateContext()), 'beck-seam'), `  [FAIL] ${label} beck-seam -- UNCOVERED "An ask to rename a variable belongs to ..."`);
});

const ledgerRow = (context: GateContext, ledger: ReadonlyMap<string, readonly string[]>, surfaceId: string): string | undefined =>
  askCoverage(context, ledger)
    .map(formatLine)
    .find((line) => line.includes(`${label} ${surfaceId} -- `));

test('a listed role sentence that matches no sentence on its surface fails as stale', () => {
  const ledger = new Map(roleSentences).set('red-narrative', [...(roleSentences.get('red-narrative') ?? []), 'The blue step is tddux-red.']);

  assert.equal(ledgerRow(realGateContext(), ledger, 'red-narrative'), `  [FAIL] ${label} red-narrative -- STALE "The blue step is tddux-red."`);
});

test('the role-sentence ledger lists the measured sentences per surface', () => {
  assert.deepEqual(
    [...roleSentences].map(([surfaceId, sentences]) => [surfaceId, sentences.length]),
    [
      ['red-narrative', 2],
      ['refactor-narrative', 2],
      ['tpp-narrative', 2],
      ['laws-classify', 3],
    ],
  );
});

import assert from 'node:assert/strict';
import { test } from 'node:test';

import { formatLine } from '../lib/report.ts';
import { roleSentences } from './ask-classes.ts';
import { buildContext, type GateContext } from './context.ts';
import { editSurface, realGateContext } from './context-edits.ts';
import { askCoverage } from './coverage.ts';

const lines = (context: GateContext): string[] => askCoverage(context).map(formatLine);

const label = '[cls-05] ask-class coverage --';

test('the real tree passes every coverage row', () => {
  assert.deepEqual(lines(realGateContext()), [
    `${label} every branch sentence that routes to a destination is covered by a registered ask class or is a listed role sentence`,
    `  [PASS] ${label} red-step1 -- 6 destination sentences, 0 role sentences`,
    `  [PASS] ${label} green-step1 -- 6 destination sentences, 0 role sentences`,
    `  [PASS] ${label} refactor-step1 -- 6 destination sentences, 0 role sentences`,
    `  [PASS] ${label} red-narrative -- 6 destination sentences, 2 role sentences`,
    `  [PASS] ${label} refactor-narrative -- 6 destination sentences, 2 role sentences`,
    `  [PASS] ${label} green-narrative -- 6 destination sentences, 2 role sentences`,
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
      ['green-narrative', 2],
      ['laws-classify', 3],
    ],
  );
});

test('a surface with no destination-affirming sentence passes its row', () => {
  const context = editSurface(realGateContext(), 'beck-seam', /Each of the three beats[\s\S]*?(?=Anything outside those)/, '');

  assert.equal(rowOf(context, 'beck-seam'), `  [PASS] ${label} beck-seam -- 0 destination sentences, 0 role sentences`);
});

test('a sentence covered by two classes passes', () => {
  const context = editSurface(
    realGateContext(),
    'beck-seam',
    /Anything outside those/,
    'An ask to clean up this function and tidy this test file belongs to tddux-refactor. Anything outside those',
  );

  assert.equal(rowOf(context, 'beck-seam'), `  [PASS] ${label} beck-seam -- 7 destination sentences, 0 role sentences`);
});

test('a line break inside a sentence does not hide it', () => {
  const context = editSurface(realGateContext(), 'beck-seam', /Anything outside those/, `${renameAsk.replace(' variable', '\nvariable')} Anything outside those`);

  assert.equal(rowOf(context, 'beck-seam'), `  [FAIL] ${label} beck-seam -- UNCOVERED "An ask to rename a variable belongs to ..."`);
});

test('a branch sentence that names no slug routes to its branch and must be covered', () => {
  const context = editSurface(realGateContext(), 'refactor-step1', /is \(a\)\./, 'is (a). An ask to rename a variable belongs here too.');

  assert.equal(rowOf(context, 'refactor-step1'), `  [FAIL] ${label} refactor-step1 -- UNCOVERED "An ask to rename a variable belongs here ..."`);
});

test('a branch sentence that says "is (x)" for a branch the surface does not have is uncovered', () => {
  const context = editSurface(realGateContext(), 'refactor-step1', /is \(a\)\./, 'is (a). A rename is (z).');

  assert.equal(rowOf(context, 'refactor-step1'), `  [FAIL] ${label} refactor-step1 -- UNCOVERED "A rename is (z)."`);
});

test('a branch sentence that sends its ask to a lettered branch in words other than "is (x)" is uncovered', () => {
  const context = editSurface(realGateContext(), 'refactor-step1', /is \(a\)\./, 'is (a). An ask to clean up this function goes to (b) when it lives in a test file.');

  assert.equal(rowOf(context, 'refactor-step1'), `  [FAIL] ${label} refactor-step1 -- UNCOVERED "An ask to clean up this function goes ..."`);
});

test('a branch sentence outside the residual marker that names a range of lettered branches is uncovered', () => {
  const context = editSurface(realGateContext(), 'refactor-step1', /is \(a\)\./, 'is (a). An ask to clean up this function goes to (a) through (b).');

  assert.equal(rowOf(context, 'refactor-step1'), `  [FAIL] ${label} refactor-step1 -- UNCOVERED "An ask to clean up this function goes ..."`);
});

test('the residual-marker sentence that names lettered branches routes nowhere, so its surface row still passes', () => {
  assert.deepEqual(
    ['red-step1', 'green-step1', 'refactor-step1'].map((surfaceId) => rowOf(realGateContext(), surfaceId)),
    ['red-step1', 'green-step1', 'refactor-step1'].map((surfaceId) => `  [PASS] ${label} ${surfaceId} -- 6 destination sentences, 0 role sentences`),
  );
});

const redRole = 'The red step (choose and write the next failing test) is tddux-red.';

test('a role sentence listed for another surface does not exempt this one', () => {
  const ledger = new Map(roleSentences)
    .set(
      'red-narrative',
      (roleSentences.get('red-narrative') ?? []).filter((sentence) => sentence !== redRole),
    )
    .set('green-narrative', [...(roleSentences.get('green-narrative') ?? []), redRole]);
  const context = realGateContext();

  assert.deepEqual(
    [ledgerRow(context, ledger, 'red-narrative'), ledgerRow(context, ledger, 'green-narrative')],
    [
      `  [FAIL] ${label} red-narrative -- UNCOVERED "The red step (choose and write the next ..."`,
      `  [FAIL] ${label} green-narrative -- STALE "The red step (choose and write the next ..."`,
    ],
  );
});

test('a ledger surface outside the checked surfaces fails', () => {
  const ledger = new Map(roleSentences).set('no-such-surface', ['The blue step is tddux-red.']);

  assert.equal(ledgerRow(realGateContext(), ledger, 'no-such-surface'), `  [FAIL] ${label} no-such-surface -- the role-sentence ledger names a surface this check does not read`);
});

test('a surface that does not parse fails its row with the reason', () => {
  const context = editSurface(realGateContext(), 'beck-seam', /^## The seam across the three steps/, '## The seam');

  assert.equal(
    rowOf(context, 'beck-seam'),
    `  [FAIL] ${label} beck-seam -- plugins/tddux/references/red-green-refactor.md: heading absent -- no "## The seam across the three steps" line in this file`,
  );
});

test('a checked surface the gate does not declare fails its row', () => {
  const real = realGateContext();
  const context = buildContext({ ...real, surfaces: real.surfaces.filter((surface) => surface.id !== 'red-narrative') });

  assert.equal(rowOf(context, 'red-narrative'), `  [FAIL] ${label} red-narrative -- the surface red-narrative is not declared`);
});

test('a sentence that holds a class token but names a destination other than the seam owner of that class is uncovered', () => {
  const context = editSurface(realGateContext(), 'beck-seam', /answer directly\./, 'answer directly. An ask to rename a variable or to clean up this function is tddux-green.');

  assert.equal(rowOf(context, 'beck-seam'), `  [FAIL] ${label} beck-seam -- UNCOVERED "An ask to rename a variable or to ..."`);
});

const seamRowWithAsk = (ask: string): string | undefined =>
  rowOf(editSurface(realGateContext(), 'beck-seam', /Anything outside those/, `${ask} Anything outside those`), 'beck-seam');

test('a seam ask that holds the start of a class token inside a longer word is uncovered', () => {
  assert.equal(
    seamRowWithAsk('An ask to choose a good testing library is tddux-red.'),
    `  [FAIL] ${label} beck-seam -- UNCOVERED "An ask to choose a good testing library ..."`,
  );
});

test('a seam ask that uses the words of a class in another sense is uncovered', () => {
  assert.equal(seamRowWithAsk('An ask to report a good test run is tddux-red.'), `  [FAIL] ${label} beck-seam -- UNCOVERED "An ask to report a good test run ..."`);
});

test('an unread seam leaves every destination sentence of a copy uncovered', () => {
  const context = editSurface(realGateContext(), 'beck-seam', /^## The seam across the three steps/, '## The seam');

  assert.match(rowOf(context, 'red-step1') ?? '', /^ {2}\[FAIL\] \[cls-05\] ask-class coverage -- red-step1 -- UNCOVERED "/);
});

test('the coverage rows read the classes they are given', () => {
  const seam = askCoverage(realGateContext(), roleSentences, [])
    .map(formatLine)
    .find((line) => line.includes(`${label} beck-seam -- `));

  assert.match(seam ?? '', /^ {2}\[FAIL\] \[cls-05\] ask-class coverage -- beck-seam -- UNCOVERED "/);
});

test('a changed role sentence fails both as stale and as uncovered', () => {
  const context = editSurface(realGateContext(), 'red-narrative', /\(choose and write/, '(pick and write');

  assert.equal(
    rowOf(context, 'red-narrative'),
    `  [FAIL] ${label} red-narrative -- UNCOVERED "The red step (pick and write the next ..."; STALE "The red step (choose and write the next ..."`,
  );
});

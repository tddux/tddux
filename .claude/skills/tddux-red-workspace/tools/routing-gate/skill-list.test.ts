import assert from 'node:assert/strict';
import { test } from 'node:test';

import { formatLine } from '../lib/report.ts';
import { buildContext, type GateContext } from './context.ts';
import { realGateContext } from './context-edits.ts';
import { skillList } from './skill-list.ts';

const label = '[cls-01] skill list -- skillNames matches the step-skill folders';

test('the real tree passes the skill list row', () => {
  const rows = skillList(realGateContext()).map(formatLine);

  assert.deepEqual(
    rows.filter((line) => line.includes(label)).map((line) => line.startsWith(`  [PASS] ${label}`)),
    [true],
  );
});

const fixture = (skillFolders: readonly string[]): GateContext =>
  buildContext({ corpusShown: '', corpusProblems: [], markdown: new Map(), skillFolders, cases: [], surfaces: [] });

const rowOf = (context: GateContext): string[] => skillList(context).map(formatLine).filter((line) => line.includes(label));

test('the passing row names the list and the exempt folders, under its header line', () => {
  assert.deepEqual(skillList(fixture(['tddux-coach', 'tddux-red', 'tddux-refactor', 'tddux-green'])).map(formatLine), [
    '[cls-01] skill list -- the routing skill list names every step-skill folder and nothing else',
    `  [PASS] ${label} -- skillNames (tddux-red, tddux-green, tddux-refactor) matches the skill folders less the exempt tddux-coach`,
    '',
  ]);
});

test('a skillNames entry with no folder fails the row naming the entry', () => {
  assert.deepEqual(rowOf(fixture(['tddux-coach', 'tddux-red', 'tddux-refactor'])), [
    `  [FAIL] ${label} -- skillNames names tddux-green, which is not a step-skill folder`,
  ]);
});

test('a row with two findings lists both, separated by a semicolon', () => {
  assert.deepEqual(rowOf(fixture(['tddux-blue', 'tddux-coach', 'tddux-red', 'tddux-refactor'])), [
    `  [FAIL] ${label} -- skillNames lacks the step-skill folder tddux-blue; skillNames names tddux-green, which is not a step-skill folder`,
  ]);
});

test('a folder missing from skillNames fails the row naming the folder', () => {
  assert.deepEqual(rowOf(fixture(['tddux-blue', 'tddux-coach', 'tddux-red', 'tddux-refactor', 'tddux-green'])), [
    `  [FAIL] ${label} -- skillNames lacks the step-skill folder tddux-blue`,
  ]);
});

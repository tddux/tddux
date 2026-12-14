import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { test } from 'node:test';

import { findings, summary } from './check-loop-table.ts';
import type { LoopTable } from './loop-table.ts';

const entry = path.join(import.meta.dirname, 'check-loop-table.ts');

const plain: LoopTable = {
  edges: [
    { from: 'red', to: 'green' },
    { from: 'green', to: 'refactor' },
    { from: 'refactor', to: 'done' },
  ],
};

test('a table whose only edges run red -> green -> refactor -> done gives no finding', () => {
  assert.deepEqual(findings(plain), []);
});

test('an unguarded edge back to red gives a cycle finding that names the path', () => {
  assert.deepEqual(findings({ edges: [...plain.edges, { from: 'refactor', to: 'red' }] }), ['cycle: red -> green -> refactor -> red']);
});

test('a reachable non-terminal step with no outgoing edge gives a dead-end finding', () => {
  assert.deepEqual(findings({ edges: plain.edges.filter((edge) => edge.from !== 'refactor') }), ['dead end: refactor has no edge out']);
});

test('summary of a table with a finding is the RED line and exit code 1; of a clean table the GREEN line and 0', () => {
  assert.deepEqual(
    [summary(plain), summary({ edges: [...plain.edges, { from: 'refactor', to: 'red' }, { from: 'green', to: 'preparation' }] })],
    [
      ['SUMMARY: LOOP-TABLE GREEN -- 4 states reachable from one test\'s red, no cycle, no dead end', 0],
      ['SUMMARY: LOOP-TABLE RED -- 2 finding(s)', 1],
    ],
  );
});

test('the CLI on the committed table exits 0 and ends on the GREEN summary', () => {
  const { status, stdout } = spawnSync(process.execPath, [entry], { encoding: 'utf8' });

  assert.deepEqual([status, stdout.trimEnd().split(/\r?\n/).at(-1)?.startsWith('SUMMARY: LOOP-TABLE GREEN')], [0, true]);
});

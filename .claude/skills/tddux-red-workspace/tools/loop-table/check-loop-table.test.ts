import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { test } from 'node:test';

import { findings, start, successors, summary } from './check-loop-table.ts';
import { loopTable, routes, type LoopTable, type Route } from './loop-table.ts';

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
  const [greenLine, greenCode] = summary(plain);

  assert.deepEqual(
    [greenLine.startsWith('SUMMARY: LOOP-TABLE GREEN -- 4 states reachable from one test\'s red, '), greenCode, summary({ edges: [...plain.edges, { from: 'refactor', to: 'red' }, { from: 'green', to: 'preparation' }] })],
    [true, 0, ['SUMMARY: LOOP-TABLE RED -- 2 finding(s)', 1]],
  );
});

test('an edge with a once flag fires only while its route counter is 0 and sets it to 1', () => {
  const table: LoopTable = { edges: [{ from: 'green', to: 'impasse-set-aside', once: 'impasse' }] };
  const taken = { ...start.counters, impasse: 1 } as const;

  assert.deepEqual(
    [successors(table, { step: 'green', counters: start.counters }), successors(table, { step: 'green', counters: taken })],
    [[{ step: 'impasse-set-aside', counters: taken }], []],
  );
});

test('a table edge that fires in no reachable state gives an unused-edge finding', () => {
  assert.deepEqual(findings({ edges: [...plain.edges, { from: 'preparation', to: 'red' }] }), ['unused edge: preparation -> red']);
});

// A copy of the committed table whose entry edge for the route has lost its once flag.
function seed(route: Route): LoopTable {
  return { edges: loopTable.edges.map((edge) => (edge.once === route ? { from: edge.from, to: edge.to } : edge)) };
}

routes.forEach((route) => {
  test(`the committed table with the once flag of ${route} removed gives a cycle finding`, () => {
    assert.equal(findings(seed(route)).some((finding) => finding.startsWith('cycle: ')), true);
  });
});

test('the committed table gives no finding, and the GREEN summary says test-list growth is outside the model', () => {
  assert.deepEqual(
    [findings(loopTable), summary(loopTable)],
    [[], ['SUMMARY: LOOP-TABLE GREEN -- 112 states reachable from one test\'s red, no cycle, no dead end, every edge used; test-list growth is outside the model', 0]],
  );
});

test('the CLI on the committed table exits 0 and ends on the GREEN summary', () => {
  const { status, stdout } = spawnSync(process.execPath, [entry], { encoding: 'utf8' });

  assert.deepEqual([status, stdout.trimEnd().split(/\r?\n/).at(-1)?.startsWith('SUMMARY: LOOP-TABLE GREEN')], [0, true]);
});

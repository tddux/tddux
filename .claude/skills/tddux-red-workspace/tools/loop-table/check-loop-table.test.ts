import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import path from 'node:path';
import { test } from 'node:test';
import { pathToFileURL } from 'node:url';

import { explore, findings as findingsOf, start, successors, summary } from './check-loop-table.ts';
import { loopTable, routes, type Edge, type LoopTable, type Route } from './loop-table.ts';

const entry = path.join(import.meta.dirname, 'check-loop-table.ts');
const findings = (table: LoopTable): string[] => findingsOf(explore(table));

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
  const [greenLine, greenCode] = summary(explore(plain));

  assert.deepEqual(
    [greenLine.startsWith('SUMMARY: LOOP-TABLE GREEN -- 8 states reachable from one test\'s red, with no other test set aside or with one, '), greenCode, summary(explore({ edges: [...plain.edges, { from: 'refactor', to: 'red' }, { from: 'green', to: 'preparation' }] }))],
    [true, 0, ['SUMMARY: LOOP-TABLE RED -- 2 finding(s)', 1]],
  );
});

test('an edge with a once flag fires only while its route counter is 0 and sets it to 1', () => {
  const table: LoopTable = { edges: [{ from: 'green', to: 'impasse-set-aside', once: 'impasse' }] };
  const taken = { ...start.counters, impasse: 1 } as const;

  assert.deepEqual(
    [successors(table, { step: 'green', counters: start.counters, skip: 0, aside: 0, own: 0 }), successors(table, { step: 'green', counters: taken, skip: 0, aside: 0, own: 0 })],
    [[{ step: 'impasse-set-aside', counters: taken, skip: 0, aside: 0, own: 0 }], []],
  );
});

test('an edge that takes a set-aside fires only while the budget is free, raises the skip and aside counts and marks this test set aside', () => {
  const table: LoopTable = { edges: [{ from: 'green', to: 'impasse-set-aside', once: 'impasse', budget: 'free', setAside: 'take' }] };

  assert.deepEqual(
    [
      successors(table, { ...start, step: 'green' }),
      successors(table, { ...start, step: 'green', aside: 1 }),
      successors(table, { ...start, step: 'green', skip: 1 }),
    ],
    [[{ step: 'impasse-set-aside', counters: { ...start.counters, impasse: 1 }, skip: 1, aside: 1, own: 1 }], [], []],
  );
});

test('a restore edge lowers the aside count, leaves the skip count and marks this test no longer set aside', () => {
  const table: LoopTable = { edges: [{ from: 'impasse-set-aside', to: 'red', setAside: 'restore' }] };

  assert.deepEqual(successors(table, { ...start, step: 'impasse-set-aside', skip: 1, aside: 1, own: 1 }), [{ ...start, skip: 1, aside: 0, own: 0 }]);
});

test('a take on two set-asides stays at two and a restore on none stays at none', () => {
  const table: LoopTable = { edges: [{ from: 'green', to: 'impasse-set-aside', setAside: 'take' }, { from: 'impasse-set-aside', to: 'red', setAside: 'restore' }] };

  assert.deepEqual(
    [successors(table, { ...start, step: 'green', skip: 2, aside: 2 }), successors(table, { ...start, step: 'impasse-set-aside', skip: 1, aside: 0 })],
    [[{ ...start, step: 'impasse-set-aside', skip: 2, aside: 2, own: 1 }], [{ ...start, skip: 1, aside: 0 }]],
  );
});

test('a restore on two set-asides leaves one in place', () => {
  const table: LoopTable = { edges: [{ from: 'impasse-set-aside', to: 'red', setAside: 'restore' }] };

  assert.deepEqual(successors(table, { ...start, step: 'impasse-set-aside', skip: 2, aside: 2, own: 1 }), [{ ...start, skip: 2, aside: 1 }]);
});

test('a spent edge fires only while the skip or aside count is above 0', () => {
  const table: LoopTable = { edges: [{ from: 'green', to: 'stopped', budget: 'spent' }] };

  assert.deepEqual(
    [
      successors(table, { ...start, step: 'green' }),
      successors(table, { ...start, step: 'green', aside: 1 }),
      successors(table, { ...start, step: 'green', skip: 1 }),
    ],
    [[], [{ ...start, step: 'stopped', aside: 1 }], [{ ...start, step: 'stopped', skip: 1 }]],
  );
});

test('the check explores from both starts: an edge only the start with another test set aside reaches is not unused', () => {
  assert.deepEqual(findings({ edges: [...plain.edges, { from: 'green', to: 'stopped', budget: 'spent' }] }), []);
});

test('a cycle and a dead end that both starts reach are each reported once, named without counts', () => {
  assert.deepEqual(findings({ edges: [...plain.edges, { from: 'refactor', to: 'red' }, { from: 'green', to: 'preparation' }] }), [
    'cycle: red -> green -> refactor -> red',
    'dead end: preparation has no edge out',
  ]);
});

test('a reachable state with two set-asides in place gives a finding that names it', () => {
  const table: LoopTable = {
    edges: [
      { from: 'red', to: 'green' },
      { from: 'green', to: 'impasse-set-aside', once: 'impasse', setAside: 'take' },
      { from: 'impasse-set-aside', to: 'red', setAside: 'restore' },
      { from: 'green', to: 'refactor' },
      { from: 'refactor', to: 'done' },
    ],
  };

  assert.deepEqual(findings(table), ['two set-asides in place: impasse-set-aside[impasse]{skip 1, aside 2, own 1}']);
});

test('a take on a test already set aside once gives a set-aside-twice finding that names the state', () => {
  const table: LoopTable = {
    edges: [
      { from: 'red', to: 'green' },
      { from: 'green', to: 'impasse-set-aside', once: 'impasse', budget: 'free', setAside: 'take' },
      { from: 'impasse-set-aside', to: 'red', setAside: 'restore' },
      { from: 'green', to: 'preparation', once: 'preparation', setAside: 'take' },
      { from: 'preparation', to: 'prepared-red', setAside: 'restore' },
      { from: 'prepared-red', to: 'green' },
      { from: 'green', to: 'refactor' },
      { from: 'refactor', to: 'done' },
    ],
  };

  assert.deepEqual(findings(table), [
    'two set-asides in place: preparation[preparation]{skip 1, aside 2, own 1}',
    'a test set aside twice: preparation[preparation,impasse]{skip 2, aside 1, own 1}',
  ]);
});

test('a table edge that fires in no reachable state gives an unused-edge finding', () => {
  assert.deepEqual(findings({ edges: [...plain.edges, { from: 'preparation', to: 'red' }] }), ['unused edge: preparation -> red']);
});

// A copy of the committed table whose entry edges for the route have lost their once flag, with any budget guard and
// set-aside effect.
function seed(route: Route): LoopTable {
  return { edges: loopTable.edges.map((edge) => (edge.once === route ? { from: edge.from, to: edge.to } : edge)) };
}

routes.forEach((route) => {
  test(`the committed table with the once flag of ${route} removed gives a cycle finding`, () => {
    assert.equal(findings(seed(route)).some((finding) => finding.startsWith('cycle: ')), true);
  });
});

// A copy of the committed table whose entry edge for the route that takes a set-aside on a free budget has lost its
// budget guard.
function unguarded(route: Route): LoopTable {
  return {
    edges: loopTable.edges.map((edge) =>
      edge.once === route && edge.budget === 'free' && edge.setAside === 'take' ? { from: edge.from, to: edge.to, once: route, setAside: edge.setAside } : edge,
    ),
  };
}

test('the committed table with the free guard removed from the impasse edge gives a two-set-asides finding', () => {
  assert.equal(findings(unguarded('impasse')).some((finding) => finding.startsWith('two set-asides in place: ')), true);
});

test('the committed table with the free guard removed from the preparation edge gives a set-aside-twice finding and a two-set-asides finding', () => {
  const seeded = findings(unguarded('preparation'));

  assert.deepEqual(
    [seeded.some((finding) => finding.startsWith('a test set aside twice: ')), seeded.some((finding) => finding.startsWith('two set-asides in place: '))],
    [true, true],
  );
});

test('the committed table gives no finding, and the GREEN summary says test-list growth is outside the model', () => {
  assert.deepEqual(
    [findings(loopTable), summary(explore(loopTable))],
    [[], ['SUMMARY: LOOP-TABLE GREEN -- 149 states reachable from one test\'s red, with no other test set aside or with one, no cycle, no dead end, no second set-aside, every edge used; test-list growth is outside the model', 0]],
  );
});

test('the CLI on the committed table exits 0 and ends on the GREEN summary', () => {
  const { status, stdout } = spawnSync(process.execPath, [entry], { encoding: 'utf8' });

  assert.deepEqual([status, stdout.trimEnd().split(/\r?\n/).at(-1)?.startsWith('SUMMARY: LOOP-TABLE GREEN')], [0, true]);
});

test('a dead end reached with two routes taken names the state with the routes comma-separated', () => {
  const table: LoopTable = { edges: [{ from: 'red', to: 'preparation', once: 'preparation' }, { from: 'preparation', to: 'green', once: 'impasse' }] };

  assert.deepEqual(findings(table), ['dead end: green[preparation,impasse] has no edge out']);
});

test('a restore while nothing of this test is set aside gives a finding that names the state it enters', () => {
  const table: LoopTable = {
    edges: [
      { from: 'red', to: 'green', setAside: 'restore' },
      { from: 'green', to: 'done', budget: 'free' },
      { from: 'green', to: 'stopped', budget: 'spent' },
    ],
  };

  assert.deepEqual(findings(table), ['restore with nothing of this test set aside: green{skip 0, aside 0, own 0}', 'unused edge: green -> stopped']);
});

test('the committed table with a restore added to red -> green gives a restore-with-nothing-set-aside finding', () => {
  const seeded: LoopTable = { edges: loopTable.edges.map((edge): Edge => (edge.from === 'red' && edge.to === 'green' ? { ...edge, setAside: 'restore' } : edge)) };

  assert.equal(findings(seeded).some((finding) => finding.startsWith('restore with nothing of this test set aside: ')), true);
});

test('a test that reaches done with its own set-aside still in place gives a finding that names the state', () => {
  const table: LoopTable = {
    edges: [
      { from: 'red', to: 'green' },
      { from: 'green', to: 'preparation', budget: 'free', setAside: 'take' },
      { from: 'green', to: 'refactor', budget: 'spent' },
      { from: 'preparation', to: 'green' },
      { from: 'refactor', to: 'done' },
    ],
  };

  assert.deepEqual(findings(table), ['done with this test still set aside: done{skip 1, aside 1, own 1}']);
});

// The committed table with the restore effect removed from each restore edge in turn.
loopTable.edges
  .filter((edge) => edge.setAside === 'restore')
  .forEach((restore) => {
    test(`the committed table with the restore removed from ${restore.from} -> ${restore.to} gives a done-with-this-test-still-set-aside finding`, () => {
      const seeded: LoopTable = { edges: loopTable.edges.map((edge): Edge => (edge === restore ? { from: edge.from, to: edge.to } : edge)) };

      assert.equal(findings(seeded).some((finding) => finding.startsWith('done with this test still set aside: ')), true);
    });
  });

test('a state already searched is not searched again along a second path, so a cycle through it is reported once', () => {
  const table: LoopTable = {
    edges: [
      { from: 'red', to: 'green' },
      { from: 'red', to: 'refactor' },
      { from: 'green', to: 'refactor' },
      { from: 'refactor', to: 'red' },
    ],
  };

  assert.deepEqual(findings(table), ['cycle: red -> green -> refactor -> red']);
});

test('a dead end reached along two paths is reported once', () => {
  const table: LoopTable = { edges: [{ from: 'red', to: 'green' }, { from: 'red', to: 'refactor' }, { from: 'green', to: 'refactor' }] };

  assert.deepEqual(findings(table), ['dead end: refactor has no edge out']);
});

test('the CLI on a table with a cycle prints the finding row, ends on the RED summary and exits 1', () => {
  // An --import hook hands the checker, for its own import of loop-table.ts, the committed table plus refactor -> red.
  const table = JSON.stringify(pathToFileURL(path.join(import.meta.dirname, 'loop-table.ts')).href);
  const seeded = `import { loopTable as committed } from ${table}; export * from ${table}; export const loopTable = { edges: [...committed.edges, { from: 'refactor', to: 'red' }] };`;
  const hook = `import { registerHooks } from 'node:module'; registerHooks({ resolve: (specifier, context, next) => specifier === './loop-table.ts' && context.parentURL.endsWith('/check-loop-table.ts') ? { url: ${JSON.stringify(`data:text/javascript,${encodeURIComponent(seeded)}`)}, shortCircuit: true } : next(specifier, context) });`;
  const { status, stdout } = spawnSync(process.execPath, ['--import', `data:text/javascript,${encodeURIComponent(hook)}`, entry], { encoding: 'utf8' });
  const lines = stdout.trimEnd().split(/\r?\n/);
  const expected = findings({ edges: [...loopTable.edges, { from: 'refactor', to: 'red' }] });

  assert.deepEqual(
    [status, lines.slice(0, -1), lines.at(-1)],
    [1, expected.map((finding) => `  [FAIL] loop table -- ${finding}`), `SUMMARY: LOOP-TABLE RED -- ${String(expected.length)} finding(s)`],
  );
});

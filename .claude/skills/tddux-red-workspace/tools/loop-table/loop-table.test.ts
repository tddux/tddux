import assert from 'node:assert/strict';
import { test } from 'node:test';

import { childStart, explore, findings, start, starts, successors, type State } from './check-loop-table.ts';
import { loopTable, routes, type Edge, type LoopTable, type Step } from './loop-table.ts';

// The states a walk along the given steps passes through, from the given start of one test's red; it stops at the
// first step no successor of the current state has.
function walk(path: readonly Step[], from: State = start): Step[] {
  const reached: Step[] = [from.step];
  let current: State = from;

  for (const step of path) {
    const next = successors(loopTable, current).find((state) => state.step === step);

    if (next === undefined) {
      break;
    }

    reached.push(next.step);
    current = next;
  }

  return reached;
}

// The steps reachable from the given state before the test next enters green.
function stepsBeforeGreen(from: State): Set<Step> {
  const reached = new Set<Step>();
  const seen = new Set<string>();
  const queue: State[] = [from];

  for (const state of queue) {
    if (state.step === 'green' || seen.has(JSON.stringify(state))) {
      continue;
    }

    seen.add(JSON.stringify(state));
    reached.add(state.step);
    queue.push(...successors(loopTable, state));
  }

  return reached;
}

test('a test that passes on its own run after a preparation stops: done is out of reach until the test goes through green', () => {
  const counters = { ...start.counters, preparation: 1 } as const;
  const reached = [
    stepsBeforeGreen({ step: 'preparation', counters, skip: 1, aside: 1, own: 1 }),
    stepsBeforeGreen({ step: 'unwritten-preparation', counters, skip: 1, aside: 0, own: 0 }),
  ];

  assert.deepEqual(
    reached.map((steps) => [steps.has('done'), steps.has('stopped')]),
    [
      [false, true],
      [false, true],
    ],
  );
});

test('a preparation with the budget spent can stop before the test is written again', () => {
  const steps = successors(loopTable, { step: 'unwritten-preparation', counters: { ...start.counters, preparation: 1 }, skip: 1, aside: 0, own: 0 }).map((state) => state.step);

  assert.deepEqual(steps, ['prepared-red', 'stopped']);
});

test('red -> green -> refactor -> done is a path of the committed table', () => {
  assert.deepEqual(walk(['green', 'refactor', 'done']), ['red', 'green', 'refactor', 'done']);
});

test('each route is entered from green only by edges that carry its once flag, and the two preparation edges carry complementary budget guards', () => {
  assert.deepEqual(
    routes.map((route) => loopTable.edges.filter((edge) => edge.once === route).map((edge) => [edge.from, edge.to, edge.budget])),
    [
      [
        ['green', 'preparation', 'free'],
        ['green', 'unwritten-preparation', 'spent'],
      ],
      [['green', 'expectation-hand-back', undefined]],
      [['green', 'impasse-set-aside', 'free']],
      [['green', 'impasse-refused', 'spent']],
    ],
  );
});

test('an impasse hand-back with the budget spent goes back to green at most once, and then green takes the low-priority transformation', () => {
  assert.deepEqual(
    [walk(['green', 'impasse-refused', 'green', 'impasse-refused'], childStart), walk(['green', 'impasse-refused', 'green', 'refactor', 'done'], childStart)],
    [
      ['red', 'green', 'impasse-refused', 'green'],
      ['red', 'green', 'impasse-refused', 'green', 'refactor', 'done'],
    ],
  );
});

test('the committed table whose spent-budget impasse edge keeps its budget guard but loses its once flag gives a cycle through impasse-refused', () => {
  const seeded: LoopTable = { edges: loopTable.edges.map((edge): Edge => (edge.once === 'refused-impasse' ? { from: edge.from, to: edge.to, budget: 'spent' } : edge)) };

  assert.equal(findings(explore(seeded)).includes('cycle: red -> green -> impasse-refused -> green'), true);
});

test('every edge into red or prepared-red leaves a step that only a once edge enters', () => {
  const into = (step: Step) => loopTable.edges.filter((edge) => edge.to === step);

  assert.deepEqual(
    [...into('red'), ...into('prepared-red')].map((edge) => [edge.from, into(edge.from).map((entry) => entry.once)]),
    [
      ['impasse-set-aside', ['impasse']],
      ['expectation-hand-back', ['expectation']],
      ['preparation', ['preparation']],
      ['unwritten-preparation', ['preparation']],
    ],
  );
});

test('impasse then preparation goes through unwritten-preparation and reaches done', () => {
  const path = ['green', 'impasse-set-aside', 'red', 'green', 'unwritten-preparation', 'prepared-red', 'green', 'refactor', 'done'] as const;

  assert.deepEqual(walk(path), ['red', ...path]);
});

test('after an impasse the preparation edge that sets the test aside does not fire', () => {
  assert.deepEqual(walk(['green', 'impasse-set-aside', 'red', 'green', 'preparation']), ['red', 'green', 'impasse-set-aside', 'red', 'green']);
});

test('from the start with another test set aside, the impasse edge never fires and a preparation goes through unwritten-preparation', () => {
  const path = ['green', 'unwritten-preparation', 'prepared-red', 'green', 'refactor', 'done'] as const;
  const reached = new Set<Step>();
  const seen = new Set<string>();
  const queue: State[] = [childStart];

  for (const state of queue) {
    if (!seen.has(JSON.stringify(state))) {
      seen.add(JSON.stringify(state));
      reached.add(state.step);
      queue.push(...successors(loopTable, state));
    }
  }

  assert.deepEqual([reached.has('impasse-set-aside'), reached.has('preparation'), walk(path, childStart)], [false, false, ['red', ...path]]);
});

// Whether every state at green that either start reaches under the table has a successor at refactor.
function everyGreenReachesRefactor(table: LoopTable): boolean {
  const reached = new Map<string, State>();
  const queue: State[] = [...starts];

  for (const state of queue) {
    if (!reached.has(JSON.stringify(state))) {
      reached.set(JSON.stringify(state), state);
      queue.push(...successors(table, state));
    }
  }

  return [...reached.values()].filter((state) => state.step === 'green').every((state) => successors(table, state).some((next) => next.step === 'refactor'));
}

test('from every state either start reaches, a state at green has refactor among its successors, so a whole first green needs no route', () => {
  const seeded: LoopTable = { edges: loopTable.edges.map((edge): Edge => (edge.from === 'green' && edge.to === 'refactor' ? { ...edge, once: 'impasse' } : edge)) };

  assert.deepEqual([everyGreenReachesRefactor(loopTable), everyGreenReachesRefactor(seeded)], [true, false]);
});

test('the table has no green -> green edge: a fix in place stays inside the green step', () => {
  const greenToGreen = (table: LoopTable) => table.edges.filter((edge) => edge.from === 'green' && edge.to === 'green');
  const seeded: LoopTable = { edges: [...loopTable.edges, { from: 'green', to: 'green' }] };

  assert.deepEqual([greenToGreen(loopTable), greenToGreen(seeded)], [[], [{ from: 'green', to: 'green' }]]);
});

test('no state reachable from either start has two set-asides in place or a test set aside twice', () => {
  const found = findings(explore(loopTable));

  assert.deepEqual(
    [found.some((finding) => finding.startsWith('two set-asides in place') || finding.startsWith('a test set aside twice')), found],
    [false, []],
  );
});

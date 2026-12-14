import assert from 'node:assert/strict';
import { test } from 'node:test';

import { start, successors, type State } from './check-loop-table.ts';
import { loopTable, routes, type Step } from './loop-table.ts';

// The states a walk along the given steps passes through, from the start of one test's red; it stops at the first
// step no successor of the current state has.
function walk(path: readonly Step[]): Step[] {
  const reached: Step[] = [start.step];
  let current: State = start;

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
  const reached = stepsBeforeGreen({ step: 'preparation', counters: { ...start.counters, preparation: 1 }, skip: 0, aside: 0 });

  assert.deepEqual([reached.has('done'), reached.has('stopped')], [false, true]);
});

test('red -> green -> refactor -> done is a path of the committed table', () => {
  assert.deepEqual(walk(['green', 'refactor', 'done']), ['red', 'green', 'refactor', 'done']);
});

test('each route is entered from green by exactly one edge, and that edge carries the route\'s once flag', () => {
  assert.deepEqual(
    routes.map((route) => loopTable.edges.filter((edge) => edge.once === route).map((edge) => edge.from)),
    routes.map(() => ['green']),
  );
});

test('every edge into red or prepared-red leaves a step that only a once edge enters', () => {
  const into = (step: Step) => loopTable.edges.filter((edge) => edge.to === step);

  assert.deepEqual(
    [...into('red'), ...into('prepared-red')].map((edge) => [edge.from, into(edge.from).map((entry) => entry.once)]),
    [
      ['impasse-set-aside', ['impasse']],
      ['expectation-hand-back', ['expectation']],
      ['preparation', ['preparation']],
    ],
  );
});

test('impasse then preparation reaches done', () => {
  const path = ['green', 'impasse-set-aside', 'red', 'green', 'preparation', 'prepared-red', 'green', 'refactor', 'done'] as const;

  assert.deepEqual(walk(path), ['red', ...path]);
});

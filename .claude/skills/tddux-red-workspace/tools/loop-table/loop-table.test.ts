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

test('red -> green -> refactor -> done is a path of the committed table', () => {
  assert.deepEqual(walk(['green', 'refactor', 'done']), ['red', 'green', 'refactor', 'done']);
});

test('each route is entered from green by exactly one edge, and that edge carries the route\'s once flag', () => {
  assert.deepEqual(
    routes.map((route) => loopTable.edges.filter((edge) => edge.once === route).map((edge) => edge.from)),
    routes.map(() => ['green']),
  );
});

test('every edge into red leaves a step that only a once edge enters', () => {
  const into = (step: Step) => loopTable.edges.filter((edge) => edge.to === step);

  assert.deepEqual(
    into('red').map((edge) => [edge.from, into(edge.from).map((entry) => entry.once)]),
    [
      ['impasse-set-aside', ['impasse']],
      ['preparation', ['preparation']],
      ['expectation-hand-back', ['expectation']],
      ['rewind', ['rewind']],
    ],
  );
});

test('impasse then preparation reaches done', () => {
  const path = ['green', 'impasse-set-aside', 'red', 'green', 'preparation', 'red', 'green', 'refactor', 'done'] as const;

  assert.deepEqual(walk(path), ['red', ...path]);
});

test('rewind then impasse reaches done, and stopped when the earlier code is missing', () => {
  const path = ['green', 'rewind', 'red', 'green', 'impasse-set-aside', 'red', 'green', 'refactor', 'done'] as const;

  assert.deepEqual([walk(path), walk(['green', 'rewind', 'stopped'])], [['red', ...path], ['red', 'green', 'rewind', 'stopped']]);
});

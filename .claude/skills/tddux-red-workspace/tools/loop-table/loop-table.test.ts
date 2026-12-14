import assert from 'node:assert/strict';
import { test } from 'node:test';

import { start, successors, type State } from './check-loop-table.ts';
import { loopTable, type Step } from './loop-table.ts';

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

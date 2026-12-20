import assert from 'node:assert/strict';
import { dirname, join } from 'node:path';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

import { evalsRoots } from './cases.ts';
import { planRuns, readRunSet } from './run-set.ts';

const repo = join(dirname(fileURLToPath(import.meta.url)), '..', '..');

test('the release-37 run set plans the 52 runs Lars approved, half at the release ref and half at tddux@0.1.1', () => {
  const plan = planRuns(readRunSet(join(repo, 'evals', 'results', 'release-37')), evalsRoots(repo));

  assert.equal(plan.length, 52);
  assert.equal(plan.filter((run) => run.runDir.includes('/rel-')).length, 26);
  assert.equal(plan.filter((run) => run.runDir.includes('/base-')).length, 26);
});

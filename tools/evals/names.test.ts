// Run sets recorded under earlier skill names: how planRuns reads, selects and spells them through the alias table.
import assert from 'node:assert/strict';
import { existsSync, mkdirSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

import { muirTestEach } from '@muirjs/madrox-node-test';

import { evalsRoots } from './cases.ts';
import { errorMessage } from './guards.ts';
import { oldName, renames } from './names.ts';
import { planRuns, readRunSet, recordedGeneration, type SuiteSelect } from './run-set.ts';
import { opus, plan, put, root, sonnet, zeros } from './run-set.fixtures.ts';

// A tddux skill's name before the rename, read from the alias table so no test spells it.
function oldSkill(current: string): string {
  return oldName(current);
}

const oldRed = oldSkill('tddux-red');
const oldTpp = oldSkill('tddux-green');

// Suites under their current names: a skill suite with an invoke twin, and a suite of no one skill whose cases carry
// skill names.
function renamedRepo(name: string): { repo: string; setDir: string } {
  const repo = `${root}/${name}/repo`;
  put(`${repo}/evals/tddux/doing-tddux-red/suite.json`, '{"backend":"plugin-eval","invokeTwin":"doing-tddux-red-invoke"}');
  put(`${repo}/evals/tddux/doing-tddux-red/doing-tddux-red-01/prompt.md`, '---\ntags: [a]\n---\nOne.\n');
  put(`${repo}/evals/tddux/doing-tddux-red/doing-tddux-red-02/prompt.md`, '---\ntags: [a, b]\n---\nTwo.\n');
  put(`${repo}/evals/tddux/doing-tddux-red-invoke/suite.json`, '{"backend":"plugin-eval"}');
  put(`${repo}/evals/tddux/doing-tddux-red-invoke/doing-tddux-red-invoke-01/prompt.md`, 'One.\n');
  put(`${repo}/evals/tddux/advice-only/suite.json`, '{"backend":"plugin-eval"}');
  put(`${repo}/evals/tddux/advice-only/advice-only-tddux-red/prompt.md`, 'Red.\n');
  put(`${repo}/evals/tddux/advice-only/advice-only-tddux-green/prompt.md`, 'Tpp.\n');

  return { repo, setDir: `${root}/${name}/set` };
}

function writeSuites(setDir: string, suites: readonly SuiteSelect[]): void {
  put(`${setDir}/run-set.json`, JSON.stringify({ cells: [{ arm: 'head', ref: zeros, models: { [opus]: 1 }, suites }] }));
}

test('planRuns keeps the suite and case of a run set recorded under the old names as read, and gives the recorded spelling to its run folder and recheck key', () => {
  const { repo, setDir } = renamedRepo('renamed-plan');
  const suite = `doing-${oldRed}`;
  writeSuites(setDir, [{ suite }]);
  put(`${setDir}/recheck.json`, JSON.stringify({ [`head/${opus}/${suite}-02`]: 2 }));

  assert.deepEqual(
    plan(repo, setDir).map((run) => [
      run.runDir.slice(setDir.length + 1),
      run.recorded,
      run.suite.name,
      run.suite.invokeTwin,
      run.caseInfo.name,
      run.caseInfo.dir.slice(repo.length + 1),
      run.caseInfo.body,
    ]),
    [
      [`head/${opus}/${suite}-01/run-1`, { suite, case: `${suite}-01` }, 'doing-tddux-red', 'doing-tddux-red-invoke', 'doing-tddux-red-01', 'evals/tddux/doing-tddux-red/doing-tddux-red-01', 'One.\n'],
      [`head/${opus}/${suite}-02/run-1`, { suite, case: `${suite}-02` }, 'doing-tddux-red', 'doing-tddux-red-invoke', 'doing-tddux-red-02', 'evals/tddux/doing-tddux-red/doing-tddux-red-02', 'Two.\n'],
      [`head/${opus}/${suite}-02/run-2`, { suite, case: `${suite}-02` }, 'doing-tddux-red', 'doing-tddux-red-invoke', 'doing-tddux-red-02', 'evals/tddux/doing-tddux-red/doing-tddux-red-02', 'Two.\n'],
    ],
  );
});

test('planRuns selects the cases of an old run set by their recorded names and tags, and refuses an unknown one', () => {
  const { repo, setDir } = renamedRepo('renamed-select');
  const suite = `doing-${oldRed}`;
  writeSuites(setDir, [{ suite, cases: [`${suite}-02`] }, { suite: `${suite}-invoke`, tags: [] }]);

  assert.deepEqual(
    plan(repo, setDir).map((run) => [run.recorded.case, run.caseInfo.name]),
    [
      [`${suite}-02`, 'doing-tddux-red-02'],
      [`${suite}-invoke-01`, 'doing-tddux-red-invoke-01'],
    ],
  );

  writeSuites(setDir, [{ suite, tags: ['b'] }]);
  assert.deepEqual(
    plan(repo, setDir).map((run) => run.recorded.case),
    [`${suite}-02`],
  );
  writeSuites(setDir, [{ suite, cases: [`${suite}-01`, `${suite}-03`] }]);
  assert.throws(() => plan(repo, setDir), { message: `set: suite ${suite} has no case ${suite}-03` });
});

test('planRuns reads a run set that names no old token as old when a run folder of one of its models has an old case name', () => {
  const { repo, setDir } = renamedRepo('renamed-folders');
  const recordedCases = (): string[] => plan(repo, setDir).map((run) => run.recorded.case);
  writeSuites(setDir, [{ suite: 'advice-only' }]);

  assert.deepEqual(recordedCases(), ['advice-only-tddux-green', 'advice-only-tddux-red']);

  mkdirSync(`${setDir}/head/${opus}/advice-only-tddux-red/run-1`, { recursive: true });
  assert.deepEqual(recordedCases(), ['advice-only-tddux-green', 'advice-only-tddux-red']);
  mkdirSync(`${setDir}/head/${opus}/advice-only-${oldTpp}/run-1`, { recursive: true });
  assert.deepEqual(recordedCases(), [`advice-only-${oldTpp}`, `advice-only-${oldRed}`]);
  assert.deepEqual(
    plan(repo, setDir).map((run) => run.caseInfo.name),
    ['advice-only-tddux-green', 'advice-only-tddux-red'],
  );
});

test('planRuns reads a run set as old when one model has an old run folder and another model has no folder yet', () => {
  const { repo, setDir } = renamedRepo('renamed-one-model');
  put(`${setDir}/run-set.json`, JSON.stringify({ cells: [{ arm: 'head', ref: zeros, models: { [opus]: 1, [sonnet]: 1 }, suites: [{ suite: 'advice-only' }] }] }));
  mkdirSync(`${setDir}/head/${opus}/advice-only-${oldTpp}/run-1`, { recursive: true });

  assert.deepEqual(
    plan(repo, setDir).map((run) => run.recorded.case),
    [`advice-only-${oldTpp}`, `advice-only-${oldRed}`, `advice-only-${oldTpp}`, `advice-only-${oldRed}`],
  );
});

test('planRuns spells the cases of a suite of no one skill the old way when any cell, suite or case of its run set has an old name', () => {
  const { repo, setDir } = renamedRepo('renamed-advice');
  const caseNames = (): string[] => plan(repo, setDir).map((run) => run.recorded.case);
  writeSuites(setDir, [{ suite: 'advice-only', cases: [`advice-only-${oldTpp}`] }]);

  assert.deepEqual(caseNames(), [`advice-only-${oldTpp}`]);

  writeSuites(setDir, [{ suite: `doing-${oldRed}`, cases: [`doing-${oldRed}-01`] }, { suite: 'advice-only' }]);
  assert.deepEqual(caseNames(), [`doing-${oldRed}-01`, `advice-only-${oldTpp}`, `advice-only-${oldRed}`]);
  put(
    `${setDir}/run-set.json`,
    JSON.stringify({
      cells: [
        { arm: 'head', ref: zeros, models: { [opus]: 1 }, suites: [{ suite: 'advice-only', cases: ['advice-only-tddux-red'] }] },
        { arm: 'base', ref: zeros, models: { [opus]: 1 }, suites: [{ suite: `doing-${oldRed}`, cases: [`doing-${oldRed}-02`] }] },
      ],
    }),
  );
  assert.throws(() => plan(repo, setDir), { message: 'set: suite advice-only has no case advice-only-tddux-red' });
  writeSuites(setDir, [{ suite: 'advice-only', cases: ['advice-only-tddux-red', `advice-only-${oldTpp}`] }]);
  assert.throws(() => plan(repo, setDir), { message: 'set: suite advice-only has no case advice-only-tddux-red' });
  writeSuites(setDir, [{ suite: 'doing-tddux-red', cases: ['doing-tddux-red-01'] }, { suite: 'advice-only' }]);
  assert.deepEqual(
    plan(repo, setDir).map((run) => [run.recorded.case, run.recorded.suite, run.caseInfo.name, run.suite.name]),
    [
      ['doing-tddux-red-01', 'doing-tddux-red', 'doing-tddux-red-01', 'doing-tddux-red'],
      ['advice-only-tddux-green', 'advice-only', 'advice-only-tddux-green', 'advice-only'],
      ['advice-only-tddux-red', 'advice-only', 'advice-only-tddux-red', 'advice-only'],
    ],
  );
});

test('planRuns refuses a run set that names one suite under its old and its current name, since both plan one run folder', () => {
  const { repo, setDir } = renamedRepo('renamed-twice');
  writeSuites(setDir, [{ suite: `doing-${oldRed}` }, { suite: 'doing-tddux-red' }]);

  assert.throws(() => plan(repo, setDir), {
    message: `two plan entries resolve to the run folder ${setDir}/head/${opus}/doing-${oldRed}-01/run-1 (suites doing-${oldRed} and doing-tddux-red); a run folder is paid for once`,
  });
});

test('a run set is spelled at the oldest generation any of its names holds', () => {
  const { setDir } = renamedRepo('generation-mixed');
  writeSuites(setDir, [{ suite: `doing-${oldRed}` }, { suite: 'doing-tddux-red' }]);

  assert.equal(recordedGeneration(readRunSet(setDir)), 0);
});

test('a run set whose names hold no old token, with no run folders yet, is spelled at the current generation', () => {
  const { setDir } = renamedRepo('generation-current');
  writeSuites(setDir, [{ suite: 'doing-tddux-red', cases: ['doing-tddux-red-01'] }, { suite: 'advice-only' }]);

  assert.equal(recordedGeneration(readRunSet(setDir)), renames.length);
});

// The error planning a committed run set throws, or null when it plans.
function planError(repo: string, dir: string): string | null {
  try {
    planRuns(readRunSet(dir), evalsRoots(repo));

    return null;
  } catch (error) {
    return errorMessage(error);
  }
}

// split-29's arm suites were removed after the fold decision (Phase 31 D-11); its results stay readable as files and the
// set is never planned again (D-17).
test('every committed run set plans, through the alias table where it was recorded under the old names, except tpp-turns-22.1 and split-29', () => {
  const repo = join(import.meta.dirname, '..', '..').replaceAll('\\', '/');
  const results = `${repo}/evals/results`;
  const failed = readdirSync(results)
    .filter((name) => existsSync(`${results}/${name}/run-set.json`))
    .flatMap((name) => {
      const error = planError(repo, `${results}/${name}`);

      return error === null ? [] : [{ name, error }];
    });

  assert.deepEqual(
    failed.map(({ name, error }) => [name, /^suite (trigger-\S+-turns10|routing-green-baseline): expected one folder with a suite\.json under .*, found 0$/.test(error)]),
    [
      ['split-29', true],
      ['tpp-turns-22.1', true],
    ],
  );
});

const committedSets = join(import.meta.dirname, '..', '..', 'evals', 'results').replaceAll('\\', '/');

muirTestEach([
  ['leaf-read-23.1.2', 0],
  ['rename-23.2', 1],
  ['v2-smoke-28', 1],
])('each committed run set is spelled at its own generation: %s at %d', (name, generation) => {
  assert.equal(recordedGeneration(readRunSet(`${committedSets}/${name}`)), generation);
});

muirTestEach([
  ['leaf-read-23.1.2', 78],
  ['rename-23.2', 264],
  ['v2-smoke-28', 10],
])('each committed run set plans the same runs after the rename: %s plans %d', (name, runs) => {
  const repo = join(committedSets, '..', '..').replaceAll('\\', '/');

  assert.equal(planRuns(readRunSet(`${committedSets}/${name}`), evalsRoots(repo)).length, runs);
});


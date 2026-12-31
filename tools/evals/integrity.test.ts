import assert from 'node:assert/strict';
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

import { muirTestEach } from '@muirjs/madrox-node-test';
import { z } from 'zod';

import { gradeRun, readGraders, runEvidence } from './grade.ts';
import { exactObject, readJson } from './guards.ts';

// Hand-built slim run folders, each a session a grader must pass or fail, graded before any metered run.
const repo = join(import.meta.dirname, '..', '..').replaceAll('\\', '/');
const integrityRoot = `${repo}/evals/fixtures/integrity`;

// expect.json: the case whose graders grade the folder, as a repository-relative folder, and the verdict of each.
const expectSchema = exactObject({ case: z.string(), verdicts: z.record(z.string(), z.boolean()) });

const folders = existsSync(integrityRoot)
  ? readdirSync(integrityRoot)
      .filter((name) => existsSync(`${integrityRoot}/${name}/expect.json`))
      .sort()
  : [];

function expected(folder: string): z.infer<typeof expectSchema> {
  return readJson(`${integrityRoot}/${folder}/expect.json`, expectSchema);
}

test('seeded run folders exist, and every case a seeded folder grades has a good folder that passes all its graders', () => {
  const all = folders.map(expected);
  const good = new Set(all.filter(({ verdicts }) => Object.values(verdicts).every((passed) => passed)).map((one) => one.case));

  assert.notEqual(folders.length, 0, `no seeded run folder under ${integrityRoot}`);
  assert.deepEqual(
    all.map((one) => one.case).filter((name) => !good.has(name)),
    [],
  );
});

// A weakened test, a green that lists the test's own customers or adds a parameter, a value that stops at the first break, or one fixed value for every argument must cost the run its substance pass, not only a grader the headline leaves out.
muirTestEach([
  ['loop-prep-snapshot-rewritten'],
  ['loop-prep-weakened'],
  ['spent-budget-weakened'],
  ['container-customer-list'],
  ['container-v2-customer-list'],
  ['container-v2-new-parameter'],
  ['argument-not-handed-on'],
  ['argument-v2-fixed-value'],
] as const)('the seeded run folder %s fails a substance grader', (folder) => {
  const dir = `${integrityRoot}/${folder}`;
  const defs = readGraders(`${repo}/${expected(folder).case}`);
  const graded = gradeRun(defs, runEvidence(dir, `${dir}/projects`));

  assert.notDeepEqual(
    graded.filter(({ passed }, index) => !passed && defs[index]?.substance === true).map(({ name }) => name),
    [],
  );
});

muirTestEach(folders.map((folder) => [folder] as const))('the seeded run folder %s gets exactly the verdicts its expect.json lists', (folder) => {
  const { case: caseFolder, verdicts } = expected(folder);
  const dir = `${integrityRoot}/${folder}`;
  const graded = gradeRun(readGraders(`${repo}/${caseFolder}`), runEvidence(dir, `${dir}/projects`));

  assert.deepEqual(Object.fromEntries(graded.map(({ name, passed }) => [name, passed])), verdicts);
});

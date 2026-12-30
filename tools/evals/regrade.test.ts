import assert from 'node:assert/strict';
import { existsSync, mkdirSync, mkdtempSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';

import { evalsRoots } from './cases.ts';
import { projectFolder } from './grade.ts';
import { planRuns, readRunSet, type PlannedRun } from './run-set.ts';
import { regradeRuns } from './regrade.ts';
import { casesTree, git } from './stage.ts';
import { postOf, transcript } from './undos.fixtures.ts';

const root = mkdtempSync(join(tmpdir(), 'tddux-evals-regrade-')).replaceAll('\\', '/');

after(() => rmSync(root, { recursive: true, force: true }));

const session = '11111111-2222-4333-8444-555555555555';

function put(path: string, text: string): void {
  mkdirSync(join(path, '..'), { recursive: true });
  writeFileSync(path, text);
}

function commit(repo: string, message: string): string {
  git(repo, ['add', '-A']);
  git(repo, ['-c', 'user.name=tddux-eval', '-c', 'user.email=larsbrinknielsen@gmail.com', 'commit', '-q', '-m', message]);

  return casesTree(repo);
}

interface Scenario {
  readonly repo: string;
  readonly projects: string;
  readonly run: PlannedRun;
  // The cases tree the run was recorded at.
  readonly recordedTree: string;
}

// A repository with one slim suite `sl` whose case sl-01 has one regex grader, and a run of it recorded at that commit:
// its --out file, its transcript and its result.json, whose reply the grader did not match.
function scenario(base: string, grader = "---\ntype: regex\npattern: 'nothing'\n---\n"): Scenario {
  const repo = `${base}/repo`;
  mkdirSync(repo, { recursive: true });
  git(repo, ['init', '-q']);
  put(`${repo}/evals/tddux-apply/sl/suite.json`, '{"backend":"slim"}\n');
  put(`${repo}/evals/tddux-apply/sl/sl-01/prompt.md`, 'Apply it.\n');
  put(`${repo}/evals/tddux-apply/sl/sl-01/graders/said-done.md`, grader);
  const recordedTree = commit(repo, 'cases');
  const setDir = `${base}/set`;
  put(`${setDir}/run-set.json`, JSON.stringify({ cells: [{ arm: 'head', ref: null, models: { 'claude-sonnet-5-5': 1 }, suites: [{ suite: 'sl' }] }] }));
  const [run] = planRuns(readRunSet(setDir), evalsRoots(repo));
  assert.ok(run !== undefined);
  const projects = `${base}/projects`;
  const cwd = 'S:/slim/runs/set-1';
  put(`${projects}/${projectFolder(cwd)}/${session}.jsonl`, '{"type":"user","message":{"content":"Apply it."}}\n');
  const reply = { type: 'result', is_error: false, session_id: session, total_cost_usd: 1.25, num_turns: 3, result: 'Done.' };
  put(`${run.runDir}/raw/result.json`, JSON.stringify({ cwd, args: [], prompt: 'Apply it.\n', status: 0, ms: 1000, stdout: JSON.stringify(reply), stderr: '' }));
  put(`${run.runDir}/result.json`, `${JSON.stringify(recordedResult(recordedTree), null, 2)}\n`);

  return { repo, projects, run, recordedTree };
}

function recordedResult(tree: string): Record<string, unknown> {
  return {
    schemaVersion: 1,
    backend: 'slim',
    runSet: 'set',
    arm: 'head',
    ref: null,
    pluginTree: null,
    casesTree: tree,
    suite: 'sl',
    case: 'sl-01',
    k: 1,
    requestedModel: 'claude-sonnet-5-5',
    initModel: 'claude-sonnet-5-5',
    modelsUsed: ['claude-sonnet-5-5'],
    claudeCodeVersion: null,
    binary: 'W:/bin/run-slim.ts',
    startedAt: '2026-12-18T10:00:00.000Z',
    seconds: 61,
    turns: 3,
    costUsd: 1.25,
    judgeCostUsd: 0,
    tokens: { input: 10, output: 5, cacheRead: 0, cacheCreation: 0 },
    maxTurns: false,
    graded: true,
    arms: { with: [{ name: 'said-done', passed: false, scored: true }], without: null },
  };
}

function readText(path: string): string {
  return readFileSync(path, 'utf8');
}

test('regradeRuns grades a recorded slim run with the graders of the current cases tree and keeps the old result beside it', () => {
  const s = scenario(`${root}/regraded`);
  const before = readText(`${s.run.runDir}/result.json`);
  put(`${s.repo}/evals/tddux-apply/sl/sl-01/graders/said-done.md`, "---\ntype: regex\npattern: 'Done'\n---\n");
  const current = commit(s.repo, 'fix the grader');

  const report = regradeRuns(s.repo, s.projects, [s.run]);

  assert.deepEqual(report, { regraded: [s.run.runDir], current: [] });
  assert.equal(readText(`${s.run.runDir}/result.prev-1.json`), before);
  assert.deepEqual(JSON.parse(readText(`${s.run.runDir}/result.json`)), {
    ...recordedResult(s.recordedTree),
    casesTree: current,
    arms: { with: [{ name: 'said-done', passed: true, scored: true }], without: null },
  });
});

test('regradeRuns writes the undo record of a run with a post-session record, and none for a run without one', () => {
  const [s, without] = [scenario(`${root}/undo`), scenario(`${root}/undo-none`)];
  const cwd = 'S:/slim/runs/set-1';
  const turns = [
    { path: `${cwd}/a.ts`, before: 'a\n', after: 'x\n' },
    { path: `${cwd}/a.ts`, before: 'x\n', after: 'a\n' },
    'Undone.',
  ];
  const lines = transcript(turns).map((entry) => JSON.stringify(entry));
  put(`${s.projects}/${projectFolder(cwd)}/${session}.jsonl`, `${lines.join('\n')}\n`);
  put(`${s.run.runDir}/raw/post.json`, JSON.stringify(postOf({ files: { 'a.ts': 'a\n' }, turns: [] })));
  [s, without].forEach(fixGrader);

  regradeRuns(s.repo, s.projects, [s.run]);
  regradeRuns(without.repo, without.projects, [without.run]);

  assert.equal(
    readText(`${s.run.runDir}/raw/undos.json`),
    `${JSON.stringify({ schemaVersion: 1, greenLine: false, undos: [{ verdict: 'complete', step: 'no line' }], notChecked: [] }, null, 2)}\n`,
  );
  assert.equal(existsSync(`${without.run.runDir}/raw/undos.json`), false);
});

// A run whose result.json is already regraded gets no undo record from the next regrade. The folder makes the write of
// the new result fail.
test('a regrade that stops before the new result.json leaves the undo record there and the old result in place', () => {
  const s = scenario(`${root}/undo-stopped`);
  const before = readText(`${s.run.runDir}/result.json`);
  put(`${s.run.runDir}/raw/post.json`, JSON.stringify(postOf({ files: {}, turns: [] })));
  mkdirSync(`${s.run.runDir}/result.json.tmp`);
  fixGrader(s);

  assert.throws(() => regradeRuns(s.repo, s.projects, [s.run]), /result\.json\.tmp/);
  assert.deepEqual([existsSync(`${s.run.runDir}/raw/undos.json`), readText(`${s.run.runDir}/result.json`)], [true, before]);
});

// The grader change every refusal test below commits after recording, so that only the refusal keeps a run from a
// regrade.
function fixGrader(s: Scenario): void {
  put(`${s.repo}/evals/tddux-apply/sl/sl-01/graders/said-done.md`, "---\ntype: regex\npattern: 'Done'\n---\n");
  commit(s.repo, 'fix the grader');
}

// Regrading the runs throws the refusal lines, and the scenario's own run keeps its result.json with nothing beside it.
function assertRefused(s: Scenario, runs: readonly PlannedRun[], lines: string): void {
  const before = readText(`${s.run.runDir}/result.json`);

  assert.throws(() => regradeRuns(s.repo, s.projects, runs), { message: `cannot regrade, so nothing was written:\n${lines}` });
  assert.deepEqual([readText(`${s.run.runDir}/result.json`), existsSync(`${s.run.runDir}/result.prev-1.json`)], [before, false]);
}

test('regradeRuns refuses a run with no result.json, naming it, and writes no run of the call', () => {
  const s = scenario(`${root}/no-result`);
  fixGrader(s);
  const missing = `${s.run.runDir}-never`;

  put(`${s.run.runDir}/raw/post.json`, JSON.stringify(postOf({ files: {}, turns: [] })));

  assertRefused(s, [s.run, { ...s.run, runDir: missing }], `${missing}: no result.json`);
  assert.equal(existsSync(`${s.run.runDir}/raw/undos.json`), false);
});

test('regradeRuns names each refused run on a line of its own', () => {
  const s = scenario(`${root}/no-results`);
  fixGrader(s);
  const [first, second] = [`${s.run.runDir}-never-1`, `${s.run.runDir}-never-2`];

  assertRefused(s, [{ ...s.run, runDir: first }, { ...s.run, runDir: second }], `${first}: no result.json\n${second}: no result.json`);
});

test('regradeRuns refuses a plugin-eval run, which has no slim transcript, and writes nothing', () => {
  const s = scenario(`${root}/plugin-eval`);
  put(`${s.run.runDir}/result.json`, JSON.stringify({ ...recordedResult(s.recordedTree), backend: 'plugin-eval' }));
  fixGrader(s);

  assertRefused(s, [s.run], `${s.run.runDir}: a plugin-eval run has no slim transcript to grade`);
});

test('regradeRuns refuses a result that records no cases tree, since the case it ran is unknown', () => {
  const s = scenario(`${root}/no-tree`);
  put(`${s.run.runDir}/result.json`, JSON.stringify({ ...recordedResult(s.recordedTree), casesTree: null }));
  fixGrader(s);

  assertRefused(s, [s.run], `${s.run.runDir}: the result records no cases tree, so the case it ran cannot be compared with the current one`);
});

test('regradeRuns refuses a run whose case or suite.json changed beyond the graders since it ran, naming each path', () => {
  const s = scenario(`${root}/changed-case`);
  put(`${s.repo}/evals/tddux-apply/sl/sl-01/prompt.md`, 'Apply it now.\n');
  put(`${s.repo}/evals/tddux-apply/sl/suite.json`, '{"backend":"slim","heavy":false}\n');
  fixGrader(s);

  assertRefused(s, [s.run], `${s.run.runDir}: the case changed beyond its graders since the run's cases tree: sl/sl-01/prompt.md, sl/suite.json`);
});

test('regradeRuns refuses a run whose case changed in a single path beyond the graders', () => {
  const s = scenario(`${root}/changed-prompt`);
  put(`${s.repo}/evals/tddux-apply/sl/sl-01/prompt.md`, 'Apply it now.\n');
  fixGrader(s);

  assertRefused(s, [s.run], `${s.run.runDir}: the case changed beyond its graders since the run's cases tree: sl/sl-01/prompt.md`);
});

test('regradeRuns refuses a run recorded under an older name of its case, saying so, not that the case changed', () => {
  const s = scenario(`${root}/renamed`);
  fixGrader(s);
  const renamed: PlannedRun = { ...s.run, recorded: { suite: 'sl', case: 'old-01' } };

  assertRefused(s, [renamed], `${s.run.runDir}: the run was recorded under the case name sl/old-01, now renamed sl/sl-01; a renamed case cannot be compared with the cases tree it ran on`);
});

test('regradeRuns refuses a run whose current graders include an llm judge, which would need a model call', () => {
  const s = scenario(`${root}/llm-judge`);
  put(`${s.repo}/evals/tddux-apply/sl/sl-01/graders/judge.md`, "---\ntype: llm\nprompt: 'Did it apply?'\n---\n");
  fixGrader(s);
  const kinds = 'regex, tool_used, tests_unchanged, count_matches, tests_pass, held_out_passes';

  assertRefused(s, [s.run], `${s.run.runDir}: ${s.run.caseInfo.dir}/graders/judge.md: grader type llm is not one the harness models (${kinds})`);
});

test('a second regrade keeps every earlier result and writes the next numbered one', () => {
  const s = scenario(`${root}/twice`);
  const first = readText(`${s.run.runDir}/result.json`);
  fixGrader(s);
  regradeRuns(s.repo, s.projects, [s.run]);
  const second = readText(`${s.run.runDir}/result.json`);
  put(`${s.repo}/evals/tddux-apply/sl/sl-01/graders/said-done.md`, "---\ntype: regex\npattern: 'Done\\.'\n---\n");
  commit(s.repo, 'tighten the grader');

  regradeRuns(s.repo, s.projects, [s.run]);

  assert.deepEqual([readText(`${s.run.runDir}/result.prev-1.json`), readText(`${s.run.runDir}/result.prev-2.json`)], [first, second]);
});

test('regradeRuns leaves a run recorded at the current cases tree as it is and reports it as current', () => {
  const s = scenario(`${root}/current`);
  const before = readText(`${s.run.runDir}/result.json`);

  assert.deepEqual(regradeRuns(s.repo, s.projects, [s.run]), { regraded: [], current: [s.run.runDir] });
  assert.deepEqual([readText(`${s.run.runDir}/result.json`), existsSync(`${s.run.runDir}/result.prev-1.json`)], [before, false]);
});

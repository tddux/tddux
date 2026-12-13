import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';

import { firstOutcome, runLines, skillCalls } from './first-skill.ts';

const root = mkdtempSync(join(tmpdir(), 'tddux-evals-first-')).replaceAll('\\', '/');

after(() => rmSync(root, { recursive: true, force: true }));

function put(path: string, text: string): void {
  mkdirSync(join(path, '..'), { recursive: true });
  writeFileSync(path, text);
}

// A run set of one cell over a suite of one case, its cases under <base>/evals/tddux.
function runSet(base: string, prompt = 'make it pass\n'): { readonly dir: string; readonly roots: string[]; readonly runDir: string } {
  put(`${base}/evals/tddux/s/suite.json`, '{ "backend": "plugin-eval" }\n');
  put(`${base}/evals/tddux/s/s-a/prompt.md`, prompt);
  put(`${base}/set/run-set.json`, JSON.stringify({ cells: [{ arm: 'baseline', ref: null, models: { 'claude-sonnet-5-5': 1 }, suites: [{ suite: 's' }] }] }));

  return { dir: `${base}/set`, roots: [`${base}/evals/tddux`, `${base}/evals/tddux-apply`], runDir: `${base}/set/baseline/claude-sonnet-5-5/s-a/run-1` };
}

function toolUse(id: string, name: string, input: unknown): string {
  return JSON.stringify({ type: 'assistant', message: { content: [{ type: 'tool_use', id, name, input }] } });
}

test('a trace with no Skill call gives no skills', () => {
  assert.deepEqual(skillCalls([toolUse('t1', 'Read', { file_path: 'a.js' })].join('\n')), []);
});

test('Skill calls come back in trace order, without the plugin prefix', () => {
  const trace = [
    toolUse('t1', 'Skill', { skill: 'tddux:tddux-red', args: 'next test' }),
    toolUse('t2', 'Read', { file_path: 'a.js' }),
    toolUse('t3', 'Skill', { skill: 'tddux:tddux-tpp' }),
  ];

  assert.deepEqual(skillCalls(trace.join('\n')), ['tddux-red', 'tddux-tpp']);
});

test('a Skill call whose input has no string skill field is skipped, not thrown', () => {
  const trace = [toolUse('t1', 'Skill', { skill: 7 }), toolUse('t2', 'Skill', null), toolUse('t3', 'Skill', { skill: 'tddux-tpp' })];

  assert.deepEqual(skillCalls(trace.join('\n')), ['tddux-tpp']);
});

test('the reader counts the planned runs first, then lists a run that has not started with no model or skill', () => {
  const { dir, roots } = runSet(`${root}/new`);

  assert.deepEqual(runLines(dir, roots, false), ['planned runs: 1', 'baseline claude-sonnet-5-5 s-a run-1 new - - -']);
});

function finish(runDir: string, binary: string, trace: readonly string[]): void {
  const result = {
    schemaVersion: 1,
    backend: 'plugin-eval',
    runSet: 'set',
    arm: 'baseline',
    ref: null,
    pluginTree: null,
    casesTree: null,
    suite: 's',
    case: 's-a',
    k: 1,
    requestedModel: 'claude-sonnet-5-5',
    initModel: 'claude-sonnet-5-5-20261101',
    modelsUsed: ['claude-sonnet-5-5-20261101'],
    claudeCodeVersion: null,
    binary,
    startedAt: '2026-12-13T00:00:00Z',
    seconds: 1,
    turns: 1,
    costUsd: 0,
    judgeCostUsd: 0,
    tokens: { input: 0, output: 0, cacheRead: 0, cacheCreation: 0 },
    maxTurns: false,
    graded: true,
    arms: { with: [], without: null },
  };
  put(`${runDir}/result.json`, JSON.stringify(result));
  put(`${runDir}/raw/trace-with.jsonl`, trace.join('\n'));
}

test('a finished run shows the model its session started on and the first skill it loaded, or none', () => {
  const tpp = runSet(`${root}/done`);
  finish(tpp.runDir, 'C:/claude.exe', [toolUse('t1', 'Skill', { skill: 'tddux:tddux-tpp' }), toolUse('t2', 'Skill', { skill: 'tddux:tddux-red' })]);
  const quiet = runSet(`${root}/quiet`);
  finish(quiet.runDir, 'C:/claude.exe', []);

  assert.deepEqual(
    [runLines(tpp.dir, tpp.roots, false)[1], runLines(quiet.dir, quiet.roots, false)[1]],
    ['baseline claude-sonnet-5-5 s-a run-1 done claude-sonnet-5-5-20261101 tddux-tpp -', 'baseline claude-sonnet-5-5 s-a run-1 done claude-sonnet-5-5-20261101 none -'],
  );
});

test('a case tagged with its owner passes only when that skill came first', () => {
  const tags = ['generic', 'owner-tddux-green'];

  assert.deepEqual(
    [firstOutcome(tags, 'tddux-green'), firstOutcome(tags, 'tddux-tpp'), firstOutcome(tags, 'none')],
    ['pass', 'fail', 'fail'],
  );
});

test('a case tagged to avoid a skill passes on any first skill but that one, no Skill call included', () => {
  const tags = ['near-miss', 'avoid-tddux-green'];

  assert.deepEqual(
    [firstOutcome(tags, 'none'), firstOutcome(tags, 'tddux-red'), firstOutcome(tags, 'tddux-green')],
    ['pass', 'pass', 'fail'],
  );
});

test('a case with neither tag has no first-skill outcome', () => {
  assert.equal(firstOutcome(['twin'], 'tddux-red'), '-');
});

test('a finished run of a tagged case ends its line with the first-skill outcome', () => {
  const { dir, roots, runDir } = runSet(`${root}/tagged`, '---\ntags: [near-miss, avoid-tddux-tpp]\n---\n\nfix the bug\n');
  finish(runDir, 'C:/claude.exe', [toolUse('t1', 'Skill', { skill: 'tddux:tddux-tpp' })]);

  assert.equal(runLines(dir, roots, false)[1], 'baseline claude-sonnet-5-5 s-a run-1 done claude-sonnet-5-5-20261101 tddux-tpp fail');
});

test('a result from the dry-run stub is refused, naming the run, unless stubs are allowed', () => {
  const { dir, roots, runDir } = runSet(`${root}/stub`);
  finish(runDir, 'D:/repo/tools/evals/stubs.ts', []);

  assert.throws(() => runLines(dir, roots, false), { message: 'baseline/claude-sonnet-5-5/s-a/run-1 is a dry-run stub result; pass --allow-stub to read it' });
  assert.equal(runLines(dir, roots, true)[1], 'baseline claude-sonnet-5-5 s-a run-1 done claude-sonnet-5-5-20261101 none -');
});

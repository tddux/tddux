import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { rmSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

import { muirTestEach } from '@muirjs/madrox-node-test';

import { opus, root, sha, sideRunSet, sonnet, suiteOf, type SideRun } from './aggregate.fixtures.ts';
import type { Backend } from './cases.ts';
import { put } from './files.fixtures.ts';
import { projectFolder } from './grade.ts';
import { openedReferences } from './opened-references.ts';
import type { PlannedRun } from './run-set.ts';

const session = '11111111-2222-4333-8444-555555555555';
const plugin = 'S:/stage/plugin';

// A tool call and its result, as a transcript and a trace both hold them.
function use(name: string, input: unknown, error?: string): unknown[] {
  const id = `${name}-${JSON.stringify(input)}`;
  const result = { type: 'tool_result', tool_use_id: id, content: error ?? 'ok', ...(error === undefined ? {} : { is_error: true }) };

  return [
    { type: 'assistant', message: { content: [{ type: 'tool_use', id, name, input }] } },
    { type: 'user', message: { content: [result] } },
  ];
}

const opening = use('Read', { file_path: `${plugin}/references/run-rules.md` });

function lines(entries: readonly unknown[]): string {
  return entries.map((entry) => `${JSON.stringify(entry)}\n`).join('');
}

function projectsOf(name: string): string {
  return `${root}/projects-${name}`;
}

// Writes what each backend leaves of a session: a slim run's --out file and transcript, or a plugin-eval run's trace.
function record(run: PlannedRun, entries: readonly unknown[], subagent: readonly unknown[] = []): void {
  if (run.suite.backend === 'plugin-eval') {
    put(`${run.runDir}/raw/trace-with.jsonl`, lines(entries));

    return;
  }

  const folder = `${projectsOf(run.runSetName)}/${projectFolder(run.runDir)}`;
  put(`${run.runDir}/raw/result.json`, JSON.stringify({ cwd: run.runDir, stdout: JSON.stringify({ type: 'result', session_id: session }) }));
  put(`${folder}/${session}.jsonl`, lines(entries));
  put(`${folder}/${session}/subagents/agent-a.jsonl`, lines(subagent));
}

function finished(suite: string, backend: Backend, model = sonnet): SideRun {
  return { arm: 'head', ref: sha, model, suite: suiteOf(suite, backend, 'none'), caseName: `${suite}-01`, with: [] };
}

const refusal = "Permission to use Read has been denied because Claude Code is running in don't ask mode.";

const sessions = [
  { what: 'reads the file', opened: 1, entries: opening },
  { what: 'reads the file through a path with backslashes', opened: 1, entries: use('Read', { file_path: 'S:\\stage\\plugin\\references\\run-rules.md' }) },
  { what: 'reads the file twice', opened: 1, entries: [...opening, ...use('Read', { file_path: `${plugin}/references/run-rules.md`, offset: 40 })] },
  { what: 'has its read refused', opened: 0, entries: use('Read', { file_path: `${plugin}/references/run-rules.md` }, refusal) },
  { what: 'has its read fail', opened: 0, entries: use('Read', { file_path: `${plugin}/references/run-rules.md` }, 'File does not exist.') },
  { what: 'prints the file with Bash', opened: 0, entries: use('Bash', { command: `cat ${plugin}/references/run-rules.md` }) },
  { what: 'edits the file', opened: 0, entries: use('Edit', { file_path: `${plugin}/references/run-rules.md` }) },
  { what: 'reads another reference', opened: 0, entries: use('Read', { file_path: `${plugin}/references/green-done.md` }) },
  { what: 'reads a file of that name in another folder', opened: 0, entries: use('Read', { file_path: `${plugin}/my-references/run-rules.md` }) },
  { what: 'makes a Read call without a path', opened: 0, entries: use('Read', {}) },
];

muirTestEach(
  sessions.flatMap((row) => [
    { ...row, backend: 'slim' as const },
    { ...row, backend: 'plugin-eval' as const },
  ]),
)('a $backend run whose session $what counts $opened', ({ what, opened, entries, backend }) => {
  const name = `${backend}-${what.replaceAll(' ', '-')}`;
  const { plan } = sideRunSet(name, [finished('doing', backend)]);
  plan.forEach((run) => record(run, entries));

  assert.deepEqual(openedReferences(plan, 'run-rules.md', projectsOf(name)), {
    lines: [`doing ${sonnet}: opened ${String(opened)} of 1`],
    unread: [],
  });
});

test('a slim run whose subagent opened the file counts', () => {
  const { plan } = sideRunSet('subagent', [finished('doing', 'slim')]);
  plan.forEach((run) => record(run, [], opening));

  assert.deepEqual(openedReferences(plan, 'run-rules.md', projectsOf('subagent')).lines, [`doing ${sonnet}: opened 1 of 1`]);
});

test('a finished run whose transcript or trace is gone is named, and left out of the count', () => {
  const { plan } = sideRunSet('gone', [
    finished('doing', 'slim'),
    finished('doing', 'slim'),
    finished('coach', 'plugin-eval'),
    finished('coach', 'plugin-eval'),
    finished('all-gone', 'plugin-eval'),
  ]);
  const [slim, slimGone, traced, ...traceGone] = plan;
  assert.ok(slim !== undefined && slimGone !== undefined && traced !== undefined);
  record(slim, opening);
  record(slimGone, opening);
  rmSync(`${projectsOf('gone')}/${projectFolder(slimGone.runDir)}/${session}.jsonl`);
  record(traced, opening);
  const { lines: counted, unread } = openedReferences(plan, 'run-rules.md', projectsOf('gone'));

  assert.deepEqual(counted, [`doing ${sonnet}: opened 1 of 1`, `coach ${sonnet}: opened 1 of 1`]);
  assert.deepEqual(unread, [
    `${slimGone.runDir}: no transcript for session ${session}`,
    ...traceGone.map(({ runDir }) => `${runDir}: no copied trace ${runDir}/raw/trace-with.jsonl`),
  ]);
});

const tool = new URL('opened-references.ts', import.meta.url);

// The tool as a command on a run set of one slim suite in a repository of its own.
function command(name: string, args: readonly string[] = [`${root}/${name}`, 'run-rules.md']): readonly [number | null, string, string] {
  const repo = `${root}/repo-${name}`;
  put(`${repo}/evals/tddux-apply/doing/suite.json`, '{"backend":"slim","target":"kata"}');
  put(`${repo}/evals/tddux-apply/doing/doing-01/prompt.md`, 'One.\n');
  put(`${root}/${name}/run-set.json`, JSON.stringify({ cells: [{ arm: 'head', ref: sha, models: { [sonnet]: 2 }, suites: [{ suite: 'doing' }] }] }));
  const { status, stdout, stderr } = spawnSync(process.execPath, [fileURLToPath(tool), ...args], {
    encoding: 'utf8',
    env: { ...process.env, _TDDUX_INTERNAL_EVAL_REPO: repo, _TDDUX_INTERNAL_EVAL_PROJECTS_DIR: projectsOf(name) },
  });

  return [status, stdout, stderr];
}

test('the command line prints the lines and exits 0', () => {
  const { plan } = sideRunSet('command', [finished('doing', 'slim'), finished('doing', 'slim')]);
  plan.forEach((run) => record(run, opening));

  assert.deepEqual(command('command'), [0, `doing ${sonnet}: opened 2 of 2\n`, '']);
});

test('the command line names each run it could not read and exits 1', () => {
  const { plan } = sideRunSet('command-gone', [finished('doing', 'slim'), finished('doing', 'slim')]);
  plan.slice(1).forEach((run) => record(run, opening));

  assert.deepEqual(command('command-gone'), [
    1,
    `doing ${sonnet}: opened 1 of 1\n`,
    `not counted: ${root}/command-gone/head/${sonnet}/doing-01/run-1: no session id in any --out file\n`,
  ]);
});

muirTestEach([
  { what: 'no file name', args: [`${root}/usage`] },
  { what: 'a third argument', args: [`${root}/usage`, 'run-rules.md', 'x'] },
  { what: 'a path for a file name', args: [`${root}/usage`, 'references/run-rules.md'] },
  { what: 'a path with a backslash for a file name', args: [`${root}/usage`, 'references\\run-rules.md'] },
])('the command line with $what prints the usage line and exits 1', ({ args }) => {
  const [status, stdout, stderr] = command('usage', args);

  assert.deepEqual([status, stdout], [1, '']);
  assert.match(stderr, /^Error: usage: node tools\/evals\/opened-references\.ts <run set dir> <file name>$/m);
});

test('imported, not run, the tool prints nothing and leaves the exit status alone', () => {
  const { status, stdout, stderr } = spawnSync(process.execPath, ['--import', tool.href, '-e', ''], { encoding: 'utf8' });

  assert.deepEqual([status, stdout, stderr], [0, '', '']);
});

test('each suite and model has its own line, and a run without a result is not counted', () => {
  const { plan } = sideRunSet('groups', [
    finished('doing', 'slim'),
    finished('doing', 'slim'),
    finished('doing', 'slim', opus),
    finished('coach', 'plugin-eval'),
  ]);
  plan.forEach((run, index) => record(run, index === 0 ? opening : []));
  const planned = plan.flatMap((run) => [run, { ...run, runDir: `${run.runDir}-not-run` }]);

  assert.deepEqual(openedReferences(planned, 'run-rules.md', projectsOf('groups')), {
    lines: [`doing ${sonnet}: opened 1 of 2`, `doing ${opus}: opened 0 of 1`, `coach ${sonnet}: opened 0 of 1`],
    unread: [],
  });
});

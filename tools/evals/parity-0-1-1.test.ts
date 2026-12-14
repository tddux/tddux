import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath } from 'node:url';

import { compareTrees, parityRules } from './parity-0-1-1.ts';

const oldSlug = parityRules.token.from;
const newSlug = parityRules.token.to;

const root = mkdtempSync(join(tmpdir(), 'tddux-evals-parity-')).replaceAll('\\', '/');

after(() => rmSync(root, { recursive: true, force: true }));

function put(path: string, text: string): void {
  mkdirSync(join(path, '..'), { recursive: true });
  writeFileSync(path, text);
}

function git(repo: string, args: readonly string[]): string {
  const result = spawnSync('git', ['-C', repo, ...args], { encoding: 'utf8', windowsHide: true });

  if (result.status !== 0) {
    throw new Error(result.stderr);
  }

  return result.stdout.trim();
}

function commitAll(repo: string): string {
  git(repo, ['add', '-A']);
  git(repo, ['-c', 'user.name=tddux-eval', '-c', 'user.email=larsbrinknielsen@gmail.com', 'commit', '-q', '--allow-empty', '-m', 'x']);

  return git(repo, ['rev-parse', '--short=7', 'HEAD']);
}

let count = 0;

// A repository whose release tag holds the old folder, and whose working tree holds the new folder.
function fixtureRepo(oldFiles: Readonly<Record<string, string>>, newFiles: Readonly<Record<string, string>>, tag = parityRules.release): string {
  count += 1;
  const repo = `${root}/repo-${String(count)}`;

  mkdirSync(repo, { recursive: true });
  git(repo, ['init', '-q']);
  Object.entries(oldFiles).forEach(([path, text]) => {
    put(`${repo}/${parityRules.oldFolder}/${path}`, text);
  });
  commitAll(repo);
  git(repo, ['tag', tag]);
  Object.entries(newFiles).forEach(([path, text]) => {
    put(`${repo}/${parityRules.newFolder}/${path}`, text);
  });

  return repo;
}

const script = new URL('parity-0-1-1.ts', import.meta.url);

interface Run {
  readonly status: number | null;
  readonly stdout: string;
  readonly stderr: string;
}

// The check run as a script, with the test's environment naming the fixture repository.
function run(repo: string): Run {
  const { status, stdout, stderr } = spawnSync(process.execPath, [fileURLToPath(script)], {
    cwd: repo,
    encoding: 'utf8',
    env: { ...process.env, _TDDUX_INTERNAL_EVAL_REPO: repo },
  });

  return { status, stdout, stderr };
}

test('a renamed tree that matches 0.1.1 after the token map has no difference', () => {
  const oldFiles = new Map([
    ['SKILL.md', `---\nname: ${oldSlug}\n---\n\n# ${oldSlug}: Green step\n\nRun /tddux:${oldSlug} now.\n`],
    ['references/notes.md', `See skills/${oldSlug}/SKILL.md.\n`],
  ]);
  const newFiles = new Map([
    ['SKILL.md', `---\nname: ${newSlug}\n---\n\n# ${newSlug}: Green step\n\nRun /tddux:${newSlug} now.\n`],
    ['references/notes.md', `See skills/${newSlug}/SKILL.md.\n`],
  ]);

  assert.deepEqual(compareTrees(oldFiles, newFiles, parityRules), []);
});

test('a changed body line is a difference with its file, line and both texts', () => {
  const oldFiles = new Map([['SKILL.md', `---\nname: ${oldSlug}\n---\n\nPick the simplest change.\nRun the tests.\n`]]);
  const newFiles = new Map([['SKILL.md', `---\nname: ${newSlug}\n---\n\nPick the smallest change.\nRun the tests.\n`]]);

  assert.deepEqual(compareTrees(oldFiles, newFiles, parityRules), ['SKILL.md:5: 0.1.1 "Pick the simplest change.", now "Pick the smallest change."']);
});

test('the CLI prints the OK line and exits 0 on a matching fixture repository', () => {
  const repo = fixtureRepo(
    { 'SKILL.md': `---\nname: ${oldSlug}\n---\n\nRun /tddux:${oldSlug}.\n`, 'references/notes.md': 'Notes.\n' },
    { 'SKILL.md': `---\nname: ${newSlug}\n---\n\nRun /tddux:${newSlug}.\n`, 'references/notes.md': 'Notes.\n' },
  );

  assert.deepEqual(run(repo), {
    status: 0,
    stdout: 'parity-0-1-1: OK - 2 files match tddux@0.1.1 (slug mapped, SKILL.md lines 3-16 free)\n',
    stderr: '',
  });
});

test('the CLI prints each difference and exits 1', () => {
  const repo = fixtureRepo({ 'references/notes.md': 'One.\nTwo.\n' }, { 'references/notes.md': 'One!\nTwo?\n' });

  assert.deepEqual(run(repo), {
    status: 1,
    stdout: 'references/notes.md:1: 0.1.1 "One.", now "One!"\nreferences/notes.md:2: 0.1.1 "Two.", now "Two?"\n',
    stderr: '',
  });
});

test('the CLI prints the usage line and exits 2 when the release tag is missing', () => {
  const repo = fixtureRepo({ 'SKILL.md': 'Same.\n' }, { 'SKILL.md': 'Same.\n' }, 'tddux@0.1.0');

  assert.deepEqual(run(repo), {
    status: 2,
    stdout: '',
    stderr: `usage: node tools/evals/parity-0-1-1.ts\n  needs tddux@0.1.1 and plugins/tddux/skills/tddux-green in ${repo}\n`,
  });
});

test('imported, not run, the check prints nothing and leaves the exit status alone', () => {
  const result = spawnSync(process.execPath, ['--import', script.href, '-e', ''], {
    encoding: 'utf8',
    env: { ...process.env, _TDDUX_INTERNAL_EVAL_REPO: fixtureRepo({ 'SKILL.md': 'One.\n' }, { 'SKILL.md': 'Two.\n' }) },
  });

  assert.deepEqual([result.status, result.stdout, result.stderr], [0, '', '']);
});

test('the CLI prints the usage line and exits 2 when the renamed folder is missing', () => {
  const repo = fixtureRepo({ 'SKILL.md': 'Same.\n' }, {});

  assert.deepEqual(run(repo), {
    status: 2,
    stdout: '',
    stderr: `usage: node tools/evals/parity-0-1-1.ts\n  needs tddux@0.1.1 and plugins/tddux/skills/tddux-green in ${repo}\n`,
  });
});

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

// A SKILL.md whose lines 3 on hold the description lines given, then the closing marker and a body.
function skillFile(slug: string, description: readonly string[], body = 'Run the tests.'): string {
  return ['---', `name: ${slug}`, ...description, '---', '', `# ${slug}: Green step`, '', body, ''].join('\n');
}

const oldDescription = ['description: >-', ...Array.from({ length: 13 }, (_, i) => `  old description line ${String(i + 1)}`)];

test('a renamed tree that matches 0.1.1 after the token map has no difference', () => {
  const oldFiles = new Map([
    ['SKILL.md', skillFile(oldSlug, oldDescription, `Run /tddux:${oldSlug} now.`)],
    ['references/notes.md', `See skills/${oldSlug}/SKILL.md.\n`],
  ]);
  const newFiles = new Map([
    ['SKILL.md', skillFile(newSlug, oldDescription, `Run /tddux:${newSlug} now.`)],
    ['references/notes.md', `See skills/${newSlug}/SKILL.md.\n`],
  ]);

  assert.deepEqual(compareTrees(oldFiles, newFiles, parityRules), []);
});

test('the token map reads the 0.1.1 slug tddux-tpp as tddux-green', () => {
  const oldFiles = new Map([['references/notes.md', 'Run /tddux:tddux-tpp in skills/tddux-tpp.\n']]);

  assert.deepEqual(compareTrees(oldFiles, new Map([['references/notes.md', 'Run /tddux:tddux-green in skills/tddux-green.\n']]), parityRules), []);
});

test('a changed body line is a difference with its file, line and both texts', () => {
  const oldFiles = new Map([['references/notes.md', `# Notes on ${oldSlug}\n\nRead this.\n\nPick the simplest change.\nRun the tests.\n`]]);
  const newFiles = new Map([['references/notes.md', `# Notes on ${newSlug}\n\nRead this.\n\nPick the smallest change.\nRun the tests.\n`]]);

  assert.deepEqual(compareTrees(oldFiles, newFiles, parityRules), [
    'references/notes.md:5: 0.1.1 "Pick the simplest change.", now "Pick the smallest change."',
  ]);
});

test('a change inside the 0.1.1 description lines is free, even when the description grows', () => {
  const newDescription = ['description: >-', ...Array.from({ length: 17 }, (_, i) => `  new description line ${String(i + 1)}`)];
  const oldFiles = new Map([['SKILL.md', skillFile(oldSlug, oldDescription)]]);

  assert.deepEqual(compareTrees(oldFiles, new Map([['SKILL.md', skillFile(newSlug, newDescription)]]), parityRules), []);
  assert.deepEqual(compareTrees(oldFiles, new Map([['SKILL.md', skillFile(newSlug, newDescription, 'Run every test.')]]), parityRules), [
    'SKILL.md:25: 0.1.1 "Run the tests.", now "Run every test."',
  ]);
});

test('a frontmatter key inserted after the description is a difference, not part of the free region', () => {
  const oldFiles = new Map([['SKILL.md', skillFile(oldSlug, oldDescription)]]);
  const newFiles = new Map([['SKILL.md', skillFile(newSlug, [...oldDescription, 'disable-model-invocation: true', 'allowed-tools: Bash'])]]);

  assert.deepEqual(compareTrees(oldFiles, newFiles, parityRules), [
    'SKILL.md:17: not part of the description, "disable-model-invocation: true"',
    'SKILL.md:18: not part of the description, "allowed-tools: Bash"',
  ]);
});

test('a frontmatter key inserted before the description is a difference', () => {
  const oldFiles = new Map([['SKILL.md', skillFile(oldSlug, oldDescription)]]);
  const newFiles = new Map([['SKILL.md', skillFile(newSlug, ['user-invocable: false', ...oldDescription])]]);

  assert.deepEqual(compareTrees(oldFiles, newFiles, parityRules), [
    'SKILL.md:3: not part of the description, "user-invocable: false"',
    'SKILL.md:4: not part of the description, "description: >-"',
  ]);
});

test('a free line that holds the key or the indent but does not start with it is a difference', () => {
  const oldFiles = new Map([['SKILL.md', skillFile(oldSlug, oldDescription)]]);
  const newFiles = new Map([['SKILL.md', skillFile(newSlug, ['summary description: >-', 'text  indented'])]]);

  assert.deepEqual(compareTrees(oldFiles, newFiles, parityRules), [
    'SKILL.md:3: not part of the description, "summary description: >-"',
    'SKILL.md:4: not part of the description, "text  indented"',
  ]);
});

test('a SKILL.md without a description is a difference', () => {
  const oldFiles = new Map([['SKILL.md', skillFile(oldSlug, oldDescription)]]);

  assert.deepEqual(compareTrees(oldFiles, new Map([['SKILL.md', skillFile(newSlug, [])]]), parityRules), ['SKILL.md:3: no description']);
});

test('a SKILL.md shorter than the 0.1.1 tail reports each missing line at its real line number', () => {
  const oldFiles = new Map([['SKILL.md', skillFile(oldSlug, oldDescription)]]);

  assert.deepEqual(compareTrees(oldFiles, new Map([['SKILL.md', 'short\n']]), parityRules), [
    'SKILL.md:1: 0.1.1 "---", now "short"',
    `SKILL.md:2: 0.1.1 "name: ${newSlug}", now ""`,
    'SKILL.md:3: no description',
    'SKILL.md:3: 0.1.1 "---", now (no line)',
    'SKILL.md:4: 0.1.1 "", now (no line)',
    `SKILL.md:5: 0.1.1 "# ${newSlug}: Green step", now (no line)`,
    'SKILL.md:6: 0.1.1 "", now (no line)',
    'SKILL.md:7: 0.1.1 "Run the tests.", now (no line)',
    'SKILL.md:8: 0.1.1 "", now (no line)',
  ]);
});

test('a change on the name line next to the free region is still a difference', () => {
  const oldFiles = new Map([['SKILL.md', skillFile(oldSlug, oldDescription)]]);
  const newFiles = new Map([['SKILL.md', skillFile(newSlug, oldDescription).replace(`name: ${newSlug}`, `name: ${newSlug}-step`)]]);

  assert.deepEqual(compareTrees(oldFiles, newFiles, parityRules), [`SKILL.md:2: 0.1.1 "name: ${newSlug}", now "name: ${newSlug}-step"`]);
});

test('a file missing now fails by name', () => {
  const oldFiles = new Map([
    ['references/w.md', 'Same.\n'],
    ['references/x.md', 'Gone.\n'],
  ]);

  assert.deepEqual(compareTrees(oldFiles, new Map([['references/w.md', 'Same.\n']]), parityRules), ['references/x.md: in tddux@0.1.1, missing now']);
});

test('a file not in 0.1.1 fails by name', () => {
  const newFiles = new Map([
    ['references/w.md', 'Same.\n'],
    ['references/y.md', 'New.\n'],
  ]);

  assert.deepEqual(compareTrees(new Map([['references/w.md', 'Same.\n']]), newFiles, parityRules), ['references/y.md: not in tddux@0.1.1']);
});

test('CRLF line endings in the renamed tree are not a difference', () => {
  const oldFiles = new Map([
    ['SKILL.md', skillFile(oldSlug, oldDescription)],
    ['references/w.md', 'One.\nTwo.\n'],
  ]);
  const newFiles = new Map([
    ['SKILL.md', skillFile(newSlug, oldDescription).replaceAll('\n', '\r\n')],
    ['references/w.md', 'One.\r\nTwo.\r\n'],
  ]);

  assert.deepEqual(compareTrees(oldFiles, newFiles, parityRules), []);
});

test('CRLF line endings in the 0.1.1 tree are not a difference', () => {
  const oldFiles = new Map([['references/w.md', 'One.\r\nTwo.\r\n']]);

  assert.deepEqual(compareTrees(oldFiles, new Map([['references/w.md', 'One.\nTwo.\n']]), parityRules), []);
});

test('a file that loses its final newline is a difference', () => {
  const oldFiles = new Map([['references/w.md', 'One.\nTwo.\n']]);

  assert.deepEqual(compareTrees(oldFiles, new Map([['references/w.md', 'One.\nTwo.']]), parityRules), ['references/w.md:3: 0.1.1 "", now (no line)']);
});

test('a line added at the end is a difference', () => {
  const oldFiles = new Map([['references/w.md', 'One.\nTwo.']]);

  assert.deepEqual(compareTrees(oldFiles, new Map([['references/w.md', 'One.\nTwo.\nThree.']]), parityRules), [
    'references/w.md:3: 0.1.1 (no line), now "Three."',
  ]);
});

test('the CLI prints the OK line and exits 0 on a matching fixture repository', () => {
  const repo = fixtureRepo(
    { 'SKILL.md': skillFile(oldSlug, oldDescription, `Run /tddux:${oldSlug}.`), 'references/notes.md': 'Notes.\n' },
    { 'SKILL.md': skillFile(newSlug, oldDescription, `Run /tddux:${newSlug}.`), 'references/notes.md': 'Notes.\n' },
  );

  assert.deepEqual(run(repo), {
    status: 0,
    stdout: 'parity-0-1-1: OK - 2 files match tddux@0.1.1 (slug mapped, SKILL.md lines 3-16 free)\n',
    stderr: '',
  });
});

test('the CLI reads a release file whose name git would quote', () => {
  // A non-ASCII name, which git ls-tree C-quotes unless asked for raw bytes.
  const name = `references/caf${String.fromCharCode(0xe9)}.md`;
  const repo = fixtureRepo({ [name]: 'Notes.\n' }, { [name]: 'Notes.\n' });

  assert.deepEqual(run(repo), { status: 0, stdout: 'parity-0-1-1: OK - 1 files match tddux@0.1.1 (slug mapped, SKILL.md lines 3-16 free)\n', stderr: '' });
});

test('the CLI prints each difference and exits 1', () => {
  const repo = fixtureRepo({ 'references/notes.md': 'One.\nTwo.\n' }, { 'references/notes.md': 'One!\nTwo?\n' });

  assert.deepEqual(run(repo), {
    status: 1,
    stdout: 'references/notes.md:1: 0.1.1 "One.", now "One!"\nreferences/notes.md:2: 0.1.1 "Two.", now "Two?"\n',
    stderr: '',
  });
});

test('the CLI prints a single difference and exits 1', () => {
  const repo = fixtureRepo({ 'references/notes.md': 'One.\nTwo.\n' }, { 'references/notes.md': 'One.\nTwo?\n' });

  assert.deepEqual(run(repo), { status: 1, stdout: 'references/notes.md:2: 0.1.1 "Two.", now "Two?"\n', stderr: '' });
});

test('the CLI prints the usage line and exits 2 when the release tag is missing', () => {
  const repo = fixtureRepo({ 'SKILL.md': 'Same.\n' }, { 'SKILL.md': 'Same.\n' }, 'tddux@0.1.0');

  assert.deepEqual(run(repo), {
    status: 2,
    stdout: '',
    stderr: `usage: node tools/evals/parity-0-1-1.ts\n  needs tddux@0.1.1 and plugins/tddux/skills/tddux-green in ${repo}\n`,
  });
});

test('the CLI fails with the git show command and its trimmed error when a release file cannot be shown', () => {
  const repo = fixtureRepo({ 'SKILL.md': 'Same.\n' }, { 'SKILL.md': 'Same.\n' });
  // A submodule entry whose commit the repository does not hold: ls-tree lists it, git show cannot show it.
  const gitlink = `${parityRules.oldFolder}/vendor`;
  git(repo, ['update-index', '--add', '--cacheinfo', `160000,${'1'.repeat(40)},${gitlink}`]);
  git(repo, ['-c', 'user.name=tddux-eval', '-c', 'user.email=larsbrinknielsen@gmail.com', 'commit', '-q', '-m', 'gitlink']);
  git(repo, ['tag', '-f', parityRules.release]);
  const shown = spawnSync('git', ['-C', repo, 'show', `${parityRules.release}:${gitlink}`], { encoding: 'utf8', windowsHide: true });
  const { status, stderr } = run(repo);
  // The thrown message, then the line after it, which is the first stack frame only when the message ends trimmed.
  const lines = stderr.split(/\r?\n/);
  const thrown = lines.findIndex((line) => line.startsWith('Error: '));

  assert.deepEqual(
    [status, shown.status === 0, lines.slice(thrown, thrown + 2).map((line, index) => (index === 0 ? line : line.startsWith('    at ')))],
    [1, false, [`Error: git show ${parityRules.release}:${gitlink} exited ${String(shown.status)}: ${shown.stderr.trim()}`, true]],
  );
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

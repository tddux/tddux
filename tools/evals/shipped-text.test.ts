import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, symlinkSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';

import { muirTestEach } from '@muirjs/madrox-node-test';

import {
  assertInOrder,
  countMatches,
  findSection,
  fold,
  located,
  matches,
  scannedFiles,
  section,
  skillText,
  steps,
  transformationNames,
} from './shipped-text.ts';

const root = mkdtempSync(join(tmpdir(), 'tddux-evals-shipped-text-')).replaceAll('\\', '/');

after(() => rmSync(root, { recursive: true, force: true }));

let repos = 0;

// A fresh repository under the temp root holding each file at its path under plugins/tddux.
function repo(contents: Record<string, string>): string {
  repos++;
  const dir = `${root}/r${String(repos)}`;

  for (const [path, text] of Object.entries(contents)) {
    const file = `${dir}/plugins/tddux/${path}`;
    mkdirSync(join(file, '..'), { recursive: true });
    writeFileSync(file, text);
  }

  return dir;
}

test('a hit is located by line and column, with single spaces, and a hit inside a longer one is dropped', () => {
  const found = matches('Intro.\nSee Jo\n  Ash; Ash again.', [/Jo\s+Ash/g, /Ash/g]);

  assert.deepEqual(located('notes.md', found), ['notes.md:2:5: Jo Ash', 'notes.md:3:8: Ash']);
});

muirTestEach([
  [[/Jo/g, /Jo\s+Ash/g]],
  [[/Jo\s+Ash/g, /Jo/g]],
])('of two hits that start together, the longer is kept whichever pattern comes first (%s)', (patterns) => {
  assert.deepEqual(matches('Jo Ash', patterns), [{ line: 1, column: 1, text: 'Jo Ash' }]);
});

test('a hit that starts where the last one ends is kept', () => {
  assert.deepEqual(located('a.md', matches('JoJo', [/Jo/g])), ['a.md:1:1: Jo', 'a.md:1:3: Jo']);
});

test('a pattern without the g flag is refused, not counted', () => {
  assert.throws(() => countMatches('ab', /a(b)/), TypeError);
});

test('fold turns every whitespace run, line breaks included, into one space', () => {
  assert.equal(fold(' a\r\n\tb  c\n'), ' a b c ');
});

test('a section runs from its heading line to the next level-2 heading, or to the end', () => {
  const text = '# T\n\n## A\n/plugin a\n\n### A1\n\n## AB\nx\n\n## B\n/plugin b\n';

  assert.equal(section(text, '## A'), '## A\n/plugin a\n\n### A1\n\n');
  assert.equal(section(text, '## B'), '## B\n/plugin b\n');
  assert.equal(section('## A\r\nx\r\n## B\r\n', '## A'), '## A\r\nx\r\n');
  assert.throws(() => section(text, '## C'), /no "## C" section/);
});

test('findSection gives the section a heading with trailing spaces starts, and undefined where section throws', () => {
  assert.equal(findSection('# T\n## A  \nx\n## B\n', '## A'), '## A  \nx\n');
  assert.equal(findSection('# T\n## AB\nx\n', '## A'), undefined);
});

test('steps maps each numbered step of the Decision procedure to its text, up to the next step or the section end', () => {
  const text = '## Doing the step\n\n1. Not a step.\n\n## Decision procedure\n\n1. One\n   a. inside\n2. Two\n\n## After\n';

  assert.deepEqual([...steps(text)], [
    ['1', '1. One\n   a. inside\n'],
    ['2', '2. Two\n\n'],
  ]);
  assert.throws(() => steps('## Other\n1. One\n'), /no "## Decision procedure" section/);
});

test('steps reads a two-digit step whole and splits only at a step number that opens a line', () => {
  const text = '## Decision procedure\n\nRead as in 2. below.\n9. Nine\n10. Ten, then 3. not a step\n';

  assert.deepEqual([...steps(text)], [
    ['9', '9. Nine\n'],
    ['10', '10. Ten, then 3. not a step\n'],
  ]);
});

test('skillText and transformationNames read the checkout repoRoot names', () => {
  assert.match(skillText('tddux-green'), /^name: tddux-green$/m);
  assert.deepEqual(transformationNames().slice(0, 2), ['{} -> nil', 'nil -> constant']);
  assert.equal(transformationNames().length, 14);
});

test('transformationNames reads a name only from a numbered line that opens with it, not from one quoted mid-line', () => {
  const dir = repo({ 'skills/tddux-green/references/transformations.md': '1. `(a -> b)` first\nSee 2. `(not a name)` here.\n2. `(c -> d)` second\n' });

  assert.deepEqual(transformationNames(dir), ['a -> b', 'c -> d']);
});

test('a named folder with no Markdown in it is a problem, not a clean scan', () => {
  assert.deepEqual(scannedFiles(repo({ 'src/sample.ts': '// x' }), ['plugins/tddux/src']), {
    problems: ['no file to scan under plugins/tddux/src'],
    files: [],
  });
});

test('a named path that does not exist is a problem, not a crash', () => {
  assert.deepEqual(scannedFiles(repo({ 'notes.md': 'x' }), ['plugins/tddux/refernces']), {
    problems: ['plugins/tddux/refernces: no such file or folder'],
    files: [],
  });
});

test('a folder reached through a link is not walked', () => {
  const dir = repo({ 'notes.md': 'x' });
  const outside = `${root}/outside${String(repos)}`;
  mkdirSync(outside, { recursive: true });
  writeFileSync(`${outside}/elsewhere.md`, 'y');
  symlinkSync(outside, `${dir}/plugins/tddux/linked`, 'junction');

  assert.deepEqual(scannedFiles(dir, ['plugins/tddux']), { problems: [], files: ['plugins/tddux/notes.md'] });
});

test('named files and folders are scanned, each file once', () => {
  const dir = repo({ 'skills/a/SKILL.md': 'x', 'skills/b/SKILL.md': 'y' });

  assert.deepEqual(scannedFiles(dir, ['plugins/tddux/skills/a', 'plugins/tddux/skills/a/SKILL.md']), {
    problems: [],
    files: ['plugins/tddux/skills/a/SKILL.md'],
  });
});

test('a named file is scanned, and the files come back sorted whatever order the paths are named in', () => {
  const dir = repo({ 'skills/a/SKILL.md': 'x', 'skills/b/SKILL.md': 'y' });

  assert.deepEqual(scannedFiles(dir, ['plugins/tddux/skills/b/SKILL.md']), { problems: [], files: ['plugins/tddux/skills/b/SKILL.md'] });
  assert.deepEqual(scannedFiles(dir, ['plugins/tddux/skills/b', 'plugins/tddux/skills/a']), {
    problems: [],
    files: ['plugins/tddux/skills/a/SKILL.md', 'plugins/tddux/skills/b/SKILL.md'],
  });
});

test('two named folders with nothing to scan are named in one problem', () => {
  const dir = repo({ 'a/x.ts': '', 'b/y.ts': '' });

  assert.deepEqual(scannedFiles(dir, ['plugins/tddux/a', 'plugins/tddux/b']), { problems: ['no file to scan under plugins/tddux/a, plugins/tddux/b'], files: [] });
});

test('a node_modules folder named as the folder to walk is not scanned either', () => {
  const dir = repo({ 'node_modules/dep/README.md': 'x' });

  assert.deepEqual(scannedFiles(`${dir}/plugins/tddux`, ['node_modules']), { problems: ['no file to scan under node_modules'], files: [] });
});

test('a plugin.json is scanned like a Markdown file, and a .ts, .txt, .mdx or .jsonc file or Markdown inside node_modules is not', () => {
  const dir = repo({
    '.claude-plugin/plugin.json': '{}',
    '.claude-plugin/plugin.jsonc': '{}',
    'notes.md': 'x',
    'notes.mdx': 'x',
    'src/sample.ts': '// x',
    'notes.txt': 'x',
    'node_modules/dep/README.md': 'x',
  });

  assert.deepEqual(scannedFiles(dir, ['plugins/tddux']), {
    problems: [],
    files: ['plugins/tddux/.claude-plugin/plugin.json', 'plugins/tddux/notes.md'],
  });
});

test('assertInOrder passes anchors found in the order given, a string or a pattern, and fails a missing or misplaced one', () => {
  const text = 'first, then second, then third';

  assertInOrder(text, ['first', /sec\w+/, 'third']);
  assert.throws(() => assertInOrder(text, ['first', 'fourth']), /missing anchor: fourth/);
  assert.throws(() => assertInOrder(text, ['third', 'first']), assert.AssertionError);
});

import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

import { muirTestEach } from '@muirjs/madrox-node-test';

import { z } from 'zod';

import { evalRepo } from './cases.ts';
import { parseJson } from './guards.ts';
import { scannedFiles } from './shipped-text.ts';

const marketplaceSchema = z.object({ plugins: z.array(z.object({ name: z.string(), description: z.string() })) });
const pluginManifestSchema = z.object({ description: z.string() });

const repo = evalRepo(process.env);
const skills = join(repo, 'plugins', 'tddux', 'skills');

function folded(path: string): string {
  return readFileSync(join(repo, path), 'utf8').replace(/\s+/g, ' ');
}

function count(text: string, needle: string): number {
  return text.split(needle).length - 1;
}

muirTestEach(['tddux-red', 'tddux-green', 'tddux-refactor'])('the doing skill %s forbids installing a dependency to get a test run', (skill) => {
  const text = folded(join('plugins', 'tddux', 'skills', skill, 'SKILL.md'));
  assert.ok(text.includes('Never install a dependency'), `${skill} lost the no-install rule`);
});

test('the seven folded leaves are each linked from the smell route', async (t) => {
  const smellDir = join(skills, 'tddux-refactor', 'references', 'smells');
  const route = [
    readFileSync(join(skills, 'tddux-refactor', 'references', 'smells.md'), 'utf8'),
    ...readdirSync(smellDir).map((name) => readFileSync(join(smellDir, name), 'utf8')),
  ].join('\n');
  const leaves = [
    'encapsulate-collection.md',
    'parameterize-function.md',
    'return-modified-value.md',
    'functor-and-monad.md',
    'lens-and-optics.md',
    'normalized-store.md',
    'transducers.md',
  ];

  await muirTestEach(leaves)('%s is linked from the smell route', { parent: t }, (leaf) => {
    assert.ok(route.includes(leaf), `${leaf} is not linked from the smell route`);
  });
});

test('docs and manifests name tddux-coach', () => {
  assert.ok(count(folded('README.md'), 'tddux-coach') >= 4);
  assert.ok(count(folded('plugins/tddux/README.md'), 'tddux-coach') >= 1);

  const pluginFile = 'plugins/tddux/.claude-plugin/plugin.json';
  const marketplaceFile = '.claude-plugin/marketplace.json';
  const { plugins } = parseJson(folded(marketplaceFile), marketplaceSchema, marketplaceFile);

  // A missing tddux entry reads as no description, so the assertion below names the file.
  [
    { file: pluginFile, description: parseJson(folded(pluginFile), pluginManifestSchema, pluginFile).description },
    { file: marketplaceFile, description: plugins.find(({ name }) => name === 'tddux')?.description },
  ].forEach(({ file, description }) => {
    assert.ok(description?.includes('tddux-coach') === true, `${file} description does not name tddux-coach`);
  });
});

muirTestEach(['README.md', 'plugins/tddux/README.md', 'plugins/tddux/.claude-plugin/plugin.json', '.claude-plugin/marketplace.json'])(
  '%s never mentions coaching without naming tddux-coach',
  (path) => {
    const stray = folded(path).toLowerCase().replaceAll('tddux-coach', '');
    assert.ok(!stray.includes('coach'), `${path} mentions coaching without naming tddux-coach`);
  },
);

const greenReference = 'plugins/tddux/references/green-done.md';
const transformationNames = [
  ...readFileSync(join(skills, 'tddux-green', 'references', 'transformations.md'), 'utf8').matchAll(/^\d+\. `\((.+?)\)`/gm),
].map(([, name]) => String(name));
const shippedMarkdown = scannedFiles(repo, ['plugins/tddux']).files.filter((file) => file.endsWith('.md'));
const greenLines = shippedMarkdown.flatMap((file) =>
  readFileSync(join(repo, file), 'utf8')
    .split(/\r?\n/)
    .filter((line) => line.includes('GREEN: '))
    .map((line) => ({ file, line })),
);
const exampleLine = /^GREEN: (.+?) -- .+ passes(; \d+ tests green|: not run \(no shell tool\))( -- deviation: .+)?$/;

test('every GREEN line in the shipped plugin names a listed transformation, with no number or parentheses, and is ASCII', () => {
  const problems = greenLines.flatMap(({ file, line }) => {
    const moves = line
      .split('GREEN: ')
      .slice(1)
      .map((rest) => rest.split(' -- ', 1).join(''));
    const badMoves = moves.filter((move) => !transformationNames.includes(move) && !(move === '<move>' && file === greenReference));
    const badForm = line.startsWith('GREEN: ') && !exampleLine.test(line) ? ['not the GREEN line form'] : [];
    const notAscii = /^[\x20-\x7e]*$/.test(line) ? [] : ['not ASCII'];

    return [...badMoves.map((move) => `move "${move}" is not a listed transformation`), ...badForm, ...notAscii].map(
      (problem) => `${file}: ${problem}: ${line}`,
    );
  });

  assert.ok(greenLines.length > 0, 'no GREEN line found in the shipped plugin');
  assert.deepEqual(problems, []);
});

test('every deviation clause on a GREEN line names two listed transformations and holds no digit', () => {
  const clauses = greenLines.filter(({ line }) => line.includes('-- deviation:'));
  const problems = clauses.flatMap(({ file, line }) => {
    const clause = line.slice(line.indexOf('-- deviation:'));
    const names = /^-- deviation: chose (.+?) over (.+?) because /.exec(clause)?.slice(1) ?? [];
    const badNames = names.length === 2 && names.every((name) => transformationNames.includes(name)) ? [] : ['does not name two listed transformations'];
    const digits = /\d/.test(clause) ? ['holds a digit'] : [];

    return [...badNames, ...digits].map((problem) => `${file}: the deviation clause ${problem}: ${line}`);
  });

  assert.ok(clauses.length > 0, 'no GREEN line in the shipped plugin carries a deviation clause');
  assert.deepEqual(problems, []);
});

test('exactly one file under plugins/tddux holds the GREEN line template', () => {
  const holders = shippedMarkdown.filter((file) => readFileSync(join(repo, file), 'utf8').includes('GREEN: <move> --'));

  assert.deepEqual(holders, [greenReference]);
});

muirTestEach(['tddux-red', 'tddux-green', 'tddux-refactor'])('the step skill %s names the GREEN line reference, and the reference exists', (skill) => {
  assert.ok(folded(join('plugins', 'tddux', 'skills', skill, 'SKILL.md')).includes('${CLAUDE_PLUGIN_ROOT}/references/green-done.md'));
  assert.ok(existsSync(join(repo, greenReference)));
});

test('the version lives in plugin.json only', () => {
  assert.ok(folded('plugins/tddux/.claude-plugin/plugin.json').includes('"version": "0.1.1"'));
  assert.ok(!folded('.claude-plugin/marketplace.json').includes('"version"'));
});

test('PROJECT.md marks the old core value superseded', () => {
  assert.ok(folded('.planning/PROJECT.md').includes('Superseded in Phase 23'));
});

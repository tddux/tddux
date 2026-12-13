import assert from 'node:assert/strict';
import { mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';

import { readGraders } from './grade.ts';
import { armSkills, arms, expectedOwner, greenAsks, scaffoldScript, template, writeArmSuites, type GreenAsk } from './green-asks.ts';

const root = mkdtempSync(join(tmpdir(), 'tddux-evals-green-')).replaceAll('\\', '/');

after(() => rmSync(root, { recursive: true, force: true }));

test('a generic ask under the baseline arm expects tddux-tpp', () => {
  assert.equal(expectedOwner('baseline', 'generic'), 'tddux-tpp');
});

test('a generic ask under the green-consults-tpp arm expects tddux-green', () => {
  assert.equal(expectedOwner('green-consults-tpp', 'generic'), 'tddux-green');
});

test('a TPP-named ask under the green-consults-tpp arm expects tddux-tpp', () => {
  assert.equal(expectedOwner('green-consults-tpp', 'tpp-named'), 'tddux-tpp');
});

test('a TPP-named ask under the full-fold arm expects tddux-green, since tddux-tpp is folded into it', () => {
  assert.equal(expectedOwner('full-fold', 'tpp-named'), 'tddux-green');
});

test('each arm lists the skill folders its plugin holds, sorted, in the committed arm order', () => {
  const separate = ['tddux-coach', 'tddux-green', 'tddux-red', 'tddux-refactor', 'tddux-tpp'];

  assert.deepEqual(armSkills, {
    baseline: ['tddux-coach', 'tddux-red', 'tddux-refactor', 'tddux-tpp'],
    'green-consults-tpp': separate,
    'tpp-consult-only': separate,
    'full-fold': ['tddux-coach', 'tddux-green', 'tddux-red', 'tddux-refactor'],
  });
  assert.deepEqual(Object.keys(armSkills), [...arms]);
});

const oneAsk: GreenAsk = {
  stem: 'generic-1',
  group: 'generic',
  kind: null,
  prompt: 'make the failing test pass\n',
  twin: 'make the failing test in test/total.test.js pass\n',
};

test('an arm writes a base suite and a scaffolded twin suite, one case each for a one-ask list', () => {
  const dir = `${root}/one-ask`;
  writeArmSuites(dir, 'baseline', [oneAsk]);
  const base = `${dir}/routing-green-baseline`;
  const twins = `${dir}/routing-green-baseline-ws`;
  const twin = `${twins}/routing-green-baseline-ws-generic-1`;

  assert.deepEqual(
    [readdirSync(dir).sort(), readdirSync(base).sort(), readdirSync(twins).sort(), readdirSync(twin).sort()],
    [
      ['routing-green-baseline', 'routing-green-baseline-ws'],
      ['routing-green-baseline-generic-1', 'suite.json'],
      ['routing-green-baseline-ws-generic-1', 'suite.json'],
      ['case.yaml', 'graders', 'prompt.md', 'scaffold.sh'],
    ],
  );
  assert.deepEqual(
    [readFileSync(`${base}/suite.json`, 'utf8'), readFileSync(`${twins}/suite.json`, 'utf8'), readFileSync(`${twin}/case.yaml`, 'utf8')],
    [
      '{\n  "backend": "plugin-eval",\n  "ablation": "none",\n  "skill": null\n}\n',
      '{\n  "backend": "plugin-eval",\n  "ablation": "none",\n  "scaffold": true,\n  "skill": null\n}\n',
      'schema_version: "1.1"\nname: routing-green-baseline-ws-generic-1\ntags: [generic, owner-tddux-tpp, twin]\ncontext:\n  scaffold_script: scaffold.sh\n',
    ],
  );
});

test('every twin case scaffolds the shared template repo', () => {
  const dir = `${root}/scaffold`;
  writeArmSuites(dir, 'tpp-consult-only', [oneAsk]);

  assert.equal(readFileSync(`${dir}/routing-green-tpp-consult-only-ws/routing-green-tpp-consult-only-ws-generic-1/scaffold.sh`, 'utf8'), scaffoldScript(template));
});

test('a case grades its expected owner fired and every other skill of its arm quiet', () => {
  const dir = `${root}/graders`;
  writeArmSuites(dir, 'green-consults-tpp', [oneAsk]);
  const graders = readGraders(`${dir}/routing-green-green-consults-tpp-ws/routing-green-green-consults-tpp-ws-generic-1`);
  const named = (skill: string): string => `"skill"\\s*:\\s*"(?:[\\w-]+:)?${skill}"`;

  assert.deepEqual(
    graders.map(({ name, inputMatch, max }) => [name, inputMatch, max]),
    [
      ['sibling-quiet-tddux-coach', named('tddux-coach'), 0],
      ['sibling-quiet-tddux-red', named('tddux-red'), 0],
      ['sibling-quiet-tddux-refactor', named('tddux-refactor'), 0],
      ['sibling-quiet-tddux-tpp', named('tddux-tpp'), 0],
      ['skill-fired', named('tddux-green'), null],
    ],
  );
});

test('the scaffold script makes each folder once, then writes each template file by a quoted heredoc', () => {
  assert.equal(
    scaffoldScript({ 'package.json': '{}\n', 'src/a.js': 'a\n', 'src/b.js': 'b\n' }),
    [
      '#!/usr/bin/env bash',
      '# The shared template repo for the routing-green twins: a small Node.js project tested with node:test.',
      'set -euo pipefail',
      '',
      'mkdir -p src',
      '',
      "cat > package.json <<'EOF'",
      '{}',
      'EOF',
      '',
      "cat > src/a.js <<'EOF'",
      'a',
      'EOF',
      '',
      "cat > src/b.js <<'EOF'",
      'b',
      'EOF',
      '',
    ].join('\n'),
  );
});

test('every twin names at least one path, and the template writes every path a twin names', () => {
  const named = greenAsks.map((ask) => [ask.stem, ask.twin.match(/[\w.-]+\/[\w./-]*[\w-]|\b[\w-]+\.js(?:on)?\b/g) ?? []] as const);

  assert.deepEqual(
    named.filter(([, paths]) => paths.length === 0 || paths.some((path) => !(path in template))),
    [],
  );
});

test('a kind case carries its kind id as a tag after the group and owner tags', () => {
  const dir = `${root}/kind`;
  const kindAsk: GreenAsk = { ...oneAsk, stem: 'kind-gk01', group: 'kind', kind: 'gk-01' };
  writeArmSuites(dir, 'full-fold', [kindAsk]);

  assert.equal(
    readFileSync(`${dir}/routing-green-full-fold/routing-green-full-fold-kind-gk01/prompt.md`, 'utf8').split('\n')[1],
    'tags: [kind, owner-tddux-green, gk-01]',
  );
});

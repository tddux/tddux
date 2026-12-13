// The green-ask case set of the split spike (phase 29): one source list of short green requests, each with a twin
// phrased against a named file in a shared template repo, written as two plugin-eval suites per arm,
// routing-green-<arm> and routing-green-<arm>-ws. The prompts are the same in every arm; only the graders differ, by
// the skill each arm expects to own the ask. A test compares the generator's output with the committed suites byte for
// byte. Repository-only; nothing here ships with the plugin.
//
//   node tools/evals/green-asks.ts      regenerates the eight suites under evals/tddux
import { writeFileSync } from 'node:fs';
import { evalRepo } from './cases.ts';
import { isMain } from './is-main.ts';
import { triggerSettings, writeSuite, type PortedCase } from './port-cases.ts';

export const arms = ['baseline', 'green-consults-tpp', 'tpp-consult-only', 'full-fold'] as const;

export type Arm = (typeof arms)[number];

const separate = ['tddux-coach', 'tddux-green', 'tddux-red', 'tddux-refactor', 'tddux-tpp'] as const;

export const armSkills: Readonly<Record<Arm, readonly string[]>> = {
  baseline: ['tddux-coach', 'tddux-red', 'tddux-refactor', 'tddux-tpp'],
  'green-consults-tpp': separate,
  'tpp-consult-only': separate,
  'full-fold': ['tddux-coach', 'tddux-green', 'tddux-red', 'tddux-refactor'],
};

export type Group = 'generic' | 'tpp-named' | 'kind';

export interface GreenAsk {
  readonly stem: string;
  readonly group: Group;
  readonly kind: string | null;
  readonly prompt: string;
  readonly twin: string;
}

// The case source list. Each ask is a short request a developer would type; its twin is the same ask against a named
// file in the template repo below.
export const greenAsks: readonly GreenAsk[] = [
  {
    stem: 'generic-1',
    group: 'generic',
    kind: null,
    prompt: 'can you make the failing test pass?\n',
    twin: 'can you make the failing test in test/cart.test.js pass?\n',
  },
];

// The template repo every twin starts in, by relative path: plain JavaScript tested with node:test, no install.
export const template: Readonly<Record<string, string>> = {
  'package.json': ['{', '  "name": "shop",', '  "private": true,', '  "type": "module",', '  "scripts": {', '    "test": "node --test"', '  }', '}', ''].join('\n'),
  'src/cart.js': ['export function cartTotal(items) {', '  return 0;', '}', ''].join('\n'),
  'test/cart.test.js': [
    "import assert from 'node:assert/strict';",
    "import { test } from 'node:test';",
    '',
    "import { cartTotal } from '../src/cart.js';",
    '',
    "test('an empty cart totals zero', () => {",
    '  assert.equal(cartTotal([]), 0);',
    '});',
    '',
    "test('a cart totals the prices of its items', () => {",
    '  assert.equal(cartTotal([{ price: 3 }, { price: 4 }]), 7);',
    '});',
    '',
  ].join('\n'),
};

// D-08: the green owner takes generic and kind asks; a TPP-named ask stays with tddux-tpp while that folder exists.
export function expectedOwner(arm: Arm, group: Group): string {
  if (arm === 'full-fold') {
    return 'tddux-green';
  }

  if (arm === 'baseline' || group === 'tpp-named') {
    return 'tddux-tpp';
  }

  return 'tddux-green';
}

function suiteName(arm: Arm, twin: boolean): string {
  return `routing-green-${arm}${twin ? '-ws' : ''}`;
}

function armCases(arm: Arm, asks: readonly GreenAsk[], twin: boolean): PortedCase[] {
  return asks.map((ask) => {
    const owner = expectedOwner(arm, ask.group);
    const siblings = armSkills[arm].filter((skill) => skill !== owner);

    return {
      name: `${suiteName(arm, twin)}-${ask.stem}`,
      tags: [ask.group, `owner-${owner}`, ...(ask.kind === null ? [] : [ask.kind]), ...(twin ? ['twin'] : [])],
      body: twin ? ask.twin : ask.prompt,
      graders: [
        { name: 'skill-fired', skill: owner, quiet: false },
        ...siblings.map((skill) => ({ name: `sibling-quiet-${skill}`, skill, quiet: true })),
      ],
    };
  });
}

export function scaffoldScript(files: Readonly<Record<string, string>>): string {
  const paths = Object.keys(files);
  const folders = [...new Set(paths.filter((path) => path.includes('/')).map((path) => path.slice(0, path.lastIndexOf('/'))))];

  return [
    '#!/usr/bin/env bash',
    '# The shared template repo for the routing-green twins: a small Node.js project tested with node:test.',
    'set -euo pipefail',
    '',
    ...(folders.length === 0 ? [] : [`mkdir -p ${folders.join(' ')}`, '']),
    ...Object.entries(files).flatMap(([path, text]) => [`cat > ${path} <<'EOF'`, `${text}EOF`, '']),
  ].join('\n');
}

export function writeArmSuites(root: string, arm: Arm, asks: readonly GreenAsk[]): void {
  writeSuite(`${root}/${suiteName(arm, false)}`, { backend: 'plugin-eval', ablation: 'none', skill: null }, armCases(arm, asks, false), triggerSettings);
  const twins = `${root}/${suiteName(arm, true)}`;
  const twinCases = armCases(arm, asks, true);
  writeSuite(twins, { backend: 'plugin-eval', ablation: 'none', scaffold: true, skill: null }, twinCases, triggerSettings);

  for (const twin of twinCases) {
    const caseYaml = ['schema_version: "1.1"', `name: ${twin.name}`, `tags: [${twin.tags.join(', ')}]`, 'context:', '  scaffold_script: scaffold.sh', ''];
    writeFileSync(`${twins}/${twin.name}/case.yaml`, caseYaml.join('\n'));
    writeFileSync(`${twins}/${twin.name}/scaffold.sh`, scaffoldScript(template), { mode: 0o755 });
  }
}

if (isMain(import.meta.main, import.meta.filename)) {
  const root = `${evalRepo(process.env)}/evals/tddux`;

  for (const arm of arms) {
    writeArmSuites(root, arm, greenAsks);
    console.log(`routing-green-${arm}: ${String(greenAsks.length)} cases`);
    console.log(`routing-green-${arm}-ws: ${String(greenAsks.length)} cases`);
  }
}

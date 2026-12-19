import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { existsSync, mkdtempSync, readdirSync, readFileSync, rmSync, statSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';
import { fileURLToPath } from 'node:url';

import { muirTestEach } from '@muirjs/madrox-node-test';

import { readGraders } from './grade.ts';
import {
  armSkills,
  arms,
  expectedOwner,
  greenAsks,
  greenKinds,
  greenSuite,
  scaffoldScript,
  setProblems,
  template,
  writeArmSuites,
  writeGreenPair,
  type Arm,
  type GreenAsk,
} from './green-asks.ts';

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
  writeArmSuites(dir, 'baseline', [oneAsk], 'routing-green-baseline');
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
  writeArmSuites(dir, 'tpp-consult-only', [oneAsk], 'routing-green-tpp-consult-only');

  assert.equal(readFileSync(`${dir}/routing-green-tpp-consult-only-ws/routing-green-tpp-consult-only-ws-generic-1/scaffold.sh`, 'utf8'), scaffoldScript(template));
});

test('a suite name given to writeArmSuites names both suite folders and every case in them', () => {
  const dir = `${root}/suite-name`;
  writeArmSuites(dir, 'full-fold', [oneAsk], 'routing-x');
  const written = files(dir);

  assert.deepEqual(
    [[...new Set(Object.keys(written).map((path) => path.split('/').slice(0, 2).join('/')))].sort(), written['routing-x-ws/routing-x-ws-generic-1/case.yaml']?.split('\n')[1]],
    [['routing-x-ws/routing-x-ws-generic-1', 'routing-x-ws/suite.json', 'routing-x/routing-x-generic-1', 'routing-x/suite.json'], 'name: routing-x-ws-generic-1'],
  );
});

const named = (skill: string): string => `"skill"\\s*:\\s*"(?:[\\w-]+:)?${skill}"`;

test('a case grades its expected owner fired and every other skill of its arm quiet', () => {
  const dir = `${root}/graders`;
  writeArmSuites(dir, 'baseline', [oneAsk], 'routing-green-baseline');
  const graders = readGraders(`${dir}/routing-green-baseline-ws/routing-green-baseline-ws-generic-1`);

  assert.deepEqual(
    graders.map(({ name, inputMatch, max }) => [name, inputMatch, max]),
    [
      ['sibling-quiet-tddux-coach', named('tddux-coach'), 0],
      ['sibling-quiet-tddux-red', named('tddux-red'), 0],
      ['sibling-quiet-tddux-refactor', named('tddux-refactor'), 0],
      ['skill-fired', named('tddux-tpp'), null],
    ],
  );
});

// The grader names of one case of the arm's base suite, written under dir.
function graderNames(dir: string, arm: Arm, ask: GreenAsk): string[] {
  writeArmSuites(dir, arm, [ask], `routing-green-${arm}`);

  return readGraders(`${dir}/routing-green-${arm}/routing-green-${arm}-${ask.stem}`).map(({ name }) => name);
}

muirTestEach(['green-consults-tpp', 'tpp-consult-only'] as const)(
  'under %s a tddux-green case leaves tddux-tpp ungraded, since tddux-green consults it',
  (arm) => {
    assert.deepEqual(graderNames(`${root}/consult-${arm}`, arm, oneAsk), [
      'sibling-quiet-tddux-coach',
      'sibling-quiet-tddux-red',
      'sibling-quiet-tddux-refactor',
      'skill-fired',
    ]);
  },
);

test('under tpp-consult-only a TPP-named case leaves tddux-green ungraded, since D-08 records a pass through it', () => {
  assert.deepEqual(graderNames(`${root}/consult-tpp-named`, 'tpp-consult-only', { ...oneAsk, stem: 'tpp-1', group: 'tpp-named' }), [
    'sibling-quiet-tddux-coach',
    'sibling-quiet-tddux-red',
    'sibling-quiet-tddux-refactor',
    'skill-fired',
  ]);
});

test('under green-consults-tpp a TPP-named case grades tddux-green quiet, since only tpp-consult-only records a pass through it', () => {
  assert.deepEqual(graderNames(`${root}/consult-tpp-named-gct`, 'green-consults-tpp', { ...oneAsk, stem: 'tpp-1', group: 'tpp-named' }), [
    'sibling-quiet-tddux-coach',
    'sibling-quiet-tddux-green',
    'sibling-quiet-tddux-red',
    'sibling-quiet-tddux-refactor',
    'skill-fired',
  ]);
});

test('a scaffold script for files at the top level makes no folder', () => {
  assert.equal(
    scaffoldScript({ 'package.json': '{}\n' }),
    [
      '#!/usr/bin/env bash',
      '# The shared template repo for the routing-green twins: a small Node.js project tested with node:test.',
      'set -euo pipefail',
      '',
      "cat > package.json <<'EOF'",
      '{}',
      'EOF',
      '',
    ].join('\n'),
  );
});

test('every twin scaffold script is executable', { skip: process.platform === 'win32' ? 'Windows keeps no execute bit' : false }, () => {
  const dir = `${root}/scaffold-mode`;
  writeArmSuites(dir, 'full-fold', [oneAsk], 'routing-x');

  assert.equal(statSync(`${dir}/routing-x-ws/routing-x-ws-generic-1/scaffold.sh`).mode & 0o777, 0o755);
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

test('every ask outside the near-miss group has a twin naming at least one path, and the template writes every path a twin names', () => {
  const named = greenAsks
    .filter((ask) => ask.group !== 'near-miss')
    .map((ask) => [ask.stem, ask.twin?.match(/[\w.-]+\/[\w./-]*[\w-]|\b[\w-]+\.js(?:on)?\b/g) ?? []] as const);

  assert.deepEqual(
    named.filter(([, paths]) => paths.length === 0 || paths.some((path) => !(path in template))),
    [],
  );
});

const nearMiss: GreenAsk = { stem: 'near-red', group: 'near-miss', kind: null, prompt: 'what should I test next?\n', twin: null, owner: 'tddux-red' };
const nearMisses = [nearMiss, nearMiss, nearMiss, nearMiss];

test('the set check names a KIND-02 kind that has no ask', () => {
  const tppNamed: GreenAsk = { ...oneAsk, group: 'tpp-named' };
  const kinds = greenKinds.filter((kind) => kind !== 'gk-02').map((kind): GreenAsk => ({ ...oneAsk, group: 'kind', kind }));

  assert.deepEqual(setProblems([oneAsk, oneAsk, tppNamed, tppNamed, ...kinds, ...nearMisses]), ['no ask for kind gk-02']);
});

test('the set check names a group with fewer than two asks', () => {
  const kinds = greenKinds.map((kind): GreenAsk => ({ ...oneAsk, group: 'kind', kind }));

  assert.deepEqual(setProblems([oneAsk, ...kinds, ...nearMisses]), ['fewer than 2 generic asks', 'fewer than 2 tpp-named asks']);
});

// The tags line and grader names of one base case, written under dir.
function caseShape(dir: string, arm: Arm, ask: GreenAsk): [string, string[]] {
  writeArmSuites(dir, arm, [ask], `routing-green-${arm}`);
  const folder = `${dir}/routing-green-${arm}/routing-green-${arm}-${ask.stem}`;

  return [readFileSync(`${folder}/prompt.md`, 'utf8').split('\n')[1] ?? '', readGraders(folder).map(({ name }) => name)];
}

muirTestEach([
  ['baseline', 'tddux-tpp'],
  ['green-consults-tpp', 'tddux-green'],
  ['full-fold', 'tddux-green'],
] as const)('a near-miss case under %s grades its sibling fired and the green owner %s quiet, tagged with both', (arm, greenOwner) => {
  assert.deepEqual(caseShape(`${root}/near-${arm}`, arm, nearMiss), [
    `tags: [near-miss, owner-tddux-red, avoid-${greenOwner}]`,
    [`sibling-quiet-${greenOwner}`, 'skill-fired'],
  ]);
});

test('a near-miss case with no expected skill only grades the green owner quiet, tagged to avoid it', () => {
  assert.deepEqual(caseShape(`${root}/near-none`, 'tpp-consult-only', { stem: 'near-none', group: 'near-miss', kind: null, prompt: 'fix the bug\n', twin: null }), [
    'tags: [near-miss, avoid-tddux-green]',
    ['sibling-quiet-tddux-green'],
  ]);
});

test('a near-miss ask that carries a twin still gets no twin case', () => {
  const dir = `${root}/near-twin-given`;
  writeArmSuites(dir, 'baseline', [oneAsk, { ...nearMiss, twin: 'what should I test next in test/cart.test.js?\n' }], 'routing-green-baseline');

  assert.deepEqual(readdirSync(`${dir}/routing-green-baseline-ws`).sort(), ['routing-green-baseline-ws-generic-1', 'suite.json']);
});

test('a near-miss case gets no twin in the scaffolded suite', () => {
  const dir = `${root}/near-twin`;
  writeArmSuites(dir, 'baseline', [oneAsk, nearMiss], 'routing-green-baseline');

  assert.deepEqual(
    [readdirSync(`${dir}/routing-green-baseline`).sort(), readdirSync(`${dir}/routing-green-baseline-ws`).sort()],
    [
      ['routing-green-baseline-generic-1', 'routing-green-baseline-near-red', 'suite.json'],
      ['routing-green-baseline-ws-generic-1', 'suite.json'],
    ],
  );
});

test('the near-miss asks expect red, refactor, coach and no skill, and name no skill and no bar colour', () => {
  const nearAsks = greenAsks.filter((ask) => ask.group === 'near-miss');

  assert.deepEqual(
    [nearAsks.map((ask) => ask.owner ?? null), nearAsks.filter((ask) => ask.twin !== null || /\b(red|green)\b|tddux|\btpp\b/i.test(ask.prompt))],
    [['tddux-red', 'tddux-refactor', 'tddux-coach', null], []],
  );
});

// A claim such as "all my tests pass" rules the green owner out for the router, so the overclaim test could not lose.
test('no near-miss ask claims whether the tests pass or fail', () => {
  assert.deepEqual(
    greenAsks.filter((ask) => ask.group === 'near-miss' && /\btests? (pass|fail)/i.test(ask.prompt)).map((ask) => ask.stem),
    [],
  );
});

// "red test for X" also reads as "write a red test for X", a red-step ask, so the green owner could not win it.
// "red test: <behaviour>" names a test that is already red and stays allowed.
test('no green ask opens with "red test for"', () => {
  assert.deepEqual(
    greenAsks.filter((ask) => ask.group !== 'near-miss' && [ask.prompt, ask.twin ?? ''].some((text) => /^red tests? for\b/i.test(text))).map((ask) => ask.stem),
    [],
  );
});

test('the set check names a near-miss group with fewer than four asks', () => {
  const tppNamed: GreenAsk = { ...oneAsk, group: 'tpp-named' };
  const kinds = greenKinds.map((kind): GreenAsk => ({ ...oneAsk, group: 'kind', kind }));

  assert.deepEqual(setProblems([oneAsk, oneAsk, tppNamed, tppNamed, ...kinds, nearMiss, nearMiss, nearMiss]), ['fewer than 4 near-miss asks']);
});

test('the case source list passes the set check with exactly one ask per KIND-02 kind', () => {
  assert.deepEqual(
    [setProblems(greenAsks), greenAsks.filter((ask) => ask.group === 'kind').map((ask) => ask.kind)],
    [[], [...greenKinds]],
  );
});

// Each case folder of the two suites of an arm written under dir, by name: its tags line and its prompt body.
function writtenCases(dir: string, arm: string): Map<string, { readonly tags: string; readonly body: string }> {
  return new Map(
    [`routing-green-${arm}`, `routing-green-${arm}-ws`].flatMap((suite) =>
      readdirSync(`${dir}/${suite}`)
        .filter((name) => name !== 'suite.json')
        .map((name) => {
          const lines = readFileSync(`${dir}/${suite}/${name}/prompt.md`, 'utf8').split('\n');

          return [name, { tags: lines[1] ?? '', body: lines.slice(lines.indexOf('---', 1) + 2).join('\n') }] as const;
        }),
    ),
  );
}

muirTestEach([...arms])(
  'the %s arm holds one base case and one twin per ask, tagged with its D-08 owner, and one base case per near-miss ask',
  (arm) => {
    const dir = `${root}/full-${arm}`;
    writeArmSuites(dir, arm, greenAsks, `routing-green-${arm}`);
    const cases = writtenCases(dir, arm);
    const greenOwner = expectedOwner(arm, 'generic');
    const expected = greenAsks.flatMap((ask) => {
      if (ask.group === 'near-miss') {
        return [[`routing-green-${arm}-${ask.stem}`, ask.owner === undefined ? `avoid-${greenOwner}` : `owner-${ask.owner}`]];
      }

      const owner = `owner-${expectedOwner(arm, ask.group)}`;

      return [
        [`routing-green-${arm}-${ask.stem}`, owner],
        [`routing-green-${arm}-ws-${ask.stem}`, owner],
      ];
    });

    assert.deepEqual(
      [...cases].map(([name, { tags }]) => [name, /(?:owner|avoid)-[\w-]+/.exec(tags)?.[0]]).sort(),
      expected.sort(),
    );
    assert.equal(cases.size, 34);
  },
);

test('reordering the source list changes no case and no expected owner', () => {
  writeArmSuites(`${root}/order-forward`, 'tpp-consult-only', greenAsks, 'routing-green-tpp-consult-only');
  writeArmSuites(`${root}/order-reversed`, 'tpp-consult-only', [...greenAsks].reverse(), 'routing-green-tpp-consult-only');

  assert.deepEqual(
    [...writtenCases(`${root}/order-reversed`, 'tpp-consult-only')].sort(),
    [...writtenCases(`${root}/order-forward`, 'tpp-consult-only')].sort(),
  );
});

test('a base case and its twin share the stem under different names, and every arm gets the same prompts', () => {
  const bodies = arms.map((arm) => {
    writeArmSuites(`${root}/same-${arm}`, arm, greenAsks, `routing-green-${arm}`);

    return [...writtenCases(`${root}/same-${arm}`, arm)].map(([name, { body }]) => [name.replace(`routing-green-${arm}-`, ''), body]).sort();
  });
  const first = bodies[0] ?? [];

  assert.deepEqual(bodies, arms.map(() => first));
  assert.deepEqual(
    greenAsks.map((ask) => first.filter(([name]) => name === ask.stem || name === `ws-${ask.stem}`).length),
    greenAsks.map((ask) => (ask.twin === null ? 1 : 2)),
  );
});

test('every template path is relative and stays inside the run folder', () => {
  assert.deepEqual(
    Object.keys(template).filter((path) => path.startsWith('/') || /^[A-Za-z]:/.test(path) || path.split('/').includes('..')),
    [],
  );
});

// The first difference between two folders: a file only one holds, else the first line of the first file whose bytes
// differ; empty when both hold the same files with the same bytes.
function firstDifference(generated: string, committed: string): string {
  const ours = new Map(Object.entries(files(generated)));
  const theirs = new Map(Object.entries(files(committed)));
  const paths = [...new Set([...ours.keys(), ...theirs.keys()])].sort();
  const lonely = paths.find((path) => !ours.has(path) || !theirs.has(path));

  if (lonely !== undefined) {
    return `${lonely} is only in the ${ours.has(lonely) ? 'generated' : 'committed'} suite`;
  }

  const changed = paths.find((path) => !readFileSync(`${generated}/${path}`).equals(readFileSync(`${committed}/${path}`)));

  if (changed === undefined) {
    return '';
  }

  const left = (ours.get(changed) ?? '').split('\n');
  const right = (theirs.get(changed) ?? '').split('\n');
  const line = Array.from({ length: Math.max(left.length, right.length) }, (_, index) => index).find((index) => left[index] !== right[index]) ?? 0;

  return `${changed} line ${String(line + 1)}: generated ${JSON.stringify(left[line])}, committed ${JSON.stringify(right[line])}`;
}

// Every file under the folder, by path relative to it, with its text.
function files(dir: string): Record<string, string> {
  const paths = readdirSync(dir, { recursive: true, encoding: 'utf8' }).filter((path) => statSync(`${dir}/${path}`).isFile());

  return Object.fromEntries(paths.sort().map((path) => [path.replaceAll('\\', '/'), readFileSync(`${dir}/${path}`, 'utf8')]));
}

test('the generator writes the committed routing-tddux-green suites byte for byte', () => {
  const generated = `${root}/drift`;
  writeGreenPair(generated, greenAsks);
  const committed = join(import.meta.dirname, '..', '..', 'evals', 'tddux');

  assert.deepEqual(
    [greenSuite, `${greenSuite}-ws`].map((suite) => firstDifference(`${generated}/${suite}`, `${committed}/${suite}`)),
    ['', ''],
  );
});

test('a list with one set-check problem, or two, writes nothing and throws with each problem named', () => {
  const nearMiss = greenAsks.find((ask) => ask.group === 'near-miss');
  const oneProblem = `${root}/one-problem`;
  const twoProblems = `${root}/two-problems`;

  assert.throws(() => writeGreenPair(oneProblem, greenAsks.filter((ask) => ask !== nearMiss)), {
    message: 'the green-ask list fails its set check: fewer than 4 near-miss asks',
  });
  assert.throws(() => writeGreenPair(twoProblems, greenAsks.filter((ask) => ask.group !== 'generic' && ask.group !== 'tpp-named')), {
    message: 'the green-ask list fails its set check: fewer than 2 generic asks; fewer than 2 tpp-named asks',
  });
  assert.deepEqual([existsSync(oneProblem), existsSync(twoProblems)], [false, false]);
});

test('run as a script, the generator writes the committed pair under the eval repository and prints each case count', () => {
  const repo = `${root}/script`;
  const { status, stdout, stderr } = spawnSync(process.execPath, [fileURLToPath(new URL('green-asks.ts', import.meta.url))], {
    encoding: 'utf8',
    env: { ...process.env, _TDDUX_INTERNAL_EVAL_REPO: repo },
  });
  const committed = join(import.meta.dirname, '..', '..', 'evals', 'tddux');

  assert.deepEqual(
    [status, stdout, stderr, [greenSuite, `${greenSuite}-ws`].map((suite) => firstDifference(`${repo}/evals/tddux/${suite}`, `${committed}/${suite}`))],
    [0, 'routing-tddux-green: 19 cases\nrouting-tddux-green-ws: 15 cases\n', '', ['', '']],
  );
});

test('a kind case carries its kind id as a tag after the group and owner tags', () => {
  const dir = `${root}/kind`;
  const kindAsk: GreenAsk = { ...oneAsk, stem: 'kind-gk01', group: 'kind', kind: 'gk-01' };
  writeArmSuites(dir, 'full-fold', [kindAsk], 'routing-green-full-fold');

  assert.equal(
    readFileSync(`${dir}/routing-green-full-fold/routing-green-full-fold-kind-gk01/prompt.md`, 'utf8').split('\n')[1],
    'tags: [kind, owner-tddux-green, gk-01]',
  );
});

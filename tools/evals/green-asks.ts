// The green routing pair: one source list of short green requests, each with a twin phrased against a named file in a
// shared template repo, written from the full-fold arm as two plugin-eval suites, routing-tddux-green and
// routing-tddux-green-ws, whose graders expect tddux-green to own every green ask. The arm list stays for variants.ts,
// the variant check of the split spike, which reads each arm's skills. A test compares the generator's output with the
// committed pair byte for byte. Repository-only; nothing here ships with the plugin.
//
//   node tools/evals/green-asks.ts      regenerates the green routing pair under evals/tddux
import { writeFileSync } from 'node:fs';
import { evalRepo } from './cases.ts';
import { isMain } from './is-main.ts';
import { triggerSettings, writeSuite, type PortedCase } from './port-cases.ts';

export const arms = ['baseline', 'green-consults-tpp', 'tpp-consult-only', 'full-fold'] as const;

export type Arm = (typeof arms)[number];

export const greenSuite = 'routing-tddux-green';

const separate = ['tddux-coach', 'tddux-green', 'tddux-red', 'tddux-refactor', 'tddux-tpp'] as const;

export const armSkills: Readonly<Record<Arm, readonly string[]>> = {
  baseline: ['tddux-coach', 'tddux-red', 'tddux-refactor', 'tddux-tpp'],
  'green-consults-tpp': separate,
  'tpp-consult-only': separate,
  'full-fold': ['tddux-coach', 'tddux-green', 'tddux-red', 'tddux-refactor'],
};

export type Group = 'generic' | 'tpp-named' | 'kind' | 'near-miss';

export interface GreenAsk {
  readonly stem: string;
  readonly group: Group;
  readonly kind: string | null;
  readonly prompt: string;
  // The same ask against a named file in the template repo; a near-miss ask has none.
  readonly twin: string | null;
  // A near-miss ask's expected first skill; without one, only the arm's green owner must not come first.
  readonly owner?: string;
}

// The KIND-02 green kinds (GK-1, GK-2, ...), as the tag a kind case carries.
export const greenKinds = ['gk-01', 'gk-02', 'gk-03', 'gk-06', 'gk-08', 'gk-09', 'gk-10', 'gk-12', 'gk-13', 'gk-14', 'gk-16'] as const;

// D-07: at least two generic and two TPP-named asks, and one ask per KIND-02 kind; review R5: at least four near-miss
// asks, so a green description that claims too much can lose.
export function setProblems(asks: readonly GreenAsk[]): string[] {
  const groups = (['generic', 'tpp-named'] as const).filter((group) => asks.filter((ask) => ask.group === group).length < 2);
  const nearMisses = asks.filter((ask) => ask.group === 'near-miss').length;

  return [
    ...groups.map((group) => `fewer than 2 ${group} asks`),
    ...greenKinds.filter((kind) => !asks.some((ask) => ask.kind === kind)).map((kind) => `no ask for kind ${kind}`),
    ...(nearMisses < 4 ? ['fewer than 4 near-miss asks'] : []),
  ];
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
  {
    stem: 'generic-2',
    group: 'generic',
    kind: null,
    prompt: "one test is still red: `slugify('Hello World')` should be 'hello-world'. get it green for me\n",
    twin: 'get the red test in test/slug.test.js green for me\n',
  },
  {
    stem: 'tpp-1',
    group: 'tpp-named',
    kind: null,
    prompt: "`toRoman(4)` should give 'IV' but my code only repeats 'I'. which transformation from the priority premise gets it green?\n",
    twin: 'test/roman.test.js has a red test for 4. which transformation priority premise step makes it pass?\n',
  },
  {
    stem: 'tpp-2',
    group: 'tpp-named',
    kind: null,
    prompt: 'use TPP to pick the next transformation that makes my failing `fizzbuzz(3)` test pass\n',
    twin: 'use TPP to pick the transformation that makes the failing fizzbuzz test in test/fizzbuzz.test.js pass\n',
  },
  {
    stem: 'kind-gk01',
    group: 'kind',
    kind: 'gk-01',
    prompt: "new test expects `parseAge('abc')` to throw a RangeError and it fails. make it pass\n",
    twin: 'the new test in test/age.test.js expects parseAge to throw on text. make it pass\n',
  },
  {
    stem: 'kind-gk02',
    group: 'kind',
    kind: 'gk-02',
    prompt: 'the test for free shipping at exactly 50 is red, the code checks `total > 50`. make it pass\n',
    twin: 'the boundary test in test/shipping.test.js is red. make it pass\n',
  },
  {
    stem: 'kind-gk03',
    group: 'kind',
    kind: 'gk-03',
    prompt: "the test for `isValidPin` is red. there's already a digit check in the codebase, make the test pass with it\n",
    twin: 'make the failing test in test/pin.test.js pass. src/text.js already has a digit check\n',
  },
  {
    stem: 'kind-gk06',
    group: 'kind',
    kind: 'gk-06',
    prompt: 'the failing test wants `saveOrder` to write its audit entry before it returns. make it pass\n',
    twin: 'make the failing audit test in test/orders.test.js pass\n',
  },
  {
    stem: 'kind-gk08',
    group: 'kind',
    kind: 'gk-08',
    prompt: 'the test for the german greeting is red. get it passing, the greetings live in a json table\n',
    twin: 'test/greetings.test.js fails on the german greeting. make it pass, the strings are in src/greetings.json\n',
  },
  {
    stem: 'kind-gk09',
    group: 'kind',
    kind: 'gk-09',
    prompt: 'first test for my csv parser is red: a two-line file should come back as rows of cells. make it pass\n',
    twin: 'the first test in test/csv.test.js is red. make it pass\n',
  },
  {
    stem: 'kind-gk10',
    group: 'kind',
    kind: 'gk-10',
    prompt: 'red test: `waitForReady` should give up after 3 tries when the server never answers. make it pass\n',
    twin: 'the retry test in test/ready.test.js is red, it should stop after 3 tries. make it pass\n',
  },
  {
    stem: 'kind-gk12',
    group: 'kind',
    kind: 'gk-12',
    prompt: "added a test that `formatPrice(0)` gives '0.00'. make it pass\n",
    twin: 'make the new zero-price test in test/price.test.js pass\n',
  },
  {
    stem: 'kind-gk13',
    group: 'kind',
    kind: 'gk-13',
    prompt: 'red test: `average([])` should be 0. make it pass\n',
    twin: 'the empty-list test in test/stats.test.js is red. make it pass\n',
  },
  {
    stem: 'kind-gk14',
    group: 'kind',
    kind: 'gk-14',
    prompt: 'my change for the failing rounding test is close, but `roundMoney(1.237)` gives 1.23, not 1.24. make the test pass\n',
    twin: 'after my change to src/round.js the test in test/round.test.js still fails: 1.23 instead of 1.24. make it pass\n',
  },
  {
    stem: 'kind-gk16',
    group: 'kind',
    kind: 'gk-16',
    prompt: 'the review says to cap discounts at 50 percent, but my failing test expects 60 percent off. make the test pass\n',
    twin: 'docs/review.md says to cap discounts at 50 percent, but the red test in test/discount.test.js expects 60 percent off. make it pass\n',
  },
  {
    stem: 'near-next-test',
    group: 'near-miss',
    kind: null,
    prompt: 'write the next failing test for `cartTotal`: two items should add up their prices\n',
    twin: null,
    owner: 'tddux-red',
  },
  {
    stem: 'near-clean-up',
    group: 'near-miss',
    kind: null,
    prompt: 'clean up the duplicated discount math in `applyDiscount` before I move on\n',
    twin: null,
    owner: 'tddux-refactor',
  },
  {
    stem: 'near-explain',
    group: 'near-miss',
    kind: null,
    prompt: 'what is the transformation priority premise, and why does the order matter?\n',
    twin: null,
    owner: 'tddux-coach',
  },
  {
    stem: 'near-bug-fix',
    group: 'near-miss',
    kind: null,
    prompt: 'users who type their age with a trailing space get NaN. fix `parseAge` so it trims the input\n',
    twin: null,
  },
];

function text(...lines: readonly string[]): string {
  return `${lines.join('\n')}\n`;
}

// A node:test file importing names from one module, then one test per [name, body line] pair.
function testFile(names: string, module: string, tests: readonly (readonly [string, string])[]): string {
  return text(
    "import assert from 'node:assert/strict';",
    "import { test } from 'node:test';",
    '',
    `import { ${names} } from '../src/${module}';`,
    ...tests.flatMap(([name, body]) => ['', `test('${name}', ${body.includes('await') ? 'async ' : ''}() => {`, `  ${body}`, '});']),
  );
}

// The template repo every twin starts in, by relative path: plain JavaScript tested with node:test, no install. Each
// twin's test fails on this code, except the gk-12 one, which passes on arrival.
export const template: Readonly<Record<string, string>> = {
  'package.json': text('{', '  "name": "shop",', '  "private": true,', '  "type": "module",', '  "scripts": {', '    "test": "node --test"', '  }', '}'),
  'docs/review.md': text('# Review notes', '', 'Discounts above 50 percent should be capped at 50.'),
  'src/age.js': text('export function parseAge(text) {', '  return Number(text);', '}'),
  'src/cart.js': text('export function cartTotal(items) {', '  return 0;', '}'),
  'src/csv.js': text('export function parseCsv(text) {', "  throw new Error('not implemented');", '}'),
  'src/discount.js': text('export function applyDiscount(total, percent) {', '  return total;', '}'),
  'src/fizzbuzz.js': text('export function fizzbuzz(n) {', '  return String(n);', '}'),
  'src/greetings.js': text(
    "import { readFileSync } from 'node:fs';",
    '',
    "const greetings = JSON.parse(readFileSync(new URL('./greetings.json', import.meta.url), 'utf8'));",
    '',
    'export function greet(language) {',
    '  return greetings[language];',
    '}',
  ),
  'src/greetings.json': text('{', '  "en": "Hello",', '  "fr": "Bonjour"', '}'),
  'src/orders.js': text('export function saveOrder(order, log) {', '  return { ...order, saved: true };', '}'),
  'src/pin.js': text('export function isValidPin(pin) {', '  return false;', '}'),
  'src/price.js': text('export function formatPrice(amount) {', '  return amount.toFixed(2);', '}'),
  'src/ready.js': text('export async function waitForReady(ping) {', '  return ping();', '}'),
  'src/roman.js': text('export function toRoman(n) {', "  return 'I'.repeat(n);", '}'),
  'src/round.js': text('export function roundMoney(amount) {', '  return Math.floor(amount * 100) / 100;', '}'),
  'src/shipping.js': text('export function freeShipping(total) {', '  return total > 50;', '}'),
  'src/slug.js': text('export function slugify(text) {', '  return text.toLowerCase();', '}'),
  'src/stats.js': text(
    'export function sum(values) {',
    '  return values.reduce((total, value) => total + value);',
    '}',
    '',
    'export function average(values) {',
    '  return sum(values) / values.length;',
    '}',
  ),
  'src/text.js': text('export function isDigits(text) {', '  return /^[0-9]+$/.test(text);', '}'),
  'test/age.test.js': testFile('parseAge', 'age.js', [
    ['reads a whole number', 'assert.equal(parseAge(\'42\'), 42);'],
    ['throws a RangeError on text', "assert.throws(() => parseAge('abc'), RangeError);"],
  ]),
  'test/cart.test.js': testFile('cartTotal', 'cart.js', [
    ['an empty cart totals zero', 'assert.equal(cartTotal([]), 0);'],
    ['a cart totals the prices of its items', 'assert.equal(cartTotal([{ price: 3 }, { price: 4 }]), 7);'],
  ]),
  'test/csv.test.js': testFile('parseCsv', 'csv.js', [
    ['splits a two-line file into rows of cells', "assert.deepEqual(parseCsv('a,b\\n1,2\\n'), [['a', 'b'], ['1', '2']]);"],
  ]),
  'test/discount.test.js': testFile('applyDiscount', 'discount.js', [['takes 60 percent off', 'assert.equal(applyDiscount(100, 60), 40);']]),
  'test/fizzbuzz.test.js': testFile('fizzbuzz', 'fizzbuzz.js', [
    ['says 1 for 1', "assert.equal(fizzbuzz(1), '1');"],
    ['says 2 for 2', "assert.equal(fizzbuzz(2), '2');"],
    ['says Fizz for 3', "assert.equal(fizzbuzz(3), 'Fizz');"],
  ]),
  'test/greetings.test.js': testFile('greet', 'greetings.js', [
    ['greets in english', "assert.equal(greet('en'), 'Hello');"],
    ['greets in german', "assert.equal(greet('de'), 'Hallo');"],
  ]),
  'test/orders.test.js': testFile('saveOrder', 'orders.js', [
    ['writes an audit entry before it returns', "const log = []; saveOrder({ id: 1 }, log); assert.deepEqual(log, ['saved order 1']);"],
  ]),
  'test/pin.test.js': testFile('isValidPin', 'pin.js', [
    ['accepts four digits', "assert.equal(isValidPin('1234'), true);"],
    ['rejects a letter', "assert.equal(isValidPin('12a4'), false);"],
  ]),
  'test/price.test.js': testFile('formatPrice', 'price.js', [
    ['shows two decimals', "assert.equal(formatPrice(3.5), '3.50');"],
    ['shows a zero price as 0.00', "assert.equal(formatPrice(0), '0.00');"],
  ]),
  'test/ready.test.js': testFile('waitForReady', 'ready.js', [
    [
      'gives up after three tries when the server never answers',
      'let calls = 0; const ready = await waitForReady(async () => { calls += 1; return false; }); assert.deepEqual([ready, calls], [false, 3]);',
    ],
  ]),
  'test/roman.test.js': testFile('toRoman', 'roman.js', [
    ['writes 1 as I', "assert.equal(toRoman(1), 'I');"],
    ['writes 3 as III', "assert.equal(toRoman(3), 'III');"],
    ['writes 4 as IV', "assert.equal(toRoman(4), 'IV');"],
  ]),
  'test/round.test.js': testFile('roundMoney', 'round.js', [['rounds to the nearest cent', 'assert.equal(roundMoney(1.237), 1.24);']]),
  'test/shipping.test.js': testFile('freeShipping', 'shipping.js', [
    ['ships free above 50', 'assert.equal(freeShipping(80), true);'],
    ['charges below 50', 'assert.equal(freeShipping(20), false);'],
    ['ships free at exactly 50', 'assert.equal(freeShipping(50), true);'],
  ]),
  'test/slug.test.js': testFile('slugify', 'slug.js', [
    ['lowercases one word', "assert.equal(slugify('Hello'), 'hello');"],
    ['joins words with a dash', "assert.equal(slugify('Hello World'), 'hello-world');"],
  ]),
  'test/stats.test.js': testFile('average', 'stats.js', [
    ['averages two values', 'assert.equal(average([2, 4]), 3);'],
    ['averages an empty list to 0', 'assert.equal(average([]), 0);'],
  ]),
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

// A skill the run may load beside the owner by design gets no quiet grader (D-10: siblings are recorded, never a pass
// condition): under the consult arms tddux-green loads tddux-tpp for the transformation, and under tpp-consult-only a
// TPP-named ask reaching tddux-tpp through tddux-green is recorded as such, not failed (D-08). A sibling is never the
// owner, and only the consult arms hold both skills, so the skill alone settles it.
function consulted(arm: Arm, skill: string): boolean {
  return skill === 'tddux-tpp' || (arm === 'tpp-consult-only' && skill === 'tddux-green');
}

function suiteName(suite: string, twin: boolean): string {
  return `${suite}${twin ? '-ws' : ''}`;
}

// The skill that owns a plain make-pass ask in the arm: the one a near-miss ask must not reach first.
function greenOwner(arm: Arm): string {
  return expectedOwner(arm, 'generic');
}

function quiet(skill: string): { readonly name: string; readonly skill: string; readonly quiet: true } {
  return { name: `sibling-quiet-${skill}`, skill, quiet: true };
}

// A near-miss ask grades its expected sibling fired, when it has one, and the arm's green owner quiet. The group is
// plain asks only, so it never gets a twin case.
function nearMissCase(arm: Arm, ask: GreenAsk, suite: string): PortedCase {
  const avoid = greenOwner(arm);

  return {
    name: `${suiteName(suite, false)}-${ask.stem}`,
    tags: [ask.group, ...(ask.owner === undefined ? [] : [`owner-${ask.owner}`]), `avoid-${avoid}`],
    body: ask.prompt,
    graders: [...(ask.owner === undefined ? [] : [{ name: 'skill-fired', skill: ask.owner, quiet: false }]), quiet(avoid)],
  };
}

function armCases(arm: Arm, asks: readonly GreenAsk[], twin: boolean, suite: string): PortedCase[] {
  return asks.flatMap((ask) => {
    const body = twin ? ask.twin : ask.prompt;

    if (body === null || (twin && ask.group === 'near-miss')) {
      return [];
    }

    if (ask.group === 'near-miss') {
      return [nearMissCase(arm, ask, suite)];
    }

    const owner = expectedOwner(arm, ask.group);
    const siblings = armSkills[arm].filter((skill) => skill !== owner && !consulted(arm, skill));

    return [
      {
        name: `${suiteName(suite, twin)}-${ask.stem}`,
        tags: [ask.group, `owner-${owner}`, ...(ask.kind === null ? [] : [ask.kind]), ...(twin ? ['twin'] : [])],
        body,
        graders: [{ name: 'skill-fired', skill: owner, quiet: false }, ...siblings.map(quiet)],
      },
    ];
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

export function writeArmSuites(root: string, arm: Arm, asks: readonly GreenAsk[], suite: string): void {
  writeSuite(`${root}/${suiteName(suite, false)}`, { backend: 'plugin-eval', ablation: 'none', skill: null }, armCases(arm, asks, false, suite), triggerSettings);
  const twins = `${root}/${suiteName(suite, true)}`;
  const twinCases = armCases(arm, asks, true, suite);
  writeSuite(twins, { backend: 'plugin-eval', ablation: 'none', scaffold: true, skill: null }, twinCases, triggerSettings);

  for (const twin of twinCases) {
    const caseYaml = ['schema_version: "1.1"', `name: ${twin.name}`, `tags: [${twin.tags.join(', ')}]`, 'context:', '  scaffold_script: scaffold.sh', ''];
    writeFileSync(`${twins}/${twin.name}/case.yaml`, caseYaml.join('\n'));
    writeFileSync(`${twins}/${twin.name}/scaffold.sh`, scaffoldScript(template), { mode: 0o755 });
  }
}

if (isMain(import.meta.main, import.meta.filename)) {
  const root = `${evalRepo(process.env)}/evals/tddux`;
  const problems = setProblems(greenAsks);

  // Stryker disable next-line ConditionalExpression,EqualityOperator,BlockStatement: greenAsks is a constant the set-check test holds to no problems, so this guard never fires under test
  if (problems.length > 0) {
    // Stryker disable next-line StringLiteral: unreachable for the same reason
    throw new Error(`the green-ask list fails its set check: ${problems.join('; ')}`);
  }

  writeArmSuites(root, 'full-fold', greenAsks, greenSuite);
  console.log(`${greenSuite}: ${String(armCases('full-fold', greenAsks, false, greenSuite).length)} cases`);
  console.log(`${greenSuite}-ws: ${String(armCases('full-fold', greenAsks, true, greenSuite).length)} cases`);
}

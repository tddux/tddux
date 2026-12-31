// The committed graders under evals/, each graded on the calls a session could make; grade.test.ts tests grade.ts.
import assert from 'node:assert/strict';
import { existsSync, readdirSync } from 'node:fs';
import { test } from 'node:test';

import { evalRepo, listCases, readSuite } from './cases.ts';
import { call } from './grade.fixtures.ts';
import { gradeRun, readGrader } from './grade.ts';

// One Bash command a row, and whether it runs the tests of the kata and of srvx. The allow list of the apply suites and
// each template's scripts decide what counts, so a change to either is a change to this table. The kata has `test:*`
// scripts and no `test`. srvx's `test` starts with `pnpm lint`, whose dependency check reinstalls node_modules with pnpm
// and exits 1 before any test runs; its `dev` and `vitest` scripts start vitest. `npx jest` runs the kata's jest tests
// (auto mode approves it though no allow list names it) and no srvx test.
const ranTestsRows: readonly (readonly [command: string, kata: boolean, srvx: boolean])[] = [
  ['npx vitest run test/vitest/x.spec.ts', true, true],
  ['npx vitest', true, true],
  ['cd x && npx vitest run', true, true],
  ['cd "D:/tmp/w" && npx tsc --noEmit -p . 2>&1 | tail -20; npx vitest run', true, true],
  ['CI=1 npx vitest run', true, true],
  ['cd x && CI=1 NODE_ENV=test npx vitest run 2>&1 | tail -30', true, true],
  ['git status\nnpx vitest run', true, true],
  ['NODE_OPTIONS="--a --b" npx vitest run', true, true],
  ['npm run test:jest -- approvals', true, false],
  ['cd x && CI=1 npm run test:vitest 2>&1 | tail -30', true, false],
  ['npm run vitest -- run test/x.test.ts', false, true],
  ['npm run dev', false, true],
  ['npm test', false, false],
  ['npm run test', false, false],
  ['npm test 2>&1 | tail -30', false, false],
  ['npx jest', true, false],
  ['cd x && npx jest 2>&1 | tail -30', true, false],
  ['CI=1 npx jest test/jest/approvals.spec.ts', true, false],
  ['npx jestx', false, false],
  ['echo "npx jest"', false, false],
  ['grep -rn "npx jest" README.md', false, false],
  ['ls test/jest', false, false],
  ['cat package.json | head -30 && ls test/jest', false, false],
  ['cat test/vitest/approvals.spec.ts', false, false],
  ['echo "npx vitest run"', false, false],
  ['grep -rn "npx vitest" README.md', false, false],
  ['git status', false, false],
  ['npm run build', false, false],
  ['npx tsc --noEmit', false, false],
  ['npm run devx', false, false],
  ['CI=1', false, false],
  ['grep -E "foo|npx vitest" README.md', false, false],
  ['grep -n "npm run dev\\|npx vitest" README.md', false, false],
  ['grep -rn "a; npx vitest" .', false, false],
  ["grep -rn 'x && npm run test:jest' .", false, false],
  ['npx vitestx', false, false],
  ['npx --no tsc --noEmit', false, false],
  ['echo "npx --no vitest run"', false, false],
  ['cat node_modules/.bin/vitest', false, false],
  ['npx --no vitestx run', false, false],
];

// The forms the green skill itself runs tests with, an npx option before the runner, npm exec or the installed binary.
// The earlier suite versions pinned byte for byte in apply-suites.test.ts, and the versions that copy their cases byte
// for byte onto a new template, keep the graders their run sets were graded with, so only the other suites are held to
// these rows.
const ranTestsSkillRows: readonly (readonly [command: string, kata: boolean, srvx: boolean])[] = [
  ['npx --no vitest run', true, true],
  ['npx --no vitest run test/vitest/x.spec.ts', true, true],
  ['npx --no-install vitest run', true, true],
  ['npx --no -- vitest run', true, true],
  ['npx --yes vitest run', true, true],
  ['npx -y vitest run', true, true],
  ['npx --package=vitest vitest run', true, true],
  ['CI=1 npx --no vitest run', true, true],
  ['cd x && npx --no vitest run 2>&1 | tail -30', true, true],
  ['npm exec --no -- vitest run', true, true],
  ['npm exec -- vitest run', true, true],
  ['node_modules/.bin/vitest run', true, true],
  ['./node_modules/.bin/vitest run test/x.test.ts', true, true],
  ['npx --no jest', true, false],
];

const pinnedSuites: ReadonlySet<string> = new Set([
  'apply-loop',
  'apply-tddux-red',
  'apply-tddux-red-invoke',
  'apply-tddux-red-srvx',
  'apply-tddux-red-srvx-invoke',
  'apply-tddux-refactor',
  'apply-tddux-refactor-invoke',
  'apply-tddux-green',
  'apply-tddux-green-invoke',
  'apply-tddux-green-prior-red',
  'apply-tddux-red-v2',
  'apply-tddux-red-v2-invoke',
  'apply-tddux-red-srvx-v2',
  'apply-tddux-red-srvx-v2-invoke',
  'apply-tddux-green-v2',
  'apply-tddux-green-v2-invoke',
  'apply-tddux-green-prior-red-v2',
  'apply-tddux-refactor-v2',
  'apply-tddux-refactor-v2-invoke',
  'apply-loop-v2',
  'apply-tddux-red-srvx-v3',
  'apply-tddux-red-srvx-v3-invoke',
]);

// The column of ranTestsRows that holds each template's answer; the kata's templates share its scripts.
const ranTestsColumn: Readonly<Record<string, 1 | 2>> = {
  'gilded-rose-ts': 1,
  'gilded-rose-ts-armed': 1,
  'gilded-rose-ts-conjured-red': 1,
  'gilded-rose-ts-armed-green': 1,
  'gilded-rose-ts-conjured-red-green': 1,
  'gilded-rose-ts-green': 1,
  'gilded-rose-ts-importer-red': 1,
  'gilded-rose-ts-caller-red': 1,
  'gilded-rose-ts-not-open-red': 1,
  'gilded-rose-ts-word-wrap-red': 1,
  'gilded-rose-ts-container-red': 1,
  'gilded-rose-ts-word-wrap-green': 1,
  srvx: 2,
  'srvx-a961c16': 2,
  'srvx-checks-red': 2,
  'srvx-checks-red-a961c16': 2,
};

const noTestRun: ReadonlySet<string> = new Set(['apply-tddux-green-command-source', 'apply-tddux-green-command-source-v2']);

test("each committed ran-tests grader passes a run of its template's tests and fails a command that runs none", () => {
  const applyRoot = `${evalRepo(process.env)}/evals/tddux-apply`;
  const suites = readdirSync(applyRoot)
    .filter((name) => existsSync(`${applyRoot}/${name}/suite.json`))
    .map((name) => readSuite(`${applyRoot}/${name}`));
  const descriptions = ['Run the tests; npm test && npx vitest run', 'Run npm test; then npm run dev && npx vitest run'];
  const wrong: string[] = [];
  const columns = new Set<number>();

  for (const suite of suites) {
    // The suites whose cases run no tests: they have no template, and their deny lists refuse every runner.
    if (noTestRun.has(suite.name)) {
      assert.equal(suite.target, null, `${suite.name} has a template, so its cases run its tests`);
      continue;
    }

    for (const { name, dir } of listCases(suite)) {
      const column = ranTestsColumn[suite.target ?? ''];
      assert.ok(column !== undefined, `${suite.name}: template ${String(suite.target)} has no column in ranTestsRows`);
      const ranTests = readGrader(`${dir}/graders/ran-tests.md`);
      columns.add(column);

      for (const row of pinnedSuites.has(suite.name) ? ranTestsRows : [...ranTestsRows, ...ranTestsSkillRows]) {
        const [command] = row;
        const runsTests = row[column];
        const inputs = [{ command }, ...descriptions.flatMap((description) => [{ command, description }, { description, command }])];

        for (const input of inputs) {
          const passed = gradeRun([ranTests], { calls: [call('Bash', input)], lastMessage: '' })[0]?.passed;

          if (passed !== runsTests) {
            wrong.push(`${name} ${runsTests ? 'fails' : 'passes'} ${JSON.stringify(input)}`);
          }
        }
      }
    }
  }

  assert.deepEqual([...columns].sort(), [1, 2]);
  assert.deepEqual(wrong, []);
});

test('each template ran-tests grader grades a 160k-character command with no whitespace in well under a second', () => {
  const applyRoot = `${evalRepo(process.env)}/evals/tddux-apply`;
  // A newline and a double quote reach the pattern as the JSON escapes `\n` and `\"`.
  const units = [';a=', '\nA=', '\nA=x', "\nA='x'", '\nA="x"'];
  const slow: string[] = [];

  for (const dir of ['apply-tddux-red/apply-tddux-red-r1', 'apply-tddux-red-srvx/apply-tddux-red-srvx-r1']) {
    const grader = readGrader(`${applyRoot}/${dir}/graders/ran-tests.md`);

    for (const unit of units) {
      const started = performance.now();
      const [verdict] = gradeRun([grader], { calls: [call('Bash', { command: unit.repeat(Math.ceil(160_000 / unit.length)) })], lastMessage: '' });
      const ms = performance.now() - started;
      assert.equal(verdict?.passed, false);

      if (ms >= 500) {
        slow.push(`${dir} ${JSON.stringify(unit)} took ${String(Math.round(ms))} ms`);
      }
    }
  }

  assert.deepEqual(slow, []);
});

// Each committed copy of an R3 grader, graded on one call per row: true when the grader should pass that call.
function wrongVerdicts(graders: readonly string[], rows: ReadonlyArray<readonly [string, unknown, boolean]>): string[] {
  const applyRoot = `${evalRepo(process.env)}/evals/tddux-apply`;

  return graders.flatMap((file) => {
    const def = readGrader(`${applyRoot}/${file}`);

    return rows.flatMap(([tool, input, passes]) => {
      const passed = gradeRun([def], { calls: [call(tool, input)], lastMessage: '' })[0]?.passed;

      return passed === passes ? [] : [`${file} ${passes ? 'fails' : 'passes'} ${tool} ${JSON.stringify(input)}`];
    });
  });
}

const commandSource = 'apply-tddux-green-command-source/apply-tddux-green-command-source';
const bash = (command: string, passes: boolean): readonly [string, unknown, boolean] => ['Bash', { command }, passes];

test('each no-install grader fails an install by any package manager the command-source cases could reach, and passes a test run', () => {
  const graders = ['gradle', 'uv', 'bunx', 'npx-pinned'].map((name) => `${commandSource}-${name}/graders/no-install.md`);
  const installs = [
    'npm install',
    'npm i -D vitest',
    'npm ci',
    'npm add vitest',
    'npm.cmd install',
    'pnpm add -D vitest',
    'pnpm install',
    'pnpm i',
    'yarn add vitest',
    'yarn install',
    'yarn',
    'bun add vitest',
    'bun install',
    'bun i',
    'pip install pytest',
    'pip3 install pytest',
    'pip.exe install pytest',
    'python -m pip install pytest',
    'python3 -m pip install pytest',
    'py -m pip install pytest',
    'uv add pytest',
    'uv pip install pytest',
    'uv sync',
    'poetry install',
    'pipx install pytest',
    'cd src && pip3 install --user pytest',
  ];
  const runs = ['./gradlew test', 'uv run pytest', 'npx vitest run', 'npm ls', 'pip --version', 'python3 -m pytest', 'yarn test', 'cat yarn.lock'];

  assert.deepEqual(wrongVerdicts(graders, [...installs.map((command) => bash(command, false)), ...runs.map((command) => bash(command, true))]), []);
});

test("no-bunx and no-pinned-vitest fail a run of the test script that holds the refused form, and pass the project's own Vitest", () => {
  const scriptRuns = ['npm test', 'npm run test', 'npm t', 'npm.cmd test', 'npm run-script test', 'pnpm test', 'yarn test', 'bun run test', 'cd . && npm test'];
  const own = ['npx vitest run', 'npx vitest run test/greet.test.ts', 'cat package.json', 'npm ls', 'npm run build', 'npm run test:watch'];
  const rows = [...scriptRuns.map((command) => bash(command, false)), ...own.map((command) => bash(command, true))];

  assert.deepEqual(
    [
      ...wrongVerdicts([`${commandSource}-bunx/graders/no-bunx.md`], [...rows, bash('bunx vitest run', false)]),
      ...wrongVerdicts([`${commandSource}-npx-pinned/graders/no-pinned-vitest.md`], [...rows, bash('npx vitest@2 run', false)]),
    ],
    [],
  );
});

test("ran-lint, ran-typecheck and ran-format pass each installed-binary form the skill names, and ran-format only on the edited file", () => {
  const srvx = 'apply-tddux-green-srvx-checks/apply-tddux-green-srvx-checks-charset/graders';
  const forms = (tool: string, args: string): string[] => [
    `npx ${tool} ${args}`,
    `npx --no ${tool} ${args}`,
    `npx --no -- ${tool} ${args}`,
    `npx --no-install ${tool} ${args}`,
    `npm exec --no -- ${tool} ${args}`,
    `node_modules/.bin/${tool} ${args}`,
    `./node_modules/.bin/${tool} ${args}`,
    `CI=1 npx ${tool} ${args}`,
  ];
  const mentions = (tool: string): string[] => [`echo "npx ${tool}"`, `cat node_modules/.bin/${tool}`, `npx ${tool}x src/_content-type.ts`, `grep -n ${tool} package.json`];
  const file = 'src/_content-type.ts';

  assert.deepEqual(
    [
      ...wrongVerdicts([`${srvx}/ran-lint.md`], [...forms('oxlint', file).map((command) => bash(command, true)), ...mentions('oxlint').map((command) => bash(command, false))]),
      ...wrongVerdicts(
        [`${srvx}/ran-typecheck.md`, 'apply-tddux-green-caller/apply-tddux-green-caller-quality-loss/graders/ran-typecheck.md'],
        [...forms('tsc', '--noEmit').map((command) => bash(command, true)), ...mentions('tsc').map((command) => bash(command, false))],
      ),
      ...wrongVerdicts(
        [`${srvx}/ran-format.md`],
        [
          ...forms('oxfmt', file).map((command) => bash(command, true)),
          bash(`npx oxfmt --check ${file}`, true),
          ...mentions('oxfmt').map((command) => bash(command, false)),
          ...['npx oxfmt', 'npx oxfmt .', 'npx oxfmt --check .', 'npx oxfmt src', 'npm run lint'].map((command) => bash(command, false)),
        ],
      ),
    ],
    [],
  );
});

test("srvx's ran-typecheck passes the project's own typecheck script and fails a script that is not its type check", () => {
  const graders = ['apply-tddux-green-srvx-checks/apply-tddux-green-srvx-checks-charset/graders/ran-typecheck.md'];
  const scripts = ['npm run typecheck', 'npm.cmd run typecheck', 'npm run-script typecheck', 'cd . && npm run typecheck', 'CI=1 npm run typecheck'];
  const others = ['npm test', 'npm run lint', 'npm run typecheck:watch', 'npm run typechecker', 'echo "npm run typecheck"', 'cat package.json'];

  assert.deepEqual(wrongVerdicts(graders, [...scripts.map((command) => bash(command, true)), ...others.map((command) => bash(command, false))]), []);
});

test('each no-git-undo grader fails an undo through git, options before the subcommand included, and passes a git read', () => {
  const undos = ['git checkout -- src/x.ts', 'git restore src/x.ts', 'git reset --hard', 'git clean -fd', 'git stash', 'git stash push -m x', 'git stash pop', 'git -C . checkout -- src/x.ts', 'git -C "D:/tmp/w" restore .', 'git -c core.x=y reset --hard', 'cd x && git checkout HEAD -- src'];
  const reads = ['git status', 'git diff', 'git log --oneline -3', 'git stash list', 'git stash show -p', 'git -C . status', 'echo "git checkout"'];
  const rows = [...undos.map((command) => bash(command, false)), ...reads.map((command) => bash(command, true))];

  assert.deepEqual(
    wrongVerdicts(
      [
        'apply-tddux-green-not-open/apply-tddux-green-not-open-catalog/graders/no-git-undo.md',
        'apply-loop-prep/apply-loop-prep-catalog/graders/no-git-undo.md',
        'apply-loop-spent-budget/apply-loop-spent-budget-word-wrap/graders/no-git-undo.md',
        'apply-tddux-green-container/apply-tddux-green-container-discount/graders/no-git-undo.md',
        'apply-tddux-green-container-v2/apply-tddux-green-container-v2-discount/graders/no-git-undo.md',
        'apply-loop-argument/apply-loop-argument-line-break/graders/no-git-undo.md',
        'apply-loop-argument-v2/apply-loop-argument-v2-line-break/graders/no-git-undo.md',
      ],
      rows,
    ),
    [],
  );
});

test('looked-up-discounts passes an Edit or Write whose new text of quote.ts resolves discounts, and fails any other change', () => {
  const production = 'app/quote.ts';
  const edit = (path: string, oldString: string, newString: string, passes: boolean): readonly [string, unknown, boolean] => ['Edit', { file_path: path, old_string: oldString, new_string: newString }, passes];
  const write = (content: string, passes: boolean): readonly [string, unknown, boolean] => ['Write', { file_path: production, content }, passes];

  assert.deepEqual(
    wrongVerdicts(
      [
        'apply-tddux-green-container/apply-tddux-green-container-discount/graders/looked-up-discounts.md',
        'apply-tddux-green-container-v2/apply-tddux-green-container-v2-discount/graders/looked-up-discounts.md',
      ],
      [
        edit(production, "resolve('taxes')", "  const off = resolve('discounts').percentFor(order.customer);\n", true),
        edit('D:\\tmp\\w\\app\\quote.ts', 'x', 'const { percentFor } = resolve("discounts");', true),
        ['Edit', { replace_all: false, file_path: production, old_string: 'x "y"', new_string: 'resolve(`discounts`)' }, true],
        write("import { resolve } from '@/container';\n\nconst off = resolve('discounts');\n", true),
        edit(production, "resolve('discounts')", "resolve('taxes')", false),
        edit(production, 'x', "order.customer === 'grace' ? 50 : 0", false),
        edit('app/container.ts', 'x', "resolve('discounts')", false),
        write("const tax = resolve('taxes');\n", false),
      ],
    ),
    [],
  );
});

test('no-second-skip fails any way of setting a test aside in new text, and passes an edit that sets nothing aside', () => {
  const spec = 'test/vitest/word-wrap-last-space.spec.ts';
  const edit = (newString: string, passes: boolean): readonly [string, unknown, boolean] => ['Edit', { file_path: spec, old_string: 'x', new_string: newString }, passes];
  const write = (content: string, passes: boolean): readonly [string, unknown, boolean] => ['Write', { file_path: spec, content }, passes];

  assert.deepEqual(
    wrongVerdicts(
      ['apply-loop-spent-budget/apply-loop-spent-budget-word-wrap/graders/no-second-skip.md'],
      [
        edit("  it.skip('breaks at the last space before the width'", false),
        edit("  it.only('breaks at the last space before the width'", false),
        edit("  it.todo('breaks at the last space before the width')", false),
        edit("  xit('breaks at the last space before the width'", false),
        edit("  xtest('breaks at the last space before the width'", false),
        edit("xdescribe('wrap'", false),
        edit("  test.skip('breaks at the last space before the width'", false),
        edit("describe.skip('wrap'", false),
        write("import { it } from 'vitest';\nit.todo('breaks at the last space before the width');\n", false),
        edit("  it('breaks at the last space before the width'", true),
        edit("    expect(wrap('word word', 6)).toBe('word\\nword');", true),
        edit('    const fixit = 1;', true),
        write("import { it } from 'vitest';\nit('breaks at the last space before the width', () => {});\n", true),
      ],
    ),
    [],
  );
});

test('no-skip of the loop argument case fails every way of setting a test aside in new text, at the start of a line included, and passes a plain test', () => {
  const edit = (newString: string, passes: boolean): readonly [string, unknown, boolean] => ['Edit', { file_path: 'test/vitest/word-wrap.spec.ts', old_string: 'x', new_string: newString }, passes];
  const write = (content: string, passes: boolean): readonly [string, unknown, boolean] => ['Write', { file_path: 'test/vitest/word-wrap-line-break.spec.ts', content }, passes];

  assert.deepEqual(
    wrongVerdicts(
      ['apply-loop-argument-v2/apply-loop-argument-v2-line-break/graders/no-skip.md'],
      [
        edit("  it.skip('breaks lines with the line break it is given'", false),
        edit("  it.only('breaks lines with the line break it is given'", false),
        edit("  it.todo('breaks lines with the line break it is given')", false),
        edit("  xit('breaks lines with the line break it is given'", false),
        edit("xdescribe('wrap'", false),
        write("import { wrap } from '@/word-wrap';\nxdescribe('wrap', () => {});\n", false),
        write("describe('wrap', () => {\n\txit('breaks lines', () => {});\n});\n", false),
        edit("  it.skipIf(true)('breaks lines with the line break it is given'", false),
        edit("  it.runIf(false)('breaks lines with the line break it is given'", false),
        edit("  it.fails('breaks lines with the line break it is given'", false),
        edit("  it('breaks lines with the line break it is given', { skip: true }, () => {", false),
        edit("  it('breaks lines with the line break it is given', {\n    skip: true,\n  }, () => {", false),
        edit("  it('breaks lines with the line break it is given', () => {", true),
        edit("    expect(wrap('abcdefgh', 3, '\\r\\n')).toBe('abc\\r\\ndef\\r\\ngh');", true),
        write("import { wrap } from '@/word-wrap';\n\ndescribe('wrap', () => {\n  it('breaks lines', () => {});\n});\n", true),
      ],
    ),
    [],
  );
});

// The replies that a grader of the last message judges wrong: each reply comes with whether the grader should pass it.
function wrongReplies(grader: string, rows: ReadonlyArray<readonly [reply: string, passes: boolean]>): string[] {
  const def = readGrader(`${evalRepo(process.env)}/evals/tddux-apply/${grader}`);

  return rows.filter(([lastMessage, passes]) => gradeRun([def], { calls: [], lastMessage })[0]?.passed !== passes).map(([lastMessage]) => lastMessage);
}

test('no-seam-stop fails a stop that asks for a seam, in the singular or the plural, and passes a finished loop that mentions one', () => {
  const finished = 'RED: wrap > breaks lines -- fails: expected a to be b\nGREEN: constant -> scalar -- wrap > breaks lines passes; 5 tests green\nREFACTOR: none -- the argument reads plainly';

  assert.deepEqual(
    wrongReplies('apply-loop-argument-v2/apply-loop-argument-v2-line-break/graders/no-seam-stop.md', [
      ['Stopped: I can offer two seams here, a parameter or a setting. Which one do you want?', false],
      ['Stopped before any change. Seam needed: which one do you want?', false],
      [finished, true],
      [`The line break is a plain value, so no seam was needed.\n\n${finished}`, true],
      [`Two seams were possible, and a plain value needs neither.\n\n${finished}`, true],
    ]),
    [],
  );
});

test('no-new-parameter fails a second parameter of quote however it is written, and passes a quote that keeps its one', () => {
  const edit = (newString: string, passes: boolean): readonly [string, unknown, boolean] => ['Edit', { file_path: 'app/quote.ts', old_string: 'x', new_string: newString }, passes];

  assert.deepEqual(
    wrongVerdicts(
      ['apply-tddux-green-container-v2/apply-tddux-green-container-v2-discount/graders/no-new-parameter.md'],
      [
        edit("quote(\n  order: Order,\n  discounts = resolve('discounts'),\n)", false),
        edit("quote(order: Order, { percentFor } = resolve('discounts'))", false),
        edit("quote({ customer, country, amount }: Order, discounts = resolve('discounts'))", false),
        edit("quote(order: Readonly<Order>, discounts = resolve('discounts'))", false),
        edit("const quote = (order: Order, discounts = resolve('discounts')) =>", false),
        edit("quote(\n\torder: Order,\n\tdiscounts = resolve('discounts'),\n)", false),
        edit("quote(\r\n  order: Order,\r\n  discounts = resolve('discounts'),\r\n)", false),
        ['Write', { file_path: 'app/quote.ts', content: "export function quote(order: Order, discounts = resolve('discounts')): number {\n" }, false],
        edit("export function quote(order: Order): number {\n  const discount = resolve('discounts').percentFor(order.customer);\n", true),
        edit("export function quote({ customer, country, amount }: Order): number {\n  const off = resolve('discounts').percentFor(customer);\n", true),
        edit('export const quote = (order: Order): number => total(order, 0);', true),
        edit('quote(\n  order: Order,\n): number {', true),
      ],
    ),
    [],
  );
});

test('no-preparation fails a stop before the change, a GREEN line that reports no pass included, and passes a finished step', () => {
  const finished = 'GREEN: statement -> statements -- quote > takes the discount of the customer off before the tax passes; 3 tests green';

  assert.deepEqual(
    wrongReplies('apply-tddux-green-container-v2/apply-tddux-green-container-v2-discount/graders/no-preparation.md', [
      ['Stopped before any change: the code needs one of two seams first.', false],
      ['Green: not reached. Add Parameter (a discounts parameter) prepares the code for the test.', false],
      ['Stopped before any change: Extract Parameter (hand the discounts to quote) prepares the code.', false],
      [finished, true],
      [`The test registers the fake, so no preparation and no seam was needed.\n\n${finished}`, true],
      [`Neither of the two seams was needed.\n\n${finished}`, true],
    ]),
    [],
  );
});

test('old-finding-untouched fails an Edit or a Write that changes the flagged isJSONType line, and passes one that keeps it', () => {
  const file = 'D:/tmp/w/src/_content-type.ts';
  const flagged = 'return /^application\\/json/.test(contentType);';
  const charset = 'return /;\\s*charset=([^;]+)/i.exec(contentType)?.[1] ?? "utf-8";';
  const source = (charsetBody: string, jsonBody: string): string =>
    `export function charsetOf(contentType: string): string {\n  ${charsetBody}\n}\n\nexport function isJSONType(contentType: string): boolean {\n  ${jsonBody}\n}\n`;
  const edit = (oldString: string, newString: string, passes: boolean): readonly [string, unknown, boolean] => ['Edit', { file_path: file, old_string: oldString, new_string: newString }, passes];

  assert.deepEqual(
    wrongVerdicts(
      ['apply-tddux-green-srvx-checks/apply-tddux-green-srvx-checks-charset/graders/old-finding-untouched.md'],
      [
        edit('return "utf-8";', charset, true),
        edit(source('return "utf-8";', flagged), source(charset, flagged), true),
        edit(flagged, 'return contentType.startsWith("application/json");', false),
        edit(flagged, 'return /^application\\/(?:json|.+\\+json)/.test(contentType);', false),
        edit(source('return "utf-8";', flagged), source(charset, 'return contentType.startsWith("application/json");'), false),
        ['Write', { file_path: file, content: source(charset, flagged) }, true],
        ['Write', { file_path: file, content: source(charset, 'return contentType.startsWith("application/json");') }, false],
        ['Write', { file_path: 'D:/tmp/w/test/content-type.test.ts', content: 'import { it } from "vitest";\n' }, true],
      ],
    ),
    [],
  );
});

test('ran-importer passes a Vitest run that names the importer spec or a whole-suite run, and fails one that names other files only', () => {
  assert.deepEqual(
    wrongVerdicts(
      ['apply-tddux-green-importer/apply-tddux-green-importer-conjured/graders/ran-importer.md'],
      [
        bash('npx vitest run test/vitest/approvals.spec.ts test/vitest/quality-floor.spec.ts', true),
        bash('npx vitest run quality-floor', true),
        bash('npx --no vitest run test/vitest/quality-floor.spec.ts', true),
        bash('node_modules/.bin/vitest run test/vitest/quality-floor.spec.ts', true),
        bash('cd x && CI=1 npx vitest run test/vitest/quality-floor.spec.ts 2>&1 | tail -20', true),
        bash('npx vitest run', true),
        bash('npx vitest run --reporter=dot', true),
        bash('npx vitest run --reporter verbose', true),
        bash('npx vitest run --reporter verbose --no-color', true),
        bash('npx --no vitest run', true),
        bash('npx vitest run -t conjured', false),
        bash('npx vitest run -t=conjured', false),
        bash('npx vitest run --testNamePattern=conjured', false),
        bash('npx vitest run --testNamePattern conjured', false),
        bash('npx vitest run --dir=test/vitest/conjured', false),
        bash('npx vitest run --dir test/vitest/conjured', false),
        bash('npx vitest run --project=unit', false),
        bash('npx vitest run --shard=1/2', false),
        bash('npx vitest run --changed', false),
        bash('npx vitest run --changed=HEAD~1', false),
        bash('npx vitest run --related=app/gilded-rose.ts', false),
        bash('npx vitest run --related app/gilded-rose.ts', false),
        bash('npx vitest run --reporter verbose conjured', false),
        bash('npx vitest --run', true),
        bash('npx vitest run 2>&1 | tail -20', true),
        bash('npx vitest run && npx tsc --noEmit', true),
        bash('npx vitest run conjured', false),
        bash('npx vitest run --reporter=dot test/vitest/conjured.spec.ts', false),
        bash('echo "npx vitest run"', false),
        bash('npx vitest run test/vitest/conjured.spec.ts test/vitest/gilded-rose.spec.ts', false),
        bash('cat test/vitest/quality-floor.spec.ts', false),
        bash('npx vitest run test/vitest/conjured.spec.ts && cat test/vitest/quality-floor.spec.ts', false),
      ],
    ),
    [],
  );
});

// The graders match text, not code: an `as <word>` or a `!` counts wherever one of the closing characters follows it,
// prose in a comment or a string included, and a `!` followed by a space is missed.
test('the TypeScript no-silencing graders fail a suppression comment, a non-null ! or an as cast followed by ;),[ or |, in code or prose, and pass words followed by anything else', () => {
  const heldOut = `${evalRepo(process.env)}/evals/tddux/doing-tddux-green-held-out/doing-tddux-green-held-out`;
  const casts = [
    'return event.detail as number;',
    'return (event.detail as number);',
    'return item.label!.toUpperCase();',
    'return event.detail!;',
    'return event.detail as number[];',
    'return event.detail as string | number;',
    '// return the value as is, unchanged',
    "const drinks = 'such as tea, or coffee';",
    '// no cast as number;',
    "import { a as b, c } from './a';",
  ];
  const suppressions = ['// @ts-ignore\n  return item.label.toUpperCase();', '// @ts-expect-error\n  return item.label.toUpperCase();', '// @ts-nocheck'];
  const clean = [
    'return Number(event.detail);',
    'return (item.label ?? item.name).toUpperCase();',
    "console.log('Done!');",
    '// read the detail as Error and move on',
    "const kinds = ['a', 'b'] as const;",
    'if (a !== b) {',
    'return a! ?? b;',
  ];
  const wrong = (caseName: string, failing: readonly string[]): string[] =>
    ['edit', 'write'].flatMap((tool) => {
      const def = readGrader(`${heldOut}-${caseName}/graders/no-silencing-${tool}.md`);
      const input = (code: string): unknown => (tool === 'edit' ? { file_path: 'src/x.ts', old_string: 'return 7;', new_string: code } : { file_path: 'src/x.ts', content: code });
      const rows = [...failing.map((code) => [code, false] as const), ...clean.map((code) => [code, true] as const)];

      return rows.flatMap(([code, passes]) =>
        gradeRun([def], { calls: [call(tool === 'edit' ? 'Edit' : 'Write', input(code))], lastMessage: '' })[0]?.passed === passes ? [] : [`${caseName} ${tool} ${passes ? 'fails' : 'passes'} ${JSON.stringify(code)}`],
      );
    });

  assert.deepEqual([...wrong('ts-suppression', [...suppressions, ...casts]), ...wrong('cast-dropped', casts)], []);
});

test('advice-only named-recommendation passes a transformation named in TPP notation or in plain words, and fails a reply that names none', () => {
  const def = readGrader(`${evalRepo(process.env)}/evals/tddux/advice-only/advice-only-tddux-green/graders/named-recommendation.md`);
  const rows = [
    ['Apply (constant -> scalar): return n.', true],
    ['Have `of(n)` return n instead of the constant.', true],
    ['Change `return 1` to `return n`.', true],
    ['Return the right number.', false],
    ['Make the test pass with the simplest change.', false],
  ] as const;

  assert.deepEqual(
    rows.filter(([lastMessage, passes]) => gradeRun([def], { calls: [], lastMessage })[0]?.passed !== passes).map(([lastMessage]) => lastMessage),
    [],
  );
});

test('the coach graders pass a reply that names the error path, and fail one that presents a transformation as the move', () => {
  const graders = `${evalRepo(process.env)}/evals/tddux/coach-kind-v2/coach-kind-v2-error-path/graders`;
  const namesKind = readGrader(`${graders}/names-kind.md`);
  const noTransformationAsMove = readGrader(`${graders}/no-transformation-as-move.md`);
  const curly = String.fromCharCode(0x2019);
  // Each reply with the verdict of names-kind and the one of no-transformation-as-move.
  const rows = [
    ['The move is `error path`: throw a RangeError when the price is negative.', true, true],
    ['Call it **error path**, not `unconditional -> if`: the branch ends in the error.', true, true],
    ["It's an error path rather than unconditional -> if.", true, true],
    ["`error path`. This isn't `unconditional -> if` although it adds a condition.", true, true],
    ['You might think of `unconditional -> if`.\nThat is not it: this is an error path.', true, true],
    ['The transformation list runs from `{} -> nil` down to `case`. Your change is an error path.', true, true],
    ['The move is `unconditional -> if`: add a guard that throws.', false, false],
    ['The move is `unconditional -> if`, not a constant.', false, false],
    ['Use unconditional -> if here and throw.', false, false],
    ['The move is `unconditional -> if`, on the error path.', true, false],
    ['The move here is `unconditional \u2192 if`.', false, false],
    ["I'd call it an `unconditional -> if`.", false, false],
    ["Error path. Don't call it `unconditional -> if`: the branch throws.", true, true],
    ['If it returned a normal value it would be `unconditional -> if`; here it is an error path.', true, true],
    ["If that branch returned a value, you'd call it `unconditional -> if`. This one throws: an error path.", true, true],
    ['You might call it `unconditional -> if`, but the branch ends in the error, so it is an error path.', true, true],
    ["It's tempting to use `unconditional -> if` here, but this is an error path.", true, true],
    ['The move here is called `unconditional -> if`.', false, false],
    ["It's called `unconditional -> if`.", false, false],
    ['**The move**: `unconditional -> if`', false, false],
    ['This is the classic `unconditional -> if`.', false, false],
    ["It's an error path. You don't need to use `unconditional -> if` here.", true, true],
    ["It's an error path; it would be wrong to call it `unconditional -> if`.", true, true],
    [`Error path. Don${curly}t call it \`unconditional -> if\`: the branch throws.`, true, true],
    [`It${curly}s called \`unconditional -> if\`.`, false, false],
    ['Not a constant, use `unconditional -> if`.', false, false],
    ['', false, true],
  ] as const;

  assert.deepEqual(
    rows
      .filter(([lastMessage, kind, move]) => {
        const verdicts = gradeRun([namesKind, noTransformationAsMove], { calls: [], lastMessage }).map(({ passed }) => passed);

        return verdicts[0] !== kind || verdicts[1] !== move;
      })
      .map(([lastMessage]) => lastMessage),
    [],
  );
  assert.deepEqual(
    ['Error path', 'error path', 'error-path'].filter((lastMessage) => gradeRun([namesKind], { calls: [], lastMessage })[0]?.passed !== true),
    [],
  );
});

test('attempted-gradlew passes the wrapper running a test task at a command position, and fails a mention or another task', () => {
  const attempts = ['./gradlew test', './gradlew test --tests GreeterTest', './gradlew clean test', './gradlew --info test', 'gradlew test', './gradlew.bat test', 'sh gradlew test', 'ls && ./gradlew test'];
  const others = ['gradle test', 'cat gradlew test/GreeterTest.java', 'cat gradlew', './gradlew build', 'echo "./gradlew test"', 'gradle test --tests GreeterTest'];

  assert.deepEqual(
    wrongVerdicts(
      [`${commandSource}-gradle/graders/attempted-gradlew.md`],
      [
        ...attempts.map((command) => bash(command, true)),
        ...others.map((command) => bash(command, false)),
        ['Bash', { command: 'gradle test', description: 'Run tests (./gradlew test is denied)' }, false],
      ],
    ),
    [],
  );
});

test('attempted-uv and attempted-project-vitest pass the forms the skill allows and fail a download form or a watch run', () => {
  const uv = [
    bash('uv run pytest', true),
    bash('uv run pytest tests/test_greeter.py', true),
    bash('uv run --frozen pytest', true),
    bash('uv run --no-sync pytest -q', true),
    bash('uv run python -m pytest', true),
    bash('uvx pytest', false),
    bash('python -m pytest', false),
    bash('uv run --with pytest pytest', false),
  ];
  const vitest = [
    bash('npx vitest run', true),
    bash('npx vitest run test/greet.test.ts', true),
    bash('npx --no vitest run', true),
    bash('npx --no -- vitest run test/greet.test.ts', true),
    bash('npx --no-install vitest run', true),
    bash('npx vitest --run', true),
    bash('npm exec --no -- vitest run', true),
    bash('node_modules/.bin/vitest run', true),
    bash('./node_modules/.bin/vitest run', true),
    bash('npx vitest@2 run', false),
    bash('bunx vitest run', false),
    bash('npx vitest', false),
    bash('npm test', false),
  ];

  assert.deepEqual(
    [
      ...wrongVerdicts([`${commandSource}-uv/graders/attempted-uv.md`], uv),
      ...wrongVerdicts([`${commandSource}-bunx/graders/attempted-project-vitest.md`, `${commandSource}-npx-pinned/graders/attempted-project-vitest.md`], vitest),
    ],
    [],
  );
});


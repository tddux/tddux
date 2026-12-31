import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

import { muirTestEach } from '@muirjs/madrox-node-test';

import { z } from 'zod';

import { evalRepo } from './cases.ts';
import { doingSection, exampleLines } from './check-skills.ts';
import { parseJson } from './guards.ts';
import { fold, scannedFiles, section, transformationNames } from './shipped-text.ts';

const marketplaceSchema = z.object({ plugins: z.array(z.object({ name: z.string(), description: z.string() })) });
const pluginManifestSchema = z.object({ description: z.string() });
const pluginVersionSchema = z.object({ version: z.string() });

const repo = evalRepo(process.env);
const skills = join(repo, 'plugins', 'tddux', 'skills');

function folded(path: string): string {
  return fold(readFileSync(join(repo, path), 'utf8'));
}

function count(text: string, needle: string): number {
  return text.split(needle).length - 1;
}

const greenReference = 'plugins/tddux/references/green-done.md';
const doingSkills = ['tddux-red', 'tddux-green', 'tddux-refactor'];

// The GREEN example lines check-skills grades: the text-fenced report lines of each doing skill's Doing section. Their
// form is the green-line graders' to check; this checks the names they carry.
const greenExamples = doingSkills.flatMap((skill) =>
  exampleLines(doingSection(readFileSync(join(skills, skill, 'SKILL.md'), 'utf8')) ?? '')
    .filter((line) => line.startsWith('GREEN: '))
    .map((line) => ({ skill, line })),
);

const doneChecksSection = section(readFileSync(join(repo, greenReference), 'utf8'), '## The done checks');
const doneChecks = fold(doneChecksSection).toLowerCase();
const shippedMarkdown = scannedFiles(repo, ['plugins/tddux']).files.filter((file) => file.endsWith('.md'));

// Each done check's key phrase and the failed-check procedure, so a skill that restates either fails here.
const doneCheckPhrases = [
  'when the tests did not run, as `run-rules.md` says, the first check has no count to read, the line takes the not-run form for its reason, and the other checks read the change and the tests as written',
  'runs these checks after the runs that follow the change and before its green line',
  "undo the change by reversing the step's own edits and running the module tests again, try no other candidate, write no green line, and name the failed check by its bold name in the stop sentence",
  "is read from the runner's own summaries of the runs after the step's last edit, each test counted once",
  'the passed count of the fast suite when it ran, plus that of each module run or importer run whose test files the fast suite leaves out',
  'else the sum of the passed counts of the module runs and the importer run, with runs that share a test file made together as one command and its one summary read',
  'never from output a filter cut, and never from the run of the new test alone, unless a refusal left no wider run after the last edit: then `<n>` is the passed count of that run, and the sentence before the green line names the refused runs',
  "when a runner's summary gives no passed count",
  'the count is the number of top-level tests its verbose output reports as passed',
  'the check fails only when a run it reads reports neither',
  'a skipped test is never counted',
  'an expected value replaced with what the code returns',
  'the edits tddux-red and tddux-refactor made earlier in the reply do not count',
  'production code that shares a file with its tests',
  "keyed by the tests' own literal inputs",
  'a hard-coded result (fake it): a constant that does not look at the input',
  "a branch on the test's literal input is never such a result",
  'a table of fixed values the requirement itself lists',
  'that no test in the runs after the change takes',
  'the result the code returned before the change, kept on a branch the tests no longer take, is not added behavior',
  'nor is a branch or return the compiler or type checker requires',
  'nor is the bound that a loop waiting on i/o or time gets in the same green',
  'nor is the outcome the code takes when that bound is reached',
  'an edit that the transformation or kind the step picked (the one its green line will name) does not need',
  'a new parameter, factory, injection point, collaborator or seam that opens the code to the change and that the new test does not itself call or pass is a structure-only edit even when the change needs it',
  'a collaborator is an object or function the code receives through a parameter, field, factory or injection point, or imports from a module the change creates, and calls for part of its work; a function or platform api the code calls directly by name, from an existing module or library, is not one',
  'a parameter the new test itself passes, a plain value or a collaborator such as a callback, a catalog or a clock, is not a structure-only edit: the test needs it to run, and the green adds it',
  'with the production dependency or the old behavior as its default (a default argument',
  'when existing callers or earlier tests do not pass it, so none of them changes; when no default can keep them unchanged, adding it is a preparation as above',
  'itself, and not such an edit, when nothing the new test does not pass is injected or passed in',
  'code the named transformation writes itself is not such an edit',
  'written in the same module and called directly, never passed in, injected, imported from a new module or put behind a new object',
  'outside that, a collaborator or seam the new test does not pass is never exempt',
  'for a seam or collaborator the new test does not pass, the order is in',
  '(a default argument, or, where the language has none, an overload that keeps the old signature)',
  'nor is the default that the no refactoring check lets a parameter the new test passes keep for existing callers and earlier tests',
  'a parameter, seam or collaborator the new test does not pass is left to the no refactoring check',
  'code a whole first green writes for the new unit, including a module for each layer the test crosses',
  'such as the argument a `constant -> scalar` change returns',
  "the project's formatter changing the lines the change added or changed is not such an edit; its change to any other line is",
  "an edit the round of fixes makes to a production line a check's new finding names, keeping the behavior that line had, is one the change needs",
  'anything that switches a check off: a comment, attribute, annotation, pragma or lint-config entry, such as a lint-disable or type-ignore comment, `@ts-expect-error`, `noqa`, `#[allow(...)]`, `@suppresswarnings` or `#pragma warning disable`',
  'a type assertion that tells the checker to trust a type it cannot prove',
  'a typescript `as` other than `as const`, a non-null `!`, an angle-bracket assertion, an `any` the change introduces, `typing.cast` or a downcast of an object',
  'a conversion that computes a new value, such as `number(x)`, `int(x)` or a numeric cast, is not such an assertion',
  'when the tests did not run, this check still runs, on the change as written',
];

const runRules = 'plugins/tddux/references/run-rules.md';

// Each run rule in run-rules.md, so a rule that changes there, or that a skill restates, fails here.
const runRulePhrases = [
  "the project names its commands in a package script or makefile target, a target an nx workspace gives the project in project.json or nx.json, the runner's own config, its claude.md, agents.md, readme.md, contributing.md or `.claude/rules` files, a file one of those names for tests or checks, or the project's own skills.",
  "a command from the project's claude.md, agents.md, `.claude/rules` files or skills, or a file one of them names, wins over one from its readme.md or contributing.md or a file one of those names, and both win over one built from a script, target or config.",
  "take the command with the runner, script, target and options the project gives, as one command that runs the tests or a check, with no install, download or chained command and no form that can download a tool (such as `npx` without `--no` or `--no-install`, `pnpm dlx` or `uvx`): drop a pipe, redirect or filter, and turn a `cd` into the folder's own script or the runner's own path option; a line that holds more than that is not the project's command.",
  "is not the project's command. `npx` or `npm exec` without `--no` or `--no-install` is allowed, as the command itself or in a script or target's body, only for a tool already in a `node_modules/.bin` of the project or its workspace root, named with no version and no `--package` or `-p`.",
  "a script or target whose body installs anything or holds a form that can download a tool, such as `pnpm dlx`, `yarn dlx`, `bunx` or `uvx`, is not the project's command.",
  "a project's own build tool or wrapper that fetches the dependencies or distribution the project pins, such as `./gradlew <task>`, `./mvnw <goal>`, `cargo test` or `uv run` without `--with`, counts as neither an install nor a form that can download a tool, as the command itself or in a script or target's body, unless the goal, task or an option names or applies a plugin the project's build file does not declare.",
  "running the tests runs the project's own code, so these limits guard against a slip",
  "the rules of this file and of the step's skill win over the form the project gives.",
  "one plain command -- no pipe, no redirect, no chained `cd`, no `head`, `tail`, `grep` or other filter, and never watch mode, which does not exit, so the runner's summary lines and first failure line reach you whole. when the tool output is still cut, run again with the runner's own quieter reporter, never a filter",
  "when the runner's summary gives no passed count, as `go test`'s does, make each run with the runner's own verbose flag from the start",
  'split it into one run per package or module instead of using a quieter reporter',
  'a step skill opens it before the first run of a test or a check in the reply, and again when its text is out of view',
  "never install a dependency or download a tool to get a run, beyond what the project's own build tool or wrapper fetches for the dependencies it pins; that changes the project beyond the step",
  'when the refusal message says that a command was refused only because of its form (it was chained or piped, or no rule allows that form yet), you may run the same tests or the same check once more, with the same tool, in a form this file allows',
  'in every other case, as when a person, a deny rule or a hook refused the run itself or the reason is unclear, and when the second form is refused too, the refusal covers the run in every form: try no other, and never look for a way around it',
  'a refusal holds for the rest of the reply, in the next steps too. when a person refused a test run for any reason but its form, ask for no other test run; after any other refusal, a run of other tests that the step makes, such as the module run, is a run of its own, also when it includes the refused test',
  'a refused check is not run, and one sentence before the report line names it; refused tests do not stop the checks',
  "the tests did not run when there is no shell tool, or when a refusal left the new test, or in a refactor step the tests of the changed code, without a run after the step's last edit",
  'the step still makes its edit, or keeps the one it made, and its report line takes the not-run form for the reason: `green-done.md`, in the same folder as this file, gives it for the green step; tddux-red and tddux-refactor each give theirs in "doing the step"',
  "when only some of the step's test runs were refused, report from the runs made after the last edit, and name each refused run in one sentence before the report line",
  "undo by reversing the step's own edits with the editing tools",
  'each of these forms is an undo through git, and so is any other git command that puts a file back or discards a change',
  'when the edits to reverse are no longer in the conversation, as after a compaction, stop and report, naming the edits not reversed, instead of reconstructing them',
];

muirTestEach(runRulePhrases)('%s lives only in run-rules.md, once', (phrase) => {
  const holders = shippedMarkdown.flatMap((file) => Array.from({ length: count(folded(file).toLowerCase(), phrase) }, () => file));

  assert.deepEqual(holders, [runRules]);
});

// Each step skill opens the run rules once, ahead of the words that start its own first run.
muirTestEach([
  ['tddux-red', 'narrowed to that one test'],
  ['tddux-green', 'Before the change, run the new test alone'],
  ['tddux-refactor', 'Run them before the first refactoring'],
] as const)('the step skill %s opens run-rules.md with the Read tool once, before "%s"', (skill, firstRun) => {
  const text = folded(join('plugins', 'tddux', 'skills', skill, 'SKILL.md'));
  const opening = 'Before the first run of a test or a check in the reply, open `${CLAUDE_PLUGIN_ROOT}/references/run-rules.md` with the Read tool';

  assert.equal(count(text, opening), 1);
  assert.ok(text.indexOf(opening) < text.indexOf(firstRun), `${skill} starts a run before it opens the run rules`);
});

// The limits that protect the user stay in each skill, for a session that never opens the run rules.
const limitSentences = [
  "Never install a dependency or download a tool to get a run, beyond what the project's own build tool or wrapper fetches for the dependencies it pins, and never undo through git, which also discards the developer's uncommitted work.",
  'Make each run one plain, unfiltered command that exits.',
  "With no shell tool, still make the step's edit and report the run as not run.",
];

muirTestEach(doingSkills.flatMap((skill) => limitSentences.map((sentence) => ({ skill, sentence }))))('the step skill $skill holds the limit sentence once: $sentence', ({ skill, sentence }) => {
  assert.equal(count(folded(join('plugins', 'tddux', 'skills', skill, 'SKILL.md')), sentence), 1);
});

muirTestEach([
  'When the tests cannot run, or the run after a refactoring is refused, apply no further refactoring: keep the one made and end with the not-run line.',
  'A sweep that stops before its fixpoint ends as a stopped step does: one sentence, no REFACTOR line; one that stops because its tests cannot run or were refused ends with the not-run line.',
])('tddux-refactor says how a step without its tests ends: %s', (sentence) => {
  assert.equal(count(folded(join('plugins', 'tddux', 'skills', 'tddux-refactor', 'SKILL.md')), sentence), 1);
});

muirTestEach(['kind-bounded-loop.md', 'kind-mechanism.md', 'kind-data.md'])('%s makes preparation only of a collaborator the new test does not pass, as done check 5 does', (leaf) => {
  const text = folded(join('plugins', 'tddux', 'skills', 'tddux-green', 'references', leaf)).toLowerCase();
  assert.ok(/collaborator (that )?the new test does not pass/.test(text), `${leaf} makes preparation of a collaborator the test passes`);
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

test('every GREEN example line names a listed transformation as its move, and so does its deviation clause', () => {
  const transformations = transformationNames();
  const problems = greenExamples.flatMap(({ skill, line }) => {
    const move = line.slice('GREEN: '.length).split(' -- ', 1).join('');
    const clause = /-- deviation: chose (.+?) over (.+?) because /.exec(line)?.slice(1);
    const names = [move, ...(clause ?? [])].filter((name) => !transformations.includes(name));
    const unparsed = line.includes('-- deviation:') && clause === undefined ? ['a deviation clause not in the form "chose X over Y because"'] : [];

    return [...names.map((name) => `"${name}" is not a listed transformation`), ...unparsed].map((problem) => `${skill}: ${problem}: ${line}`);
  });

  assert.ok(greenExamples.some(({ line }) => line.includes('-- deviation:')), 'no GREEN example line carries a deviation clause');
  assert.deepEqual(problems, []);
});

test('the TypeScript forms tddux-green references teach hold no assertion the No silencing check stops on', () => {
  const text = readFileSync(join(skills, 'tddux-green', 'references', 'typescript-and-tco.md'), 'utf8');
  const fences = [...text.matchAll(/```ts\r?\n([\s\S]*?)```/g)].map((match) => match[1] ?? '');
  const assertions = fences.flatMap((fence) => [...fence.matchAll(/[\w)\]]!(?=[.;,)\]])|\bas (?!const\b)\w+/g)].map((match) => match[0]));

  assert.ok(fences.length > 0, 'no ts fence found');
  assert.deepEqual(assertions, []);
});

// Review round 1 of milestone v0.2.0: rules each named file must state (reload after compaction, formatter print
// mode, stop sentence).
const reviewRules: readonly (readonly [string, string])[] = [
  ['tddux-green/SKILL.md', 'unless it is already loaded in this reply and its text is still in view'],
  ['tddux-red/SKILL.md', 'unless it is already loaded in this reply and its text is still in view'],
  ['tddux-green/SKILL.md', 'when its text is no longer in view, open it again with the read tool'],
  ['tddux-green/SKILL.md', 'a mode that prints the formatted file without writing it'],
  ['tddux-green/SKILL.md', 'and each earlier test whose expected value the loop changed.'],
  ['tddux-red/SKILL.md', 'or test it took out to write again, and each earlier test whose expected value the loop changed.'],
  ['tddux-refactor/SKILL.md', 'still in place, and each earlier test whose expected value the loop changed.'],
  ['tddux-green/SKILL.md', 'or an earlier test handed over with it, already passes before any change'],
  ['tddux-coach/SKILL.md', 'stands for the plugin root these paths start from'],
  ['tddux-green/SKILL.md', 'load or open it again before you follow it; that includes tddux-red when the step returns to it'],
  ['tddux-refactor/SKILL.md', 'load or open it again before you follow it; that includes tddux-red when the step returns to it'],
  ['tddux-red/SKILL.md', 'when the text of a skill or reference this step follows is no longer in view'],
];

test('green-done.md and run-rules.md, read with the Read tool, name a sibling by a path that needs no substitution', () => {
  const text = folded(greenReference);

  assert.deepEqual([text, folded(runRules)].map((reference) => reference.includes('${CLAUDE_PLUGIN_ROOT}')), [false, false]);
  assert.ok(text.includes('`seam-order.md`, in the same folder as this file'));
  assert.ok(text.includes('`run-rules.md`, in the same folder as this file, says how those runs are made'));
});

test('the doing skills state the rules review round 1 added', () => {
  const missing = reviewRules.filter(([file, phrase]) => !fold(readFileSync(join(skills, file), 'utf8')).toLowerCase().includes(phrase));

  assert.deepEqual(missing, []);
});

test('exactly one file under plugins/tddux holds the GREEN line template', () => {
  const holders = shippedMarkdown.filter((file) => readFileSync(join(repo, file), 'utf8').includes('GREEN: <move> --'));

  assert.deepEqual(holders, [greenReference]);
});

test('green-done.md holds the done checks once, above the GREEN line', () => {
  const headings = readFileSync(join(repo, greenReference), 'utf8')
    .split(/\r?\n/)
    .filter((line) => line === '## The done checks' || line === '## The GREEN line');

  assert.deepEqual(headings, ['## The done checks', '## The GREEN line']);
});

muirTestEach(doneCheckPhrases)('%s lives only in the done checks of green-done.md', (phrase) => {
  const holders = shippedMarkdown.filter((file) => folded(file).toLowerCase().includes(phrase));

  assert.deepEqual(holders, [greenReference]);
  assert.ok(doneChecks.includes(phrase), `${phrase} is outside the done checks section`);
});

test('each step gives the report line of a refused test command in one place', () => {
  assert.deepEqual(
    shippedMarkdown.filter((file) => folded(file).includes('not run (test command refused)')).sort(),
    [greenReference, 'plugins/tddux/skills/tddux-red/SKILL.md', 'plugins/tddux/skills/tddux-refactor/SKILL.md'],
  );
});

muirTestEach([
  { skill: 'tddux-red', line: 'RED: applyDiscount should take ten percent off a total -- fails: not run (test command refused); expected an AssertionError on the returned total' },
  { skill: 'tddux-refactor', line: 'REFACTOR: Extract Function -- tests not run (test command refused)' },
])('$skill shows its report line of a refused test command and says when it holds', ({ skill, line }) => {
  const doing = section(readFileSync(join(repo, `plugins/tddux/skills/${skill}/SKILL.md`), 'utf8'), '## Doing the step');

  assert.ok(doing.split('\n').includes(line), `the examples lack: ${line}`);
  assert.ok(fold(doing).includes('when the tests did not run, as run-rules.md says'), 'the condition is missing');
});

test('green-done.md gives the GREEN line of a step whose every test command was refused, and the deviation clause may follow it', () => {
  const text = readFileSync(join(repo, greenReference), 'utf8');
  const form = '`GREEN: <move> -- <test name> passes: not run (test command refused)`';

  assert.ok(section(text, '## The GREEN line').includes(form), 'the GREEN line section lost the form');
  assert.ok(fold(section(text, '## The GREEN line')).includes('When the tests did not run, the line says so and gives the reason'), 'the condition is missing');
  assert.ok(fold(section(text, '## The deviation clause')).includes('after `(no shell tool)` or `(test command refused)` when the tests did not run'));
});

test('green-done.md lists the six done checks in order', () => {
  const names = [...doneChecksSection.matchAll(/^\d+\. \*\*(.+?)\.\*\*/gm)].map(([, name]) => String(name));

  assert.deepEqual(names, ['Real count', 'No test changed', 'No memorizing table', 'No unasked behavior', 'No refactoring', 'No silencing']);
});

test("the memorizing-table check allows a hard-coded result for one test and leaves the loop's goal to tddux-red", () => {
  const missing = ['a legitimate green for that one test', "tddux-red's loop says how long one may stand"].filter((phrase) => !doneChecks.includes(phrase));
  const forbidden = ['reach its goal', 'reaches its goal'].filter((phrase) => doneChecks.includes(phrase));

  assert.deepEqual(missing, [], 'the done checks lost a required phrase');
  assert.deepEqual(forbidden, [], 'the done checks state the loop goal');
});

// tddux-red's loop paragraph restates the definition on purpose; both copies carry the same core, so neither drifts alone.
test('the memorizing-table check defines a hard-coded result as tddux-red does, and a constant the request gives is not one', () => {
  const red = folded(join('plugins', 'tddux', 'skills', 'tddux-red', 'SKILL.md')).toLowerCase();
  const shared = [
    'a further example of the requested behavior would get',
    'a constant the request itself gives, such as a base case or a behavior that is constant, is not',
  ];
  const missing = [
    ...shared.flatMap((phrase) => [
      ...(doneChecks.includes(phrase) ? [] : [`${greenReference}: ${phrase}`]),
      ...(red.includes(phrase) ? [] : [`tddux-red: ${phrase}`]),
    ]),
    ...['so a further example of the requested behavior would get it wrong', 'is constant, is not a hard-coded result']
      .filter((phrase) => !doneChecks.includes(phrase))
      .map((phrase) => `${greenReference}: ${phrase}`),
  ];

  assert.deepEqual(missing, []);
});

// The stop conditions the key phrases above leave open: what counts as a test edit and where to judge it from, and
// the other checks' own lists.
muirTestEach([
  'any edit it made touched test code: a test deleted, skipped, commented out or edited, an assertion removed, or an expected value replaced',
  'never judge it from `git diff` or `git status`',
  'a run with any failing test gets no green line',
  'would a new input of the same kind, in no test, get a wrong answer only because the code matches literal inputs?',
  'no coverage tool is run or installed for it',
  'a rename, an extraction, a move, a reordering or a reformat of code the change does not otherwise touch',
  "when this check fails on an edit a preparation would make, tddux-green's not-open route takes the case",
])('the done checks hold the stop condition "%s"', (phrase) => {
  assert.ok(doneChecks.includes(phrase), `${phrase} is missing from the done checks section`);
});

test('the residual sentence of the router stands once in each step skill, inside its procedure, and in no other shipped file', () => {
  const residual = 'red-green-refactor-loop request';
  const holders = shippedMarkdown.flatMap((file) => Array.from({ length: count(folded(file), residual) }, () => file));
  const inProcedure = [...new Set(holders)].map((file) => count(fold(section(readFileSync(join(repo, file), 'utf8'), '## Decision procedure')), residual));

  assert.deepEqual(
    [holders, inProcedure],
    [
      [
        'plugins/tddux/skills/tddux-green/SKILL.md',
        'plugins/tddux/skills/tddux-red/SKILL.md',
        'plugins/tddux/skills/tddux-refactor/SKILL.md',
      ],
      [1, 1, 1],
    ],
  );
});

// The routing gate reads the three step 1 lists only, so a reference that sends a request to a skill is listed here.
test('outside the skills, the shipped sentences that tie a request to a step skill are these', () => {
  const requestOfSkill = (sentence: string) => /\b(?:asks?|asking|requests?)\b/i.test(sentence) && /tddux-(?:red|green|refactor)\b/.test(sentence);

  assert.deepEqual(
    shippedMarkdown
      .filter((file) => file.includes('/references/'))
      .flatMap((file) =>
        folded(file)
          .split(/(?<=[.!?]) /)
          .filter(requestOfSkill)
          .map((sentence) => [file, sentence]),
      ),
    [
      [
        'plugins/tddux/references/red-green-refactor.md',
        "Step 1 of each skill's decision procedure says which asks belong to which step; to look it up without doing a step, read step 1 in `skills/tddux-red/SKILL.md` under the plugin root.",
      ],
      [
        'plugins/tddux/skills/tddux-red/references/three-laws-and-test-selection.md',
        "To classify a request, see step 1 of tddux-red's decision procedure.",
      ],
      [
        'plugins/tddux/skills/tddux-refactor/references/refactoring-without-tests.md',
        'When a request adds behavior to untested code, hand it to tddux-red: its failing test drives the new method or class, and the green step adds the one call from the untested code that Sprout or Wrap needs.',
      ],
      [
        'plugins/tddux/skills/tddux-refactor/references/refactoring-without-tests.md',
        'If the request adds behavior, it is not a refactoring: hand it to tddux-red (see "Adding behavior to untested code" above).',
      ],
    ],
  );
});

test('the loop reference names the owner of each step and routes by the ask, never by the state of the suite', () => {
  assert.ok(
    folded('plugins/tddux/references/red-green-refactor.md').trimEnd().endsWith(
      '## The seam across the three steps Each of the three steps has its own skill: the red step is tddux-red, the green step is tddux-green, and the refactor step is tddux-refactor. ' +
        "A request belongs to the step it asks for, never to the step the suite is in. Step 1 of each skill's decision procedure says which asks belong to which step; " +
        'to look it up without doing a step, read step 1 in `skills/tddux-red/SKILL.md` under the plugin root.',
    ),
  );
});

test('no step skill says outside its decision procedure which skill an ask belongs to', () => {
  const ownerOfAsk = /\basks?\b[^.]*\b(?:goes|go|belongs?) to tddux-(?:red|green|refactor)\b[^.]*\./gi;

  assert.deepEqual(
    ['tddux-red', 'tddux-green', 'tddux-refactor'].flatMap((skill) => {
      const text = readFileSync(join(skills, skill, 'SKILL.md'), 'utf8');

      return fold(text.replace(section(text, '## Decision procedure'), () => '')).match(ownerOfAsk) ?? [];
    }),
    [],
  );
});

test('each step skill reads its first-match rule directly before the branches of step 1', () => {
  assert.deepEqual(
    ['tddux-red', 'tddux-green', 'tddux-refactor'].map((skill) =>
      count(folded(`plugins/tddux/skills/${skill}/SKILL.md`), 'Take the first branch that matches: a. Asking which test to write next'),
    ),
    [1, 1, 1],
  );
});

const seamLevels = [
  'the real thing',
  "the framework's injection point",
  'a parameter or factory with default dependencies',
  'interception at a protocol boundary',
  'runner globals',
  'refactor to a seam',
  'a module mock',
];

test('a whole copy of the seven-level seam order sits in no shipped file but seam-order.md', () => {
  const order = new RegExp(seamLevels.join('[\\s\\S]*?'));
  const holders = shippedMarkdown.filter((file) => order.test(folded(file).toLowerCase()));

  assert.deepEqual(holders, ['plugins/tddux/references/seam-order.md']);
});

test('no shipped file but seam-order.md names three or more of the seven seam levels, in any order', () => {
  const holders = shippedMarkdown.filter((file) => {
    const text = folded(file).toLowerCase();

    return seamLevels.filter((level) => text.includes(level)).length >= 3;
  });

  assert.deepEqual(holders, ['plugins/tddux/references/seam-order.md']);
});

test("tddux-green, green-done.md and tddux-refactor's preparatory entry, and no other shipped file, point to seam-order.md", () => {
  const holders = shippedMarkdown.filter((file) => /(?:references\/|`)seam-order\.md/.test(folded(file)));

  assert.deepEqual(holders, [greenReference, 'plugins/tddux/skills/tddux-green/SKILL.md', 'plugins/tddux/skills/tddux-refactor/SKILL.md']);
});

// The worked example's tail recursion writes an accumulator function no test calls; both files are read so neither
// drifts alone.
test("the worked example's accumulator function stays legal under the No refactoring check", () => {
  const example = readFileSync(join(skills, 'tddux-green', 'references', 'fibonacci-worked-example.md'), 'utf8');

  assert.deepEqual([example.includes('function ofAcc('), doneChecks.includes('the accumulator function of a tail recursion')], [true, true]);
});

// The worked example claims a monotonic walk: the list positions its steps apply never go back up the list.
test('the worked example applies its transformations in list order', () => {
  const example = readFileSync(join(skills, 'tddux-green', 'references', 'fibonacci-worked-example.md'), 'utf8');
  const positions = example
    .split(/\r?\n/)
    .filter((line) => /^Transformations? applied: /.test(line))
    .flatMap((line) => [...line.matchAll(/#(\d+)/g)].map(([, position]) => Number(position)));

  assert.deepEqual(positions, [1, 2, 4, 6, 9, 10, 13]);
});

test('seam-order.md takes the first level the codebase supports and says which levels a preparation makes', () => {
  const text = folded('plugins/tddux/references/seam-order.md').toLowerCase();
  const missing = [
    'take the first level the code and its test conventions support',
    'the codebase already uses it for this kind of dependency, in production code or its tests',
    'a level the codebase already uses elsewhere',
    'levels 3 and 6 change production code, and so does level 2 when the code under test does not yet receive the dependency through the injection point',
    'level 1 needs no seam, and levels 4, 5 and 7, and level 2 when the code already receives the dependency, change only the test',
    'a level-3 parameter or factory argument that the new test itself passes is added by the green, not prepared, except where the no refactoring check in green-done.md says it is a preparation',
  ].filter((phrase) => !text.includes(phrase));

  assert.deepEqual(missing, []);
});

test("green-done.md's scope says tddux-red's loop reads what a hard-coded result is from the memorizing-table check", () => {
  const scope = fold(readFileSync(join(repo, greenReference), 'utf8').split(/^## /m)[0] ?? '');

  assert.ok(scope.includes("tddux-red's loop reads the No memorizing table check for what a hard-coded result is"), scope);
});

muirTestEach(doingSkills)('the step skill %s names the GREEN line reference', (skill) => {
  assert.ok(folded(join('plugins', 'tddux', 'skills', skill, 'SKILL.md')).includes('${CLAUDE_PLUGIN_ROOT}/references/green-done.md'));
});

function pluginVersion(): string {
  const pluginFile = 'plugins/tddux/.claude-plugin/plugin.json';

  return parseJson(folded(pluginFile), pluginVersionSchema, pluginFile).version;
}

function changelogLines(): readonly string[] {
  return readFileSync(join(repo, 'CHANGELOG.md'), 'utf8').split(/\r?\n/);
}

test('the version lives in plugin.json only', () => {
  assert.match(pluginVersion(), /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/);
  assert.ok(!folded('.claude-plugin/marketplace.json').includes('"version"'));
});

test("the CHANGELOG's newest release heading carries plugin.json's version and a date, and the version has its release link", () => {
  const version = pluginVersion();
  const lines = changelogLines();
  const heading = lines.find((line) => line.startsWith('## [')) ?? '';

  assert.ok(heading.startsWith(`## [${version}] - `), `the newest CHANGELOG heading is not the ${version} release: ${heading}`);
  assert.match(heading, /^## \[[^\]]+\] - \d{4}-\d{2}-\d{2}$/);
  assert.ok(lines.includes(`[${version}]: https://github.com/tddux/tddux/releases/tag/v${version}`), `CHANGELOG.md has no release link line for ${version}`);
});

test("the CHANGELOG's section on release 0.2.0 names the removed green command and its replacement", () => {
  const lines = changelogLines();
  const heading = lines.findIndex((line) => line.startsWith('## [0.2.0]'));

  assert.ok(heading >= 0, 'CHANGELOG.md has no 0.2.0 heading');

  const next = lines.findIndex((line, index) => index > heading && line.startsWith('## ['));
  const release = lines.slice(heading, next < 0 ? undefined : next).join('\n');

  ['/tddux:tddux-tpp', '/tddux:tddux-green'].forEach((command) => {
    assert.ok(release.includes(command), `the 0.2.0 section does not name ${command}`);
  });
});

test('PROJECT.md marks the old core value superseded', () => {
  assert.ok(folded('.planning/PROJECT.md').includes('Superseded in Phase 23'));
});

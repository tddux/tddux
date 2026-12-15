import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

import { muirTestEach } from '@muirjs/madrox-node-test';

import { z } from 'zod';

import { evalRepo } from './cases.ts';
import { doingSection, exampleLines } from './check-skills.ts';
import { gradeRun, readGraders } from './grade.ts';
import { parseJson } from './guards.ts';
import { countMatches, scannedFiles } from './shipped-text.ts';

const marketplaceSchema = z.object({ plugins: z.array(z.object({ name: z.string(), description: z.string() })) });
const pluginManifestSchema = z.object({ description: z.string() });

const repo = evalRepo(process.env);
const skills = join(repo, 'plugins', 'tddux', 'skills');

function fold(text: string): string {
  return text.replace(/\s+/g, ' ');
}

function folded(path: string): string {
  return fold(readFileSync(join(repo, path), 'utf8'));
}

function count(text: string, needle: string): number {
  return text.split(needle).length - 1;
}

const greenReference = 'plugins/tddux/references/green-done.md';
const transformationNames = [
  ...readFileSync(join(skills, 'tddux-green', 'references', 'transformations.md'), 'utf8').matchAll(/^\d+\. `\((.+?)\)`/gm),
].map(([, name]) => String(name));
const doingSkills = ['tddux-red', 'tddux-green', 'tddux-refactor'];

// The GREEN example lines check-skills grades: the text-fenced report lines of each doing skill's Doing section. Their
// form is the green-line graders' to check; this checks the names they carry.
const greenExamples = doingSkills.flatMap((skill) =>
  exampleLines(doingSection(readFileSync(join(skills, skill, 'SKILL.md'), 'utf8')) ?? '')
    .filter((line) => line.startsWith('GREEN: '))
    .map((line) => ({ skill, line })),
);

const doneChecksSection =
  readFileSync(join(repo, greenReference), 'utf8')
    .split(/^(?=## )/m)
    .find((part) => part.startsWith('## The done checks')) ?? '';
const doneChecks = fold(doneChecksSection).toLowerCase();
const shippedMarkdown = scannedFiles(repo, ['plugins/tddux']).files.filter((file) => file.endsWith('.md'));

// Each done check's key phrase and the failed-check procedure, so a skill that restates either fails here.
const doneCheckPhrases = [
  'runs these checks after the module test runs that follow the change',
  "undo the change by reversing the step's own edits and running the module tests again, try no other candidate, write no green line, and name the failed check by its bold name in the stop sentence",
  "the sum of the passed counts the runner's own summary prints for each module run after the change",
  'never from the run of the new test alone, and never from output a filter cut',
  'the check fails when a module run shows no summary to read',
  'a skipped test is never counted',
  'an expected value replaced with what the code returns',
  'the edits tddux-red and tddux-refactor made earlier in the reply do not count',
  'production code that shares a file with its tests',
  "keyed by the tests' own literal inputs",
  'a hard-coded result (fake it): a constant that does not look at the input',
  "a branch on the test's literal input is never such a result",
  'a table of fixed values the requirement itself lists',
  'that no test in the module runs takes',
  'the result the code returned before the change, kept on a branch the tests no longer take, is not added behavior',
  'nor is a branch or return the compiler or type checker requires',
  'nor is the bound that a loop waiting on i/o or time gets in the same green',
  'an edit that the transformation or kind the step picked (the one its green line will name) does not need',
  'a new parameter, factory, injection point, collaborator or seam that opens the code to the change',
  'is a structure-only edit even when the change needs it',
  'code the named transformation writes itself is not such an edit',
  'written in the same module and called directly, never passed in, injected, imported from a new module or put behind a new object',
  'a collaborator or seam is never exempt',
  'code a whole first green writes for the new unit, including a module for each layer the test crosses',
  'such as the argument a `constant -> scalar` change returns',
];

muirTestEach(doingSkills)('the doing skill %s forbids installing a dependency to get a test run', (skill) => {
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

test('every GREEN example line names a listed transformation as its move, and so does its deviation clause', () => {
  const problems = greenExamples.flatMap(({ skill, line }) => {
    const move = line.slice('GREEN: '.length).split(' -- ', 1).join('');
    const clause = /-- deviation: chose (.+?) over (.+?) because /.exec(line)?.slice(1);
    const names = [move, ...(clause ?? [])].filter((name) => !transformationNames.includes(name));
    const unparsed = line.includes('-- deviation:') && clause === undefined ? ['a deviation clause not in the form "chose X over Y because"'] : [];

    return [...names.map((name) => `"${name}" is not a listed transformation`), ...unparsed].map((problem) => `${skill}: ${problem}: ${line}`);
  });

  assert.ok(greenExamples.some(({ line }) => line.includes('-- deviation:')), 'no GREEN example line carries a deviation clause');
  assert.deepEqual(problems, []);
});

test('exactly one file under plugins/tddux holds the GREEN line template', () => {
  const holders = shippedMarkdown.filter((file) => readFileSync(join(repo, file), 'utf8').includes('GREEN: <move> --'));

  assert.deepEqual(holders, [greenReference]);
});

const greenReferences = join(skills, 'tddux-green', 'references');

interface KindRow {
  readonly kind: string;
  readonly cue: string;
  readonly move: string;
  readonly leaf: string;
}

// The kinds index's rows below its header and separator, read on each call so a missing index fails only the tests
// that read it.
function kindRows(): KindRow[] {
  return readFileSync(join(greenReferences, 'kinds.md'), 'utf8')
    .split(/\r?\n/)
    .filter((line) => line.startsWith('| '))
    .slice(2)
    .map((line) => {
      const cells = /^\| (.+?) \| (.+?) \| (.+?) \| \[[^\]]*\]\(([^)]+)\) \|$/.exec(line);

      if (cells === null) {
        throw new Error(`a kinds.md row not in the form kind | cue | move | [leaf](leaf): ${line}`);
      }

      return { kind: String(cells[1]), cue: String(cells[2]), move: String(cells[3]), leaf: String(cells[4]) };
    });
}

test('kinds.md lists exactly these kinds, in alphabetical order', () => {
  const kinds = kindRows().map(({ kind }) => kind);

  assert.deepEqual(kinds, ['Bounded loop', 'Condition edit', 'Data', 'Error path', 'Fix in place', 'Mechanism', 'No green to choose', 'Outside ruling', 'Reuse', 'Two moves', 'Whole first green']);
  assert.deepEqual(kinds, [...kinds].sort((a, b) => a.localeCompare(b)));
});

test('each kinds.md row links the leaf named after its kind, the leaf exists, and every kind leaf in references is linked', () => {
  const rows = kindRows();
  const misnamed = rows.filter(({ kind, leaf }) => leaf !== `kind-${kind.toLowerCase().replaceAll(' ', '-')}.md`).map(({ leaf }) => leaf);
  const missing = rows.filter(({ leaf }) => !existsSync(join(greenReferences, leaf))).map(({ leaf }) => leaf);
  const leaves = readdirSync(greenReferences)
    .filter((name) => /^kind-.*\.md$/.test(name))
    .sort((a, b) => a.localeCompare(b));

  assert.deepEqual([misnamed, missing], [[], []]);
  assert.deepEqual(leaves, rows.map(({ leaf }) => leaf).sort((a, b) => a.localeCompare(b)));
});

function leafText(row: KindRow): string {
  return readFileSync(join(greenReferences, row.leaf), 'utf8');
}

const leafHeadings = ['## When it applies', '## The move', '## The GREEN line', '## Nearest neighbor'];

test('each kind leaf opens with its title and a Recognize by line equal to its kinds.md cue, then the four headings in order', () => {
  const problems = kindRows().flatMap((row) => {
    const lines = leafText(row).split(/\r?\n/);
    const recognize = lines.find((line) => line.startsWith('Recognize by: ')) ?? '';
    const headings = lines.filter((line) => line.startsWith('## '));

    return [
      ...(lines[0] === `# ${row.kind}` ? [] : [`${row.leaf}: the first line is not "# ${row.kind}"`]),
      ...(fold(recognize).trim() === fold(`Recognize by: ${row.cue}`) ? [] : [`${row.leaf}: no Recognize by line equal to the kinds.md cue`]),
      ...(headings.join('\n') === leafHeadings.join('\n') ? [] : [`${row.leaf}: headings ${headings.join(', ')}`]),
    ];
  });

  assert.deepEqual(problems, []);
});

// A move cell that is one code span of lower-case words is the kind's own move name; any other cell is words.
function namedMove(cell: string): string | undefined {
  return /^`([a-z]+(?: [a-z]+)*)`$/.exec(cell)?.[1];
}

// A leaf's level-two section, from its heading up to the next one.
function leafSection(text: string, heading: string): string {
  return text.split(/^(?=## )/m).find((part) => part.startsWith(`## ${heading}`)) ?? '';
}

test('a named kind move holds no digit, no " -> " and no " -- ", is no listed transformation, and its leaf shows it in the GREEN line section', () => {
  const rows = kindRows();
  const problems = rows.flatMap((row) => {
    const move = namedMove(row.move);

    if (move === undefined) {
      return [];
    }

    return [
      ...(/\d| -> | -- /.test(move) ? [`${move}: holds a digit, " -> " or " -- "`] : []),
      ...(transformationNames.includes(move) ? [`${move}: is a listed transformation`] : []),
      ...(leafSection(leafText(row), 'The GREEN line').includes(`\`${move}\``) ? [] : [`${row.leaf}: its GREEN line section does not show \`${move}\``]),
    ];
  });

  assert.ok(rows.some((row) => namedMove(row.move) !== undefined), 'no kinds.md row carries a named move');
  assert.deepEqual(problems, []);
});

// A leaf whose row has a named move shows at least one example; the two-moves example joins two names, each a listed
// transformation or a kind move, with " + "; any other row of words (a fix in place) names listed transformations or
// kind moves, at most two joined by " + "; a row whose move is none shows no example.
test("every GREEN example line in a kind leaf passes the doing green-line grader and names the leaf's move", () => {
  const doingGreenLine = readGraders(join(repo, 'evals', 'tddux', 'doing-tddux-green', 'doing-tddux-green-00')).filter((def) => def.name === 'green-line');
  const rows = kindRows();
  const kindMoves = rows.flatMap(({ move }) => namedMove(move) ?? []);
  const known = (name: string): boolean => transformationNames.includes(name) || kindMoves.includes(name);
  const pairFits = (parts: readonly string[]): boolean => parts.length === 2 && parts.every(known);
  const problems = rows.flatMap((row) => {
    const own = namedMove(row.move);
    const lines = exampleLines(leafText(row)).filter((line) => line.startsWith('GREEN: '));
    const none = own !== undefined && lines.length === 0 ? [`${row.leaf}: no GREEN example line`] : [];
    const unexpected = row.move.startsWith('none') && lines.length > 0 ? [`${row.leaf}: a GREEN example line for a kind with no GREEN line`] : [];

    return [
      ...none,
      ...unexpected,
      ...lines.flatMap((line) => {
        const move = line.slice('GREEN: '.length).split(' -- ', 1).join('');
        const parts = move.split(' + ');
        const fits = own !== undefined ? move === own : row.move === '`<move> + <move>`' ? pairFits(parts) : parts.length <= 2 && parts.every(known);
        const graded = gradeRun(doingGreenLine, { calls: [], lastMessage: line })[0]?.passed === true;

        return [...(graded ? [] : [`${row.leaf}: the green-line grader fails ${line}`]), ...(fits ? [] : [`${row.leaf}: "${move}" is not the row's move`])];
      }),
    ];
  });

  assert.equal(doingGreenLine.length, 1);
  assert.deepEqual(problems, []);
});

test('no kind leaf says priority outside its Nearest neighbor section, and kinds.md numbers nothing', () => {
  const early = kindRows()
    .filter((row) => /priority/i.test(leafText(row).split(/^## Nearest neighbor/m)[0] ?? ''))
    .map(({ leaf }) => leaf);
  const numbered = readFileSync(join(greenReferences, 'kinds.md'), 'utf8')
    .split(/\r?\n/)
    .filter((line) => /^\d+\./.test(line));

  assert.deepEqual([early, numbered], [[], []]);
});

// The order between a transformation and a kind lives in tddux-green's step 4 only, and the error-path leaf tells a
// guard that ends in the expected error from one that returns a normal value.
test('kinds.md ranks nothing and leaves the one-or-the-other rule to step 4, and the error-path leaf sets a computed value against the error', () => {
  const index = readFileSync(join(greenReferences, 'kinds.md'), 'utf8');
  const neighbor = leafSection(readFileSync(join(greenReferences, 'kind-error-path.md'), 'utf8'), 'Nearest neighbor');

  assert.deepEqual(
    [
      countMatches(index, /\brank/gi),
      countMatches(index, /never\s+both/g),
      countMatches(neighbor, /whose\s+branch\s+returns\s+a\s+normal\s+computed\s+value\s+is\s+the\s+`unconditional\s+->\s+if`\s+transformation/g),
    ],
    [0, 0, 1],
  );
});

// The error-path leaf raises an error unless the code already reports failures as values, translates a library's
// error only when the test names another, and leaves to the refactor step only what no caller sees.
test('the error-path leaf raises unless failures are already values, translates only on a named error, and refactors only what no caller sees', () => {
  const move = leafSection(readFileSync(join(greenReferences, 'kind-error-path.md'), 'utf8'), 'The move');

  assert.deepEqual(
    [
      /An\s+error\s+result\s+counts\s+only\s+where\s+the\s+code\s+already\s+reports\s+failures\s+as\s+values;\s+otherwise\s+the\s+green\s+raises\s+the\s+error/g,
      /the\s+test\s+names\s+a\s+different\s+error\s+than\s+the\s+library's,\s+translate\s+it/g,
      /an\s+error\s+class\s+of\s+its\s+own\s+that\s+changes\s+nothing\s+a\s+caller\s+sees\s+may\s+come\s+from\s+the\s+refactor\s+step/g,
    ].map((pattern) => countMatches(move, pattern)),
    [1, 1, 1],
  );
});

test('the reuse leaf puts calling the code that owns the behavior before any transformation', () => {
  const move = fold(leafSection(readFileSync(join(greenReferences, 'kind-reuse.md'), 'utf8'), 'The move'));

  assert.equal(count(move, 'before any transformation'), 1);
});

test('the condition-edit leaf sends a closed design through the open check', () => {
  const move = fold(leafSection(readFileSync(join(greenReferences, 'kind-condition-edit.md'), 'utf8'), 'The move'));

  assert.deepEqual([move.includes('open check'), move.includes('not-open paragraph')], [true, true]);
});

test('the outside-ruling leaf keeps the passing tests and names the ruling before the GREEN line', () => {
  const move = fold(leafSection(readFileSync(join(greenReferences, 'kind-outside-ruling.md'), 'utf8'), 'The move'));

  assert.deepEqual(
    [
      move.toLowerCase().includes('never edit, skip or loosen a test'),
      move.includes('before the GREEN line'),
      move.includes('for a person to settle'),
      move.includes('the ruling may come back as a new test'),
    ],
    [true, true, true, true],
  );
});

// The four situations are not candidate changes; the index says so, and two of its move cells share one wording.
test('kinds.md names the four situations apart from the change kinds, and the inherited move cells share one wording', () => {
  const index = fold(readFileSync(join(greenReferences, 'kinds.md'), 'utf8'));
  const moves = Object.fromEntries(kindRows().map(({ kind, move }) => [kind, move]));

  assert.deepEqual(
    [
      countMatches(index, /Fix\s+in\s+place,\s+No\s+green\s+to\s+choose,\s+Outside\s+ruling\s+and\s+Two\s+moves\s+are\s+situations,\s+not\s+candidate\s+changes/g),
      moves['Fix in place'],
      moves['Outside ruling'],
    ],
    [1, 'the move taken', 'the move taken (not classified at step 4)'],
  );
});

// Rules a kind leaf states once, in the section named, whitespace folded.
const leafRules: ReadonlyArray<[string, string, RegExp]> = [
  ['kind-fix-in-place.md', 'When it applies', /The\s+step\s+meets\s+it\s+in\s+the\s+undo\s+paragraph\s+of\s+"Doing\s+the\s+step"/g],
  ['kind-fix-in-place.md', 'The move', /Fix\s+that\s+detail\s+in\s+place\s+once/g],
  ['kind-fix-in-place.md', 'The move', /The\s+fix\s+is\s+the\s+retry\s+of\s+that\s+change,\s+not\s+a\s+new\s+candidate/g],
  ['kind-fix-in-place.md', 'The move', /A\s+second\s+unexpected\s+red,\s+or\s+a\s+cause\s+you\s+would\s+have\s+to\s+investigate/g],
  ['kind-fix-in-place.md', 'The move', /take\s+the\s+next\s+candidate\s+step\s+3\s+names\./g],
  ['kind-fix-in-place.md', 'When it applies', /an\s+off-by-one,\s+a\s+wrong\s+sign,\s+a\s+misspelled\s+name\s+or\s+a\s+missing\s+return/g],
  ['kind-no-green-to-choose.md', 'When it applies', /The\s+step\s+meets\s+it\s+in\s+the\s+run\s+before\s+any\s+change/g],
  ['kind-outside-ruling.md', 'When it applies', /The\s+step\s+meets\s+it\s+at\s+step\s+3,\s+when\s+it\s+lists\s+the\s+candidates/g],
  ['kind-outside-ruling.md', 'The GREEN line', /only\s+where\s+step\s+6\s+or\s+7\(b\)\s+adds\s+it/g],
  ['kind-two-moves.md', 'When it applies', /The\s+step\s+meets\s+it\s+at\s+step\s+3,\s+when\s+the\s+only\s+candidates\s+that\s+pass\s+need\s+both\s+edits/g],
  ['kind-condition-edit.md', 'The move', /take\s+it\s+instead,\s+name\s+it\s+by\s+its\s+transformation,\s+and\s+steps\s+5\s+to\s+7\s+apply\s+to\s+it/g],
  [
    'kind-condition-edit.md',
    'The move',
    /Only\s+a\s+restructure\s+of\s+the\s+conditional,\s+which\s+done\s+check\s+5\s+drops\s+as\s+structure-only,\s+goes\s+to\s+step\s+4's\s+open\s+check/g,
  ],
  ['kind-condition-edit.md', 'The move', /generalize\s+instead\s+of\s+adding\s+a\s+clause/g],
  ['kind-condition-edit.md', 'The move', /grows\s+by\s+one\s+specific\s+value\s+per\s+test/g],
  ['kind-condition-edit.md', 'The move', /a\s+judgment\s+on\s+how\s+clear\s+the\s+code\s+stays\s+and\s+how\s+much\s+evidence\s+there\s+is\s+for\s+the\s+rule/g],
  ['kind-condition-edit.md', 'Nearest neighbor', /A\s+new\s+branch\s+beside\s+the\s+existing\s+ones\s+is\s+a\s+transformation,\s+such\s+as\s+`unconditional\s+->\s+if`\s+or\s+`case`/g],
  ['kind-condition-edit.md', 'Nearest neighbor', /ends\s+in\s+the\s+error\s+the\s+test\s+expects\s+is\s+an\s+error\s+path,\s+even\s+when\s+it\s+widens\s+an\s+existing\s+guard/g],
  ['kind-two-moves.md', 'When it applies', /two\s+separate\s+edits\s+in\s+different\s+functions\s+or\s+modules/g],
  ['kind-two-moves.md', 'When it applies', /Edits\s+inside\s+one\s+function\s+are\s+one\s+change\s+and\s+name\s+one\s+transformation/g],
  ['kind-two-moves.md', 'The move', /When\s+the\s+edits\s+are\s+mechanical\s+and\s+the\s+compiler\s+leads,\s+make\s+them\s+one\s+at\s+a\s+time/g],
  ['kind-two-moves.md', 'The move', /The\s+red\s+run\s+after\s+the\s+first\s+edit\s+is\s+expected\s+and\s+is\s+not\s+the\s+undo\s+paragraph's\s+red/g],
  ['kind-two-moves.md', 'The move', /a\s+run\s+that\s+turns\s+an\s+earlier\s+test\s+red\s+undoes\s+both\s+edits/g],
  ['kind-two-moves.md', 'The move', /step\s+3's\s+retry/g],
  ['kind-two-moves.md', 'The move', /the\s+hand-back\s+step\s+7\(a\)\s+describes,\s+as\s+for\s+an\s+impasse/g],
  ['kind-two-moves.md', 'The move', /once\s+that\s+smaller\s+test\s+passes,\s+the\s+set-aside\s+test\s+comes\s+back\s+and\s+is\s+made\s+green/g],
  ['kind-whole-first-green.md', 'When it applies', /this\s+is\s+Obvious\s+Implementation\s+applied\s+to\s+a\s+first\s+test/g],
  ['kind-whole-first-green.md', 'The move', /create\s+a\s+module\s+for\s+each\s+layer\s+the\s+test\s+crosses,\s+as\s+long\s+as\s+nothing\s+is\s+injected\s+or\s+passed\s+in/g],
  ['kind-whole-first-green.md', 'The move', /Taken\s+under\s+that\s+confidence,\s+this\s+green\s+is\s+exempt\s+from\s+step\s+7's\s+impasse\s+check/g],
  ['kind-whole-first-green.md', 'The move', /takes\s+no\s+hand-back\s+and\s+no\s+deviation\s+clause/g],
  ['kind-whole-first-green.md', 'The move', /code\s+that\s+returns\s+a\s+fixed\s+answer\s+for\s+the\s+test's\s+case\s+is\s+Fake\s+It/g],
  ['kind-whole-first-green.md', 'The move', /Shrink\s+a\s+first\s+test\s+only\s+when\s+it\s+is\s+too\s+big\s+to\s+get\s+green\s+quickly/g],
  ['kind-whole-first-green.md', 'The GREEN line', /passes;\s+1\s+tests\s+green/g],
  ['kind-fix-in-place.md', 'The move', /The\s+one\s+retry\s+is\s+a\s+judgment\s+call,\s+not\s+a\s+right\s+earned\s+by\s+naming\s+the\s+cause/g],
  ['kind-fix-in-place.md', 'The move', /feeling\s+sure\s+of\s+the\s+fix\s+right\s+after\s+a\s+miss\s+is\s+itself\s+a\s+warning\s+sign/g],
  ['kind-fix-in-place.md', 'The move', /take\s+smaller\s+steps\s+from\s+the\s+start/g],
  ['kind-no-green-to-choose.md', 'The move', /First\s+find\s+out\s+why\s+the\s+test\s+passes/g],
  ['kind-no-green-to-choose.md', 'The move', /When\s+the\s+code\s+already\s+has\s+the\s+behavior\s+the\s+test\s+checks,\s+the\s+test\s+is\s+a\s+pin/g],
  ['kind-no-green-to-choose.md', 'The move', /When\s+the\s+test\s+does\s+not\s+check\s+what\s+it\s+is\s+meant\s+to\s+check,\s+it\s+is\s+a\s+false\s+green/g],
  ['kind-no-green-to-choose.md', 'The move', /a\s+defect\s+put\s+in\s+for\s+a\s+moment,\s+to\s+see\s+the\s+test\s+fail,\s+and\s+taken\s+out\s+before\s+the\s+stop\s+is\s+allowed/g],
  ['kind-reuse.md', 'When it applies', /A\s+language\s+operator\s+is\s+never\s+reuse/g],
  ['kind-reuse.md', 'When it applies', /a\s+standard-library\s+or\s+dependency\s+call\s+is\s+reuse\s+only\s+when\s+it\s+owns\s+the\s+whole\s+behavior\s+the\s+test\s+asks\s+for/g],
  ['kind-reuse.md', 'The move', /a\s+new\s+dependency\s+changes\s+the\s+project\s+beyond\s+the\s+green\s+step,\s+as\s+"Doing\s+the\s+step"\s+says\s+of\s+installs/g],
  [
    'kind-condition-edit.md',
    'The move',
    /A\s+separate\s+branch\s+is\s+the\s+choice\s+when\s+fitting\s+the\s+new\s+case\s+into\s+the\s+existing\s+condition\s+would\s+make\s+the\s+code\s+less\s+clear\s+and\s+the\s+shared\s+rule\s+is\s+not\s+yet\s+clear/g,
  ],
  ['kind-condition-edit.md', 'The move', /That\s+branch,\s+like\s+any\s+new\s+branch\s+beside\s+the\s+existing\s+ones,\s+is\s+not\s+this\s+kind/g],
  ['kind-condition-edit.md', 'The move', /Code\s+that\s+step\s+4's\s+open\s+check\s+finds\s+closed\s+to\s+the\s+change\s+never\s+reaches\s+this\s+leaf/g],
  ['kind-two-moves.md', 'When it applies', /A\s+test\s+that\s+needs\s+three\s+or\s+more\s+separate\s+edits\s+is\s+too\s+big\s+for\s+one\s+step\s+and\s+takes\s+the\s+too-big\s+branch/g],
  ['kind-two-moves.md', 'The move', /Otherwise,\s+and\s+always\s+for\s+a\s+test\s+that\s+needs\s+three\s+or\s+more\s+edits,\s+the\s+test\s+is\s+too\s+big\s+for\s+one\s+step/g],
  ['kind-two-moves.md', 'The move', /the\s+hand-back\s+names\s+the\s+failing\s+part\s+of\s+the\s+test/g],
  ['kind-two-moves.md', 'The move', /a\s+smaller\s+test\s+that\s+covers\s+that\s+part/g],
  ['kind-two-moves.md', 'The move', /the\s+smaller\s+test\s+that\s+would\s+have\s+split\s+them\s+and\s+why\s+the\s+larger\s+test\s+was\s+too\s+big/g],
  ['kind-two-moves.md', 'The move', /When\s+a\s+structure-only\s+change\s+would\s+make\s+the\s+behavior\s+change\s+a\s+single\s+edit,\s+that\s+preparation\s+comes\s+first/g],
  ['kind-two-moves.md', 'The move', /Backing\s+up\s+to\s+take\s+the\s+tests\s+in\s+a\s+different\s+order\s+is\s+the\s+other\s+way\s+out;\s+it\s+is\s+a\s+person's\s+choice,\s+not\s+a\s+route\s+of\s+the\s+loop/g],
  [
    'kind-two-moves.md',
    'The move',
    /A\s+test\s+that\s+needs\s+three\s+or\s+more\s+edits\s+gets\s+no\s+edit\s+outside\s+the\s+loop\s+or\s+when\s+the\s+conditions\s+of\s+step\s+7\(b\)\s+hold:\s+stop,\s+naming\s+the\s+smaller\s+test\s+that\s+would\s+split\s+it\s+and\s+why\s+it\s+is\s+too\s+big/g,
  ],
  [
    'kind-reuse.md',
    'When it applies',
    /For\s+project\s+code\s+as\s+for\s+library\s+and\s+dependency\s+calls,\s+a\s+change\s+that\s+calls\s+existing\s+code\s+for\s+part\s+of\s+the\s+result\s+while\s+new\s+code\s+combines\s+the\s+parts/g,
  ],
  ['kind-bounded-loop.md', 'The move', /Write\s+the\s+loop\s+with\s+its\s+bound\s+in\s+the\s+same\s+green/g],
  ['kind-bounded-loop.md', 'The move', /The\s+No\s+unasked\s+behavior\s+check\s+in\s+green-done\.md\s+allows\s+that\s+bound/g],
  ['kind-data.md', 'When it applies', /the\s+spec\s+gives\s+the\s+value\s+in\s+full/g],
  ['kind-data.md', 'The move', /the\s+No\s+memorizing\s+table\s+check\s+in\s+green-done\.md\s+stops\s+it/g],
  ['kind-reuse.md', 'When it applies', /is\s+the\s+transformation\s+the\s+new\s+code\s+makes;\s+the\s+call\s+is\s+how\s+that\s+transformation\s+avoids\s+duplicating\s+the\s+code\s+that\s+owns\s+that\s+part/g],
];

muirTestEach(leafRules)('%s states in its %s section the rule %s once', (leaf, heading, pattern) => {
  assert.equal(countMatches(fold(leafSection(readFileSync(join(greenReferences, leaf), 'utf8'), heading)), pattern), 1);
});

// Wordings a kind leaf no longer carries: a rule another file owns, or a claim the review withdrew.
const leafAbsent: ReadonlyArray<[string, RegExp]> = [
  ['kind-fix-in-place.md', /Fake\s+It's\s+constant/g],
  ['kind-outside-ruling.md', /tests\s+win|stronger\s+evidence/g],
  ['kind-condition-edit.md', /(?<!not-)\bopen\b(?!\s+check)|needs\s+its\s+own\s+test|or\s+prepare\s+the\s+code\s+first|step\s+4\s+classifies\s+it/g],
  ['kind-two-moves.md', /runner\s+leads|step\s+7\(a\)'s\s+hand-back|may\s+instead\s+back\s+up|too\s+big\s+for\s+one\s+green/g],
  ['kinds.md', /needs\s+two\s+separate\s+edits\s+to\s+pass/g],
  ['kind-whole-first-green.md', /no\s+hard-coded\s+result\s+passes|no\s+smaller\s+first\s+test|Try\s+Fake\s+It\s+first|counts\s+as\s+having/g],
  ['kinds.md', /no\s+hard-coded\s+result\s+passes|no\s+smaller\s+first\s+test/g],
  ['kind-no-green-to-choose.md', /Never\s+change\s+the\s+code\s+to\s+make\s+the\s+test\s+fail|meant\s+to\s+drive\s+new\s+behavior\s+that\s+passes\s+anyway/g],
];

muirTestEach(leafAbsent)('%s carries no %s', (leaf, pattern) => {
  assert.equal(countMatches(fold(readFileSync(join(greenReferences, leaf), 'utf8')), pattern), 0);
});

test('kinds.md gives exactly seven kinds a move name of their own', () => {
  assert.deepEqual(
    kindRows().flatMap(({ move }) => namedMove(move) ?? []),
    ['bounded loop', 'condition edit', 'data', 'error path', 'mechanism', 'reuse', 'whole first green'],
  );
});

// Step 4 names the change kinds its classification rule holds for; they are the kinds with a move name of their own.
test("tddux-green's step 4 names as change kinds exactly the kinds with a move name of their own, in index order", () => {
  const list = /This rule holds for the change kinds there \(([^)]*)\)/.exec(folded(join('plugins', 'tddux', 'skills', 'tddux-green', 'SKILL.md')))?.[1] ?? '';

  assert.deepEqual(
    list.split(/, | and /),
    kindRows().flatMap(({ move }) => namedMove(move) ?? []),
  );
});

const fieldUseLine ='This kind rests on field use, not on a published description of the practice.';

test('exactly the kinds that rest on field use carry the field-use line, once each', () => {
  const holders = shippedMarkdown.filter((file) => folded(file).includes('rests on field use'));
  const misplaced = holders.filter((file) => {
    const text = readFileSync(join(repo, file), 'utf8');

    return count(fold(text), fieldUseLine) !== 1 || count(fold(leafSection(text, 'When it applies')), fieldUseLine) !== 1;
  });

  assert.deepEqual(
    holders.map((file) => file.slice(file.lastIndexOf('/') + 1)),
    ['kind-bounded-loop.md', 'kind-data.md', 'kind-mechanism.md'],
  );
  assert.deepEqual(misplaced, []);
});

test('the no-green-to-choose leaf adds no route: it stops and leaves the PIN line to the red step', () => {
  const text = readFileSync(join(greenReferences, 'kind-no-green-to-choose.md'), 'utf8');
  const move = fold(leafSection(text, 'The move'));

  assert.deepEqual(
    [move.includes('no GREEN line'), move.includes('PIN line'), countMatches(fold(text).toLowerCase(), /hands?\s+back|hand\s+off/g)],
    [true, true, 0],
  );
});

test('every level-two heading in a kind leaf has a blank line before it', () => {
  const problems = kindRows().flatMap((row) => {
    const lines = leafText(row).split(/\r?\n/);

    return lines.flatMap((line, index) => (line.startsWith('## ') && lines[index - 1] !== '' ? [`${row.leaf}: ${line}`] : []));
  });

  assert.deepEqual(problems, []);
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

test('green-done.md lists the five done checks in order', () => {
  const names = [...doneChecksSection.matchAll(/^\d+\. \*\*(.+?)\.\*\*/gm)].map(([, name]) => String(name));

  assert.deepEqual(names, ['Real count', 'No test changed', 'No memorizing table', 'No unasked behavior', 'No refactoring']);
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
  const holders = shippedMarkdown.filter((file) => folded(file).includes('references/seam-order.md'));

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

test('the version lives in plugin.json only', () => {
  assert.ok(folded('plugins/tddux/.claude-plugin/plugin.json').includes('"version": "0.1.1"'));
  assert.ok(!folded('.claude-plugin/marketplace.json').includes('"version"'));
});

test('PROJECT.md marks the old core value superseded', () => {
  assert.ok(folded('.planning/PROJECT.md').includes('Superseded in Phase 23'));
});

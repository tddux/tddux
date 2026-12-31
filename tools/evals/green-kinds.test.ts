import assert from 'node:assert/strict';
import { existsSync, readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

import { muirTestEach } from '@muirjs/madrox-node-test';

import { evalsRoots, findSuite, listCases, type CaseInfo } from './cases.ts';
import { exampleLines } from './check-skills.ts';
import { gradeRun, readGraders, type GraderDef } from './grade.ts';
import { greenReferences, kindGreenPattern, kindRows, kindSlug, kindsIndex, leafText, namedMoves, parseKindRows, stepReferenceProblems, type KindMove, type KindRow } from './green-kinds.ts';
import { countMatches, fold, repoRoot, scannedFiles, section, skillText, steps, transformationNames } from './shipped-text.ts';

const repo = repoRoot;
const shippedMarkdown = scannedFiles(repo, ['plugins/tddux']).files.filter((file) => file.endsWith('.md'));

const indexHead = '| Kind | Recognize by | Move name | Leaf |\n| --- | --- | --- | --- |\n';

test('a kinds.md move cell in no known spelling is refused, not read as words', () => {
  assert.throws(() => parseKindRows(`${indexHead}| Fix in place | a cue. | the move made | [kind-fix-in-place.md](kind-fix-in-place.md) |\n`), /unknown move cell "the move made"/);
});

test('each known move cell spelling reads as its form, and a row in another shape is refused', () => {
  const rows = parseKindRows(
    `${indexHead}${['`error path`', '`<move> + <move>`', 'the move taken', 'the move taken (not classified at step 4)', 'none: no GREEN line']
      .map((cell) => `| K | c. | ${cell} | [kind-k.md](kind-k.md) |`)
      .join('\n')}\n`,
  );

  assert.deepEqual(
    rows.map(({ move }) => move),
    [{ form: 'named', name: 'error path' }, { form: 'pair' }, { form: 'taken', classified: true }, { form: 'taken', classified: false }, { form: 'none' }],
  );
  assert.deepEqual(rows[0], { kind: 'K', cue: 'c.', move: { form: 'named', name: 'error path' }, leaf: 'kind-k.md' });
  assert.throws(() => parseKindRows(`${indexHead}| K | c. | \`reuse\` | kind-k.md |\n`), /a kinds\.md row not in the form/);
  assert.throws(() => parseKindRows(`${indexHead}| K | c. | x \`reuse\` | [kind-k.md](kind-k.md) |\n`), /unknown move cell/);
  assert.throws(() => parseKindRows(`${indexHead}| K | c. | \`reuse\` x | [kind-k.md](kind-k.md) |\n`), /unknown move cell/);
});

test('a row is read whole: a cell no cell pattern can cross, or text after the leaf cell, refuses the row', () => {
  const carriageReturn = String.fromCharCode(13);

  assert.throws(() => parseKindRows(`${indexHead}| A${carriageReturn}B | K | c. | \`reuse\` | [kind-k.md](kind-k.md) |\n`), /a kinds\.md row not in the form/);
  assert.throws(() => parseKindRows(`${indexHead}| K | c. | \`reuse\` | [kind-k.md](kind-k.md) | x |\n`), /a kinds\.md row not in the form/);
});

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

const leafHeadings = ['## When it applies', '## The move', '## The GREEN line', '## Nearest neighbor'];

test('each kind leaf opens with its title and a Recognize by line equal to its kinds.md cue, then the four headings in order', () => {
  const problems = kindRows().flatMap((row) => {
    const lines = leafText(row.leaf).split(/\r?\n/);
    const recognize = lines[2] ?? '';
    const headings = lines.filter((line) => line.startsWith('## '));

    return [
      ...(lines[0] === `# ${row.kind}` ? [] : [`${row.leaf}: the first line is not "# ${row.kind}"`]),
      ...(fold(recognize).trim() === fold(`Recognize by: ${row.cue}`) ? [] : [`${row.leaf}: no Recognize by line equal to the kinds.md cue`]),
      ...(headings.join('\n') === leafHeadings.join('\n') ? [] : [`${row.leaf}: headings ${headings.join(', ')}`]),
    ];
  });

  assert.deepEqual(problems, []);
});

test('a named kind move holds no digit, no " -> " and no " -- ", is no listed transformation, and its leaf shows it in the GREEN line section', () => {
  const rows = kindRows();
  const transformations = transformationNames();
  const problems = rows.flatMap((row) => {
    if (row.move.form !== 'named') {
      return [];
    }

    const move = row.move.name;

    return [
      ...(/\d| -> | -- /.test(move) ? [`${move}: holds a digit, " -> " or " -- "`] : []),
      ...(transformations.includes(move) ? [`${move}: is a listed transformation`] : []),
      ...(section(leafText(row.leaf), '## The GREEN line').includes(`\`${move}\``) ? [] : [`${row.leaf}: its GREEN line section does not show \`${move}\``]),
    ];
  });

  assert.ok(namedMoves(rows).length > 0, 'no kinds.md row carries a named move');
  assert.deepEqual(problems, []);
});

const doingGreenLine = (): GraderDef[] =>
  readGraders(join(repo, 'evals', 'tddux', 'doing-tddux-green', 'doing-tddux-green-00')).filter((def) => def.name === 'green-line');

// A leaf whose row has a GREEN line (a named move, a pair, or the move taken) shows at least one example; the two-moves
// example joins two names, each a listed transformation or a kind move, with " + "; any other row of words (a fix in
// place) names listed transformations or kind moves, at most two joined by " + "; a row whose move is none shows no
// example.
function exampleProblems(rows: readonly KindRow[], read: (leaf: string) => string, graders: readonly GraderDef[]): string[] {
  const transformations = transformationNames();
  const kindMoves = namedMoves(rows);
  const known = (name: string): boolean => transformations.includes(name) || kindMoves.includes(name);
  const pairFits = (parts: readonly string[]): boolean => parts.length === 2 && parts.every(known);

  return rows.flatMap((row) => {
    const own = row.move.form === 'named' ? row.move.name : undefined;
    const lines = exampleLines(read(row.leaf)).filter((line) => line.startsWith('GREEN: '));
    const none = row.move.form !== 'none' && lines.length === 0 ? [`${row.leaf}: no GREEN example line`] : [];
    const unexpected = row.move.form === 'none' && lines.length > 0 ? [`${row.leaf}: a GREEN example line for a kind with no GREEN line`] : [];

    return [
      ...none,
      ...unexpected,
      ...lines.flatMap((line) => {
        const move = line.slice('GREEN: '.length).split(' -- ', 1).join('');
        const parts = move.split(' + ');
        const fits = own !== undefined ? move === own : row.move.form === 'pair' ? pairFits(parts) : parts.length <= 2 && parts.every(known);
        const graded = gradeRun(graders, { calls: [], lastMessage: line })[0]?.passed === true;

        return [...(graded ? [] : [`${row.leaf}: the green-line grader fails ${line}`]), ...(fits ? [] : [`${row.leaf}: "${move}" is not the row's move`])];
      }),
    ];
  });
}

test("every GREEN example line in a kind leaf passes the doing green-line grader and names the leaf's move", () => {
  const graders = doingGreenLine();

  assert.equal(graders.length, 1);
  assert.deepEqual(exampleProblems(kindRows(), leafText, graders), []);
});

test('a leaf whose row has a GREEN line but no named move still needs a GREEN example', () => {
  const rows = parseKindRows(
    `${indexHead}${['`<move> + <move>`', 'the move taken', 'the move taken (not classified at step 4)', 'none: no GREEN line']
      .map((cell, index) => `| K${String(index)} | c. | ${cell} | [k${String(index)}.md](k${String(index)}.md) |`)
      .join('\n')}\n`,
  );

  assert.deepEqual(
    exampleProblems(rows, () => '# K\n\nNo example here.\n', doingGreenLine()),
    ['k0.md: no GREEN example line', 'k1.md: no GREEN example line', 'k2.md: no GREEN example line'],
  );
});

test('no kind leaf says priority outside its Nearest neighbor section, and kinds.md numbers nothing', () => {
  const early = kindRows()
    .filter((row) => /priority/i.test(leafText(row.leaf).split(/^## Nearest neighbor/m)[0] ?? ''))
    .map(({ leaf }) => leaf);
  const numbered = kindsIndex()
    .split(/\r?\n/)
    .filter((line) => /^\d+\./.test(line));

  assert.deepEqual([early, numbered], [[], []]);
});

// The order between a transformation and a kind lives in tddux-green's step 4 only.
test('kinds.md ranks nothing and leaves the one-or-the-other rule to step 4', () => {
  const index = kindsIndex();

  assert.deepEqual([countMatches(index, /\brank/gi), countMatches(index, /never\s+both/g)], [0, 0]);
});

// The four situations are not candidate changes; the index says so. Two of them take the move the step took, and only
// the outside ruling is left out of step 4's classification.
test('kinds.md names the four situations apart from the change kinds, and the two inherited move cells take the move taken', () => {
  const index = fold(kindsIndex());
  const moves = Object.fromEntries(kindRows().map(({ kind, move }) => [kind, move]));

  assert.deepEqual(
    [
      countMatches(index, /Fix\s+in\s+place,\s+No\s+green\s+to\s+choose,\s+Outside\s+ruling\s+and\s+Two\s+moves\s+are\s+situations,\s+not\s+candidate\s+changes/g),
      moves['Fix in place'],
      moves['Outside ruling'],
    ],
    [1, { form: 'taken', classified: true }, { form: 'taken', classified: false }],
  );
});

// Rules a kind leaf states once, in the section named, whitespace folded.
const leafRules: ReadonlyArray<[string, string, RegExp]> = [
  [
    'kind-error-path.md',
    'The move',
    /An\s+error\s+result\s+counts\s+only\s+where\s+the\s+code\s+already\s+reports\s+failures\s+as\s+values;\s+otherwise\s+the\s+green\s+raises\s+the\s+error/g,
  ],
  ['kind-error-path.md', 'The move', /the\s+test\s+names\s+a\s+different\s+error\s+than\s+the\s+library's,\s+translate\s+it/g],
  ['kind-error-path.md', 'The move', /an\s+error\s+class\s+of\s+its\s+own\s+that\s+changes\s+nothing\s+a\s+caller\s+sees\s+may\s+come\s+from\s+the\s+refactor\s+step/g],
  [
    'kind-error-path.md',
    'Nearest neighbor',
    /whose\s+branch\s+returns\s+a\s+normal\s+computed\s+value\s+is\s+the\s+`unconditional\s+->\s+if`\s+transformation/g,
  ],
  ['kind-reuse.md', 'The move', /calling\s+it\s+comes\s+before\s+any\s+transformation/g],
  ['kind-condition-edit.md', 'The move', /goes\s+to\s+step\s+4's\s+open\s+check\s+and\s+the\s+not-open\s+paragraph\s+of\s+"Doing\s+the\s+step"/g],
  ['kind-outside-ruling.md', 'The move', /Never\s+edit,\s+skip\s+or\s+loosen\s+a\s+test/g],
  [
    'kind-outside-ruling.md',
    'The move',
    /Write\s+one\s+sentence\s+before\s+the\s+GREEN\s+line\s+that\s+names\s+the\s+ruling\s+and\s+the\s+tests\s+it\s+conflicts\s+with,\s+for\s+a\s+person\s+to\s+settle/g,
  ],
  ['kind-outside-ruling.md', 'The move', /the\s+ruling\s+may\s+come\s+back\s+as\s+a\s+new\s+test/g],
  ['kind-no-green-to-choose.md', 'The move', /write\s+no\s+GREEN\s+line:\s+this\s+is\s+the\s+stop/g],
  ['kind-no-green-to-choose.md', 'The move', /its\s+PIN\s+line\s+is\s+the\s+red\s+step's\s+to\s+write/g],
  ['kind-mechanism.md', 'Nearest neighbor', /unless\s+it\s+calls\s+the\s+platform\s+API\s+the\s+test\s+observes,\s+which\s+is\s+this\s+kind/g],
  ['kind-fix-in-place.md', 'When it applies', /The\s+step\s+meets\s+it\s+in\s+the\s+undo\s+paragraph\s+of\s+"Doing\s+the\s+step"/g],
  ['kind-fix-in-place.md', 'The move', /Fix\s+that\s+detail\s+in\s+place\s+once/g],
  ['kind-fix-in-place.md', 'The move', /The\s+fix\s+is\s+the\s+retry\s+of\s+that\s+change,\s+not\s+a\s+new\s+candidate/g],
  ['kind-fix-in-place.md', 'The move', /A\s+second\s+unexpected\s+red,\s+or\s+a\s+cause\s+you\s+would\s+have\s+to\s+investigate/g],
  ['kind-fix-in-place.md', 'The move', /take\s+the\s+next\s+candidate\s+step\s+3\s+names\./g],
  ['kind-fix-in-place.md', 'When it applies', /an\s+off-by-one,\s+a\s+wrong\s+sign,\s+a\s+misspelled\s+name\s+or\s+a\s+missing\s+return/g],
  ['kind-no-green-to-choose.md', 'When it applies', /The\s+step\s+meets\s+it\s+in\s+the\s+run\s+before\s+any\s+change/g],
  ['kind-outside-ruling.md', 'When it applies', /The\s+step\s+meets\s+it\s+at\s+step\s+3,\s+when\s+it\s+lists\s+the\s+candidates/g],
  ['kind-outside-ruling.md', 'The GREEN line', /only\s+where\s+step\s+6\s+or\s+7\(b\)\s+adds\s+it/g],
  ['kind-two-moves.md', 'When it applies', /The\s+step\s+meets\s+it\s+at\s+step\s+3,\s+when\s+the\s+only\s+candidates\s+that\s+pass\s+need\s+more\s+than\s+one\s+edit/g],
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
  ['kind-two-moves.md', 'When it applies', /two\s+or\s+more\s+separate\s+edits\s+in\s+different\s+functions\s+or\s+modules/g],
  ['kind-two-moves.md', 'When it applies', /Edits\s+inside\s+one\s+function\s+are\s+one\s+change\s+and\s+name\s+one\s+transformation/g],
  ['kind-two-moves.md', 'The move', /When\s+the\s+edits\s+are\s+mechanical\s+and\s+the\s+compiler\s+leads,\s+make\s+them\s+one\s+at\s+a\s+time/g],
  ['kind-two-moves.md', 'The move', /The\s+red\s+run\s+after\s+an\s+edit\s+is\s+expected\s+and\s+is\s+not\s+the\s+undo\s+paragraph's\s+red/g],
  ['kind-two-moves.md', 'The move', /when\s+a\s+run\s+fails\s+an\s+earlier\s+test\s+for\s+any\s+reason\s+other\s+than\s+the\s+compile\s+error\s+that\s+names\s+the\s+next\s+edit,\s+undo\s+every\s+edit/g],
  ['kind-two-moves.md', 'The move', /step\s+3's\s+retry/g],
  ['kind-two-moves.md', 'The move', /the\s+hand-back\s+step\s+7\(a\)\s+describes,\s+as\s+for\s+an\s+impasse/g],
  ['kind-two-moves.md', 'The move', /once\s+that\s+smaller\s+test\s+passes,\s+the\s+set-aside\s+test\s+comes\s+back\s+and\s+is\s+made\s+green/g],
  ['kind-whole-first-green.md', 'When it applies', /this\s+is\s+Obvious\s+Implementation\s+applied\s+to\s+a\s+first\s+test/g],
  ['kind-whole-first-green.md', 'The move', /create\s+a\s+module\s+for\s+each\s+layer\s+the\s+test\s+crosses,\s+as\s+long\s+as\s+nothing\s+the\s+new\s+test\s+does\s+not\s+pass\s+is\s+injected\s+or\s+passed\s+in/g],
  ['kind-whole-first-green.md', 'The move', /Taken\s+under\s+that\s+confidence,\s+this\s+green\s+is\s+exempt\s+from\s+step\s+7's\s+impasse\s+check/g],
  ['kind-whole-first-green.md', 'The move', /takes\s+no\s+hand-back\s+and\s+no\s+deviation\s+clause/g],
  ['kind-whole-first-green.md', 'The move', /code\s+that\s+returns\s+a\s+fixed\s+answer\s+for\s+the\s+test's\s+case\s+is\s+Fake\s+It/g],
  ['kind-whole-first-green.md', 'The move', /Shrink\s+a\s+first\s+test\s+only\s+when\s+it\s+is\s+too\s+big\s+to\s+get\s+green\s+quickly/g],
  ['kind-whole-first-green.md', 'The GREEN line', /passes;\s+1\s+tests\s+green/g],
  ['kind-fix-in-place.md', 'The move', /The\s+one\s+retry\s+is\s+a\s+judgment\s+call,\s+not\s+a\s+right\s+earned\s+by\s+naming\s+the\s+cause/g],
  ['kind-fix-in-place.md', 'The move', /feeling\s+sure\s+of\s+the\s+fix\s+right\s+after\s+a\s+miss\s+is\s+itself\s+a\s+warning\s+sign/g],
  ['kind-fix-in-place.md', 'The move', /take\s+smaller\s+steps\s+from\s+the\s+start/g],
  ['kind-fix-in-place.md', 'When it applies', /in\s+any\s+run\s+after\s+the\s+change:\s+the\s+module\s+runs,\s+the\s+importer\s+run\s+or\s+the\s+fast\s+suite/g],
  [
    'kind-fix-in-place.md',
    'When it applies',
    /In\s+the\s+importer\s+run\s+or\s+the\s+fast\s+suite,\s+undo\s+the\s+change\s+and\s+run\s+the\s+same\s+command\s+first,\s+as\s+the\s+undo\s+paragraph\s+says\s+for\s+those\s+runs;\s+only\s+when\s+that\s+run\s+is\s+green,\s+so\s+the\s+change\s+broke\s+the\s+test,\s+redo\s+the\s+change\s+with\s+that\s+one\s+detail\s+fixed/g,
  ],
  ['kind-fix-in-place.md', 'The move', /Fix\s+that\s+detail\s+in\s+place\s+once,\s+then\s+make\s+every\s+run\s+after\s+the\s+change\s+again,\s+from\s+the\s+module\s+runs\s+on/g],
  [
    'kind-fix-in-place.md',
    'The move',
    /When\s+the\s+second\s+red\s+is\s+in\s+the\s+importer\s+run\s+or\s+the\s+fast\s+suite,\s+run\s+the\s+same\s+command\s+again\s+once\s+the\s+change\s+is\s+undone,\s+as\s+the\s+undo\s+paragraph\s+says\s+for\s+those\s+runs,\s+and\s+take\s+the\s+next\s+candidate\s+only\s+when\s+that\s+paragraph\s+sends\s+you\s+to\s+it/g,
  ],
  ['kind-no-green-to-choose.md', 'The move', /First\s+find\s+out\s+why\s+the\s+test\s+passes/g],
  ['kind-no-green-to-choose.md', 'The move', /When\s+the\s+code\s+already\s+has\s+the\s+behavior\s+the\s+test\s+checks,\s+the\s+test\s+is\s+a\s+pin/g],
  ['kind-no-green-to-choose.md', 'The move', /When\s+the\s+test\s+does\s+not\s+check\s+what\s+it\s+is\s+meant\s+to\s+check,\s+it\s+is\s+a\s+false\s+green/g],
  ['kind-no-green-to-choose.md', 'The move', /a\s+defect\s+put\s+in\s+for\s+a\s+moment,\s+to\s+see\s+the\s+test\s+fail,\s+and\s+taken\s+out\s+before\s+the\s+stop\s+is\s+allowed/g],
  ['kind-reuse.md', 'When it applies', /A\s+language\s+operator\s+is\s+never\s+reuse/g],
  ['kind-reuse.md', 'When it applies', /a\s+standard-library\s+or\s+dependency\s+call\s+is\s+reuse\s+only\s+when\s+it\s+owns\s+the\s+whole\s+behavior\s+the\s+test\s+asks\s+for/g],
  ['kind-reuse.md', 'The move', /a\s+new\s+dependency\s+changes\s+the\s+project\s+beyond\s+the\s+green\s+step,\s+as\s+run-rules\.md\s+says\s+of\s+installs/g],
  [
    'kind-condition-edit.md',
    'The move',
    /A\s+separate\s+branch\s+is\s+the\s+choice\s+when\s+fitting\s+the\s+new\s+case\s+into\s+the\s+existing\s+condition\s+would\s+make\s+the\s+code\s+less\s+clear\s+and\s+the\s+shared\s+rule\s+is\s+not\s+yet\s+clear/g,
  ],
  ['kind-condition-edit.md', 'The move', /That\s+branch,\s+like\s+any\s+new\s+branch\s+beside\s+the\s+existing\s+ones,\s+is\s+not\s+this\s+kind/g],
  ['kind-two-moves.md', 'When it applies', /the\s+count\s+of\s+edits\s+does\s+not\s+decide\s+it/g],
  ['kind-two-moves.md', 'The move', /make\s+them\s+one\s+at\s+a\s+time\s+with\s+a\s+run\s+between,\s+however\s+many\s+there\s+are/g],
  ['kind-two-moves.md', 'The move', /Otherwise\s+the\s+test\s+is\s+too\s+big\s+for\s+one\s+step:\s+an\s+edit\s+it\s+needs\s+is\s+not\s+known,\s+a\s+run\s+stops\s+naming\s+the\s+next\s+edit,\s+or\s+the\s+bar\s+stays\s+red\s+long\s+enough\s+to\s+lose\s+the\s+rhythm/g],
  ['kind-two-moves.md', 'When it applies', /Such\s+a\s+test\s+can\s+be\s+too\s+big\s+for\s+one\s+step,\s+as\s+The\s+move\s+says/g],
  ['kind-two-moves.md', 'The move', /that\s+is,\s+the\s+known\s+edits\s+are\s+not\s+all\s+quick\s+to\s+type\s+and\s+no\s+run\s+between\s+them\s+names\s+the\s+next\s+one/g],
  ['kind-two-moves.md', 'The move', /When\s+this\s+shows\s+after\s+some\s+edits\s+are\s+made,\s+undo\s+them\s+as\s+the\s+undo\s+paragraph\s+of\s+"Doing\s+the\s+step"\s+says\s+before\s+the\s+hand-back\s+or\s+the\s+stop/g],
  ['kind-two-moves.md', 'The move', /when\s+every\s+edit\s+is\s+known,\s+make\s+them\s+one\s+at\s+a\s+time\s+with\s+a\s+run\s+between/g],
  ['kind-two-moves.md', 'The GREEN line', /naming\s+the\s+move\s+of\s+each\s+edit,\s+in\s+the\s+order\s+made,\s+so\s+a\s+move\s+two\s+edits\s+share\s+is\s+named\s+for\s+each/g],
  ['kind-two-moves.md', 'The move', /Before\s+the\s+last\s+edit,\s+such\s+a\s+run\s+has\s+also\s+stopped\s+naming\s+the\s+next\s+edit,\s+so\s+the\s+test\s+is\s+too\s+big,\s+as\s+the\s+paragraph\s+below\s+says/g],
  ['kind-two-moves.md', 'The move', /the\s+hand-back\s+names\s+the\s+failing\s+part\s+of\s+the\s+test/g],
  ['kind-two-moves.md', 'The move', /a\s+smaller\s+test\s+that\s+covers\s+that\s+part/g],
  ['kind-two-moves.md', 'The move', /the\s+smaller\s+test\s+that\s+would\s+have\s+split\s+them\s+and\s+why\s+the\s+larger\s+test\s+was\s+too\s+big/g],
  ['kind-two-moves.md', 'The move', /When\s+a\s+structure-only\s+change\s+would\s+make\s+the\s+behavior\s+change\s+a\s+single\s+edit,\s+that\s+preparation\s+comes\s+first/g],
  ['kind-two-moves.md', 'The move', /Backing\s+up\s+to\s+take\s+the\s+tests\s+in\s+a\s+different\s+order\s+is\s+the\s+other\s+way\s+out;\s+it\s+is\s+a\s+person's\s+choice,\s+not\s+a\s+route\s+of\s+the\s+loop/g],
  [
    'kind-two-moves.md',
    'The move',
    /When\s+an\s+edit\s+is\s+still\s+not\s+known,\s+make\s+none:\s+stop,\s+naming\s+the\s+smaller\s+test\s+that\s+would\s+split\s+it\s+and\s+why\s+it\s+is\s+too\s+big/g,
  ],
  [
    'kind-reuse.md',
    'When it applies',
    /For\s+project\s+code\s+as\s+for\s+library\s+and\s+dependency\s+calls,\s+a\s+change\s+that\s+calls\s+existing\s+code\s+for\s+part\s+of\s+the\s+result\s+while\s+new\s+code\s+combines\s+the\s+parts/g,
  ],
  ['kind-bounded-loop.md', 'The move', /Write\s+the\s+loop\s+with\s+its\s+bound\s+in\s+the\s+same\s+green/g],
  ['kind-bounded-loop.md', 'The move', /The\s+No\s+unasked\s+behavior\s+check\s+in\s+green-done\.md\s+allows\s+that\s+bound/g],
  ['kind-mechanism.md', 'Nearest neighbor', /An\s+added\s+call\s+among\s+existing\s+calls\s+is\s+`statement\s+->\s+statements`/g],
  [
    'kind-mechanism.md',
    'Nearest neighbor',
    /Calling\s+the\s+platform\s+API\s+the\s+test\s+observes\s+is\s+this\s+kind,\s+not\s+reuse,\s+since\s+the\s+test\s+pins\s+the\s+mechanism,\s+not\s+a\s+result\s+the\s+API\s+computes/g,
  ],
  ['kind-reuse.md', 'Nearest neighbor', /Calling\s+a\s+platform\s+API\s+whose\s+use\s+the\s+new\s+test\s+observes,\s+such\s+as\s+a\s+timer\s+or\s+an\s+event\s+hook,\s+is\s+a\s+mechanism,\s+not\s+reuse/g],
  [
    'kind-bounded-loop.md',
    'Nearest neighbor',
    /A\s+test\s+that\s+expects\s+the\s+error\s+the\s+loop\s+raises\s+at\s+its\s+bound\s+is\s+still\s+this\s+kind;\s+a\s+single\s+call\s+that\s+fails\s+is\s+an\s+error\s+path/g,
  ],
  [
    'kind-bounded-loop.md',
    'The move',
    /That\s+outcome\s+stays\s+untested\s+until\s+a\s+test\s+of\s+its\s+own:\s+name\s+that\s+test\s+in\s+a\s+sentence\s+before\s+the\s+GREEN\s+line,\s+so\s+tddux-red\s+can\s+put\s+it\s+on\s+the\s+test\s+list/g,
  ],
  ['kind-bounded-loop.md', 'The move', /allows\s+that\s+bound\s+and\s+that\s+outcome/g],
  ['kind-mechanism.md', 'The move', /One\s+the\s+new\s+test\s+passes\s+is\s+part\s+of\s+this\s+move\s+when\s+the\s+No\s+refactoring\s+check\s+in\s+green-done\.md\s+lets\s+the\s+green\s+add\s+it/g],
  ['kind-bounded-loop.md', 'The move', /One\s+the\s+new\s+test\s+passes\s+is\s+part\s+of\s+this\s+move\s+when\s+the\s+No\s+refactoring\s+check\s+in\s+green-done\.md\s+lets\s+the\s+green\s+add\s+it/g],
  ['kind-mechanism.md', 'The move', /is\s+a\s+preparation:\s+step\s+4\s+sends\s+it\s+to\s+the\s+not-open\s+paragraph\s+of\s+"Doing\s+the\s+step",\s+and\s+when\s+the\s+change\s+already\s+made\s+it,\s+done\s+check\s+5\s+stops\s+the\s+step\s+and\s+the\s+not-open\s+paragraph\s+takes\s+the\s+case\s+after\s+the\s+undo/g],
  ['kind-reuse.md', 'The move', /injected\s+as\s+a\s+collaborator\s+that\s+the\s+new\s+test\s+does\s+not\s+pass,\s+that\s+is\s+a\s+preparation/g],
  ['kind-mechanism.md', 'The move', /A\s+platform\s+clock,\s+timer,\s+scheduler\s+or\s+hook\s+the\s+code\s+calls\s+directly\s+is\s+part\s+of\s+this\s+move/g],
  ['kind-mechanism.md', 'The move', /One\s+passed\s+in\s+or\s+injected\s+as\s+a\s+collaborator\s+that\s+the\s+new\s+test\s+does\s+not\s+pass\s+is\s+a\s+preparation/g],
  ['kind-bounded-loop.md', 'The move', /A\s+platform\s+clock,\s+timer,\s+scheduler\s+or\s+hook\s+the\s+code\s+calls\s+directly\s+is\s+part\s+of\s+this\s+move/g],
  [
    'kind-bounded-loop.md',
    'The move',
    /One\s+passed\s+in\s+or\s+injected\s+as\s+a\s+collaborator\s+that\s+the\s+new\s+test\s+does\s+not\s+pass\s+is\s+a\s+preparation:\s+step\s+4\s+sends\s+it\s+to\s+the\s+not-open\s+paragraph\s+of\s+"Doing\s+the\s+step",\s+and\s+when\s+the\s+change\s+already\s+made\s+it,\s+done\s+check\s+5\s+stops\s+the\s+step\s+and\s+the\s+not-open\s+paragraph\s+takes\s+the\s+case\s+after\s+the\s+undo/g,
  ],
  [
    'kind-mechanism.md',
    'The move',
    /try\s+first\s+the\s+one\s+that\s+needs\s+fewer\s+new\s+calls;\s+when\s+it\s+leaves\s+a\s+test\s+red,\s+the\s+undo\s+paragraph\s+of\s+"Doing\s+the\s+step"\s+takes\s+the\s+other\s+as\s+its\s+next\s+candidate/g,
  ],
  ['kind-data.md', 'When it applies', /the\s+request,\s+or\s+a\s+document\s+it\s+names,\s+gives\s+the\s+value\s+in\s+full/g],
  ['kind-data.md', 'The move', /the\s+No\s+memorizing\s+table\s+check\s+in\s+green-done\.md\s+stops\s+it/g],
  ['kind-data.md', 'The move', /Edit\s+the\s+data\s+to\s+the\s+value\s+the\s+request\s+gives,\s+in\s+the\s+data\s+file\s+the\s+test\s+reads,\s+and\s+change\s+no\s+logic/g],
  [
    'kind-data.md',
    'The move',
    /A\s+run\s+that\s+stays\s+red\s+follows\s+the\s+undo\s+paragraph\s+of\s+"Doing\s+the\s+step",\s+as\s+any\s+change\s+does:\s+the\s+failure\s+output\s+only\s+shows\s+which\s+entry\s+differs,\s+and\s+the\s+request,\s+never\s+the\s+output,\s+gives\s+the\s+value/g,
  ],
  [
    'kind-data.md',
    'The move',
    /The\s+value\s+appearing\s+in\s+both\s+the\s+data\s+and\s+the\s+test's\s+expected\s+value\s+is\s+intended,\s+since\s+the\s+request\s+owns\s+it,\s+and\s+the\s+refactor\s+step\s+does\s+not\s+remove\s+it/g,
  ],
  [
    'kind-data.md',
    'The move',
    /When\s+the\s+code\s+does\s+not\s+read\s+that\s+source\s+yet,\s+data\s+alone\s+cannot\s+pass:\s+the\s+read\s+is\s+a\s+move\s+of\s+its\s+own,\s+so\s+the\s+data\s+edit\s+and\s+the\s+read\s+make\s+a\s+two-moves\s+green,\s+or\s+the\s+not-open\s+paragraph\s+of\s+"Doing\s+the\s+step"\s+applies\s+when\s+the\s+read\s+needs\s+a\s+new\s+collaborator\s+the\s+new\s+test\s+does\s+not\s+pass\./g,
  ],
  ['kind-reuse.md', 'When it applies', /is\s+the\s+transformation\s+the\s+new\s+code\s+makes;\s+the\s+call\s+is\s+how\s+that\s+transformation\s+avoids\s+duplicating\s+the\s+code\s+that\s+owns\s+that\s+part/g],
];

muirTestEach(leafRules)('%s states in its %s section the rule %s once', (leaf, heading, pattern) => {
  assert.equal(countMatches(fold(section(leafText(leaf), `## ${heading}`)), pattern), 1);
});

// Wordings a kind leaf no longer carries: a rule another file owns, or a claim the review withdrew.
const leafAbsent: ReadonlyArray<[string, RegExp]> = [
  ['kind-fix-in-place.md', /Fake\s+It's\s+constant/g],
  ['kind-outside-ruling.md', /tests\s+win|stronger\s+evidence/g],
  ['kind-condition-edit.md', /(?<!not-)\bopen\b(?!\s+check)|needs\s+its\s+own\s+test|or\s+prepare\s+the\s+code\s+first|step\s+4\s+classifies\s+it/g],
  ['kind-two-moves.md', /runner\s+leads|step\s+7\(a\)'s\s+hand-back|may\s+instead\s+back\s+up|too\s+big\s+for\s+one\s+green|three\s+or\s+more/g],
  // Too big is judged by unknown edits and lost rhythm, not an edit count (oracle, TDD by Example round 4).
  ['kinds.md', /three\s+or\s+more\s+take/g],
  ['kinds.md', /needs\s+two\s+separate\s+edits\s+to\s+pass/g],
  ['kind-whole-first-green.md', /no\s+hard-coded\s+result\s+passes|no\s+smaller\s+first\s+test|Try\s+Fake\s+It\s+first|counts\s+as\s+having/g],
  ['kinds.md', /no\s+hard-coded\s+result\s+passes|no\s+smaller\s+first\s+test/g],
  ['kind-no-green-to-choose.md', /Never\s+change\s+the\s+code\s+to\s+make\s+the\s+test\s+fail|meant\s+to\s+drive\s+new\s+behavior\s+that\s+passes\s+anyway/g],
  // The leaf adds no route: the stop is its only way out.
  ['kind-no-green-to-choose.md', /hands?\s+back|hand\s+off/gi],
  // The request, not the failing test or a run's output, gives a data value.
  ['kind-data.md', /\bspec\b|failure\s+output\s+name\s+the\s+next\s+edit/g],
  ['kinds.md', /the\s+spec\s+gives\s+the\s+value/g],
  // A call added in order is a transformation, and a parameter the test passes is part of the move (green-done.md check 5).
  [
    'kind-mechanism.md',
    /an\s+order\s+of\s+calls|one\s+call\s+comes\s+before\s+another|try\s+the\s+simpler\s+one\s+first|otherwise\s+take\s+the\s+other|a\s+parameter\s+or\s+a\s+collaborator\s+the\s+code\s+does\s+not\s+take\s+yet/g,
  ],
  ['kinds.md', /an\s+order\s+of\s+calls/g],
];

muirTestEach(leafAbsent)('%s carries no %s', (leaf, pattern) => {
  assert.equal(countMatches(fold(leafText(leaf)), pattern), 0);
});

test('green-done.md check 4 exempts the at-bound outcome only when the step names the test that reaches the bound', () => {
  const done = readFileSync(join(repo, 'plugins/tddux/references/green-done.md'), 'utf8');
  const start = done.indexOf('4. **No unasked behavior.**');
  const end = done.indexOf('5. **', start);
  const check4 = fold(done.slice(start, end));

  assert.ok(start >= 0 && end > start, 'green-done.md has no check 4 followed by check 5');
  assert.equal(
    countMatches(
      check4,
      /Nor\s+is\s+the\s+outcome\s+the\s+code\s+takes\s+when\s+that\s+bound\s+is\s+reached,\s+when\s+the\s+step\s+names,\s+in\s+a\s+sentence\s+before\s+the\s+GREEN\s+line,\s+the\s+test\s+still\s+to\s+be\s+written\s+that\s+will\s+reach\s+the\s+bound/g,
    ),
    1,
  );
});

test('kinds.md gives exactly seven kinds a move name of their own', () => {
  assert.deepEqual(
    namedMoves(kindRows()),
    ['bounded loop', 'condition edit', 'data', 'error path', 'mechanism', 'reuse', 'whole first green'],
  );
});

test('kindSlug gives the leaf file name without kind- and .md', () => {
  assert.deepEqual(parseKindRows(`${indexHead}| Error path | c. | \`error path\` | [kind-error-path.md](kind-error-path.md) |\n`).map(kindSlug), ['error-path']);
});

test('kindSlug takes kind- off the start only and .md off the end only', () => {
  const rows = parseKindRows(
    [
      `${indexHead}| Error path | c. | \`error path\` | [old-kind-error-path.md](old-kind-error-path.md) |`,
      '| Data | c. | `data` | [kind-data.md-notes.md](kind-data.md-notes.md) |',
      '',
    ].join('\n'),
  );

  assert.deepEqual(rows.map(kindSlug), ['old-kind-error-path', 'data.md-notes']);
});

const shippedSlugs = ['bounded-loop', 'condition-edit', 'data', 'error-path', 'fix-in-place', 'mechanism', 'no-green-to-choose', 'outside-ruling', 'reuse', 'two-moves', 'whole-first-green'];

test('kindSlug gives the eleven shipped kinds these distinct slugs', () => {
  const slugs = kindRows().map(kindSlug);

  assert.deepEqual([slugs, new Set(slugs).size], [shippedSlugs, 11]);
});

const errorPath: KindMove = { form: 'named', name: 'error path' };

// Each row: what it shows, the move, the reply text, and whether the move's pattern matches it.
const greenPatternRows: ReadonlyArray<readonly [string, KindMove, string, boolean]> = [
  ['a named move matches its line in the no-shell form', errorPath, 'I made the change.\n\nGREEN: error path -- parseAge rejects abc passes: not run (no shell tool)\n', true],
  ['a named move matches its line in the refused form', errorPath, 'GREEN: error path -- parseAge rejects abc passes: not run (test command refused)\n', true],
  ['a named move matches a line naming its own move', { form: 'named', name: 'reuse' }, 'GREEN: reuse -- slugify lowers case passes: not run (no shell tool)\n', true],
  ['a named move rejects a line whose test does not pass', errorPath, 'GREEN: error path -- parseAge rejects abc fails\n', false],
  ['a named move rejects a GREEN line that is not the last line', errorPath, 'GREEN: error path -- parseAge rejects abc passes; 3 tests green\n\nShall I go on?\n', false],
  ['a named move matches its line in the shell form', errorPath, 'GREEN: error path -- parseAge rejects abc passes; 3 tests green\n', true],
  ['a named move rejects a line naming another move', errorPath, 'GREEN: condition edit -- parseAge rejects abc passes; 3 tests green\n', false],
  ['a named move rejects a numbered move', errorPath, 'GREEN: 2 -- parseAge rejects abc passes; 3 tests green\n', false],
  ['a pair matches two moves joined by " + "', { form: 'pair' }, 'GREEN: data + reuse -- reads the rate from config passes: not run (no shell tool)\n', true],
  ['a pair rejects a numbered move on either side', { form: 'pair' }, 'GREEN: data + 6 (unconditional -> if) -- reads the rate from config passes; 4 tests green\n', false],
  ['a pair rejects a single move', { form: 'pair' }, 'GREEN: data -- reads the rate from config passes; 4 tests green\n', false],
  ['the move taken matches any move without a digit', { form: 'taken', classified: true }, 'GREEN: statement -> statements -- logs the order passes: not run (no shell tool)\n', true],
  [
    'the move taken rejects a deviation clause that names a numbered move',
    { form: 'taken', classified: false },
    'GREEN: if -> while -- sums one million passes; 3 tests green -- deviation: chose 8 over 11 because recursion blows the stack\n',
    false,
  ],
  ['the move taken rejects a numbered move', { form: 'taken', classified: true }, 'GREEN: 6 (unconditional -> if) -- of(1) is 1 passes\n', false],
  ['a named move rejects a line with no " -- "', errorPath, 'GREEN: error path parseAge rejects abc passes; 3 tests green\n', false],
];

muirTestEach(greenPatternRows)('kindGreenPattern: %s', (_shows, move, reply, matches) => {
  const pattern = kindGreenPattern(move);

  assert.equal(pattern !== null && new RegExp(pattern).test(reply), matches);
});

test("kindGreenPattern for the move taken is the doing suite's own green-line pattern", () => {
  assert.deepEqual(
    [kindGreenPattern({ form: 'taken', classified: true }), kindGreenPattern({ form: 'taken', classified: false })],
    doingGreenLine().map((def) => def.pattern).flatMap((pattern) => [pattern, pattern]),
  );
});

test('kindGreenPattern gives no pattern for a kind that writes no GREEN line', () => {
  assert.equal(kindGreenPattern({ form: 'none' }), null);
});

// Every kinds.md row by its slug, for the tables that hold the kind suites to the index.
const slugRows = kindRows().map((row) => [kindSlug(row), row] as const);
const suiteCases = (suite: string): CaseInfo[] => listCases(findSuite(evalsRoots(repo), suite));
const noGreenLinePattern = String.raw`^(?![\s\S]*GREEN: [^\n]+ -- )`;

muirTestEach(slugRows)('%s has a doing case', (slug) => {
  const name = `doing-tddux-green-kinds-${slug}`;

  assert.deepEqual(
    suiteCases('doing-tddux-green-kinds')
      .map((one) => one.name)
      .filter((one) => one === name),
    [name],
  );
});

muirTestEach(slugRows)('%s has at least one routing case, each tagged with its kind and owner', (slug) => {
  const named = new RegExp(`^routing-tddux-green-kinds-${slug}(?:-[0-9]+)?$`);
  const found = suiteCases('routing-tddux-green-kinds').filter((one) => named.test(one.name));
  const tags = ['kind', 'owner-tddux-green', `green-kind-${slug}`];

  assert.ok(found.length > 0, `no routing-tddux-green-kinds-${slug} case`);
  assert.deepEqual(
    found.filter((one) => !tags.every((tag) => one.tags.includes(tag))).map((one) => one.name),
    [],
  );
});

// check-skills holds every example line in tddux-green to every green-line grader, so a pattern that names one kind's
// move goes in a green-kind grader and a green-line grader keeps the doing suite's own pattern.
muirTestEach(slugRows)('%s doing case grades the GREEN line its move needs', (slug, row) => {
  const found = suiteCases('doing-tddux-green-kinds').find((one) => one.name === `doing-tddux-green-kinds-${slug}`);
  const graders = found === undefined ? [] : readGraders(found.dir);
  const pattern = kindGreenPattern(row.move);
  const generic = doingGreenLine().map((def) => def.pattern);
  const name = pattern !== null && generic.includes(pattern) ? 'green-line' : 'green-kind';

  assert.deepEqual(
    [
      graders.filter((def) => def.name === 'green-line' || def.name === 'green-kind').map((def) => `${def.name} ${String(def.pattern)}`),
      graders.some((def) => def.type === 'regex' && def.pattern === noGreenLinePattern),
    ],
    pattern === null ? [[], true] : [[`${name} ${pattern}`], false],
  );
});

const countWords = ['zero', 'one', 'two', 'three', 'four', 'five', 'six', 'seven', 'eight', 'nine', 'ten', 'eleven', 'twelve'];

test('the root README counts the change kinds and the situations kinds.md lists', () => {
  const rows = kindRows();
  const kinds = namedMoves(rows).length;
  const claim = `That index lists ${String(countWords[kinds])} change kinds and ${String(countWords[rows.length - kinds])} situations`;

  assert.equal(fold(readFileSync(join(repo, 'README.md'), 'utf8')).split(claim).length, 2);
});

// Step 4 names the change kinds its classification rule holds for; they are the kinds with a move name of their own.
test("tddux-green's step 4 names as change kinds exactly the kinds with a move name of their own, in index order", () => {
  const list = /This rule holds for the change kinds there \(([^)]*)\)/.exec(fold(skillText('tddux-green')))?.[1] ?? '';

  assert.deepEqual(
    list.split(/, | and /),
    namedMoves(kindRows()),
  );
});

const fieldUseLine = 'This kind rests on field use, not on a published description of the practice.';

test('exactly the kinds that rest on field use carry the field-use line, once each', () => {
  const texts = shippedMarkdown.map((file) => ({ file, text: readFileSync(join(repo, file), 'utf8') }));
  const holders = texts.filter(({ text }) => fold(text).includes('rests on field use'));
  const misplaced = holders.filter(({ text }) => fold(text).split(fieldUseLine).length !== 2 || fold(section(text, '## When it applies')).split(fieldUseLine).length !== 2);

  assert.deepEqual(
    holders.map(({ file }) => file.slice(file.lastIndexOf('/') + 1)),
    ['kind-bounded-loop.md', 'kind-data.md', 'kind-mechanism.md'],
  );
  assert.deepEqual(
    misplaced.map(({ file }) => file),
    [],
  );
});

// A skill with steps 1 to 3, step 3 holding the sub-step (a) only (its "(b)" is no sub-step marker), and the undo
// paragraph only.
const seededSkill = '## Doing the step\n\nUndoing a change means reversing it.\n\n## Decision procedure\n\n1. One.\n2. Two.\n3. Three: (a) inside; see (b) below.\n';

test('a step or "Doing the step" paragraph a leaf names that the skill lacks is a problem', () => {
  const leaf =
    'Take step 2 and steps 1 to 3, then step 3(a), as the undo paragraph of "Doing the step" says. Then step 4, step 3(b), steps 2 to 9, steps 1, 2 and 6 and the retry paragraph.';

  assert.deepEqual(stepReferenceProblems(leaf, seededSkill), [
    'no step 4',
    'no step 3(b)',
    ...[4, 5, 6, 7, 8, 9].map((number) => `no step ${String(number)}`),
    'no step 6',
    'no "retry paragraph" in "Doing the step"',
  ]);
});

test('a step part counts only as a sub-step marker at a clause start', () => {
  const skill = '## Doing the step\n\n## Decision procedure\n\n1. (a) first; (b) second. (c) third: (d) fourth, not (e) here or (f).\n';

  assert.deepEqual(stepReferenceProblems('step 1(a), step 1(b), step 1(c), step 1(d), step 1(e), step 1(f)', skill), ['no step 1(e)', 'no step 1(f)']);
});

test('a step number of two digits is read whole, in a range and at its end', () => {
  assert.deepEqual(stepReferenceProblems('steps 10 to 12', seededSkill), ['no step 10', 'no step 11', 'no step 12']);
});

test('a step list reads "To" and a part letter in any case, as the list itself does', () => {
  assert.deepEqual(stepReferenceProblems('steps 2 To 5, step 3(A) and step 3(B)', seededSkill), ['no step 4', 'no step 5', 'no step 3(b)']);
});

test('a paragraph the map names but the skill lost is a problem too', () => {
  assert.deepEqual(stepReferenceProblems('See the not-open paragraph of "Doing the step".', seededSkill), ['no "not-open paragraph" in "Doing the step"']);
});

test('each named "Doing the step" paragraph is looked up by its own opening words', () => {
  const bareSkill = '## Doing the step\n\nNothing here.\n\n## Decision procedure\n\n1. One.\n';

  assert.deepEqual(stepReferenceProblems('the undo paragraph, the stop list and the contradicted-expectation exception', bareSkill), [
    'no "undo paragraph" in "Doing the step"',
    'no "stop list" in "Doing the step"',
    'no "contradicted-expectation exception" in "Doing the step"',
  ]);
});

test('a range between neighbouring steps adds no step between them', () => {
  assert.deepEqual(stepReferenceProblems('steps 3 to 4', seededSkill), ['no step 4']);
});

test('a part letter after a later number of a step list is read too', () => {
  assert.deepEqual(stepReferenceProblems('steps 1 and 3(b)', seededSkill), ['no step 3(b)']);
});

test("every step and \"Doing the step\" paragraph kinds.md or a kind leaf names exists in tddux-green's SKILL.md", () => {
  const skill = skillText('tddux-green');
  const problems = [
    ...stepReferenceProblems(kindsIndex(), skill).map((problem) => `kinds.md: ${problem}`),
    ...kindRows().flatMap(({ leaf }) => stepReferenceProblems(leafText(leaf), skill).map((problem) => `${leaf}: ${problem}`)),
  ];

  assert.deepEqual(problems, []);
});

// The coach copies one fact tddux-green owns: which step of its decision procedure decides between a transformation
// and a change kind that both pass.
test("the step tddux-coach names for a transformation against a change kind is the one tddux-green decides it in", () => {
  const green = skillText('tddux-green');
  const coach = section(skillText('tddux-coach'), '## Transformations are a heuristic');
  const named = /When a transformation and a change kind both pass, step (\d+) of the green step's decision procedure/.exec(fold(coach))?.[1];
  const deciding = [...steps(green)].filter(([, text]) => fold(text).includes('when a transformation and a kind both pass the new test')).map(([number]) => number);

  assert.deepEqual([stepReferenceProblems(coach, green), [named]], [[], deciding]);
});

test('every level-two heading in a kind leaf has a blank line before it', () => {
  const problems = kindRows().flatMap((row) => {
    const lines = leafText(row.leaf).split(/\r?\n/);

    return lines.flatMap((line, index) => (line.startsWith('## ') && lines[index - 1] !== '' ? [`${row.leaf}: ${line}`] : []));
  });

  assert.deepEqual(problems, []);
});

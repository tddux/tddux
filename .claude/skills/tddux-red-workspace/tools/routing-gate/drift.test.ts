import assert from 'node:assert/strict';
import { test } from 'node:test';

import { formatLine } from '../lib/report.ts';
import { covers } from '../lib/routing/case-routing.ts';
import type { RoutingSurface } from '../lib/routing/surfaces.ts';
import { beckReferenceFile, buildContext, type GateContext, surfaceBranches } from './context.ts';
import { editSurface, realGateContext, withoutWords } from './context-edits.ts';
import { type AskClass, askClasses, classMap, classOwner, omits } from './ask-classes.ts';
import { askClassDrift } from './drift.ts';

function failures(rendered: readonly string[]): string[] {
  return rendered.filter((line) => line.startsWith('  [FAIL]'));
}

const lines = (context: GateContext): string[] => askClassDrift(context).map(formatLine);

const rowOf = (context: GateContext, surfaceId: string): string | undefined =>
  lines(context).find((line) => line.includes(`ask-class drift -- ${surfaceId} matches`));

function withoutClass(context: GateContext, surfaceId: string, classId: string): GateContext {
  const askClass = askClasses.find((c) => c.id === classId);

  assert.ok(askClass !== undefined);

  return withoutWords(context, surfaceId, askClass.matchTokens);
}

const green = 'plugins/tddux/skills/tddux-green/SKILL.md';
const red = 'plugins/tddux/skills/tddux-red/SKILL.md';
const refactor = 'plugins/tddux/skills/tddux-refactor/SKILL.md';
const laws = 'plugins/tddux/skills/tddux-red/references/three-laws-and-test-selection.md';
const registry = '[cls-05] ask-class registry -- red-step1 carries every registered class';
const narrativeOmits = 'pins, clean-up, tidy-test-file, dedupe, just-finished, test-itself';

test('the real tree prints one passing ask-class drift row per guarded copy', () => {
  assert.deepEqual(lines(realGateContext()), [
    "[cls-05] ask-class drift -- each copy carries the seam's ask classes, minus its declared omissions",
    '  [PASS] [cls-05] ask-class drift -- refactor-step1 matches red-step1 -- 19 ask classes, omits []',
    `  [PASS] [cls-05] ask-class drift -- refactor-narrative matches red-step1 -- 13 ask classes, omits [${narrativeOmits}]`,
    `  [PASS] [cls-05] ask-class drift -- red-narrative matches red-step1 -- 13 ask classes, omits [${narrativeOmits}]`,
    '  [PASS] [cls-05] ask-class drift -- green-step1 matches red-step1 -- 19 ask classes, omits []',
    '  [PASS] [cls-05] ask-class drift -- green-narrative matches red-step1 -- 12 ask classes, omits [pins, clean-up, tidy-test-file, dedupe, just-finished, no-tests, test-itself]',
    '  [PASS] [cls-05] ask-class drift -- laws-classify matches red-step1 -- 17 ask classes, omits [test-file-code, no-tests]',
    '  [PASS] [cls-05] ask-class drift -- beck-seam matches red-step1 -- 19 ask classes, omits []',
    `  [PASS] ${registry} -- 19 classes`,
    '',
  ]);
});

test('removing an ask from the seam and every copy at once fails the registry row, though no copy drifts', () => {
  const context = ['red-step1', 'green-step1', 'refactor-step1', 'laws-classify', 'beck-seam'].reduce(
    (edited, surfaceId) => withoutWords(edited, surfaceId, [', de-duplicate this module']),
    realGateContext(),
  );

  assert.deepEqual(failures(lines(context)), [`  [FAIL] ${registry} -- red-step1 lacks [dedupe]`]);
});

// The drift rows compare the lists with one of themselves, so an ask sent to the wrong skill in all of them drifts nowhere.
const classOwners = {
  'next-test': 'tddux-red',
  assert: 'tddux-red',
  name: 'tddux-red',
  'good-test': 'tddux-red',
  pins: 'tddux-red',
  'make-pass': 'tddux-green',
  'add-behavior': 'tddux-red>tddux-green',
  'change-behavior': 'tddux-red>tddux-green',
  'improve-structure': 'tddux-refactor',
  'clean-up': 'tddux-refactor',
  'tidy-test-file': 'tddux-refactor',
  dedupe: 'tddux-refactor',
  'just-finished': 'tddux-refactor',
  'test-file-code': 'tddux-refactor',
  'no-tests': 'tddux-refactor',
  'test-itself': 'tddux-red',
  stance: 'tddux-red',
  shape: 'tddux-red',
  'right-reason': 'tddux-red',
};

test('every ask class goes to its owner in each step 1 list', () => {
  const context = realGateContext();
  const ownersIn = (surfaceId: string) => {
    const read = surfaceBranches(context, surfaceId);

    assert.ok(read.ok);

    const routes = classMap(read.branches);

    return askClasses.map(({ id }) => {
      const route = routes.get(id);

      return [id, route !== undefined && 'owner' in route ? route.owner : route];
    });
  };
  const lists = ['red-step1', 'green-step1', 'refactor-step1'];

  assert.deepEqual(
    lists.map((id) => [id, Object.fromEntries(ownersIn(id))]),
    lists.map((id) => [id, classOwners]),
  );
});

test('removing arrange-act-assert, or the structure ask while its gloss stays, from the tpp step-1 table fails only that row with MISSING shape', () => {
  const missingShape = [`  [FAIL] [cls-05] ask-class drift -- green-step1 matches red-step1 -- ${green}: MISSING shape (red-step1 #1a -> tddux-red)`];

  assert.deepEqual(
    [
      failures(lines(editSurface(realGateContext(), 'green-step1', /arrange-act-assert\s+or\s+(?=given-when-then\),\s+whether\s+this)/, ''))),
      failures(lines(editSurface(realGateContext(), 'green-step1', /how\s+to\s+structure\s+the\s+test\s+being\s+written/, 'which assertion library to import'))),
    ],
    [missingShape, missingShape],
  );
});

test('removing the three asks from the seam fails every copy with EXTRA on all three', () => {
  const context = editSurface(
    realGateContext(),
    'red-step1',
    /\s+how\s+to\s+structure\s+the\s+test\s+being\s+written\s+\(arrange-act-assert\s+or\s+given-when-then\),\s+whether\s+this\s+test\s+fails\s+or\s+will\s+fail\s+for\s+the\s+right\s+reason,\s+how\s+to\s+fit\s+a\s+new\s+test\s+to\s+the\s+way\s+the\s+codebase\s+already\s+writes\s+its\s+tests,(?=\s+whether\s+this\s+is\s+a\s+good\s+test)/,
    '',
  );
  const extras = (branchId: string): string =>
    `EXTRA stance (#${branchId} -> tddux-red); EXTRA shape (#${branchId} -> tddux-red); EXTRA right-reason (#${branchId} -> tddux-red)`;

  assert.deepEqual(failures(lines(context)), [
    `  [FAIL] [cls-05] ask-class drift -- refactor-step1 matches red-step1 -- ${refactor}: ${extras('1a')}`,
    `  [FAIL] [cls-05] ask-class drift -- refactor-narrative matches red-step1 -- ${refactor}: ${extras('s4')}`,
    `  [FAIL] [cls-05] ask-class drift -- red-narrative matches red-step1 -- ${red}: ${extras('s5')}`,
    `  [FAIL] [cls-05] ask-class drift -- green-step1 matches red-step1 -- ${green}: ${extras('1a')}`,
    `  [FAIL] [cls-05] ask-class drift -- green-narrative matches red-step1 -- ${green}: ${extras('s7')}`,
    `  [FAIL] [cls-05] ask-class drift -- laws-classify matches red-step1 -- ${laws}: ${extras('s20')}`,
    `  [FAIL] [cls-05] ask-class drift -- beck-seam matches red-step1 -- ${beckReferenceFile}: ${extras('s3')}`,
    `  [FAIL] ${registry} -- red-step1 lacks [stance, shape, right-reason]`,
  ]);
});

test('removing de-duplicate this module from the tpp step-1 table fails only the green-step1 row', () => {
  const context = editSurface(realGateContext(), 'green-step1', /,\s+de-duplicate\s+this\s+module(?=\s+--\s+or\s+saying)/, '');

  assert.deepEqual(failures(lines(context)), [
    `  [FAIL] [cls-05] ask-class drift -- green-step1 matches red-step1 -- ${green}: MISSING dedupe (red-step1 #1d -> tddux-refactor)`,
  ]);
});

const removals: readonly { readonly surface: string; readonly askClass: string; readonly row: string }[] = [
  {
    surface: 'beck-seam',
    askClass: 'tidy-test-file',
    row: `  [FAIL] [cls-05] ask-class drift -- beck-seam matches red-step1 -- ${beckReferenceFile}: MISSING tidy-test-file (red-step1 #1d -> tddux-refactor)`,
  },
  {
    surface: 'green-step1',
    askClass: 'clean-up',
    row: `  [FAIL] [cls-05] ask-class drift -- green-step1 matches red-step1 -- ${green}: MISSING clean-up (red-step1 #1d -> tddux-refactor)`,
  },
  {
    surface: 'refactor-step1',
    askClass: 'test-itself',
    row: `  [FAIL] [cls-05] ask-class drift -- refactor-step1 matches red-step1 -- ${refactor}: MISSING test-itself (red-step1 #1d -> tddux-red)`,
  },
  {
    surface: 'red-narrative',
    askClass: 'assert',
    row: `  [FAIL] [cls-05] ask-class drift -- red-narrative matches red-step1 -- ${red}: MISSING assert (red-step1 #1a -> tddux-red)`,
  },
  {
    surface: 'green-narrative',
    askClass: 'make-pass',
    row: `  [FAIL] [cls-05] ask-class drift -- green-narrative matches red-step1 -- ${green}: MISSING make-pass (red-step1 #1b -> tddux-green)`,
  },
  {
    surface: 'refactor-narrative',
    askClass: 'change-behavior',
    row: `  [FAIL] [cls-05] ask-class drift -- refactor-narrative matches red-step1 -- ${refactor}: MISSING change-behavior (red-step1 #1c -> tddux-red>tddux-green)`,
  },
  {
    surface: 'laws-classify',
    askClass: 'clean-up',
    row: `  [FAIL] [cls-05] ask-class drift -- laws-classify matches red-step1 -- ${laws}: MISSING clean-up (red-step1 #1d -> tddux-refactor)`,
  },
  {
    surface: 'laws-classify',
    askClass: 'right-reason',
    row: `  [FAIL] [cls-05] ask-class drift -- laws-classify matches red-step1 -- ${laws}: MISSING right-reason (red-step1 #1a -> tddux-red)`,
  },
  {
    surface: 'laws-classify',
    askClass: 'shape',
    row: `  [FAIL] [cls-05] ask-class drift -- laws-classify matches red-step1 -- ${laws}: MISSING shape (red-step1 #1a -> tddux-red)`,
  },
  {
    surface: 'red-narrative',
    askClass: 'stance',
    row: `  [FAIL] [cls-05] ask-class drift -- red-narrative matches red-step1 -- ${red}: MISSING stance (red-step1 #1a -> tddux-red)`,
  },
  {
    surface: 'green-narrative',
    askClass: 'shape',
    row: `  [FAIL] [cls-05] ask-class drift -- green-narrative matches red-step1 -- ${green}: MISSING shape (red-step1 #1a -> tddux-red)`,
  },
  {
    surface: 'refactor-narrative',
    askClass: 'right-reason',
    row: `  [FAIL] [cls-05] ask-class drift -- refactor-narrative matches red-step1 -- ${refactor}: MISSING right-reason (red-step1 #1a -> tddux-red)`,
  },
];

test('removing one carried ask class from each guarded copy fails only that copy with MISSING', () => {
  const context = realGateContext();

  assert.deepEqual(
    removals.map(({ surface, askClass }) => failures(lines(withoutClass(context, surface, askClass)))),
    removals.map(({ row }) => [row]),
  );
});

test('adding tidy this test file to the tpp narrative fails only the green-narrative row with EXTRA', () => {
  const context = editSurface(
    realGateContext(),
    'green-narrative',
    /without\s+changing\s+behavior\s+--\s+including/,
    'without changing behavior, tidy this test file -- including',
  );

  assert.deepEqual(failures(lines(context)), [
    `  [FAIL] [cls-05] ask-class drift -- green-narrative matches red-step1 -- ${green}: EXTRA tidy-test-file (#s9 -> tddux-refactor)`,
  ]);
});

const seamSurface: RoutingSurface = {
  id: 'red-step1',
  file: 'seam.md',
  heading: 'Seam',
  kind: 'router',
  owner: 'plugin',
  parseMode: 'sentences',
  variantScope: 'all',
};

const tableSurface: RoutingSurface = {
  id: 'green-step1',
  file: 'copy.md',
  heading: 'Decision procedure',
  kind: 'router',
  owner: 'tddux-green',
  parseMode: 'lettered',
  variantScope: 'all',
};

const seam = [
  '## Seam',
  '',
  'An ask about which test comes next is the red step, and the red step is tddux-red. An ask to make a failing',
  'test pass is the green step, and the green step is tddux-green.',
  '',
].join('\n');

const procedure = (...branches: string[]): string =>
  ['## Decision procedure', '', '1. Classify the ask.', ...branches.map((b, i) => `   ${'abcde'.charAt(i)}. ${b}`), ''].join('\n');

const fixture = (copy: string): GateContext =>
  buildContext({
    corpusShown: '',
    corpusProblems: [],    skillFolders: [],
    cases: [],
    surfaces: [tableSurface, seamSurface],
    markdown: new Map([
      ['seam.md', seam],
      ['copy.md', copy],
    ]),
  });

test('a fixture copy that matches the seam passes, naming its class count', () => {
  assert.equal(
    rowOf(fixture(procedure('Asking what test comes next: that is tddux-red.', 'Asking to make a failing test pass: that is tddux-green.')), 'green-step1'),
    '  [PASS] [cls-05] ask-class drift -- green-step1 matches red-step1 -- 2 ask classes, omits []',
  );
});

test('a fixture copy lacking a seam class fails with MISSING, and one with a class the seam lacks fails with EXTRA', () => {
  assert.deepEqual(
    [
      rowOf(fixture(procedure('Asking what test comes next: that is tddux-red.')), 'green-step1'),
      rowOf(
        fixture(
          procedure(
            'Asking what test comes next: that is tddux-red.',
            'Asking to make a failing test pass: that is tddux-green.',
            'Asking to clean up this function: that is tddux-refactor.',
          ),
        ),
        'green-step1',
      ),
    ],
    [
      '  [FAIL] [cls-05] ask-class drift -- green-step1 matches red-step1 -- copy.md: MISSING make-pass (red-step1 #s2 -> tddux-green)',
      '  [FAIL] [cls-05] ask-class drift -- green-step1 matches red-step1 -- copy.md: EXTRA clean-up (#1c -> tddux-refactor)',
    ],
  );
});

test('a fixture copy that routes a seam class to another skill fails with OWNER, naming both branches and owners', () => {
  assert.equal(
    rowOf(fixture(procedure('Asking what test comes next: that is tddux-red.', 'Asking to make a failing test pass: that is tddux-red.')), 'green-step1'),
    '  [FAIL] [cls-05] ask-class drift -- green-step1 matches red-step1 -- copy.md: OWNER make-pass (#1b -> tddux-red, red-step1 #s2 -> tddux-green)',
  );
});

const testItself: AskClass = { id: 'test-itself', matchTokens: ['how it reads as a test'], cases: [] };

const lettered = (id: string, conditionText: string, destinations: readonly string[]) => ({ branchId: id, conditionText, destinations });

test('a tidy ask to restructure an existing test satisfies neither the c12 case nor the shape class', () => {
  const c12 = realGateContext().cases.find((kase) => kase.id === 'c12');
  const shape = askClasses.find((askClass) => askClass.id === 'shape');
  const tidy = 'Asking to restructure this test, or to restructure the test file: that is tddux-refactor.';

  assert.ok(c12 !== undefined && shape !== undefined);
  assert.deepEqual(
    [covers({ conditionText: tidy }, c12), classOwner([lettered('1d', tidy, ['tddux-refactor'])], shape)],
    [false, null],
  );
});

test('the test-itself class holds a judgement of how a test reads, never a tidy of it', () => {
  const realTestItself = askClasses.find((askClass) => askClass.id === 'test-itself');

  assert.ok(realTestItself !== undefined);
  assert.deepEqual(
    [
      'An ask about the test itself -- whether it reads well as a test -- is (a).',
      'Asking to make this test easier to read, to improve how it reads as a test: that is tddux-refactor.',
    ].map((conditionText) => covers({ conditionText }, realTestItself)),
    [true, false],
  );
});

test('a sentence that names no skill but says is (x) takes lettered branch 1x as its owner', () => {
  const branches = [
    lettered('1a', 'Asking what test comes next: that is tddux-red.', ['tddux-red']),
    lettered('1d', 'Tidy code: that is tddux-refactor. An ask about how it reads as a test is (a).', ['tddux-refactor']),
    lettered('1e', 'Tidy code: that is tddux-refactor. Asking how it reads as a test is (e).', ['tddux-green']),
  ];

  assert.deepEqual(
    [classOwner(branches, testItself), classOwner(branches.slice(2), testItself)],
    [
      { branchId: '1d', owner: 'tddux-red' },
      { branchId: '1e', owner: 'tddux-green' },
    ],
  );
});

test('a skill-less sentence without a branch reference takes its own branch as its owner', () => {
  const owner = classOwner(
    [lettered('1a', 'Asking what test comes next.', ['tddux-red']), lettered('1d', 'Tidy code: that is tddux-refactor. Also how it reads as a test.', ['tddux-refactor', 'tddux-green'])],
    testItself,
  );

  assert.deepEqual(owner, { branchId: '1d', owner: 'tddux-refactor>tddux-green' });
});

test('a skill-less sentence that names a lettered branch other than as "is (x)" is unread, whatever its wording or case', () => {
  const owners = ['is what this (a) covers', 'goes to (a)', 'belongs to (a) through (d)', 'Is (A) too'].map((ref) =>
    classOwner([lettered('1a', 'Asking what test comes next.', ['tddux-red']), lettered('1d', `Tidy code: tddux-refactor. How it reads as a test ${ref}.`, ['tddux-refactor'])], testItself),
  );

  assert.deepEqual(owners, [
    { branchId: '1d', unread: 'a' },
    { branchId: '1d', unread: 'a' },
    { branchId: '1d', unread: 'a' },
    { branchId: '1d', dangling: 'A' },
  ]);
});

test('an "is (x)" back-reference reads in any case', () => {
  assert.deepEqual(
    classOwner([lettered('1a', 'Asking what test comes next.', ['tddux-red']), lettered('1d', 'Tidy code: tddux-refactor. How it reads as a test Is (a).', ['tddux-refactor'])], testItself),
    { branchId: '1d', owner: 'tddux-red' },
  );
});

test('removing an "is (x)" reference never joins the text around it into a lettered reference', () => {
  assert.deepEqual(
    classOwner([lettered('1a', 'Asking what test comes next.', ['tddux-red']), lettered('1d', 'Tidy code: tddux-refactor. How it reads as a test (is (a)b).', ['tddux-refactor'])], testItself),
    { branchId: '1d', owner: 'tddux-red' },
  );
});

test('an unread back-reference in the copy fails its drift row and names the reference', () => {
  const unreadCopy = procedure('Asking what test comes next goes to (b).', 'Asking to make a failing test pass: that is tddux-green.');

  assert.equal(
    rowOf(fixture(unreadCopy), 'green-step1'),
    '  [FAIL] [cls-05] ask-class drift -- green-step1 matches red-step1 -- copy.md: UNREAD next-test (#1a names (b) in a form other than "is (b)")',
  );
});

test('a back-reference takes every skill of the branch it names, in order', () => {
  assert.deepEqual(
    classOwner([lettered('1c', 'Asking to add a behavior.', ['tddux-red', 'tddux-green']), lettered('1d', 'Tidy code: tddux-refactor. How it reads as a test is (c).', ['tddux-refactor'])], testItself),
    { branchId: '1d', owner: 'tddux-red>tddux-green' },
  );
});

test('a back-reference to a lettered branch the surface lacks is dangling, whatever its letter', () => {
  const owners = ['(c)', '(f)'].map((ref) =>
    classOwner([lettered('1a', 'Asking what test comes next.', ['tddux-red']), lettered('1d', `Tidy code: tddux-refactor. How it reads as a test is ${ref}.`, ['tddux-refactor'])], testItself),
  );

  assert.deepEqual(owners, [
    { branchId: '1d', dangling: 'c' },
    { branchId: '1d', dangling: 'f' },
  ]);
});

test('a dangling back-reference fails the copy row, and in the source fails every copy row', () => {
  const danglingCopy = procedure('Asking what test comes next is (f).', 'Asking to make a failing test pass: that is tddux-green.');
  const letteredSeam = { ...seamSurface, parseMode: 'lettered' as const };
  const context = buildContext({
    corpusShown: '',
    corpusProblems: [],    skillFolders: [],
    cases: [],
    surfaces: [tableSurface, letteredSeam],
    markdown: new Map([
      ['seam.md', procedure('Asking what test comes next is (f).', 'Asking to make a failing test pass: that is tddux-green.').replace('## Decision procedure', '## Seam')],
      ['copy.md', procedure('Asking what test comes next: that is tddux-red.', 'Asking to make a failing test pass: that is tddux-green.')],
    ]),
  });

  assert.deepEqual(
    [rowOf(fixture(danglingCopy), 'green-step1'), rowOf(context, 'green-step1')],
    [
      '  [FAIL] [cls-05] ask-class drift -- green-step1 matches red-step1 -- copy.md: DANGLING next-test (#1a says is (f), and no branch 1f exists)',
      '  [FAIL] [cls-05] ask-class drift -- green-step1 matches red-step1 -- copy.md: DANGLING next-test (red-step1 #1a says is (f), and no branch 1f exists)',
    ],
  );
});

test('the sentence holding the class decides, and the first covering branch wins', () => {
  assert.deepEqual(
    [
      classOwner([lettered('1d', 'Tidy code: that is tddux-refactor. Asking how it reads as a test is tddux-red.', ['tddux-refactor', 'tddux-red'])], testItself),
      classOwner(
        [lettered('1b', 'How it reads as a test: that is tddux-green.', ['tddux-green']), lettered('1c', 'How it reads as a test: that is tddux-red.', ['tddux-red'])],
        testItself,
      ),
      classOwner([lettered('1d', 'Tidy code: that is tddux-refactor.', ['tddux-refactor'])], testItself),
    ],
    [{ branchId: '1d', owner: 'tddux-red' }, { branchId: '1b', owner: 'tddux-green' }, null],
  );
});

test('joining the "is (a)" sentence of the seam to the one before it fails each copy on the classes it then sends to (a)', () => {
  const context = editSurface(realGateContext(), 'red-step1', /(first\))\. An(\s+ask)/, '$1; an$2');
  const joined = 'red-step1 #1d -> tddux-red';

  assert.deepEqual(failures(lines(context)), [
    `  [FAIL] [cls-05] ask-class drift -- refactor-step1 matches red-step1 -- ${refactor}: OWNER test-file-code (#1d -> tddux-refactor, ${joined}); OWNER no-tests (#1d -> tddux-refactor, ${joined})`,
    `  [FAIL] [cls-05] ask-class drift -- refactor-narrative matches red-step1 -- ${refactor}: OWNER test-file-code (#s7 -> tddux-refactor, ${joined}); OWNER no-tests (#s7 -> tddux-refactor, ${joined})`,
    `  [FAIL] [cls-05] ask-class drift -- red-narrative matches red-step1 -- ${red}: OWNER test-file-code (#s8 -> tddux-refactor, ${joined}); OWNER no-tests (#s8 -> tddux-refactor, ${joined})`,
    `  [FAIL] [cls-05] ask-class drift -- green-step1 matches red-step1 -- ${green}: OWNER test-file-code (#1d -> tddux-refactor, ${joined}); OWNER no-tests (#1d -> tddux-refactor, ${joined})`,
    `  [FAIL] [cls-05] ask-class drift -- green-narrative matches red-step1 -- ${green}: OWNER test-file-code (#s9 -> tddux-refactor, ${joined})`,
    `  [FAIL] [cls-05] ask-class drift -- beck-seam matches red-step1 -- ${beckReferenceFile}: OWNER test-file-code (#s7 -> tddux-refactor, ${joined}); OWNER no-tests (#s7 -> tddux-refactor, ${joined})`,
  ]);
});

const otherCopies = [...omits.keys()].filter((id) => id !== 'green-step1');

const undeclared = otherCopies.map(
  (id) => `  [FAIL] [cls-05] ask-class drift -- ${id} matches red-step1 -- the omission list for ${id} names no router copy this gate declares`,
);

test('an omission list for a surface the gate does not declare is a FAIL row of its own', () => {
  assert.deepEqual(lines(fixture(procedure('Asking what test comes next: that is tddux-red.', 'Asking to make a failing test pass: that is tddux-green.'))), [
    "[cls-05] ask-class drift -- each copy carries the seam's ask classes, minus its declared omissions",
    '  [PASS] [cls-05] ask-class drift -- green-step1 matches red-step1 -- 2 ask classes, omits []',
    ...undeclared,
    `  [FAIL] ${registry} -- red-step1 lacks [${askClasses
      .map(({ id }) => id)
      .filter((id) => id !== 'next-test' && id !== 'make-pass')
      .join(', ')}]`,
    '',
  ]);
});

test('a router surface without an omission list fails', () => {
  const stray: RoutingSurface = { ...tableSurface, id: 'stray-step1' };
  const context = buildContext({
    corpusShown: '',
    corpusProblems: [],    skillFolders: [],
    cases: [],
    surfaces: [stray, seamSurface],
    markdown: new Map([
      ['seam.md', seam],
      ['copy.md', procedure('Asking what test comes next: that is tddux-red.')],
    ]),
  });

  assert.equal(
    rowOf(context, 'stray-step1'),
    '  [FAIL] [cls-05] ask-class drift -- stray-step1 matches red-step1 -- copy.md: no omission list is declared for stray-step1',
  );
});

test('an absent or unparsed source fails every copy row, and an unparsed copy fails its own row', () => {
  const copy = procedure('Asking what test comes next: that is tddux-red.');
  const contextOf = (surfaces: readonly RoutingSurface[], seamText: string, copyText: string): GateContext =>
    buildContext({
      corpusShown: '',
      corpusProblems: [],      skillFolders: [],
      cases: [],
      surfaces,
      markdown: new Map([
        ['seam.md', seamText],
        ['copy.md', copyText],
      ]),
    });

  const registryRowOf = (context: GateContext): string | undefined => lines(context).find((line) => line.includes(registry));

  assert.deepEqual(
    [
      rowOf(contextOf([tableSurface], seam, copy), 'green-step1'),
      rowOf(contextOf([tableSurface, seamSurface], '', copy), 'green-step1'),
      rowOf(contextOf([tableSurface, seamSurface], seam, '# no table\n'), 'green-step1'),
      registryRowOf(contextOf([tableSurface], seam, copy)),
      registryRowOf(contextOf([tableSurface, seamSurface], '', copy)),
    ],
    [
      '  [FAIL] [cls-05] ask-class drift -- green-step1 matches red-step1 -- copy.md: the source cannot be read: the surface red-step1 is not declared',
      '  [FAIL] [cls-05] ask-class drift -- green-step1 matches red-step1 -- copy.md: the source cannot be read: seam.md: surface text is empty -- unreadable file or empty document, so heading "Seam" is unreachable',
      '  [FAIL] [cls-05] ask-class drift -- green-step1 matches red-step1 -- copy.md: heading absent -- no "## Decision procedure" line in this file',
      `  [FAIL] ${registry} -- the source cannot be read: the surface red-step1 is not declared`,
      `  [FAIL] ${registry} -- the source cannot be read: seam.md: surface text is empty -- unreadable file or empty document, so heading "Seam" is unreachable`,
    ],
  );
});

test('an omission that names no registered class fails the registry row, and every registry problem joins it', () => {
  const madeUp = new Map([...omits, ['green-step1', ['made-up', 'other']]]);
  const withoutDedupe = ['red-step1', 'green-step1', 'refactor-step1', 'laws-classify', 'beck-seam'].reduce(
    (edited, surfaceId) => withoutWords(edited, surfaceId, [', de-duplicate this module']),
    realGateContext(),
  );

  assert.deepEqual(
    [failures(askClassDrift(realGateContext(), madeUp).map(formatLine)), failures(askClassDrift(withoutDedupe, madeUp).map(formatLine))],
    [
      [`  [FAIL] ${registry} -- green-step1 omits "made-up", which is not a registered class; green-step1 omits "other", which is not a registered class`],
      [
        `  [FAIL] ${registry} -- red-step1 lacks [dedupe]; green-step1 omits "made-up", which is not a registered class; green-step1 omits "other", which is not a registered class`,
      ],
    ],
  );
});

test('every finding of one copy is joined into its row', () => {
  assert.equal(
    rowOf(fixture(procedure('Asking what test comes next: that is tddux-red.', 'Asking to clean up this function: that is tddux-refactor.')), 'green-step1'),
    '  [FAIL] [cls-05] ask-class drift -- green-step1 matches red-step1 -- copy.md: MISSING make-pass (red-step1 #s2 -> tddux-green); EXTRA clean-up (#1b -> tddux-refactor)',
  );
});

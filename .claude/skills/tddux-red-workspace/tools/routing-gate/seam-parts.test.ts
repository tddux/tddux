import assert from 'node:assert/strict';
import { test } from 'node:test';

import { formatLine } from '../lib/report.ts';
import type { AskClass } from './ask-classes.ts';
import { buildContext, type GateContext, skillFile } from './context.ts';
import { editSurface, realGateContext } from './context-edits.ts';
import { seamParts } from './seam-parts.ts';

const label = '[cls-05] seam parts -- red-step1';

const classes: readonly AskClass[] = [
  { id: 'clean-up', matchTokens: ['clean up this function'], cases: [] },
  { id: 'no-tests', matchTokens: ['target', 'no tests'], cases: [] },
];

// The real context with the seam's file replaced.
const withSeamFile = (text: string): GateContext => {
  const real = realGateContext();

  return buildContext({ ...real, markdown: new Map(real.markdown).set(skillFile('tddux-red'), text) });
};

const rowOf = (lines: ReturnType<typeof seamParts>): string | undefined => lines.map(formatLine).find((line) => line.includes(`${label} -- `));

const seamRow = (seam: string, listed: readonly string[] = []): string | undefined =>
  rowOf(seamParts(withSeamFile(`# Red\n\n## Decision procedure\n\nRun these.\n\n1. ${seam}\n2. Pick a name.\n\n## Next\n\nDraw a map.\n`), classes, listed));

test('the real tree passes the seam parts row', () => {
  assert.deepEqual(seamParts(realGateContext()).map(formatLine), [
    '[cls-05] seam parts -- every part of the seam holds a registered ask class or is listed connecting text',
    `  [PASS] ${label} -- 51 parts, 32 connecting`,
    '',
  ]);
});

const realRow = (pattern: RegExp, replacement: string): string | undefined => rowOf(seamParts(editSurface(realGateContext(), 'red-step1', pattern, replacement)));

test('an ask added inside a list of registered asks is unregistered', () => {
  assert.deepEqual(
    [realRow(/function, tidy/, 'function, rename this variable, tidy'), realRow(/name it, how/, 'name it, how to mock a clock, how')],
    [`  [FAIL] ${label} -- UNREGISTERED "rename this variable"`, `  [FAIL] ${label} -- UNREGISTERED "how to mock a clock"`],
  );
});

test('an ask that a negation hides from the rules that read routes is unregistered', () => {
  assert.equal(
    realRow(/is \(a\)\./, 'is (a). An ask to rename a variable with no callers is tddux-refactor.'),
    `  [FAIL] ${label} -- UNREGISTERED "An ask to rename a variable with no ..."`,
  );
});

test('a listed text the seam words differently is stale, and its new wording is unregistered', () => {
  assert.equal(realRow(/Say so plainly,/, 'Tell them,'), `  [FAIL] ${label} -- UNREGISTERED "Tell them"; STALE "Say so plainly"`);
});

test('a class counts for a part only when the part holds all its tokens', () => {
  assert.equal(seamRow('a target that carries no tests, a target, no tests.'), `  [FAIL] ${label} -- UNREGISTERED "a target"; UNREGISTERED "no tests."`);
});

test('a mark with no space after it, or a hyphen inside a word, does not end a part', () => {
  assert.equal(seamRow('Clean up this function at 10:30 in a,b or c;d or e--f or g-h.'), `  [PASS] ${label} -- 1 parts, 0 connecting`);
});

test('a part that holds no class and is not listed is unregistered, named by its first words', () => {
  assert.equal(
    seamRow('Rename a variable that has\nno callers in this module at all.'),
    `  [FAIL] ${label} -- UNREGISTERED "Rename a variable that has no callers in ..."`,
  );
});

test('a comma, a semicolon, a colon and a spaced double hyphen each end a part, and each unregistered part is named', () => {
  assert.equal(
    seamRow('Clean up this function, mock a clock; clean up this function: rename a class -- clean up this function -- sort a list. Clean up this function.'),
    `  [FAIL] ${label} -- UNREGISTERED "mock a clock"; UNREGISTERED "rename a class"; UNREGISTERED "sort a list."`,
  );
});

test('a slash between two words ends a part, with or without spaces around it', () => {
  assert.deepEqual(
    [realRow(/function, tidy/, 'function/rename this variable, tidy'), seamRow('Clean up this function / mock a clock.')],
    [`  [FAIL] ${label} -- UNREGISTERED "rename this variable"`, `  [FAIL] ${label} -- UNREGISTERED "mock a clock."`],
  );
});

test('an ask joined by a word, or put in parentheses, is not seen', () => {
  const joined = [' or mock a clock', ' and mock a clock', ' then mock a clock', ' (mock a clock)'];

  assert.deepEqual(
    joined.map((ask) => seamRow(`Clean up this function${ask}.`)),
    joined.map(() => `  [PASS] ${label} -- 1 parts, 0 connecting`),
  );
});

test('a slash with a word on one side only does not end a part', () => {
  assert.equal(seamRow('Clean up this function in test/ or with /tidy.'), `  [PASS] ${label} -- 1 parts, 0 connecting`);
});

test('a listed part passes, and the row counts the parts and the listed texts', () => {
  assert.equal(
    seamRow('Classify the ask, then clean up this\nfunction, and tidy up. Classify the ask, and tidy up.', ['Classify the ask', 'and tidy up.']),
    `  [PASS] ${label} -- 5 parts, 2 connecting`,
  );
});

test('a listed text that no part equals, or that holds a class, is stale', () => {
  assert.equal(
    seamRow('Clean up this function, and classify the ask.', ['classify the ask', 'and classify the ask.', 'Clean up this function', 'then take the first branch that fits this one']),
    `  [FAIL] ${label} -- STALE "classify the ask"; STALE "Clean up this function"; STALE "then take the first branch that fits this ..."`,
  );
});

test('the lead-in and every lettered branch are read, without the letters', () => {
  assert.equal(
    seamRow('Sort the ask.\n   a. Clean up this function.\n   b. Mock a clock.\n   f. Sort a list.'),
    `  [FAIL] ${label} -- UNREGISTERED "Sort the ask."; UNREGISTERED "Mock a clock."; UNREGISTERED "Sort a list."`,
  );
});

test('a seam whose file, heading, step 1 or surface is gone fails, and never passes as an empty seam', () => {
  const real = realGateContext();
  const contexts = [
    withSeamFile(''),
    withSeamFile('# Red\n\n## Procedure\n\n1. Clean up this function.\n'),
    withSeamFile('# Red\n\n## Decision procedure\n\nClean up this function.\n'),
    buildContext({ ...real, surfaces: real.surfaces.filter(({ id }) => id !== 'red-step1') }),
  ];

  assert.deepEqual(
    contexts.map((context) => rowOf(seamParts(context, classes, []))),
    contexts.map(() => `  [FAIL] ${label} -- step 1 was not found: its surface, its file, its heading or its number is gone`),
  );
});

test('a seam whose every part holds a class passes', () => {
  assert.equal(seamRow('Clean up this function.'), `  [PASS] ${label} -- 1 parts, 0 connecting`);
});

import assert from 'node:assert/strict';
import { test } from 'node:test';

import { formatLine } from '../lib/report.ts';
import { type AskClass, askClasses } from './ask-classes.ts';
import { askClassCollisions, sentenceCollisions, tokenCollisions } from './collisions.ts';
import type { GateContext } from './context.ts';
import { editSurface, realGateContext } from './context-edits.ts';

const askClass = (id: string, ...matchTokens: string[]): AskClass => ({ id, matchTokens, cases: [] });

const fixture = [askClass('tidy', 'restructure'), askClass('shape', 'structure')];

test('a class token inside another class token is a collision', () => {
  assert.deepEqual(tokenCollisions(fixture), ['shape and tidy: "structure" sits inside "restructure"']);
});

test('the shipped registry has no token collision', () => {
  assert.deepEqual(tokenCollisions(askClasses), []);
});

test('a collision is reported once per pair whatever the registry order', () => {
  assert.deepEqual(tokenCollisions(fixture.toReversed()), ['shape and tidy: "structure" sits inside "restructure"']);
});

test('tokens compare case-insensitively', () => {
  assert.deepEqual(tokenCollisions([askClass('tidy', 'restructure'), askClass('shape', 'Structure')]), ['shape and tidy: "structure" sits inside "restructure"']);
});

test('tokens compare with each run of whitespace read as one space', () => {
  assert.deepEqual(tokenCollisions([askClass('decide', 'decide how to\n  structure this'), askClass('shape', 'how to structure')]), [
    'decide and shape: "how to structure" sits inside "decide how to structure this"',
  ]);
});

test('tokens that share words without one inside the other do not collide', () => {
  assert.deepEqual(tokenCollisions([askClass('make-pass', 'make a failing test pass'), askClass('just-finished', 'just finished making a test pass')]), []);
});

test('a blank token sits inside no other token', () => {
  assert.deepEqual(tokenCollisions([askClass('blank', 'tidy', ' \n'), askClass('shape', 'how to structure')]), []);
});

test('a class token inside a seam sentence covered only by other classes is a collision', () => {
  assert.deepEqual(sentenceCollisions(['clean up this function, decide how to structure this module, tidy this test file'], askClasses), [
    'shape "how to structure" in "clean up this function, decide how to structure ..." (covered by clean-up, tidy-test-file)',
  ]);
});

test('a class token inside a longer word of a sentence other classes cover is no collision', () => {
  const classes = [askClass('clean-up', 'clean up this function'), askClass('shape', 'arrange', 'the test being written')];

  assert.deepEqual(
    [sentenceCollisions(['Clean up this function and rearrange it.'], classes), sentenceCollisions(['Clean up this function and Arrange it.'], classes)],
    [[], ['shape "arrange" in "Clean up this function and Arrange it." (covered by clean-up)']],
  );
});

test('a sentence covered by no class is left to the coverage check', () => {
  assert.deepEqual(sentenceCollisions(['Decide how to structure this module.'], askClasses), []);
});

const lines = (context: GateContext): string[] => askClassCollisions(context).map(formatLine);

test('the real tree passes both collision rows', () => {
  assert.deepEqual(lines(realGateContext()), [
    "[cls-05] token collision -- no ask class claims another class's trigger words",
    '  [PASS] [cls-05] token collision -- registry tokens -- 19 classes, no token inside another',
    '  [PASS] [cls-05] token collision -- beck-seam sentences -- 7 sentences, no class token inside a sentence other classes cover',
    '',
  ]);
});

const rowOf = (rendered: readonly string[], name: string): string | undefined => rendered.find((line) => line.includes(`token collision -- ${name} -- `));

test('a registry with a token inside another fails the registry row with the finding', () => {
  const rendered = askClassCollisions(realGateContext(), [...askClasses, askClass('decide', 'decide how to structure this')]).map(formatLine);

  assert.equal(rowOf(rendered, 'registry tokens'), '  [FAIL] [cls-05] token collision -- registry tokens -- decide and shape: "how to structure" sits inside "decide how to structure this"');
});

test('a row with two findings lists both, separated by a semicolon', () => {
  const rendered = askClassCollisions(realGateContext(), [...askClasses, askClass('decide', 'decide how to structure this', 'ask how to structure it')]).map(formatLine);

  assert.equal(
    rowOf(rendered, 'registry tokens'),
    '  [FAIL] [cls-05] token collision -- registry tokens -- decide and shape: "how to structure" sits inside "decide how to structure this"; decide and shape: "how to structure" sits inside "ask how to structure it"',
  );
});

test('a shape token inside a seam sentence other classes cover fails the seam row with the finding', () => {
  const context = editSurface(realGateContext(), 'beck-seam', /clean up this function, /, 'clean up this function, decide how to structure this module, ');

  assert.match(lines(context).join('\n'), /^ {2}\[FAIL\] \[cls-05\] token collision -- beck-seam sentences -- shape "how to structure" in "An ask to improve structure or readability /m);
});

test('a seam that does not parse fails the seam row with the reason', () => {
  const context = editSurface(realGateContext(), 'beck-seam', /^## The seam across the three steps/, '## The seam');

  assert.equal(
    rowOf(lines(context), 'beck-seam sentences'),
    '  [FAIL] [cls-05] token collision -- beck-seam sentences -- plugins/tddux/references/red-green-refactor.md: heading absent -- no "## The seam across the three steps" line in this file',
  );
});

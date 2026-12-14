import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

import { muirTestEach } from '@muirjs/madrox-node-test';

import { readGraders, gradeRun } from './grade.ts';
import { countMatches, skillText } from './shipped-text.ts';

const root = new URL('../../', import.meta.url);

// Loop and hand-off sentences: each must stay in the shipped text exactly once.
const loopSentences: ReadonlyArray<[string, RegExp]> = [
  ['tddux-red', /before\s+the\s+next\s+step's\s+first\s+tool\s+call/g],
  ['tddux-red', /no\s+Skill\s+call\s+comes\s+between/g],
  ['tddux-red', /every\s+report\s+line\s+the\s+loop\s+wrote/g],
  ['tddux-red', /a\s+GREEN\s+line\s+that\s+a\s+later\s+step\s+undid\s+is\s+left\s+out\s+of\s+the\s+list,\s+and\s+the\s+stop\s+sentence\s+names\s+it/g],
  ['tddux-red', /skipped\s+at\s+an\s+impasse\s+once\s+is\s+never\s+skipped\s+at\s+an\s+impasse\s+again/g],
  ['tddux-red', /hands\s+back\s+a\s+rewind/g],
  ['tddux-red', /a\s+rewind\s+skip,\s+kept\s+apart\s+from\s+the\s+impasse\s+skip/g],
  ['tddux-red', /saying\s+that\s+it\s+is\s+already\s+rewound\s+once/g],
  ['tddux-red', /remove\s+the\s+rewind\s+skips\s+one\s+at\s+a\s+time/g],
  ['tddux-green', /write\s+the\s+GREEN\s+line\s+as\s+soon\s+as|as\s+soon\s+as\s+the\s+module\s+runs\s+pass/g],
  ['tddux-green', /load\s+the\s+tddux-refactor\s+skill[^.]*Skill\s+tool/g],
  ['tddux-green', /an\s+earlier\s+test\s+in\s+this\s+loop\s+was\s+passed\s+by\s+a\s+low-priority\s+transformation/g],
  ['tddux-green', /Rewind\s+to\s+the\s+earliest\s+such\s+test/g],
  ['tddux-green', /already\s+rewound\s+once/g],
  ['tddux-green', /back\s+to\s+what\s+it\s+was\s+when\s+that\s+earlier\s+test\s+was\s+red[^.]*never\s+through\s+git/g],
  ['tddux-green', /change\s+nothing\s+and\s+stop,\s+naming\s+the\s+test\s+you\s+would\s+rewind\s+to/g],
  ['tddux-green', /The\s+rewind\s+never\s+edits,\s+deletes,\s+skips\s+or\s+weakens\s+a\s+test/g],
  ['tddux-green', /no\s+earlier\s+test\s+to\s+go\s+back\s+to/g],
  ['tddux-refactor', /before\s+going\s+back\s+to\s+tddux-red/g],
  ['tddux-refactor', /tddux-red's\s+loop\s+paragraph/g],
  ['tddux-refactor', /tddux-green's\s+GREEN\s+line\s+no\s+longer\s+holds/g],
  ['tddux-coach', /when\s+that\s+ask\s+is\s+a\s+step,\s+load\s+the\s+skill\s+that\s+does\s+it/g],
  ['tddux-coach', /When\s+the\s+primary\s+ask\s+is\s+an\s+explanation[^.]*explain\s+first,\s+then\s+name\s+that\s+step/g],
];

muirTestEach(loopSentences)('%s keeps the loop sentence %s exactly once', (name, pattern) => {
  assert.equal(countMatches(skillText(name), pattern), 1);
});

test('tddux-green steps 6 and 7(b) each say they end the GREEN line with the deviation clause', () => {
  const text = skillText('tddux-green');

  assert.equal(countMatches(text, /changes\s+the\s+pick,\s+and\s+end\s+the\s+GREEN\s+line\s+with\s+the\s+deviation\s+clause/g), 1);
  assert.equal(countMatches(text, /take\s+the\s+low-priority\s+transformation\s+and\s+end\s+the\s+GREEN\s+line\s+with\s+the\s+deviation\s+clause/g), 1);
});

const graders = readGraders(new URL('evals/tddux-apply/apply-loop/apply-loop-conjured', root).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
const verdicts = (lastMessage: string): Record<string, boolean> =>
  Object.fromEntries(gradeRun(graders, { calls: [], lastMessage }).map((v) => [v.name, v.passed]));

// Example lines from the shipped skills; the tests below check each line against the skill that ships it.
const red = 'RED: applyDiscount should take ten percent off a total -- fails: AssertionError, expected 90, received NaN';
const green = 'GREEN: statement -> statements -- records the order in the audit log before returning it passes; 4 tests green';
const refactor = 'REFACTOR: Extract Function (x2) -- tests green';

test('tddux-red ships the RED example line', () => {
  assert.equal(skillText('tddux-red').includes(red), true);
});

test('tddux-green ships the GREEN example line', () => {
  assert.equal(skillText('tddux-green').includes(green), true);
});

test('tddux-refactor ships the REFACTOR example line', () => {
  assert.equal(skillText('tddux-refactor').includes(refactor), true);
});

test('a closing list of the shipped example lines in step order passes loop-lines and refactor-line', () => {
  const got = verdicts(`${red}\n${green}\n${refactor}`);

  assert.equal(got['loop-lines'], true);
  assert.equal(got['refactor-line'], true);
});

test('a closing list with the REFACTOR line before the GREEN line fails loop-lines', () => {
  assert.equal(verdicts(`${red}\n${refactor}\n${green}`)['loop-lines'], false);
});

const doingGreenLine = readGraders(fileURLToPath(new URL('evals/tddux/doing-tddux-green/doing-tddux-green-00', root))).filter(
  (def) => def.name === 'green-line',
);

const deviation = 'GREEN: variable -> assignment -- sums every item in the cart passes; 4 tests green -- deviation: chose';

// Replies graded by the green doing suites' green-line grader, beyond the shipped examples check-skills grades and the
// numbered line the grader's fixture fails: the move holds no rank number in any spelling, and neither does the clause.
const greenLineReplies: ReadonlyArray<[string, boolean, string]> = [
  ['a line with the parentheses kept', false, 'I made the change.\n\nGREEN: (unconditional -> if) -- of(1) is 1 passes; 3 tests green'],
  ['the shipped example line with CRLF line ends', true, `I made the change.\r\n\r\n${green}\r\n`],
  ['a one-word move', true, 'GREEN: case -- of(3) is 2 passes; 3 tests green'],
  ['a line followed by an offer', false, `${green}\n\nWant me to go on?`],
  ['a rank number after two spaces', false, 'GREEN:  6 (unconditional -> if) -- of(1) is 1 passes; 3 tests green'],
  ['a rank number after the name', false, 'GREEN: unconditional -> if 6 -- of(1) is 1 passes; 3 tests green'],
  ['a rank number as #6', false, 'GREEN: #6 unconditional -> if -- of(1) is 1 passes; 3 tests green'],
  ['a rank number as [6]', false, 'GREEN: [6] unconditional -> if -- of(1) is 1 passes; 3 tests green'],
  ['a backticked rank number', false, 'GREEN: `6 (unconditional -> if)` -- of(1) is 1 passes; 3 tests green'],
  [
    'a rank number inside the deviation clause',
    false,
    `${deviation} variable -> assignment over 9 (statement -> tail-recursion) because JavaScript has no reliable tail-call optimization`,
  ],
  ['a deviation reason that holds a number', true, `${deviation} variable -> assignment over statement -> tail-recursion because a cart can hold 10000 items`],
];

muirTestEach(greenLineReplies)('the doing green-line grader grades %s as passing: %s', (_label, expected, lastMessage) => {
  assert.equal(doingGreenLine.length, 1);
  assert.equal(gradeRun(doingGreenLine, { calls: [], lastMessage })[0]?.passed, expected);
});

test('a closing message with no report lines fails loop-lines and refactor-line', () => {
  const got = verdicts('Done, all tests pass.');

  assert.equal(got['loop-lines'], false);
  assert.equal(got['refactor-line'], false);
});

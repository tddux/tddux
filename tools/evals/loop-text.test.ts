import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

import { muirTestEach } from '@muirjs/madrox-node-test';

import { readGraders, gradeRun } from './grade.ts';
import { countMatches, pluginRoot, skillText } from './shipped-text.ts';

const root = new URL('../../', import.meta.url);

// Loop, hand-off and done-step sentences: each must stay in the shipped text exactly once. The done step: tddux-green
// runs green-done.md's done checks before every GREEN line and stops as that reference says when one fails.
const loopSentences: ReadonlyArray<[string, RegExp]> = [
  ['tddux-red', /before\s+the\s+next\s+step's\s+first\s+tool\s+call/g],
  ['tddux-red', /no\s+Skill\s+call\s+comes\s+between/g],
  ['tddux-red', /every\s+report\s+line\s+the\s+loop\s+wrote/g],
  ['tddux-red', /a\s+GREEN\s+line\s+that\s+a\s+later\s+step\s+undid\s+is\s+left\s+out\s+of\s+the\s+list,\s+and\s+the\s+stop\s+sentence\s+names\s+it/g],
  ['tddux-red', /The\s+done\s+checks\s+and\s+the\s+GREEN\s+line\s+tddux-green\s+ends\s+its\s+step\s+with,\s+its\s+move\s+and\s+its\s+count/g],
  ['tddux-red', /no\s+hard-coded\s+result\s+still\s+standing/g],
  ['tddux-red', /its\s+move\s+and\s+its\s+count,\s+and\s+what\s+a\s+hard-coded\s+result\s+is/g],
  [
    'tddux-red',
    /no\s+hard-coded\s+result\s+still\s+standing:\s+a\s+constant\s+that\s+a\s+further\s+example\s+of\s+the\s+requested\s+behavior\s+would\s+get\s+wrong\s+\(the\s+No\s+memorizing\s+table\s+check\s+in\s+green-done\.md/g,
  ],
  [
    'tddux-red',
    /the\s+test\s+list's\s+order\s+stands;\s+before\s+the\s+loop\s+reports\s+its\s+goal\s+met\s+with\s+one\s+still\s+standing,\s+the\s+next\s+test\s+is\s+a\s+further\s+example\s+that\s+drives\s+it\s+out/g,
  ],
  ['tddux-red', /A\s+constant\s+the\s+request\s+itself\s+gives,\s+such\s+as\s+a\s+base\s+case\s+or\s+a\s+behavior\s+that\s+is\s+constant,\s+is\s+not\s+one/g],
  ['tddux-green', /write\s+the\s+GREEN\s+line\s+as\s+soon\s+as\s+the\s+module\s+runs\s+and\s+the\s+done\s+checks\s+pass/g],
  ['tddux-green', /load\s+the\s+tddux-refactor\s+skill[^.]*Skill\s+tool/g],
  ['tddux-green', /Before\s+every\s+GREEN\s+line,\s+run\s+its\s+done\s+checks/g],
  ['tddux-green', /when\s+one\s+fails,\s+stop\s+as\s+that\s+reference\s+says/g],
  ['tddux-green', /when\s+a\s+done\s+check\s+fails\s+\(step\s+8\);/g],
  ['tddux-refactor', /before\s+going\s+back\s+to\s+tddux-red/g],
  ['tddux-refactor', /tddux-red's\s+loop\s+paragraph/g],
  ['tddux-refactor', /tddux-green's\s+GREEN\s+line\s+no\s+longer\s+holds/g],
  ['tddux-coach', /when\s+that\s+ask\s+is\s+a\s+step,\s+load\s+the\s+skill\s+that\s+does\s+it/g],
  ['tddux-coach', /When\s+the\s+primary\s+ask\s+is\s+an\s+explanation[^.]*explain\s+first,\s+then\s+name\s+that\s+step/g],
];

muirTestEach(loopSentences)('%s keeps the loop sentence %s exactly once', (name, pattern) => {
  assert.equal(countMatches(skillText(name), pattern), 1);
});

// The expectation hand-back: an earlier test that contradicts the new test goes back to the red step.
const expectationSentences: ReadonlyArray<[string, RegExp]> = [
  ['tddux-red', /only\s+when\s+a\s+sentence\s+of\s+the\s+request\s+supersedes/g],
  ['tddux-red', /quote\s+that\s+sentence\s+in\s+the\s+reply/g],
  ['tddux-red', /no\s+sentence\s+of\s+the\s+request\s+supersedes\s+it\s+\(step\s+5\)/g],
  ['tddux-red', /any\s+file\s+it\s+already\s+changed\s+and\s+any\s+earlier\s+test\s+whose\s+expected\s+value\s+it\s+changed/g],
  ['tddux-red', /with\s+the\s+expected\s+value\s+each\s+one\s+asserts,\s+and\s+ask\s+the\s+developer\s+which\s+expectation\s+holds/g],
  // The bare opening, apart from the full sentence below, so a second sentence that starts the same way fails.
  ['tddux-red', /When\s+tddux-green\s+hands\s+back\s+an\s+expectation/g],
  ['tddux-red', /When\s+tddux-green\s+hands\s+back\s+an\s+expectation[^.]*apply\s+step\s+5's\s+expected-value\s+rule\s+to\s+each\s+earlier\s+test\s+it\s+names/g],
  [
    'tddux-red',
    /give\s+the\s+new\s+test\s+and\s+each\s+earlier\s+test\s+whose\s+expected\s+value\s+changed\s+to\s+tddux-green,\s+saying\s+that\s+the\s+expectation\s+was\s+handed\s+back\s+once/g,
  ],
  ['tddux-red', /expectation\s+was\s+handed\s+back\s+once/g],
  ['tddux-red', /impasse\s+after\s+an\s+expectation\s+hand-back,\s+set\s+aside\s+every\s+test\s+handed\s+over\s+together[^.]*bring\s+them\s+back\s+together/g],
  ['tddux-red', /saying\s+that\s+it\s+already\s+hit\s+an\s+impasse\s+once,\s+and,\s+when\s+its\s+expectation\s+was\s+handed\s+back,\s+that\s+too/g],
  [
    'tddux-green',
    /hand\s+back\s+to\s+tddux-red,\s+naming\s+the\s+new\s+test\s+and\s+every\s+earlier\s+test\s+that\s+run\s+contradicts,\s+with\s+their\s+conflicting\s+expected\s+values/g,
  ],
  ['tddux-green', /do\s+not\s+try\s+the\s+next\s+candidate/g],
  ['tddux-green', /The\s+first\s+run\s+that\s+shows\s+a\s+contradiction\s+ends\s+the\s+try:\s+undo\s+the\s+change\s+and\s+do\s+not\s+try\s+the\s+next\s+candidate/g],
  [
    'tddux-green',
    /says\s+that\s+only\s+the\s+red\s+step\s+may\s+change\s+an\s+earlier\s+test's\s+expected\s+value,\s+and\s+only\s+when\s+a\s+sentence\s+of\s+the\s+request\s+backs\s+the\s+change/g,
  ],
  ['tddux-green', /expectation\s+was\s+handed\s+back\s+once/g],
  [
    'tddux-green',
    /hand-back\s+happens\s+once\s+for\s+the\s+cycle's\s+new\s+test:\s+when\s+tddux-red\s+hands\s+that\s+test\s+over\s+saying\s+its\s+expectation\s+was\s+handed\s+back\s+once/g,
  ],
  ['tddux-green', /a\s+broken\s+test\s+like\s+any\s+other\.\s+Never\s+edit\s+any\s+of\s+these\s+tests\s+yourself/g],
  ['tddux-green', /hands\s+over\s+each\s+earlier\s+test\s+it\s+changed\s+together\s+with\s+the\s+new\s+test:\s+each\s+is\s+a\s+new\s+test\s+for\s+this\s+step/g],
  [
    'tddux-green',
    /when\s+a\s+change\s+turns\s+red\s+earlier\s+tests\s+that\s+the\s+new\s+test\s+contradicts,\s+outside\s+tddux-red's\s+loop\s+\(the\s+exception\s+paragraph\s+says\s+what\s+to\s+name\)/g,
  ],
  ['tddux-green', /new\s+test\s+for\s+this\s+step:\s+before\s+the\s+change,\s+run\s+each\s+one\s+alone\s+and\s+confirm\s+it\s+is\s+red/g],
];

muirTestEach(expectationSentences)('%s keeps the expectation sentence %s exactly once', (name, pattern) => {
  assert.equal(countMatches(skillText(name), pattern), 1);
});

// The open check: when a structure-only edit must come first, tddux-green makes no edit and names the preparation.
const notOpenSentences: ReadonlyArray<[string, RegExp]> = [
  ['tddux-green', /at\s+least\s+one\s+is\s+dropped\s+by\s+done\s+check\s+5\s+alone/g],
  ['tddux-green', /dropped\s+by\s+done\s+check\s+5\s+alone/g],
  ['tddux-green', /the\s+code\s+is\s+open\s+even\s+when\s+check\s+5\s+dropped\s+a\s+higher-priority\s+one/g],
  ['tddux-green', /go\s+to\s+the\s+not-open\s+paragraph\s+of\s+"Doing\s+the\s+step"\s+before\s+any\s+production\s+edit/g],
  ['tddux-green', /make\s+no\s+production\s+edit\s+and\s+write\s+no\s+GREEN\s+line/g],
  ['tddux-green', /hand\s+back\s+to\s+tddux-red,\s+naming\s+the\s+preparatory\s+refactoring\s+by\s+its\s+catalog\s+name/g],
  ['tddux-green', /Outside\s+tddux-red's\s+loop,\s+stop\s+with\s+one\s+sentence\s+naming\s+the\s+preparation\s+and\s+the\s+test/g],
  ['tddux-green', /seam-order\.md`\s+with\s+the\s+Read\s+tool\s+in\s+either\s+case/g],
  ['tddux-green', /stop,\s+inside\s+the\s+loop\s+as\s+well,\s+naming\s+the\s+level\s+and\s+the\s+test/g],
  ['tddux-green', /Never\s+skip,\s+edit\s+or\s+delete\s+the\s+test/g],
  ['tddux-green', /A\s+test\s+is\s+prepared\s+once\s+at\s+most/g],
  ['tddux-green', /already\s+prepared\s+once/g],
  ['tddux-green', /naming\s+the\s+refactoring\s+still\s+needed\s+and\s+the\s+test/g],
  ['tddux-green', /When\s+step\s+8's\s+done\s+check\s+5\s+fails\s+on\s+an\s+edit\s+a\s+preparation\s+would\s+make,\s+undo\s+the\s+change/g],
  ['tddux-green', /is\s+still\s+not\s+open\s+after\s+a\s+preparation/g],
];

muirTestEach(notOpenSentences)('%s keeps the not-open sentence %s exactly once', (name, pattern) => {
  assert.equal(countMatches(skillText(name), pattern), 1);
});

test('tddux-red tells the reply to quote a request sentence in step 5 only', () => {
  const text = skillText('tddux-red');
  const procedure = text.split(/^(?=## )/m).find((part) => part.startsWith('## Decision procedure')) ?? '';
  const step5 = /^5\. [\s\S]*?(?=^6\. )/m.exec(procedure)?.[0] ?? '';

  assert.deepEqual([countMatches(step5, /\bquote\b/gi), countMatches(text, /\bquote\b/gi)], [1, 1]);
});

test('tddux-red step 5 says the green step may still meet an earlier test that contradicts the new one', () => {
  const text = skillText('tddux-red');

  assert.deepEqual(
    [countMatches(text, /An\s+earlier\s+test\s+you\s+did\s+not\s+edit\s+may\s+still\s+contradict\s+the\s+new\s+test/g), countMatches(text, /never\s+meets\s+an\s+old\s+test/g)],
    [1, 0],
  );
});

test('the once-only expectation rule lives in tddux-green, and tddux-red only passes the flag on', () => {
  assert.deepEqual(
    ['tddux-green', 'tddux-red'].map((name) => countMatches(skillText(name), /hand-back\s+happens\s+once|handed\s+back\s+once\s+at\s+most/g)),
    [1, 0],
  );
});

test('tddux-green states the contradiction exception after the two-candidate rule and before the git and install bans', () => {
  const text = skillText('tddux-green').replace(/\s+/g, ' ');
  const anchors = ['try the next candidate from step 3 once', 'One case is the exception to trying the next candidate', 'Never undo through git', 'Never install a dependency'];
  const positions = anchors.map((anchor) => text.indexOf(anchor));

  assert.ok(positions.every((position) => position >= 0), `missing anchor: ${String(anchors[positions.indexOf(-1)])}`);
  assert.deepEqual(positions, [...positions].sort((a, b) => a - b));
});

test('tddux-green runs the open check in step 4, after the pre-change runs and before ranking, and states the not-open paragraph between the contradiction exception and the git ban', () => {
  const text = skillText('tddux-green').replace(/\s+/g, ' ');
  const orders = [
    ['Still make the pre-change runs', 'dropped by done check 5 alone', '5. Pick the highest-priority'],
    ['One case is the exception to trying the next candidate', 'When step 4 finds the code not open to the change', 'Never undo through git'],
  ];

  for (const anchors of orders) {
    const positions = anchors.map((anchor) => text.indexOf(anchor));

    assert.ok(positions.every((position) => position >= 0), `missing anchor: ${String(anchors[positions.indexOf(-1)])}`);
    assert.deepEqual(positions, [...positions].sort((a, b) => a - b));
  }
});

test('tddux-green steps 6 and 7(b) each say they end the GREEN line with the deviation clause', () => {
  const text = skillText('tddux-green');

  assert.equal(countMatches(text, /changes\s+the\s+pick,\s+and\s+end\s+the\s+GREEN\s+line\s+with\s+the\s+deviation\s+clause/g), 1);
  assert.equal(countMatches(text, /take\s+the\s+low-priority\s+transformation\s+and\s+end\s+the\s+GREEN\s+line\s+with\s+the\s+deviation\s+clause/g), 1);
});

test('tddux-green and green-done.md each say a combined change names the lower-priority transformation', () => {
  const reference = readFileSync(new URL(`${pluginRoot}/references/green-done.md`, root), 'utf8');

  assert.deepEqual(
    [
      countMatches(skillText('tddux-green'), /combines\s+two\s+transformations,\s+name\s+the\s+lower-priority\s+one/g),
      countMatches(reference, /one\s+change\s+applies\s+two\s+transformations[^.]*move\s+names\s+the\s+lower-priority\s+transformation/g),
    ],
    [1, 1],
  );
});

test('tddux-green and green-done.md each say when step 7(b) takes a low-priority transformation, and neither says "impasse route"', () => {
  const reference = readFileSync(new URL(`${pluginRoot}/references/green-done.md`, root), 'utf8');
  const takesIt =
    /step\s+7\(b\)\s+takes\s+it\s+\(outside\s+tddux-red's\s+loop,\s+on\s+the\s+test's\s+second\s+impasse,\s+or\s+when\s+tddux-red\s+says\s+the\s+skip\s+budget\s+is\s+spent\)/g;

  assert.deepEqual(
    [skillText('tddux-green'), reference].flatMap((text) => [countMatches(text, takesIt), countMatches(text, /impasse\s+route/g)]),
    [1, 0, 1, 0],
  );
});

// The set-aside paragraph: the impasse and preparation routes, the skip budget, the undo and the stop after a pass.
const setAsideSentences: ReadonlyArray<[string, RegExp]> = [
  ['tddux-red', /The\s+loop\s+sets\s+a\s+test\s+aside\s+in\s+two\s+cases,\s+an\s+impasse\s+and\s+a\s+preparation/g],
  ['tddux-red', /the\s+set-aside\s+paragraph\s+below\s+says\s+what\s+to\s+do/g],
  [
    'tddux-red',
    /mark\s+the\s+test\s+skipped\s+with\s+the\s+runner's\s+own\s+skip,\s+keep\s+it\s+on\s+the\s+test\s+list,\s+and\s+load\s+the\s+tddux-refactor\s+skill\s+through\s+the\s+Skill\s+tool/g,
  ],
  ['tddux-red', /Right\s+after\s+its\s+REFACTOR\s+line,\s+remove\s+the\s+skip\s+and\s+run\s+the\s+test\s+alone/g],
  ['tddux-red', /saying\s+that\s+it\s+was\s+already\s+prepared\s+once,\s+and\s+passing\s+on\s+any\s+impasse\s+or\s+expectation\s+hand-back/g],
  ['tddux-red', /write\s+no\s+PIN\s+line/g],
  ['tddux-red', /Never\s+undo\s+through\s+git/g],
  ['tddux-red', /undo\s+the\s+preparation\s+by\s+reversing\s+tddux-refactor's\s+edits\s+by\s+hand/g],
  ['tddux-red', /saying\s+that\s+the\s+test\s+is\s+red\s+again\s+after\s+the\s+undo/g],
  ['tddux-red', /The\s+undone\s+REFACTOR\s+line\s+is\s+left\s+out\s+of\s+the\s+closing\s+list,\s+and\s+the\s+stop\s+sentence\s+names\s+it/g],
  ['tddux-red', /stop\s+and\s+report\s+instead\s+of\s+reconstructing\s+them/g],
  ['tddux-red', /at\s+its\s+REFACTOR\s+line\s+\(not\s+a\s+preparation's\)/g],
  ['tddux-red', /when\s+a\s+test\s+passes\s+on\s+its\s+own\s+run\s+right\s+after\s+a\s+preparation/g],
  [
    'tddux-red',
    /Right\s+after\s+that\s+simpler\s+test's\s+cycle\s+ends,\s+at\s+its\s+REFACTOR\s+or\s+PIN\s+line,\s+remove\s+the\s+skip\s+and\s+run\s+the\s+hard\s+test\s+alone/g,
  ],
  ['tddux-red', /The\s+skip\s+budget\s+allows\s+one\s+set-aside\s+at\s+a\s+time\s+and\s+one\s+per\s+test/g],
  ['tddux-red', /a\s+group\s+handed\s+over\s+together\s+counts\s+as\s+one\s+set-aside/g],
  ['tddux-red', /a\s+test\s+set\s+aside\s+once,\s+by\s+an\s+impasse\s+or\s+a\s+preparation,\s+is\s+never\s+set\s+aside\s+again/g],
  ['tddux-red', /When\s+tddux-green\s+hands\s+back\s+an\s+impasse\s+or\s+a\s+preparation,\s+the\s+set-aside\s+paragraph\s+below\s+says\s+what\s+to\s+do/g],
  ['tddux-green', /or\s+says\s+the\s+skip\s+budget\s+is\s+spent,\s+take\s+the\s+low-priority\s+transformation/g],
  ['tddux-red', /set\s+nothing\s+aside:\s+undo\s+your\s+own\s+edits\s+of\s+this\s+cycle\s+by\s+reversing\s+them\s+by\s+hand/g],
  ['tddux-red', /make\s+those\s+edits\s+again\s+and\s+run\s+the\s+test\s+alone\s+as\s+a\s+new\s+test/g],
];

muirTestEach(setAsideSentences)('%s keeps the set-aside sentence %s exactly once', (name, pattern) => {
  assert.equal(countMatches(skillText(name), pattern), 1);
});

test('tddux-red, tddux-green and green-done.md use one skip-budget phrase, and only tddux-red says when it is spent', () => {
  const texts = [skillText('tddux-red'), skillText('tddux-green'), readFileSync(new URL(`${pluginRoot}/references/green-done.md`, root), 'utf8')];

  assert.deepEqual(
    [
      texts.map((text) => countMatches(text, /skip\s+budget\s+is\s+spent/g)),
      texts.map((text) => countMatches(text, /already\s+set\s+aside\s+once,\s+or\s+another\s+test\s+is\s+set\s+aside\s+now/g)),
    ],
    [
      [2, 2, 1],
      [1, 0, 0],
    ],
  );
});

test('tddux-red no longer says a skipped test is never skipped again or that the hard test waits for every simpler test', () => {
  const text = skillText('tddux-red');

  assert.deepEqual([countMatches(text, /skipped\s+once\s+is\s+never\s+skipped\s+again/g), countMatches(text, /Once\s+the\s+simpler\s+tests\s+pass/g)], [0, 0]);
});

// The preparatory entry: tddux-refactor makes only the named preparation and returns to tddux-red for that test.
const preparatoryEntrySentences: ReadonlyArray<[string, RegExp]> = [
  ['tddux-refactor', /That\s+is\s+the\s+preparatory\s+entry/g],
  ['tddux-refactor', /A\s+preparatory\s+refactoring\s+that\s+tddux-red\s+names\s+inside\s+its\s+loop\s+is\s+branch\s+\(d\)\s+too/g],
  ['tddux-refactor', /apply\s+only\s+the\s+refactorings\s+tddux-red\s+named,\s+with\s+no\s+other\s+tidying/g],
  ['tddux-refactor', /step\s+4's\s+net-cost\s+verdict\s+still\s+applies\s+to\s+a\s+pattern-directed\s+preparation/g],
  ['tddux-refactor', /A\s+test\s+set\s+aside\s+stays\s+skipped\s+through\s+the\s+preparation,\s+as\s+the\s+stop\s+list\s+below\s+allows/g],
  ['tddux-refactor', /The\s+after-GREEN\s+check\s+below\s+does\s+not\s+apply/g],
  ['tddux-refactor', /After\s+the\s+REFACTOR\s+line,\s+return\s+to\s+tddux-red\s+for\s+that\s+test,\s+not\s+for\s+the\s+next\s+test/g],
  ['tddux-refactor', /tddux-red's\s+set-aside\s+paragraph/g],
  [
    'tddux-refactor',
    /a\s+refactoring\s+needs\s+every\s+test\s+passing\s+to\s+prove\s+it\s+kept\s+the\s+behavior\s+\(a\s+test\s+the\s+runner\s+reports\s+as\s+skipped\s+is\s+not\s+a\s+failing\s+one\);/g,
  ],
];

test('tddux-refactor never counts a skipped test as failing in one entry only', () => {
  const text = skillText('tddux-refactor');

  assert.deepEqual([countMatches(text, /preparatory\s+entry\s+only/g), countMatches(text, /reports\s+as\s+skipped\s+is\s+not\s+a\s+failure/g)], [0, 0]);
});

muirTestEach(preparatoryEntrySentences)('%s keeps the preparatory-entry sentence %s exactly once', (name, pattern) => {
  assert.equal(countMatches(skillText(name), pattern), 1);
});

test('tddux-refactor states the preparatory entry before the after-GREEN check and step 1 makes it branch (d)', () => {
  const text = skillText('tddux-refactor').replace(/\s+/g, ' ');
  const anchors = ['That is the preparatory entry', "Inside tddux-red's loop, check one case before any stop", 'A preparatory refactoring that tddux-red names inside its loop'];
  const positions = anchors.map((anchor) => text.indexOf(anchor));

  assert.ok(positions.every((position) => position >= 0), `missing anchor: ${String(anchors[positions.indexOf(-1)])}`);
  assert.deepEqual(positions, [...positions].sort((a, b) => a - b));
});

const paragraphsOf = (text: string): string[] => text.split(/\n\s*\n/);

test('tddux-red writes the set-aside paragraph right after the loop paragraph', () => {
  const paragraphs = paragraphsOf(skillText('tddux-red'));
  const loop = paragraphs.findIndex((paragraph) => paragraph.startsWith('The request sets where you stop.'));

  assert.ok(loop >= 0, 'missing the loop paragraph');
  assert.equal(paragraphs[loop + 1]?.startsWith('The loop sets a test aside') ?? false, true);
});

test('the impasse sentences live in the set-aside paragraph, not the loop paragraph', () => {
  const paragraphs = paragraphsOf(skillText('tddux-red'));
  const setAside = paragraphs.find((paragraph) => paragraph.startsWith('The loop sets a test aside')) ?? '';
  const loop = paragraphs.find((paragraph) => paragraph.startsWith('The request sets where you stop.')) ?? '';
  const impasse = [
    /saying\s+that\s+it\s+already\s+hit\s+an\s+impasse\s+once,\s+and,\s+when\s+its\s+expectation\s+was\s+handed\s+back,\s+that\s+too/g,
    /impasse\s+after\s+an\s+expectation\s+hand-back,\s+set\s+aside\s+every\s+test\s+handed\s+over\s+together[^.]*bring\s+them\s+back\s+together/g,
  ];

  assert.deepEqual(
    impasse.map((pattern) => [countMatches(setAside, pattern), countMatches(loop, pattern)]),
    [
      [1, 0],
      [1, 0],
    ],
  );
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
  [
    'a rank number inside the deviation clause whose reason says passes',
    false,
    `${deviation} variable -> assignment over 9 (statement -> tail-recursion) because only this passes`,
  ],
  [
    'a rank number on the chosen side of a clause whose reason says passes',
    false,
    `${deviation} 12 (expression -> function) over statement -> tail-recursion because nothing higher passes`,
  ],
  ['a deviation reason that says passes', true, `${deviation} variable -> assignment over statement -> tail-recursion because nothing higher passes`],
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

import assert from 'node:assert/strict';
import path from 'node:path';
import { test } from 'node:test';

import { formatLine } from '../lib/report.ts';
import { buildContext, type GateContext, readContext, skillFile } from './context.ts';
import { allowedEdges, forwardHandoffs, handBacks, forwardHandoffsIn, handbackFloor, handBacksIn, handoffFloor } from './handoffs.ts';

const repoRoot = path.resolve(import.meta.dirname, '..', '..', '..', '..', '..');

// The plugin's Markdown; `more` adds files beside the skill files.
const fixture = (texts: Readonly<Record<string, string>>, more: Readonly<Record<string, string>> = {}): GateContext =>
  buildContext({
    corpusShown: '',
    corpusProblems: [],
    markdown: new Map(Object.entries({ ...texts, ...more })),
    skillFolders: [],
    cases: [],
    surfaces: [],
  });

const shipped = {
  [skillFile('tddux-red')]: '6. Hand off forward to tddux-green. Once the test is red, making it pass is the green step.',
  [skillFile('tddux-green')]: 'Then it hands forward to tddux-refactor.',
  [skillFile('tddux-refactor')]: 'No handoff sentence here; the red you hand forward is elsewhere.',
};

test('the allowed edges are the three forward steps of the loop and the two hand-backs from tddux-green', () => {
  assert.deepEqual(allowedEdges, [
    { from: 'tddux-red', to: 'tddux-green', kind: 'forward' },
    { from: 'tddux-green', to: 'tddux-refactor', kind: 'forward' },
    { from: 'tddux-refactor', to: 'tddux-red', kind: 'forward' },
    { from: 'tddux-green', to: 'tddux-red', kind: 'handback' },
    { from: 'tddux-green', to: 'tddux-refactor', kind: 'handback' },
  ]);
});

test('forwardHandoffsIn reads both phrase shapes across a line wrap and in any case, in order', () => {
  assert.deepEqual(
    [
      forwardHandoffsIn('Hand off forward to tddux-green. Then HANDS FORWARD TO TDDUX-RED.'),
      forwardHandoffsIn('hand off\n   forward to\ntddux-refactor'),
      forwardHandoffsIn('hand forward to tddux-green'),
      forwardHandoffsIn('the red you hand forward to the green step'),
      forwardHandoffsIn('handoff forward to tddux-green, beckhand forward to tddux-red'),
      forwardHandoffsIn(''),
    ],
    [['tddux-green', 'tddux-red'], ['tddux-refactor'], ['tddux-green'], [], [], []],
  );
});

test('handBacksIn reads both phrase shapes across a line wrap and in any case, in order', () => {
  assert.deepEqual(handBacksIn('Hand back to tddux-red.\nIt hands it\nback to TDDUX-REFACTOR.'), ['tddux-red', 'tddux-refactor']);
});

test('a slug wrapped in backticks or asterisks is read for both kinds', () => {
  assert.deepEqual(
    [handBacksIn('hand back to `tddux-refactor` or hand back to **tddux-red**.'), forwardHandoffsIn('Hand off forward to `tddux-green`, hands forward to *tddux-red*.')],
    [
      ['tddux-refactor', 'tddux-red'],
      ['tddux-green', 'tddux-red'],
    ],
  );
});

test('a slug in underscore emphasis or as Markdown link text is read for both kinds', () => {
  assert.deepEqual(
    [
      handBacksIn('When stuck, hand back to _tddux-coach_. Or hand back to [tddux-coach](../tddux-coach/SKILL.md).'),
      forwardHandoffsIn('Then hand off forward to [tddux-refactor](../tddux-refactor/SKILL.md), or hands forward to __tddux-red__.'),
    ],
    [
      ['tddux-coach', 'tddux-coach'],
      ['tddux-refactor', 'tddux-red'],
    ],
  );
});

test('hand-back wordings outside the phrase shape are not read', () => {
  assert.deepEqual(handBacksIn('It hands back an impasse. It hands the hard test back to tddux-red. It hands the test back to tddux-coach.'), []);
});

test('the handoff floor holds the handoffs each skill carries today', () => {
  assert.deepEqual(handoffFloor, { 'tddux-red': 1, 'tddux-green': 0, 'tddux-refactor': 0 });
});

test('the hand-back floor holds the hand-backs each skill carries today', () => {
  assert.deepEqual(handbackFloor, { 'tddux-red': 0, 'tddux-green': 3, 'tddux-refactor': 0 });
});

test('the shipped wording passes, and a skill whose floor is 0 passes with no handoff', () => {
  assert.deepEqual(forwardHandoffs(fixture(shipped)).map(formatLine), [
    '[cls-01] forward handoff -- each skill hands forward to the next skill in the loop',
    '  [PASS] [cls-01] forward handoff -- tddux-red -- hands forward to [tddux-green]',
    '  [PASS] [cls-01] forward handoff -- tddux-green -- hands forward to [tddux-refactor]',
    '  [PASS] [cls-01] forward handoff -- tddux-refactor -- no forward handoff carried today (floor 0), so nothing to hold',
    '',
  ]);
});

test('a skill that loses the handoff it carries today fails below its floor', () => {
  const lines = forwardHandoffs(
    fixture({
      ...shipped,
      [skillFile('tddux-red')]: '6. Pass the test on to tddux-green.',
    }),
  ).map(formatLine);

  assert.deepEqual(lines.slice(1, 2), ['  [FAIL] [cls-01] forward handoff -- tddux-red -- 0 forward handoff(s) found in SKILL.md; floor 1']);
});

test('a handoff naming any skill but the next one fails with the label, even beside a correct one', () => {
  const lines = forwardHandoffs(
    fixture({
      [skillFile('tddux-red')]: '6. Hand off forward to tddux-refactor.',
      [skillFile('tddux-green')]: 'Hand off forward to tddux-refactor. Then hand off forward to tddux-green.',
      [skillFile('tddux-refactor')]: 'Hands forward to tddux-red.',
    }),
  ).map(formatLine);

  assert.deepEqual(lines.slice(1, 4), [
    '  [FAIL] [cls-01] forward handoff -- tddux-red -- hands forward to [tddux-refactor]; allowed only [tddux-green]',
    '  [FAIL] [cls-01] forward handoff -- tddux-green -- hands forward to [tddux-refactor, tddux-green]; allowed only [tddux-refactor]',
    '  [PASS] [cls-01] forward handoff -- tddux-refactor -- hands forward to [tddux-red]',
  ]);
});

test('a skill whose every handoff names the next skill lists that skill once', () => {
  assert.equal(
    forwardHandoffs(fixture({ ...shipped, [skillFile('tddux-red')]: 'Hand off forward to tddux-green. Later it hands forward to tddux-green again.' })).map(formatLine)[1],
    '  [PASS] [cls-01] forward handoff -- tddux-red -- hands forward to [tddux-green]',
  );
});

test('the real tree passes: tddux-red hands forward to tddux-green', () => {
  const result = readContext(repoRoot);

  assert.ok(result.ok);
  assert.deepEqual(forwardHandoffs(result.context).map(formatLine).slice(1, 4), [
    '  [PASS] [cls-01] forward handoff -- tddux-red -- hands forward to [tddux-green]',
    '  [PASS] [cls-01] forward handoff -- tddux-green -- no forward handoff carried today (floor 0), so nothing to hold',
    '  [PASS] [cls-01] forward handoff -- tddux-refactor -- no forward handoff carried today (floor 0), so nothing to hold',
  ]);
});

test('a forward handoff to a hand-back-only target fails the forward row', () => {
  assert.equal(
    forwardHandoffs(fixture({ ...shipped, [skillFile('tddux-green')]: 'Then it hands forward to tddux-red.' })).map(formatLine)[2],
    '  [FAIL] [cls-01] forward handoff -- tddux-green -- hands forward to [tddux-red]; allowed only [tddux-refactor]',
  );
});

// tddux-green's hand-back sentences, built from its floor so the fixtures follow a floor change; the floor value
// itself is pinned once, above.
const greenFloor = handbackFloor['tddux-green'];
const handBackSentences = (count: number, slugs: readonly string[] = ['tddux-red']): string =>
  Array.from({ length: count }, (_, index) => `Case ${String(index + 1)}: hand back to ${String(slugs[index % slugs.length])}.`).join(' ');

const shippedHandBack = {
  [skillFile('tddux-red')]: 'Hand off forward to tddux-green.',
  [skillFile('tddux-green')]: handBackSentences(greenFloor),
  [skillFile('tddux-refactor')]: 'No hand-back sentence here.',
};

test('a hand-back to a forward-only target fails the hand-back row', () => {
  assert.equal(
    handBacks(fixture({ ...shippedHandBack, [skillFile('tddux-red')]: 'When stuck, hand back to tddux-green.' })).map(formatLine)[1],
    '  [FAIL] [cls-01] hand-back -- tddux-red -- hands back to [tddux-green]; allowed none',
  );
});

test('a hand-back outside the allowed edges fails with the label, even beside an allowed one', () => {
  assert.equal(
    handBacks(fixture({ ...shippedHandBack, [skillFile('tddux-green')]: `${handBackSentences(greenFloor - 1)} Or it hands it back to tddux-green.` })).map(formatLine)[2],
    '  [FAIL] [cls-01] hand-back -- tddux-green -- hands back to [tddux-red, tddux-green]; allowed only [tddux-red, tddux-refactor]',
  );
});

test("a hand-back in one of the skill's reference files is read with its SKILL.md", () => {
  const more = { 'plugins/tddux/skills/tddux-green/references/transformations.md': 'At an impasse, hand back to tddux-coach.' };

  assert.equal(
    handBacks(fixture(shippedHandBack, more)).map(formatLine)[2],
    '  [FAIL] [cls-01] hand-back -- tddux-green -- hands back to [tddux-red, tddux-coach]; allowed only [tddux-red, tddux-refactor]',
  );
});

test('a hand-back phrase split across two Markdown files of one skill is not read as an edge', () => {
  const split = {
    [skillFile('tddux-green')]: `${handBackSentences(greenFloor)} At an impasse it hands back`,
  };
  const more = { 'plugins/tddux/skills/tddux-green/references/transformations.md': 'to tddux-coach for an explanation.' };

  assert.equal(
    handBacks(fixture({ ...shippedHandBack, ...split }, more)).map(formatLine)[2],
    '  [PASS] [cls-01] hand-back -- tddux-green -- hands back to [tddux-red]',
  );
});

test("a handoff that sits only in a reference file does not count toward the skill's floor", () => {
  const moved = {
    [skillFile('tddux-red')]: '6. Pass the test on.',
    [skillFile('tddux-green')]: 'Inside the loop, return the hard test.',
  };
  const more = {
    'plugins/tddux/skills/tddux-red/references/three-laws-and-test-selection.md': 'Hand off forward to tddux-green.',
    'plugins/tddux/skills/tddux-green/references/transformations.md': 'Inside the loop, hand back to tddux-red.',
  };

  assert.deepEqual(
    [forwardHandoffs(fixture({ ...shippedHandBack, ...moved }, more)).map(formatLine)[1], handBacks(fixture({ ...shippedHandBack, ...moved }, more)).map(formatLine)[2]],
    [
      '  [FAIL] [cls-01] forward handoff -- tddux-red -- 0 forward handoff(s) found in SKILL.md; floor 1',
      `  [FAIL] [cls-01] hand-back -- tddux-green -- 0 hand-back(s) found in SKILL.md; floor ${String(greenFloor)}`,
    ],
  );
});

test('a skill whose SKILL.md cannot be read fails its rows instead of passing at floor 0', () => {
  const { [skillFile('tddux-refactor')]: _gone, ...rest } = shippedHandBack;

  assert.deepEqual(
    [forwardHandoffs(fixture(rest)).map(formatLine)[3], handBacks(fixture(rest)).map(formatLine)[3]],
    [
      '  [FAIL] [cls-01] forward handoff -- tddux-refactor -- plugins/tddux/skills/tddux-refactor/SKILL.md cannot be read',
      '  [FAIL] [cls-01] hand-back -- tddux-refactor -- plugins/tddux/skills/tddux-refactor/SKILL.md cannot be read',
    ],
  );
});

test('a skill whose hand-back floor is 0 passes with no hand-back', () => {
  assert.deepEqual(handBacks(fixture(shippedHandBack)).map(formatLine), [
    '[cls-01] hand-back -- each skill hands back only along an allowed hand-back edge',
    '  [PASS] [cls-01] hand-back -- tddux-red -- no hand-back carried today (floor 0), so nothing to hold',
    '  [PASS] [cls-01] hand-back -- tddux-green -- hands back to [tddux-red]',
    '  [PASS] [cls-01] hand-back -- tddux-refactor -- no hand-back carried today (floor 0), so nothing to hold',
    '',
  ]);
});

test('a skill that loses the hand-back it carries today fails below its floor', () => {
  assert.equal(
    handBacks(fixture({ ...shippedHandBack, [skillFile('tddux-green')]: 'Inside the loop, return the hard test to tddux-red.' })).map(formatLine)[2],
    `  [FAIL] [cls-01] hand-back -- tddux-green -- 0 hand-back(s) found in SKILL.md; floor ${String(greenFloor)}`,
  );
});

test('the report names each hand-back target once, while the floor counts every hand-back phrase', () => {
  const atFloor = { ...shippedHandBack, [skillFile('tddux-green')]: handBackSentences(greenFloor) };
  const merged = {
    ...shippedHandBack,
    [skillFile('tddux-green')]: `${handBackSentences(greenFloor - 2)} At an impasse or on a contradicted expectation, hand back to tddux-red.`,
  };

  assert.deepEqual(
    [handBacks(fixture(atFloor)).map(formatLine)[2], handBacks(fixture(merged)).map(formatLine)[2]],
    [
      '  [PASS] [cls-01] hand-back -- tddux-green -- hands back to [tddux-red]',
      `  [FAIL] [cls-01] hand-back -- tddux-green -- ${String(greenFloor - 1)} hand-back(s) found in SKILL.md; floor ${String(greenFloor)}`,
    ],
  );
});

test('a hand-back slug in capitals is read lowercased and passes', () => {
  assert.equal(
    handBacks(fixture({ ...shippedHandBack, [skillFile('tddux-green')]: handBackSentences(greenFloor, ['TDDUX-RED', 'Tddux-Red', 'tDDUX-rED']) })).map(formatLine)[2],
    '  [PASS] [cls-01] hand-back -- tddux-green -- hands back to [tddux-red]',
  );
});

test('the real tree passes: tddux-green hands back to tddux-red', () => {
  const result = readContext(repoRoot);

  assert.ok(result.ok);
  assert.deepEqual(
    handBacks(result.context)
      .map(formatLine)
      .filter((line) => line.includes('hand-back -- tddux-green')),
    ['  [PASS] [cls-01] hand-back -- tddux-green -- hands back to [tddux-red]'],
  );
});

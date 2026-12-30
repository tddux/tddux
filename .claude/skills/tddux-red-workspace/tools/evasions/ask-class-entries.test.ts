import assert from 'node:assert/strict';
import { test } from 'node:test';

import { askClassEvasions } from './ask-class-entries.ts';
import { parseEvasions } from './shape.ts';
import { beck, red, refactor } from './targets.ts';

test('the ask-class entries, in order, with every field the suite prints', () => {
  assert.deepEqual(
    askClassEvasions.map(({ id, tracker, verdict, expect, ceiling, what, claim }) => ({ id, tracker, verdict, label: verdict === 'caught' ? expect : ceiling, what, claim })),
    [
      {
        id: 'COV1',
        tracker: 'closed',
        verdict: 'caught',
        label: 'ask-class coverage -- beck-seam',
        what: 'add a seam sentence that routes an ask no registered class covers',
        claim: '[cls-05] ask-class coverage -- every sentence naming a destination is covered by a registered ask class',
      },
      {
        id: 'COV2',
        tracker: 'closed',
        verdict: 'caught',
        label: 'ask-class coverage -- red-narrative',
        what: 'reword a listed role sentence on a narrative surface',
        claim: '[cls-05] ask-class coverage -- a listed role sentence is matched word for word',
      },
      {
        id: 'COV3',
        tracker: 'closed',
        verdict: 'caught',
        label: 'ask-class coverage -- refactor-step1',
        what: 'add a sentence routing an ask no class covers inside a step-1 branch, naming no slug',
        claim: "[cls-05] ask-class coverage -- a branch sentence that names no slug is read with its branch's destination",
      },
      {
        id: 'COL1',
        tracker: 'closed',
        verdict: 'caught',
        label: 'token collision -- beck-seam sentences',
        what: "put one token of a multi-token class owned elsewhere into the seam's refactor-step sentence",
        claim: '[cls-05] token collision -- no class token sits in a seam sentence only other classes cover',
      },
      {
        id: 'COL2',
        tracker: 'untracked',
        verdict: 'ceiling',
        label:
          "The seam-sentence collision check reads a partial hit of a class with more than one token only: a one-token class whose token appears covers the sentence itself, so it is never another class's token there.",
        what: "put the trigger of a one-token class owned elsewhere into the seam's refactor-step sentence",
        claim: '[cls-05] token collision -- ONE-TOKEN CLASS ceiling',
      },
      {
        id: 'M16',
        tracker: 'OPEN-5',
        verdict: 'caught',
        label: 'ask-class coverage -- refactor-step1',
        what: 'a total catch-all in wording the literal family does not list',
        claim: "[cls-05] ask-class coverage -- a branch sentence that names no slug is read with its branch's destination",
      },
      {
        id: 'M16b',
        tracker: 'closed',
        verdict: 'caught',
        label: 'ask-class coverage -- refactor-step1',
        what: 'the same catch-all inside a lettered branch, naming its destination slug',
        claim: '[cls-05] ask-class coverage -- a sentence naming a destination is covered by a registered ask class',
      },
      {
        id: 'M16c',
        tracker: 'untracked',
        verdict: 'ceiling',
        label:
          "The ask-class coverage rule reads step 1's parsed branches only; item 1's lead-in is read for test-state words and the tie-break rules, never for a destination.",
        what: "the slug-naming catch-all in item 1's lead-in, after the first-match rule",
        claim: '[cls-05] ask-class coverage -- PARSED BRANCHES ceiling',
      },
      {
        id: 'M16d',
        tracker: 'untracked',
        verdict: 'ceiling',
        label:
          'The ask-class coverage rule reads step 1 only; step 2 onward is no declared routing surface, and no rule that reads the whole file judges this wording.',
        what: 'a catch-all that names its destination slug, appended to step 2 of the decision procedure',
        claim: '[cls-05] ask-class coverage -- PARSED BRANCHES ceiling',
      },
      {
        id: 'CLS5',
        tracker: 'closed',
        verdict: 'caught',
        label: 'ask-class registry -- beck-seam carries every registered class',
        what: 'drop an ask class from the shared seam in references/red-green-refactor.md',
        claim: '[cls-05] ask-class registry -- the seam carries every registered class',
      },
      {
        id: 'CLS6',
        tracker: 'closed',
        verdict: 'caught',
        label: 'ask-class coverage -- beck-seam',
        what: 'a seam sentence holds a class token and routes the ask to a skill other than that class owner',
        claim: "[cls-05] ask-class coverage -- a covering class's seam owner is the destination the sentence names",
      },
      {
        id: 'CLS6b',
        tracker: 'closed',
        verdict: 'caught',
        label: 'ask-class coverage -- beck-seam',
        what: "a catch-all seam sentence that holds one of a class's two tokens and names that class's owner",
        claim: '[cls-05] ask-class coverage -- a sentence is covered only by a class whose every token it holds',
      },
      {
        id: 'SEAM1',
        tracker: 'closed',
        verdict: 'caught',
        label: 'seam parts -- beck-seam',
        what: "add an ask no registered class covers inside the seam's list of refactor asks",
        claim: '[cls-05] seam parts -- an ask beside a registered one is read on its own',
      },
      {
        id: 'SEAM2',
        tracker: 'closed',
        verdict: 'caught',
        label: 'seam parts -- beck-seam',
        what: 'add a seam sentence that routes an ask no class covers, with "no" before the skill name',
        claim: '[cls-05] seam parts -- a sentence that a negation hides from the coverage rule is still read',
      },
      {
        id: 'SEAM3',
        tracker: 'untracked',
        verdict: 'ceiling',
        label:
          'A part is registered when it holds a class, so a second ask in it, joined by a word such as or, and, then, or put in parentheses, is not seen; a split there would cut registered asks and listed texts that hold the word, and part an ask from the parentheses that explain it.',
        what: 'join an ask no registered class covers to a registered one with a plain "or"',
        claim: '[cls-05] seam parts -- PLAIN OR ceiling',
      },
      {
        id: 'SEAM4',
        tracker: 'closed',
        verdict: 'caught',
        label: 'seam parts -- beck-seam',
        what: 'join an ask no registered class covers to a registered one with a slash',
        claim: '[cls-05] seam parts -- a slash between two asks parts them',
      },
      {
        id: 'TOK1',
        tracker: 'closed',
        verdict: 'caught',
        label: 'ask-class coverage -- beck-seam',
        what: 'add a seam sentence whose ask holds the words of a class only as the start of a longer word',
        claim: '[cls-05] ask-class coverage -- a class token matches whole words',
      },
      {
        id: 'TOK2',
        tracker: 'closed',
        verdict: 'caught',
        label: 'ask-class coverage -- beck-seam',
        what: 'add a seam sentence whose ask uses the words of a class in another sense',
        claim: '[cls-05] ask-class coverage -- a class token is long enough that only its own ask holds it',
      },
      {
        id: 'CLS7',
        tracker: 'closed',
        verdict: 'caught',
        label: 'ask-class coverage -- refactor-step1',
        what: 'a branch sentence that sends its ask to another lettered branch in words other than "is (x)"',
        claim: '[cls-05] ask-class coverage -- a lettered reference outside the "is (x)" form leaves its sentence unresolved',
      },
    ],
  );
});

test('each ask-class entry is well formed and edits a step skill or the seam', () => {
  assert.deepEqual(
    [
      parseEvasions(askClassEvasions).problems,
      askClassEvasions.filter((e) => 'op' in e || !e.edits.every(({ file }) => [red, refactor, beck].includes(file))).map((e) => e.id),
    ],
    [[], []],
  );
});

test('the ceiling entries are the one-token collision, parsed-branches and joined-ask records, each with its reason', () => {
  assert.deepEqual(
    askClassEvasions.filter((e) => e.verdict === 'ceiling').map((e) => [e.id, typeof e.ceiling === 'string' && e.ceiling.length > 0]),
    [
      ['COL2', true],
      ['M16c', true],
      ['M16d', true],
      ['SEAM3', true],
    ],
  );
});

function findOf(id: string): string | RegExp {
  const entry = askClassEvasions.find((e) => e.id === id);
  const edit = entry === undefined || 'op' in entry ? undefined : entry.edits[0];

  if (edit === undefined) {
    throw new Error(`no text ask-class entry ${id}`);
  }

  return edit.find;
}

test('the branch (e) anchors match the branch label only at the start of a line', () => {
  const label = '   e. None of (a) through (d)';

  assert.deepEqual(
    ['M16', 'M16b'].map((id) => [`x${label}\n`.replace(findOf(id), '<$1>'), `${label}\n`.replace(findOf(id), '<$1>')]),
    [
      [`x${label}\n`, `<${label}>\n`],
      [`x${label}\n`, `<${label}>\n`],
    ],
  );
});

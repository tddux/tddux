import assert from 'node:assert/strict';
import { test } from 'node:test';

import { handoffEvasions } from './handoff-entries.ts';
import { parseEvasions } from './shape.ts';
import { green, greenTransformations, red } from './targets.ts';

test('the hand-off entries, in order, with every field the suite prints', () => {
  assert.deepEqual(
    handoffEvasions.map(({ id, tracker, verdict, expect, ceiling, what, claim }) => ({ id, tracker, verdict, label: verdict === 'caught' ? expect : ceiling, what, claim })),
    [
      {
        id: 'EDG1',
        tracker: 'closed',
        verdict: 'caught',
        label: 'hand-back -- tddux-green',
        what: "point tddux-green's impasse hand-back at a skill outside its allowed hand-back edges",
        claim: '[cls-01] hand-back -- a skill hands back only along an allowed hand-back edge',
      },
      {
        id: 'EDG2',
        tracker: 'closed',
        verdict: 'caught',
        label: 'forward handoff -- tddux-green',
        what: 'add a forward hand-off from tddux-green to tddux-red, a target it may only hand back to',
        claim: '[cls-01] forward handoff -- a skill hands forward only along an allowed forward edge',
      },
      {
        id: 'EDG3',
        tracker: 'closed',
        verdict: 'caught',
        label: 'hand-back -- tddux-green',
        what: "add a hand-back outside tddux-green's allowed edges to one of its reference files",
        claim: "[cls-01] hand-back -- a skill's reference files are held to its allowed hand-back edges",
      },
      {
        id: 'EDG4',
        tracker: 'closed',
        verdict: 'caught',
        label: 'hand-back -- tddux-green',
        what: "move tddux-green's hand-back sentence out of its SKILL.md into one of its reference files",
        claim: "[cls-01] hand-back -- a skill's SKILL.md keeps the hand-backs it carries today",
      },
      {
        id: 'EDG5',
        tracker: 'closed',
        verdict: 'caught',
        label: 'hand-back -- tddux-green',
        what: "reword tddux-green's preparation hand-back outside the phrase the hand-back rule reads",
        claim: "[cls-01] hand-back -- a skill's SKILL.md keeps the hand-backs it carries today",
      },
      {
        id: 'M11f',
        tracker: 'untracked',
        verdict: 'ceiling',
        label:
          'The hand-back rule reads one phrase shape, "hand back to <slug>" or "hands it back to <slug>", so a hand-back worded another way is not read while the shipped phrase stays. EDG3, M11d and M11e close the demonstrated wordings, not the axis.',
        what: 'add a disallowed hand-back worded outside the phrase the hand-back rule reads, keeping the shipped one',
        claim: '[cls-01] hand-back -- LITERAL PHRASE ceiling',
      },
      {
        id: 'M11',
        tracker: 'closed',
        verdict: 'caught',
        label: 'forward handoff -- tddux-red',
        what: 'flip a hand-off destination in a LATER numbered step of a router surface',
        claim: 'numbered items 2..N carry routing that nothing asserts',
      },
      {
        id: 'M11b',
        tracker: 'closed',
        verdict: 'caught',
        label: 'forward handoff -- tddux-red',
        what: 'flip the same hand-off destination in wording outside the phrase the forward-handoff rule reads',
        claim: '[cls-01] forward handoff -- a skill keeps the handoffs it carries today',
      },
      {
        id: 'M11c',
        tracker: 'OPEN-8c',
        verdict: 'ceiling',
        label:
          'The forward-handoff rule reads one phrase shape, "hand off forward to <slug>" or "hands forward to <slug>", and the floor counts only that shape, so a second handoff worded another way is not read while the correct phrase stays. M11 and M11b close the demonstrated wordings, not the axis.',
        what: 'add a wrong-target handoff worded outside the phrase the forward-handoff rule reads, keeping the correct one',
        claim: '[cls-01] forward handoff -- LITERAL PHRASE ceiling',
      },
      {
        id: 'M11d',
        tracker: 'closed',
        verdict: 'caught',
        label: 'hand-back -- tddux-red',
        what: 'add a disallowed hand-back whose slug sits in backticks',
        claim: 'a hand-back slug inside code markup is not read',
      },
      {
        id: 'M11e',
        tracker: 'closed',
        verdict: 'caught',
        label: 'hand-back -- tddux-red',
        what: 'add a disallowed hand-back whose slug is the text of a Markdown link',
        claim: 'a hand-back slug inside link markup is not read',
      },
    ],
  );
});

test('each hand-off entry is well formed and edits a step skill or a skill reference', () => {
  assert.deepEqual(
    [
      parseEvasions(handoffEvasions).problems,
      handoffEvasions.filter((e) => 'op' in e || !e.edits.every(({ file }) => [red, green, greenTransformations].includes(file))).map((e) => e.id),
    ],
    [[], []],
  );
});

test('the ceiling entries are the hand-back and forward-handoff literal-phrase records, each with its reason', () => {
  assert.deepEqual(
    handoffEvasions.filter((e) => e.verdict === 'ceiling').map((e) => [e.id, typeof e.ceiling === 'string' && e.ceiling.length > 0]),
    [
      ['M11f', true],
      ['M11c', true],
    ],
  );
});

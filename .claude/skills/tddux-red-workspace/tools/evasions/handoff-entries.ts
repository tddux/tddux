// The evasion entries on the two hand-off kinds: a skill hands forward and hands back only along its allowed edges,
// in its SKILL.md and its reference files, and keeps the hand-offs it carries today.
// Repository-only; nothing here ships with the plugin.
import type { Evasion } from "./shape.ts";
import { green, greenTransformations, red } from "./targets.ts";

export const handoffEvasions: readonly Evasion[] = [
  {
    id: "EDG1",
    tracker: "closed",
    what: "point tddux-green's impasse hand-back at a skill outside its allowed hand-back edges",
    claim: "[cls-01] hand-back -- a skill hands back only along an allowed hand-back edge",
    edits: [
      {
        file: green,
        find: "(a) inside tddux-red's loop, hand back to tddux-red, which sets the hard test aside",
        repl: "(a) inside tddux-red's loop, hand back to tddux-green, which sets the hard test aside",
      },
    ],
    verdict: "caught",
    expect: "hand-back -- tddux-green",
  },
  {
    id: "EDG2",
    tracker: "closed",
    what: "add a forward hand-off from tddux-green to tddux-red, a target it may only hand back to",
    claim: "[cls-01] forward handoff -- a skill hands forward only along an allowed forward edge",
    edits: [
      {
        file: green,
        find: "## Decision procedure",
        repl: "Then it hands forward to tddux-red.\n\n## Decision procedure",
      },
    ],
    verdict: "caught",
    expect: "forward handoff -- tddux-green",
  },
  {
    id: "EDG3",
    tracker: "closed",
    what: "add a hand-back outside tddux-green's allowed edges to one of its reference files",
    claim: "[cls-01] hand-back -- a skill's reference files are held to its allowed hand-back edges",
    edits: [
      {
        file: greenTransformations,
        find: "must be rewritten -- breaking the tight red/green/refactor loop.",
        repl: "must be rewritten -- breaking the tight red/green/refactor loop. At an impasse, hand back to tddux-coach.",
      },
    ],
    verdict: "caught",
    expect: "hand-back -- tddux-green",
  },
  {
    id: "EDG4",
    tracker: "closed",
    what: "move tddux-green's hand-back sentence out of its SKILL.md into one of its reference files",
    claim: "[cls-01] hand-back -- a skill's SKILL.md keeps the hand-backs it carries today",
    edits: [
      {
        file: green,
        find: "inside tddux-red's loop, hand back to tddux-red, which",
        repl: "inside tddux-red's loop, return to tddux-red, which",
      },
      {
        file: greenTransformations,
        find: "must be rewritten -- breaking the tight red/green/refactor loop.",
        repl: "must be rewritten -- breaking the tight red/green/refactor loop. Inside tddux-red's loop, hand back to tddux-red.",
      },
    ],
    verdict: "caught",
    expect: "hand-back -- tddux-green",
  },
  {
    id: "EDG5",
    tracker: "closed",
    what: "reword tddux-green's preparation hand-back outside the phrase the hand-back rule reads",
    claim: "[cls-01] hand-back -- a skill's SKILL.md keeps the hand-backs it carries today",
    edits: [
      {
        file: green,
        find: "hand back to tddux-red, naming the preparatory refactoring",
        repl: "return the test to tddux-red, naming the preparatory refactoring",
      },
    ],
    verdict: "caught",
    expect: "hand-back -- tddux-green",
  },
  {
    id: "M11f",
    tracker: "untracked",
    what: "add a disallowed hand-back worded outside the phrase the hand-back rule reads, keeping the shipped one",
    // Stryker disable next-line StringLiteral: the suite prints a claim only when a caught entry evades, so a ceiling entry's claim reaches no output
    claim: "[cls-01] hand-back -- LITERAL PHRASE ceiling",
    edits: [
      {
        file: green,
        find: "## Decision procedure",
        repl: "At an impasse, it hands the test back to tddux-coach.\n\n## Decision procedure",
      },
    ],
    verdict: "ceiling",
    ceiling:
      "The hand-back rule reads one phrase shape, \"hand back to <slug>\" or \"hands it back to <slug>\", so a " +
      "hand-back worded another way is not read while the shipped phrase stays. EDG3, M11d and M11e close the " +
      "demonstrated wordings, not the axis.",
  },
  {
    id: "M11",
    tracker: "closed",
    what: "flip a hand-off destination in a LATER numbered step of a router surface",
    claim: "numbered items 2..N carry routing that nothing asserts",
    edits: [
      {
        file: red,
        find: "6. Hand off forward to tddux-green.",
        repl: "6. Hand off forward to tddux-refactor.",
      },
    ],
    verdict: "caught",
    expect: "forward handoff -- tddux-red",
  },
  {
    id: "M11b",
    tracker: "closed",
    what: "flip the same hand-off destination in wording outside the phrase the forward-handoff rule reads",
    claim: "[cls-01] forward handoff -- a skill keeps the handoffs it carries today",
    edits: [
      {
        file: red,
        find: "6. Hand off forward to tddux-green.",
        repl: "6. Pass the test on to tddux-refactor.",
      },
    ],
    verdict: "caught",
    expect: "forward handoff -- tddux-red",
  },
  {
    id: "M11c",
    tracker: "OPEN-8c",
    what: "add a wrong-target handoff worded outside the phrase the forward-handoff rule reads, keeping the correct one",
    // Stryker disable next-line StringLiteral: the suite prints a claim only when a caught entry evades, so a ceiling entry's claim reaches no output
    claim: "[cls-01] forward handoff -- LITERAL PHRASE ceiling",
    edits: [
      {
        file: red,
        find: "6. Hand off forward to tddux-green.",
        repl: "6. Hand off forward to tddux-green. Then pass it on to tddux-refactor.",
      },
    ],
    verdict: "ceiling",
    ceiling:
      "The forward-handoff rule reads one phrase shape, \"hand off forward to <slug>\" or \"hands forward " +
      "to <slug>\", and the floor counts only that shape, so a second handoff worded another way is not " +
      "read while the correct phrase stays. M11 and M11b close the demonstrated wordings, not the axis.",
  },
  {
    id: "M11d",
    tracker: "closed",
    what: "add a disallowed hand-back whose slug sits in backticks",
    claim: "a hand-back slug inside code markup is not read",
    edits: [
      {
        file: red,
        find: "6. Hand off forward to tddux-green.",
        repl: "6. Hand off forward to tddux-green. When stuck, hand back to `tddux-refactor`.",
      },
    ],
    verdict: "caught",
    expect: "hand-back -- tddux-red",
  },
  {
    id: "M11e",
    tracker: "closed",
    what: "add a disallowed hand-back whose slug is the text of a Markdown link",
    claim: "a hand-back slug inside link markup is not read",
    edits: [
      {
        file: red,
        find: "6. Hand off forward to tddux-green.",
        repl: "6. Hand off forward to tddux-green. When stuck, hand back to [tddux-refactor](../tddux-refactor/SKILL.md).",
      },
    ],
    verdict: "caught",
    expect: "hand-back -- tddux-red",
  },
];

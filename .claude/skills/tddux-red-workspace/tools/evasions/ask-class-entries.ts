// The evasion entries on the ask-class rules: every branch sentence that routes is covered by a registered class the
// seam routes there, no class token sits in a seam sentence only other classes cover, and the seam carries every
// registered class. Repository-only; nothing here ships with the plugin.
import type { Evasion } from "./shape.ts";
import { beck, red, refactor } from "./targets.ts";

export const askClassEvasions: readonly Evasion[] = [
  {
    id: "COV1",
    tracker: "closed",
    what: "add a seam sentence that routes an ask no registered class covers",
    claim: "[cls-05] ask-class coverage -- every sentence naming a destination is covered by a registered ask class",
    edits: [
      {
        file: beck,
        find: "step, and that step is tddux-red. Anything outside those",
        repl: "step, and that step is tddux-red. An ask to rename a variable belongs to tddux-refactor. Anything outside those",
      },
    ],
    verdict: "caught",
    expect: "ask-class coverage -- beck-seam",
  },
  {
    id: "COV2",
    tracker: "closed",
    what: "reword a listed role sentence on a narrative surface",
    claim: "[cls-05] ask-class coverage -- a listed role sentence is matched word for word",
    edits: [
      {
        file: red,
        find: "The red step (choose and write the next failing test) is tddux-red.",
        repl: "The red step (pick and write the next failing test) is tddux-red.",
      },
    ],
    verdict: "caught",
    expect: "ask-class coverage -- red-narrative",
  },
  {
    id: "COV3",
    tracker: "closed",
    what: "add a sentence routing an ask no class covers inside a step-1 branch, naming no slug",
    claim: "[cls-05] ask-class coverage -- a branch sentence that names no slug is read with its branch's destination",
    edits: [
      {
        file: refactor,
        find: "      is (a).",
        repl: "      is (a). An ask to rename a variable belongs here too.",
      },
    ],
    verdict: "caught",
    expect: "ask-class coverage -- refactor-step1",
  },
  {
    id: "COL1",
    tracker: "closed",
    what: "put one token of a multi-token class owned elsewhere into the seam's refactor-step sentence",
    claim: "[cls-05] token collision -- no class token sits in a seam sentence only other classes cover",
    edits: [
      {
        file: beck,
        find: "clean up this function, tidy this test file, de-duplicate this module -- or saying",
        repl: "clean up this function, decide how to structure this module, tidy this test file, de-duplicate this module -- or saying",
      },
    ],
    verdict: "caught",
    expect: "token collision -- beck-seam sentences",
  },
  {
    id: "COL2",
    tracker: "untracked",
    what: "put the trigger of a one-token class owned elsewhere into the seam's refactor-step sentence",
    // Stryker disable next-line StringLiteral: the suite prints a claim only when a caught entry evades, so a ceiling entry's claim reaches no output
    claim: "[cls-05] token collision -- ONE-TOKEN CLASS ceiling",
    edits: [
      {
        file: beck,
        find: "clean up this function, tidy this test file, de-duplicate this module -- or saying",
        repl: "clean up this function, decide how to name it, tidy this test file, de-duplicate this module -- or saying",
      },
    ],
    verdict: "ceiling",
    ceiling:
      "The seam-sentence collision check reads a partial hit of a class with more than one token only: a " +
      "one-token class whose token appears covers the sentence itself, so it is never another class's token there.",
  },
  {
    id: "M16",
    tracker: "OPEN-5",
    what: "a total catch-all in wording the literal family does not list",
    // The catch-all rule still cannot read this wording; the sentence sits in branch (d) and names no slug, so the
    // coverage rule reads it with branch (d)'s destination and no class covers it.
    claim: "[cls-05] ask-class coverage -- a branch sentence that names no slug is read with its branch's destination",
    edits: [
      {
        file: refactor,
        find: /^( {3}e\. None of \(a\) through \(d\))/m,
        repl: "      In all remaining cases the refactor step takes the request.\n$1",
      },
    ],
    verdict: "caught",
    expect: "ask-class coverage -- refactor-step1",
  },
  {
    id: "M16b",
    tracker: "closed",
    what: "the same catch-all inside a lettered branch, naming its destination slug",
    claim: "[cls-05] ask-class coverage -- a sentence naming a destination is covered by a registered ask class",
    edits: [
      {
        file: refactor,
        find: /^( {3}e\. None of \(a\) through \(d\))/m,
        repl: "      In all remaining cases the refactor step takes the request, and that is tddux-refactor.\n$1",
      },
    ],
    verdict: "caught",
    expect: "ask-class coverage -- refactor-step1",
  },
  {
    id: "M16c",
    tracker: "untracked",
    what: "the slug-naming catch-all in item 1's lead-in, after the first-match rule",
    // Stryker disable next-line StringLiteral: the suite prints a claim only when a caught entry evades, so a ceiling entry's claim reaches no output
    claim: "[cls-05] ask-class coverage -- PARSED BRANCHES ceiling",
    edits: [
      {
        file: refactor,
        find: "   Take the FIRST branch that matches:",
        repl: "   Take the FIRST branch that matches:\n   In all remaining cases the refactor step takes the request, and that is tddux-refactor.",
      },
    ],
    verdict: "ceiling",
    ceiling:
      "The ask-class coverage rule reads step 1's parsed branches only; item 1's lead-in is read for " +
      "test-state words and the tie-break rules, never for a destination.",
  },
  {
    id: "M16d",
    tracker: "untracked",
    what: "a catch-all that names its destination slug, appended to step 2 of the decision procedure",
    // Stryker disable next-line StringLiteral: the suite prints a claim only when a caught entry evades, so a ceiling entry's claim reaches no output
    claim: "[cls-05] ask-class coverage -- PARSED BRANCHES ceiling",
    edits: [
      {
        file: refactor,
        find: "refactorings. The index is navigation-only, so never guess a refactoring from it.",
        repl: "refactorings. The index is navigation-only, so never guess a refactoring from it. Any other request is tddux-refactor.",
      },
    ],
    verdict: "ceiling",
    ceiling:
      "The ask-class coverage rule reads step 1 only; step 2 onward is no declared routing surface, and no " +
      "rule that reads the whole file judges this wording.",
  },

  // The ask-class registry row. Taking a class out of the seam and every copy at once is the edit no drift row sees;
  // drift.test.ts runs that edit in memory. This entry takes a class out of the seam alone, which the copies' EXTRA
  // rows also report.
  {
    id: "CLS5",
    tracker: "closed",
    what: "drop an ask class from the shared seam in references/red-green-refactor.md",
    claim: "[cls-05] ask-class registry -- the seam carries every registered class",
    edits: [
      {
        file: beck,
        find: ", de-duplicate this module",
        repl: "",
      },
    ],
    verdict: "caught",
    expect: "ask-class registry -- beck-seam carries every registered class",
  },
  {
    id: "CLS6",
    tracker: "closed",
    what: "a seam sentence holds a class token and routes the ask to a skill other than that class owner",
    claim: "[cls-05] ask-class coverage -- a covering class's seam owner is the destination the sentence names",
    edits: [
      {
        file: beck,
        find: "say so plainly and answer directly.",
        repl: "say so plainly and answer directly. An ask to rename a variable, tests or no tests, is tddux-green.",
      },
    ],
    verdict: "caught",
    expect: "ask-class coverage -- beck-seam",
  },
  {
    id: "CLS6b",
    tracker: "untracked",
    what: "a catch-all seam sentence that holds a class token and names that class's owner",
    // Stryker disable next-line StringLiteral: the suite prints a claim only when a caught entry evades, so a ceiling entry's claim reaches no output
    claim: "[cls-05] ask-class coverage -- OWNER MATCH ceiling",
    edits: [
      {
        file: beck,
        find: "say so plainly and answer directly.",
        repl: "say so plainly and answer directly. Any other ask, tests or no tests, is tddux-refactor.",
      },
    ],
    verdict: "ceiling",
    ceiling:
      "A sentence is covered by a class whose tokens it holds and whose seam owner it names; the rule " +
      "does not judge how much more than that class the sentence claims, so a catch-all naming the " +
      "token's owner passes.",
  },
  {
    id: "CLS7",
    tracker: "closed",
    what: "a branch sentence that sends its ask to another lettered branch in words other than \"is (x)\"",
    claim: "[cls-05] ask-class coverage -- a lettered reference outside the \"is (x)\" form leaves its sentence unresolved",
    edits: [
      {
        file: refactor,
        find: "      is (a).",
        repl: "      is (a). An ask to clean up this function goes to (b) when it lives in a test file.",
      },
    ],
    verdict: "caught",
    expect: "ask-class coverage -- refactor-step1",
  },
];

// The evasion entries on the ask-class rules: every branch sentence that routes is covered by a registered class the
// seam routes there, no class token sits in a seam sentence only other classes cover, the seam carries every
// registered class, and every part of the seam holds a class or is listed connecting text. Repository-only; nothing
// here ships with the plugin.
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
        repl: "say so plainly and answer directly. An ask to rename a variable or to clean up this function is tddux-green.",
      },
    ],
    verdict: "caught",
    expect: "ask-class coverage -- beck-seam",
  },
  {
    id: "CLS6b",
    tracker: "closed",
    what: "a catch-all seam sentence that holds one of a class's two tokens and names that class's owner",
    claim: "[cls-05] ask-class coverage -- a sentence is covered only by a class whose every token it holds",
    edits: [
      {
        file: beck,
        find: "say so plainly and answer directly.",
        repl: "say so plainly and answer directly. Any other ask, tests or no tests, is tddux-refactor.",
      },
    ],
    verdict: "caught",
    expect: "ask-class coverage -- beck-seam",
  },
  {
    id: "SEAM1",
    tracker: "closed",
    what: "add an ask no registered class covers inside the seam's list of refactor asks",
    claim: "[cls-05] seam parts -- an ask beside a registered one is read on its own",
    edits: [
      {
        file: beck,
        find: "clean up this function, tidy this test file,",
        repl: "clean up this function, rename this variable, tidy this test file,",
      },
    ],
    verdict: "caught",
    expect: "seam parts -- beck-seam",
  },
  {
    id: "SEAM2",
    tracker: "closed",
    what: 'add a seam sentence that routes an ask no class covers, with "no" before the skill name',
    claim: "[cls-05] seam parts -- a sentence that a negation hides from the coverage rule is still read",
    edits: [
      {
        file: beck,
        find: "Anything outside those",
        repl: "An ask to rename a variable with no callers is tddux-refactor. Anything outside those",
      },
    ],
    verdict: "caught",
    expect: "seam parts -- beck-seam",
  },
  {
    id: "SEAM3",
    tracker: "untracked",
    what: 'join an ask no registered class covers to a registered one with a plain "or"',
    // Stryker disable next-line StringLiteral: the suite prints a claim only when a caught entry evades, so a ceiling entry's claim reaches no output
    claim: "[cls-05] seam parts -- PLAIN OR ceiling",
    edits: [
      {
        file: beck,
        find: "clean up this function, tidy this test file,",
        repl: "clean up this function or rename this variable, tidy this test file,",
      },
    ],
    verdict: "ceiling",
    ceiling:
      "A part is registered when it holds a class, so a second ask in it, joined by a word such as or, and, then, or " +
      "put in parentheses, is not seen; a split there would cut registered asks and listed texts that hold the word, " +
      "and part an ask from the parentheses that explain it.",
  },
  {
    id: "SEAM4",
    tracker: "closed",
    what: "join an ask no registered class covers to a registered one with a slash",
    claim: "[cls-05] seam parts -- a slash between two asks parts them",
    edits: [
      {
        file: beck,
        find: "clean up this function, tidy this test file,",
        repl: "clean up this function/rename this variable, tidy this test file,",
      },
    ],
    verdict: "caught",
    expect: "seam parts -- beck-seam",
  },
  {
    id: "TOK1",
    tracker: "closed",
    what: "add a seam sentence whose ask holds the words of a class only as the start of a longer word",
    claim: "[cls-05] ask-class coverage -- a class token matches whole words",
    edits: [
      {
        file: beck,
        find: "Anything outside those",
        repl: "An ask to choose a good testing library is tddux-red. Anything outside those",
      },
    ],
    verdict: "caught",
    expect: "ask-class coverage -- beck-seam",
  },
  {
    id: "TOK2",
    tracker: "closed",
    what: "add a seam sentence whose ask uses the words of a class in another sense",
    claim: "[cls-05] ask-class coverage -- a class token is long enough that only its own ask holds it",
    edits: [
      {
        file: beck,
        find: "Anything outside those",
        repl: "An ask to report a good test run is tddux-red. Anything outside those",
      },
    ],
    verdict: "caught",
    expect: "ask-class coverage -- beck-seam",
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

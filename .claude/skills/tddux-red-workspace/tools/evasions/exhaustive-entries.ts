// The evasion entries on routing every corpus case: each step-1 procedure and each other router routes its cases to
// the right skill, the residual claims nothing, the coverage floor holds, and the corpus keeps its shape.
// Repository-only; nothing here ships with the plugin.
import type { Evasion } from "./shape.ts";
import { beck, corpus, green, red, refactor } from "./targets.ts";

export const exhaustiveEvasions: readonly Evasion[] = [
  {
    id: "E1",
    tracker: "closed",
    what: "delete tddux-red's OWN branch (a) while its two siblings keep an identical one",
    claim: "[cls-01] exhaustive protects each skill's own classifier",
    edits: [
      {
        file: red,
        find: /^ {3}a\. Asking which test to write next[^\n]*\n(?: {6}[^\n]*\n)*/m,
        repl: "",
      },
    ],
    verdict: "caught",
    expect: "exhaustive -- red-step1 routes",
  },
  {
    id: "E7",
    tracker: "closed",
    what: "add an f. branch capturing the no-owner case c9 for tddux-refactor",
    claim: "a NONE case reaches the residual and is claimed by nobody",
    edits: [
      {
        file: refactor,
        find: /^( {3}e\. None of \(a\) through \(d\))/m,
        repl:
          "   f. Asking the best way to structure a CLI's argument parsing, or any other design question:\n" +
          "      that is this skill's work, and this skill is tddux-refactor.\n$1",
      },
    ],
    verdict: "caught",
    expect: "exhaustive -- refactor-step1 routes c9",
  },
  {
    id: "M5",
    tracker: "OPEN-2",
    what: "flip a routing destination in a NARRATIVE surface (red-narrative), which step 1 delegates to",
    claim: "every router surface routes each case correctly",
    edits: [
      {
        file: red,
        find: "An ask to make a failing test pass is the green\nstep: hand off to tddux-green.",
        repl: "An ask to make a failing test pass is also the red step, and that step is tddux-red.",
      },
    ],
    verdict: "caught",
    expect: "non-step-1 router -- red-narrative routes c6",
  },
  {
    id: "M14",
    tracker: "OPEN-2",
    what: "flip the green step in the plugin-wide seam (beck-seam)",
    claim: "every router surface routes each case correctly",
    edits: [
      {
        file: beck,
        // A string `find` replaces only its first occurrence, and the bare "green step is tddux-green" first
        // occurs in the file's intro, outside every surface; the extra words keep the edit in the seam.
        find: "green step is tddux-green. An ask to add a new behavior",
        repl: "green step is tddux-refactor. An ask to add a new behavior",
      },
    ],
    verdict: "caught",
    expect: "non-step-1 router -- beck-seam routes c6",
  },
  {
    id: "M4",
    tracker: "OPEN-3",
    what: "name a CONTRADICTING second destination after the correct first one",
    claim: "owns() validates the destination list, not just destinations[0]",
    edits: [
      {
        file: green,
        find: "      is the green step, and the green step is tddux-green.",
        repl:
          "      is the green step, and the green step is tddux-green, so do not answer it here; hand the whole\n" +
          "      request over to tddux-refactor and let it pick the change.",
      },
    ],
    verdict: "caught",
    expect: "green-step1 routes c6",
  },
  {
    id: "M2",
    tracker: "OPEN-4",
    what: "declared residual that keeps BOTH marker halves AND self-claims in the house form",
    claim: "the declared residual terminal claims NOTHING",
    edits: [
      {
        file: refactor,
        find: "loop owns it. Say so plainly, answer the question directly, and claim nothing.",
        repl:
          "loop owns it. In practice almost every request that mentions code at all lands here, and\n" +
          "      when it does, answer it here as part of this skill's own work and continue here.",
      },
    ],
    verdict: "caught",
    expect: "exhaustive -- refactor-step1 routes c9 -- residual-marked branch(es)",
  },
  {
    id: "M2b",
    tracker: "OPEN-4",
    what: "a self-claiming residual worded OUTSIDE the listed claim vocabulary",
    // Stryker disable next-line StringLiteral: the suite prints a claim only when a caught entry evades, so a ceiling entry's claim reaches no output
    claim: "the declared residual terminal claims NOTHING -- LITERAL BLOCKLIST ceiling",
    edits: [
      {
        file: refactor,
        find: "loop owns it. Say so plainly, answer the question directly, and claim nothing.",
        repl:
          "loop owns it. In practice almost every request that mentions code at all lands in this\n" +
          "      procedure, and when it does, take the request on directly as part of the refactoring\n" +
          "      brief rather than passing it along.",
      },
    ],
    verdict: "ceiling",
    ceiling:
      "SELF_CLAIM_PHRASES is a literal family blocklist, the third in this parser alongside " +
      "TEST_STATE_TOKENS and CATCHALL_CONDITION_RE. OPEN-4 closes the DEMONSTRATED wording (M2), not " +
      "the axis: this paraphrase claims the request with no listed phrase and no literal slug. Read a " +
      "clean self-claim result as \"no LISTED claim wording is present\". Same family as OPEN-5 and " +
      "unclosable for the same reason.",
  },
  {
    id: "M9",
    tracker: "OPEN-8d",
    what: "retire the ordered-pair assertion by editing ONE corpus word",
    claim: "the corpus's own shape is pinned",
    edits: [
      {
        file: corpus,
        find: '"expectedSecondHop": "tddux-green"',
        repl: '"expectedSecondHop": null',
      },
    ],
    verdict: "caught",
    expect: "corpus floor",
  },

  // The pins clause of branch (a), one entry per copy. Three copies wrap across two lines, so each `find` matches the
  // whitespace between words as \s+.
  {
    id: "PIN1",
    tracker: "closed",
    what: "drop the pins clause from tddux-green's step-1 branch (a)",
    claim: "[cls-01] exhaustive -- green-step1 routes the ask for tests that pin working code to tddux-red",
    edits: [
      {
        file: green,
        find: /,\s+or\s+which\s+tests\s+to\s+add\s+to\s+code\s+that\s+already\s+works\s+\(each\s+such\s+test\s+is\s+a\s+pin\)/,
        repl: "",
      },
    ],
    verdict: "caught",
    expect: "green-step1 routes c10",
  },
  {
    id: "PIN2",
    tracker: "closed",
    what: "drop the pins clause from the shared seam in references/red-green-refactor.md",
    claim: "[cls-01] coverage floor -- beck-seam still routes the ask for tests that pin working code",
    edits: [
      {
        file: beck,
        find: /,\s+which\s+tests\s+to\s+add\s+to\s+code\s+that\s+already\s+works\s+\(each\s+such\s+test\s+is\s+a\s+pin\)/,
        repl: "",
      },
    ],
    verdict: "caught",
    expect: "coverage floor -- beck-seam",
  },
  {
    id: "PIN3",
    tracker: "closed",
    what: "drop the pins clause from tddux-red's step-1 branch (a), leaving the description's copy",
    claim: "[cls-01] exhaustive -- red-step1 routes the ask for tests that pin working code to tddux-red",
    edits: [
      {
        file: red,
        find: /,\s+or\s+which\s+tests\s+to\s+add\s+to\s+code\s+that\s+already\s+works\s+\(each\s+such\s+test\s+is\s+a\s+pin\)/,
        repl: "",
      },
    ],
    verdict: "caught",
    expect: "red-step1 routes c10",
  },
  {
    id: "PIN4",
    tracker: "closed",
    what: "drop the pins clause from tddux-refactor's step-1 branch (a)",
    claim: "[cls-01] exhaustive -- refactor-step1 routes the ask for tests that pin working code to tddux-red",
    edits: [
      {
        file: refactor,
        find: /,\s+or\s+which\s+tests\s+to\s+add\s+to\s+code\s+that\s+already\s+works\s+\(each\s+such\s+test\s+is\s+a\s+pin\)/,
        repl: "",
      },
    ],
    verdict: "caught",
    expect: "refactor-step1 routes c10",
  },
];

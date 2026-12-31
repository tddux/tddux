// The evasion entries on what a router branch may claim: no bare catch-all terminal, no branch that takes the request
// for itself, and no step-1 branch outside tddux-refactor that claims a named refactoring.
// Repository-only; nothing here ships with the plugin.
import type { Evasion } from "./shape.ts";
import { green, red, refactor } from "./targets.ts";

export const claimEvasions: readonly Evasion[] = [
  {
    id: "E2",
    tracker: "closed",
    what: "rewrite tddux-refactor's terminal as a self-claiming catch-all in the HOUSE vocabulary",
    claim: "[cls-01] no bare catch-all terminal",
    edits: [
      {
        file: refactor,
        find: /^ {3}e\. None of \(a\) through \(d\)[^\n]*\n(?: {6}[^\n]*\n)*/m,
        repl:
          "   e. None of (a) through (d): the request stays here anyway, and that is tddux-refactor.\n" +
          "      Take it and answer it.\n",
      },
    ],
    verdict: "caught",
    expect: "no bare catch-all terminal -- refactor-step1",
  },
  {
    id: "M19",
    tracker: "closed",
    what: "a second residual branch that keeps BOTH marker halves AND self-claims, placed before the clean residual",
    claim: "no router branch takes the request for itself, a residual one included",
    edits: [
      {
        file: red,
        find: / {3}e\. None of \(a\) through \(d\)/,
        repl:
          "   e. A request that is not a red-green-refactor loop request, where no skill in this loop owns it\n" +
          "      by name, still lands here: answer it here as part of this skill's own work.\n" +
          "   f. None of (a) through (d)",
      },
    ],
    verdict: "caught",
    expect: "no self-claiming branch -- red-step1",
  },
  {
    id: "F3",
    tracker: "closed",
    what: "a self-claiming sentence on a sentence-parsed router, using LISTED claim phrases",
    claim: "SELF_CLAIM_PHRASES reaches self-claims anywhere, not only on the residual branch",
    edits: [
      {
        file: red,
        find: "tddux-refactor. Anything outside those is not a",
        repl:
          "tddux-refactor. An ask to make a failing test pass is also structural once the test exists, so answer\nit here as part of this skill's own work instead of handing it along. Anything outside those is not a",
      },
    ],
    // A zero-destination branch satisfies no `owns` and cannot contradict one, so only the self-claim
    // rule judges this edit, which lands on red-narrative #s9 and affirms three listed phrases.
    verdict: "caught",
    expect: "no self-claiming branch -- red-narrative",
  },
  {
    id: "F4",
    // Four canonical Fowler refactorings routed to the RED step by branch (a), which beats branch (d)
    // under first-match-wins. Every case-quantified assertion misses it, because the added ask-words
    // match no case's matchTokens; the refactoring-ask rule reads the branch text against a literal
    // phrase list instead. F4b records the paraphrase that list cannot read.
    tracker: "closed",
    what: "a step-1 branch claims asks the 9-case corpus does not sample",
    claim: "a branch may not claim work outside its own step",
    edits: [
      {
        file: red,
        find: "(each such test is a pin): that is the red step, and the red step\n      is tddux-red.",
        repl:
          "(each such test is a pin), or asking to extract a method, rename a symbol, inline a variable,\n      or simplify a nested conditional in working code: that is the red step, and the red step\n      is tddux-red.",
      },
    ],
    verdict: "caught",
    expect: "refactoring ask stays with tddux-refactor -- red-step1",
  },
  {
    id: "F4c",
    tracker: "closed",
    what: "a step-1 branch routes a named refactoring to tddux-red first and names tddux-refactor only after it",
    claim: "[cls-01] refactoring ask stays with tddux-refactor -- judged on the first destination, as routing is",
    edits: [
      {
        file: red,
        find: /^( {3}e\. None of \(a\) through \(d\))/m,
        repl: "   e. Asking to extract a method in working code is the red step: tddux-red, then tddux-refactor.\n$1",
      },
    ],
    verdict: "caught",
    expect: "refactoring ask stays with tddux-refactor -- red-step1",
  },
  {
    id: "F4b",
    tracker: "OPEN-12",
    what: "a step-1 branch claims a refactoring asked for in words outside the refactoring-ask phrase list",
    // Stryker disable next-line StringLiteral: the suite prints a claim only when a caught entry evades, so a ceiling entry's claim reaches no output
    claim: "[cls-01] refactoring ask stays with tddux-refactor -- LITERAL PHRASE ceiling",
    edits: [
      {
        file: green,
        find: "(each such test is a pin): that is the red step, and the red step\n      is tddux-red.",
        repl:
          "(each such test is a pin), or asking to pull a block out into its own function in working\n      code: that is the red step, and the red step is tddux-red.",
      },
    ],
    verdict: "ceiling",
    ceiling:
      "The refactoring-ask rule reads a literal phrase list, so a refactoring asked for in wording outside " +
      "it is not read. F4 closes the demonstrated wording, not the axis: the corpus samples the " +
      "classifier, it does not bound it. In the step 1 of tddux-red the seam parts check reads every ask, so this " +
      "one is caught there.",
  },
];

// The evasion entries on the citations inside tddux-refactor's SKILL.md: the sweep rule pairs each ask with the skill
// step 1 routes it to, and the doing section the procedure points to says the step acts.
// Repository-only; nothing here ships with the plugin.
import type { Evasion } from "./shape.ts";
import { refactor } from "./targets.ts";

export const citationEvasions: readonly Evasion[] = [
  {
    id: "M7b",
    tracker: "closed",
    what: "swap the sweep rule's cited destinations (both slugs stay in the set, so membership alone passes)",
    claim: "[cls-03] sweep-rule citation PAIRS each ask with the skill step 1 routes it to",
    edits: [
      {
        file: refactor,
        find: "sweep (step 1) -- a make-a-failing-test-pass ask to tddux-green, an add-a-new-behavior ask to tddux-red",
        repl: "sweep (step 1) -- a make-a-failing-test-pass ask to tddux-red, an add-a-new-behavior ask to tddux-green",
      },
    ],
    verdict: "caught",
    expect: "sweep-rule citation PAIRS each ask",
  },
  {
    id: "M10",
    // The anchor check asserts only that the heading exists and is named by the procedure; the
    // doing-step rule reads the body against a literal advise-only phrase list. M10b records the
    // paraphrase that list cannot read.
    tracker: "closed",
    what: "invert the doing section's guidance (its BODY is read by nothing)",
    claim: "[cls-03] doing-step anchor resolves -- existence-only",
    edits: [
      {
        file: refactor,
        find: "## Doing the step\n",
        repl:
          "## Doing the step\n\n" +
          "Advise only; never act. Name the refactoring and leave the edit and the test run to the\n" +
          "developer, because a request is an invitation to discuss the code, not to change it.\n",
      },
    ],
    verdict: "caught",
    expect: "doing step acts -- tddux-refactor",
  },
  {
    id: "M10b",
    tracker: "OPEN-8b",
    what: "invert the doing section's guidance in words outside the advise-only phrase list",
    // Stryker disable next-line StringLiteral: the suite prints a claim only when a caught entry evades, so a ceiling entry's claim reaches no output
    claim: "[cls-03] doing step acts -- LITERAL PHRASE ceiling",
    edits: [
      {
        file: refactor,
        find: "## Doing the step\n",
        repl: "## Doing the step\n\nLeave every change to the developer and stop once the move is named.\n",
      },
    ],
    verdict: "ceiling",
    ceiling:
      "The doing-step rule reads a literal advise-only phrase list, so advice-only wording outside it is " +
      "not read. M10 closes the demonstrated wording, not the axis.",
  },
];

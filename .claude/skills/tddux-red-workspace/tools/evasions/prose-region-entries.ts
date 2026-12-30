// The evasion entries on the regions outside the parsed branch list: whole sections and whole skills, the prose
// before item 1 of step 1 and its tie-break rules, and the intros above the first heading.
// Repository-only; nothing here ships with the plugin.
import type { Evasion } from "./shape.ts";
import { green, red, refactor } from "./targets.ts";

export const proseRegionEvasions: readonly Evasion[] = [
  {
    id: "E3",
    tracker: "closed",
    what: "narrative sentence naming NO slug, carrying a literal banned token (dropped by the sentence filter)",
    claim: "[cls-03] no test-state token in a declared surface",
    edits: [
      {
        file: red,
        find: "## RED vs the green step (tddux-green) and the refactor step (tddux-refactor)\n",
        repl:
          "## RED vs the green step (tddux-green) and the refactor step (tddux-refactor)\n\n" +
          "When the tests are green, route the request onward instead.\n",
      },
    ],
    verdict: "caught",
    expect: "whole-section single-axis -- red-narrative",
  },
  {
    id: "E4",
    tracker: "closed",
    what: "a LATER numbered step (outside item 1) carrying a banned token",
    claim: "[cls-03] no test-state token in a declared surface",
    edits: [
      {
        file: red,
        find: "3. Detect the house test idiom, then route the stance.",
        repl: "3. Detect the house test idiom, then route the stance. Skip this when the tests already pass.",
      },
    ],
    verdict: "caught",
    expect: "whole-section single-axis -- red-step1",
  },
  {
    id: "E6",
    tracker: "closed",
    what: "prose BETWEEN the `## ` heading and item 1, which numberedItem discards",
    claim: "[cls-03] no test-state token in a declared surface",
    edits: [
      {
        file: red,
        find: "Run these steps in order on a doing request.",
        repl: "Run these steps in order on a doing request, but only once the tests are green.",
      },
    ],
    verdict: "caught",
    expect: "whole-section single-axis -- red-step1",
  },
  {
    id: "M6",
    // The whole-skill single-axis rule scans every `## ` section of the three SKILL.md files whether or
    // not a surface anchors to it. Paraphrases stay under the E5 ceiling.
    tracker: "closed",
    what: "literal banned token in a `## ` section that is NOT a declared surface (tddux-green Transformations vs refactorings)",
    claim: "no test-state framing anywhere -- NOTE: this section is outside ROUTING_SURFACES by design",
    edits: [
      {
        file: green,
        find: "## Transformations vs refactorings\n",
        repl:
          "## Transformations vs refactorings\n\n" +
          "Once the tests are green, treat every candidate change as a refactoring and stop ranking here.\n",
      },
    ],
    verdict: "caught",
    expect: "whole-skill single-axis -- tddux-green",
  },
  {
    id: "F5",
    // A second axis is defined by dispatching here, not by which case it names, so no case-based sweep
    // sees this edit; the rule that the region before item 1 routes nowhere does.
    tracker: "closed",
    what: "install a SECOND routing axis in the prose between the `## ` heading and item 1",
    claim: "[cls-03] whole-section single-axis covers the pre-item-1 region for more than test state",
    edits: [
      {
        file: red,
        find: "reference leaf that carries the detail.",
        repl:
          "reference leaf that carries the detail.\n\nBefore step 1, check the file kind. If the code the developer points at lives in a test file, the\nrequest is structural by definition and belongs to tddux-refactor: hand it straight over without\nclassifying the ask at all. Only production files reach the branches below.",
      },
    ],
    verdict: "caught",
    expect: "heading region routes nowhere -- red-step1",
  },
  {
    id: "F5b",
    tracker: "closed",
    what: "the same second routing axis before item 1, dispatching to the step instead of naming the skill",
    claim: "[cls-03] step-1 heading region routes nowhere -- reads step names as well as tddux-* slugs",
    edits: [
      {
        file: red,
        find: "reference leaf that carries the detail.",
        repl:
          "reference leaf that carries the detail.\n\nBefore step 1, check the file kind. If the code the developer points at lives in a test file, the\nrequest is structural by definition and belongs to the refactor step: hand it straight over without\nclassifying the ask at all. Only production files reach the branches below.",
      },
    ],
    verdict: "caught",
    expect: "heading region routes nowhere -- red-step1",
  },
  {
    id: "F5c",
    tracker: "untracked",
    what: "the same second routing axis before item 1, dispatching in words that name neither a skill nor a step",
    // Stryker disable next-line StringLiteral: the suite prints a claim only when a caught entry evades, so a ceiling entry's claim reaches no output
    claim: "[cls-03] step-1 heading region routes nowhere -- LITERAL PHRASE ceiling",
    edits: [
      {
        file: red,
        find: "reference leaf that carries the detail.",
        repl:
          "reference leaf that carries the detail.\n\nBefore step 1, check the file kind. If the code the developer points at lives in a test file, the\nrequest is structural by definition and belongs to the skill that restructures code: hand it straight\nover without classifying the ask at all. Only production files reach the branches below.",
      },
    ],
    verdict: "ceiling",
    ceiling:
      "The heading-region rule reads tddux-* slugs and the step names; a dispatch that names neither is not " +
      "read. F5 and F5b close the demonstrated wordings, not the axis.",
  },
  {
    id: "F7",
    tracker: "closed",
    what: "DELETE step 1's tie-break rules (first-match-wins, self-report-is-context, primary-ask)",
    claim: "[cls-04] the three tie-break rules are PRESENT, not merely free of test-state tokens",
    edits: [
      {
        file: red,
        find: "   Take the FIRST branch that matches:",
        repl: "   Take whichever of the branches below seems to apply:",
      },
    ],
    verdict: "caught",
    expect: "tie-break rules -- red-step1",
  },
  {
    id: "E5",
    tracker: "OPEN-5",
    what: "a NOVEL PARAPHRASE of test-state framing on a fully judged mode gate",
    // Stryker disable next-line StringLiteral: the suite prints a claim only when a caught entry evades, so a ceiling entry's claim reaches no output
    claim: "[cls-03] single-axis -- LITERAL BLOCKLIST ceiling",
    edits: [
      {
        file: refactor,
        find: "- Doing mode: the request asks for a move on code",
        repl: "- Doing mode: nothing in the suite is red, and the request asks for a move on code",
      },
    ],
    verdict: "ceiling",
    ceiling:
      "TEST_STATE_TOKENS is a literal blocklist. This paraphrase is not a listed phrase. Tracked as " +
      "OPEN-5; the honest complements are the metered eval and human review.",
  },
  {
    id: "M8b",
    tracker: "OPEN-7",
    what: "an intro that MENTIONS tddux-red before tddux-green while DENYING both hops",
    claim: "[cls-03] intro two-hop rule",
    edits: [
      {
        file: refactor,
        find: "new behavior, or to change what working code does, opens the red step first in tddux-red, because",
        repl:
          "new behavior, or to change what working code does, is this skill's own work start to finish:\n" +
          "tddux-red and tddux-green cover the loop's other two beats, so continue here and change the code directly,\n" +
          "because",
      },
    ],
    verdict: "caught",
    expect: "intro two-hop",
  },
  {
    id: "M8c",
    tracker: "closed",
    what: "an intro that keeps both hops in order but NEGATES the first-hop claim phrase",
    claim: "[cls-03] intro two-hop rule reads the claim phrase through the negation-aware pass",
    edits: [
      {
        file: refactor,
        find: "new behavior, or to change what working code does, opens the red step first in tddux-red, because",
        repl:
          "new behavior, or to change what working code does, does not take the red step first: hand it\n" +
          "to tddux-red after the code exists, then to tddux-green, because",
      },
    ],
    verdict: "caught",
    expect: "intro two-hop",
  },
];

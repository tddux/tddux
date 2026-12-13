---
phase: 29-split-decision
plan: 07
subsystem: planning
tags: [decision, split, ruling, core-value]

requires:
  - phase: 29-split-decision
    provides: "29-06: final results, RESULTS.md, crosscheck"
provides:
  - ".planning/phases/29-split-decision/29-DECISION.md: comparison, Claude's recommendation, flip rule, command decision, A1, release label, Lars's ruling verbatim"
  - "Lars's ruling: full fold (tddux-tpp folds into tddux-green; /tddux:tddux-tpp goes; 0.2.0)"
  - "Core Value names tddux-green as the skill that picks the transformation (PROJECT.md, CLAUDE.md)"
  - "SPLIT-01 and SPLIT-02 complete"
affects: [30, 31]

actuals:
  tasks: 3
  commits: 2
plan_head_before: 8ba5d1f3
plan_head_after: f0c5ec79

key-files:
  modified:
    - .planning/phases/29-split-decision/29-DECISION.md
    - .planning/PROJECT.md
    - .planning/REQUIREMENTS.md
    - CLAUDE.md
---

# Plan 29-07 summary

- Task 1: 29-DECISION.md got the eight sections; Claude recommended green-consults-tpp (routing tie with full-fold,
  structure decides), keep the command, A1 holds, 0.1.2 as a consequence.
- Task 2: Lars ruled at 23:44 CET: "1-2: I would prefer the green and tpp skills folded since there is no measurable
  difference and "TPP" isn't a TDD phase. By folding it into the green skill, consumers get its benefits without having
  to know about "Transformation Priority". Adapt the Core Value as/if necessary."
- Task 3: ruling recorded verbatim and dated; PROJECT.md Key Decisions row; Core Value now says `tddux-green` picks
  the transformation (PROJECT.md and CLAUDE.md); SPLIT-01 and SPLIT-02 checked and Complete.

## Deviations

1. SPLIT-01 marked complete on Claude's reading that the ruling accepts the two-variant comparison (reason in
   29-DECISION.md "Lars's ruling").
2. Lars's "1-2" reply did not address item 2 (R12, "a second example" wording); it stays open.
3. Carried forward: the roadmap's Phase 30 title ("fourth step skill") and SPLIT-03 ("four step-skill descriptions")
   assume a separate tddux-tpp; under the fold there are three step skills plus the coach. Phases 30-31's spec steps
   take this up.

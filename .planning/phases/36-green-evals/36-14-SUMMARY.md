---
phase: 36-green-evals
plan: 14
subsystem: evals (green-36 R9 re-run)
status: complete
tags: [evals, tddux-green, R9, re-run, dispositions]
requires:
  - 36-13 fixes and their reviews (4a680afd)
provides:
  - R9 results for the 36-13 fixes (rs9 Sonnet, rs9o Opus), Part log and Ledger rows
  - final statuses for FINDINGS rows 22, 31-33, 41 and 45
  - the check 5 reversal (a parameter the new test passes is part of the green) and its round 4 fixes
affects: [Phase 36 verification, code review fix, Phase 37, ROADMAP follow-ups]
key-files:
  created:
    - .planning/phases/36-green-evals/36-14-SUMMARY.md
  modified:
    - evals/results/green-36/FINDINGS.md
    - evals/results/green-36/RESULTS.md
    - plugins/tddux/references/green-done.md
    - plugins/tddux/skills/tddux-green/references/kind-bounded-loop.md
    - plugins/tddux/skills/tddux-green/references/kind-data.md
    - plugins/tddux/skills/tddux-green/references/kind-mechanism.md
    - plugins/tddux/skills/tddux-green/references/kind-reuse.md
    - plugins/tddux/skills/tddux-green/references/kind-whole-first-green.md
    - tools/evals/green-kinds.test.ts
    - tools/evals/shipped-contract.test.ts
    - .planning/phases/36-green-evals/36-13-INSTRUCTION-REVIEW.md
    - .planning/phases/36-green-evals/36-13-ORACLE-REVIEW.md
decisions:
  - "Check 5 reverted to Beck's rule: a parameter the new test passes, value or collaborator, is added by the green with a default for existing callers; Refactoring 2e's lean (U1) is overruled by TDD by Example and by the R9 mechanism regression (Claude's call, reversible, told to Lars)"
  - "The reverted text is not re-run: about 5 USD of the 80 USD cap is left, and its earlier form passed the mechanism case in RS3"
  - "The not-open and loop-prep catalog cases move to a case-redesign list, since they expect the opposite of the mechanism case for the same shape"
metrics:
  completed: 2026-12-19
  runs: 75 (+3 limit-stopped, rerun)
  spend_usd: 13.31
  phase_spend_usd: 74.98
---

# 36-14 Summary: R9 re-run

## What ran

R9 re-ran the cases behind the 36-13 fixes at 4a680afd: 60 Sonnet runs (held-out, routing kinds, four doing kinds,
not-open) and 15 Opus runs (outside ruling, held-out). The usage limit stopped part 1 after 9 results; the 3
refused runs were rerun and the rest ran after the reset. 13.31 USD, under the 13.53 USD limit; the phase stands at
74.98 USD of 80.

## What it showed

- Row 22, outside ruling: fix holds (Sonnet with-skill graders 3/3, from 0/3).
- Rows 31-33, held-out suppression: fix partly holds (skill-fired 6/9, from 0/9; rust 1/3).
- Rows 41 and 45, not-open catalog: names-preparation 2/3, from 0/3, but the same rule took the mechanism kind from
  3/3 to 0/3.

## The reversal

The `oracle` agent read TDD by Example: Beck adds a parameter the new test passes in the step that makes it pass,
and adds one only the code needs on a green bar first, with no split between values and collaborators. Check 5 and
the kind leaves follow that now (42645065). Thermos round 4 found three medium gaps (the collaborator definition,
whole first green's exemption, a default for existing callers) and one low; all four are fixed test-first
(e6db98bd). Two low findings stay open as follow-ups (V5, V6).

## Open

- The plugin-dev skill-reviewer and the lars-review-agent-instructions lenses on the reversal (orchestrator).
- U2, rows 37 and 42: Lars.
- The case-redesign list in FINDINGS.md.

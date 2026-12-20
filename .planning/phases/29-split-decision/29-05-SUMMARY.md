---
phase: 29-split-decision
plan: 05
subsystem: testing
tags: [evals, plugin-eval, routing, split-spike, paid-run, opus, decision]

requires:
  - phase: 29-split-decision
    provides: "29-04: stage 1 Sonnet runs (360), the Sonnet readout, 29-SONNET-FIXES.md (no fixes)"
provides:
  - "Stage 1 Opus 5.5 runs of baseline, green-consults-tpp and full-fold: 306 runs, all finished"
  - "evals/results/split-29/FIRST-SKILL.md over all 666 stage 1 runs; FINDINGS.md part log O1/O2 and stage 1 spend (64.16 USD)"
  - ".planning/phases/29-split-decision/29-DECISION.md: Stage 1 comparison, Claude's reading, the stage 2 call"
  - "Stage 2 call (Claude's reading of 'with comparison and judgement'): defer-stage-2, on the R6 measurement"
affects: [29-06, 29-07]

actuals:
  tasks: 3
  commits: 4
plan_head_before: 46f8f307
plan_head_after: 7ef8ec91

key-files:
  created:
    - .planning/phases/29-split-decision/29-DECISION.md
  modified:
    - evals/results/split-29/FINDINGS.md
    - evals/results/split-29/FIRST-SKILL.md
    - .planning/phases/29-split-decision/29-INSTRUCTION-REVIEW.md
---

# Plan 29-05 summary

Run inline by the orchestrator in the main checkout.

- Task 1: no Sonnet fix was approved (29-SONNET-FIXES.md), so nothing was applied; FINDINGS.md says so.
- Task 2: Opus part O1 (baseline + green-consults-tpp, 204 runs, 19 min) and O2 (full-fold, 102 runs, 10 min). A first
  O1 attempt was stopped at once by the usage limit; its 4 limit-stopped runs went to `set-aside-2/` and restarted.
  Opus results: baseline 100/102 pass (2 none), green-consults-tpp and full-fold 102/102; no wrong skill first in any
  arm or model. Stage 1 total 666 runs, 64.16 USD. 29-DECISION.md holds the comparison.
- Task 3: review R6 was settled first with five single-turn probes (0.11 USD): tpp-consult-only gives the model a
  character-identical skill listing to green-consults-tpp. The plan's default rule would run stage 2 (full-fold ties on
  Opus), but its stated reason, that the routing of a `user-invocable: false` tddux-tpp stays unmeasured, is answered by
  R6, so Claude deferred stage 2. SPLIT-01's comparison therefore runs two of three variants; Lars's plan 07 ruling must
  cover that.

## Deviations

1. Stage 2 deferred against the plan's default rule, on later evidence (R6); recorded in 29-AFK-LOG.md and
   29-DECISION.md as Claude's reading.
2. The committed run-set.json was already the O2 run set, so no restore step was needed.

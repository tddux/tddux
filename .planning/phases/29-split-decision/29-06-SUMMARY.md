---
phase: 29-split-decision
plan: 06
subsystem: testing
tags: [evals, aggregate, crosscheck, results, split-spike]

requires:
  - phase: 29-split-decision
    provides: "29-05: stage 1 complete (666 runs), the stage 2 call (defer-stage-2)"
provides:
  - "FINDINGS.md 'Stage 2' (the skip, its reason, two of three variants) and 'Results' (counts, crosscheck, spend)"
  - "evals/results/split-29/RESULTS.md from one aggregate run; crosscheck 2514 agree, 0 disagree, 0 unchecked"
  - "tools/evals aggregate compares a case's own folder across recorded cases trees (4debdc00)"
affects: [29-07]

actuals:
  tasks: 3
  commits: 5
plan_head_before: 90414269
plan_head_after: 369a6a18

key-files:
  created:
    - evals/results/split-29/RESULTS.md
  modified:
    - evals/results/split-29/FINDINGS.md
    - evals/results/split-29/FIRST-SKILL.md
    - tools/evals/aggregate.ts
    - tools/evals/grade.ts
    - tools/evals/aggregate.test.ts
---

# Plan 29-06 summary

Run inline by the orchestrator in the main checkout.

- Task 1: stage 2 was deferred (29-AFK-LOG.md 2026-12-13T22:20Z), so FINDINGS.md got a "Stage 2" section with the
  reason and the two-of-three-variants note; no tpp-consult-only folder exists.
- Task 2: skipped, stage 2 deferred.
- Task 3: first-skill.ts --write (666 planned, 0 unfinished, 0 stale). crosscheck ran once: 2514 agree, 0 disagree,
  0 unchecked. aggregate first refused the run set ("arm baseline has results from 2 case trees"): a result records
  the git tree of the whole evals/tddux folder, and the GK-03 rewording (8c372b1a) changed it for every later run of
  every case. The two trees differ only in the four GK-03 prompt.md files and the old-wording GK-03 runs are set aside.
  Test-first fix (4debdc00): when an arm records several trees, aggregate compares each case's own folder and refuses
  only a case whose runs saw two versions of it; 84 tests pass, tsc clean. aggregate then ran once and wrote
  RESULTS.md. FINDINGS.md "Results" records counts, crosscheck and spend (64.16 USD).

## Deviations

1. A harness fix inside the plan (Rule 3, blocking): aggregate's guard was coarser than its stated purpose. Decision
   and reason recorded in 29-AFK-LOG.md as Claude's; the alternative, rerunning 294 Sonnet runs (about 29 USD) to give
   every arm one tree, would have replaced results already read.
2. crosscheck ran before the aggregate fix; it does not use aggregate, so it was not rerun.

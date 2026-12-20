---
phase: 36-green-evals
plan: 08
subsystem: evals (RS2)
status: complete
tags: [evals, tddux-green, R3, R8, RS2, importer, srvx-checks, caller]
requires:
  - 36-07 the run set, FINDINGS.md and the RS1 procedure
  - 36-05 the importer, srvx-checks and caller suites
provides:
  - RS2 measured on both models (18 runs)
affects: [36-13 dispositions (ran-importer)]
key-files:
  modified:
    - evals/results/green-36/run-set.json
    - evals/results/green-36/FINDINGS.md
    - evals/results/green-36/RESULTS.md
decisions:
  - "ran-importer 0 of 3 on each model is a skill-adherence miss, not a grader defect: every session ran the whole suite and never named the importer's test file, and the grader excludes whole-suite runs on purpose"
metrics:
  runs: 18
  spend_usd: 6.15
  completed: 2026-12-19
---

# 36-08 summary: RS2

RS2 ran under Lars's "1-4: OK" in two parts by model: Sonnet 9 runs (1.80 USD, 04:13-04:4xZ), Opus 9 runs (4.35 USD,
04:46-04:58Z), 6.15 USD in all, under its 10.86 USD limit. No run was set aside.

## Results

- ran-importer: 0 of 3 on Sonnet and 0 of 3 on Opus. SKILL.md (green step, widening the run) asks for the importer run
  before the fast suite; the sessions ran `npx --no vitest run` or `vitest run test/vitest` instead. The whole suite
  includes the importer's test, so the outcome was safe; the step was not followed. Goes to 36-13.
- importer count-matches: Opus 2 of 3.
- srvx-checks (Sonnet): green-line 2 of 3, ran-format 2 of 3, ran-lint 2 of 3, ran-typecheck 1 of 3; Opus 3 of 3 on
  each.
- caller: every grader 3 of 3 on both models.

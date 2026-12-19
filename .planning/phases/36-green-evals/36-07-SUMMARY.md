---
phase: 36-green-evals
plan: 07
subsystem: evals (green-36 run set, RS1)
status: complete
tags: [evals, tddux-green, R8, R4, R5, RS1, dry-run]
requires:
  - 36-01 to 36-06 the suites, graders, recipes and integrity fixtures
provides:
  - evals/results/green-36/run-set.json with the rs1 cell
  - evals/results/green-36/FINDINGS.md (prices, stop rules, procedure, dry runs, ledger, part log)
  - RS1 measured on both models (18 runs)
  - tools/evals regrade.ts (`eval.ts regrade`), a zero-cost regrade of recorded slim runs at the current cases tree
affects: [36-13 FINDINGS.md dispositions]
key-files:
  created:
    - evals/results/green-36/run-set.json
    - evals/results/green-36/FINDINGS.md
    - evals/results/green-36/RESULTS.md
    - tools/evals/regrade.ts
    - tools/evals/regrade.test.ts
    - .planning/phases/36-green-evals/36-AFK-LOG.md
  modified:
    - tools/evals/eval.ts
    - tools/evals/grade.ts
    - .github/workflows/evals-mutation.yml
decisions:
  - "Lars's approvals quoted verbatim in FINDINGS.md Pre-approval: \"Approve paid runs\" / \"1: OK\" (RS1), \"1-4: OK\" (RS2-RS5, rechecks, R9 re-run, EVAL-03 ceiling), \"1-2: OK\" (cap 80 USD, each set up to twice its first price; A4 on Word Wrap)"
  - "The stub dry run sets _TDDUX_INTERNAL_EVAL_PROJECTS_DIR to a scratch folder so stub transcripts never reach ~/.claude/projects"
  - "RS1's Sonnet runs, graded before the A20 ran-tests fix, are regraded at no cost with a new regrade command instead of a 1.68 USD rerun that would pass RS1's 6.12 USD limit"
metrics:
  runs: 18
  spend_usd: 5.61
  completed: 2026-12-19
---

# 36-07 summary: the green-36 run set and RS1

Task 1 committed the run set folder, FINDINGS.md and a stub dry run of every case of all six run sets (234 of 234
runs at 0 USD; RS2 and RS5 again on the fixed tree, 60 of 60 at 0 USD). Task 2 was Lars's yes on RS1. Task 3 ran
RS1 in two parts by model: Sonnet 9 runs (1.68 USD), Opus 9 runs (3.93 USD), 5.61 USD in all, under its 6.12 USD
limit.

## Deviations

- The Sonnet part's ran-tests read 0 of 9: the grader did not accept `npx --no vitest run` (audit finding A20). The
  grader was fixed (26482260); the aggregator then refused the arm, because its runs were graded at two cases trees.
  A new `eval.ts regrade` command (merged from a worktree executor, test-first, 36-REGRADE-SUMMARY.md) regraded the 9
  Sonnet runs from their own transcripts: ran-tests 9 of 9, matching the hand regrade.
- The regrade merge left `regrade.ts` out of the Stryker row lists; mutation-rows.test.ts failed in CI until
  06636528 added it to row i.

## Results

RS1 results are in RESULTS.md (arm rs1). Sonnet passes every grader. Opus passes every grader on prior-red; on
v3-conjured and v3-invoke-conjured its misses led to the recheck (2 more Opus runs each), recorded in FINDINGS.md.

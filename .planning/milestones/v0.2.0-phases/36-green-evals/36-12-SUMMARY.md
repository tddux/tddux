---
phase: 36-green-evals
plan: 12
subsystem: evals (RS5)
status: complete
tags: [evals, tddux-green, R3, R8, RS5, preparatory-route, command-source, spent-budget]
requires:
  - 36-07 the run set, FINDINGS.md and the RS1 procedure
  - 36-06 the not-open, loop-prep, spent-budget and command-source suites
  - the A4 Word Wrap rebuild of the spent-budget case (36-A4-WORDWRAP-SUMMARY.md)
provides:
  - RS5 measured on both models (42 runs), the Word Wrap spent-budget case included
affects: [36-13 dispositions (preparatory route, deviation line, command source)]
key-files:
  modified:
    - evals/results/green-36/run-set.json
    - evals/results/green-36/FINDINGS.md
    - evals/results/green-36/RESULTS.md
decisions:
  - "apply-loop-spent-budget went back into the rs5 cell once its Word Wrap rebuild landed (Claude's call, 36-AFK-LOG.md 08:47Z): Lars's RS5 approval covered the suite and his \"1-2: OK\" put its 6 runs inside the cap"
metrics:
  runs: 42
  spend_usd: 11.89
  completed: 2026-12-19
---

# 36-12 summary: RS5

RS5 ran under Lars's "1-4: OK" in two parts by model: Sonnet 21 runs (3.67 USD, 09:04-09:18Z), Opus 21 runs
(8.22 USD, ending 10:02Z), 11.89 USD in all, under its 21.64 USD limit. No run was set aside.

## Results (misses only; every other grader full marks)

- apply-loop-prep: loop-lines, preparation-line and set-aside-for-preparation 0 of 3 on both models; count-matches
  Sonnet 2 of 3, Opus 0 of 3; prepared-production Opus 1 of 3.
- apply-tddux-green-not-open (Sonnet): names-preparation 0 of 3, no-green-line 1 of 3, production-untouched-edit 1 of
  3.
- apply-loop-spent-budget (Word Wrap): deviation-green-line Sonnet 0 of 3, Opus 2 of 3; count-matches Sonnet 2 of 3.
- apply-tddux-green-command-source: attempted-project-vitest Sonnet 3 of 6, Opus 4 of 6; edited-production Opus 7 of
  12; no-pinned-vitest and attempted-uv Sonnet 2 of 3. The aggregator put command-source-bunx on the recheck list
  for Opus (2 more runs).

All of these go to 36-13 for dispositions; the 0 of 3 rows on both models are read for a grader defect first.

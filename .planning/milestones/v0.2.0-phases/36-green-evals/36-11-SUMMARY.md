---
phase: 36-green-evals
plan: 11
subsystem: evals (RS4)
status: complete
tags: [evals, tddux-green, R2, R8, RS4, routing]
requires:
  - 36-07 the run set, FINDINGS.md and the RS1 procedure
  - 36-03 the kind routing cases and the first-skill report
provides:
  - RS4 measured on both models (66 runs)
affects: [36-13 dispositions (Sonnet routing misses)]
key-files:
  modified:
    - evals/results/green-36/run-set.json
    - evals/results/green-36/FINDINGS.md
    - evals/results/green-36/RESULTS.md
decisions:
  - "Three runs stopped by the usage limit at 05:35Z (0 USD) were rerun after the reset, then the other 63 ran"
metrics:
  runs: 66
  spend_usd: 9.84
  completed: 2026-12-19
---

# 36-11 summary: RS4

RS4 ran under Lars's "1-4: OK". The first try met the usage limit at once (3 runs started, none finished, 0 USD);
after the reset the 3 reran 08:16-08:3xZ and the other 63 ran 08:31-08:36Z. 66 runs, 9.84 USD, under its 13.14 USD
limit.

## Results

- Opus: full marks on every routing case.
- Sonnet: skill-fired 29 of 33 and sibling-quiet-tddux-red 32 of 33. The first-skill report in RESULTS.md names, per
  kind, the skill each run called first.

---
phase: 36-green-evals
plan: 09
subsystem: evals (RS3)
status: complete
tags: [evals, tddux-green, R1, R8, RS3, kinds, doing]
requires:
  - 36-07 the run set, FINDINGS.md and the RS1 procedure
  - 36-02 the eleven kind doing cases
provides:
  - RS3 measured with and without the skill on both models (66 runs)
affects: [36-13 dispositions (whole-first-green, leaf-read)]
key-files:
  modified:
    - evals/results/green-36/run-set.json
    - evals/results/green-36/FINDINGS.md
    - evals/results/green-36/RESULTS.md
decisions:
  - "RS3 ran before RS1's Opus part (Claude's call, logged in 36-AFK-LOG.md): the lock queue order"
  - "Three Opus runs stopped by the usage limit were set aside at 0 USD and rerun"
metrics:
  runs: 66
  spend_usd: 19.05
  completed: 2026-12-19
---

# 36-09 summary: RS3

RS3 ran under Lars's "1-4: OK" in two parts by model: Sonnet 33 runs (5.90 USD, 01:43-01:48Z) and Opus 33 runs
(13.15 USD). The Opus part's first try met the usage limit after 3 runs started; those 3 were set aside with no cost
and rerun, the other 30 ran 03:01-03:08Z. 19.05 USD in all, under its 24.56 USD limit.

## Results (with the skill; without, green-kind and green-line are 0 on both models)

- Sonnet: green-kind 23 of 24, green-line 3 of 6, leaf-read 22 of 33, edited-production 27 of 30.
- Opus: green-kind 21 of 24, green-line 6 of 6, leaf-read 31 of 33, edited-production 30 of 30.
- The aggregator put doing-tddux-green-kinds-whole-first-green on the recheck list for Opus. At 5 Opus runs its
  green-kind passes 1 of 5: Opus does not take the whole-first green the case asks for. Goes to 36-13.

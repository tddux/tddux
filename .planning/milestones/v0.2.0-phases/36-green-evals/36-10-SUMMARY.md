---
phase: 36-green-evals
plan: 10
subsystem: evals (RS3b)
status: complete
tags: [evals, tddux-green, R8, RS3b, held-out, D-27]
requires:
  - 36-07 the run set, FINDINGS.md and the RS1 procedure
provides:
  - RS3b measured with and without the skill on both models (24 runs)
affects: [36-13 dispositions (Sonnet triggering on held-out prompts)]
key-files:
  modified:
    - evals/results/green-36/run-set.json
    - evals/results/green-36/FINDINGS.md
    - evals/results/green-36/RESULTS.md
decisions:
  - "Both models ran in one part (24 plugin-eval runs, 3 at a time) to save a lock-queue turn"
metrics:
  runs: 24
  spend_usd: 5.57
  completed: 2026-12-19
---

# 36-10 summary: RS3b

RS3b ran under Lars's "1-4: OK" in one part, 05:26-05:29Z: 24 runs, 5.57 USD, under its 9.00 USD limit.

## Results

- Opus: every grader full marks with the skill offered.
- Sonnet: skill-fired 3 of 12 and green-line 3 of 12 with the skill offered. On the held-out suppression and
  dropped-cast prompts Sonnet mostly does not load tddux-green. A trigger finding for 36-13.
- Without the skill, green-line is 0 of 12 on both models.

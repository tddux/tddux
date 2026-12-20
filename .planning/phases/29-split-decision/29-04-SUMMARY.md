---
phase: 29-split-decision
plan: 04
subsystem: testing
tags: [evals, plugin-eval, routing, split-spike, paid-run, sonnet]

requires:
  - phase: 29-split-decision
    provides: "29-03: run-set.json (stage 1 cells), first-skill.ts, FINDINGS.md count, cost and stop rules, the stubs dry run"
provides:
  - "Stage 1 Sonnet 5.5 runs of baseline, green-consults-tpp and full-fold: 306 base runs plus 54 expansion runs (27 cases to k = 5), all finished"
  - "evals/results/split-29/FIRST-SKILL.md and FINDINGS.md 'Stage 1 Sonnet readout' with the part log"
  - ".planning/phases/29-split-decision/29-SONNET-FIXES.md: no description fix (one defect candidate, full-fold near-miss, is not a description defect)"
  - "GK-03 plain ask reworded (8c372b1a, Lars 'OK') with a guard test against 'red test for' green asks"
affects: [29-05, 29-06, 29-07]

actuals:
  tasks: 3
  commits: 9
plan_head_before: 47ca35f5
plan_head_after: ca9cd801

key-files:
  created:
    - evals/results/split-29/FIRST-SKILL.md
    - .planning/phases/29-split-decision/29-SONNET-FIXES.md
  modified:
    - evals/results/split-29/FINDINGS.md
    - tools/evals/green-asks.ts
    - tools/evals/green-asks.test.ts
    - evals/tddux/routing-green-*/routing-green-*-kind-gk03/prompt.md
---

# Plan 29-04 summary

Run inline by the orchestrator in the main checkout (the executor guard forces a worktree, whose git-ignored run folders
would be lost). Stage 1 Sonnet is complete: 360 planned runs, all finished on claude-sonnet-5-5, 22.00 USD including 12
set-aside runs, against 53-108 USD written for the stage 1 base and the 177 USD stage 1 maximum.

| Arm | Pass@k | Pass^k | Runs that load no skill | Wrong skill first |
|-----|--------|--------|-------------------------|-------------------|
| baseline | 26/34 | 16/34 | 65 of 138 | 0 |
| green-consults-tpp | 33/34 | 29/34 | 19 of 112 | 0 |
| full-fold | 32/34 | 30/34 | 15 of 110 | 0 |

## Parts

S1 (baseline + green-consults-tpp, 204 runs, 15 min), S2 (full-fold, stopped after 1 minute by the 5-hour usage limit:
23 done, 3 limit-stopped), S2b (the 76 never started, 5 min), R12 (3 limit-stopped + 9 reworded GK-03 runs, 54 s,
without the lock under Lars's exception), SX (54 expansion runs, 4 min). Rows in FINDINGS.md "Part log".

## Deviations

1. GK-03's plain ask "red test for `isValidPin`" read as a red-step ask (tddux-red first in 6 of 6 runs); Lars approved
   rewording it; the 9 old runs were set aside with the harness's `setAside` (eval.ts rerun refuses a finished run)
   and rerun on the new ask.
2. A usage limit stopped S2; its unfinished runs were restarted, none counted as failed.
3. R12 ran without the heavy lock under Lars's one-time exception, through a no-op `--heavy-lock` script.
4. first-skill.ts's spend line leaves out set-aside runs; FINDINGS.md adds them by hand.
5. Task 3 (orchestrator fix decision) had no drafted fix, so no D-05 review ran.

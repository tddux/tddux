---
phase: 31-fold-rename
plan: 06
subsystem: EVAL-03 parity re-run of the renamed green skill
status: complete
tags: [eval-03, metered, parity, rename]
requires: [31-03, 31-05]
provides:
  - evals/results/fold-31 run set, results and findings (option (a), 78 runs)
affects: [31 verification (EVAL-03 verdict), Phase 36 (Opus leaf-read gap on apply)]
key-files:
  created:
    - evals/results/fold-31/run-set.json
    - evals/results/fold-31/FINDINGS.md
    - evals/results/fold-31/RESULTS.md
  modified: []
---

# 31-06 Summary: EVAL-03 parity re-run

**Task 1 (tracer, executor, d3f18636):** run set for option (a) and FINDINGS.md with the options, count and cost, the
pass rule fixed before any run, the command and the stop rules (written by the orchestrator from the executor's
text, 4083d1b0); cells pinned to 645dc7d7 (8b78a06d) so Phase 31.1's changes stay out.

**Task 2 (checkpoint, Lars):** Lars, 2026-12-14: "1-3: OK", item 1 being option (a), 78 runs, about 11.70 USD, stop
at 20 USD (b3dfa7bb).

**Task 3 (orchestrator):** two heavy-lock parts, Sonnet then Opus, from the main checkout (the cases tree was
unchanged since 645dc7d7, checked with `git diff --stat 645dc7d7 HEAD -- evals/tddux evals/tddux-apply tools/evals`).

| Part | Runs | Cumulative | Spend so far |
|------|-----:|-----------:|-------------:|
| 1 of 2, Sonnet | 48 | 48 | 4.90 USD |
| 2 of 2, Opus | 30 | 78 | 11.58 USD |

78 of 78 planned runs finished; no rerun and no recheck round; 11.58 USD against a 20 USD stop.

**Result (e741d8fb):** the pass rule is met. On all 22 comparable rows the renamed skill reads inside or above the
same-day `tddux@0.1.1` baseline's 95% Wilson interval; none reads outside below. Two rows read outside above (Sonnet
on the apply kata: GREEN line and transformations.md read 8/8 against 1/8). Opus `leaf-read` on apply is low on both
sides (1/5 and 0/5, invoke twin 1/5), an existing gap carried to Phase 36. The gsd-verifier decides Phase 31's
verdict from `evals/results/fold-31/FINDINGS.md`, section "Comparison under the pass rule".

## Deviations

- The record-row re-aggregate step of the pass rule was not run; the comparison was read by hand from RESULTS.md's
  Wilson intervals, which is the same computation. Stated in FINDINGS.md.
- The run used the main checkout instead of a worktree at the run-set commit; allowed by FINDINGS.md's hazard
  section because no later commit had changed `evals/tddux` or `evals/tddux-apply` when each part started.
- Run folders stay untracked (`.gitignore` `evals/results/*/*/`), as for earlier run sets; RESULTS.md and FINDINGS.md
  are committed.

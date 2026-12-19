# Phase 36 AFK run log

Lars, 2026-12-19 (local 01:2x): "You are running in AFK mode overnight with Fable credits and a 3-agent cap".

## Contract (Claude's, 2026-12-19T00:27Z)

- Goal: carry Phase 36 as far as it goes without Lars's word.
- Finish condition, all of:
  1. CI (Evals check, Names check) green on every pushed commit of the run.
  2. An audit of waves 3 and 4 (plans 36-05, 36-06 and fix 03c21474) has run with a neutral brief, and each of its
     findings is fixed (tests and checkers green) or recorded with its reason.
  3. Plan 36-07 Task 1 is committed: `evals/results/green-36/run-set.json` with the rs1 cell, FINDINGS.md, and a
     stub dry run of every case of all six run sets whose result count equals the planned count at zero cost.
  4. The RS1 spend gate is prepared under Blocked on Lars with its exact run count and re-priced cost.
- Priority when goals pull apart: the spend and identity rules first, then CI green, then the audit, then 36-07.
- Gates that still hold: every metered run (RS1 and later; Lars's yes on count and price, 60 USD hard stop),
  merging PR #9, tags, releases, filings, deleting what Claude did not create.
- Escape hatch: if truly stuck, stop and write up why here.

## Decision log

Rows are Claude's calls, not rulings of Lars's. Times are UTC, stamped by `date -u` when written.

| Time (UTC) | Call | Why |
|------------|------|-----|
| 2026-12-19T00:27Z | Audit only waves 3 and 4 now; waves 1 and 2 were merged before the AFK run and are covered by the required `/gsd-code-review 36` after execution | the playbook audits each wave of the run; the phase review reads every change |
| 2026-12-19T00:27Z | Do 36-07 Task 1 in the main session, not an executor | the plan runs in the main checkout (run folders are git-ignored), and one writer commits there |

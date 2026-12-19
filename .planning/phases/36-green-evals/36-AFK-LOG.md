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
| 2026-12-19T00:38Z | The stub dry run sets `_TDDUX_INTERNAL_EVAL_PROJECTS_DIR` to a scratch folder, beyond the plan's three variables | unset, the stub writes its transcripts into `~/.claude/projects` (eval.ts default) |
| 2026-12-19T00:38Z | Audit A2 is a gate Claude loosened in 03c21474; the fix reverts it and gives srvx a ran-tests grader | the walk made every case grade a test run; the exemption let a session that runs no tests pass srvx |
| 2026-12-19T00:46Z | Lars's own words, recorded in green-36 FINDINGS.md (Ledger, Pre-approval): "Approve paid runs" / "1: OK" (RS1), then "The overnight goal is the entire milestone" and "1-4: OK" (RS2-RS5, rechecks up to 5 USD, the R9 re-run inside the cap, the EVAL-03 ceiling). The finish condition becomes the milestone up to the PR #9 merge gate | Lars's ruling, quoted verbatim; items 5 (merge) and 6 (tag, release) stay gated |
| 2026-12-19T00:38Z | Fix every audit finding before RS2 and RS5 are priced for Lars; RS1's gate goes ahead unchanged | every finding sits in RS2 and RS5 suites; spending on graders known to misgrade would waste the cap |

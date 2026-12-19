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
| 2026-12-19T01:50Z | Audit fixes merged (488098e4): 17 fixed, A4 UNRESOLVED, A15/A18/A19 recorded; RS1 Sonnet ran-tests regraded 9/9 with the A20 fix (ba192f06) | measured: every suite-walking test, checker and tsc green on the merge |
| 2026-12-19T01:50Z | A4: leave `apply-loop-spent-budget` out of the rs5 cell (RS5 runs 36 of the approved 42); its redesign goes to Lars with a recommendation (a Word Wrap template, the skill's own impasse example) | measured: two rank-6 `if` greens pass its red spec, so a session that follows the skill fails deviation-green-line; in the kata a new name can always take a rank-6 branch, so no spec there forces the impasse; spending on a case known to misgrade wastes the cap; reversible |
| 2026-12-19T01:50Z | RS1 part 2 (Opus) held until Lars answers the cap question | Sonnet ran 1.7x its price; projected RS1 about 5.2 USD, past its 3.57 stop |
| 2026-12-19T01:30Z | Correction: the three rows stamped 01:50Z were written at 01:30Z (`date -u`); the stamp was typed by hand | append-only log |
| 2026-12-19T01:32Z | Lars's own words: "1-2: OK" (cap 80 USD with each set up to twice its first price; A4 rebuilt on a Word Wrap template inside the R9 budget), recorded verbatim in green-36 FINDINGS.md Pre-approval | Lars's ruling |
| 2026-12-19T00:38Z | Fix every audit finding before RS2 and RS5 are priced for Lars; RS1's gate goes ahead unchanged | every finding sits in RS2 and RS5 suites; spending on graders known to misgrade would waste the cap |
| 2026-12-19T03:55Z | RS3 run before RS1 part 2, and the Word Wrap rebuild merged (9a1d0c6f) between run parts; RS3's Opus part met the usage limit, 3 runs set aside at 0 USD and rerun | the lock queue order; merging only between parts keeps each part on one cases tree |
| 2026-12-19T03:55Z | RS1's Sonnet runs get a zero-cost regrade through a new `eval.ts regrade` (executor in a worktree), not a rerun | aggregate refuses runs graded at two cases trees; between them only the A20 `ran-tests.md` graders changed; a rerun (1.68 USD) would pass RS1's 6.12 USD limit |
| 2026-12-19T08:47Z | RS5 runs with `apply-loop-spent-budget` back in its cell (the case is now the Word Wrap rebuild), in two parts by model | Lars's first RS5 approval covered that suite; his "1-2: OK" put its 6 runs inside the R9 budget; one cell keeps RS5 whole; projected total about 66 USD of 80 |
| 2026-12-19T09:14Z | Lars's own words, on the morning brief's item 3 (skill text fixes in 36-13, made test-first and reviewed by the instruction reviewers and the oracle before 36-14 re-runs their cases): "3. Skill text fixes in 36-13: OK" | Lars's ruling |
| 2026-12-19T09:23Z | Lars's own words: "You are running in AFK mode with Fable credits and a 2-agent cap" (second AFK run of the day); the contract, goal (the milestone up to the PR #9 merge gate) and gates stand | Lars's ruling |
| 2026-12-19T03:55Z | Agent cap back to 2: Lars, about 04:00 local, "Usage limit resets at 4:00 with Fable credits and a 2-agent cap" | Lars's ruling |
| 2026-12-19T19:43Z | Lars's own words: "1-6: OK", answering Claude's items: 1 accept R9b (12 runs, 2.69 USD) after the fact, closing T-36-50; 2 R9 (75 runs, 13.31 USD) and the rechecks (8 runs, 3.59 USD) count as SC4's yes on exact counts; 3 3396cb59 and 559b57c3 count as R9 fixes; 4 accept AR-36-01..03 (T-36-03, T-36-12, T-36-SC); 5 accept T-36-35 for now and fix it in backlog 999.10 with the npx.exe and npm.exe deny rules (Residual R1); 6 U2: keep the reuse rule, redesign the Word Wrap case in 999.10 | Lars's ruling; per his CLAUDE.md, "OK" means go ahead with Claude's recommendation for each item |

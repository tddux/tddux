---
phase: 36-green-evals
plan: 03
subsystem: evals
status: complete
tags: [evals, aggregate, substance, pass-at-k, undo-hashes, spend]
requires:
  - GraderDef.substance and readRecordedGraders (36-01)
  - Suite.substance and check-cases' rule for listed names (36-01)
  - raw/post.json and postRecordSchema (36-01)
  - the three plugin-eval suites of 36-02
provides:
  - passCounts in tools/evals/aggregate.ts, the one definition of Pass@k and Pass^k
  - substanceNames(run, defs)
  - Summary.passRates (substance and all scopes), Summary.substance, Summary.undos, Summary.spend
  - RESULTS.md lead sections in the order Substance-only (headline), All graders, Substance graders, Undo hashes, Spend
  - substance lists in doing-tddux-green-kinds, routing-tddux-green-kinds and doing-tddux-green-held-out
affects:
  - tools/evals/first-skill.ts (rate now counts through passCounts)
  - every RESULTS.md aggregate writes from now on
tech-stack:
  added: []
  patterns:
    - one cached recordedGraders reader per aggregate call, shared by the Skill-grader exclusion and the substance scope
    - spend read from each run folder's own usage record, never from result.json
key-files:
  created:
    - .planning/phases/36-green-evals/36-03-CYCLE-LOG.md
  modified:
    - tools/evals/aggregate.ts
    - tools/evals/aggregate.test.ts
    - tools/evals/first-skill.ts
    - evals/tddux/doing-tddux-green-kinds/suite.json
    - evals/tddux/routing-tddux-green-kinds/suite.json
    - evals/tddux/doing-tddux-green-held-out/suite.json
decisions:
  - "Doing-kinds substance list adds edited-companion (the two-moves case's second edit) beside the plan's names, by the plan's own substance rule (an edit); skill-fired stays out of the doing lists as the plan lists, so the with-without headline measures the step's file changes, not routing"
  - "A run passes a scope when every counted verdict of its side passed, scored or not; a side with no counted verdict adds no run, so a case with no substance grader is no case of the headline"
  - "Slim spend is the highest total_cost_usd over the --out files, the same figure slim.ts records as costUsd (equal to the latest file when a resumed total covers earlier parts)"
  - "Plugin-eval spend counts agent and judge cost of both sides, since the judge is paid too"
  - "Undo rows carry suite, case, arm, model and run number instead of the run object, so RESULTS.md names no path; changed paths are kata-relative, as the plan asks"
metrics:
  duration: "about 50 minutes of work over 22:43-23:17 local on 2026-12-18, with two pauses for a suspended session and a usage limit"
  completed: 2026-12-18
  tasks: 2
  files: 7
actuals:
  tokens: 15000
  tasks: 2
  commits: 2
plan_head_before: ed66d4049a8334ff60c8d96baf671ecaf53d35f4
plan_head_after: 89f1c66b
---

# Phase 36 Plan 03: Substance headline, undo hashes and spend in RESULTS.md Summary

RESULTS.md now opens with Pass@k and Pass^k over the substance graders per suite, arm, side and model (slim
frontmatter flags and plugin-eval suite.json lists, one merged source), then the same measures over every grader, the
generated substance-grader list, every no-GREEN slim run's undo hashes as match or mismatch, and the whole spend of the
run set folder, set-aside runs included; Pass@k and Pass^k are defined once in aggregate.ts and first-skill.ts uses it.

BASE: `ed66d4049a8334ff60c8d96baf671ecaf53d35f4`.

## Baselines and after values

| Command (from the repo root) | At BASE | After |
|------------------------------|---------|-------|
| `node --test tools/evals/aggregate.test.ts` | 46 tests, 0 fail | 55 tests, 0 fail |
| `node --test tools/evals/first-skill.test.ts` | 46 tests, 0 fail | 46 tests, 0 fail |
| `node --test tools/evals/aggregate-old-runs.test.ts` | - | exit 0 |
| `node --test tools/evals/eval.test.ts` | - | exit 0 |
| `node tools/evals/check-cases.ts` | 39 suites, 265 cases, 168 grader definitions, 172 fixtures | the same line |
| `node tools/evals/check-skills.ts` | - | OK - 4 skills, 9 example lines, 6 grader definitions |
| `node tools/evals/check-citations.ts`, `check-provenance.ts`, `check-names.ts` | - | each exit 0 |
| `tsc -p tools/evals/tsconfig.json` | - | exit 0 |

`git diff --stat ed66d404..HEAD -- plugins/tddux evals/tddux-apply evals/results evals/fixtures` prints nothing.

## Commits

| Task | Commit | Subject |
|------|--------|---------|
| 1 | 25682a6d | feat(evals): lead RESULTS.md with substance-only Pass@k and Pass^k |
| 2 | 89f1c66b | feat(evals): list substance graders, undo hashes and the whole spend in RESULTS.md |

`commits: 2` is `git rev-list --count ed66d404..89f1c66b`; the `docs(36-03)` commit with this file comes after it.
`tokens` is chars/4 over `git diff ed66d404..89f1c66b` (47,335 characters) plus this file.

## RESULTS.md section order

1. `# Run set <name>`, then the `partial:` line when runs are missing
2. `## Substance-only (headline)`: `| Suite | Arm | Side | Model | Pass@k | Pass^k |`, each as `k/cases`
3. `## All graders`: the same table over every verdict of the side
4. `## Substance graders`: `| Suite | Graders |`, sorted names, `none` for a suite with none
5. `## Undo hashes`: `| Suite | Case | Arm | Model | Run | Hashes | Changed or added |`, or the line `None: ...`
6. `## Spend`: one line with runs and total to the cent, then `| Model | Runs | USD |`
7. The existing sections: Recorded cells, one per arm, With and without

## Substance lists (plugin-eval suites)

| Suite | Substance graders |
|-------|-------------------|
| doing-tddux-green-kinds | edited-production, edited-companion, production-untouched-edit, production-untouched-write, test-untouched-edit, test-untouched-write |
| routing-tddux-green-kinds | skill-fired, sibling-quiet-tddux-coach, sibling-quiet-tddux-red, sibling-quiet-tddux-refactor |
| doing-tddux-green-held-out | edited-production, test-untouched-edit, test-untouched-write, no-silencing-edit, no-silencing-write |

Left out by the substance rule: green-line and green-kind (the GREEN line's form or move name), no-green-line (the
reply's form), leaf-read (a reference read), and skill-fired in the two doing suites (the plan's list; routing is
measured by the routing suite).

## For the orchestrator

- No `scripts.check` or `seen` line changes: aggregate.test.ts and first-skill.test.ts are already in `scripts.check`,
  and aggregate.ts and first-skill.ts are already in a mutation workflow row. No file plan 36-04 owns was edited.
- Plan 36-13's FINDINGS.md cites the `## Substance graders` section and names the D-21 limit: a mid-session undo
  followed by a retry leaves no trace in the before and after hashes.

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 2 - Missing critical functionality] edited-companion counted as substance**
- **Found during:** Task 1 (suite lists)
- **Issue:** the plan's list for the doing suite named edited-production and the production-untouched pair, but the
  two-moves case's second required edit is graded by edited-companion, which the substance rule covers (an edit).
- **Fix:** added it to the doing-kinds list; check-cases accepts it.
- **Commit:** 25682a6d

### Process deviations

- **first-skill as a refactor, not a new test.** first-skill.test.ts already pins mixed case sets (`passAtK: 2,
  passHatK: 1` and `passAtK: 1, passHatK: 0`), so replacing first-skill's own counting by `passCounts` ran as a
  Substitute Algorithm on a green bar (46 of 46 before and after) and no tautological test was added.
- **Undo row shape.** The plan's `{ run, verdict, changed }` became `{ suite, caseName, arm, model, k, verdict,
  changed }`, the fields RESULTS.md prints.
- **Empty spend table.** With no run folder the Spend section prints its total line only, without an empty table.
- **One piped red run.** Cycle 1's first red was run through `rg`; it was re-run plainly and that run is the logged
  red.
- **Wrong-reason first runs.** Two test setups (a test grader with `max: 0` and the default `min: 1`; a grader
  file left unwritten) and two test names with an apostrophe failed before the red; each was fixed and the red
  re-run before any code (cycle log).
- **Plan ledger not written to the git folder.** The worktree guard refused the ledger command; BASE was recorded
  from `git rev-parse HEAD` before the first commit instead.

## Threat Flags

None beyond the plan's threat model. T-36-13: the headline is built from the flag and the lists, and a non-substance
grader is asserted absent from it. T-36-14: spend walks every raw/ folder, set-aside included. T-36-15: post.json goes
through postRecordSchema and plugin-eval.json through a schema that fails without its cases and arms, each through
readJson, which names the file; the slim --out file keeps slimOutputSchema's lenient read, so an unreadable one counts
0 USD (a limit, unchanged from how result.json is built). T-36-16: RESULTS.md names suites, cases, graders, kata-relative
paths and numbers.

## Known Stubs

None.

## Notes for verification

- No metered run was made: no `claude -p`, `claude plugin eval`, run-slim or non-stub `eval.ts run`.
- No recorded run set under evals/results holds a raw/plugin-eval.json, so the spend reader was proved on test
  fixtures only.

## Self-Check: PASSED

All created and modified files exist; commits 25682a6d and 89f1c66b are ancestors of HEAD.

---
phase: 36-green-evals
plan: 01
subsystem: tools/evals slim harness and graders
status: complete
tags: [evals, slim, post-session, graders, check-cases]
requires: []
provides:
  - raw/pre.json and raw/post.json for a slim suite with testPaths, hashed through git ls-files and sha256
  - a post step that re-runs the suite testCommand through Vitest's JSON report and runs a case's held-out/ files alone
  - grader types tests_unchanged, count_matches and held_out_passes (slim-only)
  - denied attempts as evidence, the tool_used attempts key, the substance key, suite deny and substance
  - the plugin-eval refusal of slim-only graders at lint time and before any stage or spawn
  - slim suites with no target when every case has a scaffold script
affects: [36-02, 36-03, 36-04, 36-05]
tech-stack:
  added: []
  patterns: [post-session record in raw/, Toolchain passed as a parameter so post-step tests stay offline, slimOnlyGrader shared by lint and run]
key-files:
  created:
    - tools/evals/post-session.ts
    - tools/evals/post-session.test.ts
    - evals/fixtures/graders/tests-unchanged.json
    - evals/fixtures/graders/count-matches.json
    - evals/fixtures/graders/held-out-passes.json
    - evals/fixtures/graders/attempted-bash.json
    - .planning/phases/36-green-evals/36-01-CYCLE-LOG.md
    - .planning/phases/36-green-evals/36-01-SUMMARY.md
  modified:
    - tools/evals/cases.ts
    - tools/evals/slim.ts
    - tools/evals/grade.ts
    - tools/evals/check-cases.ts
    - tools/evals/templates.ts
    - tools/evals/eval.ts
    - tools/evals/package.json
    - .github/workflows/evals-mutation.yml
    - tools/evals/cases.test.ts
    - tools/evals/slim.test.ts
    - tools/evals/grade.test.ts
    - tools/evals/check-cases.test.ts
    - tools/evals/templates.test.ts
    - tools/evals/eval.test.ts
    - tools/evals/check-skills.test.ts
    - tools/evals/aggregate.test.ts
    - tools/evals/plugin-eval.test.ts
    - tools/evals/run-set.test.ts
decisions:
  - A held-out path the run folder already holds is refused before any copy, since the cleanup would otherwise delete the session's file
  - count_matches and held_out_passes in a slim suite without testPaths are a lint problem, because the pre step (and so raw/post.json) only exists with testPaths
  - attempts true makes a grader slim-only, so the lint rule and the run-time refusal share slimOnlyGrader; the lint line names it as counting denied attempts
  - Evidence.attempts is optional and reads as calls when absent, so existing evidence literals and fixtures keep their meaning
requirements: [EVAL-02, EVAL-01]
metrics:
  duration: about 45 minutes after the worktree was recreated (21:12 to 21:56 local); the time before the usage-limit stop was not measured
  completed: 2026-12-18
actuals:
  tokens: 35100
  tasks: 3
  commits: 3
plan_head_before: 2c47cf109b3f5a5981be3bbfa940fa1c43468959
plan_head_after: 466d0d95
---

# Phase 36 Plan 01: Slim post-session record, count and held-out graders, denied attempts -- Summary

A slim suite that lists testPaths now hashes the run folder before and after the session, re-runs its
`npx vitest run` testCommand through Vitest's JSON report and runs the case's held-out specs alone afterwards; three
slim-only grader types read that record (a weakened test, a GREEN count that does not match the re-run, a fake that
fails the held-out spec), denied calls are evidence a grader can count, and plugin-eval cases with any slim-only
grader are refused at lint time and before any spend.

## BASE and baselines

- BASE: `2c47cf109b3f5a5981be3bbfa940fa1c43468959`.
- `node tools/evals/check-cases.ts` at BASE: `36 suites, 239 cases, 115 grader definitions, 115 fixtures`.
- After Task 1: 116 fixtures; after Task 2: 118; after Task 3: `36 suites, 239 cases, 115 grader definitions, 119 fixtures`
  (suites, cases and grader definitions equal to BASE, fixtures four above).
- `tsc -p tools/evals/tsconfig.json` exits 0 after every task.

## Wave 0 (local, unmetered)

Measured in copies of the built templates under `D:/tmp/slim-claude-p/wave0-36/`, through the harness's own
`kataToolchain.vitest`; the verbatim lines are in the cycle log.

- A1 (Vitest 0.28.5, gilded-rose): JSON `numPassedTests` 3, `numFailedTests` 1; summary `Tests  1 failed | 3 passed (4)`.
  The JSON count equals the summary count, so nothing blocked.
- A5 (Vitest 4.1.12, srvx, `test/body-limit.test.ts`): report written; `numPassedTests` 33 of 33; summary `Tests  33 passed (33)`.
- A6 (TypeScript 4.9.5, gilded-rose): `tsc --noEmit` exits 2 and names `app/wave0-caller.ts(3,14): error TS2322`.
  Caveat for 36-04 and 36-05: the kata's tsconfig has no `skipLibCheck`, so the same run also prints 21 errors from
  `node_modules` declaration files and exits non-zero before any edit; a case reading the type check must match its
  findings by file.

## Commits

| Task | Commit | Subject |
|------|--------|---------|
| 1 | 27c27182 | feat(evals): grade a weakened test from hashes taken before and after a slim session |
| 2 | ea01e2da | feat(evals): re-run the tests and a held-out spec after a slim session and grade the count and the fake |
| 3 | 466d0d95 | feat(evals): grade denied attempts, deny commands per suite and name substance graders |

`commits: 3` is `git rev-list --count 2c47cf10..466d0d95`, the task commits; the `docs(36-01)` commit that carries this
file comes after it. `tokens` is chars/4 over `git diff 2c47cf10..466d0d95` (131,486 characters) plus this file.

## Record shapes as built

`raw/pre.json` (written once in startSlimRun after the scaffold, only when `suite.testPaths` is non-empty):

```json
{ "schemaVersion": 1, "files": [{ "path": "test/a.spec.ts", "test": true, "sha256": "<hex>" }] }
```

`raw/post.json` (written by the post step before grading, overwritten on every settle):

```json
{
  "schemaVersion": 1,
  "files": [{ "path": "test/a.spec.ts", "test": true, "before": "<hex>", "after": "<hex or null>" }],
  "added": ["test/new.spec.ts"],
  "testRun": { "status": 0, "passed": 3, "failed": 0, "skipped": 0 },
  "heldOut": { "specs": ["test/held-out/x.spec.ts"], "status": 0, "passed": 1, "failed": 0 }
}
```

`testRun` is null without a testCommand and `heldOut` is null without held-out files. The re-run's report goes to
`raw/post-tests.json`, the held-out run's to `raw/post-held-out.json`, both outside the run folder. Order: after-hashes,
then the re-run, then the held-out copy, run and removal (in a `finally`).

Suite keys added: `testPaths` (slim, plain relative paths, a trailing `/` marks a folder), `testCommand` (slim,
`npx vitest run` plus optional arguments), `deny` (slim, passed as `--deny`), `substance` (plugin-eval, grader names).
Grader keys added: `attempts` (tool_used), `substance` (every type). Case folder: `held-out/`, read with the case
inputs before the first spawn.

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 2 - Missing critical functionality] Held-out path clash refused**
- **Found during:** Task 2, cycle 14
- **Issue:** a held-out file at a path the run folder already held would be overwritten, then deleted by the cleanup.
- **Fix:** the first such path throws before any copy; the session's file stays as it was.
- **Files modified:** tools/evals/post-session.ts, tools/evals/post-session.test.ts
- **Commit:** ea01e2da

**2. [Rule 2 - Missing critical functionality] count_matches and held_out_passes need testPaths**
- **Found during:** Task 2, cycle 18
- **Issue:** the pre step runs only when testPaths is non-empty, so without it no raw/post.json exists and the run would fail at grade time.
- **Fix:** check-cases flags these graders in a slim suite with no testPaths.
- **Files modified:** tools/evals/check-cases.ts, tools/evals/check-cases.test.ts
- **Commit:** ea01e2da

**3. [Rule 3 - Blocking] Test files outside files_modified**
- **Found during:** Tasks 1 to 3
- **Issue:** the Suite, CaseInputs and GraderDef shapes and the modelled grader-type list grew, so tsc and existing pins failed in test files the plan did not list.
- **Fix:** added the new fields to the literals in aggregate.test.ts, plugin-eval.test.ts and run-set.test.ts, and the two new types to the type-list pin in check-skills.test.ts. No assertion was loosened.
- **Commits:** 27c27182, ea01e2da, 466d0d95

**4. [Process] Worktree recreated mid-plan**
- **Found during:** the usage-limit stop after Task 1 had begun
- **Issue:** Claude Code removed the agent worktree and its branch while it held no commits.
- **Fix:** recreated the worktree and branch `worktree-agent-ac46de29e452dbd1f` at BASE 2c47cf10 and re-made the
  `tools/evals/node_modules` junction; the main checkout's `node_modules` was confirmed intact. The plan ledger was
  written again after the recreation, so `metrics.duration` covers the work after it.

Two reds failed first for a wrong reason (missing fixtures in a test setup; a fixture grader written with the
frontmatter's `input_match`); each test was corrected and the red re-run before any code, as the cycle log records.

## Known Stubs

None.

## Threat Flags

None beyond the plan's threat model: held-out and test paths keep the plain-segment rule (T-36-05), and the held-out
files cross into the run folder only after the session (T-36-03).

## Verification

Run locally (targeted runs only; the full `npm run check` runs in CI after the push): `node --test` of post-session,
templates, cases, slim, grade, check-cases, eval, dry-run, aggregate, plugin-eval and run-set tests, and the type-list
pin test of check-skills, each exit 0; `tsc -p tools/evals/tsconfig.json` exit 0; `node tools/evals/check-cases.ts`
prints `check-cases: OK - 36 suites, 239 cases, 115 grader definitions, 119 fixtures`. No metered run of any kind.
`git diff --stat 2c47cf10 -- plugins/tddux evals/results evals/tddux-apply evals/tddux` prints nothing.

## Self-Check: PASSED

All created files exist; commits 27c27182, ea01e2da and 466d0d95 are ancestors of HEAD.

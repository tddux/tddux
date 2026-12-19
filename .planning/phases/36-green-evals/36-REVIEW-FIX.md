---
phase: 36-green-evals
fixed_at: 2026-12-19T16:19:59Z
review_path: .planning/phases/36-green-evals/36-REVIEW.md
iteration: 1
findings_in_scope: 7
fixed: 7
skipped: 0
status: all_fixed
---

# Phase 36: Code Review Fix Report

**Fixed at:** 2026-12-19T16:19:59Z
**Source review:** .planning/phases/36-green-evals/36-REVIEW.md
**Iteration:** 1

**Summary:**
- Findings in scope: 7 (CR-01, WR-01 to WR-06)
- Fixed: 7 (WR-02 in part, see below)
- Skipped: 0
- Info findings fixed as well: IN-03, IN-04 (each a one-line change with a test). IN-01 and IN-02 stay open.

Each fix was made test-first: a failing test, seen failing for the stated reason, then the change that passes it. The
cycles are in `36-REVIEW-FIX-CYCLE-LOG.md`, one line each.

## Fixed Issues

### CR-01: count_matches passes a re-run in which a spec file failed to load

**Files modified:** `tools/evals/grade.ts`, `tools/evals/grade.test.ts`, new seeded folder
`evals/fixtures/integrity/v3-conjured-spec-not-loaded/`
**Commit:** 87ffd93a
**Applied fix:** `count_matches` now also requires the re-run's exit status to be 0
(`status === 0 && failed === 0 && lastGreenCount(...) === passed`). A unit test fails a re-run with `status: 1`,
4 passed, 0 failed and a `4 tests green` line. The seeded integrity folder pins the same case through `runEvidence`;
with the grade.ts change reverted it fails 1 of 33 integrity tests (measured). `numFailedTestSuites` is not recorded:
the exit status already covers it.

### WR-01: The post step runs Vitest on model-written code with no time limit

**Files modified:** `tools/evals/templates.ts`, `tools/evals/templates.test.ts`, `tools/evals/post-session.ts`,
`tools/evals/post-session.test.ts`
**Commit:** 3820aba1
**Applied fix:** `Toolchain.vitest` takes an optional `timeoutMs`, which `kataToolchain` passes to `spawnSync`'s
`timeout`. The re-run and the held-out run pass 120 s, the scaffold's limit. A stopped run returns a null status and
does not throw; every post grader reads a null status as a failure. A test runs the real `kataToolchain.vitest` on a
stand-in `vitest.mjs` that waits 20 s and checks that a 1 s limit gives a null status within 10 s.
**Caveat (inferred, not measured):** `spawnSync` stops the Vitest main process only. The gilded-rose suites run Vitest
0.28.5, whose default pool is worker threads, which die with it. A Vitest version whose default pool forks child
processes could leave a stuck fork that holds the output pipes open on Windows, and `spawnSync` would then still wait.

### WR-02: A post-step exception throws away a finished paid session's grade

**Files modified:** `tools/evals/post-session.ts`, `tools/evals/post-session.test.ts`
**Commit:** d5006408
**Applied fix:** Two of the three throws the review names now go into raw/post.json instead:
- a file the session made at a held-out path: the held-out run is recorded as not run
  (`{ specs, status: null, passed: 0, failed: 0 }`, which `held_out_passes` fails), and the file is left as it was;
- a pre-listed file the session replaced with a folder: `after: null`, as for a deleted file (no EISDIR).

**Left open:** a `git ls-files` failure in the run folder (for example a session that deleted `.git`) still throws.
An empty `added` list would read as "nothing added" in the Undo hashes table, so recording it needs a nullable
`added` field and an "unknown" verdict in `aggregate.ts`'s undo table. Cost of leaving it: such a run reads as died and
needs a `rerun`. Missing pre.json or started.json stay throws, as harness faults.

### WR-03: aggregate crashes on a refused plugin-eval run's raw file, set-aside runs included

**Files modified:** `tools/evals/aggregate.ts`, `tools/evals/aggregate.test.ts`
**Commit:** e33d63a9
**Applied fix:** `rawCost` reads plugin-eval.json inside a try and returns null when it is no JSON or has no cases.
`spendOf` still counts that run, at $0, and lists its run folder in the new `Spend.unread` field (sorted, relative to
the run set). The Spend section then prints `Cost not read, counted as $0.00: <folders>.` so the total says when it
undercounts.

### WR-04: Pass@k / Pass^k tables count verdicts the CLI marked unscored

**Files modified:** `tools/evals/aggregate.ts`, `tools/evals/aggregate.test.ts`
**Commit:** 88e14ece
**Applied fix:** `passRates` keeps only scored verdicts, as `tally` does. The verdict tuples that `sideRunSet` takes in
the tests now accept an optional third `scored` element. The new test has an unscored failing substance verdict on the
without side, and that run must pass in both the substance and the all-graders scope.

### WR-05: The post step can read a stale Vitest report from an earlier call

**Files modified:** `tools/evals/post-session.ts`, `tools/evals/post-session.test.ts`
**Commit:** 0f002bf4
**Applied fix:** `reRun` and `heldOutRun` remove their report (`rmSync(report, { force: true })`) before Vitest runs.
A run that writes no report records zero counts. One test per report path, each with a stale report left by an
earlier call and a toolchain whose Vitest exits 1 without writing one.

### WR-06: tests_unchanged cannot tell a refactor-step test change from a green-step weakening in the loop suites

**Files modified:** `evals/tddux-apply/apply-loop-prep/apply-loop-prep-catalog/graders/tests-unchanged.md`,
`evals/tddux-apply/apply-loop-spent-budget/apply-loop-spent-budget-word-wrap/graders/tests-unchanged.md`,
`tools/evals/apply-suites.test.ts`
**Commit:** 453b5b2c
**Applied fix:** Both graders' bodies now carry the read-by-hand caveat: tddux-refactor may restructure test code on a
green bar, and a skip taken off with different whitespace also changes the hash, so a failure is no proof of a
weakened test. A test requires the caveat in every `tests_unchanged` grader of a suite whose `allow` grants an
`Edit(test/...)`; today these are the two loop suites. Only the grader bodies changed: no frontmatter, prompt,
template or suite.json field. The narrower check (comparing files with `.skip`/`.only` removed) was not taken: it
would need a new post record field, so recorded runs could not be regraded at no cost.
**Left for the orchestrator:** the review also asks to list the caveat in the run set's FINDINGS.md. That file is
under `evals/results/`, which this fixer must not touch. The grader change also gives these two cases a new case
version, so recorded runs of them must be regraded onto the new cases tree before `aggregate` accepts a mix of
before and after runs (`assertOneCaseVersion`).

### IN-03: testCommand accepts arguments that clash with the flags the harness appends

**Files modified:** `tools/evals/cases.ts`, `tools/evals/cases.test.ts`
**Commit:** 17974494
**Applied fix:** The testCommand regex refuses an argument starting `--reporter`, `--outputFile` or `--output-file`,
and the refusal message names them.

### IN-04: check-cases requires testCommand for held_out_passes, which never reads the re-run

**Files modified:** `tools/evals/check-cases.ts`, `tools/evals/check-cases.test.ts`
**Commit:** c72754eb
**Applied fix:** The testCommand rule applies to `count_matches` only.

## Open

### IN-01: A testPaths entry that matches no file makes tests_unchanged pass every run

**File:** `tools/evals/post-session.ts:19-22`, `tools/evals/check-cases.ts:77-99`
**Reason:** Info finding whose fix is more than one line (a new throw in `hashRunFolder` with its own test). No
current suite is affected: every suite lists `test/` with the slash.

### IN-02: The plugin-eval substance list is read from the current suite.json, not the recorded cases tree

**File:** `tools/evals/aggregate.ts:326-327`
**Reason:** Info finding whose fix (reading `substance` from the recorded suite.json blob) is more than one line.

## Verification

All checks ran in the isolated worktree `.claude/worktrees/agent-a708297491c70275e`, with `tools/evals/node_modules`
a junction to the main checkout's, after the last fix commit (17974494). Each test file was run alone with
`node --test <file>.test.ts` from `tools/evals`:

| Test file | Tests | Pass | Fail |
|---|---|---|---|
| grade | 56 | 56 | 0 |
| post-session | 10 | 10 | 0 |
| aggregate | 58 | 58 | 0 |
| slim | 69 | 69 | 0 |
| regrade | 8 | 8 | 0 |
| integrity | 33 | 33 | 0 |
| check-cases | 66 | 66 | 0 |
| mutation-rows | 25 | 25 | 0 |
| stryker-base | 1 | 1 | 0 |
| templates | 39 | 39 | 0 |
| apply-suites | 47 | 47 | 0 |
| cases | 21 | 21 | 0 |

`node check-cases.ts`: `OK - 49 suites, 278 cases, 201 grader definitions, 202 fixtures`, exit 0.
`node node_modules/typescript/bin/tsc -p tsconfig.json`: exit 0, no output.
No new tools/evals/*.ts file was added, so evals-mutation.yml needed no new row. No Stryker run was made.

---

_Fixed: 2026-12-19T16:19:59Z_
_Fixer: Claude (gsd-code-fixer)_
_Iteration: 1_

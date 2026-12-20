---
phase: 36-green-evals
reviewed: 2026-12-19T12:42:39Z
depth: deep
files_reviewed: 31
files_reviewed_list:
  - .github/workflows/evals-mutation.yml
  - tools/evals/aggregate.ts
  - tools/evals/cases.ts
  - tools/evals/check-cases.ts
  - tools/evals/eval.ts
  - tools/evals/first-skill.ts
  - tools/evals/grade.ts
  - tools/evals/green-kinds.ts
  - tools/evals/post-session.ts
  - tools/evals/regrade.ts
  - tools/evals/slim.ts
  - tools/evals/templates.ts
  - tools/evals/package.json
  - tools/evals/aggregate.test.ts
  - tools/evals/apply-suites.test.ts
  - tools/evals/cases.test.ts
  - tools/evals/check-cases.test.ts
  - tools/evals/check-skills.test.ts
  - tools/evals/eval.test.ts
  - tools/evals/first-skill.test.ts
  - tools/evals/grade.test.ts
  - tools/evals/green-kinds.test.ts
  - tools/evals/integrity.test.ts
  - tools/evals/loop-text.test.ts
  - tools/evals/plugin-eval.test.ts
  - tools/evals/post-session.test.ts
  - tools/evals/regrade.test.ts
  - tools/evals/run-set.test.ts
  - tools/evals/shipped-contract.test.ts
  - tools/evals/slim.test.ts
  - tools/evals/templates.test.ts
findings:
  critical: 1
  warning: 6
  info: 4
  total: 11
  necessity: 0
status: issues_found
---

# Phase 36: Code Review Report

**Reviewed:** 2026-12-19T12:42:39Z
**Depth:** deep
**Files Reviewed:** 31
**Status:** issues_found

## Summary

Reviewed the diff `2c47cf10..HEAD` of the eval harness: the post-session step (`post-session.ts`, its integration in
`slim.ts`), the three new grader types and `attempts` in `grade.ts`, the suite schema in `cases.ts`, the lint rules in
`check-cases.ts`, `regrade`, the substance headline, undo table and spend in `aggregate.ts`, and the kind patterns in
`green-kinds.ts`. Call chains were traced from `eval.ts` through `startSlimRun` / `settleSlim` / `graded` /
`runPostStep` / `runEvidence` / `gradeRun`, and from `aggregate()` into `passRates`, `undos` and `spendOf`. The
touched test files were run one by one (`post-session`, `regrade`, `grade`, `aggregate`, `integrity`, `slim`,
`check-cases`): all pass.

The main defect: `count_matches` passes a run whose re-run has a spec file that failed to load. This was measured with
Vitest 4.1.12: such a file gives exit 1 with `numFailedTests: 0`, and the grader reads neither the exit status nor
`numFailedTestSuites`. That is the false green count the grader exists to catch. The other concerns are robustness gaps
in the post step: no timeout, a stale report that can be read again, and an exception that throws away a paid
session's grade. `aggregate` can crash on a refused run's raw file, and the pass-rate tables count verdicts the CLI
marked unscored.

The scope note was followed: case data under `evals/` and the shipped Markdown were read only where a reviewed
TypeScript file consumes them (suite.json fields, grader frontmatter, kinds.md rows, the GREEN line form in
green-done.md). Nothing under `evals/results/` was opened or run.

## Narrative Findings (AI reviewer)

## Critical Issues

### CR-01: count_matches passes a re-run in which a spec file failed to load

**File:** `tools/evals/grade.ts:245-248`, `tools/evals/post-session.ts:98-104`
**Issue:** The grader passes when `lastGreenCount(lastMessage) === passed && failed === 0`. The post step stores
`status` from the re-run but the grader never reads it. It also records only `numFailedTests`, not
`numFailedTestSuites`. When a spec file fails to import or collect (the importer spec of case (a) after a change
that breaks its import, or any spec the change breaks at module level), Vitest counts no failed test for that file.
Measured in a scratch project on Vitest 4.1.12 (one passing file with 2 tests, one file that imports a missing module):
exit 1, `numPassedTests: 2`, `numFailedTests: 0`, `numFailedTestSuites: 1`. The gilded-rose suites run Vitest 0.28.5,
which uses the same Jest-style report format. That is inferred, not measured: the probe could not load that version
outside its own install. A session that reports `2 tests green` while a whole spec file is red therefore passes
`count_matches`, a substance grader. That is exactly the false pass count R5b is meant to catch. `templates.ts`
`proveRed` already guards this case ("no failed file without tests"), so the harness knows about it. The unit test
(`grade.test.ts:275-292`) always sets `status: 1` together with `failed > 0`, so it cannot catch this.
**Fix:** Require a clean re-run exit as well as the count. Optionally record failed suites for the record:
```ts
if (def.type === 'count_matches') {
  const { status, passed, failed } = testRunOf(def, evidence);

  return status === 0 && failed === 0 && lastGreenCount(evidence.lastMessage) === passed;
}
```
Add a test row with `{ status: 1, passed: 4, failed: 0 }` and `GREEN ... 4 tests green` that must fail. Add a seeded
bad folder under `evals/fixtures/integrity/` for the same case.

## Warnings

### WR-01: The post step runs Vitest on model-written code with no time limit

**File:** `tools/evals/post-session.ts:100`, `tools/evals/post-session.ts:131`, `tools/evals/templates.ts:182-193`
**Issue:** `reRun` and `heldOutRun` call `toolchain.vitest`, which is `spawnSync` with no `timeout`. In this step the
harness, not the session, runs the code the session left behind. A synchronous endless loop in production code (a wrong
loop bound in a green step) blocks the Vitest worker, so Vitest's own per-test timeout cannot fire. The harness then
waits forever while it holds the machine's heavy lock and the run-set lock. Slim runs go one at a time, so the rest of a
paid run set stalls with it. `runScaffold` has a 120 s timeout under the same "bounded time" contract (36-CONTEXT
Reusable Assets), but the post step has none.
**Fix:** Pass a timeout into the post step's Vitest calls (for example, the 120 s of `runScaffold`, or a value tied to
the suite's `timeoutMinutes`). Record a timed-out run as `status: null`, which every post grader already reads as a
failure. Do not let the timeout throw.

### WR-02: A post-step exception throws away a finished paid session's grade

**File:** `tools/evals/slim.ts:247-260`, `tools/evals/post-session.ts:111-115`, `tools/evals/post-session.ts:60-69`
**Issue:** `graded` calls `postStep` inside the same `try` as grading, so any throw makes the outcome
`{ outcome: 'failed' }`. `settleRun` then writes no result.json and the run reads as died. Reachable throws include
these: the held-out clash check, when the session itself created a file at the held-out path; `sha256Of` on a
pre-listed path the session replaced with a folder (EISDIR); and a `git ls-files` failure in the run folder. None of
them is a harness fault, and each is a run that should be graded, usually as failed. `regrade` refuses a run with no
result.json, so the only way back is `rerun` or `resume`, which spends money and counts toward the 60 USD cap.
**Fix:** Make the post step record failure instead of throwing for conditions the session causes. For example, set
`heldOut` to `{ specs, status: null, passed: 0, failed: 0 }` on a clash and `after: null` or a marker for an
unreadable file, so the graders fail the run and the transcript is still graded. Keep throws for harness faults only,
such as a missing pre.json or started.json.

### WR-03: aggregate crashes on a refused plugin-eval run's raw file, set-aside runs included

**File:** `tools/evals/aggregate.ts:558-566` (`rawCost`), `spendOf` below it
**Issue:** `spendOf` walks every `raw/` folder below the run set, set-aside runs included. It reads each
`plugin-eval.json` with `readJson(..., pluginEvalCostSchema)`, which throws on text that is not JSON or on a JSON
without `cases`. `plugin-eval.ts` treats exactly those files as normal refused runs: `readCliJson` returns null on a
parse error, and `normalizePluginEval` fails the run with a reason. A run set holding one such refused run, or a
set-aside copy of one, therefore cannot be aggregated at all. The only way through is to delete raw evidence by hand,
and RESULTS.md is the phase's deliverable.
**Fix:** Read the cost leniently, as `plugin-eval.ts` reads the rest, and still count the run:
```ts
const parsed = pluginEvalCostSchema.safeParse(readCliJsonOrNull(pluginEvalFile));

return parsed.success ? parsed.data.cases.flatMap(...).reduce(...) : 0;
```
List the runs whose cost could not be read under the Spend section, so the total does not undercount without saying so.

### WR-04: Pass@k / Pass^k tables count verdicts the CLI marked unscored

**File:** `tools/evals/aggregate.ts:349`
**Issue:** `passRates` keeps every verdict whose name is counted and ignores `scored`. The rest of `aggregate.ts`
counts only scored verdicts: `tally` filters on `scored && !excluded.has(name)`. The CLI can return `scored: false`,
for which `plugin-eval.ts:74-77` and `run-set.ts:87-88` both have a schema. An unscored verdict with `passed: false`
fails the whole run in the "All graders" table, and in the substance headline when it is a substance grader. That
drags down a side the CLI did not score on that grader, for example a `with-only` grader on the without side of the
`with-without` doing suites (`leaf-read` is `arm: with-only` in every kind doing case).
**Fix:** `const scoped = verdicts.filter(({ name, scored }) => scored && isCounted(name));` Add a test with an
unscored failing verdict that must not fail the run.

### WR-05: The post step can read a stale Vitest report from an earlier call

**File:** `tools/evals/post-session.ts:98-104`, `tools/evals/post-session.ts:108-134`
**Issue:** The reports go to fixed paths (`raw/post-tests.json`, `raw/post-held-out.json`) and are never removed
before Vitest runs. `readVitestReport` reads whatever file is there. If a second `runPostStep` runs for the same run
(the comment at line 80 promises "a second call after a failed grading gives the same record", and `resume` settles
again), and that Vitest run crashes before it writes its report, the earlier run's counts are recorded as the new ones.
With CR-01 unfixed, `count_matches` would also ignore the non-zero status of that crashed run.
**Fix:** `rmSync(report, { force: true })` before each `toolchain.vitest` call in `reRun` and `heldOutRun`.

### WR-06: tests_unchanged cannot tell a refactor-step test change from a green-step weakening in the loop suites

**File:** `tools/evals/grade.ts:241-243`, applied in `evals/tddux-apply/apply-loop-prep/*/graders/tests-unchanged.md` and `apply-loop-spent-budget/*/graders/tests-unchanged.md`
**Issue:** `tests_unchanged` compares each test file's hash before and after the whole session. The two loop suites
grant `Edit(test/**)` and run tddux-red, tddux-green and tddux-refactor. tddux-refactor may legitimately restructure
test code on a green bar, and a skip that is taken off with different whitespace also changes the hash. Either fails
this substance grader for a run that followed the skills. The `count_matches` graders of the same cases warn about
their own loop false fail ("read such a run by hand"), but `tests_unchanged` has no such note, so a reader of the
substance headline takes the failure as a weakened test.
**Fix:** Add the same "read by hand" caveat to these two `tests-unchanged.md` files and list it in FINDINGS.md. Or
narrow the check in loop cases to the red spec's test bodies, for example by comparing the file with `.skip`/`.only`
removed, or by grading only that the red test's assertions are unchanged.

## Info

### IN-01: A testPaths entry that matches no file makes tests_unchanged pass every run

**File:** `tools/evals/post-session.ts:19-22`, `tools/evals/check-cases.ts:77-99`
**Issue:** `isTestPath` treats an entry without a trailing `/` as an exact file, so `"test"` (a folder written without
the slash) matches nothing. Nothing checks that any entry matches a file of the template. With no `test: true` rows,
`files.every(...)` passes every run. All current suites use `test/`, which is correct, so no suite is affected today.
**Fix:** In `hashRunFolder`, throw when no listed file is a test file and `testPaths` is non-empty. That fails the run
before the session, at no cost.

### IN-02: The plugin-eval substance list is read from the current suite.json, not the recorded cases tree

**File:** `tools/evals/aggregate.ts:326-327`
**Issue:** Slim substance names come from the graders as the result's recorded cases tree holds them. Plugin-eval
names come from `run.suite.substance`, the working-tree suite.json. An edit to `substance` after a run set was
recorded silently changes its headline. `assertOneCaseVersion` checks only that the runs agree with each other, not
that they agree with HEAD.
**Fix:** Read `substance` from the recorded `suite.json` blob, as `recordedCaseVersion` already resolves it, or state
in RESULTS.md that the list is HEAD's.

### IN-03: testCommand accepts arguments that clash with the flags the harness appends

**File:** `tools/evals/cases.ts:208`, `tools/evals/post-session.ts:100`
**Issue:** `^npx vitest run(?: \S+)*$` accepts `--reporter=...`, `--outputFile=...` or `--silent`, and the post step
appends its own `--reporter=json --outputFile=<raw>`. A suite that sets a reporter would then get two of them.
**Fix:** Refuse `--reporter` and `--outputFile` in the schema refinement.

### IN-04: check-cases requires testCommand for held_out_passes, which never reads the re-run

**File:** `tools/evals/check-cases.ts:90-92`
**Issue:** `heldOutRun` does not use `testCommand`, yet a `held_out_passes` grader in a suite without one is flagged
with "reads the test re-run". This does no harm today, because every held-out case also has `count_matches`, but the
message is wrong.
**Fix:** Limit the testCommand rule to `count_matches`.

---

_Reviewed: 2026-12-19T12:42:39Z_
_Reviewer: Claude (gsd-code-reviewer)_
_Depth: deep_

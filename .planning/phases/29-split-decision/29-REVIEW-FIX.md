---
phase: 29-split-decision
fixed_at: 2026-12-13T23:22:14Z
review_path: .planning/phases/29-split-decision/29-REVIEW.md
iteration: 1
findings_in_scope: 3
fixed: 3
skipped: 0
status: all_fixed
---

# Phase 29: Code Review Fix Report

**Fixed at:** 2026-12-13T23:22:14Z
**Source review:** .planning/phases/29-split-decision/29-REVIEW.md
**Iteration:** 1

**Summary:**
- Findings in scope: 3 (WR-01, WR-02, WR-03; the eight Info findings were left alone as the brief asked)
- Fixed: 3
- Skipped: 0

Each fix went test first: the new test was run and seen to fail with "Missing expected exception" before the code
changed.

## Fixed Issues

### WR-01: first-skill.ts pools runs of two case versions and ignores results outside the plan

**Files modified:** `tools/evals/aggregate.ts`, `tools/evals/first-skill.ts`, `tools/evals/first-skill.test.ts`
**Commit:** b9b16f7a
**Applied fix:** The two guards moved out of `aggregate()` into exported functions in aggregate.ts,
`assertPlanCoversResults(runSetDir, plan)` and `assertOneCaseVersion(recorded)` (with a `RecordedRun` type,
`{ run, casesTree }`). `aggregate()` and first-skill.ts's `readRuns` both call them, so there is one implementation.
`readRuns` collects each finished run's `casesTree` next to its row and checks them before returning; `Row` is
unchanged.
**Tests:** first-skill.test.ts, "the run reader refuses a recorded result the plan does not name, as aggregate does"
and "the run reader refuses a case whose runs saw two versions of it, and reads an unchanged case under two cases
trees". The existing aggregate.test.ts tests for both guards still pass on the moved code.

### WR-02: first-skill.ts aborts with a bare ENOENT on any finished run without a copied trace

**Files modified:** `tools/evals/first-skill.ts`, `tools/evals/first-skill.test.ts`
**Commit:** a46321e2
**Applied fix:** `readRuns` refuses any run whose suite's backend is not plugin-eval, before the unfinished-run
branch, with `<arm>/<model>/<case>/run-<k>: first-skill reads plugin-eval traces only; suite <suite> is <backend>`.
The usage notes list this exit-1 case.
**Tests:** first-skill.test.ts, "the run reader refuses a run of a suite whose backend copies no trace, finished or
not, naming the run and the suite" (an unfinished run, then the same run finished without a trace file).

### WR-03: The narrowed cases-tree guard ignores suite.json, which sets the CLI's --ablation and --scaffold

**Files modified:** `tools/evals/grade.ts`, `tools/evals/aggregate.ts`, `tools/evals/aggregate.test.ts`
**Commit:** 53028005
**Applied fix:** `recordedCaseTree` in grade.ts became `recordedCaseVersion`. It returns
`<case folder id>:<suite.json blob id>` from the recorded tree, so a suite.json change between two recorded trees
counts as a new version of every case in that suite. aggregate.ts was its only caller. Because the guard is shared
since WR-01, first-skill.ts refuses this state too.
**Tests:** aggregate.test.ts, "aggregate refuses a case whose runs saw two versions of it or of its suite.json, and
accepts runs of an unchanged case under two cases trees". The test now writes a suite.json (every real suite has
one) and adds a third tree that changes only suite.json, which is refused. The unchanged case under two trees still
passes.

## Verification

All checks ran in the main checkout, `D:/projects/github/LayZeeDK/lz-engineering-claude-plugins`, on branch
gsd/v0.1.2. No worktree was used: the tests and `tsc` need `tools/evals/node_modules` (zod, typescript), and a
hand-made worktree has none.

- `node --test aggregate.test.ts aggregate-old-runs.test.ts first-skill.test.ts grade.test.ts` (from tools/evals):
  112 pass, 0 fail after the last fix.
- `node node_modules/typescript/bin/tsc -p tsconfig.json` (from tools/evals): exit 0 after each fix.
- `node tools/evals/first-skill.ts evals/results/split-29`: planned runs 666, unfinished 0, stale 0, exit 0, after
  each fix.
- `node tools/evals/eval.ts aggregate evals/results/split-29`: exit 0 after WR-01 and after WR-03.
- Each arm of split-29 (baseline, full-fold, green-consults-tpp) records 2 distinct cases trees, so on the real run set
  the multi-tree path of the shared guard ran, suite.json check included, and passed.
- Not run (shared-machine rules): Stryker, the full `npm run check`, and the other test files in tools/evals.

---

_Fixed: 2026-12-13T23:22:14Z_
_Fixer: Claude (gsd-code-fixer)_
_Iteration: 1_

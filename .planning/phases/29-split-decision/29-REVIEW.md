---
phase: 29-split-decision
reviewed: 2026-12-13T23:09:49Z
depth: deep
files_reviewed: 16
files_reviewed_list:
  - tools/evals/aggregate.ts
  - tools/evals/aggregate.test.ts
  - tools/evals/grade.ts
  - tools/evals/first-skill.ts
  - tools/evals/first-skill.test.ts
  - tools/evals/green-asks.ts
  - tools/evals/green-asks.test.ts
  - tools/evals/variants.ts
  - tools/evals/variants.test.ts
  - tools/evals/check-names.ts
  - tools/evals/check-names.test.ts
  - tools/evals/check-skills.ts
  - tools/evals/package.json
  - .github/workflows/evals-mutation.yml
  - evals/fixtures/graders/quiet-tddux-green.json
  - evals/fixtures/graders/skill-fired-tddux-green.json
findings:
  critical: 0
  warning: 3
  info: 8
  total: 11
  necessity: 0
status: issues_found
---

# Phase 29: Code Review Report

**Reviewed:** 2026-12-13T23:09:49Z
**Depth:** deep
**Files Reviewed:** 16
**Status:** issues_found

## Summary

Reviewed the phase 29 eval tooling: the green-ask suite generator (`green-asks.ts`), the first-Skill-call reader
(`first-skill.ts`), the variant-ref check (`variants.ts`), the narrowed cases-tree guard in `aggregate.ts` with the
`recordedRoot` / `recordedCaseTree` split in `grade.ts`, the binary-file change in `check-names.ts`, the
`descriptionCap` export, the two grader fixtures, the `check` script and the mutation workflow's `seen` list. Calls
were followed into `run-set.ts`, `stage.ts`, `plugin-eval.ts`, `port-cases.ts` and `cases.ts`.

Measured: `node --test` passes for first-skill (25), green-asks (37), variants (37), aggregate (46) and check-names
(64). No `as` cast other than `as const`, no non-null `!` and no `any` in the new files (`rg --pcre2` scan, exit 0
with only prose hits). The template repo was traced by hand: every twin's test fails on the template except the
gk-12 one, as documented. The two fixtures' `inputMatch` patterns reject `tddux-green-done` and accept a plugin
prefix as intended.

The main concern: `first-skill.ts` computes the phase's primary metric but has neither of the two integrity guards
that `aggregate.ts` enforces over the same run set (results from two versions of a case, results outside the plan).
This phase's run set is clean only because the old-wording GK-03 runs were set aside by hand (29-AFK-LOG.md,
19:25Z). The narrowed `aggregate.ts` guard also compares only the case folder, so a `suite.json` change between
cases trees goes unnoticed. No findings rise to Critical: nothing here ships with the plugin, and the recorded
results are not wrong today.

## Warnings

### WR-01: first-skill.ts pools runs of two case versions and ignores results outside the plan

**File:** `tools/evals/first-skill.ts:106-156`
**Issue:** `readRuns` reads `resultSchema` but never looks at `result.casesTree`. Its only staleness test is
`result.ref !== run.ref` (line 146). A run of a case that was reworded after it ran (the GK-03 case this phase
reworded in 8c372b1a) counts toward Pass@k, Pass^k, A1 and the Sonnet expansion together with runs of the new
wording. `aggregate.ts:425-442` refuses exactly that state ("has results from 2 versions of the case"), so the two
tools can disagree on one run set: aggregate refuses and first-skill reports. Likewise `aggregate.ts:402-412`
refuses result.json files the plan no longer names. `readRuns` only visits planned runs, so after a change to
run-set.json or recheck.json, results outside the plan are dropped from FIRST-SKILL.md without notice. The report
text ("a case with an unfinished or stale run is left out until it is rerun", line 379) promises more than the code
checks.
**Fix:** Move the two guards out of `aggregate()` into exported functions in aggregate.ts and call them from
`firstSkill()` before `summarize`. For example:
```ts
// aggregate.ts
export function assertPlanCoversResults(runSetDir: string, plan: readonly PlannedRun[]): void { /* lines 401-412 */ }
export function assertOneCaseVersion(rows: readonly { run: PlannedRun; casesTree: string | null }[]): void { /* lines 427-442 */ }

// first-skill.ts, in firstSkill()
const plan = planRuns(readRunSet(dir), roots);
assertPlanCoversResults(dir, plan);
const rows = readRuns(dir, plan, { allowStub: values['allow-stub'] });
```
`Row` then needs `casesTree` (or `readRuns` runs the check itself). Add one test per guard in first-skill.test.ts.

### WR-02: first-skill.ts aborts with a bare ENOENT on any finished run without a copied trace

**File:** `tools/evals/first-skill.ts:140`
**Issue:** `readFileSync(`${run.runDir}/raw/trace-with.jsonl`)` runs for every finished run, whatever the suite's
backend. Only the plugin-eval backend copies `trace-with.jsonl` (`plugin-eval.ts:251`). A finished slim-backend run
has no such file, so a run set that holds any slim suite makes the whole command throw
`ENOENT: no such file or directory` with no run named. `grade.ts:369-373` handles the same missing file as an
"unchecked" reason. The usage line (line 6) does not say the tool reads plugin-eval suites only.
**Fix:** Refuse a non-plugin-eval suite up front with a message that names it, or mark the run's calls as unknown:
```ts
if (run.suite.backend !== 'plugin-eval') {
  throw new Error(`${runFolder(run.arm, run.model, run.recorded.case, run.k)}: first-skill reads plugin-eval traces only; suite ${run.recorded.suite} is ${run.suite.backend}`);
}
```
Put the check before line 129, so it also covers unfinished runs, and add a test.

### WR-03: The narrowed cases-tree guard ignores suite.json, which sets the CLI's --ablation and --scaffold

**File:** `tools/evals/aggregate.ts:430-436`, `tools/evals/grade.ts:140-148`
**Issue:** Before 4debdc00, an arm whose results recorded two cases trees was refused outright. Now
`recordedCaseTree` compares only `<tree>:<suite>/<case>`, the case folder. The suite-level `suite.json` sits outside
that folder, and it sets `ablation` and `scaffold`, which `plugin-eval.ts:40-42` passes to the CLI as `--ablation`
and `--scaffold`. Suppose a commit between two parts of a run set flips a suite from `ablation: none` to
`with-without`, or drops `scaffold: true`. Every case folder keeps its tree id, the guard passes, and runs made under
two different CLI invocations land in one cell's numbers: the state the guard was written to refuse ("they compare
different tests").
**Fix:** Compare the suite's `suite.json` blob too, for example with a version key of
`${caseTree}:${git rev-parse <tree>:<suite>/suite.json}` in `caseVersion`, or a separate per-suite check that runs
when the arm records several trees. Add a test that changes only `suite.json` between the two trees and expects the
refusal.

## Info

### IN-01: Row.runs is computed with a mutable Map and never read

**File:** `tools/evals/first-skill.ts:65,108-110,122`
**Issue:** No production code reads `Row.runs`. `kindCases` and `renderReport` use `rows.length` instead, and only
the test fixture sets the field. The `plan.forEach(... runs.set(...))` block exists only to fill it.
**Fix:** Remove the field and lines 108-110, or make `kindCases` and the expanded list read it so it is the one
source of truth.

### IN-02: Row.group is typed string although green-asks.ts exports the Group union

**File:** `tools/evals/first-skill.ts:67,84,116`
**Issue:** `group` falls back to `'-'` and is typed `string`, so a typo in a group comparison
(`run.group === 'tpp-name'`, as at line 274) type-checks. `green-asks.ts:26` already defines `Group`.
**Fix:** Type it `Group | null`, with `groups.find(...) ?? null`, and render `'-'` only in the report.

### IN-03: The generator writes scaffold.sh with mode 0o755, but the committed files are 100644 and the drift test ignores mode

**File:** `tools/evals/green-asks.ts:405`
**Issue:** `git ls-files -s` shows all 60 committed routing-green `scaffold.sh` files at 100644, like every other
scaffold script in the repo. Regenerating on Linux or macOS sets the executable bit and shows a mode change in
`git status`. The byte-for-byte drift test (`green-asks.test.ts:382-391`) compares content only, so it cannot catch
this.
**Fix:** Drop `{ mode: 0o755 }` to match the committed files and the repo's convention.

### IN-04: scaffoldScript and testFile interpolate text without guarding its shape

**File:** `tools/evals/green-asks.ts:201-208,382-394`
**Issue:** `scaffoldScript` is exported and takes any record. It writes paths unquoted into `mkdir -p` and `cat >`,
and appends `EOF` straight after each file's text. A text that does not end in `\n`, or that holds a line `EOF`,
breaks the heredoc. `testFile` writes test names into single quotes without escaping. The constant template
satisfies all of these today, so nothing fails.
**Fix:** In `scaffoldScript`, throw when a path fails `/^[\w./-]+$/`, a text lacks a final newline, or a text holds
an `EOF` line. Write test names with `JSON.stringify(name)`.

### IN-05: variants.ts ignores git show's status in pairing and lets a git or pluginDir error escape uncaught

**File:** `tools/evals/variants.ts:145-151,181-195`
**Issue:** `pairing` takes `gitIn(...).stdout` without checking `status`. A tddux-tpp SKILL.md missing from either
branch reads as `''` and is reported as "must be green-consults-tpp's plus one ... line", which points the wrong
way. The `missing` problem from `variantProblems` does name the real cause. `pluginTree` and `pluginDir` throw on a
ref with zero or two plugin folders, and the script entry has no try/catch, so the run ends with a stack trace
instead of a problem line. Extra positional arguments are ignored without notice.
**Fix:** Return `null` from `tpp` on a non-zero status and skip the pairing check in that case. Wrap the entry in
the try/catch form `first-skill.ts:469-478` uses, and refuse more than one positional.

### IN-06: check-names skips the content of any file holding a NUL anywhere, UTF-16 text included

**File:** `tools/evals/check-names.ts:137-138`
**Issue:** The comment says "as git judges one", but git looks only at the first 8000 bytes. Here, one NUL anywhere
in a large text file, or any UTF-16 file (for example PowerShell `Out-File` output), drops the whole content from
the old-name scan. Only the path is still checked.
**Fix:** Accept this as the documented limit, or check only the first 8000 bytes, which matches git's rule.

### IN-07: for...of loops where the owner's rule asks for Array methods

**File:** `tools/evals/green-asks.ts:402-406,417-421`, `tools/evals/variants.ts:186-188`, `tools/evals/first-skill.ts:471-473`
**Issue:** Lars's rule (lars-type-safety) is to use Array methods (`forEach`, `map`) rather than loops outside
performance-critical code. None of these loops is performance-critical.
**Fix:** `twinCases.forEach((twin) => { ... })`, `arms.forEach(...)`, `problems.forEach((problem) => console.log(problem))`.

### IN-08: Stub results with --allow-stub can drive --expand into recheck.json

**File:** `tools/evals/first-skill.ts:324-337,456-467`
**Issue:** `expansionKeys` does not exclude `stub` rows. `first-skill.ts <dir> --allow-stub --expand
claude-sonnet-5-5` writes expansion keys taken from dry-run outcomes into the run set's recheck.json. That file
plans paid runs once the set is run for real. `aggregate.ts` restricts `--allow-stub` to dry runs and does not
plan from stub results.
**Fix:** Filter `!run.stub` in `expansionKeys`, or refuse `--expand` together with `--allow-stub`.

## Disposition (orchestrator, 2026-12-14)

WR-01, WR-02 and WR-03 are fixed (b9b16f7a, a46321e2, 53028005; 29-REVIEW-FIX.md). The orchestrator re-ran the
checks: tsc clean, 112 of 112 tests in the four touched test files, first-skill.ts on split-29 at 666 planned, 0
unfinished, 0 stale, and aggregate exit 0 with RESULTS.md unchanged.

The info items stay open; none changes a phase 29 number or blocks a merge:

- IN-01, IN-02, IN-07: tidiness in eval tools; left for the next change to those files (the owner's Array-method rule
  applies then).
- IN-03, IN-04: generator output is guarded by the drift tests on this platform; no template today hits the edge
  cases.
- IN-05: variants.ts errors surface as a stack trace or a misleading pairing line, never a wrong pass; the variant
  spike is finished.
- IN-06: the old-name scan is a hygiene guard on ASCII Markdown and TypeScript; no NUL or UTF-16 file is tracked in its
  scope.
- IN-08: a paid run needs Lars's approval, which stops a stub-planned expansion before it spends; worth fixing before
  the next metered eval that uses --expand.

---

_Reviewed: 2026-12-13T23:09:49Z_
_Reviewer: Claude (gsd-code-reviewer)_
_Depth: deep_

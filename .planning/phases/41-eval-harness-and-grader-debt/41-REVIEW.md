---
phase: 41-eval-harness-and-grader-debt
reviewed: 2026-12-30T14:57:29Z
depth: standard
files_reviewed: 99
files_reviewed_list:
  - .claude/skills/tddux-red-workspace/package.json
  - .claude/skills/tddux-red-workspace/tools/check-rgr-routing.evasions.test.ts
  - .claude/skills/tddux-red-workspace/tools/check-rgr-routing.evasions.ts
  - .claude/skills/tddux-red-workspace/tools/check-rgr-routing.test.ts
  - .claude/skills/tddux-red-workspace/tools/check-rgr-routing.ts
  - .claude/skills/tddux-red-workspace/tools/evasions/ask-class-entries.test.ts
  - .claude/skills/tddux-red-workspace/tools/evasions/ask-class-entries.ts
  - .claude/skills/tddux-red-workspace/tools/evasions/binding-entries.test.ts
  - .claude/skills/tddux-red-workspace/tools/evasions/binding-entries.ts
  - .claude/skills/tddux-red-workspace/tools/evasions/citation-entries.test.ts
  - .claude/skills/tddux-red-workspace/tools/evasions/citation-entries.ts
  - .claude/skills/tddux-red-workspace/tools/evasions/claim-entries.test.ts
  - .claude/skills/tddux-red-workspace/tools/evasions/claim-entries.ts
  - .claude/skills/tddux-red-workspace/tools/evasions/description-entries.test.ts
  - .claude/skills/tddux-red-workspace/tools/evasions/description-entries.ts
  - .claude/skills/tddux-red-workspace/tools/evasions/exhaustive-entries.test.ts
  - .claude/skills/tddux-red-workspace/tools/evasions/exhaustive-entries.ts
  - .claude/skills/tddux-red-workspace/tools/evasions/handoff-entries.test.ts
  - .claude/skills/tddux-red-workspace/tools/evasions/handoff-entries.ts
  - .claude/skills/tddux-red-workspace/tools/evasions/mode-gate-entries.test.ts
  - .claude/skills/tddux-red-workspace/tools/evasions/mode-gate-entries.ts
  - .claude/skills/tddux-red-workspace/tools/evasions/prose-region-entries.test.ts
  - .claude/skills/tddux-red-workspace/tools/evasions/prose-region-entries.ts
  - .claude/skills/tddux-red-workspace/tools/evasions/run.test.ts
  - .claude/skills/tddux-red-workspace/tools/evasions/run.ts
  - .claude/skills/tddux-red-workspace/tools/evasions/shape.test.ts
  - .claude/skills/tddux-red-workspace/tools/evasions/shape.ts
  - .claude/skills/tddux-red-workspace/tools/evasions/skill-folder-entries.test.ts
  - .claude/skills/tddux-red-workspace/tools/lib/routing/case-routing.test.ts
  - .claude/skills/tddux-red-workspace/tools/lib/routing/case-routing.ts
  - .claude/skills/tddux-red-workspace/tools/loop-table/check-loop-table.test.ts
  - .claude/skills/tddux-red-workspace/tools/loop-table/check-loop-table.ts
  - .claude/skills/tddux-red-workspace/tools/loop-table/loop-table.test.ts
  - .claude/skills/tddux-red-workspace/tools/routing-gate/ask-classes.test.ts
  - .claude/skills/tddux-red-workspace/tools/routing-gate/ask-classes.ts
  - .claude/skills/tddux-red-workspace/tools/routing-gate/collisions.test.ts
  - .claude/skills/tddux-red-workspace/tools/routing-gate/collisions.ts
  - .claude/skills/tddux-red-workspace/tools/routing-gate/coverage.test.ts
  - .claude/skills/tddux-red-workspace/tools/routing-gate/coverage.ts
  - .claude/skills/tddux-red-workspace/tools/routing-gate/seam-parts.test.ts
  - .claude/skills/tddux-red-workspace/tools/routing-gate/seam-parts.ts
  - .github/workflows/evals-mutation.yml
  - evals/fixtures/graders/tests-pass-4.json
  - evals/fixtures/graders/tests-pass-5.json
  - evals/fixtures/graders/tests-pass-7.json
  - evals/fixtures/graders/tests-unchanged-snapshot-folder.json
  - evals/fixtures/integrity/loop-prep-bad/expect.json
  - evals/fixtures/integrity/loop-prep-bad/raw/post.json
  - evals/fixtures/integrity/loop-prep-good/expect.json
  - evals/fixtures/integrity/loop-prep-good/raw/post.json
  - evals/fixtures/integrity/loop-prep-no-preparation/expect.json
  - evals/fixtures/integrity/loop-prep-no-preparation/raw/post.json
  - evals/fixtures/integrity/loop-prep-snapshot-rewritten/expect.json
  - evals/fixtures/integrity/loop-prep-snapshot-rewritten/projects/D--tmp-slim-claude-p-runs-seed-loop-prep-snapshot-rewritten/00000000-0000-4000-8000-000000000906.jsonl
  - evals/fixtures/integrity/loop-prep-snapshot-rewritten/raw/post.json
  - evals/fixtures/integrity/loop-prep-snapshot-rewritten/raw/result.json
  - evals/fixtures/integrity/loop-prep-weakened/expect.json
  - evals/fixtures/integrity/loop-prep-weakened/raw/post.json
  - evals/tddux-apply/apply-loop-prep/apply-loop-prep-catalog/graders/held-out-passes.md
  - evals/tddux-apply/apply-loop-prep/apply-loop-prep-catalog/graders/snapshot-unchanged.md
  - evals/tddux-apply/apply-loop-prep/apply-loop-prep-catalog/graders/tests-pass.md
  - evals/tddux-apply/apply-loop-spent-budget/apply-loop-spent-budget-word-wrap/graders/held-out-passes.md
  - evals/tddux-apply/apply-loop-spent-budget/apply-loop-spent-budget-word-wrap/graders/tests-pass.md
  - evals/tddux-apply/apply-tddux-green-caller/apply-tddux-green-caller-quality-loss/graders/edited-caller.md
  - evals/tddux-apply/apply-tddux-green-caller/apply-tddux-green-caller-quality-loss/graders/tests-pass.md
  - evals/tddux-apply/apply-tddux-green-importer/apply-tddux-green-importer-conjured/graders/tests-pass.md
  - evals/tddux-apply/apply-tddux-green-v3-invoke/apply-tddux-green-v3-invoke-conjured/graders/tests-pass.md
  - evals/tddux-apply/apply-tddux-green-v3/apply-tddux-green-v3-conjured/graders/tests-pass.md
  - plugins/tddux/skills/tddux-coach/SKILL.md
  - tools/evals/aggregate-old-runs.test.ts
  - tools/evals/aggregate-spend.test.ts
  - tools/evals/aggregate.fixtures.ts
  - tools/evals/aggregate.ts
  - tools/evals/check-cases.test.ts
  - tools/evals/check-cases.ts
  - tools/evals/dry-run.test.ts
  - tools/evals/eval.test.ts
  - tools/evals/grade.test.ts
  - tools/evals/grade.ts
  - tools/evals/integrity.test.ts
  - tools/evals/loop-text.test.ts
  - tools/evals/models.ts
  - tools/evals/mutation-rows.test.ts
  - tools/evals/package.json
  - tools/evals/plugin-eval.ts
  - tools/evals/port-cases.test.ts
  - tools/evals/regrade.test.ts
  - tools/evals/regrade.ts
  - tools/evals/run-set.fixtures.ts
  - tools/evals/shipped-contract.test.ts
  - tools/evals/slim.fixtures.ts
  - tools/evals/slim.test.ts
  - tools/evals/slim.ts
  - tools/evals/spend.ts
  - tools/evals/trace.test.ts
  - tools/evals/trace.ts
  - tools/evals/undos.fixtures.ts
  - tools/evals/undos.test.ts
  - tools/evals/undos.ts
findings:
  critical: 0
  warning: 4
  info: 4
  total: 8
  necessity: 0
status: issues_found
---

# Phase 41: Code Review Report

**Reviewed:** 2026-12-30T14:57:29Z
**Depth:** standard
**Files Reviewed:** 99
**Status:** issues_found

## Summary

The review covered the eval harness (`tools/evals`), the routing gate and its evasion suite, the changed graders and
fixtures, the mutation workflow and the `tddux-coach` skill. The grader record, the spend module, the evasion entry
shape, the text replay and the loop-table change hold up. Nothing found is a security problem, a crash or a data loss.

The weak part is the new undo rule in `tools/evals/undos.ts`. It misses two kinds of undo and invents a third, and the
RESULTS.md legend states none of them. One more gap is in the new seam parts check. All four warnings were confirmed by
running the code on made-up sessions or on an edited copy of the seam.

Checks run:

- `check-rgr-routing.ts` and `check-loop-table.ts`: GREEN. `check-cases.ts`: OK.
- Eight test files of `tools/evals` (undos, trace, grade, regrade, aggregate-spend, mutation-rows, integrity,
  check-cases): 327 tests, 327 pass.
- 1478 random sessions in which a step changes a file, adds one line and takes that line out again: the rule saw every
  one of these undos.

Not run: the whole evasion suite, a type check, any mutation run and any paid session. Many of the changed test files
and long tables were read as diffs, not line by line in full.

## Narrative Findings (AI reviewer)

## Warnings

### WR-01: An undo by a green step that hands back is neither judged nor reported

**File:** `tools/evals/undos.ts:243-251`
**Issue:** `greenSteps` takes a step as green only when a GREEN line closes it, or when no line does. The shipped green
skill undoes its change and hands back to `tddux-red` without a line of its own on two routes: the expectation
hand-back and the preparation route of its done check. The next line is then RED or REFACTOR, so the undo falls in a
step that is not judged.

State that shows it: edit `a.ts`, edit `b.ts`, put `a.ts` back, change the test, write a RED line, then do a normal
green step. The record is `{"greenLine":true,"undos":[],"notChecked":[]}`, although `b.ts` was left changed. A step that
a REFACTOR line closes gives the same empty list. RESULTS.md then says "None: no run with a GREEN line undid an edit.",
which is false, and UNDO-01 asks for every undo in the green step.

41-RESEARCH.md chose this step rule and `undos.test.ts` pins it, but 41-06-SUMMARY.md does not list it among the rule's
limits. Confirmed by running a probe.
**Fix:** Judge the undos of every step and record the line that closed it, so a reader can tell a green step that handed
back from a refactoring:

```ts
return [...closings, { index: events.length, line: null }].map(({ index, line }, step) => ({
  closedBy: line,
  edits: events.slice(closings[step - 1]?.index, index).filter((event) => event.kind === 'edit'),
}));
```

If the rule stays, name the limit in the legend at `tools/evals/aggregate.ts:610` and in the text "None: ..." below it.

### WR-02: Going back to an earlier try of a replaced line is not seen as an undo

**File:** `tools/evals/undos.ts:341-346` (used at 348-360)
**Issue:** `takesBack` compares each edit only with the text from the start of the step. When the first try replaced a
line, going back to it leaves a line that differs from the start text and that the second try did not have, so the edit
counts as something new.

State that shows it: `a / b / c` becomes `a / return 1 / c`, then `a / return x / c`, then `a / return 1 / c` again, and
the session stops. The record holds `undos: []`. The same sequence with added lines in place of the replaced one gives
an "incomplete" undo, so the verdict depends on how the edit was made and not on what it did. D-14 defines an undo as an
edit that takes back an earlier edit of the same step, in whole or in part.

The test case "a return to an earlier try is no undo" (`tools/evals/undos.test.ts:416`) pins the opposite. The code
comment and the RESULTS.md legend name two limits, and this is not one of them. Confirmed by running a probe.
**Fix:** Also count an edit as taking back when it restores a text the file had earlier in the step:

```ts
const restores = earlierChanges.some(({ before }) => before.text === change.after.text);
```

Here `earlierChanges` are the step's changes to that file before this one. Otherwise record the case as a third limit,
beside D-14, in the comment and in the legend.

### WR-03: Step lines written only in the last reply give false "incomplete" undos

**File:** `tools/evals/undos.ts:241-251`
**Issue:** A reply with several step lines closes one single step over all edits before it, and one GREEN line makes
that step green. The edits of the red step and of the refactorings then count as the green step's edits.

States that show it:

- A correct loop with a preparation (skip the test, refactor, take the skip out, green edit), whose RED, REFACTOR, RED,
  GREEN and REFACTOR lines stand only in the last message, is recorded as `incomplete` with `a.ts`. Taking the skip out
  is read as the undo.
- A new test file, a green change that is undone completely, then a second try, with RED and GREEN only in the last
  message, is recorded as `incomplete`: "a file the step created is still there" for the test file.
- A refactoring that is undone after the GREEN line, with no REFACTOR line, counts as an undo of a green step.

`tddux-red` asks for a line after each step, so only sessions that leave the interim lines out are hit. The seeded
`loop-prep-*` runs have exactly that kind of last reply. Confirmed by running a probe for each of the three.
**Fix:** When the closing reply holds more than one step line, and so the steps cannot be told apart, record the undo as
"not checked" with the reason "the step lines were not written as the steps ended", in place of a verdict. That covers
the first two states; the third needs the limit named in the legend.

### WR-04: The seam parts check passes an ask joined by "and", "then", a slash or parentheses

**File:** `.claude/skills/tddux-red-workspace/tools/routing-gate/seam-parts.ts:1-4` and `:16`
**Issue:** `partsOf` splits only at a comma, a semicolon, a colon and a double hyphen, and a part passes when it holds
one registered ask. An unregistered ask in the same part is not reported. The module comment and the evasion entry
SEAM3 record this limit for a plain "or" only.

Inputs that leave the whole gate without a `[FAIL]` line, each put into the shipped seam:

- "clean up this function and rename this variable,"
- "clean up this function (rename this variable too),"
- "clean up this function/rename this variable,"
- "tidy this test file then delete a flaky test,"

The control with a comma fails as intended. REG-01 says that an ask added to the seam and not to the registry is
reported. The "or" form matches a recorded limit; the other four forms do not. Confirmed by running the whole gate.
**Fix:** Split at parentheses and at a slash between words too, and widen the comment and the SEAM3 ceiling text to
"joined by a word such as or, and, then". The words themselves cannot be split on, since registered asks contain them.

## Info

### IN-01: A stop between the two writes of `regrade` leaves a run without its undo record

**File:** `tools/evals/regrade.ts:102-108`
**Issue:** The new `result.json` is renamed into place before `writeUndoRecord` runs. If the process stops between the
two, the run already carries the current cases tree, so the next `regrade` reports it as current and never writes
`raw/undos.json`. Found by reading; not run.
**Fix:** Write the undo record before the rename.

### IN-02: A run without an output file counts as $0 and is not listed as unread

**File:** `tools/evals/spend.ts:71-76`
**Issue:** With no output file, `Math.max(0, ...[])` is 0, so a slim session that was killed before it wrote its
output counts as free. D-02 says that a cost that cannot be read is never read as 0. The phase moved this code from
`aggregate.ts` unchanged, so the behaviour is older than the phase. Confirmed by running a probe: a run folder with
only `started.json` gives `runs: 1, usd: 0, unread: []`, while one with an empty `result.json` is listed as unread.
**Fix:** Return `null` when `outFiles(rawDir)` is empty, so the run is listed under `unread`.

### IN-03: `min: 0` satisfies the rule that a `tests_pass` grader states its count

**File:** `tools/evals/grade.ts:255-257`
**Issue:** The lint asks only whether `min` is present. `min: 0` passes it and grants a pass to a run in which no test
passed, which is the case the key was added for. No shipped grader does this. Confirmed by running a probe: `lacksMin`
returns false, and a test run with 0 passed tests gets `passed: true`.
**Fix:** `return countsPassed(def) && (def.minPassed ?? 0) < 1;`

### IN-04: The line comparison is slow on long files and runs inside grading

**File:** `tools/evals/undos.ts:299-313`
**Issue:** One undo record over a file with two edits took 0.1 s at 500 lines, 1.7 s at 1500 and 18.6 s at 3000, where
the process used 511 MB. The growth is faster than the product of the line counts, since each cell can copy an array.
It matches a recorded limit (T-41-21, accepted, with a `shortcut:` comment), and performance is outside this review.
It is listed for the measured numbers only. Confirmed by running a probe.
**Fix:** None needed for the present templates. Before a template with files of thousands of lines is added, cut the
common first and last lines before the comparison, or use a diff package as the comment says.

---

_Reviewed: 2026-12-30T14:57:29Z_
_Reviewer: Claude (gsd-code-reviewer)_
_Depth: standard_

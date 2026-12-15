---
phase: 34-green-kinds-and-strategy
reviewed: 2026-12-15T09:28:53Z
depth: standard
files_reviewed: 16
files_reviewed_list:
  - tools/evals/green-kinds.ts
  - tools/evals/green-kinds.test.ts
  - tools/evals/shipped-text.ts
  - tools/evals/shipped-text.test.ts
  - tools/evals/check-skills.ts
  - tools/evals/check-skills.test.ts
  - tools/evals/loop-text.test.ts
  - tools/evals/shipped-contract.test.ts
  - tools/evals/leaf-read-text.test.ts
  - tools/evals/identity.test.ts
  - tools/evals/package.json
  - .claude/skills/tddux-red-workspace/tools/loop-table/loop-table.ts
  - .claude/skills/tddux-red-workspace/tools/loop-table/loop-table.test.ts
  - .claude/skills/tddux-refactor-workspace/tools/check-hygiene.ts
  - .claude/skills/tddux-refactor-workspace/tools/check-hygiene.test.ts
  - .github/workflows/evals-mutation.yml
findings:
  critical: 0
  warning: 2
  info: 6
  total: 8
  necessity: 0
status: fixed
---

# Phase 34: Code Review Report

**Reviewed:** 2026-12-15T09:28:53Z
**Depth:** standard
**Files Reviewed:** 16
**Status:** issues_found

## Summary

Scope: 048a3c7e..29e08295, excluding `.planning/**`, the 16 code and test files the brief names. The shipped
Markdown (plugins/tddux/**, README.md, CHANGELOG.md) was read only for statements the code contradicts; none found.

Targeted runs, one file each, all green on 29e08295 (measured): green-kinds.test.ts 128/128, shipped-text.test.ts
18/18, leaf-read-text.test.ts 29/29, shipped-contract.test.ts 67/67, identity.test.ts 53/53, loop-text.test.ts
174/174, check-skills.test.ts 127/127, loop-table.test.ts 13/13, check-hygiene.test.ts 19/19, and
mutation-rows.test.ts 25/25 (the workflow's row-i `seen` list). No Stryker run, no eval, no tsc (no TypeScript was
changed).

The new parsing code is correct on the shipped text and its seeded tests exercise each branch. The two warnings are
about the gates around it: the row-i mutation run at break 100 is set to fail on mutants the tests cannot or do not
kill (WR-01, predicted from the mutants Stryker's own regex library generates, not from a Stryker run), and the
GREEN-example check lets three leaves lose their example without a red test (WR-02). No instruction to act was found
in the review, summary or log files read.

## Warnings

### WR-01: Row i (break 100) will keep surviving regex mutants in green-kinds.ts and shipped-text.ts

**File:** `tools/evals/green-kinds.ts:96`, `tools/evals/green-kinds.ts:111`, `tools/evals/green-kinds.ts:126`,
`tools/evals/green-kinds.ts:33`, `tools/evals/shipped-text.ts:55-57`
**Issue:** Stryker 10.1.1's Regex mutator runs weapon-regex 2.0.6 at mutation level 1
(`packages/instrumenter/src/mutators/regex-mutator.ts` at tag v10.1.1). A probe that imports the installed
weapon-regex shows that level 1 emits a "Quantifier removal" mutant for every `\s+` (to `\s`) and every `\d+` (to
`\d`), and anchor removals for `^` and `$` (measured). In green-kinds.ts:

- Equivalent, so no test can kill them: every regex at lines 96, 111 and 126 runs on `fold(leaf)` (line 109), and
  `fold` (shipped-text.ts:29-31) turns each whitespace run into one space, so `\s+` and `\s` match the same text.
  That is 4 mutants at line 111, 4 at line 96 and 3 at line 126: 11 in all.
- Killable but not killed: `\d+` to `\d` at line 111 (twice) and line 96. Every step number in the seeded tests
  (green-kinds.test.ts:415, :427) and in the shipped leaves has one digit. The same goes for removing `^` and `$` from
  parseMove's regex at line 33: no test cell has text before or after the code span.
- shipped-text.ts `steps()` (`/^(?=\d+\. )/m` at line 55, `/^(\d+)\. /` at line 57) has the same `\d+` gap. The
  `steps` test at shipped-text.test.ts:71-79 uses single-digit steps only and no "N. " in the middle of a line.

With `thresholds.break: 100` (stryker.base.ts), any one of these fails the row. This is a prediction, not a
measurement; the row-i run in progress settles it.
**Fix:** Write a literal space where the input is folded, so there is no quantifier to remove, and add the missing
cases:
```ts
// green-kinds.ts: the text is folded, so one space is the only separator
/(?:^| (to) |, | (?:or|and) )(\d+)(?:\(([a-z])\))?/g                                   // line 96
/\bsteps? (\d+(?:\([a-z]\))?(?:(?:, | (?:to|or|and) )\d+(?:\([a-z]\))?)*)/gi           // line 111
/\bthe ([a-z]+(?:-[a-z]+)* (?:paragraph|exception)|stop list)\b/gi                      // line 126
```
```ts
// green-kinds.test.ts: a two-digit step and text around a move's code span
assert.deepEqual(stepReferenceProblems('steps 9 to 11', seededSkill), ['no step 9', 'no step 10', 'no step 11']);
assert.throws(() => parseKindRows(`${indexHead}| K | c. | x \`reuse\` | [kind-k.md](kind-k.md) |\n`), /unknown move cell/);
assert.throws(() => parseKindRows(`${indexHead}| K | c. | \`reuse\` x | [kind-k.md](kind-k.md) |\n`), /unknown move cell/);
```
Add a Decision procedure with a step 10 and a mid-line "2. " to the `steps` test in shipped-text.test.ts.

### WR-02: Three kind leaves can lose their GREEN example and every test stays green

**File:** `tools/evals/green-kinds.test.ts:108`
**Issue:** `none` reports a missing example only when the row has a named move (`own !== undefined`). The pair row
(Two moves) and the two "taken" rows (Fix in place, Outside ruling) are checked only when they already have an
example line; delete the example from kind-two-moves.md, kind-fix-in-place.md or kind-outside-ruling.md and the test
still passes. The comment at lines 95-97 says the two-moves leaf shows a two-name example, but nothing makes it
exist. Every one of those leaves has an example today (kind-two-moves.md:43, kind-fix-in-place.md:30,
kind-outside-ruling.md:25), so the stricter rule holds on the current text.
**Fix:**
```ts
const none = row.move.form !== 'none' && lines.length === 0 ? [`${row.leaf}: no GREEN example line`] : [];
```

## Info

### IN-01: The step-number alternative of the sub-step marker can never decide a match

**File:** `tools/evals/green-kinds.ts:120`
**Issue:** In `(?:^\d+\.|[:;.])\s+\(x\)\s`, the full stop that ends `^\d+\.` is itself matched by `[:;.]`. So any
text the first alternative matches, the second matches too, and the first is never needed. The comment at lines
105-107 ("right after the step's number or a colon, semicolon or full stop") describes two cases where the code has
one.
**Fix:** Use `[:;.]\s+\(x\)\s` and say in the comment that the full stop after the step's number counts as a full
stop.

### IN-02: The step-list regex ignores case, but the regexes that read its match do not

**File:** `tools/evals/green-kinds.ts:96`, `tools/evals/green-kinds.ts:111`, `tools/evals/green-kinds.ts:120`
**Issue:** Line 111 matches with `i`, so it accepts "steps 5 To 7" and "step 7(A)". `namedSteps` (line 96, no `i`)
then skips " To 7" without saying so, which drops steps 6 and 7 from the check. The marker regex (line 120, no `i`)
looks for "(A)" and reports a part the skill does have. The shipped leaves never write either form, so nothing fails
today.
**Fix:** Add the `i` flag to line 96, and lower-case `letter` before line 120 builds the marker.

### IN-03: Two test names promise a narrower pin than the test checks

**File:** `tools/evals/green-kinds.test.ts:349-359`, `tools/evals/green-kinds.test.ts:61`
**Issue:** The test "green-done.md check 4 exempts the at-bound outcome..." reads all of green-done.md
(`check4 = fold(readFileSync(...))`), so the sentence could move to check 5 and the test would still pass. It also
sits between the `leafAbsent` table and that table's `muirTestEach`. Separately, the test "each kind leaf opens with
its title and a Recognize by line" finds the Recognize by line anywhere in the file (`lines.find`), not at the start.
**Fix:** Cut check 4 out of the done-checks section (for example from `4. **No unasked behavior.**` to `5. **`)
before counting, and move the test below line 363. Check `lines[2]` (the line after the title and a blank line)
instead of `lines.find`.

### IN-04: kinds.md's own step reference is not checked against the skill

**File:** `tools/evals/green-kinds.test.ts:436-441`
**Issue:** `stepReferenceProblems` runs only on the leaves. The index's move cell "the move taken (not classified at
step 4)" (kinds.md:18) names a step too, and renumbering the skill would leave it stale with every test green. The
parser pins that cell's exact spelling (green-kinds.ts:28), so a fix there touches the map as well.
**Fix:** Also run `stepReferenceProblems(kindsIndex(), skill)` in that test.

### IN-05: Two assertions in the repoRoot test cannot fail

**File:** `tools/evals/shipped-text.test.ts:82-83`
**Issue:** `assert.equal(repoRoot, evalRepo(process.env))` repeats repoRoot's definition (shipped-text.ts:10), and
the `skillText` assertion compares the function with a read of the same path built from the same `repoRoot`. The
test name says these functions read "the checkout", but neither assertion would notice if they read some other tree.
Only the `transformationNames` assertions (lines 84-85) check real content.
**Fix:** Drop the two assertions, or assert a fixed fact of the checkout instead (for example that
`skillText('tddux-green')` contains `name: tddux-green`).

### IN-06: Small leftovers

**File:** `tools/evals/green-kinds.ts:32`, `tools/evals/check-skills.test.ts:536`
**Issue:** `parseMove` is exported but only `parseKindRows` in the same file calls it. `const refusal ='...'` is
missing the space after `=`.
**Fix:** Stop exporting `parseMove`, and write `const refusal = '...'`.

---

_Reviewed: 2026-12-15T09:28:53Z_
_Reviewer: Claude (gsd-code-reviewer)_
_Depth: standard_

## Triage

2026-12-15, Claude (orchestrator). Each finding checked against the file and line it cites; all hold. Row i of Evals
mutation was still running on 2cff831f at triage, so WR-01's survivor count is a prediction; its literal-space part
is proved from the code (folded text has single spaces) and stands either way.

| Id | Decision | Edit |
| --- | --- | --- |
| WR-01 | Fix | In the regexes that only read folded text (green-kinds.ts and shipped-text.ts lines the finding names), use a literal space instead of `\s+`. Add tests that kill the `\d+` -> `\d` mutants (a two-digit step) and parseMove's anchor-removal mutants (text around a code span, which must throw). |
| WR-02 | Fix | Require a GREEN example in every leaf whose move form is not `none`, not only named moves; the test fails first by seeding a leaf without one, as the existing tests do. |
| IN-01 | Fix | Drop the `^\d+\.` alternative the `[:;.]` class always covers, and make its comment describe the one case. |
| IN-02 | Fix | Make the regexes that read the step-list match case-insensitive like the step-list regex, so "steps 5 To 7" and "step 7(A)" read as written; tests first. |
| IN-03 | Fix | Scope the "check 4" test to check 4's item of green-done.md, and the "Recognize by" test to the line after the title, so each test name says what it checks. |
| IN-04 | Fix | Check kinds.md's own step reference against the skill, as the leaves' references are checked. |
| IN-05 | Fix | Replace the two assertions that cannot fail with ones that can (or drop them, saying why in the reply). |
| IN-06 | Fix | Unexport `parseMove` if nothing outside its file needs it (check the test file); add the missing space in check-skills.test.ts:536. |

## Fix results

2026-12-15, Claude (fix agent). Red and green runs per finding: 34-04-CYCLE-LOG.md, "Fix round (code review)".

- WR-01: fixed. Literal spaces in the three folded-text regexes; `steps 10 to 12`, two move-cell throws and a shipped-text `steps` case (steps 9 and 10, mid-line "2. " and "3. ") kill the `\d+` and anchor mutants, each shown red against a hand-made mutant; row i in CI settles the count.
- WR-02: fixed. Every move form but `none` needs a GREEN example; a seeded pair, taken and not-classified test was red first.
- IN-01: fixed. Marker regex is `[:;.]\s+\(x\)\s`, the comment names the number's full stop; behaviour unchanged.
- IN-02: fixed. `namedSteps` matches with `i` and lower-cases the part letter; its test was red first.
- IN-03: fixed. The check-4 test reads check 4's item only and sits after the `leafAbsent` rows; the Recognize by check reads `lines[2]`; both red on a seeded scratch tree where the old test stayed green.
- IN-04: fixed. kinds.md's step reference is checked against the skill; red on a seeded scratch tree.
- IN-05: fixed. The two assertions are replaced by `name: tddux-green` in `skillText('tddux-green')`; red on a tree with another SKILL.md, where the old test passed.
- IN-06: fixed. `parseMove` is no longer exported (no other caller); the space is added.

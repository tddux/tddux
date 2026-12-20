---
phase: 35-wider-green-done-checks
fixed_at: 2026-12-18
review_path: .planning/phases/35-wider-green-done-checks/35-REVIEW.md
iteration: 1
findings_in_scope: 8
fixed: 8
skipped: 0
status: all_fixed
---

# Phase 35: Code Review Fix Report

**Fixed at:** 2026-12-18
**Source review:** .planning/phases/35-wider-green-done-checks/35-REVIEW.md
**Iteration:** 1
**Where it ran:** the main checkout on branch gsd/v0.1.2 (no worktree, per the orchestrator's brief). Every check
below ran in that checkout, so the numbers reproduce from the tree as committed.

**Summary:**
- Findings in scope: 8 (fix scope `all`: CR-01, WR-01..WR-03, IN-01..IN-04)
- Fixed: 8
- Skipped: 0

Each shipped sentence was changed test-first: its pin in `tools/evals/loop-text.test.ts` was changed or added first,
`node --test tools/evals/loop-text.test.ts` was run and failed (count per finding below), then the shipped text was
edited and the file passed, 239/239 each time. IN-03 (README wording) and IN-04 (line wrap only) needed no pin.

## Fixed Issues

### CR-01: The tests are not run again after the edits a formatter's diff mode shows

**Files modified:** `plugins/tddux/skills/tddux-green/SKILL.md`, `tools/evals/loop-text.test.ts`
**Commit:** 9db7eacb
**Red before the edit:** 2 of 239 failing (the `projectCheckSentences` row and the order test "runs lint again
after a formatter change").
**Applied fix:** the rerun trigger now reads:
"When the formatter changed a line, or you made a change its diff mode showed, run the test runs above again, then
lint."
The optional change to the fix-round stop ("a test red after the formatter's change") was not made: with the rerun
now firing after the diff-mode edits, those edits are the formatter's change that the stop already names, so the
smallest wording that closes the finding is the trigger alone.
**Status:** fixed: requires human verification (when the rerun fires is logic, not syntax).

### WR-01: A type check found only through its config file can write build output across the project

**Files modified:** `plugins/tddux/skills/tddux-green/SKILL.md`, `tools/evals/loop-text.test.ts`
**Commit:** 9d20656e
**Red before the edit:** 1 of 239 failing (the widened type-check row).
**Applied fix:** the type-check clause now reads:
"run the type check as the project defines it, in a mode that writes no files, such as `tsc --noEmit`, and read
only its findings in those production files; a type check that cannot run without writing files is not run, and one
sentence before the GREEN line names it."
The review's second suggestion, scoping "The script, target or config only tells which tool and settings the project
uses" to lint and the formatter, was not made: the type-check clause right after it says "as the project defines
it", which already overrides it for the type check, and the orchestrator asked for the smallest wording that closes
the emit risk.

### WR-02: The importer run puts other packages' test files under this project's runner

**Files modified:** `plugins/tddux/skills/tddux-green/SKILL.md`, `tools/evals/loop-text.test.ts`
**Commit:** f1e1e244
**Red before the edit:** 1 of 239 failing (the widened importer-run row in `widerRunSentences`).
**Applied fix:** one clause added to the importer-run sentence:
"as one plain command with the project's own runner, taking only the files its config covers, so a package with its
own runner config is left to that package's suite; when there is no such file, there is no importer run."
The review's per-package-command alternative was not taken, per the orchestrator's guidance (one clause). Check 1's
"the importer run" stays singular, so `doneCheckPhrases` needed no change, and "The importer run reaches test files
in other packages too." stays true for packages that share the runner config.
**Status:** fixed: requires human verification (which files the run takes is logic).

### WR-03: A direct `npx <tool>` command from CLAUDE.md is rejected, but the same text in a package script is allowed

**Files modified:** `plugins/tddux/skills/tddux-green/SKILL.md`, `plugins/tddux/skills/tddux-red/SKILL.md`,
`plugins/tddux/skills/tddux-refactor/SKILL.md`, `tools/evals/loop-text.test.ts`
**Commit:** 0c35922b
**Red before the edit:** 3 of 239 failing (the shared `testCommandSentences` row, once per skill).
**Applied fix:** the shared sentence, word for word the same in all three skills (the `testCommandSentences` rows
check each copy at count 1), now reads:
"`npx` or `npm exec` without `--no` or `--no-install` is allowed, as the command itself or in a script or target's
body, only for a tool already in a `node_modules/.bin` of the project or its workspace root, named with no version
and no `--package` or `-p`."
The limits are unchanged; only where the allowance holds widened, in the same words the build-wrapper sentence uses.

### IN-01: The reason given for trying no other candidate after a project-check stop is not true in general

**Files modified:** `plugins/tddux/skills/tddux-green/SKILL.md`, `tools/evals/loop-text.test.ts`
**Commit:** 50285be1
**Red before the edit:** 1 of 239 failing (the fix-round stop row).
**Applied fix:** the parenthesis was dropped; the sentence now reads "... undo the change, the fixes and the
formatter's edits as the undo paragraph says, try no other candidate, write no GREEN line, and stop, ...".
The review's alternative reason, "(the step has already used its one round of fixes)", was applied first and then
replaced before the commit was final (amended, not pushed): the same stop also fires on "a test red after the
formatter's change", which can happen with no round of fixes, so that reason is not true in every case either.

### IN-02: The in-loop GREEN timing sentence does not name the project's checks

**Files modified:** `plugins/tddux/skills/tddux-green/SKILL.md`, `tools/evals/loop-text.test.ts`
**Commit:** 6d1de0eb
**Red before the edit:** 1 of 239 failing (the `loopSentences` row).
**Applied fix:** the sentence now reads:
"Inside it, write the GREEN line as soon as the runs after the change, the project's checks and the done checks pass
(with no shell tool, as soon as the change is made and the checks pass), ..."
The line break inside "as soon as the / change is made" was joined while the sentence was edited.

### IN-03: README drops "in this reply" from the fast-suite cost rule

**Files modified:** `README.md`
**Commit:** 87fc1600
**Applied fix:** "unless its last run in the same reply took a minute or more".

### IN-04: Three added shipped lines run well past the files' wrap width

**Files modified:** `plugins/tddux/references/green-done.md`, `plugins/tddux/skills/tddux-red/SKILL.md`
**Commit:** b519a3ce
**Applied fix:** the three named lines (green-done.md's No refactoring line, its No silencing line, and tddux-red's
install line) were re-wrapped to 120 columns. `git diff --word-diff=porcelain` shows no added or removed word. Other
long lines in these files that the review did not name (for example green-done.md's check 5 "A collaborator or seam
is never exempt" line) were left as they are.

## Verification

All run in the main checkout after the last commit:

- `node --test tools/evals/<f>.test.ts`: loop-text 239/239, shipped-contract 75/75, leaf-read-text 29/29,
  green-kinds 139/139, shipped-text 21/21, identity 53/53; 0 failing.
- `node tools/evals/check-skills.ts`: OK (4 skills, 9 example lines, 6 grader definitions).
- `node .claude/skills/tddux-red-workspace/tools/check-rgr-routing.ts`: RGR-ROUTING GREEN.
- `node .claude/skills/tddux-red-workspace/tools/loop-table/check-loop-table.ts`: LOOP-TABLE GREEN.
- `node .claude/skills/tddux-refactor-workspace/tools/check-hygiene.ts`: hygiene GREEN (214 files).
- `tsc -p tools/evals/tsconfig.json`: exit 0.
- `LC_ALL=C rg -l "[^\x00-\x7F]" plugins/tddux README.md CHANGELOG.md`: exit 1 (no non-ASCII file).

README.md and CHANGELOG.md describe the type check, the importer run and the test command at a level these fixes do
not contradict, so neither needed a further change.

---

_Fixed: 2026-12-18_
_Fixer: Claude (gsd-code-fixer)_
_Iteration: 1_

---
phase: 35-wider-green-done-checks
reviewed: 2026-12-18T02:33:59Z
depth: deep
files_reviewed: 13
files_reviewed_list:
  - CHANGELOG.md
  - README.md
  - plugins/tddux/references/green-done.md
  - plugins/tddux/skills/tddux-green/SKILL.md
  - plugins/tddux/skills/tddux-green/references/kind-fix-in-place.md
  - plugins/tddux/skills/tddux-red/SKILL.md
  - plugins/tddux/skills/tddux-refactor/SKILL.md
  - tools/evals/green-kinds.test.ts
  - tools/evals/leaf-read-text.test.ts
  - tools/evals/loop-text.test.ts
  - tools/evals/shipped-contract.test.ts
  - tools/evals/shipped-text.test.ts
  - tools/evals/shipped-text.ts
findings:
  critical: 1
  warning: 3
  info: 4
  total: 8
  necessity: 0
status: issues_found
---

# Phase 35: Code Review Report

**Reviewed:** 2026-12-18T02:33:59Z
**Depth:** deep
**Files Reviewed:** 13
**Status:** issues_found

## Summary

Scope: `git diff 76e9976a HEAD` on the 13 listed files, read against the whole of tddux-green SKILL.md,
green-done.md, kind-fix-in-place.md, the run paragraphs of tddux-red and tddux-refactor, and 35-SPEC.md. Findings
already recorded as fixed or ruled on in 35-01-INSTRUCTION-REVIEW.md and 35-02-INSTRUCTION-REVIEW.md (R6-4, R9-4,
O8-A, R4-5, R3-N2, F8, R4-2, the `uv run` / `cargo test` exemption, the one-minute rule, own-lines attribution) are
not raised again; none of the findings below repeats one of them.

Checks run (measured): `node --test` passes on every changed test file: loop-text 239/239, green-kinds 139/139,
leaf-read-text 29/29, shipped-contract 75/75, shipped-text 21/21. `tsc -p tools/evals/tsconfig.json` exits 0. The
six shared run sentences are pinned at count 1 in each of tddux-red, tddux-green and tddux-refactor, and between them
they cover the whole shared block with no unpinned words in between, so the three copies cannot drift apart without
a red test. `assertInOrder` asserts what the eight inline copies it replaced asserted. No pin was found that a
weakened sentence would pass.

What is wrong: one sentence pair leaves a silent skip of the test rerun after the formatter's diff-mode edits, so a
GREEN line can rest on runs made before the step's last edit (CR-01). Three sentences can lead a model into writing
files outside the change, a false "already red" stop in a monorepo, or dropping the project's highest-precedence
test command (WR-01 to WR-03). The rest is wording and documentation (IN-01 to IN-04).

Necessity was assessed against `~/.claude/gsd-core/references/necessity-review.md`; no necessity finding survived
the evidence rule (check 6's no-shell sentence and its pins are asked for by spec R6's acceptance line).

## Narrative Findings (AI reviewer)

## Critical Issues

### CR-01: The tests are not run again after the edits a formatter's diff mode shows, so check 1 has no run after the last edit

**File:** `plugins/tddux/skills/tddux-green/SKILL.md:136-142` (with `plugins/tddux/references/green-done.md:17-22`)
**Issue:** The formatter paragraph has two routes. In the diff-mode route ("When the formatter has a diff mode that
shows lines, such as `gofmt -d`, `black --diff` or `rustfmt --check`, run that and make only the changes it shows on
the change's lines"), the formatter writes nothing; the step makes those edits by hand. The rerun trigger that follows
is "When the formatter changed a line, run the test runs above again, then lint." Read literally, it does not fire
after the diff-mode route, because the formatter changed no line. The step then goes on to lint and to "When no check
that ran has a finding on the change's lines, step 8 runs the done checks." No test run is made after the step's last
edit. Done check 1 reads `<n>` "from the runner's own summaries of the runs after the step's last edit". So one of two
things happens. Either the model takes the count from runs made before the hand edits, and the GREEN line says tests
pass on code no test ran against. Or check 1 fails on a correct green. The fix-round stop has the same gap: "a test red
after the formatter's change" can never be seen in the diff-mode route, because nothing runs. The diff-mode route is
the one the text prefers for Go, Python and Rust. In Python a hand-applied `black --diff` hunk changes indentation,
and indentation is semantic there, so an untested edit is a real risk, not a cosmetic one.
**Fix:** Make the rerun trigger cover both routes, and update its pin in `loop-text.test.ts` (the `projectCheckSentences`
row and the order test "runs lint again after a formatter change") test-first:
```text
When the formatter changed a line, or you made a change its diff mode showed, run the test runs above
again, then lint.
```
Optionally also make the fix-round stop read "a test red after the formatter's change or a change its diff mode
showed".

## Warnings

### WR-01: A type check found only through its config file can write build output across the project

**File:** `plugins/tddux/skills/tddux-green/SKILL.md:105-111`
**Issue:** The type check is "found where the test command is found ..., or in the tool's own config file", and is run
"as the project defines it". In a TypeScript project whose only definition is `tsconfig.json`, the command a model
builds is `tsc` or `tsc -p tsconfig.json`. That emits JavaScript unless the config sets `noEmit`, and with no `outDir`
it writes a `.js` file beside every source file in the project. `tsc -b` (a common "typecheck" script in monorepos)
also writes `.tsbuildinfo` and build output. Nothing in the paragraph covers this: "Never run a script or target that
formats or fixes the whole project, or a write or fix mode on any other file" names format and fix modes, and a model
will not read compiler emit as either. The result is many untracked files written outside the change. The undo
paragraph does not remove them, since undo reverses "your own edits". Two neighbouring sentences also point different
ways. "The script, target or config only tells which tool and settings the project uses" applies to all three checks,
and the next sentence says to "run the type check as the project defines it", which reads as running the script
itself.
**Fix:** State the no-emit rule, and scope the "only tells which tool" sentence to lint and the formatter. For
example: "The script, target or config tells which tool and settings the project uses; run lint and the formatter as
that tool's installed binary (...). Run the type check as the project defines it, in a mode that writes no output,
such as `tsc --noEmit`, and read only its findings in those production files; a type check that only runs as a build
that writes output is not run, and the sentence before the GREEN line names it." Pin the new clause at count 1.

### WR-02: The importer run puts other packages' test files under this project's runner in one command, which can turn a correct green into an "already red" stop

**File:** `plugins/tddux/skills/tddux-green/SKILL.md:87-91, 152-157`
**Issue:** The importer run is "every test file that imports one, ... as one plain command with the project's own
runner", and "The importer run reaches test files in other packages too." In a workspace where each package has its
own runner config (per-package Jest or Vitest configs, transforms, path aliases, test environments), another
package's test file run under this project's runner and config fails to collect or compile. The undo paragraph then
takes over. It undoes the change and runs the same command: still red. It compares the edits and runs again: still
red. It concludes "it was red before this step" and stops, telling the developer to fix or skip a test that is not
broken. Every green on a module that another package's tests import stops this way. The failure is safe (no false
GREEN line), but the stop message is wrong, and inside tddux-red's loop the loop ends. This was not covered by D3 or
R2-F3, which dealt with how far the run reaches and how it is counted, not with which runner config the files need.
**Fix:** Run each package's importer files with that package's own test command, one plain command per package, and
let check 1 sum those runs: "...run together every test file that imports one, ..., as one plain command per package,
with the test command of the package that holds the files". Adjust check 1's "the importer run" to "the importer
runs" and update the `widerRunSentences` and `doneCheckPhrases` pins.

### WR-03: A direct `npx <tool>` command from CLAUDE.md is rejected, but the same text in a package script is allowed

**File:** `plugins/tddux/skills/tddux-green/SKILL.md:63-72` (same sentences in `plugins/tddux/skills/tddux-red/SKILL.md:89-98` and `plugins/tddux/skills/tddux-refactor/SKILL.md:74-83`)
**Issue:** The form sentence bars "no form that can download a tool (such as `npx` without `--no` or `--no-install`
...)" from the command itself, and "a line that holds more than that is not the project's command". The exception
("`npx` or `npm exec` without `--no` or `--no-install` is allowed there only for a tool already in a
`node_modules/.bin` ...") applies only "there", inside a script or target's body. So a CLAUDE.md, AGENTS.md or
`.claude/rules` line such as "run tests with `npx vitest run`" is disqualified even when vitest is installed, while
`"test": "npx vitest run"` in package.json is accepted. This is a very common way for a project to name its test
command, and it sits in the tier the precedence sentence says wins. The step silently falls back to a lower tier,
which may be a different command, for example a `vitest` script that starts watch mode. With no other source, it
stops with "no test command can be found". Nothing lets the model make the safe change (`npx --no vitest run`),
because adding an option is not among the listed transforms (drop a pipe, redirect or filter; turn a `cd` into a
script or path option).
**Fix:** Apply the same tool-is-installed exception to a command taken directly, in all three skills, word for word
the same, and update the shared pins: "`npx` or `npm exec` without `--no` or `--no-install` is allowed, as the command
itself or in a script or target's body, only for a tool already in a `node_modules/.bin` ..., named with no version
and no `--package` or `-p`". Alternatively, add "add `--no` to an `npx` whose tool is already installed" to the
allowed transforms.

## Info

### IN-01: The reason given for trying no other candidate after a project-check stop is not true in general

**File:** `plugins/tddux/skills/tddux-green/SKILL.md:132-133`
**Issue:** "try no other candidate (a second candidate meets the same project check)". A lint finding often comes
from the candidate's form, such as a nested ternary, `prefer-const` or a long line, and the next candidate may not
have it. Stopping is the safer choice and was accepted (W5). But the parenthesis states a reason that is false for
form-specific findings, and a model that sees it is false may decide the rule does not apply.
**Fix:** Give the real reason, or drop the parenthesis: "try no other candidate (the step has already used its one
round of fixes)".

### IN-02: The in-loop GREEN timing sentence does not name the project's checks

**File:** `plugins/tddux/skills/tddux-green/SKILL.md:244-246`
**Issue:** "write the GREEN line as soon as the runs after the change and the done checks pass" says nothing of the
type check, formatter and lint, which come between the runs and the done checks. Step 8 orders them correctly, so this
is not a contradiction. Still, "as soon as" can be read as permission to write the line before the checks run.
**Fix:** "as soon as the runs after the change, the project's checks and the done checks pass", and update the
`loopSentences` pin.

### IN-03: README drops "in this reply" from the fast-suite cost rule

**File:** `README.md:158-159`
**Issue:** "unless its last run took a minute or more" reads as if a slow fast suite never runs again. The skill runs
it once in every reply ("so its first run in a reply always happens"), and CHANGELOG.md:60 says "in the reply"
correctly.
**Fix:** "unless its last run in the same reply took a minute or more".

### IN-04: Three added shipped lines run well past the files' wrap width

**File:** `plugins/tddux/references/green-done.md:52` (133 chars), `plugins/tddux/references/green-done.md:65` (152 chars), `plugins/tddux/skills/tddux-red/SKILL.md:108` (150 chars)
**Issue:** The touched paragraphs were re-wrapped elsewhere (Q8, R3-4). These three lines were not, which makes the
diffs harder to read and goes against the files' 120-character convention.
**Fix:** Re-wrap them with no word changed. The pins fold whitespace with `\s+`, so they stay green.

---

_Reviewed: 2026-12-18T02:33:59Z_
_Reviewer: Claude (gsd-code-reviewer)_
_Depth: deep_

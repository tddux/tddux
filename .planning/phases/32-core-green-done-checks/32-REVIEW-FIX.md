---
phase: 32-core-green-done-checks
fixed_at: 2026-12-14T20:20:10Z
review_path: .planning/phases/32-core-green-done-checks/32-REVIEW.md
iteration: 1
findings_in_scope: 7
fixed: 7
skipped: 0
deferred: 2
status: all_fixed
---

# Phase 32: Code Review Fix Report

**Fixed at:** 2026-12-14T20:20:10Z
**Source review:** .planning/phases/32-core-green-done-checks/32-REVIEW.md
**Iteration:** 1

**Summary:**
- Findings in scope: 7 (WR-01, WR-02, WR-03, IN-02, IN-03, IN-05, IN-06), chosen by the orchestrator's brief
- Fixed: 7
- Skipped: 0
- Deferred to the milestone review: 2 (IN-01, IN-04), out of scope by the brief

Every fix ran in the main checkout on branch gsd/v0.1.2 (no worktree; the brief named the main checkout and no other
agent was editing). Each added or tightened check was shown failing first, as each section says. The scratch copies
used for that were made in the session scratchpad and deleted afterwards. No gate, floor or pin was loosened.

## Fixed Issues

### WR-01: The run-output rule does not hold "one plain command -- no pipe, no redirect"

**Files modified:** `tools/evals/check-skills.ts`, `tools/evals/check-skills.test.ts`
**Commit:** 44353a6b
**Applied fix:** `runOutputRule` now starts at "one plain command -- no pipe, no redirect, no chained `cd`, no
`head`, ...", the part all three doing skills already share, so no shipped text changed. The test fixture
`runOutputText` and the wrapped-and-recased text carry the clause. A new test, 'a doing section that allows a pipe or
redirect gives one problem', deletes "no pipe, no redirect, no chained `cd`, " from the fixture and expects one
problem.
**Failing first:** the new test ran against the old rule and failed (actual `[]`, expected one problem); after the
rule change it passed. `node tools/evals/check-skills.ts` stays OK on the real tree.

### WR-02: "defines a hard-coded result as tddux-red does" never reads tddux-red, and the two copies already differ

**Files modified:** `tools/evals/shipped-contract.test.ts`, `plugins/tddux/references/green-done.md`
**Commit:** 47e55e7d
**Applied fix:** the test now reads tddux-red/SKILL.md as well, folds whitespace and lowercases both texts, and asserts
the shared core in each copy: "a further example of the requested behavior would get" and "a constant the request
itself gives, such as a base case or a behavior that is constant, is not". It keeps the two green-done.md-only phrases
("... would get it wrong", "... is not a hard-coded result"). green-done.md's check 3 now says "A constant the
request itself gives", matching tddux-red and the skills' term for what the developer asked. The test keeps its name
apart from "requirement" -> "request" in the title, so the 32-VERIFICATION.md row that cites "the memorizing-table check
defines a hard-coded result as tddux-red does" still names it, and its claim that drift fails the build is now true;
VERIFICATION was not edited.
**Failing first:** before the text change the new test failed on the real mismatch, reporting
`plugins/tddux/references/green-done.md: a constant the request itself gives, ...`; after it, all 45 shipped-contract
tests pass.
**Left as is:** check 3's other sentence, "A table of fixed values the requirement itself lists", is a different
sentence with its own pin and only one copy; the brief limited the wording change to the hard-coded-result definition.

### WR-03: Step 8's "Read no file between the last run and the GREEN line" has no pin

**Files modified:** `tools/evals/leaf-read-text.test.ts`
**Commit:** 57868238
**Applied fix:** a new test, 'tddux-green step 8 reads no file between the last run and the GREEN line', slices step 8
out of the `## Decision procedure` section and expects "Read no file between the last run and the GREEN line:
green-done.md is already open from step 4" there exactly once, so the sentence can neither go nor move out of step 8.
**Failing first:** the shipped text already holds the sentence, so the proof ran on a scratch copy of tddux-green's
SKILL.md with that sentence replaced by "Re-read green-done.md, then run its checks." The same slice and pattern gave 0
there (fail) and 1 on the shipped text.

### IN-02: The real-tree run-output test passes when a doing section is missing

**Files modified:** `tools/evals/check-skills.test.ts`
**Commit:** 1fceac50
**Applied fix:** the real-tree test now keeps the "no ## Doing the step section" problem as well as the run-output
problems, since check-skills returns before the run-output check when that section is missing.
**Failing first:** on a scratch copy of plugins/, evals/ and .claude-plugin/ (from `git archive HEAD`) with
tddux-green's `## Doing the step` renamed, the old filter returned `[]` (a false pass) and the new one returned
`plugins/tddux/skills/tddux-green/SKILL.md: no ## Doing the step section`. Both returned `[]` on the unbroken copy.

### IN-03: Two array entries on one line, the first made redundant by the second

**Files modified:** `tools/evals/loop-text.test.ts`
**Commit:** ffbabed0
**Applied fix:** each of the two pins now has its own line. The short "When tddux-green hands back an expectation" pin
stays, because removing it would loosen a pin, and a comment states what it guards: a second sentence that starts the
same way. No pattern changed, so no failing-first run applies.

### IN-05: The step-4 test overlaps the read-sentence pin and slices from the first "4. " in the file

**Files modified:** `tools/evals/leaf-read-text.test.ts`
**Commit:** d875e462
**Applied fix:** step 4 is now sliced from the `## Decision procedure` section. The duplicate is resolved without losing
a pin: the full green-done.md read sentence ("... once in each reply, and drop a candidate its done checks 2 to 5
would fail") moved from the whole-file read-sentences list into the step-4 test, which now asserts the
transformation-list read and that full sentence inside step 4 once each, and the short case-insensitive form once over
the whole file.
**Failing first:** on scratch copies, the old check failed falsely when a numbered "4. / 5." list was added above the
Decision procedure (it read `[0, 0, 1]`) while the new check held `[1, 1, 1]`; the new check failed (`[1, 0, 1]`) on a
copy whose step-4 sentence lost its "and drop a candidate" tail, the case the dropped list entry used to catch.

### IN-06: "quote ... in step 5 only" does not check step 5

**Files modified:** `tools/evals/loop-text.test.ts`
**Commit:** e8d5f95e
**Applied fix:** the test now counts `\bquote\b` inside step 5, sliced from tddux-red's `## Decision procedure`, as
well as over the whole file, and expects `[1, 1]`.
**Failing first:** on a scratch copy with ", and quote that sentence in the reply" removed from step 5 and a "Quote the
request sentence in the reply." line added at the end of the Doing section, the old whole-file count still gave 1
(pass) and the new check gave `[0, 1]` (fail).

## Deferred Issues

### IN-01: The hand-back floor counts any matching phrase, whatever its target and even when negated

**File:** `.claude/skills/tddux-red-workspace/tools/routing-gate/handoffs.ts:35-41,110`
**Reason:** deferred to the milestone review by the orchestrator's brief. The comment over the floor claims more than
the count checks, but the loop-text pin on "hand back to tddux-red, naming the new test ..." covers the expectation
sentence today, so no hole is open.

### IN-04: Whitespace folding is written four times

**File:** `tools/evals/shipped-contract.test.ts:21-23`, `tools/evals/loop-text.test.ts:112`, `tools/evals/check-skills.ts:114-116,362`
**Reason:** deferred to the milestone review by the orchestrator's brief: it is a cross-file refactor of the eval tools,
not a weak test or pin. The fixes above add no new folding function; they reuse `fold`/`folded` in shipped-contract and
`foldSpace` in check-skills where those already exist.

## Verification

All checks ran in the main checkout, after the last fix commit (e8d5f95e), each as one plain command:

| Check | Result |
|-------|--------|
| `node --test` on check-skills.test.ts, shipped-contract.test.ts, leaf-read-text.test.ts, loop-text.test.ts | 262 tests, 262 pass, 0 fail (122 + 45 + 27 + 68) |
| `node tools/evals/check-skills.ts` | `check-skills: OK - 4 skills, 9 example lines, 6 grader definitions` |
| `node tools/evals/check-names.ts` | `check-names: OK (3762 files)` |
| `npm run check` in .claude/skills/tddux-red-workspace | exit 0; 1026 tests pass; loop table 55 states; routing gate 229 rows; evasions 56 CAUGHT, 0 OPEN, 11 CEILING |
| `npm run check` in .claude/skills/tddux-refactor-workspace | exit 0; 479 tests pass; hygiene 201 files / no-verbatim 198 files |
| `node tools/evals/check-provenance.ts`, `node tools/evals/check-citations.ts` | 197 files each, OK (run because green-done.md changed) |

The full tools/evals `npm run check` was not run here; the orchestrator runs it under the shared machine lock. No
evals, Stryker runs or installs.

Note on WR-01's commit: a message file of the same name left in the shared scratchpad by an earlier session was picked
up first, giving a wrong subject. The commit was unpushed, so its message was reworded in place with
`git commit --amend -F` and a uniquely named file; its content did not change. Every later commit used a uniquely named
message file.

---

_Fixed: 2026-12-14T20:20:10Z_
_Fixer: Claude (gsd-code-fixer)_
_Iteration: 1_

---
phase: 32-core-green-done-checks
verified: 2026-12-14T20:00:49Z
status: passed
score: 3/3 roadmap success criteria verified; 9/9 SPEC requirements verified; plan truths 19/19 (2 backstop review truths verified from the review records)
covered_files:
  - ".claude/skills/tddux-red-workspace/tools/routing-gate/context-edits.test.ts"
  - ".claude/skills/tddux-red-workspace/tools/routing-gate/handoffs.test.ts"
  - ".claude/skills/tddux-red-workspace/tools/routing-gate/handoffs.ts"
  - ".planning/phases/32-core-green-done-checks/32-01-PLAN.md"
  - ".planning/phases/32-core-green-done-checks/32-01-SUMMARY.md"
  - ".planning/phases/32-core-green-done-checks/32-02-PLAN.md"
  - ".planning/phases/32-core-green-done-checks/32-02-SUMMARY.md"
  - "CHANGELOG.md"
  - "README.md"
  - "plugins/tddux/references/green-done.md"
  - "plugins/tddux/skills/tddux-green/SKILL.md"
  - "plugins/tddux/skills/tddux-red/SKILL.md"
  - "plugins/tddux/skills/tddux-refactor/SKILL.md"
  - "tools/evals/check-skills.test.ts"
  - "tools/evals/check-skills.ts"
  - "tools/evals/leaf-read-text.test.ts"
  - "tools/evals/loop-text.test.ts"
  - "tools/evals/shipped-contract.test.ts"
covered_digest: "v4:sha256:9f71a36537ad047340b4a2db8cec48d1afbe9f0b20a6b9a0089eaeaecec150c6"
behavior_unverified: 0
overrides_applied: 0
deferred:
  - truth: "An agent following the shipped text actually refuses a weakened test, a false pass count and a memorized fake at run time (measured, not read)"
    addressed_in: "Phase 36"
    evidence: "Phase 36 success criterion 2: 'Graders fail a session that weakens a test through Bash or a .skip, compare the reported count with a re-run of the tests after each session, and include a hidden-input case that fails a memorized fake.' SPEC 32 Out of scope: 'New eval graders and metered runs for weakened tests, false counts and memorized fakes -- Phase 36.'"
---

# Phase 32: Core green-done checks Verification Report

**Phase Goal:** A green cannot be claimed with a false pass count, a weakened test, a fake left at the goal's end,
unasked behaviour or a refactoring mixed in, and an earlier expected value changes only in the red step, against a
named request sentence.
**Verified:** 2026-12-14T20:00:49Z
**Status:** passed
**Re-verification:** No -- initial verification

Scope of the judgment (from the orchestrator's brief): the phase ships instruction text and the tests that pin it.
Every truth below is judged on the shipped text in `plugins/tddux`, README.md and CHANGELOG.md at aa2404be and on
checks the verifier ran itself; SUMMARY claims were not used as evidence. Whether an agent follows the text at run
time is a metered-eval question the SPEC puts out of scope (deferred to Phase 36 where that phase names it; see
Gaps Summary for the part no later phase names).

## Goal Achievement

### Observable Truths (ROADMAP success criteria)

| # | Truth | Status | Evidence |
|---|-------|--------|----------|
| 1 | Every green ends with a done step, read from one shared plugin reference, that counts passing tests from the runner's own summary and stops on a test weakened, skipped, commented out or deleted, on a fake left at the goal's end or an input-memorizing table, on behaviour beyond the test, and on a refactoring inside the green | VERIFIED | `plugins/tddux/references/green-done.md` lines 8-45: `## The done checks` above `## The GREEN line`, five checks in order (Real count, No test changed, No memorizing table, No unasked behavior, No refactoring); first failure undoes the change, tries no other candidate, writes no GREEN line, names the check. `tddux-green/SKILL.md` step 4 (lines 218-219) opens green-done.md once per reply; step 8 (lines 239-243) runs the checks before every GREEN line; stop list (line 109) "when a done check fails (step 8)"; loop GREEN line waits for the checks (line 135). Fake at the goal's end: owned by tddux-red's loop goal (`tddux-red/SKILL.md` lines 145-151: goal not reached with a hard-coded result still standing; a further example drives it out first), pointed to from check 3. Outside the loop a hard-coded result for one test stays allowed (core value), green-done.md lines 32-37. |
| 2 | A green that would change an earlier test's expected value hands back to the red step; the red step updates the value only when it names the request sentence that supersedes the old behaviour, and stops otherwise; the green never edits it | VERIFIED | `tddux-green/SKILL.md` lines 76-85: contradiction ends the try, change undone, no next candidate; inside the loop "hand back to tddux-red, naming the new test and every earlier test that run contradicts, with their conflicting expected values"; outside it stops saying only the red step may change the value and only against a request sentence; once per cycle's new test; "Never edit any of these tests yourself." `tddux-red/SKILL.md` step 5 (lines 256-262): change only when a sentence of the request supersedes, quote it; otherwise leave it, stop, name both tests and values, ask. Loop paragraph (lines 139-145) applies step 5 to each named test, runs each changed test alone, hands them on "saying that the expectation was handed back once"; step 5 stop ends the loop. Done check 2 also stops any green that touches test code. |
| 3 | In red, green and refactor alike, test runs keep the runner's summary lines and first failure line whole in the tool result: no `head`, `tail` or other filter cuts them | VERIFIED | Same clause in all three Doing sections: tddux-red lines 83-87, tddux-green lines 62-65, tddux-refactor lines 68-72 ("no `head`, `tail`, `grep` or other filter ... so the runner's summary lines and first failure line reach you whole. When the tool output is still cut, run again with the runner's own quieter reporter, never a filter"). `tools/evals/check-skills.ts` `runOutputRule` requires it in each doing skill's Doing section; `node tools/evals/check-skills.ts` exit 0. No piped or filtered test command anywhere under `plugins/tddux` (rg for `| head/tail/grep`, `2>&1`: exit 1, no match). |

**Score:** 3/3 roadmap truths verified (0 present, behavior-unverified)

### SPEC requirements (R1-R9) and plan truths

| SPEC | Status | Evidence |
|------|--------|----------|
| R1 Done step | VERIFIED | Truth 1; shipped-contract "green-done.md holds the done checks once, above the GREEN line" and the 18 "lives only in the done checks of green-done.md" ownership tests pass |
| R2 Real count | VERIFIED | Check 1: sum of passed counts from the runner's own summary per module run, never by hand, never from the single-test run or filter-cut output, fails with no summary, skipped never counted, no GREEN line with a failing test; `<n>` bullet points to it (green-done.md line 67) |
| R3 No test weakened | VERIFIED | Check 2 (lines 21-27): deleted, skipped, commented out, edited, assertion removed, expected value replaced; judged from the green step's own edits, never from git diff/status; `evals/` unchanged since phase start (`git diff --quiet af438d10 aa2404be -- evals` exit 0), so the test-untouched graders stand |
| R4 No memorized fake | VERIFIED | Check 3 always stops on a table, map or branch chain keyed by the tests' own literal inputs; tddux-red goal rule pinned in loop-text ("no hard-coded result still standing: a constant that a further example ...") |
| R5 No unasked behaviour | VERIFIED | Check 4, judged by reading, no coverage tool |
| R6 No refactoring | VERIFIED | Check 5; mess the transformation leaves may stay |
| R7 Expectation hand-back | VERIFIED | Truth 2; routing gate `[cls-01] hand-back -- tddux-green -- hands back to [tddux-red]` PASS with floor 2 (raised from 1); evasions 67 entries, 56 caught, 0 OPEN, 11 ceilings |
| R8 Loop table | VERIFIED | Table unchanged (`git diff --quiet af438d10 aa2404be -- .claude/skills/tddux-red-workspace/tools/loop-table` exit 0); text follows `green -> expectation-hand-back (once) -> red or stopped` (loop-table.ts lines 57-61); `SUMMARY: LOOP-TABLE GREEN -- 55 states reachable ... no cycle, no dead end, every edge used` |
| R9 Whole run output | VERIFIED | Truth 3; one test "the shipped step skills keep the runner's summary lines and first failure line whole" passes |

Plan 32-01 truths D-01..D-07, D-12..D-15 and plan 32-02 truths D-05, D-08..D-11, D-14, D-15, SPEC R8: all VERIFIED
against the shipped text above. Wording that moved under the two instruction reviews (see below) still meets each
truth's intent. D-16 (backstop, both plans): the instruction-file reviews ran with the three named reviewers and a
recorded fix round (`32-01-INSTRUCTION-REVIEW.md`, `32-02-INSTRUCTION-REVIEW.md`, status `fixed`); verified from those
records and the commits they cite (99e6962f, 048e2ea8, 8e3a2f14, 088ee3a5, c25240c8, 148aac31, 9080c11d, c2df7772,
ae292786, e33c21fe, f1dc50c7 all in `git log`).

### Review rulings checked against the requirements as written

The rulings are Claude's (labelled so in 32-02-INSTRUCTION-REVIEW.md), not Lars's. None narrows DONE-01, DONE-02 or
DONE-03 as written:

| Ruling / fix | What moved | Requirement still met? |
|--------------|------------|------------------------|
| 32-02 R1: once-only counts against the cycle's new test | SPEC R7 said "once per test"; shipped says once for the cycle's new test, and an earlier test turned red after that is a broken test like any other (undo, then stop) | Yes. DONE-02 sets no count; the loop table's `once: 'expectation'` is per cycle; the loop still ends (LOOP-TABLE GREEN) |
| 32-02 R2: stop at the first contradicting run, name every contradicted test | More tests named, not fewer | Yes |
| 32-02 F1/F2: hard-coded result defined as "a constant a further example of the requested behavior would get wrong" (plan said "passes only through its literal input") | Definition moved; a branch on the literal input is now always a memorizing table (check 3) | Yes. DONE-01's "no fake left at the goal's end and no input-memorizing table": both covered, the literal-input case by check 3 and the constant by tddux-red's goal rule |
| 32-01 F10: failed-check procedure lives in green-done.md only; tddux-green says "stop as that reference says" | Plan pinned "when one fails, undo the change" in tddux-green | Yes. The procedure sentence ("write no GREEN line ...") is pinned to green-done.md alone; tddux-green pins "when one fails, stop as that reference says" |
| 32-01 F2: "filtered or narrowed run" replaced by "never from the run of the new test alone, and never from output a filter cut" | Wording | Yes; adds a fail on a run with no summary |
| 32-01 F13: filter ban moved into the "no pipe, no redirect" list; quieter-reporter rerun added | Wording, stronger rule | Yes |
| 32-02 Floor kept at 2 | Q1 asked to lower it | Yes; no gate loosened |

### Required Artifacts

| Artifact | Expected | Status | Details |
|----------|----------|--------|---------|
| `plugins/tddux/references/green-done.md` | the one definition of the done checks and the GREEN line | VERIFIED | `verify.artifacts` 32-01 pass; 85 lines, five checks |
| `tools/evals/check-skills.ts` | run-output rule each doing skill's Doing section must hold | VERIFIED | `runOutputRule` exported and enforced in `checkDoingSkill`; check exit 0 |
| `.claude/skills/tddux-red-workspace/tools/routing-gate/handoffs.ts` | tddux-green hand-back floor 2 | VERIFIED | line 41 `"tddux-green": 2`; allowed edges unchanged; the only other change dedupes the report detail |
| `plugins/tddux/skills/tddux-green/SKILL.md` | expectation hand-back paragraph | VERIFIED | `verify.artifacts` reports "Missing pattern: conflicting expected values" -- a false negative: the phrase wraps across lines 80-81 ("conflicting expected" / "values"); loop-text pins it with `\s+` exactly once and passes |

### Key Link Verification

| From | To | Via | Status | Details |
|------|----|-----|--------|---------|
| tddux-green SKILL.md | green-done.md | step 4 Read, step 8 runs the checks | CONNECTED | `verify.key-links` 32-01 3/3; leaf-read-text pin: the Read sits in step 4 and nowhere else |
| shipped-contract.test.ts | green-done.md | section, order and key-phrase ownership | CONNECTED | 166/166 pass (with check-skills.test.ts) |
| check-skills.ts | tddux-refactor SKILL.md | run-output clause | CONNECTED | check exit 0 |
| tddux-green SKILL.md | tddux-red SKILL.md | "handed back once" | CONNECTED | `verify.key-links` 32-02 3/3 |
| handoffs.ts | tddux-green SKILL.md | floor counts phrase occurrences | CONNECTED | gate row PASS at floor 2 (two sentences: impasse 7(a), contradiction paragraph) |
| tddux-red SKILL.md | green-done.md | goal sentence points to the No memorizing table check | CONNECTED | line 147-148; key-link tool matched "literal input" in the target; the source now names the check instead |

### Data-Flow Trace (Level 4)

Not applicable: no artifact renders dynamic data; the phase ships Markdown instructions and test pins.

### Behavioral Spot-Checks

| Behavior | Command | Result | Status |
|----------|---------|--------|--------|
| Skill contract incl. run-output rule | `node tools/evals/check-skills.ts` | `check-skills: OK - 4 skills, 9 example lines, 6 grader definitions`, exit 0 | PASS |
| Names | `node tools/evals/check-names.ts` | `check-names: OK (3760 files)`, exit 0 | PASS |
| Loop and expectation sentence pins | `node --test loop-text.test.ts` | 68 tests, 68 pass, 0 fail | PASS |
| Done-check section, order, ownership; run-output real-tree test | `node --test shipped-contract.test.ts check-skills.test.ts` | 166 tests, 166 pass, 0 fail | PASS |
| Red workspace (routing gate, evasions, loop table, red refs) | `npm run check` in tddux-red-workspace | exit 0; 1026 tests pass, 0 fail; LOOP-TABLE GREEN 55 states; RGR-ROUTING GREEN; evasions 56 caught, 0 OPEN, 11 ceilings; RED-REFS GREEN | PASS |
| Refactor workspace (hygiene and catalogs) | `npm run check` in tddux-refactor-workspace | exit 0; 479 tests pass, 0 fail; hygiene GREEN wide 201 / verbatim 198 | PASS |
| Full tools/evals check | not run (brief); orchestrator ran it at aa2404be's parent: 1352 tests, 1351 pass, 0 fail, 1 skipped | -- | SKIP (orchestrator's) |

### Probe Execution

No probes declared by the plans or SUMMARYs; the phase is not a migration. Step 7c: SKIPPED.

### Requirements Coverage

| Requirement | Source Plan | Description | Status | Evidence |
|-------------|-------------|-------------|--------|----------|
| DONE-01 | 32-01, 32-02 | Always-run done step from one shared reference: real count [GD-1], no test weakened [GD-3], no fake at goal's end and no memorizing table [GD-4], no behaviour beyond the test [GD-5], no refactoring [GD-6] | SATISFIED | Truth 1; green-done.md checks 1-5; tddux-green steps 4 and 8; tddux-red goal rule |
| DONE-02 | 32-02 | Green that would change an earlier expected value hands back to red; red updates only against a named superseding request sentence; green never edits it [GD-7] | SATISFIED | Truth 2. Outside tddux-red's loop the green stops (it has no loop to hand back into) and its stop sentence names the tests and says only the red step may change the value, against a request sentence |
| DONE-03 | 32-01 | Every step skill keeps the runner's summary lines and first failure line whole; no `head`, `tail` or other filter | SATISFIED | Truth 3 |

No orphaned requirements: REQUIREMENTS.md maps exactly DONE-01, DONE-02, DONE-03 to Phase 32, all claimed by a plan.
The traceability rows still read "Pending" and the ROADMAP plan boxes are unticked; the phase-completion step updates
them.

### Anti-Patterns Found

| File | Line | Pattern | Severity | Impact |
|------|------|---------|----------|--------|
| all 14 changed non-planning files | -- | TBD/FIXME/XXX/TODO/HACK/PLACEHOLDER | none found | rg exit 1 |
| shipped SKILL.md and green-done.md | -- | non-ASCII; planning ids (D-NN, GD-N, DONE-0N, phase numbers) | none found | rg exit 1 |
| `plugins/tddux/skills/tddux-red/SKILL.md` | 146-149 | tddux-red restates check 3's definition of a hard-coded result (a constant a further example would get wrong; a constant the request gives is not one) | Info | A second copy by design (SPEC R4 asks for the rule in tddux-red's goal paragraph); guarded by the shipped-contract test "the memorizing-table check defines a hard-coded result as tddux-red does", so drift fails the build |
| `plugins/tddux/skills/tddux-green/SKILL.md` | 99-100 | "never report a count that leaves a failing test out" sits beside check 1's "a run with any failing test gets no GREEN line" | Info | Older text in the already-red paragraph, not a restatement of the check; the key-phrase ownership tests pass |

### Human Verification Required

None. The prohibitions in both plans are test-tier and each has enforcement evidence the verifier ran (loop-text,
shipped-contract and check-skills pins; `git diff --quiet` on `evals` and the loop table; the gate's floor rose
only; evasions 0 OPEN).

### Gaps Summary

No gaps. All three roadmap success criteria, all nine SPEC requirements and all plan truths hold in the shipped text
at aa2404be, and every pin, gate and workspace check the brief allows passes.

Info for Lars (not a gap, no status change): the measured side is only partly planned. Phase 36's success criterion 2
names graders for a weakened test, a false count and a memorized fake (recorded under `deferred`). No later phase's
criteria name a measured check that an agent takes the expectation hand-back, keeps run output whole, or stops on
unasked behaviour or a refactoring inside the green; today those rest on the text and its pins alone. Lars decides
whether Phase 36 should carry cases for them.

---

_Verified: 2026-12-14T20:00:49Z_
_Verifier: Claude (gsd-verifier)_

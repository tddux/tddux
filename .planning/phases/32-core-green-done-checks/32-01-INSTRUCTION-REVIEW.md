---
phase: 32
plan: 32-01
reviewed_range: 6cda7328..e631f8dd (merged 809bfa29)
reviewers:
  - thermos-experimental:claude-thermo-nuclear-reviewer (opus, medium)
  - thermos-experimental:claude-thermo-nuclear-code-quality-reviewer (opus, medium)
  - plugin-dev:skill-reviewer
status: fixed
fix_round_merged: b1ab486a (fast-forward); tools/evals full check under the heavy lock 18:33Z-18:40Z: 1320 tests, 1319 pass, 0 fail, 1 skipped (execute bit on Windows)
date: 2026-12-14
---

# 32-01 instruction-file review

Scope: `plugins/tddux/references/green-done.md`, the SKILL.md of tddux-green, tddux-red and tddux-refactor, and the
pins in `tools/evals` (check-skills, loop-text, shipped-contract). Also the two older points carried from Phase 31.1:
IN-01 ("the impasse route" for step 7(b)) and IN-03 (a 193-character line in tddux-refactor/SKILL.md).

No reviewer raised a blocker or a high finding. Ids: B = behaviour reviewer, Q = code-quality reviewer, S = skill
reviewer. Triage is Claude's; verified against the files at 809bfa29 where marked.

## Accepted: fix in this round

| Fix | Findings | Change |
|-----|----------|--------|
| F1 | S1 | Load green-done.md with the Read tool at step 4, beside transformations.md, once per reply, and drop a candidate its done checks 2-5 would fail; step 8 then only runs the checks. Keeps one Read; no Read between the last run and the GREEN line. |
| F2 | B-M3, S2 | Check 1: `<n>` is the sum of the passed counts the runner's own summary prints for each module run after the change; never counted by hand, never from the single-test run, never from output a filter cut. It fails when a module run shows no summary to read. Drop "filtered or narrowed run". |
| F3 | B-M1, S3 | Check 2 judges only the green step's own edits, from the hand-over of the red test to now; tddux-red's and tddux-refactor's edits earlier in the reply do not count. |
| F4 | B-M2 | Check 2 judges test code, not test files: production code that shares a file with its tests (doctest, Rust `#[cfg(test)]`, single-file katas) is not test code. |
| F5 | S4 | Check 3's allowance reads as Fake It: a constant result that does not look at the input, when the general form is not clear yet. Never a branch on the test's literal input (Core Value). |
| F6 | B-M4 (verified: fibonacci-worked-example.md Step 2, `return 1` taken by no test of `of(0)`, `of(1)`) | Check 4: the result the code returned before the change, kept on a branch the tests no longer take, is not added behaviour. |
| F7 | S10 | Check 4: a branch or return the compiler or type checker requires is not unasked behaviour. |
| F8 | B-L3 | Check 3: a table of fixed values the requirement itself lists (for example each Roman numeral symbol's value) is not a memorizing table. |
| F9 | B-L1, S9 | A failed check undoes the change by reversing the step's own edits and rerunning the module tests, tries no other candidate, writes no GREEN line, and names the check by its bold name (S11). |
| F10 | Q1 | The failed-check procedure lives only in green-done.md. tddux-green's stop list says "when a done check fails (step 8)"; step 8 says to stop as the reference says. Remove the two undo pins in loop-text.test.ts; add one shipped-contract pin that the procedure sentence occurs only in green-done.md. |
| F11 | B-L2 | Check 5: "the transformation the step picked (the one its GREEN line will name)". |
| F12 | S8 | "after its module runs" -> "after the module test runs that follow the change". |
| F13 | B-M5, S6, Q5, B-L5 | The run sentence in all three skills: end it "... which does not exit, so the runner's summary lines and first failure line reach you whole." and add "When the tool output is still cut, run again with the runner's own quieter reporter, never a filter." Keep the check-skills `runOutputRule` phrase present (update the rule text and its test in the same commit if the wording moves). |
| F14 | IN-01, B-L4 | green-done.md and tddux-green: "Only a low-priority transformation passes and step 7(b) takes it (outside tddux-red's loop, or on the test's second impasse)". |
| F15 | IN-03, B-L5, S7 | Rewrap the long lines (tddux-green around :64, :73, :93, :100, :117; tddux-refactor :80) to the file's width. |
| F16 | S12 | tddux-red's pointer to green-done.md: "The done checks and the GREEN line tddux-green ends its step with, its move and its count". |
| F17 | Q2 | Fold `doneStepSentences` into `loopSentences`; replace the line-19 row whose second alternative can no longer match with the single current pattern. |
| F18 | Q3 (part) | shipped-contract.test.ts: move the new constants above every test; build `foldedLower` from the existing `folded()`. |
| F19 | Q4 | Export `runOutputRule` from check-skills.ts and import it in its test. |
| F20 | Q6 | Replace the generic `'added together'` key phrase with a phrase only check 1 holds. |

## Not fixed here

| Finding | Reason |
|---------|--------|
| B-M6, S5 (tddux-red's goal does not yet hold the Fake It rule) | Plan 32-02 adds it to tddux-red (32-CONTEXT D-05, D-16). Checked again at 32-02's review. |
| Q3 (export `foldSpace`, generalize `doingSection`) | A refactor of the eval tools beyond this change; the duplication is two small functions. Deferred to the milestone review. |
| Q7 (check-skills.test.ts at 947 lines) | Not over the threshold. Split before the next Doing-section rule lands. |
| S (deviation cases stated three times) | Older text, not part of this change. Deferred to the milestone review. |

## Fix round

One gsd-executor in a worktree applies F1-F20 test-first, runs the red workspace check and the evals test files, and
returns; the orchestrator merges, reruns the checks and records the result below.

## Fix round result

Applied in the worktree branch `worktree-agent-aeaf071af0c4dbc22`, cycles R1-R21 in 32-01-CYCLE-LOG.md ("Review fix
round"); F15 and F17-F19 test-after on a green suite.

| Fix | Commit | Note |
|-----|--------|------|
| F1 | 99e6962f | Step 4 keeps its transformations.md sentence (the leaf-read `tppOpenStep` pin) and adds the green-done.md Read as a second sentence; step 8 reads no file between the last run and the GREEN line. New pin: the Read sits in step 4 and nowhere else. |
| F2 | 048e2ea8 | Check 1 wording as written; "filtered or narrowed run" pin replaced by the single-test-run and filter-cut phrase, plus a no-summary pin. |
| F3 | 048e2ea8 | |
| F4 | 048e2ea8 | |
| F5 | 048e2ea8 | Keeps the term "hard-coded result" (tddux-red's goal sentence in 32-02 points to it) and adds "(Fake It): a constant that does not look at the input"; "A branch on the test's literal input is never such a result." |
| F6 | 048e2ea8 | In fibonacci Step 2 the untaken `return 1` is not the pre-change result (`0`); it is the fall-through return TypeScript requires, which F7 exempts. F6 and F7 together cover the worked example. |
| F7 | 048e2ea8 | |
| F8 | 048e2ea8 | |
| F9 | 8e3a2f14 | |
| F10 | 8e3a2f14 | The two undo rows become "when a done check fails (step 8);" and "when one fails, stop as that reference says"; the procedure phrase is pinned to green-done.md's done checks only. |
| F11 | 048e2ea8 | |
| F12 | 048e2ea8 | |
| F13 | 088ee3a5 | To end the sentence at "reach you whole." the `head`/`tail`/`grep` ban moved into the "no pipe, no redirect" list. `runOutputRule` now requires the filter ban, watch mode, the whole-output clause and the quieter-reporter rerun (stronger than before). |
| F14 | 048e2ea8 | Pinned in both files, with "impasse route" absent from both. |
| F15 | c25240c8 | tddux-green's undo, stop-list, GREEN and loop paragraphs and steps 4 and 8; tddux-refactor's green-undo paragraph. Lines outside the listed spots (description, example lines, older text) left as they are. |
| F16 | c25240c8 | Pinned in loop-text. |
| F17 | 148aac31 | The replaced row is "write the GREEN line as soon as the module runs and the done checks pass", which also holds the dropped done-step row's fact. |
| F18 | 148aac31 | One `fold()`; `folded(path)` and the lower-case done-checks text are built from it; `foldedLower` removed. |
| F19 | 148aac31 | |
| F20 | 048e2ea8 | |

Checks in the worktree, each exit 0: red workspace `npm run check` (LOOP-TABLE 55 states; RGR-ROUTING GREEN, 229
`[PASS]` rows and 0 `[FAIL]` when run alone; EVASIONS 56 CAUGHT, 0 OPEN, 11 CEILING); `node --test` on loop-text,
shipped-contract, leaf-read-text and check-skills tests (229 tests, 0 fail); `check-skills: OK - 4 skills, 9 example
lines, 6 grader definitions`; `check-names: OK (3752 files)`; refactor workspace `npm run check` (hygiene wide 201 /
verbatim 198); provenance and citations 197 files. The full tools/evals `npm run check` is the orchestrator's.

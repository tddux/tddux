# Phase 32: Core green-done checks -- Specification

**Created:** 2026-12-14
**Ambiguity score:** 0.15 (gate: <= 0.20)
**Requirements:** 9 locked

## Goal

A green step that changed code writes its GREEN line only after a done step has passed five checks read from
`plugins/tddux/references/green-done.md`, a contradicted earlier expectation goes back to the red step, and all three
step skills keep the runner's summary and first failure line whole.

## Background

- `tddux-green` ("Doing the step") already runs plain commands, reads the count from the runner's summaries and never
  touches a failing test; `green-done.md` (Phase 31.1) owns the GREEN line and the count rule.
- No done step exists: nothing checks for a test changed by the step, a memorizing table, a fake at the loop's goal,
  unasked behaviour or a refactoring inside the green.
- A change that turns an earlier test red is undone as a failed candidate; there is no hand-back. `tddux-red` step 5
  edits expected values when a request changes asserted behaviour, naming no request sentence and never stopping.
- `tddux-red`, `tddux-green` and `tddux-refactor` each say "one plain command, no pipe ... the runner's own summary
  reaches you whole"; none names the first failure line.
- The loop state table (`.claude/skills/tddux-red-workspace/tools/loop-table/`) already models the expectation
  hand-back (31.1-01: `green -> expectation-hand-back` with the `expectation` once flag, then `red` or `stopped`), as
  the contract the skills' text must follow; no skill text takes that route yet.

## Requirements

1. **Done step**: every completed green that changed code runs a done step after the post-change runs and before
   the GREEN line, with its checks read from `green-done.md`.
   - Current: no done step; the GREEN line follows the runs directly.
   - Target: `green-done.md` holds a done-check section (R2-R6); `tddux-green` runs it before the line; a failed check
     means no GREEN line and a stop sentence naming the check.
   - Acceptance: a pin test finds the section in `green-done.md` and the done step before the GREEN line in
     `tddux-green`; the checks are stated only in `green-done.md`.
2. **Real count (GD-1)**: the count comes from the runner's own summaries.
   - Current: stated in `green-done.md` and `tddux-green`.
   - Target: the done step names it as check 1; never counted by hand or from a filtered run; no GREEN line while any
     test in the runs fails; a skipped test is never counted.
   - Acceptance: pin on the check's wording in `green-done.md`.
3. **No test weakened (GD-3)**: the done step stops when the step changed any test file.
   - Current: only "never delete, comment out, skip or edit that [failing] test".
   - Target: any test deleted, skipped, commented out or edited, an assertion removed, or an expected value replaced
     with a computed actual, stops the step.
   - Acceptance: pin; the existing `test-untouched-edit` / `test-untouched-write` graders stay on the doing suites.
4. **No memorized fake (GD-4)**: a table mapping the tests' own inputs to outputs always stops the step; inside
   tddux-red's loop the goal is not reported met while a hard-coded result that passes only by its literal input
   still stands.
   - Current: only "never ... a special case for its input" for regressions.
   - Target: as stated; outside the loop a hard-coded result passing the one test stays allowed (core value).
   - Acceptance: pins in `green-done.md` and in `tddux-red`'s goal paragraph.
5. **No unasked behaviour (GD-5)**: the done step stops when the change adds a branch, case, parameter, output or
   error path no test in the runs exercises.
   - Current: absent.
   - Target: as stated.
   - Acceptance: pin.
6. **No refactoring in the green (GD-6)**: the done step stops when the change carries a structure-only edit
   (rename, extract, move, reformat of other code) beyond what the transformation needs.
   - Current: only "tidying the green code is the refactor step's".
   - Target: as stated; mess may stay for the refactor step.
   - Acceptance: pin.
7. **Expectation hand-back (GD-7)**: when the only change that passes the new test turns an earlier test red
   because that test asserts behaviour the new test contradicts, `tddux-green` hands back to `tddux-red` naming both
   tests, once per test; `tddux-red` updates the earlier expected value only when it quotes the request sentence that
   supersedes the old behaviour, and stops otherwise; `tddux-green` never edits a test.
   - Current: undone as a failed candidate; red step 5 edits without a named sentence.
   - Target: as stated, with a one-way "expectation handed back once" flag.
   - Acceptance: pins in both skills; the routing gate sees the hand-back edge and stays GREEN; evasions 0 OPEN.
8. **Loop table**: the skills' expectation hand-back matches the route the state table already models.
   - Current: the table has the route and its once flag (31.1-01); no skill text takes it.
   - Target: the hand-back text in `tddux-green` and `tddux-red` follows the table's edges (once per test, then red or
     stopped); the table changes only if the text needs an edge it lacks, and the exhaustive check stays GREEN.
   - Acceptance: red workspace `npm run check` GREEN, including LOOP-TABLE.
9. **Whole run output (DONE-03)**: red, green and refactor each say that a test run keeps the runner's summary lines
   and first failure line whole in the tool result: no `head`, `tail`, `grep` or other filter, pipe or redirect.
   - Current: "summary ... whole" only.
   - Target: the first failure line is named in all three.
   - Acceptance: one test pins the wording in all three skills.

## Boundaries

**In scope:**
- The done-check section of `green-done.md` and the done step in `tddux-green`.
- The expectation hand-back in `tddux-green` and the named-sentence rule in `tddux-red`.
- Matching the hand-back text to the loop table's existing route; routing-gate data for the new hand-back.
- The run-output wording in the three step skills; pins for every requirement; README/CHANGELOG lines.

**Out of scope:**
- Wider run scope and the project's type check, lint and formatter (DONE-04, DONE-05) -- Phase 35.
- Green kinds and their report slot -- Phase 34.
- The preparatory refactoring route -- Phase 33.
- New eval graders and metered runs for weakened tests, false counts and memorized fakes -- Phase 36.
- The rewind exit -- dropped (Lars, 2026-12-14, GRN-05); no rewind text or loop-table route to build on.

## Constraints

- One owner per rule: the checks live in `green-done.md`; skills point to it and do not restate it (31.1-02 review).
- No shipped script, hook or `allowed-tools` grant; text and tests only.
- Routing gate rows 0 FAIL and evasions 0 OPEN after the change; no guard loosened.
- Shipped Markdown carries no planning ids, phase numbers or author names; ASCII only.

## Acceptance Criteria

- [ ] `green-done.md` holds a done-check section with checks R2-R6, and no skill restates them.
- [ ] `tddux-green` runs the done step after the post-change runs and before the GREEN line; a failed check writes no
      GREEN line and stops naming the check.
- [ ] The count check reads the runner's summaries only, never counts a skipped test, and allows no GREEN line while a
      test fails.
- [ ] A test file changed by the green step stops the step.
- [ ] An input-to-output lookup table stops the step; tddux-red does not report the goal met while a literal-input
      fake stands; outside the loop a hard-coded result passing the one test is allowed.
- [ ] Unasked behaviour and a structure-only edit each stop the step.
- [ ] The expectation hand-back names both tests, happens once per test, and red edits only with a quoted request
      sentence, otherwise stops.
- [ ] Loop table GREEN and the hand-back text follows its expectation route; gate 0 FAIL; evasions 0 OPEN.
- [ ] All three step skills name the summary lines and the first failure line as kept whole; one test pins it.

## Edge Coverage

**Coverage:** 13/16 applicable edges resolved, 3 unresolved

| Category | Requirement | Status | Resolution / Reason |
|----------|-------------|--------|---------------------|
| adjacency | R1 | resolved (explicit) | AC 2: the done step sits between the post-change runs and the GREEN line |
| empty | R1 | resolved (explicit) | a reply that changes no code writes no GREEN line and runs no done step (existing rule kept) |
| ordering | R1 | resolved (explicit) | AC 2: checks run before the line; the first failed check stops |
| boundary | R2 | resolved (explicit) | AC 3: a skipped test is never counted; a failing test means no line |
| precision | R2 | resolved (explicit) | AC 3: count only from runner summaries, added across module runs |
| concurrency | R3 | resolved (backstop) | held-out edge test: a test file edited between the pre- and post-change runs |
| unclassified | R4 | UNRESOLVED | planner must treat the detection of a literal-input fake as an assumption |
| unclassified | R5 | UNRESOLVED | planner must treat what counts as "exercised" as an assumption |
| unclassified | R6 | UNRESOLVED | planner must treat the line between transformation and refactoring as an assumption |
| concurrency | R7 | resolved (explicit) | AC 7: once per test via the one-way flag |
| adjacency | R8 | resolved (explicit) | AC 8: the new route joins existing states; every edge used |
| empty | R8 | resolved (explicit) | a loop with no earlier test never takes the route (self-test) |
| ordering | R8 | resolved (explicit) | AC 8: no cycle after the flag is set |
| adjacency | R9 | resolved (explicit) | AC 9: summary and first failure line both named |
| empty | R9 | resolved (backstop) | held-out edge test: a run with no failure keeps its summary |
| ordering | R9 | resolved (explicit) | AC 9: the wording is pinned in all three skills |

## Prohibitions (must-NOT)

**Coverage:** 4/4 applicable prohibitions resolved, 0 unresolved

| Prohibition (must-NOT statement) | Requirement | Status | Verification / Reason |
|----------------------------------|-------------|--------|------------------------|
| tddux-green MUST NOT edit, skip or delete any test to pass a done check | R3, R7 | resolved | test (pin, existing test-untouched graders) |
| tddux-red MUST NOT change an earlier expected value without quoting the superseding request sentence | R7 | resolved | test (pin) |
| tddux-green MUST NOT write a GREEN line after a failed done check | R1 | resolved | test (pin) |
| A skill MUST NOT restate the done checks outside green-done.md | R1 | resolved | test (pin that the check text appears once) |

## Ambiguity Report

| Dimension          | Score | Min  | Status | Notes |
|--------------------|-------|------|--------|-------|
| Goal Clarity       | 0.90  | 0.75 | met    | five checks, one hand-back, one run rule |
| Boundary Clarity   | 0.85  | 0.70 | met    | Phases 31.1, 33-36 named as out |
| Constraint Clarity | 0.80  | 0.65 | met    | one owner, no scripts, gate and evasions |
| Acceptance Criteria| 0.80  | 0.70 | met    | 9 pass/fail criteria |
| **Ambiguity**      | 0.15  | <=0.20 | met  | |

## Interview Log

| Round | Perspective | Question summary | Decision locked |
|-------|-------------|------------------|-----------------|
| 1 | Researcher | What exists today? | GD-1 and part of GD-3 exist; checks extend green-done.md (auto-selected: it is already the one shared reference) |
| 2 | Simplifier | Irreducible core? | One done step before the GREEN line, the hand-back, the run rule; no graders or metered runs (auto: Phase 36 owns them) |
| 3 | Boundary Keeper | What is not this phase? | DONE-04/05, kinds, prep route, evals, rewind; a fake is judged only at the loop's goal (auto: core value allows a hard-coded result when unsure) |
| 4 | Failure Analyst | What breaks it? | A green-to-red loop, a weakening back door, drift across three skills; one-way flag, loop-table edge, quoted sentence, one pin over all three (auto) |

---

*Phase: 32-core-green-done-checks*
*Spec created: 2026-12-14*
*Next step: /gsd-discuss-phase 32 --analyze --auto -- implementation decisions*

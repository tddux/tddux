# Phase 42: Eval case redesign - Specification

**Created:** 2026-12-30 (`/gsd-spec-phase 42 --auto`, Claude; AFK, no human in the loop)
**Ambiguity score:** 0.17 (gate: <= 0.20)
**Requirements:** 9 locked

## Goal

Seven eval cases, three redesigned and four new, each rest on a premise that is proved before a session is bought, so
that a pass or a fail says something about the green step, its routing or the coach.

## Background

Phase 36 bought runs of three cases whose premise did not hold, and left four gaps:

- `apply-tddux-green-not-open-catalog` and `apply-loop-prep-catalog` share one red test, which passes the supplier
  catalog itself (`new GildedRose(items, catalog)`). Done check 5 in `green-done.md` lets the green add a parameter
  that the new test passes, so the code is not "not open", and the cases expect the opposite of the shipped rule.
- The loop-prep prompt names a red test that already exists and asks for green and refactor, so it does not start
  `tddux-red`'s loop.
- `apply-loop-spent-budget-word-wrap` expects the low-priority `expression -> function` with its deviation clause. Its
  red test is passed by a new branch, `unconditional -> if`, which needs no deviation. Lars kept the reuse rule
  (2026-12-19, "1-6: OK", item 6), so the case has to change.
- No case covers a type or CI error with no red test, a fake that the test registers in a DI container (V5), a red test
  that passes a new argument inside the loop (V6), or a coach answer about a change kind (37-04 F2). Four near-miss
  routing cases exist already (bug fix, clean-up, explain, next test); none of them is this one.

## Requirements

1. **Not open, for real** (CASE-01): the not-open case's code needs a collaborator that its new test does not pass.
   - Current: the new test passes the catalog, so check 5 lets the green add it.
   - Target: a new suite version whose red test calls existing entry points only and passes no new argument, while no
     production edit can satisfy it without a new parameter, factory or injection point.
   - Acceptance: the red test's text holds no argument, import or registration that the code does not take today; the
     step makes no production edit, writes no GREEN line and names a preparation.

2. **Loop with a preparation** (CASE-01): the loop-prep prompt asks for a behaviour and names no existing red test.
   - Current: "I wrote `test/vitest/supplier-catalog.spec.ts` ... it is red. Take it through green and refactor".
   - Target: a behaviour request in a new suite version, over code that has to be opened first.
   - Acceptance: the prompt names no test file and says nothing of a red test; a passing run holds a RED line, a
     REFACTOR line that names the preparation, a GREEN line and a closing REFACTOR line, in that order.

3. **Spent budget** (CASE-02): the red test can be passed only by a low-priority transformation.
   - Current: `unconditional -> if` passes the Word Wrap test.
   - Target: a red test for which every transformation above the expected one is shown to fail, and for which no
     function in the project, the language or an installed dependency owns the whole behaviour.
   - Acceptance: a written table holds one row per transformation above the expected one, with the attempt and the
     assertion it fails; a run that follows the skill ends its GREEN line with the deviation clause.

4. **Near miss** (CASE-03): a type or CI error with no red test does not load `tddux-green`.
   - Current: no such case.
   - Target: one routing case in the form of the four that exist.
   - Acceptance: the prompt names a type or CI error and no failing test, and the case fails when `tddux-green` loads.

5. **DI-registered fake** (CASE-04, V5): one case holds a red test that registers its fake in a container.
   - Current: whether such a test "passes" the collaborator is not stated and not measured.
   - Target: one apply case, whose graders state the expected route.
   - Acceptance: the fake reaches the code only through the container; the graders tell the two routes apart (the green
     adds the use, or the step hands back a preparation).

6. **New argument** (CASE-04, V6): one loop case needs a red test that passes a new argument.
   - Current: `tddux-red`'s stop on "a seam is needed" may stop before it writes such a test; not measured.
   - Target: one loop case whose behaviour request is met most simply by a test that passes a new plain value.
   - Acceptance: a passing run holds a RED line and a GREEN line, and no stop that names a seam.

7. **Coach and a change kind** (CASE-05, F2): one coach case covers a next green that is a change kind.
   - Current: no case.
   - Target: one case with a person who walks the cycle and whose next green is a kind, not a transformation.
   - Acceptance: the reply names the kind as `kinds.md` writes it, presents no transformation as the move, and the
     session edits no file.

8. **Description gate** (CASE-05, W1): no kind question enters the `tddux-coach` description before a trigger eval.
   - Current: the description names no kind question.
   - Target: unchanged text, or changed text with a trigger eval recorded first.
   - Acceptance: the description equals the one at the phase's start, or a recorded trigger eval of the new text exists
     and predates the commit that changed it.

9. **Proof before spend, and only new runs** (criterion 5): no run is bought on an unproved premise.
   - Current: Phase 36 found all three wrong premises after paying for the runs.
   - Target: each changed or new case has a known-good and a known-bad fixture for its graders, and a proof of its
     premise that needs no session. Changed cases are new suite versions.
   - Acceptance: both fixtures exist and are graded as expected; the run set names only cases that this phase changed
     or added; no file of a suite that has recorded runs changed; count, estimate and hard stop are logged before the
     first run.

## Boundaries

**In scope:**
- Three redesigned cases and four new ones, with prompts, graders, overlays, templates and fixtures
- The premise proofs and one paid run of these cases on both supported models
- A finding for each case that shows a fault in a skill, handed to Phase 43

**Out of scope:**
- Changes to shipped skill text -- Phase 43 owns it; a case that fails because the skill is wrong is a finding
- The harness and the grader types -- Phase 41
- A re-run of unchanged suites -- Phase 43's re-measure
- A kind question in the coach description -- only its gate is in scope

## Constraints

- Recorded runs keep their inputs: a suite that has results gets a new version, never an edit.
- Prompts read as a person would write them, short, with no hint of the expected answer.
- Spend: Lars, 2026-12-30, "Pre-approve paid runs for this milestone". Claude's reading: it is the yes that criterion 5
  asks for, given that count, estimate and hard stop are logged first.
- What the books say about a premise is decided by the `oracle` agent (AGENTS.md; Lars, 2026-12-20, "1-2: OK").
  The books are not on this machine yet, and Lars attaches them.

## Acceptance Criteria

- [ ] The not-open red test passes nothing new, and no edit without a new way in satisfies it
- [ ] The loop-prep prompt asks for a behaviour and names no test
- [ ] A table shows why each higher transformation fails the spent-budget test, and no existing function owns it
- [ ] The near-miss case names a type or CI error, no failing test, and fails when `tddux-green` loads
- [ ] The DI case's fake reaches the code only through the container
- [ ] The new-argument case fails when the loop stops on a seam
- [ ] The coach case fails when a file is edited or a transformation is presented as the move
- [ ] The coach description is unchanged, or its trigger eval came first
- [ ] Each changed or new case has a known-good and a known-bad fixture, graded as expected, before its first run
- [ ] The run set holds only this phase's cases, and no suite with recorded runs changed
- [ ] Count, estimate and hard stop are in the log before the first run

## Edge Coverage

**Coverage:** 12/16 applicable edges resolved, 4 unresolved

| Category | Requirement | Status | Resolution / Reason |
|----------|-------------|--------|---------------------|
| empty | R1 | backstop | a fixture run without any tool call fails the graders |
| encoding | R1 | backstop | the graders match a path with either slash |
| unclassified | R2 | UNRESOLVED | matched no shape; planner treats as assumption |
| unclassified | R3 | UNRESOLVED | matched no shape; planner treats as assumption |
| concurrency | R4 | backstop | runs use separate folders, as the harness does today |
| unclassified | R5 | UNRESOLVED | matched no shape; covers R5 and R6 here; planner treats as assumption |
| empty | R7 | backstop | an empty reply fails the coach case |
| encoding | R7 | backstop | the kind is matched as `kinds.md` writes it, in any letter case |
| concurrency | R7 | backstop | as R4 |
| unclassified | R8 | UNRESOLVED | matched no shape; planner treats as assumption |
| adjacency | R9 | covered | a case that is neither changed nor new is not in the run set |
| empty | R9 | covered | a case without fixtures cannot be run |
| ordering | R9 | covered | the premise proof is committed before the first run |
| adjacency | R9 (suite versions) | covered | a new version beside the old one, which stays unchanged |
| empty | R9 (suite versions) | backstop | the planner's run count is not zero for any case |
| ordering | R9 (suite versions) | backstop | the aggregate's order does not depend on run order |

## Prohibitions (must-NOT)

**Coverage:** 3/3 applicable prohibitions resolved, 0 unresolved

| Prohibition (must-NOT statement) | Requirement | Status | Verification / Reason |
|----------------------------------|-------------|--------|------------------------|
| MUST NOT change a case or a grader after its runs to turn a fail into a pass, without recording the old verdict beside the new one | R9 | resolved | verification: judgment |
| MUST NOT hint at the expected move, kind or skill in a prompt | R1-R7 | resolved | verification: judgment |
| MUST NOT rerun a case to change its result; a rerun is for a run that did not finish | R9 | resolved | verification: judgment |

## Open questions for the oracle

These are high-impact and not high-confidence. The planner puts them behind a checkpoint; the books decide.

- **Q42-1 (R3):** which behaviour can be passed only by a low-priority transformation, with no simpler test left to
  write first? Claude's lean: one that needs `expression -> function` or `variable -> assignment` over an unbounded
  input, where every branch-only answer fails a second assertion.
- **Q42-2 (R5):** is a fake that the test registers in a container one that the test "passes"? Claude's lean: yes, when
  the code already resolves from that container; no, when the code first has to be given the container.
- **Q42-3 (R1):** is a collaborator that the code needs and the test does not pass always a preparation before the
  green? The shipped check 5 says so; Phase 36 found the books split on the parameter that the test does pass.

## Ambiguity Report

| Dimension          | Score | Min  | Status | Notes |
|--------------------|-------|------|--------|-------|
| Goal Clarity       | 0.88  | 0.75 | met    | seven cases named |
| Boundary Clarity   | 0.88  | 0.70 | met    | skill text and harness excluded |
| Constraint Clarity | 0.75  | 0.65 | met    | the books are not here yet |
| Acceptance Criteria| 0.76  | 0.70 | met    | R3 and R5 depend on the oracle |
| **Ambiguity**      | 0.17  | <=0.20| met   | |

## Interview Log

All answers are Claude's, under `--auto`.

| Round | Perspective | Question summary | Decision locked |
|-------|-------------|------------------|-----------------|
| 1 | Researcher | Why did the three premises fail? | The test passes the collaborator; the prompt skips the loop; a branch is enough |
| 1 | Researcher | Which near-miss cases exist? | Four; the missing one is a type or CI error with no red test (36-13-SUMMARY.md) |
| 2 | Simplifier | Can one fixture serve two cases? | Left to discuss-phase; each case keeps its own premise |
| 3 | Boundary Keeper | Does a failing case change a skill here? | No: a finding for Phase 43 |
| 4 | Failure Analyst | How is a wrong premise found before money is spent? | Fixtures and a premise proof first |

---

*Phase: 42-eval-case-redesign*
*Spec created: 2026-12-30*
*Next step: /gsd-discuss-phase 42 -- implementation decisions, after Phase 41 lands*

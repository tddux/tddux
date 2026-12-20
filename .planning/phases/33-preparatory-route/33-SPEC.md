# Phase 33: Preparatory route -- Specification

**Created:** 2026-12-14
**Ambiguity score:** 0.17 (gate: <= 0.20)
**Requirements:** 9 locked

## Goal

When the code is not open to the change a failing test needs, `tddux-green` makes no edit and the loop gets the code
opened by a preparatory refactoring on a green bar (the test set aside with the runner's skip, or taken out when the
skip budget is spent), the test returns, and the extended loop table still proves every path ends.

## Background

- `tddux-green` has no open check. Step 7 handles only the low-priority impasse; 7(b) names, after the fact, a
  structure-only refactoring "for the refactor step that follows". Done check 5 (No refactoring, `green-done.md`)
  already stops a green that carries a structure-only edit, so a green that needs one has no legal move today.
- `tddux-red`'s loop has one set-aside mechanism, the impasse hand-back: the runner's own skip, kept on the test list,
  removed once the simpler tests pass, then the test runs alone. "A test that has been skipped once is never skipped
  again." Its seam stop ("when a seam is needed first ... the refactor step's work") ends the loop.
- `tddux-refactor` stops when any test fails before the first refactoring, and inside the loop treats a failing first
  run after a GREEN line as the green change breaking something. It has no entry for a preparation named by another
  step; "preparatory" appears only as a concept in its principles reference.
- The loop table (`.claude/skills/tddux-red-workspace/tools/loop-table/loop-table.ts`) already models the route as the
  contract: `green -> preparation` (once flag `preparation`), `preparation -> prepared-red | stopped`,
  `prepared-red -> green | stopped`. A pinned test says a test that passes on its own run after a preparation can only
  stop. Impasse and preparation have separate once flags; nothing models the shared skip, and a committed test walks
  impasse then preparation on the same test, which the shipped "never skipped again" rule forbids.
- The routing gate reads hand-backs as allowed edges (GATE-03); `tddux-green` carries two hand-back phrases today
  (impasse, expectation) with a floor of 2.
- Lars's seam order of preference lives in his user-scope seams reference; nothing in the plugin states it.

## Requirements

1. **Open check (PREP-01)**: before any production edit, after the pre-change runs, `tddux-green` decides whether the
   code is open to the change. It is not open when no change that passes the new test can be made without a
   structure-only edit (an extraction, a move, a new parameter, factory, injection point, collaborator or seam) --
   the edits done check 5 forbids.
   - Current: no open check; such a green either fails done check 5 or is undone as a failed candidate.
   - Target: inside `tddux-red`'s loop, hand back to `tddux-red` naming the preparatory refactoring(s) and the test,
     with no production edit made; outside the loop, stop with one sentence naming the preparation and the test,
     never skipping, editing or deleting the test. A passing change that needs no structure-only edit means the code
     is open: ranking, the impasse route (step 7) and 7(b) go on as today.
   - Acceptance: pins in `tddux-green` find the check before the first production edit, the hand-back sentence and
     the outside-loop stop; no GREEN line follows either.
2. **Set aside and return (PREP-01, PREP-02)**: on a preparation hand-back, `tddux-red` sets the test aside with the
   runner's own skip (the test stays on the test list), loads `tddux-refactor` with the named preparation, and right
   after the REFACTOR line removes the skip and runs the test alone. When it fails, the RED line goes out and the test
   goes to `tddux-green` saying it was already prepared once (and carrying the impasse and expectation flags it
   already has).
   - Current: no preparation hand-back exists.
   - Target: as stated.
   - Acceptance: pins in `tddux-red`'s loop paragraph for skip, hand-over, restore-and-run-alone and the flag.
3. **Once per test (GRN-03 flag, PREP-01)**: a test handed over as already prepared once that `tddux-green` again
   finds not open is not handed back again: the step stops, naming the refactoring still needed and the test.
   - Current: the table has the once flag; no text.
   - Target: as stated; the stop is the table's `green -> stopped`.
   - Acceptance: pin in `tddux-green`; loop table GREEN.
4. **Skip budget (PREP-02)**: at most one test is set aside by the loop at any time, and each test is set aside at
   most once across the impasse and preparatory routes. A set-aside test is restored right after the child test's
   cycle (impasse) or the preparation's REFACTOR line. When a route would need a second set-aside -- the same test
   was already skipped once, or another test is still set aside -- the red step does not skip: it reverses its own
   writing of the test (the test stays on the test list), the preparation runs on the bar that leaves, and the red
   step writes the test again and runs it as a new test. The impasse route with a spent budget keeps today's rule:
   `tddux-green` takes the low-priority transformation (7(b)).
   - Current: one skip per test for the impasse route only; no rule across routes; no concurrency limit.
   - Target: one statement of the budget, in `tddux-red`, covering both routes.
   - Acceptance: pins for "at most one at a time", "once per test across both routes", the restore points and the
     undo-instead-of-skip move; the loop-table test that walks impasse then preparation on one test is replaced by the
     path the budget allows, still reaching done.
5. **PIN after preparation is a stop (PREP-03)**: when the returned test passes on its own run after a preparation,
   `tddux-red` undoes the preparation by reversing `tddux-refactor`'s edits (never through git), and stops naming the
   refactoring and the test and saying that the refactoring changed behaviour or the test checks structure; the
   loop does not count it as a pin and does not go on to the next test.
   - Current: the table models it (pinned test); no text.
   - Target: as stated; the stop sentence also names the test as red again after the undo and any skip still in
     place.
   - Acceptance: pin in `tddux-red`; existing loop-table test stays GREEN.
6. **Preparatory entry (PREP-03)**: `tddux-refactor` accepts a preparation named by `tddux-red`'s hand-over. Its
   first run counts a test the runner reports as skipped as no failure, so the set-aside test does not block the green
   bar; it applies only the named preparatory refactoring(s), no other tidying; writes its REFACTOR line with the
   catalog names; and returns to `tddux-red` for the test's return, not for the next test. The after-GREEN undo check
   does not apply (no GREEN line precedes the preparation). A preparation that turns a test red is undone and stops,
   as any refactoring does, naming the skip still in place.
   - Current: no entry; any failing first run is a stop.
   - Target: as stated.
   - Acceptance: pins in `tddux-refactor` for the entry, the skipped-is-not-failing rule, the named-only scope, the
     return to `tddux-red`, and the after-GREEN undo exclusion.
7. **Seams through the route only (PREP-04)**: the seam order of preference -- the real thing; the framework's
   injection point; a parameter or factory with default dependencies; interception at a protocol boundary; runner
   globals; refactor to a seam; a module mock last -- is written once, framework-neutral, in one shipped plugin
   reference that `tddux-green`'s open check and `tddux-refactor`'s preparatory entry point to. A preparation that
   opens the code with a seam takes the first level the code and its test conventions support. A new collaborator,
   injection point, parameter or factory is made only by the preparatory entry, never inside a green; done check 5
   names these edits.
   - Current: no shipped order; done check 5 lists rename, extraction, move, reordering, reformat only.
   - Target: as stated.
   - Acceptance: a pin finds the seven levels in that order in exactly one shipped file; pins find the two pointers
     and the seam/collaborator words in done check 5.
8. **Loop table with the skip flag (criterion 5)**: the table gains a skip flag shared by the impasse and preparation
   routes and the undo-instead-of-skip route for a spent budget; the exhaustive check explores from a start with no
   skip in place and from a start where another test is already set aside.
   - Current: separate once flags, one start, no skip flag.
   - Target: as stated.
   - Acceptance: red workspace `npm run check` GREEN including LOOP-TABLE from both starts (no cycle, no dead end, no
     unused edge); a test asserts no reachable state has two tests set aside; seeded self-tests show the check fails
     on a table that allows a second skip.
9. **Routing gate, pins, docs**: the routing gate reads the preparation hand-back as an allowed `tddux-green` ->
   `tddux-red` edge; the hand-back floor rises to the new phrase count; README and the Unreleased CHANGELOG name the
   route.
   - Current: floor 2, no preparation phrase.
   - Target: floor raised, never lowered; rows 0 FAIL; evasions 0 OPEN; new gate rules mutation-tested (GATE-04).
   - Acceptance: gate GREEN; evasions 0 OPEN; `tools/evals` check GREEN; README/CHANGELOG lines present.

## Boundaries

**In scope:**
- The open check, the preparation hand-back and the outside-loop stop in `tddux-green`; done check 5's seam words.
- The set-aside, return, once flag, skip budget, undo-instead-of-skip and PIN-after-preparation stop in `tddux-red`.
- The preparatory entry in `tddux-refactor`.
- One shipped reference holding the seam order of preference, and its two pointers.
- The loop table's skip flag, second start and tests; routing gate data; pins; README and CHANGELOG lines.

**Out of scope:**
- A seam needed before the red test can be written (B12): `tddux-red`'s seam stop stays as is -- red-depth backlog
  (999.3); it can reuse the preparatory entry later.
- Condition edits and the other green kinds -- Phase 34 (they route through this open check).
- A developer's direct "prepare this code" ask -- already `tddux-refactor`'s branch (d); unchanged.
- Refactoring or making seams on a red bar -- kept out (Lars 2026-12-13 "1-3: OK", Out of Scope list).
- Wider run scope and house checks -- Phase 35; evals of the route (apply and routing suites) -- Phase 36.
- Per-runner skip syntax -- a how-choice for discuss; the rule is "the runner's own skip".

## Constraints

- One owner per rule: the skip budget lives in `tddux-red`, the done checks in `green-done.md`, the seam order in its
  one reference; other files point.
- Skill descriptions unchanged (1,536-character cap work done in Phase 31); `tddux-green` SKILL.md stays under 500
  lines.
- No shipped script, hook or `allowed-tools` grant; text, repository checks and tests only.
- Never undo through git in any step; never install a dependency.
- Gate floors never lowered; rows 0 FAIL; evasions 0 OPEN; mutation 100 holds at the milestone's end.
- Shipped Markdown carries no planning ids, phase numbers or author names; seam order in own words; ASCII only.

## Acceptance Criteria

- [ ] `tddux-green` runs the open check before any production edit; not open means no edit, no GREEN line, and inside
      the loop a hand-back naming the preparation and the test, outside the loop a stop naming them.
- [ ] A passing change with no structure-only edit is treated as open (ranking and the impasse route unchanged).
- [ ] `tddux-red` skips the test with the runner's own skip, loads `tddux-refactor` with the named preparation,
      restores the skip right after the REFACTOR line, and runs the test alone.
- [ ] A failing return writes RED and hands over "already prepared once"; a second not-open result stops.
- [ ] At most one test is set aside at a time and each test at most once across both routes; a spent budget reverses
      the red step's own test write instead of a second skip, and the test is written again after the preparation.
- [ ] A test that passes on its own run after a preparation stops the loop, the preparation undone by reversing
      edits, the refactoring and the test named.
- [ ] `tddux-refactor`'s preparatory entry treats skipped as not failing, applies only the named refactoring(s),
      returns to `tddux-red`, and skips the after-GREEN undo check.
- [ ] The seven-level seam order appears in exactly one shipped file, in order; done check 5 names seam and
      collaborator edits.
- [ ] LOOP-TABLE GREEN from both starts; no reachable state with two tests set aside; seeded second-skip table fails.
- [ ] Routing gate GREEN with the preparation edge and a raised floor; evasions 0 OPEN; README and CHANGELOG updated.

## Edge Coverage

**Coverage:** 23/24 applicable edges resolved, 1 unresolved

| Category | Requirement | Status | Resolution / Reason |
|----------|-------------|--------|---------------------|
| adjacency | R1 | resolved (explicit) | AC 2: a change needing no structure-only edit is open, even when it is low priority (impasse route) |
| empty | R1 | resolved (explicit) | AC 1: not open means no production edit at all and no GREEN line |
| encoding | R1 | resolved (backstop) | held-out edge test: the hand-back names catalog refactoring names, not free prose |
| ordering | R1 | resolved (explicit) | AC 1: the check runs after the pre-change runs and before the first edit |
| adjacency | R2 | resolved (explicit) | AC 3: the skip is removed right after the REFACTOR line, before any other test |
| empty | R2 | resolved (explicit) | AC 4: a preparation that leaves the test red goes on as a normal RED hand-over |
| ordering | R2 | resolved (explicit) | AC 3: skip, refactor, restore, run alone, in that order |
| empty | R3 | resolved (explicit) | AC 4: a second not-open stops; no third hand-back |
| encoding | R3 | resolved (backstop) | held-out edge test: the flag phrase survives the impasse and expectation flags in one hand-over |
| adjacency | R4 | resolved (explicit) | AC 5: another test still set aside counts as a spent budget |
| empty | R4 | resolved (explicit) | AC 5: a test never skipped before, with nothing set aside, takes the plain skip |
| ordering | R4 | resolved (explicit) | AC 5: reverse the test write, prepare, write the test again |
| empty | R5 | resolved (explicit) | AC 6: no PIN line counted as progress; the loop ends |
| encoding | R5 | resolved (backstop) | held-out edge test: the undo reverses edits by hand, never through git |
| adjacency | R6 | resolved (explicit) | AC 7: skipped counts as not failing only for the preparatory entry |
| empty | R6 | resolved (explicit) | AC 7: a named preparation that turns out unneeded writes `REFACTOR: none -- <why>` and returns |
| ordering | R6 | resolved (explicit) | AC 7: returns to `tddux-red` for the test's return, not the next test |
| idempotency | R6 | resolved (explicit) | AC 4: the once flag means the entry runs at most once per test |
| concurrency | R6 | resolved (backstop) | held-out edge test: a preparation that turns a test red is undone and the stop names the skip in place |
| boundary | R7 | resolved (explicit) | AC 8: the first level the code and conventions support wins; a module mock only when no earlier level fits |
| precision | R7 | resolved (backstop) | held-out edge test: the order text is in exactly one shipped file (no restated copy) |
| unclassified | R8 | UNRESOLVED | planner must treat the table's exact edge shape for the undo route as an assumption |
| empty | R9 | resolved (explicit) | AC 10: floor raised, never lowered |
| encoding | R9 | resolved (backstop) | held-out edge test: an evasion fixture for the preparation phrase worded outside the read shape |

## Prohibitions (must-NOT)

**Coverage:** 5/5 applicable prohibitions resolved, 0 unresolved

| Prohibition (must-NOT statement) | Requirement | Status | Verification / Reason |
|----------------------------------|-------------|--------|------------------------|
| tddux-green MUST NOT make a structure-only edit, seam or collaborator inside a green | R1, R7 | resolved | test (pin on done check 5 and the open check) |
| tddux-green MUST NOT skip, edit or delete the failing test, inside or outside the loop | R1 | resolved | test (pin; existing test-untouched graders) |
| The loop MUST NOT have two tests set aside at once or skip one test twice | R4, R8 | resolved | test (loop-table state check, pins) |
| A step MUST NOT undo a preparation or a test write through git | R4, R5 | resolved | test (existing no-git checks in check-skills) |
| tddux-refactor's preparatory entry MUST NOT add tidying or behaviour beyond the named preparation | R6 | resolved | judgment (instruction-file review) |

## Ambiguity Report

| Dimension          | Score | Min  | Status | Notes |
|--------------------|-------|------|--------|-------|
| Goal Clarity       | 0.85  | 0.75 | met    | Route, budget and stops defined against the existing table |
| Boundary Clarity   | 0.85  | 0.70 | met    | B12, kinds, evals, red-bar seams excluded with reasons |
| Constraint Clarity | 0.80  | 0.65 | met    | One owner per rule, floors, line cap, no git undo |
| Acceptance Criteria| 0.80  | 0.70 | met    | 10 pass/fail criteria, pins and loop-table checks |
| **Ambiguity**      | 0.17  | <=0.20 | met  | |

## UNRESOLVED (Claude's reading)

- **The nested set-aside.** The oracle (TDD by Example, 2026-12-14) found no worked case where a test already set
  aside meets a child test that needs preparation; the book's only undo (Ch.10) backs out a production edit, never a
  test, and the oracle's own inference (55/100) leans to a second skip as the least invented move, since two skipped
  tests keep a green bar. PREP-02 as Lars confirmed it ("1-5: OK", 2026-12-13) prefers undoing over a second skip.
  Because the open check precedes any production edit, there is no production edit to undo; Claude's reading is that
  the red step reverses its own writing of the test, supported by the oracle's points that the book treats deleting
  and disabling a too-big test as one move (Ch.27) and prepares structure before writing the test that needs it
  (Ch.28 One to Many). If Lars prefers the oracle's second skip, R4 and R8 change.
- **R8 edge shape** (edge probe, unclassified): how the undo route sits in the table is a discuss-phase choice.

## Interview Log

| Round | Perspective     | Question summary | Decision locked |
|-------|-----------------|------------------|-----------------|
| 1 | Researcher | What exists for preparation today? | Table route and PIN-stop test exist; no skill text; refactor blocks on any failing first run [auto] |
| 2 | Simplifier | What defines "not open"? | No passing change without a structure-only edit (done check 5's set); reuses an existing check [auto] |
| 2 | Simplifier | Second not-open after preparing? | Stop, not a direct green: done check 5 would fail any direct green [auto] |
| 3 | Boundary Keeper | Does B12 (seam before the red) join? | No; red-depth backlog; it can reuse the entry later [auto] |
| 3 | Boundary Keeper | Outside the loop? | Stop naming the preparation, as ARCHITECTURE and PITFALLS recommend [auto] |
| 4 | Failure Analyst | Skip budget collisions (Pitfall 5)? | Oracle consulted; budget per PREP-02; undo = red reverses its own test write; flagged UNRESOLVED [auto, oracle] |
| 4 | Failure Analyst | PIN after preparation? | Stop, undo by reversing edits, name both (PITFALLS 6, already pinned in the table) [auto] |
| 5 | Seed Closer | Where does the seam order live? | One shipped reference, two pointers; file choice is discuss's [auto] |

---

*Phase: 33-preparatory-route*
*Spec created: 2026-12-14*
*Next step: /gsd-discuss-phase 33 --analyze --auto -- implementation decisions (how to build what's specified above)*

# Phase 33: Preparatory route - Context

**Gathered:** 2026-12-14
**Status:** Ready for planning
**Mode:** `/gsd-discuss-phase 33 --analyze --auto`; every decision below is Claude's, auto-selected, except where it
cites Lars or an oracle record. No new oracle consult ran in this pass: the high-impact questions are settled by the
locked SPEC, by Lars's PREP-02 ruling ("1-5: OK", 2026-12-13), or by oracle answers already recorded in
`.planning/research/ORACLE-*.md` (cited where used). The rest are repository mechanics (table shape, file placement,
wording homes), high confidence and reversible in one commit.

<domain>
## Phase Boundary

When the code is not open to the change a failing test needs, `tddux-green` makes no edit and hands back; `tddux-red`
sets the test aside with the runner's own skip (or, with the skip budget spent, reverses its own test write), loads
`tddux-refactor`'s new preparatory entry for the named refactoring on a green bar, then brings the test back and runs
it alone. A seam or collaborator is made only on this route, in the order one new shipped reference gives. The loop
table gains the shared skip budget and the undo route and still proves every path ends. Text, repository checks and
tests only.
</domain>

<spec_lock>
## Requirements (locked via SPEC.md)

**9 requirements are locked.** See `33-SPEC.md` for full requirements, boundaries, and acceptance criteria.

Downstream agents MUST read `33-SPEC.md` before planning or implementing. Requirements are not duplicated here.

**In scope (from SPEC.md):**
- The open check, the preparation hand-back and the outside-loop stop in `tddux-green`; done check 5's seam words.
- The set-aside, return, once flag, skip budget, undo-instead-of-skip and PIN-after-preparation stop in `tddux-red`.
- The preparatory entry in `tddux-refactor`.
- One shipped reference holding the seam order of preference, and its two pointers.
- The loop table's skip flag, second start and tests; routing gate data; pins; README and CHANGELOG lines.

**Out of scope (from SPEC.md):**
- A seam needed before the red test can be written (B12): `tddux-red`'s seam stop stays as is -- red-depth backlog
  (999.3).
- Condition edits and the other green kinds -- Phase 34.
- A developer's direct "prepare this code" ask -- already `tddux-refactor`'s branch (d); unchanged.
- Refactoring or making seams on a red bar (Lars 2026-12-13 "1-3: OK", Out of Scope list).
- Wider run scope and house checks -- Phase 35; evals of the route -- Phase 36.
- Per-runner skip syntax beyond "the runner's own skip" (D-20 below).
</spec_lock>

<decisions>
## Implementation Decisions

### The open check in tddux-green (R1, R3)

- **D-01:** The open check sits at the end of procedure step 4, not in a new numbered step. Step 4 already reads
  `green-done.md` and drops a candidate that done checks 2 to 5 would fail; the check adds: when every candidate that
  passes the new test is dropped by done check 5 alone (each needs a structure-only edit), the code is not open, and
  the step goes to the not-open paragraph (D-02) before any production edit. It runs after step 2's pre-change runs and
  before step 8's edit, as R1 orders. A candidate dropped by checks 2 to 4 is not a preparation case and keeps today's
  paths. Trade-off: a new step makes the check visible but renumbers every "step N" pointer in three skills and their
  pins (Phase 32 D-02 avoided the same churn); a clause in step 4 costs two sentences.
- **D-02:** A new paragraph in "Doing the step", right after the expectation exception paragraph, says what a
  not-open result does: no production edit and no GREEN line; inside tddux-red's loop, hand back to tddux-red naming
  the preparatory refactoring(s) by their catalog names and the test; outside the loop, stop with one sentence naming
  the preparation and the test, never skipping, editing or deleting the test. When tddux-red hands the test over
  saying it was already prepared once, a second not-open result stops, naming the refactoring still needed and the
  test (the table's `green -> stopped`). The stop list in "Doing the step" gains one clause pointing to the paragraph.
  The wording must not use "impasse route" (an existing pin in `loop-text.test.ts` keeps that phrase out of
  tddux-green and green-done.md).
- **D-03:** Done check 5 (No refactoring) gains one sentence after its list: a new parameter, factory, injection
  point, collaborator or seam that the test does not itself call is a structure-only edit even when the change needs
  it; the preparatory route makes it, in the order the seam reference gives (pointer). "The test does not itself call"
  keeps legal a signature the new test drives (the red step's stand-in, or an argument the test passes). Extraction
  and move are already in the list.
- **D-04:** Step 7(b)'s after-the-fact sentence (a structure-only refactoring that would have opened a higher-priority
  path is named for the refactor step that follows) stays as shipped: code that a low-priority transformation passes
  without a structure-only edit is open (SPEC R1, AC 2).

### The seam order reference (R7)

- **D-05:** A new plugin-wide reference, `plugins/tddux/references/seam-order.md` (the file name is Claude's
  discretion; avoid a bare `seams.md`, since "seam" already names the routing boundary in `red-green-refactor.md`),
  holds the seven levels in order, framework-neutral, in own words, with the rule "take the first level the code and
  its test conventions support; a module mock only when no earlier level fits". tddux-green's not-open paragraph and
  tddux-refactor's preparatory entry point to it as `${CLAUDE_PLUGIN_ROOT}/references/seam-order.md`; done check 5
  points to it too. tddux-red's `references/testing-stance/seams-and-legacy.md` does not restate the order (the
  one-file pin). Lars's user-scope `~/.claude/skills/lars-type-safety/references/seams.md` is read for the meaning
  only; no framework names, examples or wording are copied, and shipped text names no author.

### Set-aside, budget and return in tddux-red (R2, R4, R5)

- **D-06:** A new paragraph right after the loop paragraph holds both routes' set-aside mechanics and the skip budget,
  once. The impasse sentences move there with their wording kept where `loop-text.test.ts` matches it (the "already
  hit an impasse once, and, when its expectation was handed back, that too" and the "set aside every test handed over
  together ... bring them back together" sentences). "A test that has been skipped once is never skipped again" is
  replaced by the budget statement. tddux-refactor's and tddux-green's pointers to "tddux-red's loop paragraph" are
  updated to name the new paragraph where they mean the skip rules. Trade-off: keeping everything in the loop paragraph
  avoids moving pinned text but grows a paragraph that is already about 40 lines; a separate paragraph gives the budget
  one visible home (SPEC constraint "one owner per rule").
- **D-07:** Budget wording: at most one set-aside at a time, and each test set aside at most once across the impasse
  and preparatory routes. The tests handed over together after an expectation hand-back are set aside and brought back
  together, as shipped, and count as one set-aside (setting aside only the new test would leave the earlier tests red,
  so no green bar). Restore points: impasse, right after the child test's cycle ends (its REFACTOR or PIN line), one
  child test, replacing today's "Once the simpler tests pass" (oracle record `ORACLE-tdd-by-example.md` sec. 7: the
  set-aside test comes back as soon as the smaller test passes, Ch.22); preparation, right after the preparation's
  REFACTOR line.
- **D-08:** The impasse route with a spent budget: tddux-red's hand-over to tddux-green says the budget is spent
  whenever this test was already set aside once or another test is set aside now (exact phrase at Claude's
  discretion, one phrase), and tddux-green's step 7(b) condition widens from "the test already hit an impasse once" to
  that phrase too, so tddux-green takes the low-priority transformation instead of handing back. Rejected: tddux-green
  hands back and tddux-red refuses it, which adds a round trip and an edge for the same result. Both sides of the
  phrase land in the same plan (D-19).
  Overridden in part by instruction review fix G12 (commit 0bfab308), kept by the orchestrator's ruling on code
  review finding WR-01 (Claude's ruling, 2026-12-15, not Lars's): tddux-red ships the refusal as a fallback ("An
  impasse hand-back for a test with its skip budget spent sets nothing aside: hand the test to tddux-green again,
  saying that the skip budget is spent"). The loop table models it as the `refused-impasse` route, a once edge
  `green -> impasse-refused` on a spent budget, so the round trip happens at most once per test and tddux-green then
  takes the low-priority transformation.
- **D-09:** Undo instead of a second skip (Claude's reading under Lars's PREP-02 ruling, as the SPEC states): on a
  preparation hand-back with the budget spent, tddux-red reverses its own edits of this cycle by hand (the test it
  wrote, and any expected values it changed after an expectation hand-back), keeps the test on the test list, loads
  tddux-refactor with the named preparation on the green bar that leaves, and right after the REFACTOR line writes the
  test again and runs it alone as a new test: RED hands it to tddux-green saying it was already prepared once (with
  any impasse and expectation flags it already carries); a pass is D-11's stop. Never through git. When the text of
  its own earlier edits is not in the conversation (after a compaction), it stops and reports instead of
  reconstructing them (the pattern of 31.1 D-13).
- **D-10:** tddux-red loads tddux-refactor through the Skill tool for the preparation, naming it and saying it is a
  preparation for the test set aside (or reversed), worded without "hands forward to tddux-refactor": the routing gate
  has no `tddux-red -> tddux-refactor` edge, and the SPEC adds none. The preparation's REFACTOR line does not end the
  test's cycle: the "next test waits" sentence counts the returned test's REFACTOR or PIN line, not the preparation's.
- **D-11:** PIN after a preparation: tddux-red reverses tddux-refactor's preparatory edits by hand (stopping without
  reconstruction when they are not in the conversation, as D-09), runs the test, and stops; the stop sentence names
  the refactoring and the test, says the test is red again after the undo, says the refactoring changed behaviour or
  the test checks structure, and names any skip still in place. The undone REFACTOR line is left out of the closing
  list and named in the stop sentence, as an undone GREEN line already is. No PIN line counts as progress.

### The preparatory entry in tddux-refactor (R6)

- **D-12:** The entry is a paragraph in "Doing the step", placed before the after-GREEN paragraph, plus one sentence
  in procedure step 1: a preparation tddux-red names inside its loop is branch (d) through the preparatory entry. In
  the entry: the first run counts a test the runner reports as skipped as no failure (only here); the smell scan
  (steps 2 and 3) is skipped because the hand-over names the refactoring, but its catalog leaf is still opened with
  the Read tool (the REFACTOR line names only opened leaves, as today); only the named refactoring(s) are applied, no
  other tidying; step 4's net-cost verdict still applies to a pattern-directed preparation, and a DECLINE writes
  `REFACTOR: none -- <why>` and returns (the once flag then stops a second not-open result). Oracle records behind
  the verdict staying on: Parameterize Function is the named preparatory move and preparatory refactoring keeps the
  refactoring hat (`ORACLE-refactoring-2e.md` sec. 2-3); patterns come only under pressure
  (`ORACLE-tpp-like-refactoring-to-patterns.md`). The entry returns to tddux-red for the test's return, not the next
  test; the after-GREEN undo check does not apply (no GREEN line precedes it); a preparation that turns a test red is
  undone and stops, the stop sentence naming the skip still in place. It points to the seam reference (D-05).
- **D-13:** tddux-refactor's stop list keeps "a test fails before the first refactoring" and adds that a skipped test
  is not a failing one only in the preparatory entry, so the exception cannot widen to ordinary refactor steps.

### Loop table (R8) -- resolves the SPEC's unresolved edge shape

- **D-14:** State gains two parts. A per-test flag `skip` (this test has been set aside once) joins the route
  counters, and a count `aside` (set-asides in place now: 0, 1 or 2, so a second set-aside can be represented and
  caught). An edge may carry a budget guard, `free` (skip 0 and aside 0) or `spent` (otherwise), and a set-aside
  effect, `take` (aside + 1, skip := 1) or `restore` (aside - 1). Edges:
  - `green -> impasse-set-aside` once `impasse`, guard `free`, `take`; `impasse-set-aside -> red` `restore`.
  - `green -> preparation` once `preparation`, guard `free`, `take`; `preparation -> prepared-red` `restore`;
    `preparation -> stopped` keeps the skip in place.
  - New step `unwritten-preparation` (name at Claude's discretion): `green -> unwritten-preparation` once
    `preparation`, guard `spent`; `unwritten-preparation -> prepared-red` (the test written again, run as new);
    `unwritten-preparation -> stopped`.
  - The impasse with a spent budget has no edge of its own: `green -> refactor` (the 7(b) GREEN line) already exists.
  Two starts: `red` with aside 0, and `red` with aside 1 (another test set aside; this test is a child). The check
  explores both, reports unused edges over their union, and adds one finding kind, "two set-asides in place: <state>",
  for any reachable state with aside 2. The header comment says a set-aside counts a group handed over together as
  one (D-07). Reversibility: reversible (repository-only tool).
- **D-15:** Tests: the "impasse then preparation reaches done" test is replaced by the path the budget allows (`green,
  impasse-set-aside, red, green, unwritten-preparation, prepared-red, green, refactor, done`); new tests: from the
  aside-1 start the impasse edge never fires and preparation goes through `unwritten-preparation`; no reachable state
  from either start has aside 2; a seeded copy with the `free` guard removed from a set-aside edge gives the two
  set-asides finding; the PIN-after-preparation test also covers `unwritten-preparation`. The "each route is entered
  from green by exactly one edge" test becomes "by edges carrying that route's once flag, the two preparation edges
  with complementary guards", and the "into red or prepared-red" test lists `unwritten-preparation`. The GREEN summary
  names both starts and its state count moves with the table.

### Routing gate, pins and docs (R9)

- **D-16:** `allowedEdges` in `handoffs.ts` needs no change: `tddux-green -> tddux-red` is already an allowed
  hand-back. tddux-green's hand-back floor rises 2 -> 3 (impasse, expectation, preparation as three sentences, each
  read by the "hand back to <slug>" shape), with its comment and pins (`handoffs.test.ts`, `context-edits.test.ts`).
  One evasion fixture words the preparation hand-back outside the read shape; evasions stay 0 OPEN. New gate rules
  are mutation-tested (GATE-04). No forward floor changes (D-10).
- **D-17:** Pins: `tools/evals/loop-text.test.ts` for the open check at step 4, the not-open paragraph, the hand-back
  and outside stop, the already-prepared-once stop, the widened 7(b) condition, tddux-red's set-aside paragraph (skip,
  hand-over, restore, run alone, flag, budget, undo, PIN stop) and tddux-refactor's entry (skipped not failing, named
  only, return, after-GREEN exclusion); `tools/evals/shipped-contract.test.ts` for the seven levels in order in
  exactly one shipped file, the two pointers and done check 5's words; `check-skills.ts`'s never-undo-through-git rule
  covers the new undo sentences. The refactor workspace's `check-hygiene.ts` map and `scopeFloor` take the new
  reference if it falls in their scope (run `node --test tools/check-hygiene.test.ts` there, as Phase 32 D-14 notes).
- **D-18:** README (tddux-green, tddux-red and tddux-refactor sections) and the Unreleased CHANGELOG (Added: the
  preparatory route, the seam order reference, the preparatory entry; Changed: the skip budget across both routes,
  the set-aside test returning after one child test) follow the change in the plan that makes it.

### Plan shape

- **D-19:** Three plans in sequence, riskiest unknown first. 33-01: the loop table (D-14, D-15), repository-only, the
  contract the text follows. 33-02: tddux-green's open check and not-open paragraph, done check 5, the seam reference,
  the gate floor and evasion fixture, pins, docs. 33-03: tddux-red's set-aside paragraph, budget, undo and PIN stop,
  the widened 7(b) condition with red's budget phrase (D-08), tddux-refactor's preparatory entry, pins, docs. Each plan
  runs test-first (a tddux cycle log in the phase folder) and then the instruction-file review (the two
  thermos-experimental reviewers and `plugin-dev:skill-reviewer`), with its fix round recorded in
  `33-0N-INSTRUCTION-REVIEW.md`, as Phase 32 did. tddux-green's SKILL.md stays under 500 lines (263 today).
- **D-20:** No per-runner skip table in shipped text: the rule stays "the runner's own skip" (SPEC Out of scope).

### Claude's Discretion

- Exact sentence wording within the house style (ASCII, no planning ids, phase numbers or author names in shipped
  text, own words for the seam order) and the pins the plans name; the new step and file names in D-05 and D-14; the
  budget phrase of D-08.

### Notes for Lars's milestone review (not reopened here)

- **The nested set-aside.** The oracle (TDD by Example, 2026-12-14, recorded in the SPEC) leans, at 55/100, to a
  second skip as the least invented move, since two skipped tests keep a green bar. Lars's PREP-02 ruling ("1-5: OK",
  2026-12-13) prefers undoing over a second skip; D-09 follows the SPEC's reading under that ruling. If Lars prefers
  the oracle's second skip, D-07, D-09 and D-14 change.
- **What "open" means.** SPEC R1's criterion makes a hard-coded result or a separate branch that passes count as open,
  so the route fires mainly when every passing candidate needs a seam, collaborator, parameter, extraction or move.
  The 99 Bottles oracle record (`ORACLE-99-bottles.md`, the open/closed flow) treats adding another branch to code
  that is not open as the wrong move, a wider sense than R1's. D-01 follows R1 as locked.
- **A group as one set-aside.** D-07 counts the tests handed over together after an expectation hand-back as one
  set-aside; R4 says "at most one test". Claude's reading, since a smaller set-aside would leave red tests behind.
</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Locked requirements and research
- `.planning/phases/33-preparatory-route/33-SPEC.md` -- Locked requirements -- MUST read before planning
- `.planning/REQUIREMENTS.md` -- PREP-01 to PREP-04, the Out of Scope list, the Core Value
- `.planning/ROADMAP.md` -- Phase 33 success criteria
- `.planning/research/PITFALLS.md` -- Pitfall 5 (routing loops, skip budget collision), Pitfall 6 (refactoring on
  red, PIN after preparation)
- `.planning/research/ARCHITECTURE.md` -- section 5 (preparatory refactoring flow) and the route table
- `.planning/research/ORACLE-tdd-by-example.md` -- sec. 7, setting tests aside and when they return
- `.planning/research/ORACLE-refactoring-2e.md` -- sec. 2, 3 and 5, preparatory refactoring and the two hats
- `.planning/research/ORACLE-99-bottles.md` -- the open/closed flow
- `.planning/research/ORACLE-tpp-like-refactoring-to-patterns.md` -- patterns only under pressure

### Prior phase decisions and the fix-round pattern
- `.planning/phases/32-core-green-done-checks/32-CONTEXT.md` -- done step placement, the expectation hand-back, floors
- `.planning/phases/32-core-green-done-checks/32-01-INSTRUCTION-REVIEW.md` and `32-02-INSTRUCTION-REVIEW.md` --
  the instruction-file review and fix round each plan repeats
- `.planning/phases/31.1-green-owner-behaviours/31.1-CONTEXT.md` -- the loop table's design (D-01 to D-04, D-20) and
  the no-reconstruction undo pattern (D-13)

### Shipped text the phase changes
- `plugins/tddux/skills/tddux-green/SKILL.md` -- "Doing the step", the expectation exception paragraph, steps 4, 7, 8
- `plugins/tddux/references/green-done.md` -- done check 5
- `plugins/tddux/skills/tddux-red/SKILL.md` -- the loop paragraph (impasse set-aside, "never skipped again"), the
  seam stop (unchanged)
- `plugins/tddux/skills/tddux-refactor/SKILL.md` -- "Doing the step", the after-GREEN paragraph, the stop list, step 1
- `plugins/tddux/skills/tddux-red/references/testing-stance/seams-and-legacy.md` -- must not restate the seam order
- `plugins/tddux/references/red-green-refactor.md` -- the routing "seam" term (naming, D-05)
- `~/.claude/skills/lars-type-safety/references/seams.md` -- Lars's user-scope seam order, the meaning source for D-05
  (not shipped, not copied)

### Repository checks
- `.claude/skills/tddux-red-workspace/tools/loop-table/loop-table.ts`, `check-loop-table.ts` and their tests
- `.claude/skills/tddux-red-workspace/tools/routing-gate/handoffs.ts` (floors), `handoffs.test.ts`,
  `context-edits.test.ts`, and the evasion fixtures under `.claude/skills/tddux-red-workspace/tools/evasions/`
- `tools/evals/loop-text.test.ts`, `tools/evals/shipped-contract.test.ts`, `tools/evals/check-skills.ts`
- `.claude/skills/tddux-refactor-workspace/tools/check-hygiene.ts` -- shipped-reference map and `scopeFloor`
</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- The loop table already has `preparation` and `prepared-red` with the `preparation` once flag and a pinned test
  that a pass after preparation can only stop; D-14 extends it rather than adding a second model.
- `check-loop-table.ts` explores depth-first from one `start` with grey/black colouring; a second start and a state
  finding fit the same `explore`/`findings`/`summary` shape. The CLI self-test injects a seeded table through an
  `--import` hook, reusable for a second-skip seed.
- The routing gate's `allowedEdges` already allow `tddux-green -> tddux-red` hand-backs; only the floor moves.

### Established Patterns
- Hand-back sentences use "hand back to tddux-red" so the gate reads them; once flags travel as phrases in the
  hand-over ("already hit an impasse once", "the expectation was handed back once").
- Undo is always by reversing one's own edits, never git; `check-skills.ts` enforces it.
- Floors only rise; evasions stay 0 OPEN; every gate rule change is mutation-tested; a new tools folder needs a test
  beside each source, check-list entries, the Stryker `mutate` glob and a shard row (`tools/workspace-layout.test.ts`).
- A pin in `loop-text.test.ts` asserts "impasse route" is absent from tddux-green and green-done.md.

### Integration Points
- tddux-green step 4 (open check), "Doing the step" (not-open paragraph, stop list), step 7(b) (widened condition).
- tddux-red loop paragraph (moved impasse sentences, next-test rule) and the new set-aside paragraph.
- tddux-refactor "Doing the step" (entry paragraph, stop list) and step 1 (branch (d) sentence).
- `green-done.md` done check 5; the new seam reference.
</code_context>

<specifics>
## Specific Ideas

- The hand-back names catalog refactoring names (for example Parameterize Function, Change Function Declaration,
  Extract Function), not free prose (SPEC edge R1 encoding).
- A named preparation that turns out unneeded writes `REFACTOR: none -- <why>` and returns (SPEC edge R6).
</specifics>

<deferred>
## Deferred Ideas

- A seam needed before the red test can be written (B12): red-depth backlog 999.3; it can reuse the preparatory
  entry later.
- A per-runner skip syntax table: not needed while the rule is "the runner's own skip".
- Evals of the route (apply and routing suites, a corpus case for the budget): Phase 36.
- A wider "open" criterion in the sense of the 99 Bottles open/closed flow: for Lars's milestone review (notes above).
</deferred>

---

*Phase: 33-preparatory-route*
*Context gathered: 2026-12-14*

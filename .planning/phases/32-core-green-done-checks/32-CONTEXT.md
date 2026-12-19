# Phase 32: Core green-done checks - Context

**Gathered:** 2026-12-14
**Status:** Ready for planning
**Mode:** `/gsd-discuss-phase 32 --analyze --auto`; every decision below is Claude's, auto-selected, except where it
cites Lars. None sits in the trap quadrant (high impact, not high confidence): the research's oracle files agree on
GD-1 and GD-3 to GD-7 (`.planning/research/SUMMARY.md`), and every decision here is shipped text, reversible in one
commit.

<domain>
## Phase Boundary

A done step in `tddux-green`, read from `plugins/tddux/references/green-done.md`, that must pass before any GREEN line;
the expectation hand-back from green to red with red's named-sentence rule; and the whole-output run rule in all three
step skills. Text, pins and gate data only.
</domain>

<spec_lock>
## Locked by SPEC.md

`.planning/phases/32-core-green-done-checks/32-SPEC.md` -- 9 requirements, 9 acceptance criteria, 4 prohibitions,
boundaries and constraints (corrected 018dbadf: the loop table already models the expectation route). Read it before
planning; this file holds only HOW.

**In scope:** the done-check section of `green-done.md` and the done step in `tddux-green`; the expectation hand-back
in `tddux-green` and the named-sentence rule in `tddux-red`; matching that text to the loop table's existing route and
the routing-gate data for the new hand-back; the run-output wording in the three step skills; pins; README/CHANGELOG.
**Out of scope:** DONE-04/05 (Phase 35), green kinds (Phase 34), the preparatory route (Phase 33), new graders and
metered runs (Phase 36), the rewind (dropped by Lars 2026-12-14).
</spec_lock>

<decisions>
## Implementation Decisions

### Where the done step lives (R1)

- **D-01:** `green-done.md` gets a new section, `## The done checks`, placed before `## The GREEN line`, holding the
  five checks in order: real count, no test changed, no memorizing table (and the goal-end fake rule), no unasked
  behaviour, no refactoring. Each check is one short paragraph naming what stops the step. The file's Scope line
  grows to say it also defines the checks.
- **D-02:** `tddux-green`'s procedure keeps its numbering. Step 8 already opens `green-done.md` once per reply before
  the first GREEN line; it is extended to run the done checks from that file after the post-change runs and before
  the line. "Doing the step" gets one clause in its stop list: a failed done check stops the step, with a stop
  sentence naming the check, and no GREEN line. The check text is not repeated in `tddux-green` (SPEC constraint "one
  owner").
- Trade-off: a new numbered step 9 makes the order visible but renumbers every "step N" pointer in three skills and
  their pins (the rewind showed the churn); folding into step 8, which already owns the Read of `green-done.md`, costs
  one sentence. Chosen: fold into step 8.

### How each check is judged (R2-R6) -- no script, no tool beyond the runner

- **D-03 (GD-1):** the count rule moves from "The GREEN line" bullets into the first done check and the line's `<n>`
  bullet points to it, so the rule has one home. Wording keeps "from the runner's own summaries, added together", "a
  skipped test is never counted", "a run with any failing test gets no GREEN line", and adds "never from a filtered or
  narrowed run".
- **D-04 (GD-3):** judged from the step's own edits in this conversation: the step stops when any of its edits touched
  a test file (test, assertion, skip, comment-out, expected value). Never read through `git diff`/`git status`: the
  developer's own uncommitted test edits would read as the step's. Reversibility: reversible.
- **D-05 (GD-4):** two rules. (a) Always: production code that holds a table, map or branch chain keyed by the tests'
  own literal inputs, standing in for a rule, stops the step. (b) At the loop's goal only: `tddux-red`'s goal sentence
  ("The loop reaches its goal only with ...") gains "and no hard-coded result that a test passes only through its
  literal input", pointing to `green-done.md`'s check for the definition. Outside the loop a hard-coded result that
  passes the one test stays a legitimate green (Core Value: "a hard-coded result when unsure"). SPEC edge R4
  (unclassified) is resolved here: the test is "would a new input of the same kind, not in any test, get a wrong
  answer only because the code matches literal inputs?"
- **D-06 (GD-5):** judged by reading the change against the tests that ran: each branch, case, parameter, output or
  error path the change added must be one a test in the runs takes. No coverage tool is run or installed (that is
  Phase 35's house-tooling ground). Resolves SPEC edge R5: "exercised" means a test in the runs drives that path.
- **D-07 (GD-6):** a structure-only edit is any edit the named transformation does not need: rename, extract, move,
  reorder, reformat of code the change does not otherwise touch. Mess the transformation leaves may stay for the
  refactor step. Resolves SPEC edge R6: the line is "does the move named in the GREEN line need this edit?"

### The expectation hand-back (R7, R8)

- **D-08:** trigger, in `tddux-green`'s undo paragraph: after a change, an earlier test is red and its assertion
  expects behaviour the new test contradicts (same input or case, a different expected result). Then the step undoes
  the change and, without trying the next candidate, hands back to `tddux-red` naming both tests and the conflicting
  expected values -- once per test (`expectation handed back once`). A second contradiction for the same test, or any
  other broken test, stays on today's path: undo, next candidate, stop. Outside tddux-red's loop there is no red step
  to hand to: the step stops with that sentence naming both tests and saying the earlier test's expected value
  changes only in the red step, against the request. Matches the loop table's `green -> expectation-hand-back` (once
  flag `expectation`) -> `red` | `stopped`; the table needs no change.
- **D-09:** `tddux-red` step 5's sentence "When the request changes behavior existing tests already assert, change
  each such test's expected result ..." gains the condition: only when a sentence of the request supersedes the old
  behaviour, quoting that sentence in the reply; with no such sentence, stop and name both tests. The loop paragraph
  gets the receiving side: on an expectation hand-back, red applies step 5's rule to the named earlier test (order in
  D-10) and hands over again, saying the expectation was handed back once.
- **D-10:** order after the hand-back: red edits the earlier test's expected value (the edited test is now the red,
  as step 5 already says), runs it alone and reports its RED line, then hands to green, which makes both pass with one
  change. Green's later contradiction check is skipped for a test whose expectation was handed back once.
- **D-11:** routing gate: `tddux-green` then carries two hand-backs to `tddux-red` (impasse, expectation), so the
  hand-back floor in `.claude/skills/tddux-red-workspace/tools/routing-gate/handoffs.ts` goes 1 -> 2, with its pins.
  Raising a floor tightens the gate. Evasions stay 0 OPEN.

### Whole run output (R9)

- **D-12:** each skill's existing sentence "so the runner's own summary reaches you whole" becomes "so the runner's
  summary lines and its first failure line reach you whole -- no `head`, `tail`, `grep` or other filter cuts them".
  The run rule stays in each skill (each runs tests at its own step), held together by a check, not moved to one file.
- **D-13:** the check lives in `tools/evals/check-skills.ts`'s doing-skill checks, beside `undoRule`: a required
  phrase every doing skill's "Doing the step" section must hold, with a positive and a negative test in
  `check-skills.test.ts`. This also serves as the drift guard over the three copies.

### Pins and docs

- **D-14:** regex pins for the done step, the done checks and the hand-back go in `tools/evals/loop-text.test.ts`
  (tddux-green, tddux-red sentences) and `tools/evals/shipped-contract.test.ts` (`green-done.md` section and its
  "checks live only here" guard: no step skill's SKILL.md holds the checks' key sentences). The refactor workspace's
  hygiene floor (`scopeFloor` in `check-hygiene.ts`) is re-measured and raised if the shipped tree grows; run
  `node --test tools/check-hygiene.test.ts` there, since its `npm run check` skips it.
- **D-15:** README's tddux-green and tddux-red sections and the Unreleased CHANGELOG (Added: done checks, expectation
  hand-back; Changed: run-output rule) follow the change in the same plan.

### Plan shape

- **D-16:** tracer-first, two plans in sequence (they share `tddux-green/SKILL.md`): 32-01 the done step, the five
  checks and DONE-03 (green-done.md, tddux-green, the three run sentences, check-skills, pins, docs); 32-02 the
  expectation hand-back (tddux-green undo paragraph, tddux-red step 5 and loop paragraph, the goal-end fake rule in
  tddux-red, the routing floor, pins, docs). Each plan runs test-first (tddux cycle log in the phase folder), then the
  orchestrator's D-17-style instruction review (the two thermos-experimental agents and plugin-dev:skill-reviewer).

### Claude's Discretion

- Exact sentence wording, within the house style (ASCII, no planning ids, no author names in shipped text) and the
  regex pins the plan names.
</decisions>

<canonical_refs>
## Canonical References

- `.planning/phases/32-core-green-done-checks/32-SPEC.md` -- locked requirements; MUST read before planning
- `.planning/REQUIREMENTS.md` -- DONE-01, DONE-02, DONE-03
- `.planning/research/FEATURES.md` -- GD-1 to GD-7 definitions and sources
- `.planning/research/SUMMARY.md` -- GD-7 nuance; pitfalls 1-3 (weakening doors, memorized fakes, claimed passes)
- `plugins/tddux/references/green-done.md` -- the shared reference the checks extend
- `plugins/tddux/skills/tddux-green/SKILL.md` -- "Doing the step", undo paragraph, steps 7-8
- `plugins/tddux/skills/tddux-red/SKILL.md` -- loop paragraph, step 5
- `plugins/tddux/skills/tddux-refactor/SKILL.md` -- run sentence
- `.claude/skills/tddux-red-workspace/tools/loop-table/loop-table.ts` -- the expectation route the text must follow
- `.claude/skills/tddux-red-workspace/tools/routing-gate/handoffs.ts` -- hand-back floors
- `tools/evals/check-skills.ts`, `tools/evals/loop-text.test.ts`, `tools/evals/shipped-contract.test.ts` -- pin homes
- `.planning/phases/31.1-green-owner-behaviours/31.1-03-D17-REVIEW.md` -- why the rewind was dropped
</canonical_refs>

<code_context>
## Existing Code Insights

- `tddux-green` "Doing the step" already holds: plain-command runs, count from the summaries, never touching a failing
  test, the undo paragraph (two candidates, then stop), the stop list, and step 8's Read of `green-done.md`.
- `check-skills.ts` has the `undoRule` pattern (a required phrase per doing skill, folded-space match) to copy for
  D-13.
- The routing gate's hand-back floor moved 1 -> 2 -> 1 on 2026-12-14 (rewind added, then removed); the same edit and
  its pins (`handoffs.test.ts`, `context-edits.test.ts`) apply for D-11.
- The loop table already has `expectation-hand-back` with its once flag; LOOP-TABLE GREEN at 52 states.
</code_context>

<deferred>
## Deferred Ideas

- A grader that fails a run whose transcript filters test output (head/tail) -- Phase 36.
- Coverage-tool support for GD-5 where a project has one configured -- Phase 35's house tooling.
- Re-counting tests after each slim apply session (pitfall 3) -- Phase 36.
</deferred>

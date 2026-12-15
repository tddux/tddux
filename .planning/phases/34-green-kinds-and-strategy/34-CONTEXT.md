# Phase 34: Green kinds and strategy - Context

**Gathered:** 2026-12-15
**Status:** Ready for planning
**Mode:** `/gsd-discuss-phase 34 --analyze --auto`; every decision below is Claude's, auto-selected, except where it
cites Lars or an oracle record. Two oracle consults ran in this pass for the trap-quadrant questions (two moves, a
wrong detail, a whole first green): `.planning/research/ORACLE-green-kinds-34.md`. Two items stay UNRESOLVED for
Lars's review gate (bottom of Decisions).

<domain>
## Phase Boundary

`tddux-green` chooses its strategy by confidence before it ranks anything, and recognises the greens TPP has no
transformation for: eleven kinds, one own-words reference leaf each, oracle-reviewed, each naming the move its GREEN
line uses. TPP keeps ranking the changes that make code handle more cases, and nothing else. A whole first green is
exempt from the impasse hand-back; an in-place fix of one wrong detail counts as the retry. `tddux-green`'s SKILL.md
stays under 500 lines, held by a check. Text, repository checks and tests only; behavioural evals are Phase 36.
</domain>

<decisions>
## Implementation Decisions

### Strategy by confidence (KIND-01, success criterion 1)
- **D-01:** A short strategy rule sits in `tddux-green` before step 3 (enumerate): Obvious Implementation when the
  code is known and quick to type; else Fake It (a result that does not look at the input, which green-done check 4
  already allows); else Triangulate when even the general form is unclear. TPP (steps 4-7) ranks a candidate only
  when the change makes the code handle more cases. Book-backed: ORACLE-tdd-by-example.md (Ch.26 order) and
  ORACLE-green-kinds-34.md.
- **D-02:** An unexpected red under Obvious Implementation: when the cause is one plain, small wrong detail, fix it in
  place once; that fix is the retry (KIND-03, GK-14). A second surprise red, or a cause that is not plain, undoes the
  change by hand and drops to Fake It. Oracle (TDD by Example Q2, 70): single in-place fixes appear when the cause is
  plain; a second failing confident fix is the signal to step down; the book is silent on counting, so "the in-place
  fix is the retry" is the requirement's rule, consistent with the book.

### Kinds and their recognition (KIND-02, success criteria 2 and 4)
- **D-03:** Layout: `plugins/tddux/skills/tddux-green/references/kinds.md` (an index: one row per kind with its
  recognition cue, its move name and its leaf link, no ranking, alphabetical) plus one flat leaf per kind,
  `references/kind-<slug>.md`. Step 4 opens kinds.md with the Read tool beside transformations.md and green-done.md;
  a leaf is opened only when a candidate is that kind. Flat files keep the checkers' scope globs and the hygiene floor
  arithmetic simple. -- **Reversibility:** costly -- moving leaves later renames every pin, link and scope floor.
- **D-04:** Each candidate in step 4 is classified as a TPP generalization (named from transformations.md) or as one
  kind (named from kinds.md), never both. A kind candidate is never ranked against another kind or given a TPP label;
  the deviation clause stays TPP-only (steps 6 and 7(b)). GK-5 (seam or collaborator) is not a kind: it stays the
  Phase 33 route. GK-2 (condition edit) is a kind whose leaf sends a closed design through the Phase 33 open check.
  GK-12 (no green to choose) writes no GREEN line: its leaf hands to tddux-red's PIN, which exists.
- **D-05:** Leaf shape, the same headings in each: when it applies (the cue), the move, the GREEN line's move name, how
  it differs from its nearest neighbour kind or transformation, and its sources in the form the citation and
  provenance checkers enforce (research reads them). Own words throughout (DST-04); functional names such as Fake It
  or Obvious Implementation are allowed.
- **D-06:** Move names in the GREEN line's `<move>` slot (green-done.md's "the same slot will hold a kind" sentence
  becomes the rule): `error path`, `condition edit`, `reuse`, `mechanism`, `data`, `whole first green`,
  `bounded loop`; two moves as `<move> + <move>` (each a transformation or kind name); a fix in place names the move it
  completes (the retry is not a new move); an outside ruling names the move taken and adds one sentence before the
  line naming the ruling it departed from and the pinned tests that outrank it; no green to choose has no GREEN line.
  No move name contains ` -> ` or ` -- `, so a kind can never read as a transformation. -- **Reversibility:** costly
  -- unreleased until tddux 0.2.0 ships, so a rename touches kinds.md, the leaves, their pins and the Phase 36
  graders, not a published contract (UNRESOLVED-1).

### The kinds the oracle answered (KIND-02, KIND-03)
- **D-07:** Two moves (GK-13): both edits in one green only under Obvious Implementation confidence, or when the
  edits are mechanical and the compiler or runner leads, one at a time with a run between; otherwise the test is
  handed back to tddux-red through the existing impasse route for a child test (same set-aside, same skip budget), no
  new hand-back. Oracle: TDD by Example Q1 (80; Child Test, Ch.13), Beck blog Q1 (70).
- **D-08:** Whole first green (GK-9), narrowed by the oracle (TDD by Example Q3, 85: the book fakes at the outer edge
  or shrinks the first test, and allows a big first step only when you have built the thing before). The leaf tries
  Fake It first; the whole slice is the move only when no fake passes the first test of a new unit and tddux-red
  says no smaller first test exists; then it is exempt from the impasse hand-back (KIND-03) and its GREEN line names
  `whole first green`. (UNRESOLVED-2)
- **D-09:** KIND-03 in the loop table: the planner adds an edge or guard only where the whole-first-green exemption or
  the fix-in-place retry changes a route (a whole first green skips the impasse hand-back; the fix is inside green and
  adds no state); the table must stay GREEN with no cycle, and any new route gets a seeded-table test (Phase 33's
  pattern). The routing-gate floors do not move unless a new hand-back sentence appears, which D-07 avoids.

### Oracle review of each leaf (success criterion 2)
- **D-10:** The orchestrator runs `oracle-reviewer` on each leaf after the executor writes it (the executor cannot
  spawn agents), with the books that cover the kind: error path (clean-code, tdd-by-example), condition edit
  (99-bottles-2e-js), reuse (99-bottles-2e-js), whole first green and two moves and fix in place (tdd-by-example,
  beck-blog), outside ruling (tdd-by-example), no green to choose (tdd-by-example). Mechanism, data and bounded loop
  have no book coverage (SUMMARY research flag): their review checks that nothing contradicts tdd-by-example, and the
  leaf says in one line that it rests on field use, not a book. A leaf ships only after a pass verdict.

### Size and checks (success criterion 5)
- **D-11:** `tools/evals/check-skills.ts` gains a rule that fails any shipped SKILL.md of 500 lines or more, with a
  test at 499/500 (the workspace-layout pattern). The kinds stay in references; the strategy rule and the kinds
  pointer in SKILL.md stay short.
- **D-12:** New leaves join the hygiene, provenance and citation scopes; the scope floors rise by the new file count,
  never fall. Pins in loop-text.test.ts or shipped-contract.test.ts hold the strategy order, the classification rule
  (one kind or one transformation, never both), each move name in kinds.md, and the KIND-03 exemption sentences.

### Review and docs
- **D-13:** Every plan that touches SKILL.md or a reference gets the instruction review: the thermos-experimental pair,
  plugin-dev:skill-reviewer, and lars-review-agent-instructions on the files the plan touched (Lars, 2026-12-14). Its
  fix round runs before the next plan starts.
- **D-14:** README and CHANGELOG `[Unreleased]` name the strategy and the kinds in reader words, with no planning ids.

### After research (Claude's rulings on 34-RESEARCH.md's open questions, 2026-12-15)
- **D-15 (corrects D-01):** Fake It is allowed by green-done check 3 (No memorizing table), not check 4. The strategy
  rule opens step 3 as its first sentences; no new numbered step (renumbering breaks pins and green-done's step
  references). Any new "open references/kinds.md" sentence starts lowercase so `leaf-read-text.test.ts`'s regex still
  matches once.
- **D-16 (narrows D-08):** no new tddux-red hand-over phrase. The first test tddux-red hands over for a new unit counts
  as having no smaller first test, since tddux-red already picks the starter case first.
- **D-17 (refines D-02):** the in-place fix does not use up the existing next-candidate try. Fake It is that one try;
  a red after it stops as today.
- **D-18:** done check 4 gets one clause: the bound a bounded-loop green adds is not unasked behaviour even when no
  test runs into it.
- **D-19 (refines D-10):** the three no-book leaves (mechanism, data, bounded loop) are checked by the `oracle` agent
  with a non-contradiction question against tdd-by-example, not by `oracle-reviewer`. The book-backed leaves go
  through `oracle-reviewer` (one run per leaf and book) with content type "other" and per-axis anchors in a
  34-ORACLE-MODEL.md (the 08-ORACLE-MODEL.md precedent). If `oracle-reviewer` refuses a tddux-green path in the tracer,
  the leaf falls back to an `oracle` fidelity question; the agent file is not edited this milestone.
- **D-20:** the `<move> + <move>` form is the two-moves kind's alone; the existing rule (one change applying two
  transformations names the lower-priority one) stays for TPP. When a kind and a transformation both pass the red,
  the TPP generalization is preferred when the change makes the code handle more cases, else the kind (planner
  words it). Exception (Claude, 2026-12-15, after the planner flagged the conflict): when code that already owns
  the behaviour exists, calling it (the reuse kind) comes first, before any transformation. `shipped-contract.test.ts`'s Doing-section example rule stays; kind examples live in the leaves.
  The no-green-to-choose leaf keeps the existing stop, adding no green-to-red route.

- **D-05a (amends D-05, Claude, 2026-12-15):** a kind leaf carries no sources section: check-provenance and
  check-citations reject one (34-RESEARCH.md question 1), and the book credit stays in ATTRIBUTION.md.
- **D-21 (refines D-01 and D-04, Claude, 2026-12-15, from the 34-01 instruction review):** the strategy decides which
  candidates step 3 lists (under Obvious Implementation no hard-coded result); a candidate whose change matches a
  kinds row's cue is that kind even when the list names part of its change; reuse comes before any transformation
  or other kind; a kind skips steps 5 to 7. Detail: 34-01-INSTRUCTION-REVIEW.md, root causes A and B.

### UNRESOLVED for Lars's review gate (Claude's default applied)
- **UNRESOLVED-1:** the move names in D-06 are public vocabulary (decide-from-evidence: Lars's whatever the evidence).
  Default applied: the names above.
- **UNRESOLVED-2:** KIND-03 says a whole first green is exempt; the oracle (85) says the book does not endorse building
  a whole slice for a first test. Default applied: D-08's narrowing (Fake It first, whole slice only when no fake
  passes and no smaller first test exists).
  **Settled by the oracle, 2026-12-15 (D-22 below); no longer open.**

### D-22: whole first green, settled by the oracle (replaces D-08's narrowing and D-16)

The 34-03 fidelity review (tdd-by-example, revise, 78) and a direct `oracle` question (confidence 70-80, chapters on
first tests, test sizing, green moves and step size read in full) settle UNRESOLVED-2 in the book's terms, so the
answer is the decision, cited as the oracle's (AGENTS.md, "Consult the oracle"):
- A first green that writes a thin path through every layer is Obvious Implementation applied to a first test:
  allowed when you are sure of the code and can make it pass quickly. The earlier reading ("the book does not endorse
  a whole slice") was too strong; the condition is confidence plus a quick turnaround.
- When not sure, make the step smaller first: a trivial starter test or a child test (set the big test aside, pass a
  smaller one, bring the big one back), then the confidence moves (Obvious Implementation, Fake It, Triangulate) on
  that smaller test. Code that returns a fixed answer for the test's case counts as Fake It.
- "No constant can pass this test" is not a step-size criterion; drop it from the leaf's cue and move.
- A first test is shrunk only when it is too big to get green quickly, not merely because it could be smaller; the
  leaf drops the "no smaller first test exists" gate and the outside-loop sentence naming a smaller test.
- The impasse hand-back exemption (KIND-03) stays for a whole first green taken under that confidence.
Applied in the 34-03 fix round; the leaf then gets round 2 on tdd-by-example and its beck-blog run.

### Claude's Discretion
- Leaf wording, row order inside kinds.md beyond "alphabetical", slugs, and how the strategy rule is worded, within
  D-01 to D-08.
</decisions>

<canonical_refs>
## Canonical References

- `.planning/ROADMAP.md` Phase 34 -- goal, success criteria, research flag
- `.planning/REQUIREMENTS.md` KIND-01..03
- `.planning/research/SUMMARY.md` (Addendum, Expected Features, Research Flags) and `.planning/research/FEATURES.md`
  (GK-1..GK-17 table, anti-features)
- `.planning/research/ORACLE-tdd-by-example.md` -- ST-1 order; `.planning/research/ORACLE-green-kinds-34.md` -- this
  phase's consults
- `.planning/research/ORACLE-99-bottles.md`, `ORACLE-clean-code.md`, `ORACLE-talks.md`, `ORACLE-beck-blog.md` --
  per-kind evidence
- `plugins/tddux/skills/tddux-green/SKILL.md`, `references/transformations.md`; `plugins/tddux/references/green-done.md`
  (GREEN line form, the kind-slot sentence), `seam-order.md`
- `.planning/phases/33-preparatory-route/33-CONTEXT.md` -- the open check, skip budget, impasse route reused by D-07
- `.claude/skills/tddux-red-workspace/tools/loop-table/` -- the loop table (D-09)
- `tools/evals/check-skills.ts`, `tools/evals/loop-text.test.ts`, `tools/evals/shipped-contract.test.ts`,
  `.claude/skills/tddux-refactor-workspace/tools/check-hygiene.ts` -- checks and pins (D-11, D-12)
</canonical_refs>

<code_context>
## Existing Code Insights

- `tddux-green` SKILL.md is 287 lines; step 4 already opens transformations.md and green-done.md once per reply.
- green-done.md defines `GREEN: <move> -- <test name> passes; <n> tests green` and says the slot will hold a kind
  "once kinds are listed".
- The 500-line cap exists as workspace-layout tests for checker files, not for shipped SKILL.md files.
- hygiene scopeFloor is 202/199 after Phase 33; provenance and citations each count 198 files.
- Phase 33 added the seeded-table test pattern to check-loop-table.test.ts.
</code_context>

<specifics>
## Specific Ideas

- The eleven kinds: error paths (GK-1), condition edits (GK-2), reuse (GK-3), mechanism or timing (GK-6), data or
  config (GK-8), whole first green (GK-9), bounded I/O loop (GK-10), no green to choose -> PIN (GK-12), two moves
  (GK-13), fix one wrong detail in place (GK-14), outside ruling versus pinned tests (GK-16).
- The bounded loop leaf: a loop that waits on I/O or time gets its bound in the same green, because the unbounded
  version hangs the suite instead of failing a test.
</specifics>

<deferred>
## Deferred Ideas

- GK-11 tie-breaks and ST-4 Shameless Green judgment; GK-4 moving tested code; GK-15 over-generation; GK-7 change of
  representation; GK-17 port route (research: v0.1.x or later).
- Behavioural evals of strategy and kinds: Phase 36.
</deferred>

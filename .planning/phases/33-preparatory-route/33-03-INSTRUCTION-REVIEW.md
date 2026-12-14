---
plan: 33-03
range: 25da7f51..2b4aaed4 (lars-review-agent-instructions also covered 33-02's text: bc0a4447..2b4aaed4)
status: triaged
reviewers:
  - thermos-experimental:claude-thermo-nuclear-reviewer (opus, medium) -- 1 high, 2 medium, 6 low
  - thermos-experimental:claude-thermo-nuclear-code-quality-reviewer (opus, medium) -- 2 medium, 1 low-medium, 3 low
  - plugin-dev:skill-reviewer -- 6 major, 8 minor
  - lars-review-agent-instructions behavior-reviewer (opus, medium) -- 0 major, 5 minor
  - lars-review-agent-instructions writing-reviewer (opus, medium) -- 3 major, 8 minor
mechanical_checks: lint-frontmatter 0 errors 0 warnings (3 skills); claude plugin validate --strict passed
---

# 33-03 instruction review: triage

Rulings are Claude's, made under the AFK contract; none is Lars's. Lars, 2026-12-15: "Ensure that you also use
/lars-review-agent-instructions for skill review" (scope: "Only use /lars-review-agent-instructions to review files
touched by this milestone"). Sources: TR thermo, CQ code quality, SR skill reviewer, LB behavior, LW writing.

| Id | Finding (sources) | Ruling |
|----|-------------------|--------|
| G1 | tddux-refactor's "(in the preparatory entry only, a skipped test is not a failing one)" reads as: elsewhere a skipped test fails, which stops the ordinary refactor step after an impasse's simpler test and never restores the skipped test; also breaks a developer's own skips (TR 1 high, confirmed by reading; SR m7) | Fix: a test the runner reports as skipped is never a failing one, in any refactor step; the preparatory entry keeps a pointer only. Re-pin. |
| G2 | Spent-budget undo "your own edits of this cycle" does not cover a test written in an earlier cycle and brought back from a set-aside; literal reading re-adds the skip (TR 2, SR M5, LB F2, LW M2); the not-implemented stand-in is not mentioned (TR 5) | Fix: undo your own writing of this test and any expected values changed for it after an expectation hand-back, whichever cycle made them, leaving no skip on it; a stand-in you created stays. |
| G3 | The stop after a pass right after a preparation says "the test is red again" before the run decides (TR 3, SR m6, LB F4, LW m5) | Fix: report what the run shows; when it still passes, say so (the undo may be incomplete or the pass did not come from the preparation). |
| G4 | Done check 5 failing on an edit a preparation would make: the not-open paragraph routes it to a preparation, but step 8, the stop list and green-done.md state the stop with no exception (LB F3, LW M1) | Fix: step 8 and the stop list name the exception; green-done.md check 5 says tddux-green's not-open route takes that case. |
| G5 | The preparatory entry skips steps 2-3 but not step 5's loop audit, which converts loops: extra tidying the spec forbids (SR M4, LW M3) | Fix: the entry also skips step 5's loop audit; the audit waits for the refactor step after the test's GREEN line. |
| G6 | Loop text says "after its REFACTOR line, write the next test" (tddux-red) and "before going back to tddux-red for the next test" (tddux-refactor), against the set-aside return (SR M2, M3, LW m2) | Fix: both name the exception in a short clause pointing at the set-aside section. |
| G7 | On the spent-budget path a stop leaves the removed test unreported ("the skip still in place" when there is no skip) (TR 4, SR M6) | Fix: the stop sentences in tddux-refactor's entry and tddux-red's closing list also name a test taken out to write again. |
| G8 | Stop list points to the set-aside paragraph for what to name, which names nothing for the compaction stop; "instead of acting" hides the undo before the stop (SR m2, LB F5, LW m3) | Fix: the compaction stop names the edits not reversed, the test and any skip or removed test; the pointer says "what to undo and what to name". |
| G9 | After `REFACTOR: none` (step 4 declined) tddux-red still hands the test over as "already prepared once" (TR 6, SR m6) | Fix: a `none` line stops at once, naming the declined preparation and the test. |
| G10 | The set-aside rules are one 34-line paragraph pointed to by an informal name; tests find it by blank lines (CQ 1, SR M1, m1, LW m8) | Fix: a `### Setting a test aside` heading with short labelled parts (impasse; preparation; tests handed over together; the skip budget; preparation with the budget spent; undoing by hand); pointers in tddux-red and tddux-refactor name the heading; tests locate the section by heading. |
| G11 | Bringing back a group does not say run order, line order or a pass in the group (SR m8) | Fix: one sentence. |
| G12 | An impasse hand-back for a test whose budget is spent but was not said (SR m3) | Fix: hand it over again saying the skip budget is spent. |
| G13 | The preparation hand-over says "for the test set aside", wrong on the spent path; "the green bar that leaves" (SR m4, m5) | Fix: "or for a test you will write again"; reword. |
| G14 | The preparation route loads tddux-refactor without the loop's "(unless it is already loaded in this reply)" (TR 7) | Fix: add it. |
| G15 | Seam levels: level 2 needs a preparation when the code under test does not yet receive the dependency through the injection point (TR 8); "a level that needs no production change" catches level 1, and the stop list words it differently (LW m6); seam-order.md "a preparation may add it" is ambiguous (LW m7) | Fix: level 1 means no seam is needed; the test-side stop names levels 4, 5, 7 and level 2 when the code already receives the dependency; one wording in paragraph and stop list; "a level the codebase already uses elsewhere". |
| G16 | tddux-red's unchanged seam stop now reads as covering the preparation route (LW m4) | Fix: "when a seam is needed before the red test can be written". |
| G17 | The 7(b) conditions are written out three times (CQ 3, LW m1) | Fix: tddux-green's GREEN-line paragraph refers to step 7(b); green-done.md keeps its copy (read on its own) under the existing drift test. |
| G18 | Pins: duplicates (loop-text :279 inside :301; the impasse sentences pinned three times; the informal-name pin); the shared hand-back phrases are guarded per file, not by one cross-skill test (CQ 2, CQ 4) | Fix: drop the duplicates, re-pin by heading, and fold "already prepared once" and "already hit an impasse once" into the cross-skill phrase test with "the skip budget is spent". |
| G19 | README's skip-budget sentence reads as if tddux-green sets the test aside; unwrapped long lines (CQ 5, CQ 6) | Fix: name tddux-red; reflow. Also say in the README that the never-undo-through-git rule is an instruction, not an enforced guard (see LB F1 below). |

## Not fixed here

- LB F1 (security, minor): "Never undo through git" is prose only, and two multi-file hand-undo paths are new. The
  proposed PreToolUse hook would add a component to a skill-only plugin, against the project's stated stack; for
  Lars's milestone review (the README note in G19 is the interim step).
- TR 9 / LB / LW notes that the tests pin wording, not behaviour: apply evals for (a) impasse then the simpler test's
  refactor step with the hard test skipped (catches G1), (b) a pass right after a preparation, (c) a preparation with
  the budget spent -- owed to Phase 36's eval work, with 33-02's seam-needed cases.
- CQ 3 of 33-02 (the gate's floor counts sentences): not repeated in this range; still for the milestone review.

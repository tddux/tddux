---
plan: 33-03
range: 25da7f51..2b4aaed4 (lars-review-agent-instructions also covered 33-02's text: bc0a4447..2b4aaed4)
status: fixed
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

## Fix round result

Commits: 0667259a (G1), c88ed4cd (G10), 0bfab308 (G2-G9, G11-G18), 9bb99860 (G19). Cycles in 33-03-CYCLE-LOG.md,
"Fix round". Line numbers are at 9bb99860. R = plugins/tddux/skills/tddux-red/SKILL.md, F = tddux-refactor's
SKILL.md, G = tddux-green's SKILL.md, all under plugins/tddux/skills.

| Id | What changed | Commit |
|----|--------------|--------|
| G1 | F:103-105: the stop list's "(a test the runner reports as skipped is not a failing one)" holds in every refactor step; F:85-86: the entry keeps the pointer "A test set aside stays skipped through the preparation, as the stop list below allows". CHANGELOG.md:66, README.md:214-215 | 0667259a, 9bb99860 |
| G2 | R:209-212: undo by hand your own writing of this test and any expected values changed for it after an expectation hand-back, whichever cycle made them, leaving no skip on it; a not-implemented stand-in you created stays | 0bfab308 |
| G3 | R:187-191: the stop names the refactoring, the test, what that run shows and any skip still in place: red again (behavior changed or the test checks structure), still passing (the undo may be incomplete or the pass did not come from the preparation) | 0bfab308 |
| G4 | G:262-264 (step 8): check 5 failing on an edit a preparation would make takes the not-open route; G:126 (stop list): "other than check 5 on an edit a preparation would make"; green-done.md:53-54: check 5 says tddux-green's not-open route takes that case after the undo | 0bfab308 |
| G5 | F:82-84: the entry skips step 5's loop audit as well as the smell scan; the audit waits for the refactor step after the test's GREEN line. CHANGELOG.md:38 | 0bfab308, 9bb99860 |
| G6 | R:129-130: "write the next test, unless a test set aside comes back first"; F:147-148: "for the next test (or for a test it set aside, which comes back first)" | 0bfab308 |
| G7 | R:147-148: the loop's stop sentence names "any skip the loop added that is still in place or test it took out to write again"; F:90-91: the entry's stop names "the skip still in place or the test taken out to write again" | 0bfab308 |
| G8 | R:95-97: the stop list adds the declined preparation and points to "Setting a test aside" for "what to undo and what to name"; R:218-220: the compaction stop names the edits not reversed, the test, and any skip in place or test taken out | 0bfab308 |
| G9 | R:183-184: "A `REFACTOR: none` line declines the preparation: stop at once, naming the declined preparation and the test"; R:213-214: on the spent path "(a `none` line stops as above)"; R:96 stop list | 0bfab308 |
| G10 | R:166-220: `### Setting a test aside` with labelled parts Impasse (170), Preparation (178), Tests handed over together (194), The skip budget (201), Preparation with the budget spent (209), Undoing by hand (217); pointers R:96-97, R:129-130, R:135-136 and F:92 name the heading; loop-text.test.ts finds the section by heading | c88ed4cd |
| G11 | R:196-199: a group comes back test by test, the new test first and then the others in hand-over order, lines in that order; the still-failing tests go to tddux-green together; a pass after an impasse gets its PIN line, after a preparation it stops the loop | 0bfab308 |
| G12 | R:206-207: an impasse hand-back for a test with its skip budget spent sets nothing aside and hands the test over again saying the skip budget is spent | 0bfab308 |
| G13 | R:182-183: "for the test set aside, or for a test you will write again"; R:213: "on the green bar the undo leaves" | 0bfab308 |
| G14 | R:180-181: "(unless it is already loaded in this reply)" on the preparation route's Skill load | 0bfab308 |
| G15 | seam-order.md:9-14: a level the codebase already uses elsewhere counts as supported; levels 3 and 6, and level 2 when the code does not yet receive the dependency through the injection point, take a preparation; level 1 needs no seam; levels 4, 5, 7 and level 2 when the code already receives it change only the test. G:93-96: "Level 1 means no seam is needed" and "a level that changes only the test (4, 5 or 7, or 2 when the code already receives the dependency)", matching the stop list's "seam level that changes only the test" (G:124-125) | 0bfab308 |
| G16 | R:93: "when a seam is needed before the red test can be written" | 0bfab308 |
| G17 | G:137: the GREEN-line paragraph says "step 7(b) takes it" and leaves the conditions to 7(b); green-done.md keeps its copy under the cross-skill phrase test; `takesIt` now expects `[0, 0, 1, 0]` | 0bfab308 |
| G18 | loop-text.test.ts: duplicates dropped (the two impasse expectation rows, the informal-name row, the two blank-line paragraph tests merged into one heading test); pins by heading; "already prepared once" and "already hit an impasse once" folded into the cross-skill phrase test with "the skip budget is spent" (tddux-green's own "already prepared once" row dropped) | c88ed4cd, 0bfab308 |
| G19 | README.md:100-107: names `tddux-red` as the step that sets the test aside, reflowed to the README's width, and says undoing by hand, never through git, is an instruction the skills follow, not a guard the plugin enforces | 9bb99860 |

Counts: routing gate 229 rows, 0 FAIL, output byte-identical before and after; evasions 57 CAUGHT, 0 OPEN, 11
CEILING, 0 unexplained, byte-identical; loop table 81 states GREEN; check-skills, check-provenance (198),
check-citations (198), hygiene (202 / 199) and lint-frontmatter (0 errors, 0 warnings) byte-identical; loop-text
119 -> 140 tests, shipped-contract 61 -> 62, leaf-read-text 27, identity 54, handoffs 25, context-edits 10, each
`# fail 0`; tsc on tools/evals exit 0; lines tddux-red 360 -> 383, tddux-refactor 340 -> 341, tddux-green 285 -> 287.

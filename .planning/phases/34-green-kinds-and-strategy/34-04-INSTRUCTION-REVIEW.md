---
status: fixed
plan: 34-04
scope: 69851bed..032c037f (merge of 34-04), excluding .planning/**
---

# 34-04 instruction and code review

2026-12-15. Five reviewers, opus at medium effort, two at a time: lars-agent-instructions behavior-reviewer (3 major,
3 minor) and writing-reviewer (2 major, 3 minor); thermos-experimental claude-thermo-nuclear-reviewer (1 high, 3 low)
and claude-thermo-nuclear-code-quality-reviewer (3 medium, 4 low); plugin-dev:skill-reviewer (3 major, 4 minor).
The oracle non-contradiction rows for the three new leaves are in 34-ORACLE-REVIEW.md. Claude checked each finding
against tddux-green SKILL.md, green-done.md checks 4 and 5, seam-order.md and the named code before ruling.

Already fixed by Claude: H1, the thermos deep reviewer's high finding (mutation row i's `seen` list lacked
tools/evals/green-kinds.ts, so mutation-rows.test.ts failed: "row i: seen lacks green-kinds.ts"); 18c66c28, test
red then green (pass 24 fail 1, then pass 25 fail 0).

All rulings below are Claude's (2026-12-15). Every finding is marked Fix unless it says otherwise.

## Shipped text

| Id | Sources | Finding | Ruling and edit |
| --- | --- | --- | --- |
| K1 | behavior F1 (security), writing W1 | kind-data.md: "let each run's failure output name the next edit" is an edit loop outside the undo paragraph, steered by run output, which can carry text from data files others wrote. | Fix. Replace with: edit the data to the value the request gives, in the data file the test reads, and change no logic; a run that stays red follows the undo paragraph of "Doing the step" as any change does; the failure output only shows which entry differs, and the request, never the output, gives the value. Pin the new rule; leafAbsent the old clause. |
| K2 | writing W2; oracle (data row) | "the spec gives the value in full" reads as the failing test, which SKILL.md calls the specification, so a Fake It constant could be named `data`; and the spec value that also appears in the test looks like duplication to refactor away. | Fix. Use "the request, or a document it names, gives the value in full" in the kinds.md cue and the leaf's Recognize by line (they must stay equal) and "the request" elsewhere in kind-data.md. Add one sentence: the value appearing in both the data and the test's expected value is intended, since the request owns it, and the refactor step does not remove it. Replace the pin on "the spec gives the value in full". |
| K3 | behavior F3, writing W3 | SKILL.md step 4's tie rule between a passing transformation and a passing kind covers only condition edit and error path; it picks against the data leaf's own example and says nothing for mechanism, bounded loop, or two kinds. | Fix in SKILL.md step 4, after "raises the error the test expects": a data, mechanism or bounded-loop candidate whose leaf confirms the match is taken over a transformation that passes, since its leaf names the form the test asks for; between two kinds, the one whose leaf's Nearest neighbor does not send the case to the other. Keep SKILL.md's line count within its existing guard. |
| K4 | behavior F2 and F6, skill-reviewer major 3 | The Mechanism cue ("an order of calls", "a timing") takes ordinary `statement -> statements` interaction greens and waiting loops; a green that only calls a platform API can be classified as `reuse` (reuse comes first) and defeats the kind. | Fix. Mechanism cue (kinds.md and the leaf's Recognize by line, equal): the new test pins a timing, a scheduler, a thread or a platform hook the code does not use yet; a call added in order among existing calls is a transformation, and a loop that waits is a bounded loop. Nearest neighbor in kind-mechanism.md: an added call is `statement -> statements`; a waiting loop is a bounded loop; calling the platform API the test observes is this kind, not reuse, since the test pins the mechanism, not a result the API computes. Mirror the reuse line in kind-reuse.md's Nearest neighbor. Bounded loop's Nearest neighbor: a test that expects the error the loop raises at its bound is still this kind; a single call that fails is an error path. |
| K5 | behavior F4 (confirmed against green-done.md check 5: a new parameter or collaborator is structure-only only when "the new test does not itself call or pass" it), skill-reviewer major 1 | kind-mechanism.md calls the code not open for any parameter or collaborator the code does not take yet, contradicting check 5 for one the test passes; kind-bounded-loop.md says nothing about an injected clock, delay or scheduler. | Fix. In both leaves: a clock, delay, scheduler or hook the new test passes or calls is part of this move; one the code needs but the test does not pass or call is a preparation, and the not-open paragraph of "Doing the step" applies. The writing reviewer's drop of this finding is overruled by check 5's wording. |
| K6 | writing W5, behavior F4 (part) | "step 4's open check" is not a name SKILL.md uses (kind-condition-edit.md and kind-mechanism.md cite it). | Fix by naming it once in SKILL.md step 4: "(the open check)" after "the code is not open to the change". Leaf pins stay. |
| K7 | oracle (bounded-loop row), behavior F5 | The leaf adds the bound and its at-bound outcome though no test reaches that outcome; green-done.md check 4 exempts only the bound. | Fix. green-done.md check 4: the exemption covers the bound and the outcome the code takes when the bound is reached. kind-bounded-loop.md: that outcome stays untested until a test of its own; name that test in a sentence before the GREEN line, so tddux-red can put it on the test list. |
| K8 | skill-reviewer major 2 | kind-data.md does not say what happens when the code does not read the data source yet ("change no logic" then cannot pass). | Fix. One sentence: when the code does not read that source yet, data alone cannot pass; the read is a move of its own, so the data edit and the read make a two-moves green, or the not-open paragraph applies when the read needs a new collaborator the test does not pass. |
| K9 | writing W4 | "try the simpler one first" has no test, and "otherwise take the other" skips the undo paragraph. | Fix. Try first the mechanism that needs fewer new calls; when it leaves a test red, the undo paragraph of "Doing the step" takes the other as its next candidate. |
| K10 | skill-reviewer minor 1 | The field-use line ("This kind rests on field use ...") gives Claude nothing to act on. | No change: 34-04-PLAN.md requires it (D-19 route for kinds no book defines), and a pin holds it. |
| K11 | skill-reviewer minor 2 | Only the Bounded loop cue carries an exclusion. | Superseded by K4, which gives the Mechanism cue its exclusions too; no separate change. |
| K12 | skill-reviewer minor 3 | SKILL.md's list of change kinds duplicates kinds.md. | No change: green-kinds.test.ts pins the list against kinds.md, so the two cannot drift. |
| K13 | skill-reviewer minor 4 | SKILL.md:260 is about 140 characters wide in a 110-column paragraph. | Fix: reflow the paragraph. |
| K14 | thermos deep low 4, quality low 4 | README says the index lists "eleven such kinds" of green with no transformation, though four rows are situations; the count is unguarded. | Fix: "seven change kinds and four situations", and drop or pin the count against kindRows(). |

## Test code

| Id | Sources | Finding | Ruling and edit |
| --- | --- | --- | --- |
| C1 | quality Q1, Q7 | D5 half done: loop-text.test.ts and leaf-read-text.test.ts still cut "## Decision procedure" with split/find `?? ''` and fold inline; two step cutters; check-skills.ts keeps its own section functions (null instead of throw). An empty-string fallback lets an absence pin pass on nothing. | Fix. Add `steps(text)` (a step-number map, built once) to tools/evals/shipped-text.ts and use it in stepReferenceProblems, loop-text and leaf-read-text; use `fold` and `section` everywhere; give check-skills one `findSection` (returns undefined) in shipped-text with `section` as its throwing wrapper. Behaviour of every test unchanged; the full checks of each touched file pass. |
| C2 | quality Q2 | loop-text.test.ts:143 comment names shipped-contract.test.ts; the pin is in green-kinds.test.ts. | Fix the file name. |
| C3 | quality Q3 | green-kinds.ts roots on evalRepo(process.env); shipped-text.ts skillText roots on import.meta.url; one test mixes them. | Fix: one root, built in shipped-text from evalRepo(process.env); green-kinds builds its paths from it. |
| C4 | quality Q5 | transformationNames() reads transformations.md but lives in green-kinds.ts. | Fix: move it to shipped-text.ts. |
| C5 | quality Q6, thermos deep low 3 | `scopeFloor` is now asserted equal, so the name says floor and the test says exact; check-hygiene.ts:80-81 comment is stale for the test; untracked Markdown turns the test red locally. | Fix: rename to `scopeCounts`, keep the exact pin (D-12), and correct the comment to say the CLI checks a minimum while the test pins the exact count. |
| C6 | thermos deep low 2 | stepReferenceProblems accepts a step part such as "(b)" anywhere in the step's text; "steps 5 to 7" checks only 5 and 7; a list checks only its first number. | Fix: check every step in a range and list; accept a part only as a sub-step marker (for example "(b)" followed by a space at a clause start), with a seeded wrong part that fails first. |

## Results

2026-12-15, the fix round. Each pin or rule test failed before its change and passed after it; the red and green runs
are in 34-04-CYCLE-LOG.md under "Fix round".

- K1: fixed in 351acdf5. The data move edits the data file the test reads to the value the request gives, and a red run follows the undo paragraph; the old clause is pinned absent.
- K2: fixed in 351acdf5. The kinds.md cue and the Recognize by line say "the request, or a document it names, gives the value in full", the rest of the leaf says "the request", and the leaf states that a value in both the data and the test is intended; the old pin was replaced.
- K3: fixed in 0173676b. Step 4 takes a data, mechanism or bounded-loop candidate whose leaf confirms the match over a passing transformation, and between two kinds the one whose Nearest neighbor does not send the case to the other (SKILL.md 335 lines, guard 500).
- K4: fixed in 5bc6477b. New Mechanism cue (kinds.md and leaf equal), the mechanism and bounded-loop Nearest neighbor additions, and the mirrored reuse line; the leaf's "one call comes before another" was dropped from When it applies so it does not contradict the cue.
- K5: fixed in 5bc6477b. Both leaves say a clock, delay, scheduler or hook the test passes or calls is part of the move, and one it does not is a preparation; the mechanism leaf keeps its pinned open-check sentence.
- K6: fixed in 0173676b. Step 4 names "(the open check)"; the leaf pins stay.
- K7: fixed in 0b23e4f3. green-done.md check 4 exempts the outcome at the bound too; the bounded-loop leaf names that outcome's test in a sentence before the GREEN line.
- K8: fixed in 351acdf5. One paragraph: a source the code does not read yet makes a two-moves green, or the not-open paragraph applies.
- K9: fixed in 5bc6477b. The mechanism with fewer new calls goes first, and the undo paragraph takes the other.
- K10: no change, as ruled.
- K11: superseded by K4, as ruled.
- K12: no change, as ruled.
- K13: fixed in 0173676b. Step 4 reflowed; no line of it is wider than 110 columns. No pin added.
- K14: fixed in ec6ccac8. README says "seven change kinds and four situations", and a green-kinds test pins both counts against kindRows().
- C1: fixed in 5453b6a0. shipped-text.ts has `findSection`, `section` as its throwing wrapper, and `steps`; loop-text, leaf-read-text and stepReferenceProblems use `steps` and `fold`, and check-skills reads its sections through `findSection`. One edge changed: a section that ends the text no longer keeps a trailing empty line in check-skills; no test or shipped file has one.
- C2: fixed in 5453b6a0. The comment names green-kinds.test.ts.
- C3: fixed in 5453b6a0. shipped-text exports `repoRoot` from `evalRepo(process.env)`; `skillText` and green-kinds' paths build from it.
- C4: fixed in 5453b6a0. `transformationNames` lives in shipped-text.ts.
- C5: fixed in 809981b7. Renamed `scopeCounts`, exact pin kept, and the comment says the CLI checks a minimum while the test pins the exact count.
- C6: fixed in 30ceac35. Every step of a range and a list is checked, and a part counts only as a sub-step marker at a clause start; the seeded mid-clause "(b)" failed first.

## Round 2: the fix diff (9cce488c..2cff831f)

2026-12-15. lars-agent-instructions behavior-reviewer (opus, medium): 1 major, 3 minor. Claude checked each against
SKILL.md step 4, green-done.md checks 4 and 5 and seam-order.md; all held. Claude fixed them directly, test-first
(cycle log "Round 2"): red run green-kinds pass 114 fail 5, loop-text pass 172 fail 1; green run 119/0 and 173/0.

| Id | Rating | Finding | Claude's ruling (2026-12-15) and result |
| --- | --- | --- | --- |
| R2-1 | major | K5 as worded ("one the code needs but the test does not pass or call is a preparation") made every direct platform clock, timer or hook a preparation, so the mechanism kind almost never applied and a time-bounded loop always went not-open; check 5 covers only a new parameter, injection point, collaborator or seam. Claude's K5 wording was wrong. | Fixed in kind-mechanism.md and kind-bounded-loop.md: a platform clock, timer, scheduler or hook the code calls directly is part of the move; one passed in or injected as a collaborator that the new test does not pass is a preparation. |
| R2-2 | minor | Step 4 did not say the data/mechanism/bounded-loop rule overrides the class-of-input tie rule before it. | Fixed: "That rule does not apply to a data, mechanism or bounded-loop candidate whose leaf confirms the match: it is taken over a transformation that passes ...". |
| R2-3 | minor | The between-two-kinds rule had no answer when neither leaf's Nearest neighbor names the other (data against condition edit, reuse or error path). | Fixed: "when neither sends it to the other, or both do, stop, naming both kinds". |
| R2-4 | minor | Check 4 exempted the at-bound outcome even when its test was never named. | Fixed: the exemption holds when the step names, in a sentence before the GREEN line, the test that reaches the bound. |

## Round 2, writing lens (9cce488c..34f96186)

2026-12-15. lars-agent-instructions writing-reviewer (opus, medium): 1 major, 5 minor. All held against the text;
Claude fixed them directly, test-first (cycle log "Round 2, writing"): red green-kinds 115/5, loop-text 173/1; green
120/0 and 174/0.

| Id | Rating | Finding | Claude's ruling (2026-12-15) and result |
| --- | --- | --- | --- |
| W2-1 | major | An added call to the platform API the test pins matched both "an added call is `statement -> statements`" and "calling the observed platform API is this kind". | Fixed in the cue (kinds.md and the leaf, equal): "a transformation unless it calls the timing, scheduler or hook the test pins"; Nearest neighbor: "`statement -> statements` unless it calls the platform API the test observes, which is this kind". |
| W2-2 | minor | Check 4's sentence chained two "when" clauses, put the reason on the wrong clause, and "the test that reaches the bound" read as an existing test. | Fixed: two sentences; the outcome's test is "the test still to be written that will reach the bound". |
| W2-3 | minor | The data cue accepts a document the request names; the leaf's When it applies did not. | Fixed: "the request, or a document it names, gives the value in full" in the leaf too. |
| W2-4 | minor | The mechanism leaf stated not-open outright for an injected clock, though step 4 ranks another candidate when one is left. | Fixed in both leaves: "is a preparation, which done check 5 drops; step 4's open check then decides whether the not-open paragraph of "Doing the step" applies". |
| W2-5 | minor | Step 4's new two-kinds stop was missing from the stop list. | Fixed: added to SKILL.md's stop list. |
| W2-6 | minor | The injected-collaborator rule is worded three ways in three leaves. | Partly fixed by W2-4 (mechanism and bounded loop now share one pointer); kind-data.md's clause names its own case (a read needing a new collaborator) and stays. |

## Round 3: the two-moves oracle fix (f7fabe3a..fac337df)

2026-12-15. Verifier gap 2's oracle re-runs revised kind-two-moves.md (b65a0a1b, fac337df; 34-ORACLE-REVIEW.md).
lars-agent-instructions behavior-reviewer (0 major, 4 minor) and writing-reviewer (2 major, 4 minor), opus, medium.
Claude checked each against the leaf, kinds.md and green-done.md; all held. Merged where both raised the same point.
Fixed test-first: red green-kinds 120/7, loop-text 173/1; green 127/0 and 174/0.

| Id | Rating | Finding | Claude's ruling (2026-12-15) and result |
| --- | --- | --- | --- |
| R3-1 (B-F2, W-M1) | major | The GREEN line form named exactly two moves while the kind now allows any number of edits. | Fixed: green-done.md and the leaf name every move once, in the order made, `<move> + <move>` extended the same way (one written ` + ` kept, per loop-text's count pin). |
| R3-2 (W-M2) | major | A compiler-led edit's compile error reddens earlier tests in the same file, which "a run that turns an earlier test red undoes every edit" would undo at once. | Fixed: undo when a run fails an earlier test for any reason other than the compile error that names the next edit. |
| R3-3 (B-F1) | minor | Edits already made stayed in place when the test turned out too big partway through. | Fixed: undo them as the undo paragraph says before the hand-back or the stop. |
| R3-4 (B-F3, W-m4) | minor | "long enough to lose the rhythm" gave no observable signal. | Fixed: "that is, the known edits are not all quick to type and no run between them names the next one". |
| R3-5 (B-F4) | minor | The cue named only the unknown-edit half of the too-big rule. | Fixed in the leaf and kinds.md: "or known edits too slow to keep the rhythm". |
| R3-6 (W-m1) | minor | The too-big conditions were listed twice, differently. | Fixed: When it applies points to The move. |
| R3-7 (W-m2) | minor | "once each is known" read two ways beside "make none". | Fixed: "when every edit is known, make them one at a time". |
| R3-8 (W-m3) | minor | When it applies still said "two separate edits". | Fixed: "two or more". |

## Round 4: the round-3 fix (a80c4685)

2026-12-15, after the verifier's advisory that a80c4685 had no review of its own. lars-agent-instructions
behavior-reviewer (opus, medium): 0 major, 2 minor; both held. Fixed test-first: red green-kinds 126/2, loop-text
173/1; green 128/0 and 174/0 (one rewording on the way: "the next paragraph" read to the step-reference checker as a
"Doing the step" pointer, so the leaf says "the paragraph below").

| Id | Rating | Finding | Claude's ruling (2026-12-15) and result |
| --- | --- | --- | --- |
| R4-1 | minor | A non-compile failure of an earlier test between edits matched both the undo-and-retry route and the too-big route. | Fixed: "Before the last edit, such a run has also stopped naming the next edit, so the test is too big, as the paragraph below says." |
| R4-2 | minor | "every move once" was ambiguous when two edits make the same move. | Fixed in the leaf and green-done.md: the move of each edit, in the order made, so a move two edits share is named for each. |

These edits are routing and GREEN-line format (the leaf's GREEN line section is outside the oracle's scope); no
oracle re-run.

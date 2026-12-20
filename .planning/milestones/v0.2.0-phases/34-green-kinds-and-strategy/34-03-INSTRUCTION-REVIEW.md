---
plan: 34-03
status: fixed
reviewed_range: d9d194e3..f3a04b71
reviewers: thermos-experimental claude-thermo-nuclear-reviewer (deep), claude-thermo-nuclear-code-quality-reviewer (quality), plugin-dev:skill-reviewer (skill), lars-review-agent-instructions behavior lens (behavior) and writing lens (writing); oracle-reviewer rounds in 34-ORACLE-REVIEW.md (oracle)
mechanical: frontmatter unchanged since 34-01 (lint-frontmatter 0/0, plugin validate --strict passed); tests 244/244 (deep reviewer's run)
---

# 34-03 instruction review and triage

Triage by Claude, 2026-12-15. Findings that share a root cause are merged; the source column names every reviewer
that raised it. "Fix" findings go to one fix round (`.planning/briefs/fix-round.md`) together with D-22 and the oracle
directives; each changed sentence keeps or replaces its pin, and every replaced pin fails on the old text first.
Wording below is the intent; the fixer may reword for flow but keeps each named property.

## Root cause S: situations treated as candidate changes

| Id | Source | Finding | Decision |
| --- | --- | --- | --- |
| S1 | writing F1, behavior F3, skill Ma1, deep M3 | Four rows are situations, not candidate changes: fix in place (after a red run), no green to choose (before any change), outside ruling (an instruction), two moves (wraps two moves). Step 4's "a cue match makes a kind, skip steps 5 to 7, never both" and the scope lines (kinds.md:3, SKILL.md:172-173) are false for them; outside ruling sends the step back into the procedure step 4 skipped. | Fix |
| S2 | behavior F2, skill Ma2, deep L2, writing F4, quality M1 | The places that actually meet fix in place (the undo paragraph, SKILL.md:72-76) and no green to choose (the stop list, SKILL.md:122-123) do not open the leaves; the rules are written twice and already differ (detail lists; "not plain" vs "investigate"; pin vs false green; the leaf drops "otherwise the next candidate in rank"). | Fix |
| S3 | oracle outside-ruling round 1 | The keep-the-suite-green rule is the plugin's own contract; frame the conflict for a person to settle, possibly as a new test. Leaf moves to the no-book route (D-19). | Fix |

Fix (S1-S3):
- kinds.md: one sentence after the scope line: Fix in place, No green to choose, Outside ruling and Two moves are
  situations, not candidate changes; each row's leaf says where the step meets it and which move the line names. The
  scope line covers both groups. Keep one table (the kinds contract parses it); the outside-ruling row's Move name
  reads "the move taken (not classified at step 4)" or equivalent, and the two inherited cells ("the move it
  completes", "the move taken") use one wording.
- SKILL.md step 4: the cue rule and "skip steps 5 to 7" apply to the change kinds (error path, condition edit,
  reuse, whole first green). One sentence: an outside ruling limits which candidates steps 3 to 7 list and rank (the
  change it asks for is left off when it would fail or weaken a passing test); it skips nothing; write the sentence
  its leaf gives before the GREEN line, and the deviation clause follows steps 6 and 7(b) as usual.
- Outside-ruling leaf: the sentence names the ruling and the tests it conflicts with, for a person to settle; the
  ruling may come back as a new test. Line 19's deviation clause rule matches step 6.
- Undo paragraph: keep the trigger (a change made under Obvious Implementation is red for one plain wrong detail)
  and point at references/kind-fix-in-place.md with the Read tool; the leaf owns the procedure. Leaf line 16: "take
  the next candidate step 3 names" (no partial restatement). One detail list, in the leaf.
- Stop list (SKILL.md:122-123): "a pin or a false green, which the tddux-red skill owns;
  references/kind-no-green-to-choose.md says what the stop sentence names" (open it with the Read tool).
- Pins move with the text: the SKILL.md fix-in-place pins (loop-text.test.ts:149-154) shrink to the pointer, and
  the rule's content pins go to the leaf's "The move".

## Root cause B: condition edit against a new branch

| Id | Source | Finding | Decision |
| --- | --- | --- | --- |
| B1 | deep M1, skill Ma3, behavior F1, writing F2 | The leaf sends a new branch beside existing ones to the not-open route; a new branch is a transformation (`unconditional -> if`, `case`) step 4 ranks, so the route cannot fire and the model hands back with no preparation to name. "Needs its own test" is wrong: the new test is that test. | Fix |
| B2 | oracle condition-edit round 1 | The move never offers generalizing; the leaf uses "open" for an in-place edit, which the book calls closed code; frame as judgment; a condition growing by one value per test signals generalizing. | Fix |
| B3 | skill Mi7, deep L3 | A widened guard that ends in the expected error matches both condition edit and error path. | Fix: error path wins. |
| B4 | skill Mi8, behavior F1 | Step 4's tie rule ("an input no earlier test covered now gets a computed result") almost always favours the transformation. | Fix |

Fix (B1-B4):
- Leaf: a new branch beside the existing ones is not this kind: step 4 classifies it as the transformation that
  names it. Only a restructure of the conditional, which check 5 drops as structure-only, goes to step 4's open
  check and the not-open paragraph. Nearest neighbor: a new branch is a transformation such as
  `unconditional -> if` or `case`.
- Leaf: when the new case is one more instance of a rule that is already clear, generalize instead of adding a
  clause: that is a transformation, not this kind. A condition that grows by one specific value per test is the
  sign. Frame edit, generalize or prepare as a judgment on clarity and the evidence for the rule. Do not call the
  in-place edit "open"; reword around "the condition accepts the new case".
- kinds.md (or the condition-edit Nearest neighbor): a condition whose branch ends in the error the test expects is
  error path, even when it widens an existing guard.
- Step 4 tie rule: take the transformation when the change makes the code compute a result for a kind of input it
  did not compute before; take the kind when it routes the new input to a result the code already computes, or
  raises the expected error.

## Root cause T: two moves

| Id | Source | Finding | Decision |
| --- | --- | --- | --- |
| T1 | deep M2, skill Ma4, behavior F4, writing F3 | The planned red after the first edit meets the undo paragraph's trigger; nothing says what an earlier test turning red between the edits does. | Fix |
| T2 | skill Ma5 | Nothing says when two edits count as one change. | Fix |
| T3 | oracle two-moves round 1 | The set-aside larger test comes back once the smaller passes; one-at-a-time with runs only when the compiler leads; surprise-red caveat points to step 3's retry (Claude's ruling); runner-led stepping dropped. | Fix |
| T4 | skill Mi9 | "step 7(a)'s hand-back" against step 4's skip. | Fix: say this situation uses the hand-back step 7(a) describes, as an impasse. |
| T5 | quality M5, writing F7 | green-done.md's two-moves bullet carries procedure and repeats the combined-change rule; ` + ` stated twice in green-done.md; loop-text.test.ts:300-311 repeats counts of :288-298. | Fix: the bullet holds the format only; one statement of ` + `; fold the new count into the existing test. |
| T6 | deep L6 | `pairFits` requires one kind and one transformation; green-done.md allows any two names. | Fix: accept any two known names. |

Fix: leaf adds "the red run after the first edit is expected and is not the undo paragraph's red; a run that turns
an earlier test red undoes both edits". Two edits are two moves when they are in different functions or modules and
neither passes alone; edits inside one function are one change and name one transformation. Plus T3-T6.

## Root cause W: whole first green

| Id | Source | Finding | Decision |
| --- | --- | --- | --- |
| W1 | D-22 (oracle), deep M4, skill (D-22 notes), behavior, writing | Cue and move keep "no hard-coded result passes", "no smaller first test exists", "Try Fake It first" and the outside-loop sentence. | Fix per D-22 (34-CONTEXT.md): a thin path through every layer is Obvious Implementation applied to a first test, when sure and quick; otherwise shrink the step first (a starter or child test), then the strategy moves; shrink a first test only when it is too big to get green quickly. Same in kinds.md:15 and D-16's leaf text. |
| W2 | skill Ma6 | Done check 5 rejects the new layer modules a slice creates, so the kind cannot complete. | Fix: green-done.md check 5, before "A collaborator or seam is never exempt": code a whole first green writes for the new unit, including a module per layer the test crosses, counts as code the kind writes itself when nothing is injected or passed in. Matching sentence in the leaf. |
| W3 | deep L1, quality M2, behavior (dropped as backstop), writing (dropped as intended) | Step 7's exemption repeats step 4 and the leaf. | Keep as a backstop (a slice misread as transformations reaches step 7), add D-22's condition ("taken under that confidence") and let the leaf own the consequence; step 7 keeps the exemption plus a pointer. Drop the pin on "with no hand-back and no deviation clause" or move it to the leaf. |
| W4 | deep L5 | Example "6 tests green" for the first test of a new unit. | Fix: "1 test green". |

## Fix in place and no green (oracle)

| Id | Source | Finding | Decision |
| --- | --- | --- | --- |
| F1 | oracle fix-in-place round 1 | Frequent surprise reds over recent changes call for a smaller step up front; feeling sure of the fix right after a miss is the warning sign; the one retry is a judgment. | Fix in the leaf. |
| F2 | oracle no-green round 1 | Find out why the test passes before labelling it: behaviour the code already has is a pin; only a test that does not express its intent gets sharpened. The ban on changing code to make the test fail covers lasting edits; a temporary defect to check the test can fail, then removed, is allowed (Claude's ruling). | Fix in the leaf and the stop-list pointer (S2). |

## Other fixes

| Id | Source | Finding | Decision |
| --- | --- | --- | --- |
| O1 | deep M5 (older text), N7 from 34-01 | Fibonacci `of(0)` under Obvious Implementation: a model reads "the code this one test needs" as the loop; check 4 drops it; no exit for an empty list. At `of(1)` Fake It lists no constant that passes both tests. | Fix: step 3 says "the code this one test's case needs, not the whole algorithm"; and when done checks 2 to 4 drop every listed candidate, list the next strategy's candidates (Fake It, then Triangulate) before any stop. |
| O2 | deep named item 2, N7 | The Fibonacci worked example's step 2 picks the split (#6) where `return n` (#4) ranks higher and its `return 1` branch fails check 4. | Fix: step 2 becomes `return n` (`constant -> scalar`); `of(2) === 1` drives `unconditional -> if` next; renumber the later steps. |
| O3 | deep L4 | The reuse cue catches any standard-library call (`s.toUpperCase()`). | Fix (Claude's ruling, 2026-12-15): a language operator is never reuse; a standard-library or dependency call counts as reuse only when it owns the whole behaviour the test asks for. |
| O4 | writing F5 | "Install nothing to reuse: 'Doing the step' forbids it" claims more than the target says. | Fix: "a new dependency changes the project beyond the green step, as 'Doing the step' says of installs". |
| O5 | skill Mi10 | SKILL.md:47 "(steps 2 to 7)" for the kind. | Fix: the kind is chosen at step 4. |
| O6 | skill Mi11 | The Fake It constant taken on the retry was never screened by step 4. | Fix: "Fake It's constant, named from the list as step 4 would name it". |

## Deferred to 34-04

| Id | Source | Finding | Reason |
| --- | --- | --- | --- |
| D1 | quality M3 | The Move name column is parsed three ways; an unknown cell is silently accepted. | 34-04 moves the kinds contract into its own module (N1): parse the cell once into a typed shape and throw on an unknown spelling there. |
| D2 | quality M4 | Four per-leaf content tests copy setup and pin labels. | Same move: one table of leaf pins through `leafText`, pins on rules not labels. The fix round adds no new per-leaf test of the old shape; it may edit the four in place. |
| D3 | quality L1 | Leaves cite "step 7(a)", "the undo paragraph" with nothing checking them. | Add the step-reference resolver test with the module move. |
| D4 | quality L2 | `scopeFloor` literal kept in two places. | 34-04 bumps it again; drop the `deepEqual` line then. |
| D5 | quality L3, L4 | `fold` defined twice; the kinds contract split across two files. | Shared functions go to tools/evals/shipped-text.ts in the module move; the boundary is set there. |

## Fix round result

Commits 0884734e (S), 3569d1f1 (B), 2ccd6080 (T), a9eabeb9 (W), 83380a8e (F), df786aa2 (O), 043a7976 (rewrap);
pins and reds in 34-03-CYCLE-LOG.md, "Fix round". New leaf pins sit in two tables (`leafRules`, `leafAbsent`), not in
new per-leaf tests (D2).

- S1: fixed; kinds.md names the four situations and their leaves say where the step meets them; step 4's cue rule and skip hold for the change kinds; the two inherited cells read "the move taken", outside ruling's with "(not classified at step 4)" (F1-F4, F8, F9).
- S2: fixed; the undo paragraph keeps the trigger and points at kind-fix-in-place.md, the stop list names a pin or a false green and points at kind-no-green-to-choose.md; the leaf holds the one detail list and says "take the next candidate step 3 names" (F5-F7, F10).
- S3: fixed; the outside-ruling leaf names the conflict for a person to settle, the ruling may come back as a new test, the clause follows steps 6 and 7(b), and the book claim is gone (F11).
- B1: fixed; a new branch is the transformation that names it; only a restructure, dropped by check 5, takes the open check (F13, F15, F16).
- B2: fixed; generalize when the case is one more instance of a clear rule, a condition growing one value per test is the sign, edit or generalize or prepare is a judgment, and "open" no longer names the in-place edit (F14, F16).
- B3: fixed in the condition-edit leaf's Nearest neighbor: a branch ending in the expected error is an error path (F15).
- B4: fixed; the tie rule weighs a result for a new class of input against routing to an existing result or the expected error (F12).
- T1: fixed; the red after the first edit is expected, and an earlier test turning red undoes both edits (F19).
- T2: fixed; two moves are edits in different functions or modules that do not pass alone; edits in one function are one change (F17).
- T3: fixed; one at a time only when the compiler leads, the set-aside test comes back, a surprise red takes step 3's retry, runner-led stepping dropped (F18, F20).
- T4: fixed; "takes the hand-back step 7(a) describes, as for an impasse" (F20).
- T5: fixed; the green-done.md bullet holds the form only, ` + ` is stated once, and the count test is folded into the combined-change test (F21).
- T6: fixed; `pairFits` accepts any two known names and still rejects an unknown one (F22).
- W1: fixed per D-22; cue and move recast as Obvious Implementation on a first test, the no-constant and smaller-first-test gates, Fake-It-first and D-16's sentence dropped, shrink a first test only when too big to green quickly (F24, F25).
- W2: fixed; done check 5 counts a module per layer as code the kind writes itself when nothing is injected, and the leaf says so in its own words (F26).
- W3: fixed; step 7 keeps the exemption under Obvious Implementation with a pointer to the leaf, which owns the no-hand-back, no-clause consequence; the SKILL.md pin moved to the leaf (F23).
- W4: fixed as "1 tests green", not "1 test green": the GREEN line form and the apply graders require `\d+ tests green` (F27).
- F1: fixed; the one retry is a judgment call, feeling sure right after a miss is a warning sign, repeated surprise reds call for smaller steps from the start (F28).
- F2: fixed; find out why the test passes, a pin versus a false green, a defect put in for a moment to see the test fail is allowed; the stop-list pointer is S2's (F29, F7).
- O1: fixed; Obvious Implementation covers "the code this one test's case needs, not the whole algorithm", and step 4 lists the next strategy's candidates when checks 2 to 4 drop every listed one (F30, F31).
- O2: fixed; the Fibonacci example's step 2 is `return n`, `of(2)` drives the split, later steps renumbered, and a test pins the list order (F36).
- O3: fixed; a language operator is never reuse, a library call only when it owns the whole behavior (F34).
- O4: fixed; "a new dependency changes the project beyond the green step, as "Doing the step" says of installs" (F35).
- O5: fixed; "(steps 2 to 7; a kind is chosen at step 4)" (F33).
- O6: fixed; "Fake It's constant, named from the list as step 4 would name it" (F32).

## Round 2: the oracle-fix diff (9be6c078..9184973b)

2026-12-15. The behavior and writing lenses (lars-agent-instructions, opus, medium) reviewed only the leaf edits made
after the oracle reviews (kind-condition-edit.md, kind-reuse.md, kind-two-moves.md). Behavior: 2 major, 2 minor;
writing: 2 major, 3 minor; five root causes after merging. kind-reuse.md had no finding from either lens. Claude
checked each against tddux-green SKILL.md steps 4 and 7 and tddux-red SKILL.md "Setting a test aside"; all held.

| Id | Lenses | Rating | Finding | Claude's ruling (2026-12-15) |
| --- | --- | --- | --- | --- |
| R2-1 | B1, M1 | major | Inside the loop with step 7(b)'s conditions met, a test needing three or more edits had no route (the stop named only "outside the loop"). | Fixed: no edit outside the loop or when step 7(b)'s conditions hold; stop naming the smaller test and why. |
| R2-2 | M2 | major | The Two moves cue said "two separate edits", so a three-edit test matched no row and never reached the too-big branch. | Fixed in kinds.md and the leaf's Recognize by line together: "two or more separate edits ...; three or more take the leaf's too-big branch". |
| R2-3 | B2, m1 | major | "Covers the failing part" and "back up and reorder" were written in tddux-green's leaf, which tddux-red never reads; tddux-red's Impasse route has neither. | Fixed in green's scope: the hand-back names the failing part, so tddux-red's simpler test covers it; reordering is named as a person's choice, not a loop route. Deferred: a back-up-and-reorder route in tddux-red's loop would change the loop contract (loop table, routing gate, red pins); price: a tddux-red edit, a loop-table state, pins. Owed to Lars as a candidate, not added. |
| R2-4 | B3 | minor | The separate-branch choice sent the branch "back to step 4", whose tie rule takes the kind again. | Fixed: the leaf takes the branch itself, names it by its transformation, and steps 5 to 7 apply to it. |
| R2-5 | B4, m3 | minor | "Or prepare the code first" sat in a judgment list though step 4 had already found the code open. | Fixed: dropped from the list; closed code never reaches this leaf (the not-open paragraph applies). |
| R2-6 | m2 | minor | The too-big branch was unlabelled where it starts and had two names. | Fixed: "Otherwise, and always for a test that needs three or more edits, the test is too big for one step"; "too big for one green" removed. |

Pins (test-first, 34-03-CYCLE-LOG.md "Round-2 instruction review"): 8 leafRules rows changed or added and 3
leafAbsent patterns; red run pass 132, fail 11; green run pass 143, fail 0. Verify: loop-text 171, leaf-read-text
29, check-skills 127, hygiene GREEN, RGR-ROUTING GREEN, LOOP-TABLE GREEN, provenance OK, tsc 0, ASCII clean.
Reviewer reports: Claude's scratchpad (34-03-oraclefix-behavior-review.md and the two agent replies).

---
plan: 34-01
status: fixed
reviewed_range: 048a3c7e..a2ead70e
reviewers: thermos-experimental claude-thermo-nuclear-reviewer (deep), claude-thermo-nuclear-code-quality-reviewer (quality), plugin-dev:skill-reviewer (skill), lars-review-agent-instructions behavior lens (behavior) and writing lens (writing)
mechanical: lint-frontmatter 0 errors 0 warnings; claude plugin validate --strict passed
---

# 34-01 instruction review and triage

Triage by Claude, 2026-12-15. Findings that share a root cause are merged; the source column names every reviewer
that raised it. "Fix" findings go to one fix round (`.planning/briefs/fix-round.md`); each changed sentence keeps or
replaces its pin, and every replaced pin fails on the old text first. Wording below is the intent; the fixer may
reword for flow but keeps each named property.

## Root cause A: what the strategy controls, and Fake It against Triangulate

| Id | Source | Finding | Decision |
| --- | --- | --- | --- |
| A1 | skill C1 | Obvious Implementation is scoped to "the code", so on Fibonacci `of(0)` a model writes the whole loop and done check 4 stops the step. | Fix |
| A2 | deep M1, skill M1, writing F2 | Step 3's strategy does not limit the candidates steps 4-5 rank; under Obvious Implementation a hard-coded `return 5` (`nil -> constant`) outranks `return a + b`. The sentence "ranks a candidate only when its change makes the code handle more cases" leaves a fake with no rule. | Fix |
| A3 | skill M2, deep L4, behavior F1, writing F1 | Fake It's condition in step 3 ("otherwise") swallows Triangulate's, and check 3's Fake It condition ("general form is not clear yet") is Triangulate's. | Fix |
| A4 | quality M3 | The ranking rule is written three times (SKILL.md:167-168, 239, 250-251) with three pins. | Fix (once, in step 3) |
| A5 | skill m1, m2 | "outside it is named" has an unclear "it"; the retry assumes a passing fake exists. | Fix |

Fix (A1-A5), in step 3 of tddux-green SKILL.md:
- Exclusive conditions: Obvious Implementation when you know the code this one test needs and it is quick to type;
  Fake It when you know the result this test expects but not yet the code that computes it; Triangulate when you
  cannot yet say what the general rule is: keep the smallest change that passes this example, and generalize only
  when a second example asks for it (inside tddux-red's loop that is tddux-red's next test; outside the loop, a
  second example the step names in a sentence before the GREEN line).
- The strategy decides which candidates step 3 lists: under Obvious Implementation, the code you know for this test
  (no hard-coded result); under Fake It, a constant result; under Triangulate, the smallest change for this example.
  Steps 4 to 7 rank only the listed candidates, so under Obvious Implementation the list ranks only generalizations
  (roadmap success criterion 1, D-01). A hard-coded result is still named from the list (`nil -> constant`,
  `constant -> constant+`).
- The unexpected-red retry: Fake It becomes the next candidate when a constant passes the tests; otherwise the
  next candidate in rank.
- Delete the ranking sentence's other two copies (the "Transformations vs refactorings" section keeps a definition
  only; step 4 does not restate it). Pins follow: one pin for the rule in step 3.
- green-done.md check 3: drop "when the general form is not clear yet"; keep the property: a constant that does not
  look at the input, which a further example of the requested behaviour would get wrong.
- Fibonacci example (`references/fibonacci-worked-example.md:105`): "The 'obvious' move" becomes "The tempting
  move" (skill M5), so the strategy name does not read as the trap.

## Root cause B: how a candidate becomes a kind, and where a kind goes

| Id | Source | Finding | Decision |
| --- | --- | --- | --- |
| B1 | deep M2, writing F5 | A guard ending in the expected throw has a transformation (`unconditional -> if`), so step 4 never classifies it as the error-path kind; the leaf's "same result" test is not in step 4. | Fix |
| B2 | skill M3 | No step says where a kind goes after step 4. | Fix |
| B3 | skill M4 | kinds.md opens the leaf when a candidate is the kind; SKILL.md opens it before taking the kind; classification needs the leaf first. | Fix |
| B4 | deep L-M3 | Two kind candidates (reuse and error path) have no rule. | Fix |
| B5 | writing F4 | A candidate that is neither a transformation nor a listed kind has no route. | Fix |
| B6 | quality M1 | kinds.md says no kind ranks above another, while step 4 puts reuse first; the order is split across two files. | Fix (drop the kinds.md sentence; the order lives in step 4 only) |
| B7 | quality M2 | Step 4 says "In the same step, open" twice; the second reads as a follow-up to the kind rules. | Fix ("Then open ..." or equivalent, keeping the eval grader's open-regex matching once) |

Fix (B1-B7), in step 4 of tddux-green SKILL.md and kinds.md:
- A candidate whose change matches a kinds.md row's cue is that kind, even when the list names part of its change;
  before classifying a candidate as a kind, open its leaf with the Read tool to confirm the match.
- Order: when code that already owns the behaviour exists, calling it (the reuse kind) comes before any
  transformation or other kind. Otherwise, when a transformation and a kind both pass, take the transformation when
  an input no earlier test covered now gets a computed result, and the kind otherwise.
- A candidate that matches neither a transformation nor a row is dropped; when it is the only candidate, stop,
  naming the change and saying neither the list nor the index has a move for it.
- When step 4 takes a kind, skip steps 5 to 7: make the green as its leaf says, then step 8.
- kinds.md's scope paragraph says only what the file holds (the greens with no transformation; the leaf confirms
  the match and says how to make the green); it does not restate step 4 and drops "none ranks above another".
- The error-path leaf's Nearest neighbor: a new condition whose branch returns a normal computed value is
  `unconditional -> if`; one whose branch ends in the error the test expects is this kind, even though it adds a
  condition.

## Other fixes

| Id | Source | Finding | Decision |
| --- | --- | --- | --- |
| C1 | oracle clean-code round 1 | The leaf puts an error value beside a raised error. | Fix: an error value counts only where the code already reports failures as values; otherwise the green raises the error. |
| C2 | skill m5 | Translating a library failure can add unasked behaviour. | Fix: translate only when the test names a different error than the library's. |
| C3 | writing F6 | The leaf sends a narrower error type or message format to the refactor step, which must not change behaviour. | Fix: those come from a test that asks; an error class of its own that changes nothing a caller sees may come from refactoring. |
| C4 | skill m4, writing F7 | "No kind's move name holds ` -> `" breaks for two moves and fix in place. | Fix: "No single kind's own move name holds ...; the two-moves form joins two names with ` + `." Adjust the pin to the scoped rule. |
| C5 | skill m3, quality L1 | Sentences that speak of transformations only: SKILL.md:46, the deviation clause (SKILL.md:136-138, green-done.md:88), check 5 "the transformation the step picked". | Fix: name the kind beside the transformation; the deviation clause never applies to a kind. |
| C6 | deep L5 | tddux-refactor SKILL.md:98 says the GREEN line names a transformation. | Fix: "naming the move". |
| C7 | writing F3 | "NOT priority-ranked" capitals in new text. | Fix: plain words. |
| C8 | quality L5, skill m6, writing F8, deep L6 | No blank line before `## The move` in the leaf. | Fix |
| C9 | quality L1, skill m7, deep L6 | green-done.md:42 runs past the wrap; stray breaks at SKILL.md:127, 135, 273. | Fix (rewrap only) |
| C10 | quality L3 | `doingGreenLine` reads grader files at module load, against the comment that reads per call. | Fix: read inside the test. |

## Not fixed

| Id | Source | Finding | Decision and reason |
| --- | --- | --- | --- |
| N1 | quality L2 | The kinds contract (shipped-contract.test.ts:154-291) wants its own module and a shared `section()` utility. | Deferred to 34-04: the parser gains its last rows there, and moving it now would churn 34-03's pins. Recorded for 34-04's executor. |
| N2 | quality L3 | The untested two-moves branch in the kinds contract. | Kept: 34-03 lands the two-moves row and leaf next, which runs it. |
| N3 | quality L4 | Overlapping wording pins on step 4. | Noted; the fix round replaces the pins it touches, which reduces the overlap. |
| N4 | quality L5 | The leaf's Recognize-by line copies the cue. | Kept: a test guards the copy against drift (shipped-contract.test.ts:206-214), and the leaf must stand alone when opened. |
| N5 | skill m8 | Body above plugin-dev's word guideline. | Kept: the project's limit is under 500 lines (D-11); SKILL.md is at 306. |
| N6 | behavior, writing (dropped candidates) | D-05 asks for sources, the leaf has none. | Not a defect: research showed check-provenance and check-citations reject a sources section; the plan and CONTEXT amendment D-05a record it. |
| N7 | fix round (walk) | The Fibonacci worked example's step 2 picks the split (#6) where the steps now rank `return n` (#4) higher; the base text listed both, so the gap predates 34-01. | Deferred to 34-03's orchestrator gate as a small example fix: the 34-03 instruction review is told to check the example's step 2 against steps 3 to 5. |
| N8 | fix round (open item) | Until 34-03 lands the reuse row, a reuse candidate matches no kinds row and the no-match rule drops it. | Accepted: unreleased interim state; 34-03 is the next plan. |

## Fix round result

- A1: fixed; Obvious Implementation is scoped to "the code this one test needs" (pin F1).
- A2: fixed; step 3 lists candidates by strategy, Obvious Implementation lists no hard-coded result, and steps 4 to 7 rank only the listed candidates (pins F5-F7); `return 5` no longer enters the list for `add(2, 3) === 5`.
- A3: fixed; exclusive conditions for the three strategies, Fake It's set apart from Triangulate's by whether the general rule can be said; done check 3 drops "when the general form is not clear yet" (pins F2, F3, F9).
- A4: fixed; the ranking rule is stated once, in step 3; the definitions section ranks nothing and step 4 no longer says "handle more cases" (pins F6, F9, F18).
- A5: fixed; "outside the loop, a second example the step names ..." and the retry takes Fake It's constant only when a constant passes the tests (pins F4, F8).
- B1: fixed; a candidate whose change matches a row's cue is that kind even when the list names part of it, and the leaf's Nearest neighbor sets a computed value against the expected error (pins F10, F19).
- B2: fixed; "When step 4 takes a kind, skip steps 5 to 7: make the green as its leaf says, then go to step 8" (pin F15).
- B3: fixed; the leaf opens before classifying, and kinds.md no longer says when step 4 opens it (pins F11, F19).
- B4: fixed; reuse comes before any transformation or other kind (pin F16).
- B5: fixed; a candidate matching neither is dropped, with a stop when none is left, also listed among the stops of "Doing the step" (pins F12-F14).
- B6: fixed; kinds.md drops "none ranks above another" and the step 4 restatement; the order lives in step 4 only (pins F16, F17, F19).
- B7: fixed; the green-done.md read now opens "Then open ..."; the capital-O transformations sentence still matches once (pin F18).
- C1: fixed; an error result counts only where the code already reports failures as values, otherwise the green raises (pin F20).
- C2: fixed; a library's error is translated only when the test names a different one (pin F20).
- C3: fixed; a narrower type or message format comes from a test; an error class that changes nothing a caller sees may come from refactoring (pin F20).
- C4: fixed; "No single kind's own move name holds ...; the two-moves form joins two names with ` + `" (pin F23).
- C5: fixed; "Doing the step" picks a transformation or a kind, advice-only names the move, done check 5 names the kind, and a kind's line never takes the deviation clause (pins F22, F23).
- C6: fixed; tddux-refactor says "naming the move and the test it broke" (pin F23).
- C7: fixed with root cause A; the capitals went with the definitions rewrite (pin F9).
- C8: fixed; blank line before `## The move`, guarded for every kind leaf (pin F21).
- C9: fixed; rewrap only in green-done.md and tddux-green SKILL.md, no pin.
- C10: fixed; `doingGreenLine` is read inside its test.

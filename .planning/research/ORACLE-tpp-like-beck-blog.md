# Oracle answer: TPP-like step guidance in Kent Beck's blog

Source: the `oracle` agent over `.oracle/beck-blog/` (own words, DST-04), 2026-12-13, for milestone v0.1.2. Lars
2026-12-13: "Consult the oracle on other sources looking for guidance on something like the TPP
transformations/steps". Read 29 of 682 works in full; several key posts are subscriber excerpts only ("The
Generalize Step In TDD" 2025-06-06, "Thinkie: Naive Solution", "Passing Tests Bore Me", "Why So Literal?"). Martin and
TPP do not appear in what was read (a scoped negative). Self-rated 70/100.

## 1. Lists, recipes, successions

- "Why TDD Doesn't Lead to Dumb Code" (2025-04-28), the closest match: first test passes with a constant; second by a
  conditional special-casing the first input; then, with the same tests green, tiny generalizing steps: the literal
  rewritten as the product it stands for, a constant replaced by the parameter, the remaining constant replaced by a
  recursive call. Criteria: structure already hidden in the code; boredom with repeating special cases; living with a
  few special cases is acceptable. A golf-like goal: fewest tests, earliest generalization; generalizing removes
  test-implementation coupling. Recursion is not the end state (iteration left as an exercise).
- "First One, Then Many" (2023-10-09, first 2009): Succession -- reach the final design through intermediate working
  stages. One template, one-to-many: a plural interface over the single item; a parallel plural representation; set
  both wherever the single one is set; move every read to the plural form, then drop the single one. Use it when
  "many" is not yet understood, the need is uncertain, or working carefully; jump straight when the many-case is
  known. Beck thinks a catalog of successions is possible but has not written one.
- "test && commit || revert" (2019-05-20): three kinds of increment -- pass a test any way (faking encouraged, not
  stopping there); replace the fake bit by bit; make a hard change easy first. Kinds, not a ranking.
- Smaller items: migrate one element and its users at a time when running designs in parallel (Three Rivers,
  undated); "Refactoring Catalog" (2024-08-05), bidirectional refactorings including literal to constant, unordered,
  framed as structure change; "Thinkie: More General Solution" (2024-06-18), generalize the problem when stuck.

## 2. Which step

- "Canon TDD" (2023-12-11): make-it-pass must not include refactoring; design decisions go in the refactor step;
  abstracting too early is a named mistake. The factorial generalizing steps keep the tests unchanged and the
  behaviour the same for them, so they are structural moves after green. TCR: replacing the fake is a separate step.
  "The Generalize Step In TDD" names a step between passing and refactoring, body not captured. "Make it Run, Make it
  Right" I and II (2021): working first, clean second.
- Oracle's inference: green is the fastest pass, special cases and fakes included; generalizing comes after, as a
  behaviour-preserving step (refactoring or its own "generalize" step). TPP instead treats its transformations as
  behaviour-changing moves inside green.

## 3. Ranking and comparison with TPP

- No ranking by simplicity or priority; criteria are speed to green, small safe steps, cost against payoff.
- Agreement: the factorial chain follows the TPP order almost exactly (nothing, constant, conditional, constant to
  variable, recursion); First One Then Many covers scalar to collection.
- Differences: Beck applies constant to variable and constant to recursion with no new failing test (TPP ties each
  move to a failing test); one-to-many is a multi-step parallel migration, not one code change; recursion is a waypoint.
- Moves TPP lacks: fake it then make it real; make the hard change easy; parallel designs migrated one element at a
  time; jumping straight to the end design, with criteria.

## 4. Choosing the next test

- Test choice is an experience skill and order shapes the code; if a test undoes earlier work, start over in another
  order ("Canon TDD"). When stuck: smaller tests, a larger test that stays red, tolerating several reds, backing up
  ("TDD Is Not Hill Climbing" 2024-07-01). Order cannot be known in advance (2024-03-29); practise unusual orders
  (2024-05-03); next-test ideas come from looking at the code (2007-06); Beck steered an AI assistant by choosing the
  next test (2025-06-25). Picking the next test to keep the next change simple: not covered.

## 5. Contradicts or complements TPP

- Complements: the same specific-to-general path; duplication and boredom push generalizing; "Design in TDD"
  (2025-04-23) asks what design would have made the implementation easier.
- Tension: generalizing is mostly behaviour-preserving work after green, not a priority-ordered behaviour change in
  green; special cases may stay a long time; no ranking; back up and reorder when stuck.
- Oracle's inference for the Core Value: green is the fastest honest pass (possibly a fake or special case); the
  specific-to-general generalizing sits in a step after green, needing no new test or driven by the next one.

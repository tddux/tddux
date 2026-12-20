# Oracle answer: TPP-like step guidance in 99 Bottles of OOP (2nd ed, JS)

Source: the `oracle` agent over `.oracle/99-bottles-2e-js/` (own words, DST-04), 2026-12-13, for milestone v0.1.2.
Lars 2026-12-13: "Consult the oracle on other sources looking for guidance on something like the TPP
transformations/steps". Read in full: Ch.1-4. Not read: Ch.5-9, front and back matter. Self-rated 82/100.

## Short answer

No TPP-style ranked list for green. A fixed procedure for generalizing from specific to general exists -- the Flocking
Rules (Ch.3, applied again in Ch.4) -- and it belongs to the refactor step, run under green tests to make code open to
a new requirement. For green the book gives judgment: Beck's green-bar patterns, the Shameless Green stance, and
metrics plus readability to decide each choice.

## 1. Lists and recipes

- Green (Ch.2): no ranked catalog. Fake It is the safe default; Obvious Implementation only for very small certain
  leaps; Triangulate drives an abstraction from several examples, extended to code (keep concrete copies until the
  abstraction shows). The worked greens follow an unstated sequence: empty class, empty method (each just enough to
  change the error), a hard-coded literal, then on a second case either a branch on the input or the literal turned
  into the argument, later an if into a switch; for many verses a hard-coded fake, then a fake calling the single-verse
  method twice, then a general mapping over a range.
- Refactor (Ch.3-4), the Flocking Rules: pick the two most similar things; find their smallest difference; make the
  simplest change that removes it. Sub-order for that change: make the new code parse, then execute, then have its
  result used, then delete what is unused. One line at a time, tests after every change, revert on red.
- Ch.4 recipe for turning a difference into a named method: empty method; return one variant; call it from one place;
  add the parameter with a temporary default; add the conditional; pass the real argument; call it from the other
  branch; clean up. Starting from the default branch is easier.
- Closest match to constant-to-variable (Ch.4): replacing different hard-coded values with a shared variable turns
  difference into sameness and raises the abstraction level.
- Choosing between alternatives (Ch.2): lines of code, cyclomatic complexity and ABC score; whether a change hurts
  understanding; what waiting costs.

## 2. Which step

- Green: get to green quickly with the simplest understandable code; generalize only with many unambiguous examples;
  otherwise tolerate duplication, preferring it to a wrong abstraction.
- Refactor: the step-by-step move from difference to sameness, triggered by a new requirement (Open/Closed: make the
  code open, then add the feature); tests do not change during it.
- Oracle's inference: TPP's growing generality sits partly in green (tests push specific code toward general) and
  partly in refactor (abstractions come out through the Flocking Rules).

## 3. Ranking and comparison with TPP

- Simplicity is a case-by-case judgment backed by metrics; no priority list; TPP not mentioned (Ch.1-4).
- Agreements: constant to variable; unconditional to if; scalar to collection (mapping over a range); expression to
  function (naming a concept); smallest step, generality one test at a time.
- Differences: a conditional adds complexity, so generalizing to a variable can rate simpler than a branch (fits TPP's
  order). But where the abstraction is unclear the book chooses a stark duplicated branch over a terser
  generalization -- a criterion TPP lacks. If-to-switch is a readability move, not a priority move.
- Moves TPP lacks: naming the concept behind a difference; parse-execute-use-delete; temporary default parameters for
  gradual cut-over; trial general template above the conditional; fixing an inconsistent return type; making two
  lines more alike before identical; larger steps once a pattern is familiar, undo and shrink on red.
- TPP moves with no counterpart in Ch.1-4: tail recursion, recursion, if to while, variable to assignment.

## 4. Choosing the next test

- First test: something well understood; don't overthink it. Next: the simplest, most useful test that shows the
  current code wrong; test the far end of the general range to push generalization; then special cases in order,
  staying on the main path; a test with no independent example adds no information; for a new feature, the smallest
  meaningful input. The book never ties the choice of test to the size of the transformation it will need.

## 5. Contradicts or complements TPP

- Complements: a refactor-step procedure (Flocking Rules), metrics as tie-breaker, duplication accepted until the
  abstraction is clear, understandability first.
- Tension: TPP's pull toward generality can push early generalizing; the book says generalize only with many
  unambiguous examples. Shorter or more general is not always simpler. The main generalization is a refactor-step
  activity, separate from adding behaviour.

# Oracle answer: TPP-like step guidance in Kent Beck's written content

Source: the `oracle` agent over `.oracle/written-content/` (own words, DST-04), 2026-12-13, for milestone v0.1.2. Lars
2026-12-13: "Consult the oracle on other sources looking for guidance on something like the TPP
transformations/steps". The store holds only one- or two-sentence summaries of Beck's books, so Fake It and
Triangulate texts are absent (they are covered in ORACLE-tdd-by-example.md). Read in full: 19 essays (listed under
Confidence); 26 unread. Martin and TPP not mentioned in what was read. Self-rated 78/100. Much overlaps
ORACLE-tpp-like-beck-blog.md.

## 1. Lists and successions

- "Why TDD Doesn't Lead to Dumb Code" (2025): a hard-coded return, then a special-case branch, then three generalizing
  moves with the tests green -- the literal as a product of literals, one literal to the parameter, the other to a
  recursive call. Roughly TPP's constant to variable and a step toward recursion. Criteria: green fast first, then
  generalize when the hidden structure shows or boredom forces it; a golf goal of fewest tests and earliest
  generalization; recursion to iteration left as an exercise.
- "First One, Then Many" (date unknown): a four-step one-to-many succession (fake plural interface; parallel
  collection; keep both in step; move readers), design-level and structure-preserving, near scalar to collection.
  Use it when the plural case is unknown or far off; leap when known. Beck floats a catalog of successions.
- "Stretching Your TDD Skills" (2024, first 2010): many decision orders work; the Succession Problem.
- "Refactoring Catalog" (2024): about 25 two-way refactorings, sorted interface versus implementation, not by
  generality (literal to constant, extract/inline function, flag field to subclasses).
- "Canon TDD" (2023), "TDD is Kanban for Code" (2023, first 2010): cycle steps, not code transformations.

## 2. Which step

- "Canon TDD": green makes the test pass for real; mixing refactoring in is a mistake; design decisions go to the
  optional refactor step; do not abstract too early.
- "Why TDD Doesn't Lead to Dumb Code": special cases in green; generalizing with the same tests passing,
  observationally equivalent -- refactor-step work (oracle's reading); generalizing removes test-implementation
  coupling.
- "TDD is Kanban for Code": an optional preparatory refactor before the logic change, another after it to remove
  duplication (Tidy First in compact form). "Design in TDD" (2025): after green, ask what design would have made the
  implementation easier.
- Oracle's inference: in Beck, red to green is the simplest thing that works; specific to general happens in refactor,
  while green, prompted by duplication; TPP puts generalizing transformations in green to pass the next test. The ideas
  are compatible; who owns the generalization differs.

## 3. Ranking

- No explicit priority ranking. The factorial sequence matches TPP's direction as a natural sequence, not a rule. The
  only stated criterion: green as fast as possible. Leap versus succession is cost against uncertainty.

## 4. Choosing the next test

- Test choice is an experience skill, order affects the code, start over in a different order if a test invalidates
  the work ("Canon TDD"). Order cannot be known ahead; at a dead end break down further or back up (Behavioral
  Composition 2024). When stuck: two reds for a while, roll back and reorder, a smaller or larger test ("TDD is Not
  Hill Climbing" 2024). Go concrete first ("Refactoring By Example" 2007).

## 5. Contradicts or complements TPP

- Complements: same specific-to-general direction; a safe-step template for scalar to collection; Beck wants a
  catalog of moves, the gap TPP fills; backtracking and reordering tests match TPP's advice to pick tests that allow
  simpler transformations.
- Tension: Canon TDD keeps design out of make-it-pass and treats duplication as a hint, while TPP makes
  generalization part of green; code may stay specialized a long time; leap to the general form when known, which a
  rigid simplest-first order would forbid; ordering is experience plus trial.
- Oracle's inference for the Core Value: "picks the simplest transformation that passes the failing test" fits Beck;
  "generalizes the code during green" conflicts with Canon TDD's separation of steps.

## Confidence

Read in full: index; Canon TDD; Design in TDD; Why TDD Doesn't Lead to Dumb Code; First One, Then Many; In-situ Coding
(2007); TDD is Not Hill Climbing; Stretching Your TDD Skills; TDD Isn't Design (2023); TDD by Example summary; Tidy
First? in One Page (2024); Behavioral Composition; Refactoring By Example; Refactoring Catalog; Tidy First? summary;
TDD is Kanban for Code; Tidying: New Interface, Old Implementation (2022); TDD Outcomes (2023); Software Design
Dilemmas survey (2021). Unread: 26 files, including Tidying Versus Sooner (2022) and Abstract vs. Concrete Parameters
(2008).

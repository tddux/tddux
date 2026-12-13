# Oracle answer: Test-Driven Development: By Example on the green step

Source: the `oracle` agent over `.oracle/tdd-by-example/` (own words, DST-04), 2026-12-13, for milestone v0.1.2. Lars
2026-12-13: "the oracle is the most important researcher and the most authorative source". The store is a machine
conversion of the published e-book, not proofread. Read in full: Preface, Ch.1-5, 10, 11, 17, 20-22, 24-32. Not
opened: Ch.6-9, 12-16, 18, 19, 23, Introduction, appendices, Afterword; "not covered" holds for the chapters read.
Seven questions: the six put to the other books plus one on setting tests aside (the skip budget, SUMMARY Q2).

## 1. Getting to green, step size, steps too big

- Three named strategies: Fake It, Triangulate, Obvious Implementation (Ch.2, 3, 28; Ch.17 repeats them); Ch.28 adds
  a fourth green pattern, One to Many.
- Fake It: return a constant, then turn it step by step into an expression. Reasons: green is a calmer place to work
  from, and one concrete case keeps out imagined problems.
- Triangulate: generalize only once two or more examples force it; used only when really unsure of the abstraction.
  Circularity: once the general code exists the second example is redundant, but deleting it would let the code shrink
  back to a constant.
- Obvious Implementation: type it in when you know it and can type it quickly; relying on it alone demands perfection.
- One to Many: one item first, then a collection, through Isolate Change; Migrate Data (Ch.31) covers the
  representation change.
- Order (Ch.26, Break pattern): know what to type -> Obvious Implementation; don't -> Fake It; design still unclear ->
  Triangulate; still stuck -> step away. Ch.2 switches between Obvious Implementation and Fake It by confidence.
- Step size: TDD is being able to take tiny steps, not always taking them (Ch.1); harder problems, less ground per test
  (Preface); practitioners drift smaller but should manage both (Ch.32); an obvious but slow clean solution is noted
  and green comes first (Ch.2).
- Step too big: an unexpected red under Obvious Implementation means drop to Fake It and smaller steps; count the
  surprises (Ch.2, 28). Undo the change and go back to green (Ch.10). Back up two steps when stuck on the next test
  (Ch.21). Child Test (Ch.27). When truly lost, Do Over (Ch.26).

## 2. Greens that are not a data or control-flow generalization

- Error paths: Exception Test (Ch.29) covers only writing the test; Crash Test Dummy (Ch.27) forces rare error code to
  run. No separate green move; in Ch.22 the green is catching and recording the error, an Obvious Implementation.
- Editing an existing condition: not covered as a move. Nearest: Imposter (Ch.30) -- add the `if` where it is obvious
  and duplicates nothing, else a new object with the same protocol; Pluggable Object (Ch.30) -- the second
  appearance of a conditional calls for a pluggable object, a refactor-time move.
- Collaborators and seams: Mock Object, Self Shunt, Log String, Crash Test Dummy (Ch.27) are ways to write tests, not
  green moves. Extract Interface (Ch.31) makes a shunt or dummy possible. Ch.27 replaces a global with a passed
  parameter so mocks can be used. Ch.30 places design patterns at test-writing or refactoring time only.
- Data or config: not covered (Test Data and Evident Data, Ch.25, are about data inside tests).
- First test needing a whole component: Starter Test (Ch.26), a do-nothing version with trivial inputs and outputs,
  often at a higher level than later tests; compile with empty stubs one error at a time before making it pass (Ch.1);
  a deliberately crude green by copying a class wholesale, with a promise to remove the duplication before moving on
  (Ch.5).
- One growing to many: One to Many (Ch.28) through Isolate Change and Migrate Data (Ch.31).
- Ties: no tie-break rule. Insisting on the simplest possible change can freeze you (Ch.28); Ch.32 leaves open whether
  test order matters.

## 3. When green is done

- All tests run and succeed (Ch.1, 17); the cycle is unfinished until duplication is removed (Ch.1, 5).
- Earlier tests may change when the interface changes (Ch.2); an earlier expected value is updated when new
  instrumentation correctly changes what it should see, then overlapping tests merge (Ch.20); assertions are rewritten
  to use new features (Ch.4); tests made redundant are deleted only if no confidence or communication is lost (Ch.11,
  32). Forbidden: commenting tests out to make the suite pass (Ch.27, Clean Check-in). Oracle's inference: the book
  states no rule that the green step itself may not edit an earlier expected value.
- Fakes: the refactor step removes a fake by removing test-code duplication (Ch.28); a constant stays when no test
  demands more (Ch.21); Ch.17 reports one leftover faked method found by fault injection, treated as harmless.
- Scope: new code only after a failing test (Preface); new concerns go on the test list (Ch.3, 22); one exception, a
  debug-only `toString` without a test (Ch.10).
- Lint: a code critic runs once the obvious tasks are done, not as part of green (Ch.17). Warnings and formatting: not
  covered; the only compile topic is "make it compile" before "make it pass" (Ch.1, 5).

## 4. The green/refactor boundary

- Green may produce poor structure; each phase has its own quality standard and speed wins for that moment (Ch.5,
  Preface, Ch.2). Working first, clean second (Ch.28).
- Code not ready for the change: Ch.10 is the clearest case -- a change went red needing an untested model change;
  Beck undid it to get back to green, wrote and passed the missing test, then retried, preferring not to write a test
  while red. Method Object and Isolate Change (Ch.31) prepare structure before new logic; Regression Test (Ch.26) may
  need a refactoring first; Ch.32 makes the areas to change more accepting of change first.
- Duplication removal is the link: duplication is the symptom, test-code dependency the problem (Ch.1); Fake It is
  justified because refactor removes the test-code data duplication (Ch.28); Ch.31 counts constants-to-variables as a
  refactoring, because the passing tests keep passing.
- Oracle's inference for tddux: under Beck much of what TPP calls a green-step generalization happens in refactor
  after Fake It; under Triangulate a second example forces it in green.

## 5. The green/red boundary

- Child Test (Ch.27): a smaller test for the broken part, pass it, bring the bigger test back; worked in Ch.21-22.
- One Step Test (Ch.26): if no listed test is one step away, add ones that are; Ch.5 invents a smaller test.
- Undo and back up (Ch.10, 21); Do Over or Break (Ch.26).
- A broken earlier test: in a team (Ch.27, Clean Check-in) throw the work away, or try a short fix and give up after
  a few minutes; an expectation the design superseded is updated (Ch.20).
- Design smells that make tests hard: long or duplicated setup, slow or fragile tests (Ch.32); wanting to check private
  state (Ch.29).

## 6. One skill or several

- One activity drawing on several families (green-bar, testing, red-bar, refactoring, design patterns), driven by
  confidence, not a fixed ranking (Ch.26, 2). Patterns become habit, not mechanical rules (Ch.32).
- No basis for ranking all green moves by simplicity. TPP is not mentioned (oracle's inference: it postdates the book).

## 7. Setting tests aside (skip budget)

- Ideal is one red test at a time: stay within one change of green (Ch.25, Test List); one broken test means one
  problem (Ch.25, Isolated Test); two failing at once is dangerous (Ch.4).
- At most two, briefly (Ch.27, Child Test): delete the oversized test or disable it by renaming; Beck sometimes keeps
  two broken for a couple of minutes, says it may be a mistake, and tells readers to try both; about ten minutes of red
  already bothers him.
- For a preparatory change, return to green first: Ch.10 undoes the triggering change rather than keep two reds.
- Returning: a set-aside test comes back as soon as the smaller test passes (Ch.22); listed items must be dealt with,
  Beck does not recall moving a test to a later list (Ch.25); solo work may end a session on one broken test as a
  bookmark (Ch.27, Broken Test); team check-ins need every test passing and ban commenting tests out.
- Unclear: whether the test set aside in Ch.21 stayed in the run as red.
- Oracle's inference: one set-aside test at a time, held for minutes, restored right after the child test or
  preparatory step; prefer undoing the change over keeping a second red.

## Confidence

Self-rated 85/100 on the chapters read. Not covered in those chapters: a green move for config or data, editing an
existing condition beyond the Imposter remark, a tie-break between equally simple moves, compile warnings or
formatting, a simplicity ranking of green moves, TPP. Sixteen worked-example chapters, the Introduction, appendices
and Afterword were not opened.

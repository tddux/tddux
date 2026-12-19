# Oracle answer: Refactoring (2nd ed) on the green/refactor boundary

Source: the `oracle` agent over `.oracle/refactoring-2e/` (Fowler, *Refactoring*, 2nd ed; own words, DST-04),
2026-12-13, for milestone v0.1.2. Lars 2026-12-13: "the oracle is the most important researcher and the most
authorative source". Read in full: Ch.2 (principles), Ch.4 (self-testing code). Not read: Ch.1, Ch.3, the catalog
(Ch.5-12), so catalog-level motivations are not certified.

## 1. Two hats

- Ch.2 (credited to Beck): adding function never changes existing code; progress is tests added and passing.
  Refactoring adds no function and no tests (except a missed case) and changes tests only when an interface change
  forces it.
- Switching is frequent and fast: start a feature, see it would be easier with other structure, refactor, switch back,
  add the capability, see awkward new code, refactor again -- all within about ten minutes. What matters is always
  knowing which hat you wear.
- Ch.4: TDD as short cycles of failing test, passing code, refactor, many times an hour (linking this to the hats is
  the oracle's inference).

## 2. Preparatory refactoring

- Ch.2: the best time to refactor is just before adding a feature that would be easier with slightly different
  structure. Example: a function almost does what is needed but has conflicting hard-coded values; instead of copying
  and editing, apply Parameterize Function, then call it with new arguments. Same for bug fixes (unify duplicates,
  separate updates from queries first).
- Beck's make-the-change-easy, then make-the-easy-change is cited; the fastest way to add a feature is often to change
  existing code so the feature is easy, and those changes can be larger than the new code.
- Preparatory refactoring is opportunistic (beside comprehension and litter-pickup), part of feature work rather than
  scheduled; skipping a large one for a tiny feature is judgment.

## 3. Refactorings used before or during feature work

- Parameterize Function is the named preparatory move (also in the YAGNI section: add the parameter only when callers
  need it, then apply the refactoring).
- Change Function Declaration and Move Function change module interfaces while preserving behaviour; Extract Function
  and Replace Conditional with Polymorphism are named only as examples of refactorings; Branch By Abstraction for
  long-running library swaps; creating seams (pointer to Feathers) is itself refactoring.
- Feature change and refactoring are separate activities, closely interleaved in time; preparatory refactoring is done
  under the refactoring hat and preserves behaviour. Fowler doubts that the two must go into separate commits.

## 4. Tests during a change

- Refactoring needs self-testing code: automatic, self-checking, comprehensive and fast; run the tests for the code at
  hand every few minutes and the whole suite at least daily; fast unit tests as the backbone; fresh fixture per test.
- Ch.4: never refactor while any test fails; when lost, revert to the last all-passing state.
- Tests change during refactoring only for interface changes; behaviour outside the observable contract need not be
  preserved, so a test pinning it can be dropped before refactoring; spending more time changing tests than code means
  too many tests.
- Ch.4: write the test before the feature (clear finish line: the test passes); make sure each test can fail; start a
  bug fix with a test exposing the bug. Automated refactoring tools allow less frequent test runs.

## 5. Where green ends and who does preparatory refactoring

- The book: adding function does not change existing code; restructuring so the new behaviour fits belongs to the
  refactoring hat and comes before the addition; adding function ends when the new test passes; tidying awkward new
  code is a further refactoring switch; a failing test makes refactoring unsafe.
- Oracle's inference: a green step that finds the code must be opened up first (seam, parameter, collaborator,
  changed condition) should not do that work while a test fails. Refactor with all tests passing (set the new failing
  test aside, or prepare before writing it), then switch back and add the behaviour. This argues for the green skill
  handing preparatory work to the refactor skill, or running it as a clearly marked refactoring phase under refactoring
  rules. The handoff need not mean separate commits. "Set the failing test aside" is the oracle's reconciliation, not
  spelled out in the book.

## Confidence

Most: the two hats and their test rules; preparatory refactoring with Parameterize Function; never refactor on a
failing test, revert to last green; run tests every few minutes; doubt about separate commits. Least: catalog
motivations (unread); Ch.1; the set-the-test-aside sequencing. Self-rated 80/100.

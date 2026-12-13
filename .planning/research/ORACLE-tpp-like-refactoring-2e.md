# Oracle answer: TPP-like step guidance in Refactoring (2nd ed)

Source: the `oracle` agent over `.oracle/refactoring-2e/` (own words, DST-04), 2026-12-13, for milestone v0.1.2. Lars
2026-12-13: "Consult the oracle on other sources looking for guidance on something like the TPP
transformations/steps". Read in full: Ch.2, 4, 5, the list of refactorings, Parameterize Function (Ch.11), Substitute
Algorithm (Ch.7). Not read: Ch.1, 3, 6, 8-10, 12, rest of Ch.7 and 11; mappings to unread entries are from their names
only. Self-rated 80/100.

## Short answer

No ordered list of small changes from failing test to passing code, and no specific-to-general priority list. Every
step list is one refactoring's mechanics, which preserve behaviour. Closest to TPP: Parameterize Function (literals to
parameters), Substitute Algorithm, and Ch.5's smaller-steps-after-failure policy -- all on the refactoring side of the
two-hats line.

## 1. Ordered recipes

- Green step: none. Ch.4 mentions the TDD cycle briefly and does not cover how to write the passing code.
- Parameterize Function (Ch.11): for functions with near-identical logic differing in literals. Mechanics: pick one;
  add the literals as parameters through Change Function Declaration, passing the old literal at every call; test;
  switch the body to the parameters one at a time, testing each; move each similar function's callers over, testing
  each. Tip: for range-like cases start from the middle case. TPP match: constant to variable, across existing
  functions, to remove duplication.
- Substitute Algorithm (Ch.7): swap in a clearer algorithm computing the same thing, also before a behaviour change to
  make it easy. Mechanics: isolate in a function; pin behaviour with tests; write the new algorithm; static checks;
  compare outputs. Closest counterpart to TPP's larger structural jumps, but output must not change.
- By name only (inferred): Replace Primitive with Object (scalar to object), Replace Loop with Pipeline, Replace
  Conditional with Polymorphism and Introduce Special Case (conditional to structure), Extract Function (structural
  expression to function), Split Variable (opposite of variable to assignment).
- Duplication to abstraction: the Rule of Three (Ch.2) -- a trigger, not an order of moves.

## 2. Which step

- Generalizing moves are refactorings. Ch.2: a refactoring keeps observable behaviour the same. Two hats (Beck's
  metaphor): adding function (new capability, progress by new tests passing) versus refactoring (no new function, no
  new tests unless a missed case, tests change only with an interface); swap often, always know which one you wear.
- Ch.2 places Parameterize Function under the refactoring hat as preparatory refactoring; make the change easy, then
  make the easy change; under yagni add a parameter only when callers pass different values.
- Oracle's inference: a move that generalizes while all passing tests stay green is a refactoring; a move made to pass
  a new failing test is the adding-function hat, for which the book has no catalog. TPP fills that gap, so a Core Value
  placing TPP in green matches Fowler's split, while behaviour-preserving generalizing belongs to refactor.

## 3. Ranking and comparison with TPP

- No priority order between refactorings; the only ranking is step size inside one refactoring's mechanics. A
  refactoring is chosen by the smell it fixes (Ch.3), not by simplicity.
- Agreements: small steps with a test after each; simplest design that meets current needs; generalize only when
  needed (yagni, Rule of Three).
- TPP moves that are refactorings here (only when no new behaviour): constant to variable (Parameterize Function);
  structural expression to function (Extract Function); swapping loop, recursion or algorithm form (Substitute
  Algorithm, Replace Loop with Pipeline).
- No counterpart: nil to constant, unconditional to if, statement to statements, scalar to collection, if to while,
  tail recursion and recursion -- in TPP these add behaviour, which the book does not cover.

## 4. Step size

- Ch.5: mechanics are the smallest steps, test after each; bigger steps in practice; on a bug, back out the last step
  and redo in smaller steps; trickier means smaller. Ch.2: small working steps are faster. Ch.4: never refactor on a
  failing test; revert to the last all-green state; run tests every few minutes; see each new test fail once.
- Choosing the next test or transformation: not covered.

## 5. Contradicts or complements TPP

- Complements: the refactoring concept is the counterpart TPP's behaviour-changing transformations are defined
  against; back out and shrink steps on failure; preparatory refactoring; generalize on the third occurrence.
- Tension: adding behaviour must never be labelled refactoring, so a skill that calls a TPP move "a refactoring"
  contradicts this source. Flexibility ahead of need is rejected, which agrees with TPP's preference for the most
  specific passing code. No direct contradiction found.

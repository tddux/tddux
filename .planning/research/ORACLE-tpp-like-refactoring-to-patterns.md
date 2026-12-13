# Oracle answer: TPP-like step guidance in Refactoring to Patterns

Source: the `oracle` agent over `.oracle/refactoring-to-patterns/` (own words, DST-04), 2026-12-13, for milestone
v0.1.2. Lars 2026-12-13: "Consult the oracle on other sources looking for guidance on something like the TPP
transformations/steps". Read in full: Ch.1-3, the Afterword, the Ch.6 and Ch.7 intros, Encapsulate Composite with
Builder (Ch.6), Replace Implicit Tree with Composite (Ch.7); part of Move Embellishment to Decorator (Ch.7). Not read:
Preface, Ch.4-5, the rest of Ch.6-7, Ch.8-11. Self-rated 75/100.

## Short answer

No TPP-style list. Its ordered sequences are behaviour-preserving refactor-step mechanics. For green it says only: do
whatever is quickest. Supports TPP-style step guidance in green and pattern-directed generalization in refactor.

## 1. Recipes and successions

- Composite refactorings (Ch.2 and the catalog): planned sequences of low-level refactorings, compile and test after
  each; the low-level moves may go in any order; the catalog's sequences are safer or faster, not a ranking.
  Criteria: remove duplication, simplify, make the code say what it means (Ch.1, 2).
- Graded stopping points (Ch.3; Move Embellishment to Decorator, Ch.7): Replace Conditional with Polymorphism, then
  Replace Inheritance with Delegation, then the full Decorator; stop when good enough. Some go all the way (Compose
  Method, Form Template Method). Judge after each move; back out or go away from a pattern (Inline Singleton).
- Test-driven growth order (Encapsulate Composite with Builder, Ch.6), specific to general: a one-node structure; then
  children; then attributes and values; then simplify the builder's use; then move clients over.
- Leaves first, then parents (Replace Implicit Tree with Composite, Ch.7): each piece by refactoring (Extract Class)
  or by TDD, whichever is easier.

## 2. Which step

- Green (Ch.1, TDD and continuous refactoring): whatever is quickest to pass; clean, duplication-free design waits
  until the test passes.
- Refactor: pattern-directed changes; refactoring preserves behaviour (Ch.2); the Afterword calls refactoring an
  algebra of behaviour-preserving steps.
- Overlap (Ch.2, test-driven refactoring): when old code cannot be reshaped, build the replacement with TDD and swap it
  in, keeping the old tests (Substitute Algorithm, Encapsulate Composite with Builder; Replace Implicit Tree with
  Composite either way). Red-green cycles can sit inside a refactoring.
- Oracle's inference: TPP transformations change behaviour, so they belong to what this book calls green.

## 3. Ranking

- No priority order; simplicity is a goal and a judgement. Preferences: a plain conditional over Strategy when enough;
  a tiny ad-hoc class over Decorator (Ch.1); a pattern only when needed (Ch.3, 7); no speculative Command (Ch.7).
- Compared with TPP: same spirit (start specific, generalize under pressure); different level (design structures, not
  expression or statement shapes); different step (refactor); no numbered priority.

## 4. Step size and next test

- Ch.2: very small safe steps; red for more than a few minutes means the step was too big -- back out, find a smaller
  one; the green bar keeps you on course. Ch.1: seconds or minutes to make a primitive behaviour work, then refactor up
  to the sophistication needed.
- Next test (practice in worked examples, not a rule): simplest case first; one new scenario per failing test; a
  smaller failing test against a collaborator first when it lacks a capability; simpler tests before richer ones.

## 5. Contradicts or complements TPP

- Complements: lowest-step-first in stopping points and growth orders; simpler structure first; small steps with the
  red bar as a timer; in the Decorator example the special case is test-driven into the class behind a flag and moved
  to a pattern only when a second case appears and code spreads (specific first, general under pressure, generalizing
  in refactor).
- Tension: green allows any quick code, not the simplest transformation; some greens jump to fairly general code (one
  test drives a loop up a parent chain); tests that pass at once are kept as confirmation, whereas under TPP they drive
  nothing; nothing ranks green moves.
- Oracle's inference for the Core Value: put "simplest transformation that passes the failing test" in green and leave
  moving to, towards or away from patterns to `tddux-refactor`.

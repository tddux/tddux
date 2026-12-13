# Core Value draft (v0.1.2)

Draft for Lars's decision (SUMMARY Q5). Lars 2026-12-13: "Use the oracle reviewer to align with Robert C. Martin on
TDD GREEN and TPP".

## Current Core Value (tddux 0.1.1)

`tddux-tpp` makes the failing test pass during red-green-refactor TDD: it applies the next code transformation by TPP
priority order -- the simplest transformation that passes the failing test -- and runs the tests.

## Proposed Core Value

The green step makes the failing test pass with the smallest change, a hard-coded result included, and runs the
tests. It picks the
move by confidence: Obvious Implementation, Fake It or Triangulate. When a failing test forces code from specific to
general, `tddux-tpp` applies the simplest transformation in TPP priority order. Generalizing while the same tests stay
green is refactoring, not green.

## Martin-aligned alternative (after the oracle-reviewer's TPP-post findings)

The green step makes the failing test pass with the highest-priority transformation that passes it -- returning a
constant counts -- and runs the tests. Every green move is such a behaviour-changing transformation; Fake It,
Triangulate and Obvious Implementation are ways of applying them, not alternatives. The priority order is rough, and
when only a low-priority transformation would pass, the step backs out and a simpler test comes first. Cleaning up
while the same tests stay green is refactoring, not green.

## Martin-aligned alternative, revised after Martin's blog (recommended)

The green step makes the failing test pass and runs the tests. Every behaviour change it makes is a transformation:
the highest-priority one that passes the test, returning a constant included. Each one makes the code more general,
never a branch that recognizes the failing test's own input. Fake It, Triangulate and Obvious
Implementation are tddux's names for ways of applying transformations. The priority order is rough and may vary by
language. When only a low-priority transformation would pass, the step first looks for a simpler test, and applies
the low-priority transformation only when no simpler test exists. Cleaning up with behaviour unchanged is
refactoring, not green.

Open for Lars: Martin also makes preparatory refactorings on a failing test inside green, as routine (TPP post loop
variant; Flash - TPP). The shipped skills forbid refactoring on a red bar and set the test aside instead (PREP route).

## Claims about Martin's position the draft relies on

1. Green adds only the production code the one failing test needs.
2. TPP transformations are behaviour-changing moves made to pass a failing test, the counterpart of refactorings,
   which keep behaviour the same.
3. Each new, more specific test drives the code to become more general; a green change never adds a branch that
   recognizes the failing test's own input (Martin, Dijkstra's Algorithm, 2016-10-26; As the tests get more specific
   the code gets more generic, 2009-08-06; Test Contra-variance, 2017-10-03).
6. When no trivial change would pass the test, a simpler test comes first (Martin, Symmetry Breaking, 2017-03-07,
   stated with no exception; the fallback when no simpler test exists comes from the TPP post).
4. Among the transformations that would pass the test, the simplest (highest-priority) one is preferred; Martin
   offers the order as rough and tentative.
5. Cleaning up with behaviour unchanged belongs to the refactor step (Martin's Cycles of TDD 2014 and Test First 2013
   posts; Clean Code Ch.14). Generalizing is a transformation, not a refactoring, even with all tests passing (TPP
   post; Fib. The T-P Premise 2011).

## Review log

- 2026-12-13, oracle-reviewer over Clean Code (Ch.9, 12, 14, 17), verdict revise: claims 1 and 5 and the refactoring
  half of claim 2 match Martin; the TPP halves of claims 2-4 are not checkable in this book; Beck's strategies are not
  misattributed. Fixed: claim 1 reworded away from the source's sentence shape; "honest" replaced by an explicit
  allowance for a hard-coded result (Fake It). Open: TPP claims against Martin's TPP post
  (.oracle/triage/fake-it/fi-ucb-tpp.md), review resumed.
- 2026-12-13, oracle-reviewer over Martin's TPP post, verdict revise: claims 2, 3, 4 match (claim 4 needs Martin's
  caveat that the order is rough). The Proposed paragraph drifts from Martin: he has one green mechanism (every
  passing behaviour change is a transformation chosen by priority, a Fake It constant included), not strategies picked
  by confidence with TPP as a conditional add-on; his word-wrap impasse shows a confident move can be a low-priority
  one. Missing: his exit (back up and pose a simpler test). Ambiguities for Lars: priority also guides choosing the
  next test (red); Martin does preparatory refactorings while a test still fails. The Martin-aligned alternative
  above applies the six directives. Not read: Martin's companion TPP posts (sorting, Fibonacci).
- 2026-12-13, oracle-reviewer over .oracle/martin-blog/ (27 posts, 2005-2017; read in full: the TPP posts except the
  image-only sorting post, Flash - TPP, Three Laws, Cycles of TDD, Test First, Pragmatics of TDD, TDD Triage, the
  Bowling and Prime Factors katas, Refactoring Paralysis, Just 10 Minutes without a Test, When TDD doesn't work):
  the Proposed paragraph drifts (confidence selector, conditional TPP, generalizing-on-green called refactoring);
  the Martin-aligned alternative is closer, with two fixes applied in the revised paragraph: every behaviour change
  (not every move) is a transformation, and backing out is conditional on a simpler test existing. Claim 5 limited to
  cleanup. Ambiguities for Lars: priority in choosing the next test (red); transformations applied with all tests
  passing (Fib, performance); refactoring on a red bar (routine in his TPP posts; his Bowling kata readers report
  him backing a test out before a larger refactoring, slides unverified).
- 2026-12-13, oracle-reviewer over the 50 new martin-blog posts (about 30 read in full), verdict revise, applied: the
  generality constraint (no branch recognizing the test's input; Dijkstra's Algorithm 2016-10-26) added to the
  paragraph and claim 3; Symmetry Breaking (2017-03-07) cited for the simpler-test rule (claim 6). No stated Martin
  rule on refactoring on a red bar (Test Contra-variance 2017 leans against it; Dijkstra's Algorithm shows test-side
  reshaping on red without comment), on changes with all tests green (Dijkstra's Algorithm adds untested speed-ups),
  or on choosing the next test by priority (he chooses by simplicity, consistent with priority, never named).
- 2026-12-13, oracle-reviewer over Transformation Priority and Sorting (comic text transcribed by Lars, not proofread
  against the images): no defects; the paragraph, the generality constraint and claims 2-4 match. Priority picks how
  each failing test is passed (and so the algorithm), not the order of tests, which is fixed up front. "Blocked" only on
  one choice for Lars: Martin's second exit -- rewind to the test where a low-priority move was taken and pass it again
  with a higher-priority transformation, same test. Nothing on refactoring on a red bar.

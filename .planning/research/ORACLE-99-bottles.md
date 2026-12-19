# Oracle answer: 99 Bottles of OOP on the green step

Source: the `oracle` agent over `.oracle/99-bottles-2e-js/` (Metz, Owen and Stankus, *99 Bottles of OOP*, 2nd ed,
JavaScript; own words, DST-04), 2026-12-13, for milestone v0.1.2. Lars 2026-12-13: "the oracle is the most important
researcher and the most authorative source". Read in full: Ch.1, 2, 3, 4, 6, 8, 9. Not read: Ch.5, Ch.7, front and
back matter.

## 1. Getting to green and judging a green

- Ch.2: red, green with simple code, refactor while green; getting to green fast matters most at first (Beck's view);
  green proves understanding so far.
- Ch.2: when a test fails because called code is missing, write only enough to change the error message; once it fails
  on the assertion, copying in the expected value is an acceptable first pass.
- Ch.2 two hats: writing tests, hold the whole plan; writing code, act as if you know only what the tests demand.
- Ch.2 Green Bar Patterns, named as Beck's: Fake It (the default habit), Obvious Implementation (only for very small
  leaps you are sure of; a wrong guess costs later), Triangulate. (This partly fills the gap left by the missing
  *TDD by Example* text in `ORACLE-beck-written.md`.)
- Shameless Green (Ch.1, Ch.2): triangulation extended from tests to code -- gather concrete examples in the code until
  the abstraction shows; green fast, understandability over changeability.
- Judging a green: value/cost questions (cost to write, to understand, to change); domain questions (are the variants,
  their likenesses and differences, and the sequencing rule visible?); metrics (lines, cyclomatic complexity, ABC) to
  compare candidates, not as final word -- on a tie the shorter candidate lost for hiding an unnamed concept; a
  switch over an if/else chain when all conditions are same-kind equality checks; a shorter passing green was rejected
  for misrepresenting the domain (Ch.6).

## 2. Deliberate duplication; when to abstract

- Temporary duplication is cheaper than a wrong abstraction; DRY waits until justified (Ch.1, Ch.2).
- Before removing duplication (Ch.2): does it hurt understanding? what does waiting cost? how soon will more
  information arrive (often one test away)?
- Abstract when many examples clearly point the same way; with two examples and confusing code, write the special case
  out (Ch.2). Code grows more generic as tests grow more specific.
- Useful duplication adds new information; re-copying an existing example hides responsibility -- delegate to the code
  that owns the behaviour (Ch.2).
- Tests hold concrete examples; hard-code expected output, never generate it; DRY matters less in tests (Ch.2).

## 3. Greens that are not a generalization of data or control flow

- Changing an existing condition or a requirement that needs the design opened (Ch.3, Ch.6): adding another branch is
  shown as the wrong move. Open/Closed flow: is the code open to the requirement? yes -> write the new code; no -> do
  you know how to open it? yes -> refactor first, then add; no -> remove smells one at a time, easiest first, until a
  path to openness appears. Never move code and add features in the same step. Do not invent requirements (Ch.3).
  Once open, back to TDD (Ch.6): make it fail by changing the expected output of an existing test, add a variant
  class, register it in the factory. Beck's make-the-change-easy, then make-the-easy-change. A direct edit would also
  have met the requirement; openness was a choice.
- Collaborator (Ch.8): sketch a throwaway conditional to reveal the smells; Extract Class by recipe and inject it
  (dependency inversion): identify what varies, name it, extract, inject, forward. The requirement is then met by a
  new object playing the same role. A recipe-extracted class need not be test-first but needs its own tests later; if
  it needs many changes, test-drive it from scratch.
- Data-shaped (Ch.6, Ch.9, Ch.2): a Data Clump is a missing concept; hard-coded values become injected parameters when
  simple tests force it; a second example drives a range method into a loop delegating to the single-item method.
- Ties: compare metrics, then prefer the version that hides no unnamed concept (Ch.2); try competing recipes
  experimentally, keep one or revert all (Ch.6); in the Flocking Rules pick the most alike cases, usually starting from
  the default branch (Ch.3, Ch.4); naming strategies: brief fixed thought, an obvious placeholder, or ask a colleague
  (Ch.4).

## 4. When green is done; changing expectations

- First green is done when every distinct variant has a test and passing code; then ship or refactor (Ch.2).
- A new requirement licenses refactoring; refactoring for looks has an opportunity cost (Ch.3; Ch.8 calls it judgment).
- Code without a test, or a test coupled to implementation, is a gap to close first; fix with a whole-output test
  against a hard-coded value (Ch.2).
- A changed requirement's red step edits the expected text of an existing whole-output test (Ch.6).
- Never change tests while refactoring; if a behaviour-preserving change breaks tests, the tests check how not what --
  fix them first (Ch.3).
- Later test work (Ch.9): move tests to the owning class (copy, adapt, delete), rename to tell the domain story, add
  tests for new special cases, simple fakes for injected collaborators, delete redundant tests, verify every role
  player (fakes included) honours the role.

## 5. Boundaries

- Refactoring changes structure only, only on green (Ch.3): one line, later one undoable change, at a time; run tests
  after each; on red undo and try better; bigger steps once familiar (Ch.4, Ch.8).
- The Flocking Rules are refactoring, not green: applied to Shameless Green when a requirement arrives -- most alike
  cases, smallest difference, simplest change to remove it; each change staged parse -> run -> use -> delete unused.
- Horizontal: in Ch.2 the path to green covers every kind of case before any DRY side-trip; in Ch.3/4 horizontal
  refactoring finishes the current make-alike job first. Adding a not-yet-executed branch during a refactor is a
  small open/closed step, still green.
- Green/red: the next test is the simplest, most useful one proving the code wrong; steps that only change the error
  message count as getting to green (Ch.2); after refactoring to openness, return to TDD with a failing test (Ch.6);
  an unchanged failure message after adding code means the code is not reached.

## 6. One skill or several

- One small toolkit for green: the three Green Bar Patterns plus Shameless Green's judgment on generalizing versus
  tolerating duplication, governed by one set of quality criteria (understandability first, then domain questions and
  metrics). Next-move choice is practised judgment; when unsure, run cheap reversible experiments.
- For a changed requirement: is the code open? if not, refactor until it is; then red, then the easy green.
- Oracle's inference: supports routing an "is it open?" gate before green with a hand-off to refactoring; does not
  support splitting the green choice into specialisms; a green skill beside a TPP skill that runs the open/closed
  check first fits, and so would one that replaces it. No transformation ordering and no mention of TPP in the
  chapters read.

## Confidence

Most: the open/closed flow and refactor-first; Flocking Rules are refactoring; Shameless Green's duplication rules;
the three Green Bar Patterns with Obvious Implementation limited to small leaps; changed requirements made red by
editing existing expected output; tests never change during a refactor. Least: unread Ch.5 and Ch.7; TPP's absence
from the whole book; the section 6 routing inference. Self-rated 85/100.

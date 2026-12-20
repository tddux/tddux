# Oracle answer: Kent Beck's written content on the green step

Source: the `oracle` agent over `.oracle/written-content/` (own words, DST-04), 2026-12-13, for milestone v0.1.2.
Lars 2026-12-13: "the oracle is the most important researcher and the most authorative source".

**Gap:** the store holds no text of *Test-Driven Development: By Example*, only a two-sentence summary. Its named green
strategies (Fake It, Obvious Implementation, Triangulate, One to Many) cannot be confirmed from the oracle. There are
no triangulation essays in the store either. Everything below is from Beck's free essays, read in full.

## 1. Strategies from red to green

- Hard-code, then generalize (Why TDD Doesn't Lead to Dumb Code, 2025): first test passes with a constant; second with
  a special-case condition and another constant (picked from "a couple of options", no rule); then tiny generalizing
  steps (constant -> expression -> parameter -> recursive call) with tests passing throughout. No technique name.
  Carrying special cases for a long time is fine until the generalization is visible; boredom stops endless special
  cases.
- Leap versus succession (First One, Then Many): leap to the general design when you know what the general case must
  do; succession (one-element design first, then to many in safe steps) when working deliberately, when "many" is
  not yet defined, or uncertain or far off. Its one-to-many template: plural interface over the single item, parallel
  plural representation, set both everywhere, switch references. Skipping template steps made work slower. Whether
  this is the book's One to Many cannot be confirmed.
- Four ways to introduce change (To Design or Not To Design?): leap, parallel, stepping stone, simplification (named
  only); parallels explained briefly in Empirical Software Design Q/A.
- Stepping down when stuck (TDD is Not Hill Climbing; TDD's Missing Skill: Behavioral Composition): break the behaviour
  smaller or try a smaller test; back up and reorder tests or refactorings; accept two broken tests for a while; take a
  larger test that stays red longer. Canon TDD: if a discovered test invalidates the work, consider starting over with
  a different test order.

## 2. Relations; anything like TPP

- Choices are judgment calls by knowledge and confidence; no strategy is made the general method.
- Nothing ranks code changes by simplicity. The factorial sequence (constant, condition, expression, variable,
  recursion) looks like TPP but is framed as spotting hidden structure, with no priority order. Beck wishes for a
  taxonomy of design successions and a list of expert composition moves; he says none exists yet.

## 3. Greens that are not a generalization of data or control flow

- Error paths: only as test-list items (timeout, missing key, popping an empty stack); a defect fix by cloning a test,
  red, tiny fix (To Test or Not To Test); a throwing guard as a temporary safety measure (First One, Then Many). No
  error-path green technique.
- Changing an existing condition: not covered.
- Collaborator or seam, design side only: pass a more abstract parameter so a test can substitute an impostor, old
  constructor delegating, or more concrete values when tests need less flexibility (Abstract vs. Concrete Parameters);
  write the interface you wish for, implement by calling old code, inline later -- labelled a tidying (Tidying: New
  Interface, Old Implementation).
- Reuse: only that pass-through idea.
- Data or configuration: not covered ("move code to or from data" is only a catalogue entry).
- First test needing a whole component: a TDD test may sit high, especially at the start of a new part, with a simple
  first implementation refined later (Testing Dichotomies); start with a system-level test, add low-level tests under
  it (Where, Oh Where to Test?); one variant keeps code inline in the tests for the first few cases (Stretching Your
  TDD Skills); stubs so a test compiles, bodies filled in the debugger (TDD is Kanban for Code; In-situ Coding).
- Ties between equally small candidates: not covered (one of "a couple of options", no rule).

## 4. When green is done

- The new test and all earlier tests pass; tick the item off the list (Canon TDD); earlier tests passing shows no
  collateral damage (kanban essay).
- No faking: never delete assertions, never paste computed actuals into expected values (Canon TDD); hand-derived
  expected values are an independent check (Snapshot Testing).
- Mess may stay: refactoring optional, duplication a hint not a command (Canon TDD); special cases may stay (Dumb
  Code).
- Earlier tests' expectations: Canon TDD silent; each new test breaking earlier ones signalled tests at the wrong level
  (Where, Oh Where to Test?); later examples may change the interface and earlier tests (Refactoring by Example); a
  temporary second red is tolerable (Hill Climbing).
- Formatting and lint: not covered.

## 5. Boundaries

- Green/refactor: no refactoring while making the test pass ("two hats", Canon TDD); implementation design belongs to
  refactor; do not over-refactor or abstract early.
- Preparatory refactor between red and green: TDD is Kanban for Code lists "refactor, if necessary, to prepare for the
  implementation" after the failing test and before the logic change. Tidy First's tidy-before order and TDD's
  refactor-last order conflict; use judgment (Empirical Software Design Q/A). Tidy only what the next behaviour change
  needs (Tidying Versus Sooner).
- Interface decisions happen while writing the test; implementation design after red and again in refactor (Canon
  TDD; Testing Dichotomies; TDD Isn't Design).
- Green/red: a test discovered during green goes on the list, not worked on then; a test too big to pass leads to
  breakdown, a smaller test, or backing up; code can inspire the next test.

## 6. One skill or several

- Not answered directly. Beck treats picking the next test and decomposing behaviour as experience skills, and wants
  catalogues of named moves that become fast and safe with practice: a repertoire of named moves chosen by judgment
  inside one green activity.
- He separates three steps: preparatory structure change (before the logic change), the logic change (green), and
  clean-up (refactor) -- an argument for routing them to different places.
- Behavioural composition is a skill distinct from coding, on the red side.
- Oracle's inference: the sources favour one green activity drawing on several named moves, with structural prep
  handed to refactor; they give no basis for making TPP the umbrella.

## Confidence

Most: Canon TDD's green requirements; the preparatory refactor in the kanban essay; leap versus succession; the
getting-unstuck options; hard-code then generalize; no simplicity ranking in the store. Least: anything about the
book's named strategies (text absent); whether the factorial steps are green or refactor; changed expectations of
earlier tests (indirect). Self-rated 55/100: high for the essays, low for what only the book settles. Not read: 11 of
47 files (short design and tooling essays judged off-topic from titles).

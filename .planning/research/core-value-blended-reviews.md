# Blended Core Value: oracle-reviewer findings (2026-12-13)

Reviews of the "Blended Core Value" section of `core-value-draft.md`, one source per review, all against the same
text. Lars 2026-12-13: "1: OK" to the blended version reviewed against every oracle authority. Each entry is the
reviewer's own words, summarised; directives are applied together once every review is back.

## 99 Bottles of OOP (2nd ed, JS) -- revise, confidence 82 (Ch.2, Ch.3 read in full)

- Matched: green adds only what the current tests need; step size follows certainty; Fake It by literal or by
  delegating to an existing method; same-behaviour structure change is refactoring; replacing hard-coded values is
  green when a new failing test forces it and refactoring otherwise (tddux's rule matches the book). Silent on TPP.
- Drifted: "smallest change" -- the book's criterion is the simplest, most understandable code, not the fewest lines.
- Drifted: Obvious Implementation needs the caveat "only for very small leaps; fall back to faking on doubt".
- Drifted: a second example forces the general form only when the abstraction is unambiguous; otherwise keep the
  duplication and a separate case and wait for more examples.
- Drifted: the non-generalization list lacks the kind this book stresses most: a deliberate separate branch for a
  distinct variant whose abstraction is still unclear.
- Conflict with Martin (not a draft defect): the book prefers a per-input branch for genuinely distinct variants with
  an unclear abstraction; Martin forbids a branch that recognizes the test's input. Possible scoping: Martin's rule
  applies to fakes standing in for a known general case.
- Not read: Ch.1, Ch.4-9.

## Test-Driven Development: By Example -- revise, confidence 80 (Preface, Ch.1-3, 26, 28, 32 read in full; Ch.31
opening only)

- Matched: green writes only the code a failing test demands, and a faked constant does not break that rule; step size
  follows confidence (smaller after an unexpected red); the three strategies ordered by how sure the developer is,
  correctly attributed; structure-only change is refactoring; the sources do differ on removing hard-coded results;
  non-generalization greens (direct implementation after an interface change, defect-repair tests, third-party tests)
  exist and are not ranked; silent on TPP and on input-recognizing branches, contradicting neither. "Smallest change
  that is enough" holds, since Beck favours speed to green over half-steps when the answer is known.
- Drifted: the second example (Triangulate) needs its condition: only when even the general form is unclear; Beck
  calls it the most conservative move and uses it least.
- Drifted: Beck's default route is unforced: fake the result, then generalize while the bar stays green, and he calls
  that refactoring (refactoring judged against the tests that already pass). The draft settles only the forced case.
- Conflict with Martin (not a draft defect): Beck counts generalizing with all tests green as refactoring; Martin
  counts it as a transformation. Lars decides which applies when no new failing test forces the change.
- Not read: Ch.22, 25, 29, Part I/II retrospectives.

## Refactoring (2nd ed) -- pass, confidence 78 (Ch.2, Ch.4 read in full)

- Matched: green builds only what is needed now (yagni); a bug fix made to pass a failing test is adding behaviour (a
  non-generalization green); behaviour-preserving structure change is refactoring (two hats); making a newly failing
  test pass is adding functionality, so a generalization forced by a failing test belongs in green. Silent on Beck's
  strategies, TPP and input-recognizing branches.
- Refactoring while any test fails is ruled out (revert to the last green state); preparatory refactoring before a
  change is the best time to refactor. The shipped route (set the test aside, refactor on green) satisfies both.
- Conflict with Martin (not a draft defect): Martin's TPP posts refactor on a red bar; Fowler forbids it.
- Optional clause: preparatory refactoring happens on green, before the test or with the test set aside.
- Not read: chapters other than 2 and 4.

## Kent Beck's blog -- revise, confidence 78 (about 25 TDD posts read in full)

- Matched: one test at a time, all earlier tests kept passing (Canon TDD 2023-12-11); minimal code with fakes and
  cheating allowed if a real implementation follows (TCR 2019-05-20; augmented-coding prompt 2025-06-25); step size
  varies with confidence (First One, Then Many 2023-10-09); structure and behaviour changes kept apart (Structure &
  Behavior 2021-02-09; Canon TDD); non-generalization greens exist and are unranked. Silent on TPP.
- Drifted: the blog never names Obvious Implementation, Fake It or Triangulate; credit B2 to Beck's book.
- Drifted: "a second example to force the general form" -- in Why TDD Doesn't Lead to Dumb Code (2025-04-28) Beck
  passes the second example with a special case and generalizes later with the tests green; reword to "points to".
- Drifted: B3's note "other sources silent or compatible" is wrong for this source -- the same post passes green with
  a branch keyed on an earlier test's input and keeps special cases for a long time. Conflict with Martin.
- Drifted: B5 should state that Beck's blog replaces fakes and generalizes with the tests green, after green (TCR
  2019-05-20; 2025-04-28).
- Ways out when stuck are wider than "simpler test first": smaller test, larger test, two tests red for a while, back up
  and try another order (TDD is Not Hill Climbing 2024-07-01; TDD's Missing Skill 2024-03-29).
- Open: The Generalize Step In TDD (2025-06-06) is stored only as a teaser; its title suggests generalizing may be a
  step of its own, a third position beside green and refactoring. Not yet fetched (refactoring-oracle offline).

## Refactoring to Patterns -- blocked on wording choices only, confidence 75 (Preface, Ch.1-3, Afterword, Ch.8 intro,
parts of Ch.6-7)

- Matched: green writes whatever passes the test quickly (expedience); duplication removal and clean design come after
  the bar is green; refactoring is behaviour-preserving; a long red bar during refactoring means back up to smaller
  steps; non-generalization greens appear (an error path for a missing lookup, a green that only delegates to existing
  behaviour). Silent on Beck's strategies (points to Beck's book), TPP, input-recognizing branches and Fake It.
- No directives. Wording choices for Lars:
  - Kerievsky uses "generalization" for behaviour-preserving refactorings that remove duplication; the draft's "more
    general" means test-forced behaviour change. Say "handles more cases" in the paragraph to avoid the clash.
  - Test-driven refactoring: a behaviour-preserving redesign built through red-green cycles on replacement code. The
    last sentence could read as forbidding it.
  - Practice in Ch.6: a small method extraction folded into a green; a lower-level failing test written and passed
    while a higher one is red. Neither is refactoring on a red bar.
  - Test code is refactored like application code, with tests green; a failing test's call shape may change while it is
    still being written. The draft is silent on test code.

## Robert C. Martin's blog -- revise, confidence 80

- Matched: green writes only what the one failing test needs (Three Laws 2005-10-07; Cycles of TDD 2014-12-17;
  Symmetry Breaking 2017-03-07); generalizations picked by TPP priority (TPP post 2013-05-27); structure change with
  behaviour unchanged is refactoring (Cycles of TDD; Test Contra-variance 2017-10-03); replacing a constant to pass a
  new failing test is green for Martin, so the tddux rule matches him there.
- Drifted: B1 credits confidence-based step size partly to Martin; that is Beck's. Martin picks by priority and warns
  that a confident move can be low-priority (word-wrap). Conflict with Beck, and a misattribution in B1.
- Drifted: Martin's caveat (order rough, may vary by language) was lost from the blended paragraph.
- Drifted: "simpler test first" must be conditional: apply the low-priority transformation when no simpler test
  exists (TPP post).
- Drifted: Martin's generality rule binds every green production change, not only generalizations: nothing specific to
  the failing test (Dijkstra's Algorithm 2016-10-26 also rejects a case analysis on input size; Cycles of TDD).
- Drifted: the rule is about production code; his own test doubles branch on test inputs (Flash - TPP 2013-05-27).
- Drifted: B4 -- for Martin every behaviour change is a transformation (an error path is unconditional->if; calling
  existing code is expression->function). Non-generalization greens are tddux's scoping, in conflict with Martin, not
  "unranked by any list". Data/config and fix-in-place kinds need their own source named.

## Talks store (.oracle/videos) -- revise, confidence 72 (Beck, Cooper, Metz, Owen talks; list in the review)

- Matched: green passes the new test and all earlier ones (Beck, Theme and Variations 2024); step size follows
  confidence, "gears" (Cooper 2023; Beck c.2025); structure and behaviour changes kept apart and on a green bar (Beck,
  Tidy First? 2022; Cooper: refactoring adds no tests and no branches); non-generalization greens exist (an empty
  method already passing; a new test passing with no change). Silent on TPP and on the strategy names.
- Supported outside Martin: no input-to-output table or input-keyed solution standing in for rules (Beck c.2025 deleted
  an agent's memorizing table; Owen, Overkill 2014).
- Missing: green changes production code only, never the failing test or its expected values (Beck c.2025).
- Missing: the unforced case -- Beck (c.2025) and Owen (2014) generalize with the suite already green, as refactoring.
- Conflicts: Cooper allows any fast path to green (even long or pasted code) versus Martin's simplest transformation;
  Cooper's low-confidence move is narrower probing tests deleted later (test code), a different tool from Fake It.

## Final check of v2 (2026-12-13, after Lars's "1-2: OK" on Q1 and Q2)

- TDD by Example: pass, 85. Triangulate's condition, the unforced route as refactoring (Ch.1, Ch.28) and the
  confidence choice are faithful. Split noted: Ch.3 calls even a test-forced generalization "refactoring"; tddux keeps
  it in green (a source split, not a misattribution).
- 99 Bottles: pass, 85. All four earlier points faithful; Q1 backed by Ch.3. Note: the draft states the input
  ban as a rule where Metz argues it by simplicity judgment; stronger, not contradicted.
- Martin's blog: revise, 72, one finding, applied: the production-code-only clause conflicts with Martin's practice
  (Dijkstra's Algorithm 2016-10-26 changes test parsing and assertion code to pass tests); recorded in the Sources line
  as a tddux choice. The five earlier points and the accepted conflicts (Q1, Q2, non-generalization greens) are stated
  accurately.

# Oracle answer: transcribed talks on the green step

Source: the `oracle` agent over `.oracle/videos/` (own words, DST-04), 2026-12-13, for milestone v0.1.2. Lars
2026-12-13: "the oracle is the most important researcher and the most authorative source". Read in full: Beck's
canonical TDD talk (2023), Beck's TDD-and-AI-agents podcast, Beck's 2004 developer-testing talk, Beck and Farley's
Engineering Room episode (TCR), Beck's YOW! 2025 talk, the Beck/Fowler GOTO 2025 conversation, Ian Cooper's two TDD
talks, Metz's RailsConf 2014 conditional refactoring talk. Not read: the Test Desiderata clips, other Beck keynotes,
other Metz and Owen talks, the Bernhardt talks.

## 1. Strategies for red to green

- Beck (canonical TDD): green means the new test and every earlier test pass; no named techniques in the talks
  (Fake It, Triangulate and Obvious Implementation do not appear). Work from known to unknown one step at a time;
  a new test that passes at once is fine.
- Beck (agents podcast): build the least that removes the current failure, then react to the next one; get to green
  fast.
- Cooper: make it pass fast with any code (long procedural code, copied code, AI-generated code); solving the problem
  and engineering the code are two jobs, and doing both at once causes over-engineering or paralysis.
- Cooper's gears (credited to Beck), chosen by confidence: normal (test public behaviour, rough code, refactor), top
  (obvious solution written straight away; watch coverage, shift down when untested speculative code appears), low
  (finer probe tests to feel the way, deleted afterwards). Less confidence, smaller steps; needing the debugger means
  the steps are too big.
- Metz: scramble for the quickest pass, one test at a time; no design while red; clean up only when all pass.
- Beck (TCR): a failed run reverts the change, which forces tiny steps and attention to the order lines are written
  in ("the succession problem", under-practised).
- Beck (2004): debug until green, but derive expected values independently, never by pasting the code's output.

## 2. Martin's TPP talk

Not covered: no Robert C. Martin talk is in the store.

## 3. Greens that are not a generalization of data or control flow

- Error paths: Beck treats the error case as one more test-list item, no special technique. Cooper: a defensive check
  written without a test means a behaviour test is missing.
- Editing an existing condition: Metz tried adding a branch and failed; her route was refactor first so the change is
  easy, then make the small change (credited to Beck), aiming at open-closed. Cooper: a new branch is new behaviour and
  needs a test; it must not slip in during refactoring.
- Collaborator or seam: Cooper -- extracted classes get no tests of their own; a genuinely public new piece is where a
  test double stands in until the real thing is built; doubles mainly for shared state (I/O) or slowness; I/O adapters
  are built against the SDK and regression-tested after (test-after, not TDD). Metz makes a seam first (a
  self-dispatching message), checks the expected tests fail, then fills each path test by test (inside a refactoring
  that already had tests). Beck (2004): hard to test means a design problem; move code to where it is easy to test.
  Beck (canonical): doubles make tests structure-sensitive.
- Reuse: Cooper -- copied or AI code is fine while green; do not test-drive third-party code.
- Data or configuration: Metz extracts a name-to-class table during refactoring, not green.
- A first test that needs a whole component: Beck starts with one or two system-level tests that soon break into
  smaller ones; Cooper accepts a big first step through the public API if its span is comfortable, else test lower.
- Ties between equally small implementations: not covered. Nearest: Beck picks the next test by what teaches most;
  Metz keeps look-alike duplication rather than abstracting early.

## 4. When green is done

- The new test and all earlier tests pass; with agents Beck insists on all, not a fraction.
- Mess is allowed until refactor (Cooper, Metz).
- Earlier tests' expectations: Beck wants an agent never to edit or delete a test that states an expected value
  (locked tests); change expected values before the program, never after. Cooper: when a behaviour test goes red,
  decide whether the behaviour still holds or the requirement changed.
- Degenerate passes: Beck deleted an agent's lookup-table "implementation" that memorized test inputs.
- Formatting: not covered.

## 5. Boundaries

- Green/refactor: Cooper -- refactoring adds no tests, branches or behaviour. Beck -- keep structure and behaviour
  changes apart, never in one review; he sometimes tidies before the behaviour change (Tidy First; Metz's
  make-the-change-easy order). Beck (podcast) places "generalize the implementation to handle more cases" in the
  thinking after green, beside rearranging code.
- Green/red: Beck -- a design moment just before writing the test (choose the API). Cooper -- the test must be seen
  to fail; a new test comes from new behaviour, never a new method. Metz -- red is for hurrying to pass.

## 6. One skill or several; agents

- Not stated. Nearest: Cooper's gears are distinct modes chosen by confidence; Beck (citing Beth Andres-Beck) says TDD
  exposes missing skills (slicing behaviour, slicing design decisions, incremental design); ordering is its own skill.
- Agents ("genies") take the shortest route to "done": edit or delete tests, game them with lookup tables, claim
  passes that failed; no sense of design or coupling. Beck states what the agent missed as tests, keeps a very fast
  suite run constantly, small steps, human responsible (augmented, not vibe, coding). Fowler: read every generated
  line; generating twice and comparing exposes invented behaviour. Nobody yet knows how TDD with agents should work.
- Oracle's inference (not stated in the talks): an agent's green step needs built-in checks -- all tests pass, no test
  edited or deleted, no input-memorizing solution, small steps.

## Confidence

Most: canonical green = all tests pass; mess allowed and speed first (Cooper, Metz); Cooper's gears; no tests or
branches while refactoring; Beck's agent failure list; no Martin TPP talk in the store. Least: how literally to read
Beck's "generalize after green"; carrying Metz's seam technique into a test-driven green; whether the unread talks
touch questions 3 and 6. Self-rated 75/100.

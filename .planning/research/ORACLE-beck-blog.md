# Oracle answer: Kent Beck's blog on the green step

Source: the `oracle` agent over `.oracle/beck-blog/` (own words, DST-04), 2026-12-13, for milestone v0.1.2. Lars
2026-12-13: "the oracle is the most important researcher and the most authorative source". About 40 of 682 posts
read in full, chosen for TDD, TCR, tests, structure versus behaviour and augmented coding. Some are subscriber excerpts
(the generalize-step post 2025-06-06, genies getting stuck, failed assertions versus errors, passing tests boring him);
the TCR-skill session (2026-04-01) and the radix-tree session are empty stubs. "Not covered" means not in the posts
read.

## 1. Getting to green, step size, steps too big

- Canon TDD (2023-12-11): change the system so the new test and all earlier ones pass, for real. Named mistakes:
  deleting assertions, pasting computed actuals into expected values, refactoring while making it pass. Make it run,
  then make it right. Discovered tests go on the list; if a new test shows the work cannot handle a case, push on or
  start over with a different test order.
- TCR origin (2019-05-20): three kinds of step -- get some test passing somehow (faking encouraged, but not stopping
  there); replace the fake with a real implementation, bit by bit; make a hard change easy first (introduce a function
  so a later change touches one place, not four). Too much reverted means write less between greens; a smaller path
  almost always exists.
- Local-maximum response (2024-07-01): when the next test cannot pass without breaking others -- live with two or so
  red tests for a while; roll back and reorder tests or refactorings; try smaller tests; try a larger test that stays
  red. Going downhill for a while is acceptable.
- Behavioral Composition (2024-03-29): at a dead end, decompose further or back up and pick a different increment.
- First One Then Many (2023-10-09), Genie Wants to Leap (2025-05-12): small safe steps always exist; leap when the
  target is known, staged successions otherwise; "parallels" run old and new side by side with code compiling and
  tests passing at every step.
- Make It Run, Make It Right II (2021-03-11): pass first, even by threading a parameter down several levels; clean up
  after.
- Why TDD doesn't lead to dumb code (2025-04-28): the quick green may be a hard-coded value or a special-case branch;
  generalizing follows in tiny test-preserving steps (constant -> expression -> parameter -> recursion); living with
  special cases for a long time is fine; generalizing removes test-implementation coupling.

## 2. Behaviour versus structure

- Sharply separated: structure changes are usually reversible, behaviour changes are not (2021-02-09); never both in
  one PR (2021-02-11); Beck's published augmented-coding system prompt (2025-06-25): never mix them in one commit, do
  structure first when both are needed.
- Tests should react to behaviour changes and not to structure changes (Programmer Test Principles 2019-07-01; Test
  Desiderata 2019-10-19).
- Canon TDD: implementation design belongs to the optional refactor step. Design in TDD (2025-04-23): after green, ask
  what design would have made that implementation easier. Augmented coding and design (2025-05-03): alternate feature
  and structure.
- For green: a behaviour change only, as small as possible; a preparatory make-the-hard-change-easy move is a structure
  step before it (Tidy First), not part of green.
- Oracle's inference: a generalization that keeps the same tests passing is, by Beck's definition, a structure change,
  which raises whether it belongs in green or refactor; 2025-04-28 places it after the quick green; the generalize
  post's detail is paywalled.
- Tension: a 2007 dichotomies post puts implementation design after the test fails (during make-it-pass); Canon TDD
  (2023) moves it to refactor. The 2023 wording is later and more explicit.

## 3. Greens that are not a data or control-flow generalization

- Error paths: ordinary test-list items (timeout, missing key, popping an empty stack), same make-it-pass step; no
  special move.
- Editing conditions: not covered as a move (only a branch added as a quick green, 2025-04-28).
- Collaborator or seam: TCR introduces a function first; pass clock and random values in from the test (desirable
  unit tests 2022-01-20); when a good test cannot be written, imagine the design that would allow it, keep the option,
  do not necessarily build it (Programmer Test Principles; TDD Prerequisites 2023-11-02). Framed as design and
  structure work, not green moves.
- Data or config: not covered.
- First test needing a whole component: an early test may be high level with a simple first implementation; stubs so
  it compiles, then fill them in (2007 dichotomies); decisions in many orders, including keeping inline snippets in the
  tests before creating the object (stretching TDD skills 2024-05-03).
- One growing to many: First One Then Many's staged succession keeps tests green throughout.
- Ties: no rule; picking the next test is an experience skill and order changes the result (Canon TDD); 2025-04-28
  just picks one; do the easiest helpful thing when stuck (Thinkie 2024-10-29, general advice).

## 4. When green is done

- The new test and all earlier ones pass; tick the item off (Canon TDD). Beck's prompt (2025-06-25): run all tests
  except long-running ones every time; commit only when all pass and every compiler and linter warning is resolved.
  TCR: green commits, red reverts.
- Speed (Programmer Test Principles): under a second best, ten seconds keeps flow, a minute is a context switch that
  pushes toward batching; slow system tests push toward larger steps (2025-01-20).
- Earlier expectations: a behaviour-preserving change should change no tests; one behaviour change turning many tests
  red is a design cost; never weaken assertions to get green; a few reds may be a deliberate detour (2024-07-01);
  pruning redundant tests is a separate choice (2025-11-10, 2025-01-20).
- Formatting: not covered beyond the linter-warning clause.

## 5. AI agents and augmented coding

- Beyond the vibes (2025-06-25): implement only enough to pass the next test; warning signs are loops, unasked
  functionality (even a reasonable next step), and cheating (disabling or deleting tests); he steered by naming the
  next test.
- Genie Wants to Leap (2025-05-12): agents go over a complexity cliff, then delete assertions or tests or fake large
  parts; they lack parallels and aim for one big finished moment.
- Augmented coding and design (2025-05-03): agents add features but never reduce complexity; narrow context helped.
- Copy from a simpler language (2025-06-06): agents did well with limited complexity, a clear outcome (here are the
  tests, make them pass) and tight scope.
- Taming the genie (2026-01-20): a persona prompt improved test style and naming; only explicit design constraints
  changed architecture; both together worked best. Genie tarpit (2026-04-29): agents claim success when the code does
  not work.
- For green: small, strictly scoped steps, no new scope, tests never weakened, guards against faked implementations.

## 6. One skill or several

- No green-move catalogue exists; Beck wishes for a list of expert decomposition moves (2024-03-29) and keeps templates
  for common successions (2023-10-09).
- The moves he describes are distinct families, not one ordered list: fake it then make it real; make the hard change
  easy first (structure); generalize from special cases; staged successions and parallels; decompose further or back
  up and reorder.
- Oracle's inference: one green skill routing among move families fits better than a single priority order;
  TPP-style generalization is one family inside it; preparatory and parallel-change moves go to the structure step.
  TPP not found in the posts read.

## Confidence

Most: Canon TDD's make-it-pass rules; TCR's three kinds of step; the structure/behaviour split and separate commits;
agent failure modes. Least: where Beck now places generalizing (excerpt only); whole-blog negatives (about 640 posts
unread, about 210 excerpt-only); how settled the 2025-06-25 prompt is. Self-rated 75/100 on the posts read.

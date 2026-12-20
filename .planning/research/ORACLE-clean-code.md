# Oracle answer: Clean Code on the green step

Source: the `oracle` agent over `.oracle/clean-code/` (Robert C. Martin, *Clean Code*; own words, DST-04),
2026-12-13, for milestone v0.1.2. Lars 2026-12-13: "the oracle is the most important researcher and the most
authorative source". Read in full: Ch.1, 7, 8, 9, 12, 14, 17. Not read: Ch.2-6, 10, 11, 13, 15, 16, appendices
(formatting, classes, systems, the SerialDate case study).

## 1. The third law

- Ch.9: write only as much production code as it takes to pass the one failing test; the three laws make a loop of
  about half a minute.
- The book never says what the smallest passing change looks like and has no ranking of code changes: no TPP in the
  chapters read (oracle's inference: TPP came later, so the book cannot settle how to apply it).
- Ch.7 shows a green in practice: a missing-file test; a placeholder return fails because nothing throws; the least
  code that throws is added; narrowing the exception type comes after, as a refactoring.
- Ch.14: when a change breaks a test, getting back to passing comes first.

## 2. Error paths and outside dependencies

- Ch.7 (Feathers): exceptions, not error codes; when code can throw, write the try/catch/finally structure first and
  drive it with tests that force the exception, then fill the handler -- the most direct green advice for error paths
  in the book. Unchecked exceptions with context; exception classes defined by how callers catch them; wrap
  third-party APIs and translate their exceptions (also eases mocking); Special Case objects where code should not
  abort; never return or pass null.
- Ch.8 (Grenning): keep third-party interfaces inside one class or a small family; learning tests against a
  third-party API; boundary tests that use the interface as production does; for code that does not exist yet, write
  the interface you wish you had, test against a fake, add an Adapter later -- a seam (pointer to Feathers).
- Oracle's inference: an error-path or outside-dependency green has its own toolkit (try/catch scaffold, exception
  translation, wrapper or adapter, fake behind an owned interface, Special Case) -- none a small step in the TPP sense.

## 3. Conditions, collaborators, clean tests

- Ch.17 condition heuristics (polymorphism over switch, one switch per selection creating objects, named condition
  functions, no negatives, boundary adjustments in one place) are framed as cleanup, not green moves. Ch.14 removes a
  type-switch chain step by step during refactoring.
- Collaborators: tests push toward small classes, injection and interfaces (Ch.12); fakes behind own interfaces
  (Ch.8); isolating from the OS and mocking time (Ch.9). Adding a collaborator is not presented as a green move in the
  chapters read.
- Ch.9: test code held to production cleanliness; readable, one concept per test, F.I.R.S.T.; a test language grows by
  refactoring.

## 4. When a change is done

- Ch.12: the first and most important simple-design rule is passing all tests; the other three are applied in the
  refactor that follows.
- Ch.17: passing tests is not enough to call a function done -- understand why it works, refactor until obviously
  correct; turning off failing tests is an overridden safety; test every boundary condition; one command runs all
  tests.
- Ch.1: boy-scout rule; code without tests is not clean.
- Ch.9: tests must change as production code evolves; no specific rule for updating a test when behaviour changes on
  purpose.
- Formatting: not covered in the chapters read (Ch.17: one team coding standard).

## 5. Green versus clean (successive refinement)

- Ch.14: working is not finished; rough draft then clean, in tiny steps that keep the system working; stop adding
  features when the mess grows and refactor before going on; new behaviour added test-first only after the structure
  made it cheap; clean right after making the mess.
- Ch.12: after every few lines, check whether the design got worse; clean and rerun.
- Oracle's inference: green and refactor are different phases with different rules, which supports keeping a green
  skill separate from a refactor skill.

## 6. One skill or several

- Not addressed. The book shows the third law as one rule, own technique sets for error paths and boundaries (Ch.7,
  Ch.8), cleanup as a separate phase with its own catalogue, and its heuristics as values, not rules.
- Oracle's inference: one green-step authority under the third law, offering TPP-style steps for computational logic
  plus Ch.7/Ch.8 techniques for error paths and outside dependencies, fits the book better than several specialist
  skills; TPP becomes one strategy inside the green skill. Nothing direct on routing beyond: only passing tests allow
  cleanup, and cleanup keeps them passing.

## Confidence

Most: the three laws and the loop; try/catch first for error paths; learning tests, boundary tests, wished-for
interface with fake and Adapter; draft-then-clean in tiny steps; simple-design rule order; boy-scout rule. Least:
formatting, classes, injection (unread chapters); TPP's absence from the whole book; the section 6 readings.
Self-rated 80/100 for the chapters read.

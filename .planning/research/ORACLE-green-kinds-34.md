# Oracle answers: two moves, a wrong detail, a whole first green (Phase 34)

Source: two `oracle` agents, own words (DST-04), 2026-12-15, for Phase 34's discuss step (Lars, 2026-12-13: "Consult
the oracle on questions in the auto-trap quadrant", "...throughout this milestone").

## TDD by Example (`.oracle/tdd-by-example/`), confidence 78/100

Read this call: Ch.10, 12-15, 18, 25-28, 32. Not opened: Ch.6-9, 16, 19, 23. One Ch.28 passage is garbled in the
conversion.

1. **One red, two production changes (80):** the ideal is never more than one change from green. A test that needs
   several changes at once is the Child Test case: ask why it was too big, set it aside, pass a smaller test, bring
   it back (the author sometimes keeps the big one red for minutes and doubts that habit; about ten minutes of red
   already bothers him). For a change that ripples, two routes: a narrower test then generalize, or follow the
   compiler and make the small edits one at a time with a run between (Ch.13 shows it). Both moves at once only under
   Obvious Implementation confidence. No separate rule for exactly two edits: the book reasons from confidence and
   time on red.
2. **One wrong detail (70):** repeated surprise reds under Obvious Implementation mean smaller steps; the named trap
   is a run of confident in-place fixes that keep failing, typical of off-by-one and sign errors. Single in-place
   fixes appear in the examples when the cause is plain and the fix small; a second confident fix that fails is the
   signal to step down. Silent on whether an in-place fix counts as the retry or a new attempt. The only explicit
   time limit on fix-in-place is at check-in: a few minutes, then start over.
3. **Whole first green (85):** the Starter Test starts with an operation that does almost nothing on trivial inputs;
   a realistic first test makes you solve several problems at once and leaves you too long without feedback. A
   larger first step is fine when you have built the thing before; bootstrapping in big steps failed and the author
   went back to a hard-coded first green. The book does not endorse building a whole slice to pass a first test: it
   changes the first test (degenerate case, or a fake at the outer edge) instead.

## Beck's online writing (`.oracle/beck-blog/`), confidence 65/100

Read about 20 posts (2019-05-20 TCR, 2021-03-02/11 make it run, 2023-12-11 Canon TDD, 2024-03-29, 2024-07-01 and
others); about 660 not read; the 2025-06-06 generalize-step post is a paywalled teaser.

1. **Two changes (70 as stated, 40 for the exact framing):** no post names the case. Easy and sure: one green,
   behaviour only, tidy later. One change really structural or scattered: tidy first on green so the behaviour change
   is one move, or fake then generalize. Stuck, or breaking other tests: back up to an earlier state, smaller tests or
   another order. A run between two edits while the test stays red is not described.
2. **Limits and records (75, 80):** no numeric bound on a green step; signs of confusion mean another approach. Nothing
   on recording a step that took two moves; commits are one logical unit, marked structural or behavioural.
3. **Fix in place (65):** the author leans toward discarding over patching (sunk cost; start over over push on). The
   one explicit allowance (fix a typo spotted while running) is another author's, in an article about TCR.

# The end of a green step

Scope: how tddux-green ends a green step that changed code: the done checks it runs on the change, then the GREEN
line. tddux-red's loop lists these lines in its closing message, and tddux-refactor reads the latest one before it
undoes a green change that broke a test.

## The done checks

A green step that changed code runs these checks after its module runs and before its GREEN line, in the order
below. The first check that fails stops the step: undo the change as tddux-green's undo paragraph says, write no
GREEN line, and name the check in the stop sentence. A step that changed no code runs none of them. With no shell
tool the tests did not run: the first check has no count to read, the line takes its no-shell form, and the other
checks read the change and the tests as written.

1. **Real count.** `<n>` is the number of tests that passed in the module runs after the change, read from the
   runner's own summaries and added together: never counted by hand, and never from a filtered or narrowed run. A
   skipped test is never counted, and a run with any failing test gets no GREEN line.

## The GREEN line

Every completed green step that changed code ends with one line:

`GREEN: <move> -- <test name> passes; <n> tests green`

With no shell tool the tests did not run, and the line says so:

`GREEN: <move> -- <test name> passes: not run (no shell tool)`

- `<move>` is the name of the transformation the change applied, exactly as the transformation list
  (`skills/tddux-green/references/transformations.md`) writes it, without the number in front and without the
  parentheses, for example `statement -> statements`, `if -> while` or `case`. The move ends at the first ` -- `.
- The same slot will hold a kind of green change once kinds are listed; until then, every green that grows the code
  names a transformation.
- When one change applies two transformations, or replaces the not-implemented stand-in the red step created, the
  move names the lower-priority transformation the change needs, the one further down the list.
- The transformation leaves label a transformation `#N` in places; that label is its position on the list, never
  part of a move.
- `<test name>` is the test's full name as the runner prints it.
- `<n>` is the real count the first done check reads.
- The line is plain text on a line of its own, with no list marker, bold or code block.

## The deviation clause

The clause goes at the end of the line, after `tests green`, or after `(no shell tool)` when the tests did not run:

`-- deviation: chose <move> over <move> because <reason in plain words>`

It is written only when the change is not the transformation TPP prefers, and only in these two cases:

- A language overlay moved the pick (tddux-green's step 6). The first move is the one applied, the second the one
  TPP prefers that the overlay passed over.
- Only a low-priority transformation passes and the impasse route takes it (tddux-green's step 7(b)). The first
  move is the low-priority one applied, the second the highest-priority transformation the test needed that does
  not pass.

Both moves are named as `<move>` is, with no number. The reason says in plain words why. A refactoring that would
have opened a higher-priority path is named in a sentence before the GREEN line, never in the clause.

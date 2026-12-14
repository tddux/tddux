# The end of a green step

Scope: how tddux-green ends a green step that changed code. tddux-red's loop lists these lines in its closing
message, and tddux-refactor reads the latest one before it undoes a green change that broke a test.

## The GREEN line

Every completed green step that changed code ends with one line:

`GREEN: <move> -- <test name> passes; <n> tests green`

With no shell tool the tests did not run, and the line says so:

`GREEN: <move> -- <test name> passes: not run (no shell tool)`

- `<move>` names what the change did. For a change that makes the code handle more cases, it is the
  transformation's name exactly as the transformation list
  (`${CLAUDE_PLUGIN_ROOT}/skills/tddux-green/references/transformations.md`) writes it, without the number in front
  and without the parentheses, for example `statement -> statements`, `if -> while` or `case`. A green step that
  makes no transformation names its kind of change in the same place. The move ends at the first ` -- `.
- When one change combines two transformations, or replaces the not-implemented stand-in the red step created, the
  move names the lower-priority one the change needs.
- `<test name>` is the test's full name as the runner prints it.
- `<n>` is the count of passed tests from the runner's own summaries of the module runs, added together. A skipped
  test is never counted as green, and a run with any failing test gets no GREEN line.
- The line is plain text on a line of its own, with no list marker, bold or code block.

## The deviation clause

When the change is not the highest-priority transformation that works, the GREEN line ends, after the count, with:

`-- deviation: chose <move> over <move> because <reason in plain words>`

The first move is the one applied and the second the one it passed over, both named as `<move>` is, with no number.
The reason says in plain words why. tddux-green writes the clause when a language overlay moves its pick and when it
takes a low-priority transformation after an impasse.

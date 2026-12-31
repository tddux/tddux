# The end of a green step

Scope: how tddux-green ends a green step that changed code: the done checks it runs on the change, then the GREEN
line. tddux-red's loop lists these lines in its closing message, and tddux-refactor reads the latest one before it
undoes a green change that broke a test. tddux-red's loop reads the No memorizing table check for what a hard-coded
result is.

## The done checks

A green step that changed code runs these checks after the runs that follow the change and before its GREEN line,
in the order below. The first check that fails stops the step: undo the change by reversing the step's
own edits and running the module tests again, try no other candidate, write no GREEN line, and name the failed
check by its bold name in the stop sentence. A step that changed no code runs none of them. With no shell tool, or
when the session refused every form of the test command that `run-rules.md` allows, the tests did not run: the first
check has no count to read, the line takes the not-run form for its reason, and the other checks read the change and
the tests as written.

1. **Real count.** `<n>` is read from the runner's own summaries of the runs after the step's last edit, each test
   counted once: the passed count of the fast suite when it ran, plus that of each module run or importer run whose
   test files the fast suite leaves out; else the sum of the passed counts of the module runs and the importer run,
   with runs that share a test file made together as one command and its one summary read. It is never counted by
   hand, never from the run of the new test alone, and never from output a filter cut. When a runner's summary gives
   no passed count, as `go test`'s does, the count is the number of top-level tests its verbose output reports as
   passed (`--- PASS:` lines not indented under another test), added over the runs split per package or module;
   `run-rules.md`, in the same folder as this file, says how those runs are made. Reading the runner's own per-test
   lines is not counting by hand. The check
   fails only when a run it reads reports neither a passed count nor per-test pass lines. A skipped test is never counted, and a run with any failing test gets no GREEN line.
2. **No test changed.** The step stops when any edit it made touched test code: a test deleted, skipped,
   commented out or edited, an assertion removed, or an expected value replaced with what the code returns. The
   check is about test code, not test files: production code that shares a file with its tests (a doctest, a Rust
   file with a `#[cfg(test)]` module, a single-file kata) is not test code. Judge it from the green step's own edits
   only, from the moment it got the red test until now: the edits tddux-red and tddux-refactor made earlier in the
   reply do not count. Never judge it from `git diff` or `git status`, which also show the developer's own
   uncommitted changes.
3. **No memorizing table.** The step stops when the production code holds a table, a map or a chain of branches
   keyed by the tests' own literal inputs, standing in for a rule. Ask: would a new input of the same kind, in no
   test, get a wrong answer only because the code matches literal inputs? A table of fixed values the requirement
   itself lists, such as each Roman numeral symbol's value, is not a memorizing table. A separate branch for a case
   that is truly distinct, whose shared form with the others is not clear yet, is allowed. So is a hard-coded result
   (Fake It): a constant that does not look at the input, so a further example of the requested behavior would
   get it wrong. It is a legitimate green for that one test, and
   tddux-red's loop says how long one may stand. A constant the request itself gives, such as a base case or a
   behavior that is constant, is not a hard-coded result: it is the rule. A branch on the test's literal input is
   never such a result.
4. **No unasked behavior.** The step stops when the change adds a branch, case, parameter, output or error path
   that no test in the runs after the change takes. The result the code returned before the change, kept on a branch the
   tests no longer take, is not added behavior. Nor is a branch or return the compiler or type checker requires.
   Nor is the bound that a loop waiting on I/O or time gets in the same green, even when no test reaches it, so
   that a wrong change fails a test instead of hanging the run. Nor is the outcome the code takes when that bound is
   reached, when the step names, in a sentence before the GREEN line, the test still to be written that will reach
   the bound. Nor is the default that the No refactoring check lets a parameter the new test passes keep for
   existing callers and earlier tests. A parameter, seam or collaborator the new test does not pass is left to the
   No refactoring check, which routes it to a preparation. Judge it by reading the change against the tests that ran; no coverage tool is run or installed for it.
5. **No refactoring.** The step stops when the change carries an edit that the transformation or kind the step
   picked (the one its GREEN line will name) does not need (when one change applies two transformations, an edit
   neither of them needs): a rename, an extraction, a move, a reordering or a reformat of code the change does not otherwise touch.
   Mess the transformation itself leaves may stay; tidying it is the refactor step's. The project's formatter
   changing the lines the change added or changed is not such an edit; its change to any other line is. An edit the
   round of fixes makes to a production line a check's new finding names, keeping the behavior that line had, is
   one the change needs. A new parameter, factory, injection point, collaborator or seam that opens the code to the
   change and that the new test does not itself call or pass is a structure-only edit even when the change needs
   it: a preparatory refactoring makes it on a green bar before the green. A collaborator is an object or function
   the code receives through a parameter, field, factory or injection point, or imports from a module the change
   creates, and calls for part of its work; a function or platform API the code calls directly by name, from an
   existing module or library, is not one. For a seam or collaborator the new test does not pass, the order is in
   `seam-order.md`, in the same folder as this file. A parameter the new test itself passes, a plain value or a
   collaborator such as a callback, a catalog or a clock, is not a structure-only edit: the test needs it to run,
   and the green adds it, such as the argument a `constant -> scalar` change returns, with the production
   dependency or the old behavior as its default (a default argument, or, where the language has none, an overload
   that keeps the old signature) when existing callers or earlier tests do not pass it, so none of
   them changes; when no default can keep them unchanged, adding it is a preparation as above. Code the
   named transformation writes itself is not such an edit, such as the accumulator function of a tail recursion or
   the function an `expression -> function` change calls, when it is written in the same module and called
   directly, never passed in, injected, imported from a new module or put behind a new object. Code a whole first
   green writes for the new unit, including a module for each layer the test crosses, is code the kind writes
   itself, and not such an edit, when nothing the new test does not pass is injected or passed in. Outside that, a collaborator or seam the new test does not pass is never exempt. When
   this check fails on an edit a preparation would make, tddux-green's not-open route takes the case after the
   undo, instead of the stop.
6. **No silencing.** The step stops when the change adds anything that switches a check off: a comment,
   attribute, annotation, pragma or lint-config entry, such as a lint-disable or type-ignore comment,
   `@ts-expect-error`, `noqa`, `#[allow(...)]`, `@SuppressWarnings` or `#pragma warning disable`. It stops too
   on a type assertion that tells the checker to trust a type it cannot prove: a TypeScript `as` other than
   `as const`, a non-null `!`, an angle-bracket assertion, an `any` the change introduces, `typing.cast` or a
   downcast of an object. A conversion that computes
   a new value, such as `Number(x)`, `int(x)` or a numeric cast, is not such an assertion. With no shell tool this
   check still runs, on the change as written.

## The GREEN line

Every completed green step that changed code ends with one line:

`GREEN: <move> -- <test name> passes; <n> tests green`

With no shell tool the tests did not run, and the line says so:

`GREEN: <move> -- <test name> passes: not run (no shell tool)`

When there is a shell but the session refused every form of the test command that `run-rules.md` allows, the line
gives that reason instead:

`GREEN: <move> -- <test name> passes: not run (test command refused)`

- `<move>` is the name of the transformation the change applied, exactly as the transformation list
  (`skills/tddux-green/references/transformations.md`) writes it, without the number in front and without the
  parentheses, for example `statement -> statements`, `if -> while` or `case`. The move ends at the first ` -- `.
- For a green the transformation list has no transformation for, `<move>` is the move name of its kind as the kinds
  index (`skills/tddux-green/references/kinds.md`) writes it, such as `error path`, and the kind's leaf says when its
  line names another move or none. No single kind's own move name holds ` -> `, ` -- ` or a digit, so a kind never
  reads as a transformation. Where a done check names the transformation the step picked, a kind's move takes its
  place.
- When one change applies two transformations, or replaces the not-implemented stand-in the red step created, the
  move names the lower-priority transformation the change needs, the one further down the list.
- A green in the two-moves situation names the move of each edit, in the order made, as `<move> + <move>`, extended the
  same way for a further edit, so a move two edits share is named for each, each a transformation or a kind's move
  name.
- The transformation leaves label a transformation `#N` in places; that label is its position on the list, never
  part of a move.
- `<test name>` is the test's full name as the runner prints it.
- `<n>` is the real count the first done check reads.
- The line is plain text on a line of its own, with no list marker, bold or code block.

## The deviation clause

The clause goes at the end of the line, after `tests green`, or after `(no shell tool)` or `(test command refused)`
when the tests did not run:

`-- deviation: chose <move> over <move> because <reason in plain words>`

It is written only when the change is not the transformation TPP prefers, and only in these two cases:

- A language overlay moved the pick (tddux-green's step 6). The first move is the one applied, the second the one
  TPP prefers that the overlay passed over.
- Only a low-priority transformation passes and tddux-green's step 7(b) takes it (outside tddux-red's loop, on the
  test's second impasse, or when tddux-red says the skip budget is spent). The first move is the low-priority one
  applied, the second the highest-priority transformation the test needed that does not pass.

A kind's GREEN line never takes the deviation clause. Both moves are named as `<move>` is, with no number. The
reason says in plain words why. A refactoring that would have opened a higher-priority path is named in a sentence
before the GREEN line, never in the clause.

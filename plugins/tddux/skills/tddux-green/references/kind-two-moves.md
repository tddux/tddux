# Two moves

Recognize by: the new test needs two separate edits to pass, such as one in the function under test and a companion change in another function.

## When it applies

Passing the new test takes two separate edits, such as one in the function under test and a companion change in
another function. Neither edit alone turns the test green. The step meets it at step 3, when the only candidates that
pass need both edits.

## The move

Make both edits in one green only when you know both and they are quick to type (Obvious Implementation), or when
the edits are mechanical and the compiler or the test runner leads. Then make them one at a time with a run between,
each run's failure naming the next edit.

Otherwise the test is too big for one step. Inside tddux-red's loop, take step 7(a)'s hand-back: tddux-red sets the
test aside and poses a smaller test that one move passes, under the same set-aside rules and skip budget as an
impasse. Outside the loop, or when the conditions of step 7(b) hold, make the two edits one at a time with a run
between, and name in a sentence before the GREEN line the smaller test that would have split them; the line takes
no deviation clause.

## The GREEN line

The line uses the move-plus-move form green-done.md defines, both moves in the order made, each a transformation or
a kind's move name:

```text
GREEN: condition edit + statement -> statements -- charges the late fee and records it in the ledger passes; 11 tests green
```

## Nearest neighbor

One change that applies two transformations names only the lower-priority one, as green-done.md says; that is not
this kind. Step 7's impasse is a test that only a low-priority transformation passes, not a test that needs two
edits.

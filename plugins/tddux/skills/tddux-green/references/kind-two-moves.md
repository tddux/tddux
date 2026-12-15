# Two moves

Recognize by: the new test needs two or more separate edits to pass, such as one in the function under test and a companion change in another function; three or more take the leaf's too-big branch.

## When it applies

Passing the new test takes two separate edits in different functions or modules, such as one in the function under
test and a companion change in another function, and neither edit alone turns the test green. Edits inside one
function are one change and name one transformation, not this kind. The step meets it at step 3, when the only
candidates that pass need both edits. A test that needs three or more separate edits is too big for one step and
takes the too-big branch below.

## The move

When you know both edits and they are quick to type (Obvious Implementation), make both, then run the tests. When the
edits are mechanical and the compiler leads, make them one at a time with a run between, each run's failure naming
the next edit. The red run after the first edit is expected and is not the undo paragraph's red; a run that turns an
earlier test red undoes both edits. A test still red after both edits takes step 3's retry, as any change does.

Otherwise, and always for a test that needs three or more edits, the test is too big for one step. When a
structure-only change would make the behavior change a single edit, that preparation comes first, through the
not-open paragraph of "Doing the step". Inside tddux-red's loop, this situation takes the hand-back step 7(a)
describes, as for an impasse, and the hand-back names the failing part of the test: tddux-red sets the test aside and
poses a smaller test that covers that part and that one move passes, under the same set-aside rules and skip budget,
and once that smaller test passes, the set-aside test comes back and is made green. Backing up to take the tests in a
different order is the other way out; it is a person's choice, not a route of the loop. Outside the loop, or when the
conditions of step 7(b) hold, make the two edits one at a time with a run between, and name in a sentence before the
GREEN line the smaller test that would have split them and why the larger test was too big; the line takes no
deviation clause. A test that needs three or more edits gets no edit outside the loop or when the conditions of step
7(b) hold: stop, naming the smaller test that would split it and why it is too big.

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

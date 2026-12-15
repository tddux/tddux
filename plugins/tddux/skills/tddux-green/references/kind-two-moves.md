# Two moves

Recognize by: the new test needs two or more separate edits to pass, such as one in the function under test and a companion change in another function; an edit that is not known takes the leaf's too-big branch.

## When it applies

Passing the new test takes two separate edits in different functions or modules, such as one in the function under
test and a companion change in another function, and no edit alone turns the test green. Edits inside one
function are one change and name one transformation, not this kind. The step meets it at step 3, when the only
candidates that pass need more than one edit. A test is too big for one step when an edit it needs is not known, or
when its edits, though known, keep the bar red long enough to lose the rhythm; the count of edits does not decide it. Such a test takes the too-big branch below.

## The move

When you know every edit and each is quick to type (Obvious Implementation), make them, then run the tests. When the
edits are mechanical and the compiler leads, make them one at a time with a run between, however many there are, each
run's failure naming the next edit. The red run after an edit is expected and is not the undo paragraph's red; a run
that turns an earlier test red undoes every edit. A test still red after the last edit takes step 3's retry, as any
change does.

Otherwise the test is too big for one step: an edit it needs is not known, a run stops naming the next edit, or the
bar stays red long enough to lose the rhythm. When a
structure-only change would make the behavior change a single edit, that preparation comes first, through the
not-open paragraph of "Doing the step". Inside tddux-red's loop, this situation takes the hand-back step 7(a)
describes, as for an impasse, and the hand-back names the failing part of the test: tddux-red sets the test aside and
poses a smaller test that covers that part and that one move passes, under the same set-aside rules and skip budget,
and once that smaller test passes, the set-aside test comes back and is made green. Backing up to take the tests in a
different order is the other way out; it is a person's choice, not a route of the loop. Outside the loop, or when the
conditions of step 7(b) hold, make the edits one at a time with a run between once each is known, and name in a
sentence before the GREEN line the smaller test that would have split them and why the larger test was too big; the
line takes no deviation clause. When an edit is still not known, make none: stop, naming the smaller test that would
split it and why it is too big.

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

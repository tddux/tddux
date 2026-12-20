# Fix in place

Recognize by: a change made under Obvious Implementation is red for one plain, small wrong detail, such as an off-by-one, a wrong sign or a misspelled name.

## When it applies

You took Obvious Implementation, made the change, and a run after it is red. The failure points at one plain, small
wrong detail in the code you just wrote: an off-by-one, a wrong sign, a misspelled name or a missing return. The idea
of the change is right; one detail of how it was typed is not. The step meets it in the undo paragraph of "Doing the
step", in any run after the change: the module runs, the importer run or the fast suite. In the importer run or the
fast suite, undo the change and run the same command first, as the undo paragraph says for those runs; only when that
run is green, so the change broke the test, redo the change with that one detail fixed.

## The move

Fix that detail in place once, then make every run after the change again, from the module runs on. The fix is the
retry of that change, not a new candidate, so the one next-candidate try of the undo paragraph in "Doing the step"
stays unused. A second unexpected red, or a cause you would have to investigate before you could name it, means the
step was too big: undo the change by hand and take the next candidate step 3 names. When the second red is in the
importer run or the fast suite, run the same command again once the change is undone, as the undo paragraph says for
those runs, and take the next candidate only when that paragraph sends you to it. A red after that candidate stops as
the undo paragraph says. Never touch the failing test.

The one retry is a judgment call, not a right earned by naming the cause: feeling sure of the fix right after a miss
is itself a warning sign. When surprise reds keep coming over your recent changes, take smaller steps from the start,
not only after a second red.

## The GREEN line

The line names the move taken, the one the fixed change makes, a transformation or a kind's move name; the fix adds
no move and no note. After fixing a wrong starting value in a `variable -> assignment` change:

```text
GREEN: variable -> assignment -- sums every item in the cart passes; 4 tests green
```

## Nearest neighbor

When the idea of the change is wrong, not one detail of it, the next candidate is tried as the undo paragraph says,
and that is not this kind. A red whose cause is not plain, one you would have to investigate, is not this kind
either: the change is undone.

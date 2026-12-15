# Condition edit

Recognize by: the new test needs an existing condition widened, narrowed, given another clause or stripped of one, rather than a new branch beside it.

## When it applies

The code already has a condition, and the new test needs that condition changed: widened to let more cases in,
narrowed to keep some out, given another clause, or stripped of one. The branches stay as they are; only the test
that decides which branch runs changes.

## The move

First ask whether the code is open to this change. When editing the condition in place keeps the code's shape, that
edit is the move: change only the condition the new test reaches, and leave the other conditions as they are. When
passing the test would need a new branch beside the existing ones, or a restructure of the conditional, the code is
not open to the change: step 4's open check and the not-open paragraph of "Doing the step" take it from there. A
clause that no test needs is held out by the No unasked behavior check in green-done.md.

## The GREEN line

The move name is `condition edit`:

```text
GREEN: condition edit -- gives members free shipping on any order passes; 7 tests green
```

## Nearest neighbor

`unconditional -> if` adds a condition where there was none, and `if -> while` turns a condition into a loop: both
are transformations. A new branch beside the existing ones is new behavior that needs its own test, and often a
preparation first.

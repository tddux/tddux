# Condition edit

Recognize by: the new test needs an existing condition widened, narrowed, given another clause or stripped of one, rather than a new branch beside it.

## When it applies

The code already has a condition, and the new test needs that condition changed: widened to let more cases in,
narrowed to keep some out, given another clause, or stripped of one. The branches stay as they are; only the test
that decides which branch runs changes.

## The move

When the new case is one more instance of a rule that is already clear, generalize instead of adding a clause: that
change is a transformation, not this kind. A condition that grows by one specific value per test is the sign.
Otherwise let the condition accept the new case: change only the condition the new test reaches, and leave the other
conditions as they are. Whether to edit the condition, generalize or add a separate branch is a judgment on how clear
the code stays and how much evidence there is for the rule. When step 4's open check then finds the code closed to the
change, the not-open paragraph of "Doing the step" applies instead of this move. A separate branch is the choice when
fitting the new case into the existing condition would make the code less clear and the shared rule is not yet clear.

That branch, like any new branch beside the existing ones, is not this kind: take it instead, name it by its
transformation, and steps 5 to 7 apply to it. Only a restructure of the conditional, which done check 5 drops as structure-only, goes
to step 4's open check and the not-open paragraph of "Doing the step". A clause that no test needs is held out by the
No unasked behavior check in green-done.md.

## The GREEN line

The move name is `condition edit`:

```text
GREEN: condition edit -- gives members free shipping on any order passes; 7 tests green
```

## Nearest neighbor

`unconditional -> if` adds a condition where there was none, and `if -> while` turns a condition into a loop: both
are transformations. A new branch beside the existing ones is a transformation, such as `unconditional -> if` or
`case`, and so is a generalization that replaces clauses added one value at a time. A condition whose branch ends in
the error the test expects is an error path, even when it widens an existing guard.

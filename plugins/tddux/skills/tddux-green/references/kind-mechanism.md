# Mechanism

Recognize by: the new test pins how something happens rather than what it computes: a mechanism, a timing, an order of calls or a platform hook.

## When it applies

The new test checks how the code does something, not how general its result is: that one call comes before another,
that a timer or a scheduler fires, that the code uses an event hook or a platform API, or that work runs on a given
thread or tick.

This kind rests on field use, not on a published description of the practice.

## The move

Take the mechanism the test observes and write the least code that uses it. When two mechanisms could serve, try the
simpler one first and keep it when the test passes; otherwise take the other.

When the test controls a clock, a scheduler or a hook through a parameter or a collaborator the code does not take
yet, the code is not open to the change: step 4's open check takes it, and the not-open paragraph of "Doing the step"
applies. The move handles no case the test does not reach, as the No unasked behavior check in green-done.md says.

## The GREEN line

The move name is `mechanism`:

```text
GREEN: mechanism -- flushes the log buffer on the next tick passes; 6 tests green
```

## Nearest neighbor

A transformation makes the code handle more cases of what it computes, and an error path makes it fail in a stated
way. A loop that waits on I/O or time is a bounded loop.

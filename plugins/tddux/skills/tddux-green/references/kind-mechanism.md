# Mechanism

Recognize by: the new test pins a timing, a scheduler, a thread or a platform hook the code does not use yet; a call added in order among existing calls is a transformation unless it calls the timing, scheduler or hook the test pins, and a loop that waits is a bounded loop.

## When it applies

The new test checks how the code does something, not how general its result is: that a timer or a scheduler fires,
that the code uses an event hook or a platform API, or that work runs on a given thread or tick.

This kind rests on field use, not on a published description of the practice.

## The move

Take the mechanism the test observes and write the least code that uses it. When two mechanisms could serve, try
first the one that needs fewer new calls; when it leaves a test red, the undo paragraph of "Doing the step" takes the
other as its next candidate.

A platform clock, timer, scheduler or hook the code calls directly is part of this move. One the new test passes is part of this move when the
No refactoring check in green-done.md lets the green add it. One passed in or injected as a collaborator that the
new test does not pass is a preparation: step 4 sends it to the not-open paragraph of "Doing the step", and when
the change already made it, done check 5 stops the step and the not-open paragraph takes the case after the undo. The move handles no case the test does not reach, as the No unasked behavior
check in green-done.md says.

## The GREEN line

The move name is `mechanism`:

```text
GREEN: mechanism -- flushes the log buffer on the next tick passes; 6 tests green
```

## Nearest neighbor

A transformation makes the code handle more cases of what it computes, and an error path makes it fail in a stated
way. An added call among existing calls is `statement -> statements` unless it calls the platform API the test
observes, which is this kind, and a loop that waits on I/O or time is a
bounded loop. Calling the platform API the test observes is this kind, not reuse, since the test pins the mechanism,
not a result the API computes.

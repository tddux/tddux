# Bounded loop

Recognize by: the new test needs code that waits on I/O or time in a loop, such as polling, retrying or reading until a stream ends; a loop over data that ends on its own is a transformation.

## When it applies

Passing the new test needs a loop that waits on something outside the code: polling until a condition holds,
retrying a call, reading until a stream ends, or waiting for a message.

This kind rests on field use, not on a published description of the practice.

## The move

Write the loop with its bound in the same green: a maximum number of tries, a deadline or a timeout, and the outcome
the code takes when the bound is reached. An unbounded loop is the shorter edit, but a wrong change then hangs the
test run instead of failing a test. The No unasked behavior check in green-done.md allows that bound and that
outcome. Keep the bound's value simple until a test asks for a particular one. That outcome stays untested until a
test of its own: name that test in a sentence before the GREEN line, so tddux-red can put it on the test list.

A platform clock, timer, scheduler or hook the code calls directly is part of this move. One the new test passes is part of this move when the
No refactoring check in green-done.md lets the green add it. One passed in or injected as a collaborator that the
new test does not pass is a preparation: step 4 sends it to the not-open paragraph of "Doing the step", and when
the change already made it, done check 5 stops the step and the not-open paragraph takes the case after the undo.

## The GREEN line

The move name is `bounded loop`:

```text
GREEN: bounded loop -- retries the upload until the server accepts it passes; 7 tests green
```

## Nearest neighbor

A loop over data that ends on its own is the transformation that makes it, such as `if -> while`. A wait with no
loop, such as one timer that fires once, is a mechanism. A test that expects the error the loop raises at its bound
is still this kind; a single call that fails is an error path.

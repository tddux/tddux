# Reuse

Recognize by: the behavior the new test asks for already exists, in this codebase or in a dependency the project already has, and the change calls it.

## When it applies

What the new test asks for already exists as a function, a method or a library call the code can call as it is, in
this codebase or in a dependency the project already has. A language operator is never reuse, and a standard-library
or dependency call is reuse only when it owns the whole behavior the test asks for; a call that does part of it, such
as upper-casing a string inside a new rule, is part of a transformation.

## The move

Call it. An import of the existing code is part of the move. Read the existing code far enough to know that the
test's case is one it handles. Install nothing to reuse: a new dependency changes the project beyond the green step,
as "Doing the step" says of installs. When reuse needs the existing
code passed in or injected as a collaborator, that is a preparation, not this kind, as the No refactoring check in
green-done.md says.

When code that already owns the behavior exists, calling it comes before any transformation, even one whose change
would make the code handle more cases: writing the behavior again duplicates the code that owns it.

## The GREEN line

The move name is `reuse`:

```text
GREEN: reuse -- formats the invoice date in the customer locale passes; 9 tests green
```

## Nearest neighbor

`expression -> function` writes a new function; reuse calls one that already exists. Copying the existing code into
the change instead of calling it is not reuse: it duplicates the code that owns the behavior.

# Whole first green

Recognize by: the first test of a new unit needs a thin working path through several layers or modules at once, and you are sure of that code and can make it pass quickly.

## When it applies

The failing test is the first test of a new unit, such as a parser, a component or an engine, and passing it takes a
thin working path through several layers or modules at once. You know that code and can make the test pass quickly:
this is Obvious Implementation applied to a first test. The step meets it at step 4, as a candidate step 3 listed
under Obvious Implementation.

## The move

Write the thinnest working path through every layer the test crosses, and let later tests pin the details. The No
refactoring check in green-done.md lets this green create a module for each layer the test crosses, as long as
nothing the new test does not pass is injected or passed in. Taken under that confidence, this green is exempt from step 7's impasse check: it
takes no hand-back and no deviation clause.

When you are not sure of that code, or cannot make the test pass quickly, this is not the kind: step 3 picks Fake It
or Triangulate for the test as for any other, and code that returns a fixed answer for the test's case is Fake It.
Shrink a first test only when it is too big to get green quickly that way, not because a smaller test could exist: a
trivial starter test or a child test then comes first, through step 7's check as for any other test.

## The GREEN line

The move name is `whole first green`:

```text
GREEN: whole first green -- tokenizes a sum of two numbers passes; 1 tests green
```

## Nearest neighbor

Fake It at the outer edge is the nearest neighbor: when you are not sure of the path, a fixed answer for the test's
case comes first. A first test that one transformation passes, such as an addition test that `return a + b` passes,
is that transformation, not this kind. A later test that needs new structure is step 7's impasse, and a big step on
any test but the first of a new unit is not this kind either.

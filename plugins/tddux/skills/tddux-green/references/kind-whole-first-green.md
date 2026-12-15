# Whole first green

Recognize by: the first test of a new unit fails, no hard-coded result passes it, and no smaller first test exists.

## When it applies

The failing test is the first test of a new unit, such as a parser, a component or an engine, and no constant can
give its expected result: the test varies its input, checks several inputs at once, or observes an effect that only
real behavior produces. Inside tddux-red's loop, the first test tddux-red hands over for a new unit counts as having
no smaller first test, since tddux-red starts from the starter case. Outside the loop, the developer's first test
counts the same way.

## The move

Try Fake It first: a hard-coded result at the outer edge of the unit. When a fake passes the test, that fake is the
green, and the green is not this kind. Only when no fake passes and no smaller first test exists, build the smallest
working slice through every layer the test crosses, and let later tests pin the details. Outside tddux-red's loop,
write a sentence before the GREEN line that names the smaller first test you looked for and why it could not stand
alone.

Step 7's impasse check does not apply to this green: it takes no hand-back and no deviation clause.

## The GREEN line

The move name is `whole first green`:

```text
GREEN: whole first green -- tokenizes a sum of two numbers passes; 6 tests green
```

## Nearest neighbor

Fake It at the outer edge is the nearest neighbor, and it is preferred whenever a fake passes. A later test that
needs new structure is step 7's impasse, not this kind. A big step on any test but the first of a new unit is not
this kind either.

# No green to choose

Recognize by: the new test passes before any change: a test written after the code, a test that kills a mutant, or a guard a review finding asked for.

## When it applies

The new test passes before any change: a test written after the code, a test that kills a mutant, or a guard a
review finding asked for. Inside tddux-red's loop, tddux-red runs each test before handing it over and writes the
PIN line itself, so this case reaches the green step only when that run did not happen. The step meets it in the run
before any change, as the stop list of "Doing the step" says.

## The move

Make no production edit and write no GREEN line: this is the stop "Doing the step" gives for a new test that passes
before any change. Say in the stop sentence that the test pins behavior the code already has and that its PIN line
is the red step's to write. A test meant to drive new behavior that passes anyway is a false green: the stop
sentence says so, and sharpening the test is the red step's work. Never change the code to make the test fail
first.

## The GREEN line

This kind has no GREEN line and no example: the step ends with its stop sentence.

## Nearest neighbor

A test that broke after an unrelated change is a regression to diagnose, not a test to pass, and not this kind.

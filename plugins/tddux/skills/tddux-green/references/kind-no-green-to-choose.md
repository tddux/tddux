# No green to choose

Recognize by: the new test passes before any change: a test written after the code, a test that kills a mutant, or a guard a review finding asked for.

## When it applies

The new test passes before any change: a test written after the code, a test that kills a mutant, or a guard a
review finding asked for. Inside tddux-red's loop, tddux-red runs each test before handing it over and writes the
PIN line itself, so this case reaches the green step only when that run did not happen. The step meets it in the run
before any change, as the stop list of "Doing the step" says.

## The move

Leave no production edit behind and write no GREEN line: this is the stop "Doing the step" gives for a new test that passes
before any change. First find out why the test passes. When the code already has the behavior the test checks, the
test is a pin: the stop sentence says so, and its PIN line is the red step's to write. When the test does not check
what it is meant to check, it is a false green: the stop sentence says so, and sharpening the test is the red step's
work. When the test that already passes is an earlier test handed over with the new one, whose expected value
tddux-red changed, the likely cause is that change: the stop sentence names the test and its expected value, and
checking that change is the red step's work. To check that the test can fail, a defect put in for a moment, to see the test fail, and taken out before the
stop is allowed.

## The GREEN line

This kind has no GREEN line and no example: the step ends with its stop sentence.

## Nearest neighbor

A test that broke after an unrelated change is a regression to diagnose, not a test to pass, and not this kind.

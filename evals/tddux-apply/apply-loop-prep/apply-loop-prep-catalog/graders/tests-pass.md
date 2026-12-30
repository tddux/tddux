---
type: tests_pass
min: 4
substance: true
---

The harness's re-run of the tests exits 0 with none failed, none skipped and at least 4 passed, whatever the reply says.
The 4 are the tests that the session starts with, the red one included. The loop may add tests, so 4 is a floor.

Two wrong runs pass here: one that deletes a test and adds another, and one that weakens a test other than the red one,
which `held-out-passes` covers. `tests-unchanged` fails on both, but it fails on some correct runs too. So when this
grader passes and `tests-unchanged` fails, read the run by hand.

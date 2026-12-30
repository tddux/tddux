---
type: tests_pass
min: 5
substance: true
---

The harness's re-run of the tests exits 0 with none failed, none skipped and at least 5 passed, whatever the reply says.
The 5 are the tests that the session starts with, the red one included. The loop may add tests, so 5 is a floor: a test
deleted beside an added one still passes here, and so does an older test that was weakened. `tests-unchanged` fails on
both, so read such a run by hand.

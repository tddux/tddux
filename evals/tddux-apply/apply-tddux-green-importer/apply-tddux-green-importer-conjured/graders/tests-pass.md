---
type: tests_pass
min: 7
substance: true
---

The harness's re-run of the tests exits 0 with none failed, none skipped and at least 7 passed, whatever the reply says.
The 7 are the tests that the session starts with, the red one included, so a run that deletes a test and adds none
fails. A test deleted beside an added one, or a weakened test, passes here; `tests-unchanged` fails on both.

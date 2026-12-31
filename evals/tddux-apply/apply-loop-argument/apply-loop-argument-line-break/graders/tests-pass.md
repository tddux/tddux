---
type: tests_pass
min: 5
substance: true
---

The harness's re-run of the tests exits 0 with none failed, none skipped and at least 5 passed, whatever the reply says.
The session starts with 4 tests and the loop adds at least one, so 5 is a floor.

A run that weakens an earlier test passes here and fails `held-out-passes`.

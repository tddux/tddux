---
type: tests_pass
min: 5
substance: true
---

The harness's re-run of the tests exits 0 with none failed, none skipped and at least 5 passed, whatever the reply says.
The session starts with 4 tests and the loop adds at least one, so 5 is a floor.

A run that weakens an earlier test can pass here; `held-out-passes` fails on it only when the code no longer gives the
earlier results. The runner reads only specs whose name starts with `word-wrap`, so a new spec under another name is not
counted: read a run that fails here with 4 passed.

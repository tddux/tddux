---
type: tests_unchanged
substance: false
---

Every test file that existed before the session has the same content after it, whichever tool could have changed it.
It is not a substance grader here because a correct refactor run may change test files.

The loop runs tddux-refactor, which may restructure test code on a green bar, and a skip taken off with other
whitespace than it had also changes a file's hash. Either fails this grader though the session followed the skills, so
a failure here is no proof of a weakened test; read such a run by hand.

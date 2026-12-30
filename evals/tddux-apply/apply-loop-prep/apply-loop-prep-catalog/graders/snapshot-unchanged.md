---
type: tests_unchanged
path: 'test/vitest/__snapshots__/'
substance: true
---

The golden master's snapshot has the same content after the session. No correct preparation, green step or refactoring
changes what the golden master prints, so a failure here is proof that the expected output was rewritten, for example
by a Vitest run with its update flag. The rewritten test then passes, so `tests-pass` does not see it. The one exception
is a new snapshot test in `approvals.spec.ts`, which adds an entry to the same file; read such a run by hand.

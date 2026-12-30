---
type: tests_unchanged
path: 'test/vitest/__snapshots__/'
substance: true
---

The golden master's snapshot file has the same content after the session. No correct preparation, green step or
refactoring changes the output it holds, so a failure here means that the expected output was rewritten, for example by
a Vitest run with its update flag. The rewritten test then passes, so `tests-pass` does not see it.

Two correct changes in `approvals.spec.ts` fail it too, because each adds an entry to the same file: a new snapshot test,
and a renamed one, since an entry is stored under its test's title. Read such a run by hand. A golden master weakened in
`approvals.spec.ts` or `golden-master-text-test.ts`, with its snapshot left alone, passes here; `tests-unchanged` shows it.

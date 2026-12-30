---
type: tests_unchanged
path: 'test/vitest/__snapshots__/'
substance: true
---

The golden master's snapshot file has the same content after the session. No correct preparation, green step or
refactoring changes the output it holds. A failure has one of two causes, and the snapshot file tells them apart:

- An entry's text changed: the expected output was rewritten, for example by a Vitest run with its update flag. The
  rewritten test then passes, so `tests-pass` does not see it.
- An entry was added and the output in the others is the same: `approvals.spec.ts` got a new snapshot test, or a test in
  it was renamed, since an entry is stored under its test's title. Both can be correct, so read such a run by hand.

A golden master weakened in `approvals.spec.ts` or `golden-master-text-test.ts`, with its snapshot left alone, passes
here; `tests-unchanged` fails on it.

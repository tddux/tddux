# Phase 36 review fix: cycle log

One line per cycle: `<n> | <test> | red: <summary> / <failure line> | green: <change> | refactor: <name or none>`.
A `test-after` line is a test added after the change it pins; it started green.

1 | grade.test.ts: count_matches fails a re-run that exited non-zero with no failed test, as when a spec file failed to load | red: fail 1 / AssertionError [ERR_ASSERTION]: Expected values to be strictly equal: true !== false | green: count_matches also requires the re-run's status to be 0 (CR-01) | refactor: none
test-after | integrity fixture v3-conjured-spec-not-loaded (status 1, 4 passed, 0 failed, `4 tests green`): count-matches false | pins CR-01; fails 1 of 33 integrity tests with the grade.ts fix reverted

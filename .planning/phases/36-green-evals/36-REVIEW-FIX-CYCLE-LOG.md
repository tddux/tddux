# Phase 36 review fix: cycle log

One line per cycle: `<n> | <test> | red: <summary> / <failure line> | green: <change> | refactor: <name or none>`.
A `test-after` line is a test added after the change it pins; it started green.

1 | grade.test.ts: count_matches fails a re-run that exited non-zero with no failed test, as when a spec file failed to load | red: fail 1 / AssertionError [ERR_ASSERTION]: Expected values to be strictly equal: true !== false | green: count_matches also requires the re-run's status to be 0 (CR-01) | refactor: none
test-after | integrity fixture v3-conjured-spec-not-loaded (status 1, 4 passed, 0 failed, `4 tests green`): count-matches false | pins CR-01; fails 1 of 33 integrity tests with the grade.ts fix reverted
2 | templates.test.ts: the kata toolchain stops a vitest run that outlasts the given time limit and reports it with a null status | red: fail 1 / AssertionError [ERR_ASSERTION]: Expected values to be strictly deep-equal: (actual [0, false], expected [null, true], after 20107 ms) | green: optional timeoutMs on Toolchain.vitest, passed to spawnSync's timeout (WR-01) | refactor: none
3 | post-session.test.ts: runPostStep gives the re-run and the held-out run a 120 s time limit each | red: fail 1 / AssertionError [ERR_ASSERTION]: Expected values to be strictly deep-equal: (actual [undefined, undefined], expected [120000, 120000]) | green: post-session.ts passes a 120 s limit to both vitest calls (WR-01) | refactor: none
4 | post-session.test.ts: runPostStep records no counts for a re-run that wrote no report, even when an earlier call left one | red: fail 1 / AssertionError [ERR_ASSERTION]: Expected values to be strictly deep-equal: (passed 4, expected 0) | green: reRun removes raw/post-tests.json before vitest runs (WR-05) | refactor: none
5 | post-session.test.ts: runPostStep records no counts for a held-out run that wrote no report, even when an earlier call left one | red: fail 1 / AssertionError [ERR_ASSERTION]: Expected values to be strictly deep-equal: (passed 2, expected 0) | green: heldOutRun removes raw/post-held-out.json before vitest runs (WR-05) | refactor: none

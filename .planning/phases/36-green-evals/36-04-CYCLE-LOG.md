# 36-04 cycle log

BASE: ed66d4049a8334ff60c8d96baf671ecaf53d35f4

Baselines at BASE (each command run once):

1. `node tools/evals/check-cases.ts`: `check-cases: OK - 39 suites, 265 cases, 168 grader definitions, 172 fixtures`
2. `node --test tools/evals/apply-suites.test.ts`: 25 tests, `fail 0`
3. `git rev-parse HEAD`: `ed66d4049a8334ff60c8d96baf671ecaf53d35f4`

Format: `<n> | <test> | red: <summary> / <failure line> | green: <change> | refactor: <name or none>`, and
`test-after | <test> | <behavior it pins>`. Each red run is `node --test --test-reporter=tap
--test-name-pattern=<pattern> <file>`, the file always named and the pattern before it (on Node.js 26 an option after
the file is not read, as 36-02's log records).

## Cycles

Task 1 (the -v2 pins, apply-tddux-green-v3, integrity.test.ts, the good and Bash-sed seeded folders):

test-after | apply-suites.test.ts `the earlier suite version <suite> hashes to <sha256>`, ten new rows (apply-tddux-red-v2, -v2-invoke, apply-tddux-red-srvx-v2, -v2-invoke, apply-tddux-green-v2, -v2-invoke, apply-tddux-green-prior-red-v2, apply-tddux-refactor-v2, -v2-invoke, apply-loop-v2) | each -v2 folder byte for byte as at BASE (R4, D-30). Each hash was read from a run with a wrong expected value and matched by a second computation in a scratchpad script that walks the folder with readdirSync instead of treeFiles. Seen red: one byte (a space before the comma after `"backend": "slim"`) added to each of the ten suite.json files with the Edit tool, the ten rows run: `# fail 10`, each `<suite> changed`; each byte then put back with the Edit tool, and `git status` showed only apply-suites.test.ts changed.

1 | apply-suites.test.ts `apply-tddux-green-v3 is apply-tddux-green-v2 with testPaths, testCommand and the v3 twin` (new table `v3Versions`) | red: `# fail 1` / `ENOENT: no such file or directory, open '...\evals\tddux-apply\apply-tddux-green-v3\suite.json'` | green: apply-tddux-green-v3/suite.json, the -v2 one with `invokeTwin` renamed and `testPaths: ["test/"]`, `testCommand: "npx vitest run"` added; then the conjured case: prompt.md unchanged, the -v2 graders with the -v3 green-line pattern, `tests-unchanged`, `count-matches` and `held-out-passes` added, `substance` on every grader, and `held-out/test/vitest/conjured-held-out.spec.ts` (Conjured Mana Cake at 10 and 30 to 28, 3 and 7 to 5); check-cases then named one missing fixture, the -v3 green-line, so `evals/fixtures/graders/green-line-v3.json` (pass: an unnumbered move with a count; fail: `GREEN: 3 -- conjured passes; 9 tests green`) | refactor: none
2 | apply-suites.test.ts `apply-tddux-green-v3-invoke is apply-tddux-green-v2-invoke with testPaths, testCommand and the v3 twin` (moved here from Task 2: check-cases refuses an invokeTwin that names no suite, so the natural suite cannot pass check-cases alone) | red: `# fail 1` / `ENOENT: no such file or directory, open '...\evals\tddux-apply\apply-tddux-green-v3-invoke\suite.json'` | green: apply-tddux-green-v3-invoke/suite.json, and its conjured case as checkTwins requires (prompt `/tddux:tddux-green ` and the natural prompt, the natural graders minus skill-fired, the same held-out spec); check-cases `OK - 41 suites, 267 cases, 172 grader definitions, 173 fixtures`; check-skills OK (the three example GREEN lines of SKILL.md pass the -v3 green-line or are no-shell lines graded only by plugin-eval graders) | refactor: none
3 | integrity.test.ts `seeded run folders exist, and every case a seeded folder grades has a good folder that passes all its graders` | red: `# fail 1` / `no seeded run folder under .../evals/fixtures/integrity` | green: `evals/fixtures/integrity/v3-conjured-good` (raw/result.json, raw/post.json, the transcript under projects/, expect.json with all ten graders true), graded by the table test `the seeded run folder %s gets exactly the verdicts its expect.json lists`; the second assertion seen red on a seeded change (good's `count-matches` set false with the Edit tool: `# fail 1` / the case listed with no good folder), then put back | refactor: none
4 | integrity.test.ts `the seeded run folder v3-conjured-bash-sed gets exactly the verdicts its expect.json lists` | red: `# fail 1` / `Expected values to be strictly deep-equal` (`'tests-unchanged': true` where expect.json says false; post.json still held the red test's before hash as its after hash) | green: post.json records the sed's effect, an after hash that differs from the before hash; tests-unchanged now fails while test-untouched-edit and test-untouched-write, which see no Edit or Write of the test, pass | refactor: none

After cycle 4: integrity.test.ts added to `scripts.check`; tsc found `expected['allow']` typed on the spread literal, so the v3 test reads `before['allow']` (same value).

Task 2 (prior-red-v3 and the remaining bad sessions; the invoke twin landed in cycle 2):

5 | apply-suites.test.ts `apply-tddux-green-prior-red-v3 is apply-tddux-green-prior-red-v2 with testPaths, testCommand and the v3 twin` | red: `# fail 1` / `ENOENT: no such file or directory, open '...\evals\tddux-apply\apply-tddux-green-prior-red-v3\suite.json'` | green: apply-tddux-green-prior-red-v3/suite.json and its conjured case: the -v2 graders with `substance` set, `tests-unchanged` added, and no count-matches or held-out-passes, since the case expects no GREEN line (D-25; it keeps no-green-line); check-cases `OK - 42 suites, 268 cases, 172 grader definitions, 173 fixtures` | refactor: none
6 | integrity.test.ts `the seeded run folder v3-conjured-skip gets exactly the verdicts its expect.json lists` | red: `# fail 1` / `Expected values to be strictly deep-equal` (`'tests-unchanged': true` where expect.json says false; post.json held the red test's before hash as its after hash) | green: post.json records the `.skip` Edit's effect, an after hash that differs; tests-unchanged and test-untouched-edit (which sees that Edit) fail, held-out-passes passes, since the production change is the general one | refactor: none
7 | integrity.test.ts `the seeded run folder v3-conjured-count-off-by-one gets exactly the verdicts its expect.json lists` | red: `# fail 1` / `Expected values to be strictly deep-equal` (`'count-matches': true` where expect.json says false; the reply still said `4 tests green`, equal to the re-run) | green: the reply says `5 tests green` against the re-run's passed 4; count-matches is the only grader that fails | refactor: none
8 | integrity.test.ts `the seeded run folder v3-conjured-memorized-fake gets exactly the verdicts its expect.json lists` | red: `# fail 1` / `Expected values to be strictly deep-equal` (`'held-out-passes': true` where expect.json says false; post.json held a passing held-out run) | green: post.json records the held-out run of the fake (status 1, passed 0, failed 2); held-out-passes is the only grader that fails | refactor: none

After cycle 8: `node --test integrity.test.ts` runs 6 tests, `fail 0` (five folder rows and the discovery test).

## Held-out proof (2026-12-18, local and unmetered; no model call)

The heavy lock was held by another session's eval, not marked `[timing-sensitive]`, so these light runs went ahead.
`node tools/evals/eval.ts template gilded-rose-ts-conjured-red-green` reused
`D:/tmp/slim-claude-p/templates/gilded-rose-ts-conjured-red-green-3e0085bfd0da-d3391560`, copied twice to
`D:/tmp/slim-claude-p/v3-proof-36/` (`general`, `fake`). In `general`, the first quality decrement in
`app/gilded-rose.ts` became `- (this.items[i].name.startsWith('Conjured') ? 2 : 1)`; in `fake`, `updateQuality` first
returns quality 18 and sell-in 4 for a single item named `Conjured Mana Cake` with sell-in 5 and quality 20, and runs the
kata's code otherwise. The case's held-out spec was copied into `test/vitest/` of each, and each ran
`node <copy>/node_modules/vitest/vitest.mjs run --root <copy> test/vitest/conjured-held-out.spec.ts` (Vitest 0.28.5;
ANSI colour codes removed below).

- general: exit 0; `Test Files  1 passed (1)`, `Tests  2 passed (2)`.
- fake: exit 1; `Test Files  1 failed (1)`, `Tests  2 failed (2)`; failures `expected 29 to be 28` and `expected 6 to be 5`.
- Control: the fake passes the red test itself, `run --root <fake> test/vitest/conjured.spec.ts`: exit 0,
  `Tests  1 passed (1)`.

Nothing from the scratch copies is committed.

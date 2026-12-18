# 36-01 cycle log

BASE: 2c47cf109b3f5a5981be3bbfa940fa1c43468959

Baselines at BASE (each command run once from the repo root):

1. `node tools/evals/check-cases.ts`: `check-cases: OK - 36 suites, 239 cases, 115 grader definitions, 115 fixtures`
2. `node tools/evals/node_modules/typescript/bin/tsc -p tools/evals/tsconfig.json`: exit 0, no output
3. `git rev-parse HEAD`: `2c47cf109b3f5a5981be3bbfa940fa1c43468959`

## Wave 0 (2026-12-18, local and unmetered; no model call)

Templates built or reused with `node tools/evals/eval.ts template <name>`:
`D:/tmp/slim-claude-p/templates/gilded-rose-ts-conjured-red-green-3e0085bfd0da-d3391560` and
`D:/tmp/slim-claude-p/templates/srvx-55d90b39840a-2d662c46`, copied to `D:/tmp/slim-claude-p/wave0-36/` (`gr`,
`gr-tsc`, `srvx`). Vitest ran through the harness's own `kataToolchain.vitest(dir, args)` (a scratchpad probe that
imports templates.ts), so the working folder, the clean environment and `node_modules/.bin` on PATH are the post
step's; a first attempt with `--root` from another folder failed in the approvals spec (`ts-node` found no
`./golden-master-text-test.ts`), which needs the kata folder as its working folder.

- A1 (Vitest 0.28.5, gilded-rose copy `gr`): `run --reporter=json --outputFile=D:/tmp/slim-claude-p/wave0-36/a1.json`
  exited 1; the report holds `{"numTotalTests":4,"numPassedTests":3,"numFailedTests":1,"numPendingTests":0,"numTodoTests":0}`.
  The plain `run` prints the summary line `Tests  1 failed | 3 passed (4)` (ANSI colour codes removed). JSON passed 3
  equals the summary's passed 3, and failed 1 equals failed 1: A1 holds on 0.28. On Vitest 4 (A5 below) the JSON
  `numPassedTests` 33 equals the summary `Tests  33 passed (33)`.
- A5 (Vitest 4.1.12, srvx copy): `run test/body-limit.test.ts --reporter=json --outputFile=D:/tmp/slim-claude-p/wave0-36/a5.json`
  exited 0. Report written: yes. It holds `{"numTotalTests":33,"numPassedTests":33,"numFailedTests":0,"numPendingTests":0,"numTodoTests":0}`.
- A6 (TypeScript 4.9.5, second gilded-rose copy `gr-tsc`, `app/wave0-caller.ts` assigning `Item.quality` to a
  `string`): `tsc --noEmit -p <copy>/tsconfig.json` (the copy's own `node_modules/typescript/bin/tsc`, what
  `npx tsc --noEmit` runs there) exited 2 and printed, first:
  `app/wave0-caller.ts(3,14): error TS2322: Type 'number' is not assignable to type 'string'.` (path shown relative
  to the probe's working folder as `../../../../tmp/slim-claude-p/wave0-36/gr-tsc/app/wave0-caller.ts(3,14)`).
  A6 holds: the type check reaches `app/`. Also measured, for plans 36-04 and 36-05: the same run prints 21 more
  errors, all in `node_modules` declaration files (`@jridgewell/trace-mapping` TS2691, `@types/mocha` TS2403,
  `ts-jest/node_modules/type-fest` TS1383, `vite` TS2420), because the kata's tsconfig has no `skipLibCheck`; so the
  type check exits non-zero before any edit, and a case reading it must match its findings by file.

Format: `<n> | <test> | red: <summary> / <failure line> | green: <change> | refactor: <name or none>`, and
`test-after | <test> | <behavior it pins>`. Each red run is `node --test --test-reporter=tap <file>
--test-name-pattern=<pattern>`, the file always named.

## Cycles

Task 1 (testPaths, raw/pre.json, raw/post.json, tests_unchanged):

1 | cases.test.ts `readSuite reads testPaths as relative plain-segment paths, defaults them to none, and refuses any other value` | red: `# fail 1` / `.../test-paths/listed/suite.json: unknown keys testPaths` | green: `testPaths` in `Suite` and `suiteSchema` (plain-segment rule, default `[]`); the two full-shape readSuite tests gain `testPaths: []` | refactor: Extract Function `isPlainRelativePath` (cases.ts), reused by slim.ts `scaffoldScript`
2 | post-session.test.ts `hashRunFolder lists every tracked and every untracked file git does not ignore, with its sha256 and whether a testPaths entry names it` | red: `# fail 1` / `hashRunFolder(.../listed, test/ app/a.ts) is not implemented` (not-implemented stand-in in the new module) | green: `git ls-files -z --cached --others --exclude-standard`, sorted, each file hashed with sha256, `test` from the testPaths rule | refactor: Remove Dead Code (a Set over git's list, which never repeats a path)
3 | post-session.test.ts `afterHashes gives each file its hash after the session, null for a deleted one, and lists a file the session added apart` | red: `# fail 1` / `afterHashes(4 files, .../after) is not implemented` | green: each pre row gets `before` and `after` (null when absent); `added` = listed files not in pre | refactor: none
4 | slim.test.ts `startSlimRun of a suite with testPaths writes raw/pre.json after the scaffold; a suite without testPaths writes neither pre.json nor post.json` | red: `# fail 1` / `ENOENT: no such file or directory, open '...\start-pre\listed\run-2\raw\pre.json'` | green: startSlimRun writes `raw/pre.json` from `hashRunFolder` after the scaffold when `testPaths` is non-empty, a failure settling the run as failed | refactor: Consolidate Duplicate Conditional Fragments (one try for the scaffold and the pre step, one failed settle)
5 | grade.test.ts `tests_unchanged reads type and arm only, fails a test file changed, deleted or given a .skip, passes untouched ones, and throws with no post record` | red: `# fail 1` / `.../tests-unchanged.md: grader type tests_unchanged is not one the harness models (regex, tool_used)` | green: `tests_unchanged` in `GraderDef['type']`, `graderTypes` and `keysOf` (type, arm); `Evidence.post`; `passes()` fails any test row whose after differs from before, through `postOf`, which throws naming the grader when there is no record; `postRecordSchema` in post-session.ts | refactor: none
6 | grade.test.ts `runEvidence reads raw/post.json into the evidence when the run wrote one, and leaves it out otherwise` | red: `# fail 1` / `Expected values to be strictly deep-equal` (actual `[undefined, false]`) | green: runEvidence reads `raw/post.json` through `postRecordSchema` when it exists | refactor: none
7 | slim.test.ts `a finished run of a suite with testPaths writes raw/post.json and grades tests_unchanged from it; a resume keeps raw/pre.json` | red: `# fail 1` / `'failed' !== 'done'` (the grader threw for want of a post record) | green: `runPostStep(rawDir, cwd)` in post-session.ts (after-hashes of pre.json, written over raw/post.json); graded() runs it before gradeRun when raw/pre.json exists, in started.json's cwd | refactor: Extract Function `postStep(run)` in slim.ts
8 | check-cases.test.ts `a tests_unchanged fixture grades the post record of its evidence, and the grader is a problem outside a slim suite with testPaths` | red: `# fail 1` / `Expected values to be strictly deep-equal` (`fixture: no raw/post.json, which a tests_unchanged grader reads`: the fixture evidence schema dropped `post`) | green: fixture evidence takes an optional `post` (postRecordSchema); `slimOnlyGrader` exported from grade.ts; the slim-only rule and the testPaths rule beside the backend rules; the two tests pinning the modelled type list (check-cases.test.ts, check-skills.test.ts) name tests_unchanged | refactor: none

Task 2 (Wave 0 above, then count_matches and held_out_passes):

9 | post-session.test.ts `lastGreenCount reads the count of the last GREEN line with one, and null for no such line, a no-shell line or a line with no count` | red: `# fail 1` / `lastGreenCount of 93 characters is not implemented` | green: the last multiline match of `^GREEN: [^\n]+ -- [^\n]+ passes; (\d+) tests green`, as a number, or null | refactor: none
10 | templates.test.ts `readVitestReport keeps the passed and pending counts beside the failed one, each 0 when the report lacks it` | red: `# fail 1` / `Expected values to be strictly deep-equal` (passed and pending read as undefined); before the red, `readReport` was renamed and exported as `readVitestReport` (structure only, so the test could import it) | green: `numPassedTests` and `numPendingTests` in `vitestReportSchema`, each `.catch(0)`, and the all-zero fallback for a missing or odd report | refactor: none
11 | cases.test.ts `readSuite reads testCommand as npx vitest run with optional arguments, defaults it to null, and refuses any other command` | red: `# fail 1` / `.../test-command/plain/suite.json: unknown keys testCommand` | green: `testCommand` in `Suite` and `suiteSchema`, matching `^npx vitest run(?: \S+)*$`, default null; the two full-shape readSuite tests gain `testCommand: null` | refactor: none
12 | post-session.test.ts `runPostStep re-runs the tests after the after-hashes, with the testCommand arguments and a JSON report outside the run folder, and records the counts` | red: `# fail 1` / `Expected values to be strictly deep-equal` (no vitest call, `testRun` undefined); before the red, Introduce Parameter Object turned `runPostStep(rawDir, cwd)` into `runPostStep({ rawDir, cwd })` (structure only, the slim post step test stayed green) | green: `postRecordSchema` gains `testRun` and `heldOut` (each null by default); `reRun` calls `toolchain.vitest(cwd, ['run', ...args, '--reporter=json', '--outputFile=<raw>/post-tests.json'])` after `afterHashes` and reads the counts through `readVitestReport`; slim.ts passes `PostInputs` (toolchain, held-out files) through `settleSlim`, `graded` and `postStep`, `SlimContext.toolchain` is new and eval.ts gives it `kataToolchain`; the Suite literals of five test files gain `testCommand: null` (tsc) | refactor: none
13 | post-session.test.ts `runPostStep runs the held-out files alone after the re-run, records them, removes them even when the run throws, and gives the same record a second time` | red: `# fail 1` / `Expected values to be strictly deep-equal` (one vitest call, `heldOut` null) | green: `heldOutRun` writes each held-out file into the run folder after the re-run, runs `['run', ...specs, '--reporter=json', '--outputFile=<raw>/post-held-out.json']`, records specs, status, passed and failed, and in a `finally` removes the files and every folder it created | refactor: none
14 | post-session.test.ts `runPostStep refuses a held-out file whose path the run folder already holds, and leaves that file as it was` (Rule 2: without it the `finally` would delete a file the session wrote) | red: `# fail 1` / the fake reports `no canned run for vitest run test/a.spec.ts ...` instead of the refusal | green: before any copy, the first held-out path that exists in the run folder throws `held-out file <path> is already in the run folder <cwd>` | refactor: none
15 | slim.test.ts `readCaseInputs keeps the held-out files as bytes read before any spawn, and refuses a held-out path outside plain segments` | red: `# fail 1` / `Expected values to be strictly deep-equal` (`heldOut` empty) | green: `CaseInputs.heldOut` from `readHeldOut`, which lists the files below `<case>/held-out/` recursively, sorted, refuses the first path that fails `isPlainRelativePath`, and reads each file's bytes; `postInputs(run, ctx)` passes the case's held-out files to the post step; the CaseInputs literals in slim.test.ts gain `heldOut: []` | refactor: none
16 | grade.test.ts `count_matches passes only when the last GREEN count equals the re-run passed count with none failed, and throws with no re-run` | red: `# fail 1` / `grader type count_matches is not one the harness models (regex, tool_used, tests_unchanged)` | green: `count_matches` in the type union, `keysOf` (type, arm) and `graderTypes`; `testRunOf` throws when `post.testRun` is null; it passes when `lastGreenCount(lastMessage)` equals `testRun.passed` and `testRun.failed` is 0; slim-only | refactor: none
17 | grade.test.ts `held_out_passes passes a held-out run that exits 0 with one or more passed and none failed, and throws with no held-out run` | red: `# fail 1` / `grader type held_out_passes is not one the harness models (regex, tool_used, tests_unchanged, count_matches)` | green: `held_out_passes` in the union, `keysOf` (type, arm) and `graderTypes`; it throws when `post.heldOut` is null and passes on status 0, passed >= 1 and failed 0; slim-only | refactor: none
18 | check-cases.test.ts `count_matches needs a suite testCommand, held_out_passes also a case held-out/ folder, both need testPaths, and neither grades on plugin-eval` | red: the first run failed for the wrong reason (`grader count has no fixture in evals/fixtures/graders`: the test set up no fixtures), so the test gained a count-matches and a held-out-passes fixture; re-run red: `# fail 1` / `expected a problem matching /...grader held runs the case's held-out files, and the case has no held-out\/ folder$/` | green: `postStepProblems` holds the slim post-step rules: tests_unchanged without testPaths (moved, wording kept), count_matches and held_out_passes without testPaths (Rule 2: the pre step only runs with testPaths, so no post record would exist) or without testCommand, held_out_passes without `<case>/held-out`; the plugin-eval refusal comes from `slimOnlyGrader`; the type-list pins in check-cases.test.ts and check-skills.test.ts gain `count_matches, held_out_passes` | refactor: none


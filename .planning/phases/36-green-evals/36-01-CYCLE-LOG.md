# 36-01 cycle log

BASE: 2c47cf109b3f5a5981be3bbfa940fa1c43468959

Baselines at BASE (each command run once from the repo root):

1. `node tools/evals/check-cases.ts`: `check-cases: OK - 36 suites, 239 cases, 115 grader definitions, 115 fixtures`
2. `node tools/evals/node_modules/typescript/bin/tsc -p tools/evals/tsconfig.json`: exit 0, no output
3. `git rev-parse HEAD`: `2c47cf109b3f5a5981be3bbfa940fa1c43468959`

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


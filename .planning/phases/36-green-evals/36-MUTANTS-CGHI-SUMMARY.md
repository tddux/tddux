# Phase 36: surviving mutants of Evals mutation rows c, g, h and i -- summary

CI run 50517471417 ("Evals mutation", commit 98eaa907, branch gsd/v0.1.2) failed four shards below the break threshold
100 (scores 99.36, 98.58, 98.33, 99.17). The log lists 58 mutants that survived or had no coverage, at 51 locations in
`aggregate.ts`, `check-cases.ts`, `eval.ts`, `first-skill.ts`, `grade.ts`, `green-kinds.ts`, `post-session.ts`,
`regrade.ts` and `slim.ts` (all in `tools/evals`).

Status: complete. Cycle details, one numbered entry per mutant: `36-MUTANTS-CGHI-CYCLE-LOG.md`.

## Outcome

| Outcome | Mutants | Log entries |
|---------|---------|-------------|
| Killed by a new or extended test example | 51 | 1-15, 17-27, 29, 32-40, 42-46, 48-58 |
| Equivalent, marked with a `Stryker disable next-line` comment giving the reason | 3 | 16, 30, 31 |
| Removed by a behaviour-keeping source change, the new line's mutants killed | 3 | 28, 41, 47 |
| Left open | 0 | |

Each kill was measured: the mutant applied by hand with the Edit tool (checked with `git diff`), the test file run and
the example seen failing, the line restored with the Edit tool. After the last mutant of each source file, `git diff`
showed only the intended source changes and the whole test file passed.

## Source changes

- `regrade.ts` 79 (entry 16): `'refused' in entry` cannot change behaviour, since every refused entry threw at line 76;
  it narrows the type. Disable comment, reason in it. Measured: the mutant passes regrade.test.ts 10/10.
- `aggregate.ts` 523 (entries 30, 31): both `''` defaults of the reply feed only the GREEN-line test, which no stand-in
  text matches. One disable comment for the line. Measured: both mutants together pass aggregate.test.ts 64/64.
- `check-cases.ts` 215 (entry 28): `suite.backend === 'slim' &&` was dead, since `readSuite` refuses a target on any
  other backend (pinned by cases.test.ts). Condition removed; the comment says why. Measured: the mutant passed both
  test files before the change.
- `aggregate.ts` 574 (entry 41): `total_cost_usd ?? -1` was hidden by the `Math.max(0, ...)` floor. The line now leaves
  a part with no cost out (`flatMap(... ?? [])`), which gives the same maximum. Measured: the new array mutant and
  `Math.max(-1, ...)` on the new line both fail the spend test.
- `slim.ts` 320 (entry 47): `.replaceAll('\\', '/')` had no backslash to replace on Linux, where the mutation run is.
  The held-out path is now `relative(folder, join(entry.parentPath, entry.name)).replaceAll(sep, '/')`, as
  aggregate.ts already does. Measured on Windows: the new line passes and its `replaceAll(sep, "")` mutant fails.
  That the same mutant fails on Linux is inferred (`sep` is `/` there, so nested paths lose their slashes).

## Tests added or extended (per file, count after the change)

| Test file | Tests | Change |
|-----------|-------|--------|
| `post-session.test.ts` | 15 (was 10) | 5 new tests, 2 extended |
| `regrade.test.ts` | 10 (was 8) | 2 new tests |
| `grade.test.ts` | 57 (was 56) | 1 new test, 3 extended |
| `check-cases.test.ts` | 66 (unchanged) | 2 extended |
| `aggregate.test.ts` | 64 (was 58) | 6 new tests |
| `slim.test.ts` | 70 (was 69) | 1 new test, 1 extended |
| `first-skill.test.ts` | 47 (was 46) | 1 new test |
| `green-kinds.test.ts` | 194 (was 193) | 1 new test |
| `eval.test.ts` | 33 (was 32) | 1 new test, 3 extended |

No assertion was weakened or removed. The "was" counts are inferred from the number of tests added, not run at the
base commit.

## Checks (from tools/evals)

| Check | Result |
|-------|--------|
| `node --test post-session.test.ts` | 15 tests, fail 0 |
| `node --test regrade.test.ts` | 10 tests, fail 0 |
| `node --test grade.test.ts` | 57 tests, fail 0 |
| `node --test check-cases.test.ts` | 66 tests, fail 0 |
| `node --test aggregate.test.ts` | 64 tests, fail 0 |
| `node --test slim.test.ts` | 70 tests, fail 0 |
| `node --test first-skill.test.ts` | 47 tests, fail 0 |
| `node --test green-kinds.test.ts` | 194 tests, fail 0 |
| `node --test eval.test.ts` | 33 tests, fail 0 (stub binaries only, no model call) |
| `node --test aggregate-old-runs.test.ts cases.test.ts` (source neighbours) | 22 tests, fail 0 |
| `node --test copies.test.ts stryker-base.test.ts mutation-rows.test.ts` | 70 tests, fail 0 |
| `node check-cases.ts` | OK, exit 0 |
| `node node_modules/typescript/bin/tsc -p tsconfig.json` | exit 0 |

Not run: Stryker (CI runs it after push). That rows c, g, h and i now reach 100 is inferred from the hand-applied
mutants, not measured. A Stryker run may also report new mutants on the three rewritten lines beyond the ones
applied here.

## CI result at ce19a095 (run 50537816286)

Measured: shard c ended at 99.79 with one survivor, `eval.ts:436` `slimOnly.length > 0` mutated to `> 1`
(NumericLiteral): the line-437 test names two slim-only cases, so a length of two passes the mutant. Killed by a new
test, "run refuses a single plugin-eval case with one slim-only grader" in `eval.test.ts`: it passed on the real
code, failed on the hand-applied mutant (actual `[ 0, '', true ]`, the run went ahead and spawned), and passed again
after the line was restored (`git diff -- eval.ts` empty; eval.test.ts 34 pass). Shards a, b, d to h and the test-code
shard passed; shard i was still running when this was written.

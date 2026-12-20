# Phase 36: surviving mutants in cases.ts (Evals mutation row e) -- summary

CI job "Evals mutation / Mutation testing (src e)" (run 50467095996, job 155719683375) scored 98.13 against the
break threshold 100. Seven mutants survived, all in `tools/evals/cases.ts` (the suite.json schema). Each now has a
test example in `tools/evals/cases.test.ts` that fails on it and passes on the real code. No mutant is equivalent, and
`cases.ts` is unchanged: no test showed a defect.

Base: 6b244e63. Status: complete.

## Mutants

| # | Place | Mutant | Killed by (in `cases.test.ts`) | Result on the mutant |
|---|-------|--------|--------------------------------|----------------------|
| 1 | 192:95 | `path.endsWith('/')` -> `path.endsWith("")` | testPaths test: `["test\\"]` (a trailing backslash) refused | "no error": every path loses its last character, so `test\` reads as `test` |
| 2 | 192:117 | `path.slice(0, -1)` -> `path.slice(0, -2)` | testPaths test: `["test//"]` refused | "no error": two characters off leaves `test` |
| 3 | 208:48 | testCommand regex without `^` | testCommand test: `cd app && npx vitest run` refused | "no error" |
| 4 | 208:48 | testCommand regex without `$` | testCommand test: `npx vitest run;npm test` refused | "no error" |
| 5 | 210:33 | `nameSchema('grader')` -> `nameSchema("")` | deny-and-substance test: `["Ran-tests"]` refused with `substance.0 grader name "Ran-tests" must match /^[a-z0-9][a-z0-9-]*$/` | message reads `substance.0  name "Ran-tests" ...` |
| 6 | 210:44 | `{ error: 'must be a list of grader names' }` -> `{}` | deny-and-substance test: `"ran-tests"` (not a list) refused with `substance must be a list of grader names` | message reads `substance Invalid input: expected array, received string` |
| 7 | 210:53 | `error: '...'` -> `error: ""` | same example as mutant 6 | message reads `substance ` (empty) |

Each kill was measured: the mutant applied by hand in the worktree, the test run and seen failing, the line restored
with the Edit tool, the test run and seen passing. Cycle details: `36-MUTANTS-E-CYCLE-LOG.md`.

A note on mutant 3 and 4's neighbour: the real regex accepts `npx vitest run && npm test`, since `&&`, `npm` and
`test` each match `\S+`. That is not a defect: `post-session.ts` splits the command on spaces and passes the words
after `npx vitest` to vitest as arguments, with no shell, so `&&` never chains a second command.

## Commits

- c830b5bf test(36): kill the seven surviving suite.json schema mutants in cases.ts (tests and cycle log)
- this summary, in the commit after it

## Checks (from tools/evals, one file at a time)

| Check | Result |
|-------|--------|
| `node --test cases.test.ts` | 21 tests, fail 0 |
| `node --test check-cases.test.ts` | 66 tests, fail 0 |
| `node --test grade.test.ts` | 54 tests, fail 0 |
| `node --test apply-suites.test.ts` | 46 tests, fail 0 |
| `node --test mutation-rows.test.ts` | 25 tests, fail 0 |
| `node --test stryker-base.test.ts` | 1 test, fail 0 |
| `node --test eval.test.ts` | 32 tests, fail 0 |
| `node check-cases.ts` | OK, exit 0 |
| `node check-skills.ts` | OK, exit 0 |
| `node check-names.ts` | OK, exit 0 |
| `node node_modules/typescript/bin/tsc -p tsconfig.json` | exit 0 |

Not run: Stryker (CI runs it). The score of row e after this change is inferred from the seven hand-applied
mutants, not measured.

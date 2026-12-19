# Phase 36: surviving mutants in cases.ts (Evals mutation row e) -- test-first cycle log

One test example per cycle, run with `node --test --test-name-pattern=<title> cases.test.ts` from `tools/evals`.
Each cycle follows the working-copy skill files `plugins/tddux/skills/tddux-red`, `tddux-green` and `tddux-refactor`,
read as files. The red step for a mutant-killing test: apply the mutant by hand to `tools/evals/cases.ts`, see the
new example fail, restore the line with the Edit tool, and see it pass on the real code. The production code already
had every behaviour, so each example is a pin of existing behaviour on the real code; no green step changed
`cases.ts`.

## Test list

1. A testPaths entry ending in a backslash (`test\`) is refused (mutant 1, `endsWith("")`).
2. A testPaths entry with a doubled trailing slash (`test//`) is refused (mutant 2, `slice(0, -2)`).
3. A testCommand with text before `npx vitest run` (`cd app && npx vitest run`) is refused (mutant 3, no `^`).
4. A testCommand with text glued after `run` (`npx vitest run;npm test`) is refused (mutant 4, no `$`).
5. A substance entry that is not a grader name (`Ran-tests`) is refused with the grader-name message (mutant 5).
6. A substance value that is not a list (`"ran-tests"`) is refused with "must be a list of grader names" (mutants 6
   and 7).

## Cycles

### Cycle 1 -- testPaths `test\`

RED (on mutant 1): readSuite reads testPaths as relative plain-segment paths, defaults them to none, and refuses any other value -- fails: AssertionError, expected the backslash suite refused with "testPaths.0 must be a relative path of plain segments", received "no error"
PIN: readSuite reads testPaths as relative plain-segment paths, defaults them to none, and refuses any other value -- passes: pins existing behavior (cases.ts restored)
REFACTOR: none -- one more entry in an existing refusal list

### Cycle 2 -- testPaths `test//`

RED (on mutant 2): readSuite reads testPaths as relative plain-segment paths, defaults them to none, and refuses any other value -- fails: AssertionError, expected the doubled suite refused, received "no error" (`test//` sliced by two leaves `test`)
PIN: readSuite reads testPaths as relative plain-segment paths, defaults them to none, and refuses any other value -- passes: pins existing behavior (cases.ts restored)
REFACTOR: none

### Cycle 3 -- testCommand `cd app && npx vitest run`

RED (on mutant 3): readSuite reads testCommand as npx vitest run with optional arguments, defaults it to null, and refuses any other command -- fails: AssertionError, expected refused-3 refused with the modelled-command message, received "no error"
PIN: readSuite reads testCommand as npx vitest run with optional arguments, defaults it to null, and refuses any other command -- passes: pins existing behavior (cases.ts restored)
REFACTOR: none

### Cycle 4 -- testCommand `npx vitest run;npm test`

RED (on mutant 4): readSuite reads testCommand as npx vitest run with optional arguments, defaults it to null, and refuses any other command -- fails: AssertionError, expected refused-4 refused with the modelled-command message, received "no error"
PIN: readSuite reads testCommand as npx vitest run with optional arguments, defaults it to null, and refuses any other command -- passes: pins existing behavior (cases.ts restored)
REFACTOR: none

### Cycle 5 -- substance `["Ran-tests"]`

RED (on mutant 5): readSuite reads deny and substance with their defaults, and refuses slim-only keys on plugin-eval and a substance list on slim -- fails: AssertionError, expected `substance.0 grader name "Ran-tests" must match ...`, received `substance.0  name "Ran-tests" must match ...`
PIN: same test -- passes: pins existing behavior (cases.ts restored)
REFACTOR: none

### Cycle 6 -- substance `"ran-tests"`

RED (on mutant 6): readSuite reads deny and substance ... -- fails: AssertionError, expected "substance must be a list of grader names", received "substance Invalid input: expected array, received string"
RED (on mutant 7): readSuite reads deny and substance ... -- fails: AssertionError, expected "substance must be a list of grader names", received "substance " (empty message)
PIN: readSuite reads deny and substance with their defaults, and refuses slim-only keys on plugin-eval, a substance list on slim, and a substance that is not a list of grader names -- passes: pins existing behavior (cases.ts restored)
REFACTOR: Rename Test -- the title of the deny-and-substance test now names the two new refusals; cases.test.ts 21 of 21 green

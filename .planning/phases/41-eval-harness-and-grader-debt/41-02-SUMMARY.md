---
phase: 41-eval-harness-and-grader-debt
plan: 02
subsystem: testing
tags: [evals, graders, check-cases, integrity-fixtures, golden-master]

requires:
  - phase: 41-eval-harness-and-grader-debt
    provides: the amended decisions D-01, D-06, D-07, D-08 and D-12 in 41-CONTEXT.md
provides:
  - graderSpecs in tools/evals/grade.ts, one entry per grader type
  - minCalls and minPassed in the code for the frontmatter key min
  - a case lint that refuses a tests_pass grader without min
  - an optional path key on tests_unchanged, and the grader snapshot-unchanged that uses it
  - the seeded run folder loop-prep-snapshot-rewritten
affects: [41-06, 42]

actuals:
  tokens: 86000
  tasks: 3
  commits: 3
plan_head_before: db3e0f4be900aacc155a00a518c6c095220e2cf6
plan_head_after: 02db49022fd7781f3c062589065705fb1ac013f5

tech-stack:
  added: []
  patterns:
    - "A new grader type is one entry in graderSpecs; a type without an entry does not compile"
    - "A rule on case files goes in the case lint, never in the parser, so recorded cases stay gradable"

key-files:
  created:
    - evals/tddux-apply/apply-loop-prep/apply-loop-prep-catalog/graders/snapshot-unchanged.md
    - evals/fixtures/graders/tests-pass-4.json
    - evals/fixtures/graders/tests-pass-5.json
    - evals/fixtures/graders/tests-pass-7.json
    - evals/fixtures/graders/tests-unchanged-snapshot-folder.json
    - evals/fixtures/integrity/loop-prep-snapshot-rewritten/expect.json
  modified:
    - tools/evals/grade.ts
    - tools/evals/check-cases.ts
    - tools/evals/grade.test.ts
    - tools/evals/check-cases.test.ts
    - tools/evals/integrity.test.ts

key-decisions:
  - "graderTypes stays the ordered source of the type, and graderSpecs is a Readonly<Record<GraderType, GraderSpec>>"
  - "Whether only the slim harness can grade a type follows from what the type reads; there is no second flag"
  - "min in a loop case is a floor, and the grader text says what that floor does not catch"

patterns-established:
  - "A path prefix that matches no recorded test file fails its grader"

requirements-completed: [HARN-01, HARN-03, HARN-04]

coverage:
  - id: D1
    description: "Every rule about a grader type is in its graderSpecs entry, and the lint and the tests read it from there"
    requirement: "HARN-01"
    verification:
      - kind: unit
        ref: "tools/evals/grade.test.ts#readsTestRun names the grader types that read the test re-run, each of them slim-only"
        status: pass
      - kind: other
        ref: "node tools/evals/node_modules/typescript/bin/tsc -p tools/evals/tsconfig.json"
        status: pass
    human_judgment: false
  - id: D2
    description: "Each of the six tests_pass graders states its count, and the case lint refuses one without it"
    requirement: "HARN-03"
    verification:
      - kind: unit
        ref: "tools/evals/check-cases.test.ts#a tests_pass grader that states no min still parses, and is a problem in a slim suite and in a plugin-eval one"
        status: pass
      - kind: other
        ref: "node tools/evals/check-cases.ts"
        status: pass
    human_judgment: false
  - id: D3
    description: "A run that rewrites the golden-master snapshot fails a substance grader although its tests pass"
    requirement: "HARN-03"
    verification:
      - kind: integration
        ref: "tools/evals/integrity.test.ts#the seeded run folder loop-prep-snapshot-rewritten fails a substance grader"
        status: pass
    human_judgment: false
  - id: D4
    description: "The changed grader texts: ten files, among them the fixed-API sentence and the reason edited-caller stays strict"
    requirement: "HARN-04"
    verification: []
    human_judgment: true
    rationale: "Agent-instruction text needs the review with /lars-review-agent-instructions, which the orchestrator runs after this plan"

duration: 20min
completed: 2026-12-30
status: complete
---

# Phase 41 Plan 02: Grader record, stated test counts and the snapshot grader Summary

**One record per grader type in `grade.ts`, a stated test count in all six `tests_pass` graders, and a substance grader
that fails a run which rewrote the golden-master snapshot.**

## Performance

- **Duration:** about 20 min
- **Started:** 2026-12-30T10:17:59Z
- **Completed:** 2026-12-30T10:38:00Z
- **Tasks:** 3
- **Files modified:** 33

## Accomplishments

- `graderSpecs` holds each type's frontmatter keys, the evidence it reads, its required field and its pass rule. The
  known keys, the "is required" problems, the slim-only question and the case lint are read from it.
- `min` reads as `minCalls` for tool calls and `minPassed` for tests. A missing count stays visible as null.
- The six cases state 4, 4, 7, 4, 4 and 5 tests, and `check-cases.ts` refuses a `tests_pass` grader without a count.
- `snapshot-unchanged` fails the new seeded run `loop-prep-snapshot-rewritten`, whose tests all pass.

## Task Commits

1. **Task 1: One record per grader type, and two names for the two meanings of min** - `841d83ae` (refactor)
2. **Task 2: Each tests_pass grader states how many tests must pass** - `8900da83` (test)
3. **Task 3: A grader that sees a rewritten snapshot, and the texts of the loop cases and W5** - `02db4902` (test)

## Red lines

One failing test per behaviour, each seen red before its change:

| Task | Test | Failing line |
|------|------|--------------|
| 1 | readGrader reads min as a count of calls, and as a count of passed tests for a tests_pass grader | `AssertionError [ERR_ASSERTION]: Expected values to be strictly deep-equal:` (undefined for each count) |
| 1 | the two tests that take the type list from the module | `SyntaxError: The requested module './grade.ts' does not provide an export named 'graderTypes'` |
| 2 | a tests_pass grader that states no min still parses, and is a problem in a slim suite and in a plugin-eval one | `AssertionError [ERR_ASSERTION]: Expected values to be strictly deep-equal:` (`+ []` against two problem lines) |
| 3 | tests_unchanged with a path judges only the test files below it | `Error: .../graders/snapshot-unchanged.md: unknown grader keys path` |
| 3 | tests_unchanged with a path that no recorded test file starts with fails, and without one it judges every test file, none included | `AssertionError [ERR_ASSERTION]: Expected values to be strictly deep-equal:` (true where false was expected) |
| 3 | the seeded run folder loop-prep-snapshot-rewritten fails a substance grader | `Error: ENOENT: no such file or directory, open '...\loop-prep-snapshot-rewritten\expect.json'` |

`test-after`: "a %s grader refuses a path, which only tests_unchanged takes" passed on its first run. With `path` added
to the keys of `count_matches` it failed with `AssertionError [ERR_ASSERTION]: Missing expected exception.`, and the
change was put back with Edit.

Removing the `tests_unchanged` entry from `graderSpecs` gave `error TS2741: Property 'tests_unchanged' is missing`. The
entry was put back with Edit.

## Count confirmation per template

Every count of the plan's table was confirmed by a real Vitest run of the built template, each with exactly one failed
test, the red one:

| Template | Passed | Failed | Sum | `min` |
|----------|--------|--------|-----|-------|
| `gilded-rose-ts-conjured-red-green` | 3 | 1 | 4 | 4 |
| `gilded-rose-ts-importer-red` | 6 | 1 | 7 | 7 |
| `gilded-rose-ts-caller-red` | 3 | 1 | 4 | 4 |
| `gilded-rose-ts-not-open-red` | 3 | 1 | 4 | 4 |
| `gilded-rose-ts-word-wrap-red` | 4 | 1 | 5 | 5 |

A first run through `node <vitest.mjs> --root <folder>` gave the same sums with two failed tests in four templates: the
approvals test starts `ts-node`, which is on PATH only when the run goes through `npx` in the project folder, as the
suites' `testCommand` does. The table shows the runs through `npx`.

Left in place, outside the repository, for Lars to decide on before anything is deleted:

- `C:/tmp/slim-claude-p/plan-41-02` (the five built templates)
- `C:/projects/github/emilybache/GildedRose-Refactoring-Kata` (the clone, useful for later template builds)

## Handed to Phase 42

Phase 42 redesigns `apply-loop-prep-catalog`, so these go with it. Neither of the first two files was edited here.

- **F6**, `set-aside-for-preparation.md`: it grades the procedure, setting the red test aside for a preparation. That is
  the behaviour under test today, and the redesign decides whether it still is.
- **W2**, `preparation-line.md`: it accepts five catalog names for the preparation. The redesigned case decides which
  names are right.
- **Keep `snapshot-unchanged.md`** through the redesign: it is the only substance grader of the case that sees a
  rewritten golden master, since `min` counts passed tests and a rewritten snapshot keeps its test passing.

The Sources line of Phase 42 in ROADMAP.md already names all three.

## Decisions Made

- W5 is declined, with its reason beside the grader `edited-caller.md`: fixing the caller that the change breaks is the
  behaviour under test.
- `snapshot-unchanged.md` names one exception that the plan's text did not: a new snapshot test in `approvals.spec.ts`
  adds an entry to the same file, so such a run is read by hand.

## Deviations from Plan

1. **Worktree and install.** The plan ran in a git worktree with one `npm ci --ignore-scripts --prefix tools/evals`, as
   the orchestrator's brief says, in place of the plan's line about the main checkout.
2. **Grader count.** `check-cases.ts` prints 205 grader definitions and 206 fixtures. The plan expected 203 and 206. One
   definition without `min` became three (4, 5 and 7), which the plan's count of one new definition leaves out. The
   fixture difference is three, as planned.
3. **`slim.test.ts` and `check-cases.test.ts` in task 3.** Their hand-built grader definitions needed the new field
   `path`. Both are in the plan's `files_modified`, not in the task's own list.
4. **The seeded transcript.** `loop-prep-snapshot-rewritten` differs from `loop-prep-good` in two more places than the
   plan lists: its default quality loss is 2 and its last command is `npx vitest run -u`, so the transcript shows how
   the snapshot came to change.

No change was needed for correctness or security beyond the plan.

## Issues Encountered

A hook refused one shell command that held a stray `sed -i` on `/dev/null`. The call had no purpose and was dropped; no
file was changed by it.

## Verification

- `node --test` over `grade`, `check-cases`, `port-cases`, `slim`, `regrade`, `integrity` and `apply-suites`: 410 tests, 0
  failed. `grader-patterns`: 14 tests, 0 failed.
- `check-cases: OK - 55 suites, 287 cases, 205 grader definitions, 206 fixtures`; `check-skills: OK`; TypeScript clean.
- The three commits touch no prompt, scaffold, template, overlay or `suite.json`.

## Not checked

- The full `check` script and mutation row h at 100: both run in CI after the orchestrator's push.
- Regrading a real recorded run set: this machine has none. Parsing and grading without `min` is covered by unit tests.

## Orchestrator's review of the grader texts

`/lars-review-agent-instructions` on the ten files, 2026-12-30: no major finding, eight minor ones, all fixed. The
grading code and every `min` and `path` were found right.

| Lens | Finding | Fixed in |
|------|---------|----------|
| Behavior B1 | A renamed snapshot test fails `snapshot-unchanged` too. Confirmed with a plain `npx vitest run` in the built not-open template: one entry written, one obsolete, both tests passed, file changed | 4b606fc5 |
| Behavior B2 | In the loop cases a weakened older test passes every substance grader | 4b606fc5, text only; the grading question goes to Phase 42 |
| Behavior B3 | A moved module fails `held-out-passes`, a compatible signature change does not | 4b606fc5 |
| Behavior B4 | `edited-caller` counts any edit, not a right one | 4b606fc5 |
| Writing W1 | `snapshot-unchanged` stated a cause and then took it back | the commit with this table |
| Writing W2 | "such a run" did not say how to recognise the run | the commit with this table |
| Writing W3 | The four green cases claimed that every deleted test fails | the commit with this table |
| Writing W4 | "stays this strict" answered a past review | the commit with this table |

## Next Phase Readiness

`tookEffect` in `grade.ts` is still private; plan 41-06 exports it.

## Self-Check: PASSED

The created files exist, the three commits are ancestors of HEAD, and the coverage block parses with no errors.

---
*Phase: 41-eval-harness-and-grader-debt*
*Completed: 2026-12-30*

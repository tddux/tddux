---
phase: 43-step-skill-text-and-re-measure
plan: 06
subsystem: testing
tags: [evals, harness, recheck, claude-cli, npx, grants]

requires:
  - phase: 42-eval-case-redesign
    provides: the findings WR-05 (an aggregate enlarges a paid set), F42-8 (the CLI path) and the refused npx --no-install call
provides:
  - a mark on each planned run that only recheck.json asks for
  - the flag --recheck of eval.ts run, and the line that counts the recheck runs left out
  - an aggregate that does not miss a recheck run that was never bought
  - the native install of Claude Code as the second place the harness looks
  - the grant of npx --no-install for each tool a slim suite grants npx for
affects: [43-07, 43-08, 43-09, 43-10]

actuals:
  tokens: 46000
  basis: touched
  tasks: 2
  commits: 2
plan_head_before: 0971677ed6167763632b500c1142b242c7221698
plan_head_after: 5f4f972224727288348df84b619571a5c7a6ef63

tech-stack:
  added: []
  patterns:
    - "planRuns plans every run and marks it; each command decides which marked runs it takes"

key-files:
  created: []
  modified:
    - tools/evals/run-set.ts
    - tools/evals/eval.ts
    - tools/evals/plugin-eval.ts
    - tools/evals/slim.ts
    - tools/evals/eval.test.ts
    - tools/evals/run-set.test.ts
    - tools/evals/plugin-eval.test.ts
    - tools/evals/slim.test.ts
    - tools/evals/grade.test.ts
    - tools/evals/aggregate.fixtures.ts
    - tools/evals/slim.fixtures.ts

key-decisions:
  - "The mark is a required field, so the compiler names every planned run built by hand"

requirements-completed: []

coverage:
  - id: D1
    description: "After an aggregate that lists rechecks, a plain run starts none and prints how many it left out; run --recheck starts exactly those"
    requirement: "MEAS-01"
    verification:
      - kind: integration
        ref: "tools/evals/eval.test.ts#run after an aggregate that lists rechecks starts none of them and says how many it left out"
        status: pass
      - kind: integration
        ref: "tools/evals/eval.test.ts#run --recheck starts exactly the runs that recheck.json asks for"
        status: pass
      - kind: integration
        ref: "tools/evals/eval.test.ts#--recheck with any command but run prints the usage line"
        status: pass
    human_judgment: false
  - id: D2
    description: "An aggregate counts the recheck runs on disk and does not miss those that were never bought"
    requirement: "MEAS-01"
    verification:
      - kind: integration
        ref: "tools/evals/eval.test.ts#aggregate does not miss recheck runs that were never bought"
        status: pass
      - kind: integration
        ref: "tools/evals/eval.test.ts#aggregate counts the recheck runs that are on disk, two of four"
        status: pass
    human_judgment: false
  - id: D3
    description: "The harness finds the native install of Claude Code when no npm install exists"
    requirement: "MEAS-01"
    verification:
      - kind: unit
        ref: "tools/evals/plugin-eval.test.ts#claudeCommand starts %s"
        status: pass
    human_judgment: false
  - id: D4
    description: "A rule for an npx tool also grants npx --no-install for that tool, with the rule's own suffix"
    requirement: "MEAS-01"
    verification:
      - kind: unit
        ref: "tools/evals/slim.test.ts#slimArgs allows the no-install spellings of each npx tool rule: %s"
        status: pass
    human_judgment: false

duration: 12min
completed: 2026-12-31
status: complete
---

# Phase 43 Plan 06: The harness made safe to pay with Summary

**`eval.ts run` buys the runs of `recheck.json` only with `--recheck`, the harness finds the native Claude Code install by
itself, and a slim suite that grants `npx <tool>` also grants `npx --no-install <tool>`.**

## Performance

- **Duration:** about 12 min
- **Started:** 2026-12-31T11:07Z
- **Completed:** 2026-12-31T11:18Z
- **Tasks:** 2
- **Files modified:** 11, this file not counted

## Accomplishments

- `planRuns` plans the same runs as before and marks each one whose number is above the run set's own count.
- `run` leaves out the marked runs that have no result and prints one line:
  `recheck runs left out: 4; run --recheck starts them`. It prints nothing when it leaves none out.
- `aggregate` leaves out a marked run whose folder does not exist. A recheck run that started and left no result has a
  folder, so it still counts as missing.
- `--recheck` with any other command prints the usage line and exits 1.
- `claudeCommand` takes the environment variable, else the npm install below the home folder, else
  `~/.local/bin/claude.exe`, else the npm path, so that the error names a file.

## Task Commits

1. **Task 1, the recheck runs** - `35f57ed7` (feat)
2. **Task 2, the native install and the spelling** - `5f4f9722` (feat)

## Red lines

| Task | Test | Failing line |
|------|------|--------------|
| 1 | run after an aggregate that lists rechecks starts none of them ... | `actual: [ 0, 4 ]`, `expected: [ 0, 0 ]`: exit code and started sessions. The output names `demo-01/run-2 done` to `run-5 done` |
| 1 | run --recheck starts exactly the runs that recheck.json asks for | `TypeError [ERR_PARSE_ARGS_UNKNOWN_OPTION]: Unknown option '--recheck'`, `actual: [ 1, 0 ]`, `expected: [ 0, 4 ]` |
| 1 | aggregate does not miss recheck runs that were never bought | `+ 'partial: 2 of 6 planned runs have results'`, and twice `Cases left out until every planned run has a result: head/claude-opus-5-6/demo/demo-01 (1 of 5 runs).` |
| 1 | a command line the harness cannot read prints a usage line ... | `+ 'run <run set dir> [--concurrency 3]'`, `- 'run <run set dir> [--concurrency 3] [--recheck]'` |
| 1 | --recheck with any command but run prints the usage line | the list of accepted commands, expected empty, began with `rerun`, `resume` and `regrade` |
| 2 | claudeCommand starts the native install when there is no npm install | `+ file: '<real home>\.local\bin\node_modules\@anthropic-ai\claude-code\bin\claude.exe'`, `- file: '<temporary home>\.local\bin\claude.exe'`. The npm row and the neither row failed too, on the ignored home folder |
| 2 | six of the slimArgs tests on npx rules | `+ '... Bash(npx vitest:*) Bash(npx --no vitest:*) ...'`, `- '... Bash(npx vitest:*) Bash(npx --no-install vitest:*) Bash(npx --no vitest:*) ...'` |

`test-after`, each passed on its first run and was seen red on a seeded wrong change, put back with Edit:

| Test | Seeded change | Failing line |
|------|---------------|--------------|
| aggregate counts the recheck runs that are on disk, two of four | `aggregate` leaves out every marked run | `Error: recorded results the plan no longer names, ...: head/claude-opus-5-6/demo-01/run-2/result.json, head/claude-opus-5-6/demo-01/run-3/result.json` |
| planRuns plans up to the recheck count ..., the assertion on the mark | `index > runs` for `index >= runs` | `- 'demo-02/4'` |
| claudeCommand starts the environment variable, over both installs | the variable is not read | the row failed; its assertion line was not captured |

## Suites with one more spelling

No file under `evals/` changed. The spelling is added when a run starts, so these 36 suites below `evals/tddux-apply`
now grant one more spelling for each of their npx tools:

- `apply-loop`, `apply-loop-argument`, `apply-loop-prep`, `apply-loop-spent-budget`, `apply-loop-v2`
- `apply-tddux-green`, and with the suffixes `-caller`, `-container`, `-importer`, `-invoke`, `-not-open`, `-prior-red`,
  `-prior-red-v2`, `-prior-red-v3`, `-srvx-checks`, `-srvx-checks-v2`, `-v2`, `-v2-invoke`, `-v3`, `-v3-invoke`
- `apply-tddux-red`, and with the suffixes `-invoke`, `-srvx`, `-srvx-invoke`, `-srvx-v2`, `-srvx-v2-invoke`,
  `-srvx-v3`, `-srvx-v3-invoke`, `-srvx-v4`, `-srvx-v4-invoke`, `-v2`, `-v2-invoke`
- `apply-tddux-refactor`, `apply-tddux-refactor-invoke`, `apply-tddux-refactor-v2`, `apply-tddux-refactor-v2-invoke`

For plan 43-10 (D-20): the plan text says that two of these suites are compared with the release run. The run set of
`release-37` names two suites, and only `apply-tddux-green-v3` is in the list above. The other, `doing-tddux-green`,
runs through `claude plugin eval`, which does not use these grants.

## Files Created/Modified

- `tools/evals/run-set.ts` - the field `recheck` of `PlannedRun`, set by `planRuns`
- `tools/evals/eval.ts` - the flag, the two filters, the usage line and the head comment
- `tools/evals/plugin-eval.ts` - the second place to look, and the home folder as a parameter
- `tools/evals/slim.ts` - the spelling
- the seven test and fixture files in the frontmatter

## Decisions Made

- The mark is a required field. An optional one would have kept `grade.test.ts` out of the change, but a planned run
  built by hand could then lack it without a compiler error.
- The older recheck test builds its run set with the new `recheckScenario`, which holds the same steps and assertions.

## Deviations from Plan

**1. [Rule 3 - Blocking] `tools/evals/grade.test.ts` got one line**

- **Found during:** Task 1
- **Issue:** the file builds a `PlannedRun` by hand. The plan's list of such files does not name it, and it is not in
  `files_modified`.
- **Fix:** `recheck: false` in that object.
- **Commit:** `35f57ed7`

`names.test.ts` is in the plan's list and did not change: it compares chosen fields of the planned runs, not whole ones.

## Issues Encountered

- One temporary test output file was written to the root of the main checkout by a wrong relative path. The same command
  deleted it. No tracked file was touched.
- The first run of Task 1's second verify half exited 1 on the redirect of its output, before any test ran. It exited 0
  when it was run again.

## Verification

| Command | Exit |
|---------|------|
| Task 1: `eval.test.ts` by name pattern | 0, 8 tests |
| Task 1: `run-set`, `aggregate`, `names` and `plugin-eval` test files, with `grade.test.ts` | 0 |
| Task 1: `grep` for `--recheck` | 0 |
| Task 2: `plugin-eval`, `slim` and `apply-suites` test files | 0, 271 tests |
| Task 2: `tsc -p tools/evals/tsconfig.json` | 0 |
| Task 2: `grep` for the spelling and the native path | 0 |
| `eval.test.ts` whole, at `5f4f9722` | 0, 39 tests, 91 seconds |

`cases-42` plans 24 runs and `release-37` plans 52, and no run of either carries the mark.

## Left open

- When `run` leaves rechecks out and nothing else is left to start, it still prints its older line
  `every run of <set> has a result; raise runs in run-set.json for more` after the new one. The plan asks for one new
  line and does not mention the older one.
- `slimRoot` and `clonesRoot` still default to drive D, as the plan's assumptions say. Plans 43-09 and 43-10 set both.
- Not run here: the full `check` script, Stryker and any eval run. No `claude` process was started, so the native path
  is proved with a temporary home folder only.
- MEAS-01 stays open until the paid run of plan 43-10.

## Self-Check: PASSED

Both commits are in the branch, the named files exist, and the coverage block parses.

## Next Phase Readiness

Plan 43-10 can aggregate between its parts without enlarging what the next `run` buys. Plan 43-07 can build on the
granted spelling.

---
*Phase: 43-step-skill-text-and-re-measure*
*Completed: 2026-12-31*

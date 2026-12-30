---
phase: 41-eval-harness-and-grader-debt
plan: 07
subsystem: testing
tags: [evals, undo, results-report, mutation-testing, routing-gate, lint]

requires:
  - phase: 41-eval-harness-and-grader-debt
    provides: the undo record of plan 41-06 and the seam parts check of plan 41-05
provides:
  - an undo rule in tools/evals/undos.ts that also sees an inexact revert, judges every step and names it
  - the Step column and all four limits of the rule in RESULTS.md
  - a seam parts check that splits at a slash between words, and the evasion entry SEAM4
  - a case lint that refuses a tests_pass grader with min 0
affects: [42, 43]

actuals:
  tokens: 62000
  basis: touched
  tasks: 3
  commits: 6
plan_head_before: 5d16b3cda471c7c0bf2b35c92fd4e329efde827a
plan_head_after: f18a8f447e7cc8082625b4857739ec349bdf3055

tech-stack:
  added: []
  patterns:
    - "A Set is filled with filter and map, since the empty array of a flatMap can be filled without a test noticing"

key-files:
  created: []
  modified:
    - tools/evals/undos.ts
    - tools/evals/undos.test.ts
    - tools/evals/trace.ts
    - tools/evals/aggregate.ts
    - tools/evals/aggregate-spend.test.ts
    - tools/evals/regrade.ts
    - tools/evals/regrade.test.ts
    - tools/evals/grade.ts
    - tools/evals/grade.test.ts
    - tools/evals/check-cases.ts
    - tools/evals/check-cases.test.ts
    - tools/evals/slim.test.ts
    - .claude/skills/tddux-red-workspace/tools/routing-gate/seam-parts.ts
    - .claude/skills/tddux-red-workspace/tools/routing-gate/seam-parts.test.ts
    - .claude/skills/tddux-red-workspace/tools/evasions/ask-class-entries.ts
    - .claude/skills/tddux-red-workspace/tools/evasions/ask-class-entries.test.ts
    - .claude/skills/tddux-red-workspace/tools/check-rgr-routing.evasions.test.ts

key-decisions:
  - "The step of an undo names every report line of the closing reply, a REFACTOR line that says none included: GREEN, REFACTOR"
  - "A slash with a space on each side parts two asks too; a slash with a word on one side only, as in a path or a command, does not"

patterns-established: []

requirements-completed: [UNDO-01, UNDO-02, HARN-01, REG-01]

coverage:
  - id: D1
    description: "A revert that loses the final line break, leaves a blank line, or differs in spacing or a semicolon or comma at a line's end is an incomplete undo"
    requirement: "UNDO-01"
    verification:
      - kind: unit
        ref: "tools/evals/undos.test.ts#a line put back without the final line break is an incomplete undo"
        status: pass
    human_judgment: false
  - id: D2
    description: "The undos of every step are judged, each under the names of the lines that closed its step"
    requirement: "UNDO-01"
    verification:
      - kind: unit
        ref: "tools/evals/undos.test.ts#an undo by a green step that hands back stands in the step its RED line closes"
        status: pass
    human_judgment: false
  - id: D3
    description: "An undo in a step whose closing reply reports several steps is not checked"
    requirement: "UNDO-01"
    verification:
      - kind: unit
        ref: "tools/evals/undos.test.ts#the step lines of a whole loop in one last reply leave an undo not checked"
        status: pass
    human_judgment: false
  - id: D4
    description: "Both report sections name the step of each undo, and the legend names the four limits"
    requirement: "UNDO-02"
    verification:
      - kind: integration
        ref: "tools/evals/aggregate-spend.test.ts#the Undo hashes section has a row for each undo and each unreplayed file of a run with a GREEN line in any reply"
        status: pass
    human_judgment: false
  - id: D5
    description: "A regrade that stops before the new result.json leaves the undo record there"
    requirement: "UNDO-01"
    verification:
      - kind: integration
        ref: "tools/evals/regrade.test.ts#a regrade that stops before the new result.json leaves the undo record there and the old result in place"
        status: pass
    human_judgment: false
  - id: D6
    description: "The case lint refuses a tests_pass grader whose min is 0"
    requirement: "HARN-01"
    verification:
      - kind: unit
        ref: "tools/evals/grade.test.ts#a tests_pass grader lacks its min when it states none or 0, which a run without a passed test would meet"
        status: pass
    human_judgment: false
  - id: D7
    description: "An ask joined to a registered one by a slash is reported as unregistered"
    requirement: "REG-01"
    verification:
      - kind: unit
        ref: ".claude/skills/tddux-red-workspace/tools/routing-gate/seam-parts.test.ts#a slash between two words ends a part, with or without spaces around it"
        status: pass
    human_judgment: false

duration: 20min
completed: 2026-12-30
status: complete
---

# Phase 41 Plan 07: Gap closure of the undo rule and the review findings Summary

**The undo rule now reports an inexact revert as incomplete, judges every step and names it in the report; the mutants
that survived CI run 52749213338 fail a test or their code is gone.**

## Performance

- **Duration:** 20 min
- **Started:** 2026-12-30T15:07:43Z
- **Completed:** 2026-12-30T15:28:00Z
- **Tasks:** 3
- **Files modified:** 17

## Accomplishments

- `takesBack` compares the exact lines and then the lines without whitespace, blank lines and a `;` or `,` at the end.
  Each inexact revert in the verifier's table now reads incomplete; the exact one still reads complete.
- Every step is judged, and each undo carries the names of the lines that closed its step, or "no line". Where one reply
  reports several steps, the undo is not checked.
- RESULTS.md has a Step column and names the four limits of the rule.
- `regrade` writes the undo record first, the case lint refuses `min: 0`, and the seam check splits at a slash.

## Task Commits

1. **Task 1: The undo rule sees inexact reverts, and every step is judged under its own name** - `6b4ae466` (fix),
   `aeb6f029` (fix)
2. **Task 2: The report names the step and the limits; regrade and the lint follow their decisions** - `c08409a2`
   (feat), `48eb171b` (fix), `079dec60` (fix)
3. **Task 3: The seam parts check splits at a slash, and names what it cannot see** - `f18a8f44` (fix)

## What closed each finding

| Finding | Closed by |
|---------|-----------|
| 41-VERIFICATION.md, SC3 and D-14: an inexact revert is not reported | `6b4ae466`; six rows "a line put back ... is an incomplete undo", and the verifier's own table run again as a probe: complete for the exact revert, incomplete for the other five |
| WR-01, an undo by a green step that hands back | `aeb6f029`; the undo stands in step RED and names `b.ts` |
| WR-02, going back to an earlier try of a replaced line | Named as a limit in the comment above `takesBack` and in the legend; the test "a return to an earlier try is no undo" stays |
| WR-03, step lines written only in the last reply | `aeb6f029`; not checked, "the step lines were not written as the steps ended". The third state, a refactoring undone with no line after it, is named in the legend |
| WR-04, joined asks in the seam | `f18a8f44`; a slash parts two asks (SEAM4). A word or parentheses stay the ceiling SEAM3, named in the module comment and pinned by a test |
| IN-01, a stop between the two writes of `regrade` | `48eb171b`; the undo record is written first |
| IN-02, a run without an output file counts as 0 USD | Declined in the plan: D-02 keeps the module's behaviour |
| IN-03, `min: 0` | `079dec60` |
| IN-04, slow on files of thousands of lines | No change: accepted as T-41-21 |

## What closed each surviving mutant

A kill was shown by hand: the mutant went in with Edit, the named test failed, the line went back.

| Mutant (lines of CI run 52749213338) | Closed by |
|--------------------------------------|-----------|
| `aggregate.ts:576` `join("")` | "the section of runs without a GREEN line lists every other run ...", whose third run now names two files |
| `trace.ts:310` filled empty array | Code gone: `failed` is built with `filter` and `map` |
| `undos.ts:207` `slice(-1, index + 1)` | "orderedEvents places every reply of a transcript by its own time" |
| `undos.ts:305` `row[index + 1]` | "an edit that puts back a line above the new one is an incomplete undo" |
| `undos.ts:305` `row[index - 0]` | the same test |
| `undos.ts:306` `above[index - 0]` | "an edit that puts back one of two equal lines is an incomplete undo" |
| `undos.ts:306` `false` for the length comparison | "an edit that puts back a line above the new one is an incomplete undo" |
| `undos.ts:312` `slice(-2)` | "an edit that puts back a line in another order is no undo" |
| `undos.ts:322` `false` for the length check | Code gone: `without` is a `reduce` with `toSpliced` |
| `undos.ts:322` `=== -1` | Code gone, as above |
| `undos.ts:356` `every` | Code gone: the first change is read by destructuring |
| `undos.ts:367` filled empty array | Code gone: `seen` is built with `filter` and `map` |

The new conditions were changed by hand too, and each change failed a test:

- the loose lines: `every` for `some`, only the loose comparison, only the first whitespace removed, `;` or `,` taken
  away anywhere in the line, only `;`, only `,`, and blank lines kept;
- `takesBack` and `without`: each half of "nothing new", `<=` for `<`, no check for a missing line, two lines removed
  for one;
- the steps: a count above 2, a count of 1, no exception for `REFACTOR: none`, an exception for every REFACTOR line, one
  file named twice, closing replies with one line ignored, every event taken as a closing one, no `m` flag, and
  `lastIndexOf` for `indexOf`;
- `failed` in `trace.ts` without its filter, and the slash pattern without the word before or after it.

## Red lines

Each line is from the first run of the new test, before its code. The error was `AssertionError [ERR_ASSERTION]`.

| Test | Failing line |
|------|--------------|
| six rows "a line put back ... is an incomplete undo" | `actual: { schemaVersion: 1, greenLine: true, undos: [], notChecked: [] }` |
| an undo in a step that RED, PIN or REFACTOR closes carries that name | `+   undos: []` against `-       step: 'RED',` |
| an undo by a green step that hands back stands in the step its RED line closes | `+   undos: []` against `-           path: 'b.ts',` |
| the 29 present undo tests, which now expect a step | `not ok` for each; their difference was not printed |
| the step lines of a whole loop in one last reply | `+       verdict: 'incomplete'` |
| a RED and a GREEN line in one last reply | `+           reason: 'a file the step created is still there'` |
| a GREEN line and a refactoring in one reply | `+       verdict: 'complete'` |
| the Undo hashes section, and RESULTS.md in full (two tests) | `+   '\| Suite \| Case \| Arm \| Model \| Run \| Undo \| Files or reason \|\n'` |
| the section of runs without a GREEN line | `+   '\| apply-u \| apply-u-01 \| head \| claude-opus-5-5 \| 1 \| none \| complete \|\n'` |
| a regrade that stops before the new result.json | `+   false,` against `-   true,` |
| a tests_pass grader lacks its min when it states none or 0 | `-   true,` against `+   false` |
| a slash between two words ends a part | `+   '  [PASS] [cls-05] seam parts -- beck-seam -- 40 parts, 20 connecting',` |

Tests that pin present behaviour, green at once: the undo of a change of whitespace alone, the semicolon inside a line,
the three rows for the line comparison, the order of replies by time, the `REFACTOR: none` row, the GREEN line with a
second colon, a slash with a word on one side only, and an ask joined by a word or put in parentheses. The second-colon
row and the joined ask were added after the code they guard, the others before it changed.

SEAM4 and its row in the entry tests were written after the split pattern; the red line of the same edit is the slash
test above.

## Deviations from Plan

1. **[Rule 3] `slim.test.ts` changed.** It pins a whole undo record, which now holds `step`. The plan did not list it.
2. **[Rule 1] The text of the lint's problem changed**, in `check-cases.ts` and its test: "states no min above 0" in
   place of "states no min", which would be false for a grader that states `min: 0`.
3. **Order of work.** The rows for one rule were written together and run red together, not one row at a time.

## Issues Encountered

- One mutant was put back only after the next test run, since Edit had dropped a space at the end of the replacement.
  That run was of `trace.test.ts`, whose code does not read the changed line. The line was back before the commit.
- The type check of the red workspace's tools needs that workspace's own install, which the brief does not allow. It was
  not run; CI runs it.

## Verification

At `f18a8f44`, and once more after this file was committed:

- Task 1: 115 tests, 0 failed. Task 2: 296 tests, 0 failed; `check-cases: OK - 55 suites, 287 cases, 205 grader
  definitions, 206 fixtures`. Task 3: 19 tests, the gate GREEN with "40 parts, 20 connecting", and 7 tests of the
  evasion suite with 63 entries caught, 0 open and 11 ceilings.
- The type check of `tools/evals` prints nothing. No Stryker disable comment was added, and nothing under
  `plugins/tddux` or `evals` changed.

## Left open

- The mutation scores: Evals mutation and Workspace mutation run in CI after the orchestrator's push.
- The verifier's second reading of SC3 and D-14.
- The four limits of the undo rule and the ceiling SEAM3, each named where a reader sees it.
- Every step is now judged, so a line taken out of a test that a RED step has just written reads as an incomplete undo.
  That is the first limit in the legend, and the Step column tells such a row from a green step's.
- By hand, as 41-06-SUMMARY.md says: the first slim run of Phase 42 or 43 is read against its `raw/undos.json`.

## Self-Check: PASSED

The changed files exist, the six commits are ancestors of HEAD, and the coverage block parses.

---
*Phase: 41-eval-harness-and-grader-debt*
*Completed: 2026-12-30*

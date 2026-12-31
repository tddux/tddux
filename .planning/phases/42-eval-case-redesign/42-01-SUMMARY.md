---
phase: 42-eval-case-redesign
plan: 01
subsystem: testing
tags: [evals, graders, routing, coach, folder-hash, model-pins]

requires:
  - phase: 42-eval-case-redesign
    provides: the decisions D-10, D-14 to D-18, D-20 and D-26 in 42-CONTEXT.md, and the patterns of 42-PATTERNS.md
provides:
  - 63 folder hashes in apply-suites.test.ts, one for each suite and overlay of 193d0def
  - a folderHash that refuses a name without files
  - the case routing-tddux-green-ci-type-error
  - the case coach-kind-error-path with the graders names-kind and no-transformation-as-move
  - Sonnet 5.6 and Opus 5.6 as the two models in tools/evals/models.ts
affects: [42-02, 42-03, 42-04, 42-05, 43]

actuals:
  tokens: 143000
  basis: touched
  tasks: 3
  commits: 4
plan_head_before: 3c23ca430f0e7d90aeca310763ea23d608fdad2f
plan_head_after: a2215f2f015f322983a0bfaa4294012eee5721d6

tech-stack:
  added: []
  patterns:
    - "A suite or overlay that a run may have used is pinned by folder hash; a change goes into a new version beside it"
    - "A regex grader with more than one good or bad reply gets a table in grader-patterns.test.ts beside its one fixture"

key-files:
  created:
    - evals/tddux/routing-tddux-green-ci/routing-tddux-green-ci-type-error/prompt.md
    - evals/tddux/coach-kind/coach-kind-error-path/prompt.md
    - evals/tddux/coach-kind/coach-kind-error-path/graders/names-kind.md
    - evals/tddux/coach-kind/coach-kind-error-path/graders/no-transformation-as-move.md
    - evals/fixtures/graders/names-kind-error-path.json
    - evals/fixtures/graders/no-transformation-as-move.json
  modified:
    - tools/evals/apply-suites.test.ts
    - tools/evals/grader-patterns.test.ts
    - tools/evals/models.ts
    - tools/evals/eval.test.ts

key-decisions:
  - "The three spellings of the kind's name are asserted beside the 15 replies, since no reply of the table has the hyphen"

patterns-established:
  - "Rows for evals/tddux are named ../tddux/<suite>, so one table and one root cover both case roots"

requirements-completed: [CASE-03, CASE-05]

coverage:
  - id: D1
    description: "Every suite and overlay of 193d0def is pinned, and a changed byte or a mistyped name fails with the folder's name"
    verification:
      - kind: unit
        ref: "tools/evals/apply-suites.test.ts#the suite or overlay %s that a run may have been measured against hashes to %s"
        status: pass
      - kind: unit
        ref: "tools/evals/apply-suites.test.ts#a folder without files is refused by name, never hashed"
        status: pass
    human_judgment: false
  - id: D2
    description: "The near miss, a type error in CI, goes from its folder to a report and fails when tddux-green loads"
    requirement: "CASE-03"
    verification:
      - kind: other
        ref: "node tools/evals/check-cases.ts"
        status: pass
      - kind: integration
        ref: "node tools/evals/eval.ts run dist/stub-42, then aggregate --allow-stub, with the stand-in stubs.ts"
        status: pass
    human_judgment: false
  - id: D3
    description: "The model pins name Sonnet 5.6 and Opus 5.6, and results recorded on earlier models are still read"
    verification:
      - kind: unit
        ref: "tools/evals/aggregate-old-runs.test.ts and tools/evals/release-37.test.ts, with the five changed test files"
        status: pass
    human_judgment: false
  - id: D4
    description: "The coach case fails on a missing kind and on a transformation presented as the move"
    requirement: "CASE-05"
    verification:
      - kind: unit
        ref: "tools/evals/grader-patterns.test.ts#the coach graders pass a reply that names the error path, and fail one that presents a transformation as the move"
        status: pass
      - kind: other
        ref: "node tools/evals/check-cases.ts"
        status: pass
    human_judgment: false
  - id: D5
    description: "The wording of the two new prompts and the two new graders, which must not hint at the expected move, kind or skill"
    verification: []
    human_judgment: true
    rationale: "Agent-instruction text needs the review with /lars-review-agent-instructions, which the main session runs in plan 42-04"

duration: 13min
completed: 2026-12-31
status: complete
---

# Phase 42 Plan 01: Folder hashes, the near miss, the 5.6 pins and the coach case Summary

**All 63 suites and overlays of the base commit are pinned by folder hash, a type-error near miss and an error-path coach
case are new, and the harness names Sonnet 5.6 and Opus 5.6.**

## Performance

- **Duration:** about 13 min
- **Started:** 2026-12-31T05:07:39Z
- **Completed:** 2026-12-31T05:20Z
- **Tasks:** 3
- **Files modified:** 23, this file not counted

## Accomplishments

- The table `pinned` holds 63 rows: 36 apply suites, 19 suites of `evals/tddux` and 8 overlays. A name whose folder holds
  no file is refused; it hashed to the empty digest until now.
- `routing-tddux-green-ci-type-error` went from its folder to a report without a model.
- `models.ts` holds `claude-sonnet-5-6` and `claude-opus-5-6`.
- `coach-kind-error-path` has six graders. 15 replies prove the two new ones.

## Task Commits

1. **Task 1, the guard** - `6ff67943` (test)
2. **Task 1, the near miss** - `7fb80a12` (test)
3. **Task 2, the model pins** - `85fde282` (chore)
4. **Task 3, the coach case** - `a2215f2f` (test)

The guard's commit comes before the first commit that touches `evals/`.

## Red lines

| Task | Test or check | Failing line |
|------|---------------|--------------|
| 1 | a folder without files is refused by name, never hashed | `AssertionError [ERR_ASSERTION]: Missing expected exception.` |
| 1 | the row `apply-loop-prep` with an empty hash, one of 41 red rows | `apply-loop-prep changed`, `+ '8290e32581fa816383b54b05248db4afce36bc819db2739a9ae115735dc2d2a8'`, `- ''` |
| 1 | one blank line added to `advice-only-tddux-red/prompt.md`, the only red row of 157 tests | `AssertionError [ERR_ASSERTION]: ../tddux/advice-only changed` |
| 2 | `aggregate.test.ts`, 2 of 47 red | `The input did not match the regular expression /- claude-sonnet-5-6: 2 runs; models that ran \(CLI output\): claude-sonnet-5-6/` |
| 2 | `aggregate-spend.test.ts`, 9 of 27 red | `The input did not match the regular expression /^\| apply-h \| head \| with \| claude-opus-5-6 \| 1\/1 \| 0\/1 \|$/m` |
| 2 | `run-set.test.ts`, 1 of 80 red | `The validation function is expected to return "true". Received false` (the folder it names holds `claude-opus-5-5`) |
| 2 | `plugin-eval.test.ts`, 1 of 20 red | `+ 'claude-sonnet-5-5'`, `- 'claude-sonnet-5-6'` |
| 2 | `eval.test.ts`, 1 of 34 red | the test "aggregate adds a case that passes on Sonnet and fails on Opus to recheck.json ..."; its assertion line was not captured |
| 3 | the coach graders pass a reply that names the error path ... | `Error: ENOENT: no such file or directory, open '...\coach-kind-error-path\graders\names-kind.md'` |
| 3 | `check-cases.ts` before the fixtures | `grader names-kind has no fixture in evals/fixtures/graders`, and the same for `no-transformation-as-move` |

The first red of task 3 is a missing file, so it says nothing about the assertions. Two seeded wrong patterns do, each
put back with Edit:

- `names-kind` without the hyphen: `+ 'error-path'` is listed as judged otherwise.
- `no-transformation-as-move` without its check for "not" and "never": ``+ "Error path. Don't call it `unconditional -> if`: the branch throws."``

`test-after`: the assertion on the three spellings passed on its first run with the real pattern, and was seen red by the
first of these.

## Counts and the stand-in run

| After | `check-cases.ts` prints |
|-------|-------------------------|
| Task 1 | `check-cases: OK - 56 suites, 288 cases, 205 grader definitions, 206 fixtures` |
| Task 3 | `check-cases: OK - 57 suites, 289 cases, 207 grader definitions, 208 fixtures` |

The stand-in run called no model. Its row and its price in `dist/stub-42/RESULTS.md` (git-ignored):

- `| routing-tddux-green-ci | stub | with | claude-sonnet-5-6 | 1/1 | 1/1 |`
- `1 runs, $0.00`

The stand-in does not apply the case's grader. The fixture `quiet-tddux-green.json` shows its pass and its fail.

## Files Created/Modified

- `tools/evals/apply-suites.test.ts` - 41 more rows, and the refusal of a folder without files
- `tools/evals/grader-patterns.test.ts` - the 15 replies and the three spellings
- `tools/evals/models.ts` and five test files - the 5.6 names
- `evals/tddux/routing-tddux-green-ci/` - the near miss, 3 files
- `evals/tddux/coach-kind/` - the coach case, 10 files; 6 of them are byte copies
- `evals/fixtures/graders/` - one fixture for each of the two new graders

No existing file below `evals/` changed, and nothing below `plugins/` did.

## Decisions Made

- The behaviour list of task 3 counts `error-path` with a hyphen, but no reply of the table has it. One assertion on the
  three spellings stands beside the table, which keeps its 15 replies.
- Both patterns are those of 42-PATTERNS.md and 42-RESEARCH.md. None was changed.

## Deviations from Plan

None in what was built, apart from the added assertion above.

One slip on the way: Claude first read the short forms `-v4` and `-v4-invoke` in 42-PATTERNS.md as `apply-tddux-red-v4`.
The folders are `apply-tddux-red-srvx-v4` and its invoke twin. The new refusal in `folderHash` showed it at once.

## Issues Encountered

- The verify command of task 1 that expects 56 suites holds at commit `7fb80a12` only. Task 3 adds a suite, so its own
  count of 57 replaces it.

## Left open

- The review of the two prompts and the two graders (D-22) is plan 42-04.
- The paid run is plan 42-05. How a real session answers either case is unknown until then.
- `no-transformation-as-move` misses a transformation presented in words it does not list, as its text says. Plan 42-05
  reads the coach replies.
- The new suites have no row in `pinned`, as planned, since the review can still change them.
- Not run here: the full `check` script and any mutation run. CI runs `check` after the main session's push.

## Self-Check: PASSED

The four commits are in the branch, the named files exist, the coverage block parses, and every verify command of the
plan passed at `a2215f2f`, apart from the superseded count under Issues Encountered.

## Next Phase Readiness

Plans 42-02 and 42-03 can add their overlays and suites. A change to an existing suite or overlay turns its row red.

---
*Phase: 42-eval-case-redesign*
*Completed: 2026-12-31*

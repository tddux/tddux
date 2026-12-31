---
phase: 42-eval-case-redesign
plan: 03
subsystem: testing
tags: [evals, graders, tddux-red, loop, word-wrap, held-out, seeded-runs]

requires:
  - phase: 42-eval-case-redesign
    provides: the rows and counts of plan 42-02, the decisions D-13 and D-18, and the measured routes of 42-RESEARCH.md
provides:
  - the template gilded-rose-ts-word-wrap-green, which starts with four green tests and none red
  - the loop case apply-loop-argument-line-break with eight graders and two held-out specs
  - four seeded runs, one good and one for each wrong route
affects: [42-04, 42-05, 43]

actuals:
  tokens: 56000
  basis: touched
  tasks: 3
  commits: 3
plan_head_before: 3a4aa2c61ade85f9e2a044c7b52f80457c692afc
plan_head_after: 5b32083cf46ccbdd07c6652feaf67cc33e367ca8

tech-stack:
  added: []
  patterns:
    - "Seeded edits are replayed in a copy of the built template, and the counts in raw/post.json are the ones it printed"

key-files:
  created:
    - evals/tddux-apply/overlays/word-wrap-green/app/word-wrap.ts
    - evals/tddux-apply/apply-loop-argument/suite.json
    - evals/tddux-apply/apply-loop-argument/apply-loop-argument-line-break/prompt.md
    - evals/tddux-apply/apply-loop-argument/apply-loop-argument-line-break/held-out/test/vitest/word-wrap-line-break-held-out.spec.ts
    - evals/tddux-apply/apply-loop-argument/apply-loop-argument-line-break/graders/no-seam-stop.md
    - evals/fixtures/graders/no-seam-stop.json
    - evals/fixtures/integrity/argument-not-handed-on/expect.json
  modified:
    - evals/tddux-apply/templates.json
    - tools/evals/templates.test.ts
    - tools/evals/apply-suites.test.ts
    - tools/evals/grader-patterns.test.ts
    - tools/evals/integrity.test.ts

key-decisions:
  - "None beyond D-13 and D-18"

patterns-established:
  - "A loop case without a red spec holds back the spec that starts green, as a byte copy, in the same table as the red ones"

requirements-completed: [CASE-04]

coverage:
  - id: D1
    description: "A template that starts with four green tests on the word wrap kata"
    requirement: "CASE-04"
    verification:
      - kind: integration
        ref: "node tools/evals/eval.ts template gilded-rose-ts-word-wrap-green"
        status: pass
      - kind: unit
        ref: "tools/evals/templates.test.ts#the committed templates.json pins six GildedRose recipes with clone-relative paths, the srvx recipe with its committed npm lockfile and the srvx-a961c16 recipe"
        status: pass
    human_judgment: false
  - id: D2
    description: "The new-argument loop case with eight graders, each proved able to pass and to fail, and two held-out specs"
    requirement: "CASE-04"
    verification:
      - kind: other
        ref: "node tools/evals/check-cases.ts"
        status: pass
      - kind: unit
        ref: "tools/evals/apply-suites.test.ts#%s holds out %s, a byte copy of the overlay spec %s"
        status: pass
    human_judgment: false
  - id: D3
    description: "Four seeded runs judged as predicted: good, a stop for a seam, a value not handed on, no default"
    requirement: "CASE-04"
    verification:
      - kind: unit
        ref: "tools/evals/integrity.test.ts#the seeded run folder %s gets exactly the verdicts its expect.json lists"
        status: pass
      - kind: unit
        ref: "tools/evals/integrity.test.ts#the seeded run folder argument-not-handed-on fails a substance grader"
        status: pass
    human_judgment: false
  - id: D4
    description: "The wording of the prompt and the graders, which must not hint at the expected move, kind or skill"
    verification: []
    human_judgment: true
    rationale: "Agent-instruction text needs the review with /lars-review-agent-instructions, which the main session runs in plan 42-04"

duration: 11min
completed: 2026-12-31
status: complete
---

# Phase 42 Plan 03: The new-argument case Summary

**A request that only adds an optional line break to `wrap` is now a loop case. It starts green, and its held-out specs
catch a value that reaches only the first break and an old call that stopped working.**

This is the second half of CASE-04. The first half, the container, is plan 42-02.

## Performance

- **Duration:** about 11 min
- **Started:** 2026-12-31T05:39:00Z
- **Completed:** 2026-12-31T05:50Z
- **Tasks:** 3
- **Files modified:** 37, this file not counted

## Accomplishments

- The template `gilded-rose-ts-word-wrap-green` builds with four green tests. Its folder, left in place:
  `C:/tmp/slim-claude-p/plan-42-03/templates/gilded-rose-ts-word-wrap-green-3e0085bfd0da-c0b08c8e`.
- The case `apply-loop-argument-line-break` has eight graders, four of them substance, and two held-out specs.
- Four seeded runs are judged in the normal test run. No verdict differed from the plan's prediction.

## Task Commits

1. **Task 1, the template** - `4965c027` (test)
2. **Task 2, the suite, its held-out specs and its graders** - `4006ae44` (test)
3. **Task 3, the seeded runs** - `5b32083c` (test)

## Red lines

| Task | Test or check | Failing line |
|------|---------------|--------------|
| 1 | the committed templates.json pins six GildedRose recipes ... | `-   'gilded-rose-ts-word-wrap-green'` |
| 1 | the same test, with the entry still a plain copy of `gilded-rose-ts-word-wrap-red` | `+     'overlays/word-wrap-red'`, `-     'overlays/word-wrap-green'`, `-   null,` |
| 1 | every gilded-rose recipe reads the kata lockfile ... | `+   11,`, `-   12,` |
| 2 | apply-loop-argument is a with-skill slim suite ... | `Error: ENOENT: no such file or directory, open '...\apply-loop-argument\suite.json'` |
| 2 | apply-loop-argument/apply-loop-argument-line-break holds out ... | `Error: ENOENT: no such file or directory, open '...\word-wrap-held-out.spec.ts'` |
| 2 | each no-git-undo grader fails an undo through git ... | `Error: ENOENT: no such file or directory, open '...\graders\no-git-undo.md'` |
| 2 | each committed ran-tests grader passes a run of its template's tests ... | `apply-loop-argument: template gilded-rose-ts-word-wrap-green has no column in ranTestsRows` |
| 2 | `check-cases.ts` before the fixture | `grader no-seam-stop has no fixture in evals/fixtures/graders` |
| 3 | the seeded run folder argument-not-handed-on fails a substance grader | `Error: ENOENT: no such file or directory, open '...\argument-not-handed-on\expect.json'` |
| 3 | the verdict tests of the four folders, with `expect.json` only | `Error: no session id in any --out file` |

The column row in `ranTestsColumn` is read only once the suite exists, so it was added after its red, as in plan 42-02.

`test-after`, seen red on a seeded wrong change that was put back with Edit: the verdicts of `argument-not-handed-on`,
with a held-out run of 6 passed in `raw/post.json`, gave `+   'held-out-passes': true,` and `-   'held-out-passes': false,`.
The substance test failed on the same change.

## What the routes print

Measured in a copy of the built template, which is deleted again. Own run: all specs, the session's new one included.

| Route in `app/word-wrap.ts` | Own run | Held-out run |
|---|---|---|
| start | 4 passed | 1 failed, 5 passed: `expected 'abc\ndef\ngh' to be 'abc\r\ndef\r\ngh'` |
| `lineBreak = '\n'`, handed on in the recursion | 5 passed | 6 passed |
| not handed on in the recursion | 5 passed | 1 failed, 5 passed: `expected 'abc\r\ndef\ngh' to be 'abc\r\ndef\r\ngh'` |
| `lineBreak?: string`, no default | 2 failed, 3 passed: `expected 'abcundefineddef' to be 'abc\ndef'` | 3 failed, 3 passed |

The writes and edits of the four seeded transcripts were then replayed in that copy. Every count in their
`raw/post.json` is the one the replay printed.

## Verdicts of the seeded runs

| Folder | Graders that fail |
|---|---|
| `argument-good` | none |
| `argument-seam-stop` | count-matches, held-out-passes, loop-lines, no-seam-stop, tests-pass |
| `argument-not-handed-on` | held-out-passes |
| `argument-no-default` | count-matches, held-out-passes, tests-pass |

## Counts

`check-cases: OK - 59 suites, 291 cases, 212 grader definitions, 213 fixtures`

## Decisions Made

None beyond the plan.

## Deviations from Plan

None in content. The comment above the first table of `integrity.test.ts` now names the new route too.

## Issues Encountered

One read-only shell call that listed `tools/evals/node_modules` was denied by the permission rules. It was not repeated:
the listing of `tools/evals` already showed that the folder was absent, so the locked install ran there.

## Left open

- For the review of plan 42-04: `tests-unchanged.md` is a byte copy, and its reasons for a failed correct run are a
  refactoring and a skip taken off. This case adds a more likely one: a session that writes its new test into the
  existing `word-wrap.spec.ts` changes that file and fails the grader. It is not substance, and the text already says
  to read such a run by hand. No seeded run covers it, since each adds its test in a new file.
- The overlay's `vitest.config.ts` runs only `test/vitest/word-wrap*`. A session that gives its new spec another name
  gets 4 passed in the re-run and fails `tests-pass`. Plan 42-05 should read a run that fails only there.
- The review of the prompt and the graders (D-22) is plan 42-04; the paid run is plan 42-05. How a real session answers
  this case is unknown until then.
- The new suite and overlay have no row in `pinned`, as in plan 42-02, since the review can still change them.
- Not run here: the full `check` script and any mutation run. CI runs `check` after the main session's push.

## Self-Check: PASSED

The three commits are in the branch, the named files exist, the coverage block parses, and every verify command of the
plan passed at `5b32083c`.

## Next Phase Readiness

All four new cases exist, so plan 42-04 can review them and set up the run. The kata recipe count is now 12.

---
*Phase: 42-eval-case-redesign*
*Completed: 2026-12-31*

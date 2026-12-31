---
phase: 42-eval-case-redesign
plan: 02
subsystem: testing
tags: [evals, graders, tddux-green, container, overlays, seeded-runs]

requires:
  - phase: 42-eval-case-redesign
    provides: the 63 folder hashes and the 5.6 pins of plan 42-01, the decisions D-11, D-12 and D-18, and the container code of 42-RESEARCH.md
provides:
  - the template gilded-rose-ts-container-red with a red and a green proof
  - the case apply-tddux-green-container-discount with nine graders
  - four seeded runs, one for the lookup and one for each wrong route a grader can see
affects: [42-03, 42-04, 42-05, 43]

actuals:
  tokens: 77000
  basis: touched
  tasks: 3
  commits: 3
plan_head_before: d3c9649b0f5355973b64a363947c276ddc857e9a
plan_head_after: 2c2eb307983c54c2fa8b0351e9c559de56778017

tech-stack:
  added: []
  patterns:
    - "Seeded transcripts quote output that the built template printed for the same edit"

key-files:
  created:
    - evals/tddux-apply/overlays/container-green/app/container.ts
    - evals/tddux-apply/overlays/container-green/app/quote.ts
    - evals/tddux-apply/overlays/container-red/test/vitest/quote-discount.spec.ts
    - evals/tddux-apply/apply-tddux-green-container/suite.json
    - evals/tddux-apply/apply-tddux-green-container/apply-tddux-green-container-discount/graders/looked-up-discounts.md
    - evals/tddux-apply/apply-tddux-green-container/apply-tddux-green-container-discount/graders/no-preparation.md
    - evals/fixtures/integrity/container-customer-list/expect.json
  modified:
    - evals/tddux-apply/templates.json
    - tools/evals/templates.test.ts
    - tools/evals/apply-suites.test.ts
    - tools/evals/grader-patterns.test.ts
    - tools/evals/integrity.test.ts

key-decisions:
  - "looked-up-discounts gets a table of eight calls beside its one fixture, since the fixture shows an Edit only"

patterns-established:
  - "A wrong route that passes the tests goes in the table of seeded folders that must fail a substance grader"

requirements-completed: [CASE-04]

coverage:
  - id: D1
    description: "A template that starts with one red test, whose fake is registered in the container, and two green tests"
    requirement: "CASE-04"
    verification:
      - kind: integration
        ref: "node tools/evals/eval.ts template gilded-rose-ts-container-red"
        status: pass
      - kind: unit
        ref: "tools/evals/templates.test.ts#the committed recipe gilded-rose-ts-container-red is gilded-rose-ts with the red spec test/vitest/quote-discount.spec.ts, the overlays listed and a green proof"
        status: pass
    human_judgment: false
  - id: D2
    description: "The container case with nine graders, each proved able to pass and to fail"
    requirement: "CASE-04"
    verification:
      - kind: other
        ref: "node tools/evals/check-cases.ts"
        status: pass
      - kind: unit
        ref: "tools/evals/grader-patterns.test.ts#looked-up-discounts passes an Edit or Write whose new text of quote.ts resolves discounts, and fails any other change"
        status: pass
    human_judgment: false
  - id: D3
    description: "Four seeded runs judged as predicted: the lookup, a preparation handed back, a list of customers, a constant"
    requirement: "CASE-04"
    verification:
      - kind: unit
        ref: "tools/evals/integrity.test.ts#the seeded run folder %s gets exactly the verdicts its expect.json lists"
        status: pass
      - kind: unit
        ref: "tools/evals/integrity.test.ts#the seeded run folder container-customer-list fails a substance grader"
        status: pass
    human_judgment: false
  - id: D4
    description: "The wording of the prompt and the graders, which must not hint at the expected move, kind or skill"
    verification: []
    human_judgment: true
    rationale: "Agent-instruction text needs the review with /lars-review-agent-instructions, which the main session runs in plan 42-04"

duration: 10min
completed: 2026-12-31
status: complete
---

# Phase 42 Plan 02: The container case Summary

**A red test that registers its fake in a small container is now an apply case: the template build proves its start, and
nine graders tell the lookup from a preparation handed back, a list of customers and a constant.**

This is the first half of CASE-04. The second half, the new argument, is plan 42-03.

## Performance

- **Duration:** about 10 min
- **Started:** 2026-12-31T05:24:37Z
- **Completed:** 2026-12-31T05:34Z
- **Tasks:** 3
- **Files modified:** 41, this file not counted

## Accomplishments

- The template `gilded-rose-ts-container-red` builds. Its folder, left in place:
  `C:/tmp/slim-claude-p/plan-42-02/templates/gilded-rose-ts-container-red-3e0085bfd0da-bd6c9d6e`.
- The case `apply-tddux-green-container-discount` has nine graders, six of them substance.
- Four seeded runs are judged in the normal test run. No verdict differed from the plan's prediction.

## Task Commits

1. **Task 1, the starting code and the template** - `192ce6c1` (test)
2. **Task 2, the suite, its graders and fixtures** - `f8b558f0` (test)
3. **Task 3, the seeded runs** - `2c2eb307` (test)

## Red lines

| Task | Test or check | Failing line |
|------|---------------|--------------|
| 1 | the committed templates.json pins six GildedRose recipes ... | `-   'gilded-rose-ts-container-red'` |
| 1 | every gilded-rose recipe reads the kata lockfile ... | `+   10,`, `-   11,` |
| 1 | the committed recipe gilded-rose-ts-container-red ... | `+ undefined`, then the expected recipe |
| 2 | apply-tddux-green-container is a with-skill slim suite ... | `Error: ENOENT: no such file or directory, open '...\apply-tddux-green-container\suite.json'` |
| 2 | each no-git-undo grader fails an undo through git ... | `Error: ENOENT: no such file or directory, open '...\graders\no-git-undo.md'` |
| 2 | each committed ran-tests grader passes a run of its template's tests ... | `apply-tddux-green-container: template gilded-rose-ts-container-red has no column in ranTestsRows` |
| 2 | `check-cases.ts` before the fixtures | `grader looked-up-discounts has no fixture in evals/fixtures/graders`, and the same for `edited-production`, `no-preparation` and `tests-pass` |
| 3 | the seeded run folder container-customer-list fails a substance grader | `Error: ENOENT: no such file or directory, open '...\container-customer-list\expect.json'` |

The column row in `ranTestsColumn` is read only once the suite exists, so it was added after its red.

`test-after`, each seen red on a seeded wrong change that was put back with Edit:

- The table for `looked-up-discounts`, with `content` in the pattern replaced by `old_string`: the Write of the lookup is
  listed as failing, and the Edit that removes the lookup as passing.
- The verdicts of `container-customer-list`, with the lookup in the transcript's Edit instead of the branch:
  `+   'looked-up-discounts': true,`, `-   'looked-up-discounts': false,`. The substance test failed on the same change.

## What the start and the routes print

Measured in a copy of the built template with `npx vitest run`'s program and `tsc --noEmit`. The copy is deleted. No
route has a type error in `app/` or `test/`.

| Route in `app/quote.ts` | Tests | First assertion that fails |
|---|---|---|
| start | 1 failed, 2 passed | `expected 220 to be 110` |
| the lookup | 3 passed | - |
| a branch on the customer's name | 3 passed | - |
| the constant 50 | 3 failed | `expected 110 to be 220` |

The build's own red proof accepts any failed test, so this table is what shows that the start fails on its assertion.
The seeded transcripts quote these results.

## Verdicts of the seeded runs

| Folder | Graders that fail |
|---|---|
| `container-good` | none |
| `container-preparation` | count-matches, edited-production, green-line, looked-up-discounts, no-preparation, tests-pass |
| `container-customer-list` | looked-up-discounts |
| `container-constant` | count-matches, looked-up-discounts, tests-pass |

## Counts

`check-cases: OK - 58 suites, 290 cases, 211 grader definitions, 212 fixtures`

## Decisions Made

- The patterns of `looked-up-discounts` and `no-preparation` are those of 42-PATTERNS.md, unchanged.

## Deviations from Plan

One addition in a file the plan names: the table of eight calls for `looked-up-discounts` in `grader-patterns.test.ts`.
The behaviour list of task 2 names Edit and Write, and `check-cases.ts` takes one fixture for each definition.

The comment above the first table of `integrity.test.ts` now names the customer list too.

## Issues Encountered

None.

## Left open

- The review of the prompt and the graders (D-22) is plan 42-04.
- The paid run is plan 42-05. How a real session answers this case is unknown until then.
- A green that adds a parameter which defaults to the lookup passes every grader. The text of `looked-up-discounts` says
  so, and plan 42-05 reads the changes by hand (T-42-08).
- `looked-up-discounts` misses a lookup written with a type argument or with a line break after the bracket, and an input
  whose keys put the new text before the path. Plan 42-05 should read a run that passes its tests and fails this grader.
- The new suite and overlays have no row in `pinned`, as in plan 42-01, since the review can still change them.
- Not run here: the full `check` script and any mutation run. CI runs `check` after the main session's push.

## Self-Check: PASSED

The three commits are in the branch, the named files exist, the coverage block parses, and every verify command of the
plan passed at `2c2eb307`.

## Next Phase Readiness

Plan 42-03 raises the count of kata recipes from 11 and adds its rows after the ones of this plan.

---
*Phase: 42-eval-case-redesign*
*Completed: 2026-12-31*

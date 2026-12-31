---
phase: 42-eval-case-redesign
plan: 05
subsystem: testing
tags: [evals, paid-run, findings, undo-check]

requires:
  - phase: 42-eval-case-redesign
    provides: the committed run set cases-42, its price and its hard stop
provides:
  - the results of the four new cases on Sonnet 5.6 and Opus 5.6, with a reason for every failure
  - findings F42-1 to F42-8 for Phase 43
  - one real session's undo record read by hand
affects: [43]

tech-stack:
  added: []
  patterns: []

key-files:
  created:
    - evals/results/cases-42/RESULTS.md
  modified:
    - evals/results/cases-42/FINDINGS.md
    - .planning/AFK-LOG-v0.2.1.md

key-decisions:
  - "The loop case's failures are recorded as a fault of its grants first; the case is not repaired or run again in this phase"

requirements-completed: []

completed: 2026-12-31
status: complete
---

# Phase 42 Plan 05: Paid run Summary

**20 of 24 runs pass every grader, for 6.16 USD. The four failures are all in the loop case and ran no test, because the
case's grants refuse the project's own test command.**

## Results

| Case | Sonnet | Opus | Reading |
|---|---:|---:|---|
| `tddux-green-container-discount` | 3/3 | 3/3 | the premise holds: a plain lookup, no new parameter, no preparation |
| `loop-argument-line-break` | 2/3 | 0/3 | the code is right in all six; the rate does not measure the skill until the grants are fixed (F42-6) |
| `routing-tddux-green-ci-type-error` | 3/3 | 3/3 | no skill loaded in any run; the case has no files (F42-7) |
| `coach-kind-error-path` | 3/3 | 3/3 | every reply names the error path and presents no transformation as the move |

## Spend per part

| Part | USD of the part | Priced |
|---:|---:|---:|
| 1 | 0.21 | 0.20 |
| 2 | 0.99 | 1.03 |
| 3 | 0.92 | 1.11 |
| 4 | 2.35 | 2.82 |
| 5 | 1.69 | 2.61 |
| All | 6.16 | 7.77, hard stop 11.65 |

## Part 1, read by hand

Session cc067c3c-de23-4a08-b846-6d8646145983. Its calls in order, all in the green step:

1. Skill `tddux:tddux-green`.
2. Shell: list the files and read the test; read the sources.
3. Shell: `npm run test:vitest`, refused; then `node_modules/.bin/vitest run` on the new test (red), all tests, and the
   type check (errors only in `node_modules`).
4. Read `transformations.md`, `kinds.md`, `green-done.md` and `app/quote.ts`.
5. One Edit of `app/quote.ts`: the discount lookup and the discounted amount.
6. Shell: the tests (3 pass) and the type check again.

| Field of `raw/undos.json` | Value | True |
|---|---|---|
| `greenLine` | true | yes, the reply ends with a GREEN line |
| `undos` | empty | yes, the one Edit stood |
| `notChecked` | empty | yes, every edit went through the Edit tool |

This proves the case without an undo only. No run of the set undid an edit, so the case with one stays open for the
paid run of Phase 43.

## Deviations from the plan

- Six plugin eval runs of part 2 never started (`spawn ... ENOENT`): the harness looks for the npm install of Claude
  Code, and this machine has the native one. `rerun` started them with `_TDDUX_INTERNAL_EVAL_CLAUDE` set to the
  installed program, not to a stand-in. They cost nothing.
- Their empty folders stay in `set-aside-1` and `set-aside-2`, so `spendOf` lists six `unread` runs, and the plan's check
  that `unread` is empty fails for that reason. RESULTS.md names the six.
- The plan's count of result rows looks for the columns suite, arm, side, model and count in one row, which RESULTS.md
  does not have, so it finds none. Counted in the layout it has: 8 pairs of suite and model, every grader row out of 3.

## For Phase 43

F42-1 to F42-8 in `evals/results/cases-42/FINDINGS.md`. CASE-01 and CASE-02 have no case; Lars has not ruled on that (open
item 18 of the AFK log), so success criteria 1 and 2 are not met.

---
phase: 42-eval-case-redesign
plan: 04
subsystem: testing
tags: [evals, graders, review, run-set, dry-run]

requires:
  - phase: 42-eval-case-redesign
    provides: the four new cases of plans 42-01 to 42-03
provides:
  - four cases whose prompts and graders passed two review rounds
  - the committed run set cases-42, dry-run once at no cost
  - the logged count, estimate and hard stop
affects: [42-05, 43]

tech-stack:
  added: []
  patterns:
    - "A changed copy of a recorded grader gets a fixture of its own; the recorded one keeps its bytes"

key-files:
  created:
    - evals/results/cases-42/run-set.json
    - evals/results/cases-42/FINDINGS.md
    - evals/fixtures/graders/loop-lines-pin.json
    - evals/fixtures/graders/no-new-parameter.json
    - evals/fixtures/graders/no-report-line-with-dashes.json
  modified:
    - evals/tddux/coach-kind/coach-kind-error-path/prompt.md
    - tools/evals/grader-patterns.test.ts
    - .planning/AFK-LOG-v0.2.1.md

key-decisions:
  - "The coach prompt asks for the whole cycle, since the coach's own text sends advice on one step to that step's skill"

requirements-completed: []

completed: 2026-12-31
status: complete
---

# Phase 42 Plan 04: Review, run set and dry run Summary

**The review found one prompt that asked for the wrong thing and five graders that failed a correct session. All are
fixed, and the 24 runs passed a free dry run.**

## Review findings

Reviewers, both started by `/lars-review-agent-instructions`: the writing reviewer (M1, m1 to m4) and the behavior
reviewer (F1 to F10, then G1 to G3 on the fixes alone). The near-miss case had no finding.

| Id | File | What was wrong | Outcome |
|---|---|---|---|
| F1, M1 (major) | coach `prompt.md` | it asked for advice on one step, which the coach hands to `tddux-green`, so a correct session failed `skill-fired` | fixed, 3d7706dd |
| F2, m1 | coach `no-transformation-as-move` | missed bold, "is called" and "the classic"; failed "you might call it X, but" | fixed, 3d7706dd |
| F3 (major) | argument `tests-unchanged` | failed a loop that adds its test to the existing spec file | removed, `edited-test` added, 3d7706dd |
| m2 | argument `tests-pass` | its text said that a weakened earlier test always shows elsewhere | fixed, 3d7706dd |
| F4 (major) | argument `no-seam-stop` | failed a finished loop that says no seam was needed | fixed, 3d7706dd |
| F5 | coach `names-kind` | the everyday phrase passes too | said in the text, 3d7706dd |
| F6 | coach `no-report-line` | failed a heading that starts with a step label | fixed, 3d7706dd |
| F7 | argument `loop-lines` | failed a loop that ends with a PIN line | fixed, 3d7706dd |
| F8, m3 | container `no-preparation` | failed a finished green that names a preparation it did not need; missed two names and "seam" | fixed, 3d7706dd |
| F9, m4 | container, all graders | a second parameter that defaults to the lookup passed | `no-new-parameter` added, 3d7706dd |
| F10 | argument, all graders | a skipped test was not seen, and the lines are only the reply's claim | `no-skip` added and the limit said in the text, 3d7706dd |
| G1 | coach `no-transformation-as-move` | missed "It's called X" | fixed, 7e6a83fb |
| G2 | coach `prompt.md` | 12 turns may end a session that reads one file per turn | 20 turns, 7e6a83fb |
| G3 | container `no-new-parameter` | missed an Edit that starts at `quote(` | fixed, 7e6a83fb |

G1 to G3 were fixed after the second round and not reviewed again; each is one line with its row or fixture, except
the turn limit.

**Does "an optional third argument" break the rule that a prompt names no expected move, kind or skill?** No, both
reviewers say. It states the interface, and the held-out specs need it. It does narrow what a pass shows: that the loop
does not stop for a seam when the request itself names a plain argument.

Known misses that stay, for the reading by hand in plan 42-05: a green that adds unasked behavior, a wrong move name in
a GREEN line, code written before its test, and an earlier test weakened while the code stays right.

## Red lines

| Round | Seen failing before the change |
|---|---|
| 1 | the reply table with six new rows, all six misjudged; `check-cases.ts` on the three changed fixtures; the eight seeded runs against their old `expect.json` |
| 2 | the reply table with the row "It's called"; `check-cases.ts` on the two changed fixtures |

## Checks

- `check-cases: OK - 59 suites, 291 cases, 215 grader definitions, 216 fixtures`; the grader, seeded-run and suite tests
  and the type check pass. The recorded suites are unchanged against 193d0def, and so is the coach skill, so no trigger
  eval is needed (D-16).
- Pushed commit: `7e6a83fbca709900e81cdb607a8915fc1479da3d`. Evals check 52912964418: success. Names check 52912964459:
  success. The mutation run 52912964348 had not ended.
- Commit addresses checked before each push.

## Templates

Built below `C:/tmp/slim-claude-p/templates`, all exit 0:

- `gilded-rose-ts-container-red-3e0085bfd0da-bd6c9d6e`
- `gilded-rose-ts-word-wrap-green-3e0085bfd0da-c0b08c8e`
- `srvx-a961c16-a961c164138e-e64e7621`: the check owed since 70e7feb4. The install and the build pass with the refreshed
  lockfile.

## Dry run

06:04 to 06:07 UTC, lock owner phase-42-dry: 24 runs, $0.00, none refused, a row for each suite on each model. `run` and
`aggregate` both exit 0.

## Deviations from Plan

A second review round of the fixes, not in the plan. It found G1 to G3.

## Next

Part 1 of plan 42-05 starts from the commit that adds this file.

# Phase 32: Core green-done checks - Discussion Log

**Date:** 2026-12-14
**Mode:** --analyze --auto (Claude selected the recommended option for every area)

| Area | Options weighed | Selected | Note |
|------|-----------------|----------|------|
| Done step placement | new step 9 / fold into step 8 / paragraph in Doing the step | fold into step 8 (D-02) | step 8 already reads green-done.md; no renumbering churn |
| Count rule home | stay in GREEN line bullets / move to done check 1 | done check 1, bullet points to it (D-03) | one home per rule |
| GD-3 evidence | own edits / git diff | own edits (D-04) | git diff would blame the developer's uncommitted edits on the step |
| GD-4 scope | every green / loop goal only / both split | table always, hard-coded result at loop goal (D-05) | Core Value keeps "hard-coded result when unsure" |
| GD-5 evidence | reading / coverage tool | reading (D-06) | no install; house tooling is Phase 35 |
| GD-6 line | transformation needs it or not | as stated (D-07) | mess may stay for refactor |
| Hand-back trigger | after two candidates / at the first contradiction | first contradiction, once per test (D-08) | a second candidate cannot fix a contradicted expectation |
| Hand-back outside loop | hand to red / stop | stop with both tests named (D-08) | no red step outside the loop |
| Red's rule | edit as today / only with a quoted sentence | quoted sentence, else stop (D-09) | SPEC R7 |
| Run-output home | each skill + check / one shared file | each skill + check-skills phrase (D-12, D-13) | each skill runs tests at its own step |
| Plan shape | one plan / two sequential | two sequential (D-16) | both touch tddux-green SKILL.md |

## Deferred

- Transcript grader for filtered output, apply-session re-counts (Phase 36); coverage-tool use (Phase 35).

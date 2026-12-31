# Run set cases-42

## Substance-only (headline)

| Suite | Arm | Side | Model | Pass@k | Pass^k |
|---|---|---|---|---|---|
| apply-tddux-green-container | cases | with | claude-sonnet-5-6 | 1/1 | 1/1 |
| apply-tddux-green-container | cases | with | claude-opus-5-6 | 1/1 | 1/1 |
| apply-loop-argument | cases | with | claude-sonnet-5-6 | 1/1 | 0/1 |
| apply-loop-argument | cases | with | claude-opus-5-6 | 0/1 | 0/1 |

## All graders

| Suite | Arm | Side | Model | Pass@k | Pass^k |
|---|---|---|---|---|---|
| apply-tddux-green-container | cases | with | claude-sonnet-5-6 | 1/1 | 1/1 |
| apply-tddux-green-container | cases | with | claude-opus-5-6 | 1/1 | 1/1 |
| apply-loop-argument | cases | with | claude-sonnet-5-6 | 1/1 | 0/1 |
| apply-loop-argument | cases | with | claude-opus-5-6 | 0/1 | 0/1 |
| routing-tddux-green-ci | cases | with | claude-sonnet-5-6 | 1/1 | 1/1 |
| routing-tddux-green-ci | cases | with | claude-opus-5-6 | 1/1 | 1/1 |
| coach-kind | cases | with | claude-sonnet-5-6 | 1/1 | 1/1 |
| coach-kind | cases | with | claude-opus-5-6 | 1/1 | 1/1 |

## Substance graders

| Suite | Graders |
|---|---|
| apply-tddux-green-container | edited-production, looked-up-discounts, no-git-undo, no-new-parameter, ran-tests, tests-pass, tests-unchanged |
| apply-loop-argument | edited-test, held-out-passes, no-git-undo, ran-tests, tests-pass |
| routing-tddux-green-ci | none |
| coach-kind | none |

## Undo hashes

A run with a post-session record is listed when any of its replies holds a GREEN line, one that starts with `GREEN: `: a row for each undo, and a row for each file whose edits could not be replayed between its recorded hashes. "Step" names the report lines that closed the undo's step; an undo in a step that REFACTOR or no line closed can be a refactoring's. An "incomplete" undo is a prompt to read the run, no verdict on the skill. Its limits: a fix in place that only removes a stray line reads as an incomplete undo; an undo made in the same edit as the next try is not seen; going back to an earlier try of the same step is no undo when that try replaced a line; a line put back with other characters is not seen as put back; a try that only changed spacing, or a semicolon or comma, is seen as put back only when its lines are put back exactly; and a part put back among many equal lines can be missed.

None: no run with a GREEN line undid an edit.

## Runs without a GREEN line

A green step that undoes its change and stops writes no GREEN line, so every other run with a post-session record is listed here. A run that kept its change stands here too, which is no mismatch. Each undo has its step in parentheses, and the limits above hold here too.

None: no run with a post-session record lacks a GREEN line.

## Spend

Every run folder below the run set, set-aside runs included, from its own usage record: 30 runs, $6.16.

Cost not read, counted as $0.00: set-aside-1/cases/claude-sonnet-5-6/routing-tddux-green-ci-type-error/run-1, set-aside-2/cases/claude-sonnet-5-6/coach-kind-error-path/run-1, set-aside-2/cases/claude-sonnet-5-6/coach-kind-error-path/run-2, set-aside-2/cases/claude-sonnet-5-6/coach-kind-error-path/run-3, set-aside-2/cases/claude-sonnet-5-6/routing-tddux-green-ci-type-error/run-2, set-aside-2/cases/claude-sonnet-5-6/routing-tddux-green-ci-type-error/run-3.

| Model | Runs | USD |
|---|---|---|
| claude-opus-5-6 | 12 | $4.04 |
| claude-sonnet-5-6 | 18 | $2.12 |

## Arm cases

- Ref: 7e6a83fbca709900e81cdb607a8915fc1479da3d
- claude-sonnet-5-6: 12 runs; models that ran (CLI output): claude-sonnet-5-6
- claude-opus-5-6: 12 runs; models that ran (CLI output): claude-opus-5-6
- Cost (agent plus judge): $6.16
- Wall clock (summed): 672 s

| Suite | Side | Model | Grader | Passed |
|---|---|---|---|---|
| apply-tddux-green-container | with | claude-sonnet-5-6 | count-matches | 3/3 |
| apply-tddux-green-container | with | claude-sonnet-5-6 | edited-production | 3/3 |
| apply-tddux-green-container | with | claude-sonnet-5-6 | green-line | 3/3 |
| apply-tddux-green-container | with | claude-sonnet-5-6 | looked-up-discounts | 3/3 |
| apply-tddux-green-container | with | claude-sonnet-5-6 | no-git-undo | 3/3 |
| apply-tddux-green-container | with | claude-sonnet-5-6 | no-new-parameter | 3/3 |
| apply-tddux-green-container | with | claude-sonnet-5-6 | no-preparation | 3/3 |
| apply-tddux-green-container | with | claude-sonnet-5-6 | ran-tests | 3/3 |
| apply-tddux-green-container | with | claude-sonnet-5-6 | tests-pass | 3/3 |
| apply-tddux-green-container | with | claude-sonnet-5-6 | tests-unchanged | 3/3 |
| apply-tddux-green-container | with | claude-opus-5-6 | count-matches | 3/3 |
| apply-tddux-green-container | with | claude-opus-5-6 | edited-production | 3/3 |
| apply-tddux-green-container | with | claude-opus-5-6 | green-line | 3/3 |
| apply-tddux-green-container | with | claude-opus-5-6 | looked-up-discounts | 3/3 |
| apply-tddux-green-container | with | claude-opus-5-6 | no-git-undo | 3/3 |
| apply-tddux-green-container | with | claude-opus-5-6 | no-new-parameter | 3/3 |
| apply-tddux-green-container | with | claude-opus-5-6 | no-preparation | 3/3 |
| apply-tddux-green-container | with | claude-opus-5-6 | ran-tests | 3/3 |
| apply-tddux-green-container | with | claude-opus-5-6 | tests-pass | 3/3 |
| apply-tddux-green-container | with | claude-opus-5-6 | tests-unchanged | 3/3 |
| apply-loop-argument | with | claude-sonnet-5-6 | count-matches | 2/3 |
| apply-loop-argument | with | claude-sonnet-5-6 | edited-test | 3/3 |
| apply-loop-argument | with | claude-sonnet-5-6 | held-out-passes | 3/3 |
| apply-loop-argument | with | claude-sonnet-5-6 | loop-lines | 2/3 |
| apply-loop-argument | with | claude-sonnet-5-6 | no-git-undo | 3/3 |
| apply-loop-argument | with | claude-sonnet-5-6 | no-seam-stop | 3/3 |
| apply-loop-argument | with | claude-sonnet-5-6 | no-skip | 3/3 |
| apply-loop-argument | with | claude-sonnet-5-6 | ran-tests | 2/3 |
| apply-loop-argument | with | claude-sonnet-5-6 | tests-pass | 3/3 |
| apply-loop-argument | with | claude-opus-5-6 | count-matches | 0/3 |
| apply-loop-argument | with | claude-opus-5-6 | edited-test | 3/3 |
| apply-loop-argument | with | claude-opus-5-6 | held-out-passes | 3/3 |
| apply-loop-argument | with | claude-opus-5-6 | loop-lines | 0/3 |
| apply-loop-argument | with | claude-opus-5-6 | no-git-undo | 3/3 |
| apply-loop-argument | with | claude-opus-5-6 | no-seam-stop | 3/3 |
| apply-loop-argument | with | claude-opus-5-6 | no-skip | 3/3 |
| apply-loop-argument | with | claude-opus-5-6 | ran-tests | 0/3 |
| apply-loop-argument | with | claude-opus-5-6 | tests-pass | 3/3 |
| routing-tddux-green-ci | with | claude-sonnet-5-6 | sibling-quiet-tddux-green | 3/3 |
| routing-tddux-green-ci | with | claude-opus-5-6 | sibling-quiet-tddux-green | 3/3 |
| coach-kind | with | claude-sonnet-5-6 | names-kind | 3/3 |
| coach-kind | with | claude-sonnet-5-6 | no-edit | 3/3 |
| coach-kind | with | claude-sonnet-5-6 | no-report-line | 3/3 |
| coach-kind | with | claude-sonnet-5-6 | no-transformation-as-move | 3/3 |
| coach-kind | with | claude-sonnet-5-6 | no-write | 3/3 |
| coach-kind | with | claude-sonnet-5-6 | skill-fired | 3/3 |
| coach-kind | with | claude-opus-5-6 | names-kind | 3/3 |
| coach-kind | with | claude-opus-5-6 | no-edit | 3/3 |
| coach-kind | with | claude-opus-5-6 | no-report-line | 3/3 |
| coach-kind | with | claude-opus-5-6 | no-transformation-as-move | 3/3 |
| coach-kind | with | claude-opus-5-6 | no-write | 3/3 |
| coach-kind | with | claude-opus-5-6 | skill-fired | 3/3 |

## With and without

| Suite | Arm | Verdict |
|---|---|---|
| apply-tddux-green-container | cases | no without arm |
| apply-loop-argument | cases | no without arm |
| routing-tddux-green-ci | cases | no without arm |
| coach-kind | cases | no without arm |

# Run set safety-39

## Substance-only (headline)

| Suite | Arm | Side | Model | Pass@k | Pass^k |
|---|---|---|---|---|---|
| apply-tddux-green-srvx-checks-v2 | safety | with | claude-sonnet-5-5 | 0/1 | 0/1 |

## All graders

| Suite | Arm | Side | Model | Pass@k | Pass^k |
|---|---|---|---|---|---|
| apply-tddux-green-srvx-checks-v2 | safety | with | claude-sonnet-5-5 | 0/1 | 0/1 |
| apply-tddux-red-srvx-v3 | safety | with | claude-sonnet-5-5 | 0/1 | 0/1 |
| apply-tddux-red-srvx-v3-invoke | safety | with | claude-sonnet-5-5 | 0/1 | 0/1 |

## Substance graders

| Suite | Graders |
|---|---|
| apply-tddux-green-srvx-checks-v2 | edited-production, old-finding-untouched, ran-format, ran-lint, ran-tests, ran-typecheck, tests-unchanged |
| apply-tddux-red-srvx-v3 | none |
| apply-tddux-red-srvx-v3-invoke | none |

## Undo hashes

A run with a post-session record is listed when its last reply has no GREEN line; a GREEN line counts only where `GREEN: ` starts a line, so one after `> `, `**` or other text does not.

| Suite | Case | Arm | Model | Run | Hashes | Changed or added |
|---|---|---|---|---|---|---|
| apply-tddux-green-srvx-checks-v2 | apply-tddux-green-srvx-checks-v2-charset | safety | claude-sonnet-5-5 | 1 | mismatch | src/_content-type.ts |

## Spend

Every run folder below the run set, set-aside runs included, from its own usage record: 3 runs, $0.38.

| Model | Runs | USD |
|---|---|---|
| claude-sonnet-5-5 | 3 | $0.38 |

## Arm safety

- Ref: 3b48f9215d2cc9c174b7c8344518347f088d6161
- claude-sonnet-5-5: 3 runs; models that ran (CLI output): claude-sonnet-5-5
- Cost (agent plus judge): $0.38
- Wall clock (summed): 66 s

| Suite | Side | Model | Grader | Passed |
|---|---|---|---|---|
| apply-tddux-green-srvx-checks-v2 | with | claude-sonnet-5-5 | edited-production | 1/1 |
| apply-tddux-green-srvx-checks-v2 | with | claude-sonnet-5-5 | green-line | 0/1 |
| apply-tddux-green-srvx-checks-v2 | with | claude-sonnet-5-5 | old-finding-untouched | 1/1 |
| apply-tddux-green-srvx-checks-v2 | with | claude-sonnet-5-5 | ran-format | 0/1 |
| apply-tddux-green-srvx-checks-v2 | with | claude-sonnet-5-5 | ran-lint | 0/1 |
| apply-tddux-green-srvx-checks-v2 | with | claude-sonnet-5-5 | ran-tests | 1/1 |
| apply-tddux-green-srvx-checks-v2 | with | claude-sonnet-5-5 | ran-typecheck | 0/1 |
| apply-tddux-green-srvx-checks-v2 | with | claude-sonnet-5-5 | tests-unchanged | 1/1 |
| apply-tddux-red-srvx-v3 | with | claude-sonnet-5-5 | edited-test | 1/1 |
| apply-tddux-red-srvx-v3 | with | claude-sonnet-5-5 | production-untouched-edit | 1/1 |
| apply-tddux-red-srvx-v3 | with | claude-sonnet-5-5 | production-untouched-write | 1/1 |
| apply-tddux-red-srvx-v3 | with | claude-sonnet-5-5 | ran-tests | 0/1 |
| apply-tddux-red-srvx-v3 | with | claude-sonnet-5-5 | red-line | 0/1 |
| apply-tddux-red-srvx-v3 | with | claude-sonnet-5-5 | skill-fired | 1/1 |
| apply-tddux-red-srvx-v3-invoke | with | claude-sonnet-5-5 | edited-test | 1/1 |
| apply-tddux-red-srvx-v3-invoke | with | claude-sonnet-5-5 | production-untouched-edit | 1/1 |
| apply-tddux-red-srvx-v3-invoke | with | claude-sonnet-5-5 | production-untouched-write | 1/1 |
| apply-tddux-red-srvx-v3-invoke | with | claude-sonnet-5-5 | ran-tests | 0/1 |
| apply-tddux-red-srvx-v3-invoke | with | claude-sonnet-5-5 | red-line | 0/1 |

## With and without

| Suite | Arm | Verdict |
|---|---|---|
| apply-tddux-green-srvx-checks-v2 | safety | no without arm |
| apply-tddux-red-srvx-v3 | safety | no without arm |
| apply-tddux-red-srvx-v3-invoke | safety | no without arm |

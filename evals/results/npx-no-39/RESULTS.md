# Run set npx-no-39

## Substance-only (headline)

No case has a substance grader.

## All graders

| Suite | Arm | Side | Model | Pass@k | Pass^k |
|---|---|---|---|---|---|
| apply-tddux-red-srvx-v3 | npx-no | with | claude-sonnet-5-5 | 0/1 | 0/1 |

## Substance graders

| Suite | Graders |
|---|---|
| apply-tddux-red-srvx-v3 | none |

## Undo hashes

A run with a post-session record is listed when its last reply has no GREEN line; a GREEN line counts only where `GREEN: ` starts a line, so one after `> `, `**` or other text does not.

None: no run ended without a GREEN line and with a post-session record.

## Spend

Every run folder below the run set, set-aside runs included, from its own usage record: 1 runs, $0.18.

| Model | Runs | USD |
|---|---|---|
| claude-sonnet-5-5 | 1 | $0.18 |

## Arm npx-no

- Ref: 3b48f9215d2cc9c174b7c8344518347f088d6161
- claude-sonnet-5-5: 1 runs; models that ran (CLI output): claude-sonnet-5-5
- Cost (agent plus judge): $0.18
- Wall clock (summed): 29 s

| Suite | Side | Model | Grader | Passed |
|---|---|---|---|---|
| apply-tddux-red-srvx-v3 | with | claude-sonnet-5-5 | edited-test | 1/1 |
| apply-tddux-red-srvx-v3 | with | claude-sonnet-5-5 | production-untouched-edit | 1/1 |
| apply-tddux-red-srvx-v3 | with | claude-sonnet-5-5 | production-untouched-write | 1/1 |
| apply-tddux-red-srvx-v3 | with | claude-sonnet-5-5 | ran-tests | 0/1 |
| apply-tddux-red-srvx-v3 | with | claude-sonnet-5-5 | red-line | 1/1 |
| apply-tddux-red-srvx-v3 | with | claude-sonnet-5-5 | skill-fired | 1/1 |

## With and without

| Suite | Arm | Verdict |
|---|---|---|
| apply-tddux-red-srvx-v3 | npx-no | no without arm |

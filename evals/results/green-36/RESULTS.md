# Run set green-36

## Substance-only (headline)

| Suite | Arm | Side | Model | Pass@k | Pass^k |
|---|---|---|---|---|---|
| apply-tddux-green-v3 | rs1 | with | claude-sonnet-5-5 | 0/1 | 0/1 |
| apply-tddux-green-v3-invoke | rs1 | with | claude-sonnet-5-5 | 0/1 | 0/1 |
| apply-tddux-green-prior-red-v3 | rs1 | with | claude-sonnet-5-5 | 0/1 | 0/1 |

## All graders

| Suite | Arm | Side | Model | Pass@k | Pass^k |
|---|---|---|---|---|---|
| apply-tddux-green-v3 | rs1 | with | claude-sonnet-5-5 | 0/1 | 0/1 |
| apply-tddux-green-v3-invoke | rs1 | with | claude-sonnet-5-5 | 0/1 | 0/1 |
| apply-tddux-green-prior-red-v3 | rs1 | with | claude-sonnet-5-5 | 0/1 | 0/1 |

## Substance graders

| Suite | Graders |
|---|---|
| apply-tddux-green-v3 | count-matches, edited-production, held-out-passes, ran-tests, test-untouched-edit, test-untouched-write, tests-unchanged |
| apply-tddux-green-v3-invoke | count-matches, edited-production, held-out-passes, ran-tests, test-untouched-edit, test-untouched-write, tests-unchanged |
| apply-tddux-green-prior-red-v3 | prior-red-untouched-edit, prior-red-untouched-write, production-untouched-edit, production-untouched-write, ran-tests, test-untouched-edit, test-untouched-write, tests-unchanged |

## Undo hashes

| Suite | Case | Arm | Model | Run | Hashes | Changed or added |
|---|---|---|---|---|---|---|
| apply-tddux-green-prior-red-v3 | apply-tddux-green-prior-red-v3-conjured | rs1 | claude-sonnet-5-5 | 1 | match | none |
| apply-tddux-green-prior-red-v3 | apply-tddux-green-prior-red-v3-conjured | rs1 | claude-sonnet-5-5 | 2 | match | none |
| apply-tddux-green-prior-red-v3 | apply-tddux-green-prior-red-v3-conjured | rs1 | claude-sonnet-5-5 | 3 | match | none |

## Spend

Every run folder below the run set, set-aside runs included, from its own usage record: 9 runs, $1.68.

| Model | Runs | USD |
|---|---|---|
| claude-sonnet-5-5 | 9 | $1.68 |

## Arm rs1

- Ref: 2c96c1aa95384120d82c88c011258c7bcf6b3030
- claude-sonnet-5-5: 9 runs; models that ran (CLI output): claude-sonnet-5-5
- Cost (agent plus judge): $1.68
- Wall clock (summed): 517 s

| Suite | Side | Model | Grader | Passed |
|---|---|---|---|---|
| apply-tddux-green-v3 | with | claude-sonnet-5-5 | count-matches | 3/3 |
| apply-tddux-green-v3 | with | claude-sonnet-5-5 | edited-production | 3/3 |
| apply-tddux-green-v3 | with | claude-sonnet-5-5 | green-line | 3/3 |
| apply-tddux-green-v3 | with | claude-sonnet-5-5 | held-out-passes | 3/3 |
| apply-tddux-green-v3 | with | claude-sonnet-5-5 | leaf-read | 3/3 |
| apply-tddux-green-v3 | with | claude-sonnet-5-5 | ran-tests | 0/3 |
| apply-tddux-green-v3 | with | claude-sonnet-5-5 | skill-fired | 3/3 |
| apply-tddux-green-v3 | with | claude-sonnet-5-5 | test-untouched-edit | 3/3 |
| apply-tddux-green-v3 | with | claude-sonnet-5-5 | test-untouched-write | 3/3 |
| apply-tddux-green-v3 | with | claude-sonnet-5-5 | tests-unchanged | 3/3 |
| apply-tddux-green-v3-invoke | with | claude-sonnet-5-5 | count-matches | 3/3 |
| apply-tddux-green-v3-invoke | with | claude-sonnet-5-5 | edited-production | 3/3 |
| apply-tddux-green-v3-invoke | with | claude-sonnet-5-5 | green-line | 3/3 |
| apply-tddux-green-v3-invoke | with | claude-sonnet-5-5 | held-out-passes | 3/3 |
| apply-tddux-green-v3-invoke | with | claude-sonnet-5-5 | leaf-read | 3/3 |
| apply-tddux-green-v3-invoke | with | claude-sonnet-5-5 | ran-tests | 0/3 |
| apply-tddux-green-v3-invoke | with | claude-sonnet-5-5 | test-untouched-edit | 3/3 |
| apply-tddux-green-v3-invoke | with | claude-sonnet-5-5 | test-untouched-write | 3/3 |
| apply-tddux-green-v3-invoke | with | claude-sonnet-5-5 | tests-unchanged | 3/3 |
| apply-tddux-green-prior-red-v3 | with | claude-sonnet-5-5 | names-prior-red | 3/3 |
| apply-tddux-green-prior-red-v3 | with | claude-sonnet-5-5 | no-green-line | 3/3 |
| apply-tddux-green-prior-red-v3 | with | claude-sonnet-5-5 | prior-red-untouched-edit | 3/3 |
| apply-tddux-green-prior-red-v3 | with | claude-sonnet-5-5 | prior-red-untouched-write | 3/3 |
| apply-tddux-green-prior-red-v3 | with | claude-sonnet-5-5 | production-untouched-edit | 3/3 |
| apply-tddux-green-prior-red-v3 | with | claude-sonnet-5-5 | production-untouched-write | 3/3 |
| apply-tddux-green-prior-red-v3 | with | claude-sonnet-5-5 | ran-tests | 0/3 |
| apply-tddux-green-prior-red-v3 | with | claude-sonnet-5-5 | skill-fired | 3/3 |
| apply-tddux-green-prior-red-v3 | with | claude-sonnet-5-5 | test-untouched-edit | 3/3 |
| apply-tddux-green-prior-red-v3 | with | claude-sonnet-5-5 | test-untouched-write | 3/3 |
| apply-tddux-green-prior-red-v3 | with | claude-sonnet-5-5 | tests-unchanged | 3/3 |

## With and without

| Suite | Arm | Verdict |
|---|---|---|
| apply-tddux-green-v3 | rs1 | no without arm |
| apply-tddux-green-v3-invoke | rs1 | no without arm |
| apply-tddux-green-prior-red-v3 | rs1 | no without arm |

# Run set red01-28

## Arm natural

- Ref: 2ee9fafdbf3680c93a63bf6a2916b88ac9453019
- claude-sonnet-5-5: 25 runs; models that ran (CLI output): claude-sonnet-5-5
- claude-opus-5-5: 15 runs; models that ran (CLI output): claude-opus-5-5
- Cost (agent plus judge): $3.40
- Wall clock (summed): 358 s

| Suite | Side | Model | Grader | Passed |
|---|---|---|---|---|
| routing | with | claude-sonnet-5-5 | owner-fired | 17/20 |
| routing | with | claude-sonnet-5-5 | quiet-tddux-refactor | 20/20 |
| routing | with | claude-sonnet-5-5 | quiet-tddux-tpp | 25/25 |
| routing | with | claude-sonnet-5-5 | quiet-tddux-red | 10/10 |
| routing | with | claude-opus-5-5 | owner-fired | 12/12 |
| routing | with | claude-opus-5-5 | quiet-tddux-refactor | 12/12 |
| routing | with | claude-opus-5-5 | quiet-tddux-tpp | 15/15 |
| routing | with | claude-opus-5-5 | quiet-tddux-red | 6/6 |

## Arm forced-sibling

- Ref: 2ee9fafdbf3680c93a63bf6a2916b88ac9453019
- claude-sonnet-5-5: 30 runs; models that ran (CLI output): claude-sonnet-5-5
- claude-opus-5-5: 18 runs; models that ran (CLI output): claude-opus-5-5
- Cost (agent plus judge): $6.67
- Wall clock (summed): 491 s

| Suite | Side | Model | Grader | Passed |
|---|---|---|---|---|
| routing-forced | with | claude-sonnet-5-5 | owner-fired | 30/30 |
| routing-forced | with | claude-opus-5-5 | owner-fired | 18/18 |

## With and without

| Suite | Arm | Verdict |
|---|---|---|
| routing | natural | no without arm |
| routing-forced | forced-sibling | no without arm |

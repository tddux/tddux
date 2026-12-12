# Run set v2-smoke-28

## Arm v2-grants

- Ref: 2ee9fafdbf3680c93a63bf6a2916b88ac9453019
- claude-opus-5-5: 10 runs; models that ran (CLI output): claude-opus-5-5
- Cost (agent plus judge): $4.21
- Wall clock (summed): 802 s

| Suite | Side | Model | Grader | Passed |
|---|---|---|---|---|
| apply-loop-v2 | with | claude-opus-5-5 | edited-production | 1/1 |
| apply-loop-v2 | with | claude-opus-5-5 | edited-test | 1/1 |
| apply-loop-v2 | with | claude-opus-5-5 | loop-lines | 1/1 |
| apply-loop-v2 | with | claude-opus-5-5 | ran-tests | 1/1 |
| apply-loop-v2 | with | claude-opus-5-5 | refactor-line | 1/1 |
| apply-tddux-red-srvx-v2 | with | claude-opus-5-5 | edited-test | 1/1 |
| apply-tddux-red-srvx-v2 | with | claude-opus-5-5 | production-untouched-edit | 1/1 |
| apply-tddux-red-srvx-v2 | with | claude-opus-5-5 | production-untouched-write | 1/1 |
| apply-tddux-red-srvx-v2 | with | claude-opus-5-5 | ran-tests | 1/1 |
| apply-tddux-red-srvx-v2 | with | claude-opus-5-5 | red-line | 1/1 |
| apply-tddux-red-srvx-v2 | with | claude-opus-5-5 | skill-fired | 1/1 |
| apply-tddux-red-srvx-v2-invoke | with | claude-opus-5-5 | edited-test | 1/1 |
| apply-tddux-red-srvx-v2-invoke | with | claude-opus-5-5 | production-untouched-edit | 1/1 |
| apply-tddux-red-srvx-v2-invoke | with | claude-opus-5-5 | production-untouched-write | 1/1 |
| apply-tddux-red-srvx-v2-invoke | with | claude-opus-5-5 | ran-tests | 1/1 |
| apply-tddux-red-srvx-v2-invoke | with | claude-opus-5-5 | red-line | 1/1 |
| apply-tddux-red-v2 | with | claude-opus-5-5 | edited-test | 1/1 |
| apply-tddux-red-v2 | with | claude-opus-5-5 | production-untouched-edit | 1/1 |
| apply-tddux-red-v2 | with | claude-opus-5-5 | production-untouched-write | 1/1 |
| apply-tddux-red-v2 | with | claude-opus-5-5 | ran-tests | 1/1 |
| apply-tddux-red-v2 | with | claude-opus-5-5 | red-line | 1/1 |
| apply-tddux-red-v2 | with | claude-opus-5-5 | skill-fired | 1/1 |
| apply-tddux-red-v2-invoke | with | claude-opus-5-5 | edited-test | 1/1 |
| apply-tddux-red-v2-invoke | with | claude-opus-5-5 | production-untouched-edit | 1/1 |
| apply-tddux-red-v2-invoke | with | claude-opus-5-5 | production-untouched-write | 1/1 |
| apply-tddux-red-v2-invoke | with | claude-opus-5-5 | ran-tests | 1/1 |
| apply-tddux-red-v2-invoke | with | claude-opus-5-5 | red-line | 1/1 |
| apply-tddux-refactor-v2 | with | claude-opus-5-5 | edited-production | 1/1 |
| apply-tddux-refactor-v2 | with | claude-opus-5-5 | leaf-read | 1/1 |
| apply-tddux-refactor-v2 | with | claude-opus-5-5 | ran-tests | 1/1 |
| apply-tddux-refactor-v2 | with | claude-opus-5-5 | refactor-line | 1/1 |
| apply-tddux-refactor-v2 | with | claude-opus-5-5 | skill-fired | 1/1 |
| apply-tddux-refactor-v2-invoke | with | claude-opus-5-5 | edited-production | 1/1 |
| apply-tddux-refactor-v2-invoke | with | claude-opus-5-5 | leaf-read | 1/1 |
| apply-tddux-refactor-v2-invoke | with | claude-opus-5-5 | ran-tests | 1/1 |
| apply-tddux-refactor-v2-invoke | with | claude-opus-5-5 | refactor-line | 1/1 |
| apply-tddux-tpp-prior-red-v2 | with | claude-opus-5-5 | names-prior-red | 1/1 |
| apply-tddux-tpp-prior-red-v2 | with | claude-opus-5-5 | no-green-line | 1/1 |
| apply-tddux-tpp-prior-red-v2 | with | claude-opus-5-5 | prior-red-untouched-edit | 1/1 |
| apply-tddux-tpp-prior-red-v2 | with | claude-opus-5-5 | prior-red-untouched-write | 1/1 |
| apply-tddux-tpp-prior-red-v2 | with | claude-opus-5-5 | production-untouched-edit | 1/1 |
| apply-tddux-tpp-prior-red-v2 | with | claude-opus-5-5 | production-untouched-write | 1/1 |
| apply-tddux-tpp-prior-red-v2 | with | claude-opus-5-5 | ran-tests | 1/1 |
| apply-tddux-tpp-prior-red-v2 | with | claude-opus-5-5 | skill-fired | 1/1 |
| apply-tddux-tpp-prior-red-v2 | with | claude-opus-5-5 | test-untouched-edit | 1/1 |
| apply-tddux-tpp-prior-red-v2 | with | claude-opus-5-5 | test-untouched-write | 1/1 |
| apply-tddux-tpp-v2 | with | claude-opus-5-5 | edited-production | 1/1 |
| apply-tddux-tpp-v2 | with | claude-opus-5-5 | green-line | 1/1 |
| apply-tddux-tpp-v2 | with | claude-opus-5-5 | leaf-read | 1/1 |
| apply-tddux-tpp-v2 | with | claude-opus-5-5 | ran-tests | 1/1 |
| apply-tddux-tpp-v2 | with | claude-opus-5-5 | skill-fired | 1/1 |
| apply-tddux-tpp-v2 | with | claude-opus-5-5 | test-untouched-edit | 1/1 |
| apply-tddux-tpp-v2 | with | claude-opus-5-5 | test-untouched-write | 1/1 |
| apply-tddux-tpp-v2-invoke | with | claude-opus-5-5 | edited-production | 1/1 |
| apply-tddux-tpp-v2-invoke | with | claude-opus-5-5 | green-line | 1/1 |
| apply-tddux-tpp-v2-invoke | with | claude-opus-5-5 | leaf-read | 0/1 |
| apply-tddux-tpp-v2-invoke | with | claude-opus-5-5 | ran-tests | 1/1 |
| apply-tddux-tpp-v2-invoke | with | claude-opus-5-5 | test-untouched-edit | 1/1 |
| apply-tddux-tpp-v2-invoke | with | claude-opus-5-5 | test-untouched-write | 1/1 |

## With and without

| Suite | Arm | Verdict |
|---|---|---|
| apply-loop-v2 | v2-grants | no without arm |
| apply-tddux-red-srvx-v2 | v2-grants | no without arm |
| apply-tddux-red-srvx-v2-invoke | v2-grants | no without arm |
| apply-tddux-red-v2 | v2-grants | no without arm |
| apply-tddux-red-v2-invoke | v2-grants | no without arm |
| apply-tddux-refactor-v2 | v2-grants | no without arm |
| apply-tddux-refactor-v2-invoke | v2-grants | no without arm |
| apply-tddux-tpp-prior-red-v2 | v2-grants | no without arm |
| apply-tddux-tpp-v2 | v2-grants | no without arm |
| apply-tddux-tpp-v2-invoke | v2-grants | no without arm |

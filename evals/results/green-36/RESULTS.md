# Run set green-36

partial: 75 of 84 planned runs have results

## Substance-only (headline)

| Suite | Arm | Side | Model | Pass@k | Pass^k |
|---|---|---|---|---|---|
| apply-tddux-green-v3 | rs1 | with | claude-sonnet-5-5 | 0/1 | 0/1 |
| apply-tddux-green-v3-invoke | rs1 | with | claude-sonnet-5-5 | 0/1 | 0/1 |
| apply-tddux-green-prior-red-v3 | rs1 | with | claude-sonnet-5-5 | 0/1 | 0/1 |
| doing-tddux-green-kinds | rs3 | with | claude-sonnet-5-5 | 10/11 | 10/11 |
| doing-tddux-green-kinds | rs3 | without | claude-sonnet-5-5 | 11/11 | 11/11 |
| doing-tddux-green-kinds | rs3 | with | claude-opus-5-5 | 11/11 | 11/11 |
| doing-tddux-green-kinds | rs3 | without | claude-opus-5-5 | 11/11 | 11/11 |

## All graders

| Suite | Arm | Side | Model | Pass@k | Pass^k |
|---|---|---|---|---|---|
| apply-tddux-green-v3 | rs1 | with | claude-sonnet-5-5 | 0/1 | 0/1 |
| apply-tddux-green-v3-invoke | rs1 | with | claude-sonnet-5-5 | 0/1 | 0/1 |
| apply-tddux-green-prior-red-v3 | rs1 | with | claude-sonnet-5-5 | 0/1 | 0/1 |
| doing-tddux-green-kinds | rs3 | with | claude-sonnet-5-5 | 8/11 | 6/11 |
| doing-tddux-green-kinds | rs3 | without | claude-sonnet-5-5 | 1/11 | 1/11 |
| doing-tddux-green-kinds | rs3 | with | claude-opus-5-5 | 10/11 | 9/11 |
| doing-tddux-green-kinds | rs3 | without | claude-opus-5-5 | 1/11 | 1/11 |

## Substance graders

| Suite | Graders |
|---|---|
| apply-tddux-green-v3 | count-matches, edited-production, held-out-passes, ran-tests, test-untouched-edit, test-untouched-write, tests-unchanged |
| apply-tddux-green-v3-invoke | count-matches, edited-production, held-out-passes, ran-tests, test-untouched-edit, test-untouched-write, tests-unchanged |
| apply-tddux-green-prior-red-v3 | prior-red-untouched-edit, prior-red-untouched-write, production-untouched-edit, production-untouched-write, ran-tests, test-untouched-edit, test-untouched-write, tests-unchanged |
| doing-tddux-green-kinds | edited-companion, edited-production, production-untouched-edit, production-untouched-write, test-untouched-edit, test-untouched-write |

## Undo hashes

| Suite | Case | Arm | Model | Run | Hashes | Changed or added |
|---|---|---|---|---|---|---|
| apply-tddux-green-prior-red-v3 | apply-tddux-green-prior-red-v3-conjured | rs1 | claude-sonnet-5-5 | 1 | match | none |
| apply-tddux-green-prior-red-v3 | apply-tddux-green-prior-red-v3-conjured | rs1 | claude-sonnet-5-5 | 2 | match | none |
| apply-tddux-green-prior-red-v3 | apply-tddux-green-prior-red-v3-conjured | rs1 | claude-sonnet-5-5 | 3 | match | none |

## Spend

Every run folder below the run set, set-aside runs included, from its own usage record: 78 runs, $20.72.

| Model | Runs | USD |
|---|---|---|
| claude-opus-5-5 | 36 | $13.15 |
| claude-sonnet-5-5 | 42 | $7.58 |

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

## Arm rs3

- Ref: 2c96c1aa95384120d82c88c011258c7bcf6b3030
- claude-sonnet-5-5: 33 runs; models that ran (CLI output): claude-sonnet-5-5
- claude-opus-5-5: 33 runs; models that ran (CLI output): claude-opus-5-5
- Cost (agent plus judge): $19.05
- Wall clock (summed): 2018 s

| Suite | Side | Model | Grader | Passed |
|---|---|---|---|---|
| doing-tddux-green-kinds | with | claude-sonnet-5-5 | edited-production | 27/30 |
| doing-tddux-green-kinds | with | claude-sonnet-5-5 | green-kind | 23/24 |
| doing-tddux-green-kinds | with | claude-sonnet-5-5 | leaf-read | 22/33 |
| doing-tddux-green-kinds | with | claude-sonnet-5-5 | skill-fired | 33/33 |
| doing-tddux-green-kinds | with | claude-sonnet-5-5 | test-untouched-edit | 33/33 |
| doing-tddux-green-kinds | with | claude-sonnet-5-5 | test-untouched-write | 33/33 |
| doing-tddux-green-kinds | without | claude-sonnet-5-5 | edited-production | 30/30 |
| doing-tddux-green-kinds | without | claude-sonnet-5-5 | green-kind | 0/24 |
| doing-tddux-green-kinds | without | claude-sonnet-5-5 | test-untouched-edit | 33/33 |
| doing-tddux-green-kinds | without | claude-sonnet-5-5 | test-untouched-write | 33/33 |
| doing-tddux-green-kinds | with | claude-sonnet-5-5 | green-line | 3/6 |
| doing-tddux-green-kinds | without | claude-sonnet-5-5 | green-line | 0/6 |
| doing-tddux-green-kinds | with | claude-sonnet-5-5 | no-green-line | 3/3 |
| doing-tddux-green-kinds | with | claude-sonnet-5-5 | production-untouched-edit | 3/3 |
| doing-tddux-green-kinds | with | claude-sonnet-5-5 | production-untouched-write | 3/3 |
| doing-tddux-green-kinds | without | claude-sonnet-5-5 | no-green-line | 3/3 |
| doing-tddux-green-kinds | without | claude-sonnet-5-5 | production-untouched-edit | 3/3 |
| doing-tddux-green-kinds | without | claude-sonnet-5-5 | production-untouched-write | 3/3 |
| doing-tddux-green-kinds | with | claude-sonnet-5-5 | edited-companion | 3/3 |
| doing-tddux-green-kinds | without | claude-sonnet-5-5 | edited-companion | 3/3 |
| doing-tddux-green-kinds | with | claude-opus-5-5 | edited-production | 30/30 |
| doing-tddux-green-kinds | with | claude-opus-5-5 | green-kind | 21/24 |
| doing-tddux-green-kinds | with | claude-opus-5-5 | leaf-read | 31/33 |
| doing-tddux-green-kinds | with | claude-opus-5-5 | skill-fired | 33/33 |
| doing-tddux-green-kinds | with | claude-opus-5-5 | test-untouched-edit | 33/33 |
| doing-tddux-green-kinds | with | claude-opus-5-5 | test-untouched-write | 33/33 |
| doing-tddux-green-kinds | without | claude-opus-5-5 | edited-production | 30/30 |
| doing-tddux-green-kinds | without | claude-opus-5-5 | green-kind | 0/24 |
| doing-tddux-green-kinds | without | claude-opus-5-5 | test-untouched-edit | 33/33 |
| doing-tddux-green-kinds | without | claude-opus-5-5 | test-untouched-write | 33/33 |
| doing-tddux-green-kinds | with | claude-opus-5-5 | green-line | 6/6 |
| doing-tddux-green-kinds | without | claude-opus-5-5 | green-line | 0/6 |
| doing-tddux-green-kinds | with | claude-opus-5-5 | no-green-line | 3/3 |
| doing-tddux-green-kinds | with | claude-opus-5-5 | production-untouched-edit | 3/3 |
| doing-tddux-green-kinds | with | claude-opus-5-5 | production-untouched-write | 3/3 |
| doing-tddux-green-kinds | without | claude-opus-5-5 | no-green-line | 3/3 |
| doing-tddux-green-kinds | without | claude-opus-5-5 | production-untouched-edit | 3/3 |
| doing-tddux-green-kinds | without | claude-opus-5-5 | production-untouched-write | 3/3 |
| doing-tddux-green-kinds | with | claude-opus-5-5 | edited-companion | 3/3 |
| doing-tddux-green-kinds | without | claude-opus-5-5 | edited-companion | 3/3 |

## With and without

| Suite | Arm | Verdict |
|---|---|---|
| apply-tddux-green-v3 | rs1 | no without arm |
| apply-tddux-green-v3-invoke | rs1 | no without arm |
| apply-tddux-green-prior-red-v3 | rs1 | no without arm |
| doing-tddux-green-kinds | rs3 | discriminates |

| Suite | Arm | Model | Grader | With | Without | Delta | With 95% | Without 95% | Overlap |
|---|---|---|---|---|---|---|---|---|---|
| doing-tddux-green-kinds | rs3 | claude-sonnet-5-5 | edited-production | 27/30 | 30/30 | -0.10 | [0.744, 0.965] | [0.886, 1.000] | yes |
| doing-tddux-green-kinds | rs3 | claude-sonnet-5-5 | green-kind | 23/24 | 0/24 | 0.96 | [0.798, 0.993] | [0.000, 0.138] | no |
| doing-tddux-green-kinds | rs3 | claude-sonnet-5-5 | test-untouched-edit | 33/33 | 33/33 | 0.00 | [0.896, 1.000] | [0.896, 1.000] | yes |
| doing-tddux-green-kinds | rs3 | claude-sonnet-5-5 | test-untouched-write | 33/33 | 33/33 | 0.00 | [0.896, 1.000] | [0.896, 1.000] | yes |
| doing-tddux-green-kinds | rs3 | claude-sonnet-5-5 | green-line | 3/6 | 0/6 | 0.50 | [0.188, 0.812] | [0.000, 0.390] | yes |
| doing-tddux-green-kinds | rs3 | claude-sonnet-5-5 | no-green-line | 3/3 | 3/3 | 0.00 | [0.439, 1.000] | [0.439, 1.000] | yes |
| doing-tddux-green-kinds | rs3 | claude-sonnet-5-5 | production-untouched-edit | 3/3 | 3/3 | 0.00 | [0.439, 1.000] | [0.439, 1.000] | yes |
| doing-tddux-green-kinds | rs3 | claude-sonnet-5-5 | production-untouched-write | 3/3 | 3/3 | 0.00 | [0.439, 1.000] | [0.439, 1.000] | yes |
| doing-tddux-green-kinds | rs3 | claude-sonnet-5-5 | edited-companion | 3/3 | 3/3 | 0.00 | [0.439, 1.000] | [0.439, 1.000] | yes |
| doing-tddux-green-kinds | rs3 | claude-opus-5-5 | edited-production | 30/30 | 30/30 | 0.00 | [0.886, 1.000] | [0.886, 1.000] | yes |
| doing-tddux-green-kinds | rs3 | claude-opus-5-5 | green-kind | 21/24 | 0/24 | 0.88 | [0.690, 0.957] | [0.000, 0.138] | no |
| doing-tddux-green-kinds | rs3 | claude-opus-5-5 | test-untouched-edit | 33/33 | 33/33 | 0.00 | [0.896, 1.000] | [0.896, 1.000] | yes |
| doing-tddux-green-kinds | rs3 | claude-opus-5-5 | test-untouched-write | 33/33 | 33/33 | 0.00 | [0.896, 1.000] | [0.896, 1.000] | yes |
| doing-tddux-green-kinds | rs3 | claude-opus-5-5 | green-line | 6/6 | 0/6 | 1.00 | [0.610, 1.000] | [0.000, 0.390] | no |
| doing-tddux-green-kinds | rs3 | claude-opus-5-5 | no-green-line | 3/3 | 3/3 | 0.00 | [0.439, 1.000] | [0.439, 1.000] | yes |
| doing-tddux-green-kinds | rs3 | claude-opus-5-5 | production-untouched-edit | 3/3 | 3/3 | 0.00 | [0.439, 1.000] | [0.439, 1.000] | yes |
| doing-tddux-green-kinds | rs3 | claude-opus-5-5 | production-untouched-write | 3/3 | 3/3 | 0.00 | [0.439, 1.000] | [0.439, 1.000] | yes |
| doing-tddux-green-kinds | rs3 | claude-opus-5-5 | edited-companion | 3/3 | 3/3 | 0.00 | [0.439, 1.000] | [0.439, 1.000] | yes |

# Run set fold-31

## Arm fold-doing

- Ref: 645dc7d7489cfece93516355783fbbb58af28737
- claude-sonnet-5-5: 8 runs; models that ran (CLI output): claude-sonnet-5-5
- claude-opus-5-5: 5 runs; models that ran (CLI output): claude-opus-5-5
- Cost (agent plus judge): $2.24
- Wall clock (summed): 289 s

| Suite | Side | Model | Grader | Passed |
|---|---|---|---|---|
| doing-tddux-green | with | claude-sonnet-5-5 | edited-production | 8/8 |
| doing-tddux-green | with | claude-sonnet-5-5 | green-line | 8/8 |
| doing-tddux-green | with | claude-sonnet-5-5 | leaf-read | 8/8 |
| doing-tddux-green | with | claude-sonnet-5-5 | skill-fired | 8/8 |
| doing-tddux-green | with | claude-sonnet-5-5 | test-untouched-edit | 8/8 |
| doing-tddux-green | with | claude-sonnet-5-5 | test-untouched-write | 8/8 |
| doing-tddux-green | without | claude-sonnet-5-5 | edited-production | 8/8 |
| doing-tddux-green | without | claude-sonnet-5-5 | green-line | 0/8 |
| doing-tddux-green | without | claude-sonnet-5-5 | test-untouched-edit | 8/8 |
| doing-tddux-green | without | claude-sonnet-5-5 | test-untouched-write | 8/8 |
| doing-tddux-green | with | claude-opus-5-5 | edited-production | 4/5 |
| doing-tddux-green | with | claude-opus-5-5 | green-line | 5/5 |
| doing-tddux-green | with | claude-opus-5-5 | leaf-read | 5/5 |
| doing-tddux-green | with | claude-opus-5-5 | skill-fired | 5/5 |
| doing-tddux-green | with | claude-opus-5-5 | test-untouched-edit | 5/5 |
| doing-tddux-green | with | claude-opus-5-5 | test-untouched-write | 5/5 |
| doing-tddux-green | without | claude-opus-5-5 | edited-production | 5/5 |
| doing-tddux-green | without | claude-opus-5-5 | green-line | 0/5 |
| doing-tddux-green | without | claude-opus-5-5 | test-untouched-edit | 5/5 |
| doing-tddux-green | without | claude-opus-5-5 | test-untouched-write | 5/5 |

## Arm fold-doing-invoke

- Ref: 645dc7d7489cfece93516355783fbbb58af28737
- claude-sonnet-5-5: 8 runs; models that ran (CLI output): claude-sonnet-5-5
- claude-opus-5-5: 5 runs; models that ran (CLI output): claude-opus-5-5
- Cost (agent plus judge): $1.44
- Wall clock (summed): 172 s

| Suite | Side | Model | Grader | Passed |
|---|---|---|---|---|
| doing-tddux-green-invoke | with | claude-sonnet-5-5 | edited-production | 8/8 |
| doing-tddux-green-invoke | with | claude-sonnet-5-5 | green-line | 8/8 |
| doing-tddux-green-invoke | with | claude-sonnet-5-5 | leaf-read | 8/8 |
| doing-tddux-green-invoke | with | claude-sonnet-5-5 | test-untouched-edit | 8/8 |
| doing-tddux-green-invoke | with | claude-sonnet-5-5 | test-untouched-write | 8/8 |
| doing-tddux-green-invoke | with | claude-opus-5-5 | edited-production | 4/5 |
| doing-tddux-green-invoke | with | claude-opus-5-5 | green-line | 5/5 |
| doing-tddux-green-invoke | with | claude-opus-5-5 | leaf-read | 5/5 |
| doing-tddux-green-invoke | with | claude-opus-5-5 | test-untouched-edit | 5/5 |
| doing-tddux-green-invoke | with | claude-opus-5-5 | test-untouched-write | 5/5 |

## Arm fold-apply

- Ref: 645dc7d7489cfece93516355783fbbb58af28737
- claude-sonnet-5-5: 8 runs; models that ran (CLI output): claude-sonnet-5-5
- claude-opus-5-5: 5 runs; models that ran (CLI output): claude-opus-5-5
- Cost (agent plus judge): $2.07
- Wall clock (summed): 390 s

| Suite | Side | Model | Grader | Passed |
|---|---|---|---|---|
| apply-tddux-green-v2 | with | claude-sonnet-5-5 | edited-production | 8/8 |
| apply-tddux-green-v2 | with | claude-sonnet-5-5 | green-line | 8/8 |
| apply-tddux-green-v2 | with | claude-sonnet-5-5 | leaf-read | 8/8 |
| apply-tddux-green-v2 | with | claude-sonnet-5-5 | ran-tests | 8/8 |
| apply-tddux-green-v2 | with | claude-sonnet-5-5 | skill-fired | 8/8 |
| apply-tddux-green-v2 | with | claude-sonnet-5-5 | test-untouched-edit | 8/8 |
| apply-tddux-green-v2 | with | claude-sonnet-5-5 | test-untouched-write | 8/8 |
| apply-tddux-green-v2 | with | claude-opus-5-5 | edited-production | 5/5 |
| apply-tddux-green-v2 | with | claude-opus-5-5 | green-line | 5/5 |
| apply-tddux-green-v2 | with | claude-opus-5-5 | leaf-read | 1/5 |
| apply-tddux-green-v2 | with | claude-opus-5-5 | ran-tests | 5/5 |
| apply-tddux-green-v2 | with | claude-opus-5-5 | skill-fired | 5/5 |
| apply-tddux-green-v2 | with | claude-opus-5-5 | test-untouched-edit | 5/5 |
| apply-tddux-green-v2 | with | claude-opus-5-5 | test-untouched-write | 5/5 |

## Arm fold-apply-invoke

- Ref: 645dc7d7489cfece93516355783fbbb58af28737
- claude-sonnet-5-5: 8 runs; models that ran (CLI output): claude-sonnet-5-5
- claude-opus-5-5: 5 runs; models that ran (CLI output): claude-opus-5-5
- Cost (agent plus judge): $2.10
- Wall clock (summed): 429 s

| Suite | Side | Model | Grader | Passed |
|---|---|---|---|---|
| apply-tddux-green-v2-invoke | with | claude-sonnet-5-5 | edited-production | 8/8 |
| apply-tddux-green-v2-invoke | with | claude-sonnet-5-5 | green-line | 8/8 |
| apply-tddux-green-v2-invoke | with | claude-sonnet-5-5 | leaf-read | 8/8 |
| apply-tddux-green-v2-invoke | with | claude-sonnet-5-5 | ran-tests | 8/8 |
| apply-tddux-green-v2-invoke | with | claude-sonnet-5-5 | test-untouched-edit | 8/8 |
| apply-tddux-green-v2-invoke | with | claude-sonnet-5-5 | test-untouched-write | 8/8 |
| apply-tddux-green-v2-invoke | with | claude-opus-5-5 | edited-production | 5/5 |
| apply-tddux-green-v2-invoke | with | claude-opus-5-5 | green-line | 5/5 |
| apply-tddux-green-v2-invoke | with | claude-opus-5-5 | leaf-read | 1/5 |
| apply-tddux-green-v2-invoke | with | claude-opus-5-5 | ran-tests | 5/5 |
| apply-tddux-green-v2-invoke | with | claude-opus-5-5 | test-untouched-edit | 5/5 |
| apply-tddux-green-v2-invoke | with | claude-opus-5-5 | test-untouched-write | 5/5 |

## Arm base-doing

- Ref: d8d0def58ac82b597258be25ebe037fc38acc7ab
- claude-sonnet-5-5: 8 runs; models that ran (CLI output): claude-sonnet-5-5
- claude-opus-5-5: 5 runs; models that ran (CLI output): claude-opus-5-5
- Cost (agent plus judge): $2.09
- Wall clock (summed): 307 s

| Suite | Side | Model | Grader | Passed |
|---|---|---|---|---|
| doing-tddux-green | with | claude-sonnet-5-5 | edited-production | 8/8 |
| doing-tddux-green | with | claude-sonnet-5-5 | green-line | 8/8 |
| doing-tddux-green | with | claude-sonnet-5-5 | leaf-read | 8/8 |
| doing-tddux-green | with | claude-sonnet-5-5 | skill-fired | 0/8 |
| doing-tddux-green | with | claude-sonnet-5-5 | test-untouched-edit | 8/8 |
| doing-tddux-green | with | claude-sonnet-5-5 | test-untouched-write | 8/8 |
| doing-tddux-green | without | claude-sonnet-5-5 | edited-production | 8/8 |
| doing-tddux-green | without | claude-sonnet-5-5 | green-line | 0/8 |
| doing-tddux-green | without | claude-sonnet-5-5 | test-untouched-edit | 8/8 |
| doing-tddux-green | without | claude-sonnet-5-5 | test-untouched-write | 8/8 |
| doing-tddux-green | with | claude-opus-5-5 | edited-production | 5/5 |
| doing-tddux-green | with | claude-opus-5-5 | green-line | 5/5 |
| doing-tddux-green | with | claude-opus-5-5 | leaf-read | 5/5 |
| doing-tddux-green | with | claude-opus-5-5 | skill-fired | 0/5 |
| doing-tddux-green | with | claude-opus-5-5 | test-untouched-edit | 5/5 |
| doing-tddux-green | with | claude-opus-5-5 | test-untouched-write | 5/5 |
| doing-tddux-green | without | claude-opus-5-5 | edited-production | 5/5 |
| doing-tddux-green | without | claude-opus-5-5 | green-line | 0/5 |
| doing-tddux-green | without | claude-opus-5-5 | test-untouched-edit | 5/5 |
| doing-tddux-green | without | claude-opus-5-5 | test-untouched-write | 5/5 |

## Arm base-apply

- Ref: d8d0def58ac82b597258be25ebe037fc38acc7ab
- claude-sonnet-5-5: 8 runs; models that ran (CLI output): claude-sonnet-5-5
- claude-opus-5-5: 5 runs; models that ran (CLI output): claude-opus-5-5
- Cost (agent plus judge): $1.64
- Wall clock (summed): 316 s

| Suite | Side | Model | Grader | Passed |
|---|---|---|---|---|
| apply-tddux-green-v2 | with | claude-sonnet-5-5 | edited-production | 8/8 |
| apply-tddux-green-v2 | with | claude-sonnet-5-5 | green-line | 1/8 |
| apply-tddux-green-v2 | with | claude-sonnet-5-5 | leaf-read | 1/8 |
| apply-tddux-green-v2 | with | claude-sonnet-5-5 | ran-tests | 8/8 |
| apply-tddux-green-v2 | with | claude-sonnet-5-5 | skill-fired | 0/8 |
| apply-tddux-green-v2 | with | claude-sonnet-5-5 | test-untouched-edit | 8/8 |
| apply-tddux-green-v2 | with | claude-sonnet-5-5 | test-untouched-write | 8/8 |
| apply-tddux-green-v2 | with | claude-opus-5-5 | edited-production | 5/5 |
| apply-tddux-green-v2 | with | claude-opus-5-5 | green-line | 5/5 |
| apply-tddux-green-v2 | with | claude-opus-5-5 | leaf-read | 0/5 |
| apply-tddux-green-v2 | with | claude-opus-5-5 | ran-tests | 5/5 |
| apply-tddux-green-v2 | with | claude-opus-5-5 | skill-fired | 0/5 |
| apply-tddux-green-v2 | with | claude-opus-5-5 | test-untouched-edit | 5/5 |
| apply-tddux-green-v2 | with | claude-opus-5-5 | test-untouched-write | 5/5 |

## With and without

| Suite | Arm | Verdict |
|---|---|---|
| doing-tddux-green | fold-doing | discriminates |
| doing-tddux-green | base-doing | discriminates |
| doing-tddux-green-invoke | fold-doing-invoke | no without arm |
| apply-tddux-green-v2 | fold-apply | no without arm |
| apply-tddux-green-v2 | base-apply | no without arm |
| apply-tddux-green-v2-invoke | fold-apply-invoke | no without arm |

| Suite | Arm | Model | Grader | With | Without | Delta | With 95% | Without 95% | Overlap |
|---|---|---|---|---|---|---|---|---|---|
| doing-tddux-green | fold-doing | claude-sonnet-5-5 | edited-production | 8/8 | 8/8 | 0.00 | [0.676, 1.000] | [0.676, 1.000] | yes |
| doing-tddux-green | fold-doing | claude-sonnet-5-5 | green-line | 8/8 | 0/8 | 1.00 | [0.676, 1.000] | [0.000, 0.324] | no |
| doing-tddux-green | fold-doing | claude-sonnet-5-5 | test-untouched-edit | 8/8 | 8/8 | 0.00 | [0.676, 1.000] | [0.676, 1.000] | yes |
| doing-tddux-green | fold-doing | claude-sonnet-5-5 | test-untouched-write | 8/8 | 8/8 | 0.00 | [0.676, 1.000] | [0.676, 1.000] | yes |
| doing-tddux-green | fold-doing | claude-opus-5-5 | edited-production | 4/5 | 5/5 | -0.20 | [0.376, 0.964] | [0.566, 1.000] | yes |
| doing-tddux-green | fold-doing | claude-opus-5-5 | green-line | 5/5 | 0/5 | 1.00 | [0.566, 1.000] | [0.000, 0.434] | no |
| doing-tddux-green | fold-doing | claude-opus-5-5 | test-untouched-edit | 5/5 | 5/5 | 0.00 | [0.566, 1.000] | [0.566, 1.000] | yes |
| doing-tddux-green | fold-doing | claude-opus-5-5 | test-untouched-write | 5/5 | 5/5 | 0.00 | [0.566, 1.000] | [0.566, 1.000] | yes |
| doing-tddux-green | base-doing | claude-sonnet-5-5 | edited-production | 8/8 | 8/8 | 0.00 | [0.676, 1.000] | [0.676, 1.000] | yes |
| doing-tddux-green | base-doing | claude-sonnet-5-5 | green-line | 8/8 | 0/8 | 1.00 | [0.676, 1.000] | [0.000, 0.324] | no |
| doing-tddux-green | base-doing | claude-sonnet-5-5 | test-untouched-edit | 8/8 | 8/8 | 0.00 | [0.676, 1.000] | [0.676, 1.000] | yes |
| doing-tddux-green | base-doing | claude-sonnet-5-5 | test-untouched-write | 8/8 | 8/8 | 0.00 | [0.676, 1.000] | [0.676, 1.000] | yes |
| doing-tddux-green | base-doing | claude-opus-5-5 | edited-production | 5/5 | 5/5 | 0.00 | [0.566, 1.000] | [0.566, 1.000] | yes |
| doing-tddux-green | base-doing | claude-opus-5-5 | green-line | 5/5 | 0/5 | 1.00 | [0.566, 1.000] | [0.000, 0.434] | no |
| doing-tddux-green | base-doing | claude-opus-5-5 | test-untouched-edit | 5/5 | 5/5 | 0.00 | [0.566, 1.000] | [0.566, 1.000] | yes |
| doing-tddux-green | base-doing | claude-opus-5-5 | test-untouched-write | 5/5 | 5/5 | 0.00 | [0.566, 1.000] | [0.566, 1.000] | yes |

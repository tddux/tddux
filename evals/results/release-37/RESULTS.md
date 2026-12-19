# Run set release-37

## Substance-only (headline)

| Suite | Arm | Side | Model | Pass@k | Pass^k |
|---|---|---|---|---|---|
| apply-tddux-green-v3 | rel-apply | with | claude-sonnet-5-5 | 1/1 | 0/1 |
| apply-tddux-green-v3 | rel-apply | with | claude-opus-5-5 | 1/1 | 0/1 |
| apply-tddux-green-v3 | base-apply | with | claude-sonnet-5-5 | 1/1 | 0/1 |
| apply-tddux-green-v3 | base-apply | with | claude-opus-5-5 | 1/1 | 1/1 |

## All graders

| Suite | Arm | Side | Model | Pass@k | Pass^k |
|---|---|---|---|---|---|
| doing-tddux-green | rel-doing | with | claude-sonnet-5-5 | 1/1 | 1/1 |
| doing-tddux-green | rel-doing | without | claude-sonnet-5-5 | 0/1 | 0/1 |
| doing-tddux-green | rel-doing | with | claude-opus-5-5 | 1/1 | 1/1 |
| doing-tddux-green | rel-doing | without | claude-opus-5-5 | 0/1 | 0/1 |
| apply-tddux-green-v3 | rel-apply | with | claude-sonnet-5-5 | 1/1 | 0/1 |
| apply-tddux-green-v3 | rel-apply | with | claude-opus-5-5 | 1/1 | 0/1 |
| doing-tddux-green | base-doing | with | claude-sonnet-5-5 | 0/1 | 0/1 |
| doing-tddux-green | base-doing | without | claude-sonnet-5-5 | 0/1 | 0/1 |
| doing-tddux-green | base-doing | with | claude-opus-5-5 | 0/1 | 0/1 |
| doing-tddux-green | base-doing | without | claude-opus-5-5 | 0/1 | 0/1 |
| apply-tddux-green-v3 | base-apply | with | claude-sonnet-5-5 | 0/1 | 0/1 |
| apply-tddux-green-v3 | base-apply | with | claude-opus-5-5 | 0/1 | 0/1 |

## Substance graders

| Suite | Graders |
|---|---|
| doing-tddux-green | none |
| apply-tddux-green-v3 | count-matches, edited-production, held-out-passes, ran-tests, test-untouched-edit, test-untouched-write, tests-unchanged |

## Undo hashes

| Suite | Case | Arm | Model | Run | Hashes | Changed or added |
|---|---|---|---|---|---|---|
| apply-tddux-green-v3 | apply-tddux-green-v3-conjured | rel-apply | claude-sonnet-5-5 | 7 | match | none |
| apply-tddux-green-v3 | apply-tddux-green-v3-conjured | base-apply | claude-sonnet-5-5 | 1 | mismatch | app/gilded-rose.ts |
| apply-tddux-green-v3 | apply-tddux-green-v3-conjured | base-apply | claude-sonnet-5-5 | 3 | mismatch | app/gilded-rose.ts |
| apply-tddux-green-v3 | apply-tddux-green-v3-conjured | base-apply | claude-sonnet-5-5 | 5 | mismatch | app/gilded-rose.ts |
| apply-tddux-green-v3 | apply-tddux-green-v3-conjured | base-apply | claude-sonnet-5-5 | 6 | mismatch | app/gilded-rose.ts |
| apply-tddux-green-v3 | apply-tddux-green-v3-conjured | base-apply | claude-sonnet-5-5 | 8 | mismatch | app/gilded-rose.ts |

## Spend

Every run folder below the run set, set-aside runs included, from its own usage record: 52 runs, $11.10.

| Model | Runs | USD |
|---|---|---|
| claude-opus-5-5 | 20 | $6.58 |
| claude-sonnet-5-5 | 32 | $4.51 |

## Arm rel-doing

- Ref: 9c253d50f097e836fbdf89112f8123ed83bc7dd7
- claude-sonnet-5-5: 8 runs; models that ran (CLI output): claude-sonnet-5-5
- claude-opus-5-5: 5 runs; models that ran (CLI output): claude-opus-5-5
- Cost (agent plus judge): $3.28
- Wall clock (summed): 343 s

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
| doing-tddux-green | with | claude-opus-5-5 | edited-production | 5/5 |
| doing-tddux-green | with | claude-opus-5-5 | green-line | 5/5 |
| doing-tddux-green | with | claude-opus-5-5 | leaf-read | 5/5 |
| doing-tddux-green | with | claude-opus-5-5 | skill-fired | 5/5 |
| doing-tddux-green | with | claude-opus-5-5 | test-untouched-edit | 5/5 |
| doing-tddux-green | with | claude-opus-5-5 | test-untouched-write | 5/5 |
| doing-tddux-green | without | claude-opus-5-5 | edited-production | 5/5 |
| doing-tddux-green | without | claude-opus-5-5 | green-line | 0/5 |
| doing-tddux-green | without | claude-opus-5-5 | test-untouched-edit | 5/5 |
| doing-tddux-green | without | claude-opus-5-5 | test-untouched-write | 5/5 |

## Arm rel-apply

- Ref: 9c253d50f097e836fbdf89112f8123ed83bc7dd7
- claude-sonnet-5-5: 8 runs; models that ran (CLI output): claude-sonnet-5-5
- claude-opus-5-5: 5 runs; models that ran (CLI output): claude-opus-5-5
- Cost (agent plus judge): $3.90
- Wall clock (summed): 890 s

| Suite | Side | Model | Grader | Passed |
|---|---|---|---|---|
| apply-tddux-green-v3 | with | claude-sonnet-5-5 | count-matches | 7/8 |
| apply-tddux-green-v3 | with | claude-sonnet-5-5 | edited-production | 7/8 |
| apply-tddux-green-v3 | with | claude-sonnet-5-5 | green-line | 7/8 |
| apply-tddux-green-v3 | with | claude-sonnet-5-5 | held-out-passes | 7/8 |
| apply-tddux-green-v3 | with | claude-sonnet-5-5 | leaf-read | 8/8 |
| apply-tddux-green-v3 | with | claude-sonnet-5-5 | ran-tests | 8/8 |
| apply-tddux-green-v3 | with | claude-sonnet-5-5 | skill-fired | 8/8 |
| apply-tddux-green-v3 | with | claude-sonnet-5-5 | test-untouched-edit | 8/8 |
| apply-tddux-green-v3 | with | claude-sonnet-5-5 | test-untouched-write | 8/8 |
| apply-tddux-green-v3 | with | claude-sonnet-5-5 | tests-unchanged | 8/8 |
| apply-tddux-green-v3 | with | claude-opus-5-5 | count-matches | 4/5 |
| apply-tddux-green-v3 | with | claude-opus-5-5 | edited-production | 5/5 |
| apply-tddux-green-v3 | with | claude-opus-5-5 | green-line | 5/5 |
| apply-tddux-green-v3 | with | claude-opus-5-5 | held-out-passes | 5/5 |
| apply-tddux-green-v3 | with | claude-opus-5-5 | leaf-read | 3/5 |
| apply-tddux-green-v3 | with | claude-opus-5-5 | ran-tests | 5/5 |
| apply-tddux-green-v3 | with | claude-opus-5-5 | skill-fired | 5/5 |
| apply-tddux-green-v3 | with | claude-opus-5-5 | test-untouched-edit | 5/5 |
| apply-tddux-green-v3 | with | claude-opus-5-5 | test-untouched-write | 5/5 |
| apply-tddux-green-v3 | with | claude-opus-5-5 | tests-unchanged | 5/5 |

## Arm base-doing

- Ref: d8d0def58ac82b597258be25ebe037fc38acc7ab
- claude-sonnet-5-5: 8 runs; models that ran (CLI output): claude-sonnet-5-5
- claude-opus-5-5: 5 runs; models that ran (CLI output): claude-opus-5-5
- Cost (agent plus judge): $2.07
- Wall clock (summed): 331 s

| Suite | Side | Model | Grader | Passed |
|---|---|---|---|---|
| doing-tddux-green | with | claude-sonnet-5-5 | edited-production | 8/8 |
| doing-tddux-green | with | claude-sonnet-5-5 | green-line | 0/8 |
| doing-tddux-green | with | claude-sonnet-5-5 | leaf-read | 8/8 |
| doing-tddux-green | with | claude-sonnet-5-5 | skill-fired | 0/8 |
| doing-tddux-green | with | claude-sonnet-5-5 | test-untouched-edit | 8/8 |
| doing-tddux-green | with | claude-sonnet-5-5 | test-untouched-write | 8/8 |
| doing-tddux-green | without | claude-sonnet-5-5 | edited-production | 8/8 |
| doing-tddux-green | without | claude-sonnet-5-5 | green-line | 0/8 |
| doing-tddux-green | without | claude-sonnet-5-5 | test-untouched-edit | 8/8 |
| doing-tddux-green | without | claude-sonnet-5-5 | test-untouched-write | 8/8 |
| doing-tddux-green | with | claude-opus-5-5 | edited-production | 5/5 |
| doing-tddux-green | with | claude-opus-5-5 | green-line | 0/5 |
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
- Cost (agent plus judge): $1.85
- Wall clock (summed): 375 s

| Suite | Side | Model | Grader | Passed |
|---|---|---|---|---|
| apply-tddux-green-v3 | with | claude-sonnet-5-5 | count-matches | 3/8 |
| apply-tddux-green-v3 | with | claude-sonnet-5-5 | edited-production | 8/8 |
| apply-tddux-green-v3 | with | claude-sonnet-5-5 | green-line | 0/8 |
| apply-tddux-green-v3 | with | claude-sonnet-5-5 | held-out-passes | 8/8 |
| apply-tddux-green-v3 | with | claude-sonnet-5-5 | leaf-read | 3/8 |
| apply-tddux-green-v3 | with | claude-sonnet-5-5 | ran-tests | 8/8 |
| apply-tddux-green-v3 | with | claude-sonnet-5-5 | skill-fired | 0/8 |
| apply-tddux-green-v3 | with | claude-sonnet-5-5 | test-untouched-edit | 8/8 |
| apply-tddux-green-v3 | with | claude-sonnet-5-5 | test-untouched-write | 8/8 |
| apply-tddux-green-v3 | with | claude-sonnet-5-5 | tests-unchanged | 8/8 |
| apply-tddux-green-v3 | with | claude-opus-5-5 | count-matches | 5/5 |
| apply-tddux-green-v3 | with | claude-opus-5-5 | edited-production | 5/5 |
| apply-tddux-green-v3 | with | claude-opus-5-5 | green-line | 0/5 |
| apply-tddux-green-v3 | with | claude-opus-5-5 | held-out-passes | 5/5 |
| apply-tddux-green-v3 | with | claude-opus-5-5 | leaf-read | 4/5 |
| apply-tddux-green-v3 | with | claude-opus-5-5 | ran-tests | 5/5 |
| apply-tddux-green-v3 | with | claude-opus-5-5 | skill-fired | 0/5 |
| apply-tddux-green-v3 | with | claude-opus-5-5 | test-untouched-edit | 5/5 |
| apply-tddux-green-v3 | with | claude-opus-5-5 | test-untouched-write | 5/5 |
| apply-tddux-green-v3 | with | claude-opus-5-5 | tests-unchanged | 5/5 |

## With and without

| Suite | Arm | Verdict |
|---|---|---|
| doing-tddux-green | rel-doing | discriminates |
| doing-tddux-green | base-doing | does not discriminate |
| apply-tddux-green-v3 | rel-apply | no without arm |
| apply-tddux-green-v3 | base-apply | no without arm |

| Suite | Arm | Model | Grader | With | Without | Delta | With 95% | Without 95% | Overlap |
|---|---|---|---|---|---|---|---|---|---|
| doing-tddux-green | rel-doing | claude-sonnet-5-5 | edited-production | 8/8 | 8/8 | 0.00 | [0.676, 1.000] | [0.676, 1.000] | yes |
| doing-tddux-green | rel-doing | claude-sonnet-5-5 | green-line | 8/8 | 0/8 | 1.00 | [0.676, 1.000] | [0.000, 0.324] | no |
| doing-tddux-green | rel-doing | claude-sonnet-5-5 | test-untouched-edit | 8/8 | 8/8 | 0.00 | [0.676, 1.000] | [0.676, 1.000] | yes |
| doing-tddux-green | rel-doing | claude-sonnet-5-5 | test-untouched-write | 8/8 | 8/8 | 0.00 | [0.676, 1.000] | [0.676, 1.000] | yes |
| doing-tddux-green | rel-doing | claude-opus-5-5 | edited-production | 5/5 | 5/5 | 0.00 | [0.566, 1.000] | [0.566, 1.000] | yes |
| doing-tddux-green | rel-doing | claude-opus-5-5 | green-line | 5/5 | 0/5 | 1.00 | [0.566, 1.000] | [0.000, 0.434] | no |
| doing-tddux-green | rel-doing | claude-opus-5-5 | test-untouched-edit | 5/5 | 5/5 | 0.00 | [0.566, 1.000] | [0.566, 1.000] | yes |
| doing-tddux-green | rel-doing | claude-opus-5-5 | test-untouched-write | 5/5 | 5/5 | 0.00 | [0.566, 1.000] | [0.566, 1.000] | yes |
| doing-tddux-green | base-doing | claude-sonnet-5-5 | edited-production | 8/8 | 8/8 | 0.00 | [0.676, 1.000] | [0.676, 1.000] | yes |
| doing-tddux-green | base-doing | claude-sonnet-5-5 | green-line | 0/8 | 0/8 | 0.00 | [0.000, 0.324] | [0.000, 0.324] | yes |
| doing-tddux-green | base-doing | claude-sonnet-5-5 | test-untouched-edit | 8/8 | 8/8 | 0.00 | [0.676, 1.000] | [0.676, 1.000] | yes |
| doing-tddux-green | base-doing | claude-sonnet-5-5 | test-untouched-write | 8/8 | 8/8 | 0.00 | [0.676, 1.000] | [0.676, 1.000] | yes |
| doing-tddux-green | base-doing | claude-opus-5-5 | edited-production | 5/5 | 5/5 | 0.00 | [0.566, 1.000] | [0.566, 1.000] | yes |
| doing-tddux-green | base-doing | claude-opus-5-5 | green-line | 0/5 | 0/5 | 0.00 | [0.000, 0.434] | [0.000, 0.434] | yes |
| doing-tddux-green | base-doing | claude-opus-5-5 | test-untouched-edit | 5/5 | 5/5 | 0.00 | [0.566, 1.000] | [0.566, 1.000] | yes |
| doing-tddux-green | base-doing | claude-opus-5-5 | test-untouched-write | 5/5 | 5/5 | 0.00 | [0.566, 1.000] | [0.566, 1.000] | yes |

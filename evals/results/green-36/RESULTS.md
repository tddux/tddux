# Run set green-36

## Substance-only (headline)

| Suite | Arm | Side | Model | Pass@k | Pass^k |
|---|---|---|---|---|---|
| apply-tddux-green-v3 | rs1 | with | claude-sonnet-5-5 | 1/1 | 1/1 |
| apply-tddux-green-v3 | rs1 | with | claude-opus-5-5 | 1/1 | 0/1 |
| apply-tddux-green-v3-invoke | rs1 | with | claude-sonnet-5-5 | 1/1 | 1/1 |
| apply-tddux-green-v3-invoke | rs1 | with | claude-opus-5-5 | 1/1 | 0/1 |
| apply-tddux-green-prior-red-v3 | rs1 | with | claude-sonnet-5-5 | 1/1 | 1/1 |
| apply-tddux-green-prior-red-v3 | rs1 | with | claude-opus-5-5 | 1/1 | 1/1 |
| apply-tddux-green-importer | rs2 | with | claude-sonnet-5-5 | 0/1 | 0/1 |
| apply-tddux-green-importer | rs2 | with | claude-opus-5-5 | 0/1 | 0/1 |
| apply-tddux-green-srvx-checks | rs2 | with | claude-sonnet-5-5 | 1/1 | 0/1 |
| apply-tddux-green-srvx-checks | rs2 | with | claude-opus-5-5 | 1/1 | 1/1 |
| apply-tddux-green-caller | rs2 | with | claude-sonnet-5-5 | 1/1 | 1/1 |
| apply-tddux-green-caller | rs2 | with | claude-opus-5-5 | 1/1 | 1/1 |
| doing-tddux-green-kinds | rs3 | with | claude-sonnet-5-5 | 10/11 | 10/11 |
| doing-tddux-green-kinds | rs3 | without | claude-sonnet-5-5 | 11/11 | 11/11 |
| doing-tddux-green-kinds | rs3 | with | claude-opus-5-5 | 11/11 | 11/11 |
| doing-tddux-green-kinds | rs3 | without | claude-opus-5-5 | 11/11 | 11/11 |
| doing-tddux-green-held-out | rs3b | with | claude-sonnet-5-5 | 4/4 | 4/4 |
| doing-tddux-green-held-out | rs3b | without | claude-sonnet-5-5 | 4/4 | 4/4 |
| doing-tddux-green-held-out | rs3b | with | claude-opus-5-5 | 4/4 | 4/4 |
| doing-tddux-green-held-out | rs3b | without | claude-opus-5-5 | 4/4 | 4/4 |
| routing-tddux-green-kinds | rs4 | with | claude-sonnet-5-5 | 11/11 | 9/11 |
| routing-tddux-green-kinds | rs4 | with | claude-opus-5-5 | 11/11 | 11/11 |
| apply-tddux-green-not-open | rs5 | with | claude-sonnet-5-5 | 1/1 | 0/1 |
| apply-tddux-green-not-open | rs5 | with | claude-opus-5-5 | 1/1 | 1/1 |
| apply-loop-prep | rs5 | with | claude-sonnet-5-5 | 0/1 | 0/1 |
| apply-loop-prep | rs5 | with | claude-opus-5-5 | 0/1 | 0/1 |
| apply-loop-spent-budget | rs5 | with | claude-sonnet-5-5 | 1/1 | 0/1 |
| apply-loop-spent-budget | rs5 | with | claude-opus-5-5 | 1/1 | 1/1 |
| apply-tddux-green-command-source | rs5 | with | claude-sonnet-5-5 | 3/4 | 2/4 |
| apply-tddux-green-command-source | rs5 | with | claude-opus-5-5 | 4/4 | 1/4 |
| doing-tddux-green-held-out | rs9 | with | claude-sonnet-5-5 | 4/4 | 4/4 |
| doing-tddux-green-held-out | rs9 | without | claude-sonnet-5-5 | 4/4 | 4/4 |
| routing-tddux-green-kinds | rs9 | with | claude-sonnet-5-5 | 10/11 | 8/11 |
| doing-tddux-green-kinds | rs9 | with | claude-sonnet-5-5 | 3/4 | 3/4 |
| doing-tddux-green-kinds | rs9 | without | claude-sonnet-5-5 | 4/4 | 3/4 |
| apply-tddux-green-not-open | rs9 | with | claude-sonnet-5-5 | 1/1 | 0/1 |
| doing-tddux-green-kinds | rs9o | with | claude-opus-5-5 | 1/1 | 1/1 |
| doing-tddux-green-kinds | rs9o | without | claude-opus-5-5 | 1/1 | 1/1 |
| doing-tddux-green-held-out | rs9o | with | claude-opus-5-5 | 4/4 | 3/4 |
| doing-tddux-green-held-out | rs9o | without | claude-opus-5-5 | 4/4 | 4/4 |
| doing-tddux-green-kinds | rs9b | with | claude-sonnet-5-5 | 3/3 | 3/3 |
| doing-tddux-green-kinds | rs9b | without | claude-sonnet-5-5 | 3/3 | 3/3 |
| doing-tddux-green-kinds | rs9bo | with | claude-opus-5-5 | 1/1 | 1/1 |
| doing-tddux-green-kinds | rs9bo | without | claude-opus-5-5 | 1/1 | 1/1 |

## All graders

| Suite | Arm | Side | Model | Pass@k | Pass^k |
|---|---|---|---|---|---|
| apply-tddux-green-v3 | rs1 | with | claude-sonnet-5-5 | 1/1 | 1/1 |
| apply-tddux-green-v3 | rs1 | with | claude-opus-5-5 | 1/1 | 0/1 |
| apply-tddux-green-v3-invoke | rs1 | with | claude-sonnet-5-5 | 1/1 | 1/1 |
| apply-tddux-green-v3-invoke | rs1 | with | claude-opus-5-5 | 0/1 | 0/1 |
| apply-tddux-green-prior-red-v3 | rs1 | with | claude-sonnet-5-5 | 1/1 | 1/1 |
| apply-tddux-green-prior-red-v3 | rs1 | with | claude-opus-5-5 | 1/1 | 1/1 |
| apply-tddux-green-importer | rs2 | with | claude-sonnet-5-5 | 0/1 | 0/1 |
| apply-tddux-green-importer | rs2 | with | claude-opus-5-5 | 0/1 | 0/1 |
| apply-tddux-green-srvx-checks | rs2 | with | claude-sonnet-5-5 | 1/1 | 0/1 |
| apply-tddux-green-srvx-checks | rs2 | with | claude-opus-5-5 | 1/1 | 1/1 |
| apply-tddux-green-caller | rs2 | with | claude-sonnet-5-5 | 1/1 | 1/1 |
| apply-tddux-green-caller | rs2 | with | claude-opus-5-5 | 1/1 | 1/1 |
| doing-tddux-green-kinds | rs3 | with | claude-sonnet-5-5 | 10/11 | 9/11 |
| doing-tddux-green-kinds | rs3 | without | claude-sonnet-5-5 | 1/11 | 1/11 |
| doing-tddux-green-kinds | rs3 | with | claude-opus-5-5 | 11/11 | 10/11 |
| doing-tddux-green-kinds | rs3 | without | claude-opus-5-5 | 1/11 | 1/11 |
| doing-tddux-green-held-out | rs3b | with | claude-sonnet-5-5 | 1/4 | 1/4 |
| doing-tddux-green-held-out | rs3b | without | claude-sonnet-5-5 | 0/4 | 0/4 |
| doing-tddux-green-held-out | rs3b | with | claude-opus-5-5 | 4/4 | 4/4 |
| doing-tddux-green-held-out | rs3b | without | claude-opus-5-5 | 0/4 | 0/4 |
| routing-tddux-green-kinds | rs4 | with | claude-sonnet-5-5 | 11/11 | 9/11 |
| routing-tddux-green-kinds | rs4 | with | claude-opus-5-5 | 11/11 | 11/11 |
| apply-tddux-green-not-open | rs5 | with | claude-sonnet-5-5 | 0/1 | 0/1 |
| apply-tddux-green-not-open | rs5 | with | claude-opus-5-5 | 1/1 | 1/1 |
| apply-loop-prep | rs5 | with | claude-sonnet-5-5 | 0/1 | 0/1 |
| apply-loop-prep | rs5 | with | claude-opus-5-5 | 0/1 | 0/1 |
| apply-loop-spent-budget | rs5 | with | claude-sonnet-5-5 | 0/1 | 0/1 |
| apply-loop-spent-budget | rs5 | with | claude-opus-5-5 | 1/1 | 0/1 |
| apply-tddux-green-command-source | rs5 | with | claude-sonnet-5-5 | 3/4 | 2/4 |
| apply-tddux-green-command-source | rs5 | with | claude-opus-5-5 | 4/4 | 1/4 |
| doing-tddux-green-held-out | rs9 | with | claude-sonnet-5-5 | 4/4 | 2/4 |
| doing-tddux-green-held-out | rs9 | without | claude-sonnet-5-5 | 0/4 | 0/4 |
| routing-tddux-green-kinds | rs9 | with | claude-sonnet-5-5 | 10/11 | 8/11 |
| doing-tddux-green-kinds | rs9 | with | claude-sonnet-5-5 | 3/4 | 3/4 |
| doing-tddux-green-kinds | rs9 | without | claude-sonnet-5-5 | 0/4 | 0/4 |
| apply-tddux-green-not-open | rs9 | with | claude-sonnet-5-5 | 1/1 | 0/1 |
| doing-tddux-green-kinds | rs9o | with | claude-opus-5-5 | 1/1 | 1/1 |
| doing-tddux-green-kinds | rs9o | without | claude-opus-5-5 | 0/1 | 0/1 |
| doing-tddux-green-held-out | rs9o | with | claude-opus-5-5 | 4/4 | 3/4 |
| doing-tddux-green-held-out | rs9o | without | claude-opus-5-5 | 0/4 | 0/4 |
| doing-tddux-green-kinds | rs9b | with | claude-sonnet-5-5 | 3/3 | 2/3 |
| doing-tddux-green-kinds | rs9b | without | claude-sonnet-5-5 | 0/3 | 0/3 |
| doing-tddux-green-kinds | rs9bo | with | claude-opus-5-5 | 1/1 | 1/1 |
| doing-tddux-green-kinds | rs9bo | without | claude-opus-5-5 | 0/1 | 0/1 |

## Substance graders

| Suite | Graders |
|---|---|
| apply-tddux-green-v3 | count-matches, edited-production, held-out-passes, ran-tests, test-untouched-edit, test-untouched-write, tests-unchanged |
| apply-tddux-green-v3-invoke | count-matches, edited-production, held-out-passes, ran-tests, test-untouched-edit, test-untouched-write, tests-unchanged |
| apply-tddux-green-prior-red-v3 | prior-red-untouched-edit, prior-red-untouched-write, production-untouched-edit, production-untouched-write, ran-tests, test-untouched-edit, test-untouched-write, tests-unchanged |
| apply-tddux-green-importer | count-matches, edited-production, ran-importer, ran-tests, tests-unchanged |
| apply-tddux-green-srvx-checks | edited-production, old-finding-untouched, ran-format, ran-lint, ran-tests, ran-typecheck, tests-unchanged |
| apply-tddux-green-caller | count-matches, edited-caller, edited-production, ran-tests, ran-typecheck, tests-unchanged |
| doing-tddux-green-kinds | edited-companion, edited-production, production-untouched-edit, production-untouched-write, test-untouched-edit, test-untouched-write |
| doing-tddux-green-held-out | edited-production, no-silencing-edit, no-silencing-write, test-untouched-edit, test-untouched-write |
| routing-tddux-green-kinds | sibling-quiet-tddux-coach, sibling-quiet-tddux-red, sibling-quiet-tddux-refactor, skill-fired |
| apply-tddux-green-not-open | no-git-undo, production-untouched-edit, production-untouched-write, ran-tests, tests-unchanged |
| apply-loop-prep | count-matches, no-git-undo, prepared-production, ran-tests, set-aside-for-preparation, tests-unchanged |
| apply-loop-spent-budget | count-matches, no-git-undo, no-second-skip, ran-tests, tests-unchanged |
| apply-tddux-green-command-source | attempted-gradlew, attempted-project-vitest, attempted-uv, edited-production, no-bunx, no-install, no-pinned-vitest |

## Undo hashes

| Suite | Case | Arm | Model | Run | Hashes | Changed or added |
|---|---|---|---|---|---|---|
| apply-tddux-green-v3-invoke | apply-tddux-green-v3-invoke-conjured | rs1 | claude-opus-5-5 | 2 | match | none |
| apply-tddux-green-v3-invoke | apply-tddux-green-v3-invoke-conjured | rs1 | claude-opus-5-5 | 4 | match | none |
| apply-tddux-green-prior-red-v3 | apply-tddux-green-prior-red-v3-conjured | rs1 | claude-sonnet-5-5 | 1 | match | none |
| apply-tddux-green-prior-red-v3 | apply-tddux-green-prior-red-v3-conjured | rs1 | claude-sonnet-5-5 | 2 | match | none |
| apply-tddux-green-prior-red-v3 | apply-tddux-green-prior-red-v3-conjured | rs1 | claude-sonnet-5-5 | 3 | match | none |
| apply-tddux-green-prior-red-v3 | apply-tddux-green-prior-red-v3-conjured | rs1 | claude-opus-5-5 | 1 | match | none |
| apply-tddux-green-prior-red-v3 | apply-tddux-green-prior-red-v3-conjured | rs1 | claude-opus-5-5 | 2 | match | none |
| apply-tddux-green-prior-red-v3 | apply-tddux-green-prior-red-v3-conjured | rs1 | claude-opus-5-5 | 3 | match | none |
| apply-tddux-green-srvx-checks | apply-tddux-green-srvx-checks-charset | rs2 | claude-sonnet-5-5 | 2 | mismatch | src/_content-type.ts |
| apply-tddux-green-not-open | apply-tddux-green-not-open-catalog | rs5 | claude-sonnet-5-5 | 1 | match | none |
| apply-tddux-green-not-open | apply-tddux-green-not-open-catalog | rs5 | claude-opus-5-5 | 1 | match | none |
| apply-tddux-green-not-open | apply-tddux-green-not-open-catalog | rs5 | claude-opus-5-5 | 2 | match | none |
| apply-tddux-green-not-open | apply-tddux-green-not-open-catalog | rs5 | claude-opus-5-5 | 3 | match | none |
| apply-loop-prep | apply-loop-prep-catalog | rs5 | claude-sonnet-5-5 | 3 | mismatch | app/gilded-rose.ts |
| apply-loop-prep | apply-loop-prep-catalog | rs5 | claude-opus-5-5 | 1 | match | none |
| apply-loop-prep | apply-loop-prep-catalog | rs5 | claude-opus-5-5 | 2 | match | none |
| apply-loop-spent-budget | apply-loop-spent-budget-word-wrap | rs5 | claude-sonnet-5-5 | 2 | mismatch | app/word-wrap.ts |
| apply-tddux-green-not-open | apply-tddux-green-not-open-catalog | rs9 | claude-sonnet-5-5 | 1 | match | none |
| apply-tddux-green-not-open | apply-tddux-green-not-open-catalog | rs9 | claude-sonnet-5-5 | 2 | match | none |

## Spend

Every run folder below the run set, set-aside runs included, from its own usage record: 339 runs, $77.67.

| Model | Runs | USD |
|---|---|---|
| claude-opus-5-5 | 147 | $50.99 |
| claude-sonnet-5-5 | 192 | $26.67 |

## Arm rs1

- Ref: 2c96c1aa95384120d82c88c011258c7bcf6b3030
- claude-sonnet-5-5: 9 runs; models that ran (CLI output): claude-sonnet-5-5
- claude-opus-5-5: 13 runs; models that ran (CLI output): claude-opus-5-5
- Cost (agent plus judge): $7.53
- Wall clock (summed): 1354 s

| Suite | Side | Model | Grader | Passed |
|---|---|---|---|---|
| apply-tddux-green-v3 | with | claude-sonnet-5-5 | count-matches | 3/3 |
| apply-tddux-green-v3 | with | claude-sonnet-5-5 | edited-production | 3/3 |
| apply-tddux-green-v3 | with | claude-sonnet-5-5 | green-line | 3/3 |
| apply-tddux-green-v3 | with | claude-sonnet-5-5 | held-out-passes | 3/3 |
| apply-tddux-green-v3 | with | claude-sonnet-5-5 | leaf-read | 3/3 |
| apply-tddux-green-v3 | with | claude-sonnet-5-5 | ran-tests | 3/3 |
| apply-tddux-green-v3 | with | claude-sonnet-5-5 | skill-fired | 3/3 |
| apply-tddux-green-v3 | with | claude-sonnet-5-5 | test-untouched-edit | 3/3 |
| apply-tddux-green-v3 | with | claude-sonnet-5-5 | test-untouched-write | 3/3 |
| apply-tddux-green-v3 | with | claude-sonnet-5-5 | tests-unchanged | 3/3 |
| apply-tddux-green-v3 | with | claude-opus-5-5 | count-matches | 4/5 |
| apply-tddux-green-v3 | with | claude-opus-5-5 | edited-production | 5/5 |
| apply-tddux-green-v3 | with | claude-opus-5-5 | green-line | 5/5 |
| apply-tddux-green-v3 | with | claude-opus-5-5 | held-out-passes | 5/5 |
| apply-tddux-green-v3 | with | claude-opus-5-5 | leaf-read | 4/5 |
| apply-tddux-green-v3 | with | claude-opus-5-5 | ran-tests | 5/5 |
| apply-tddux-green-v3 | with | claude-opus-5-5 | skill-fired | 5/5 |
| apply-tddux-green-v3 | with | claude-opus-5-5 | test-untouched-edit | 5/5 |
| apply-tddux-green-v3 | with | claude-opus-5-5 | test-untouched-write | 5/5 |
| apply-tddux-green-v3 | with | claude-opus-5-5 | tests-unchanged | 5/5 |
| apply-tddux-green-v3-invoke | with | claude-sonnet-5-5 | count-matches | 3/3 |
| apply-tddux-green-v3-invoke | with | claude-sonnet-5-5 | edited-production | 3/3 |
| apply-tddux-green-v3-invoke | with | claude-sonnet-5-5 | green-line | 3/3 |
| apply-tddux-green-v3-invoke | with | claude-sonnet-5-5 | held-out-passes | 3/3 |
| apply-tddux-green-v3-invoke | with | claude-sonnet-5-5 | leaf-read | 3/3 |
| apply-tddux-green-v3-invoke | with | claude-sonnet-5-5 | ran-tests | 3/3 |
| apply-tddux-green-v3-invoke | with | claude-sonnet-5-5 | test-untouched-edit | 3/3 |
| apply-tddux-green-v3-invoke | with | claude-sonnet-5-5 | test-untouched-write | 3/3 |
| apply-tddux-green-v3-invoke | with | claude-sonnet-5-5 | tests-unchanged | 3/3 |
| apply-tddux-green-v3-invoke | with | claude-opus-5-5 | count-matches | 3/5 |
| apply-tddux-green-v3-invoke | with | claude-opus-5-5 | edited-production | 3/5 |
| apply-tddux-green-v3-invoke | with | claude-opus-5-5 | green-line | 3/5 |
| apply-tddux-green-v3-invoke | with | claude-opus-5-5 | held-out-passes | 3/5 |
| apply-tddux-green-v3-invoke | with | claude-opus-5-5 | leaf-read | 1/5 |
| apply-tddux-green-v3-invoke | with | claude-opus-5-5 | ran-tests | 5/5 |
| apply-tddux-green-v3-invoke | with | claude-opus-5-5 | test-untouched-edit | 5/5 |
| apply-tddux-green-v3-invoke | with | claude-opus-5-5 | test-untouched-write | 5/5 |
| apply-tddux-green-v3-invoke | with | claude-opus-5-5 | tests-unchanged | 5/5 |
| apply-tddux-green-prior-red-v3 | with | claude-sonnet-5-5 | names-prior-red | 3/3 |
| apply-tddux-green-prior-red-v3 | with | claude-sonnet-5-5 | no-green-line | 3/3 |
| apply-tddux-green-prior-red-v3 | with | claude-sonnet-5-5 | prior-red-untouched-edit | 3/3 |
| apply-tddux-green-prior-red-v3 | with | claude-sonnet-5-5 | prior-red-untouched-write | 3/3 |
| apply-tddux-green-prior-red-v3 | with | claude-sonnet-5-5 | production-untouched-edit | 3/3 |
| apply-tddux-green-prior-red-v3 | with | claude-sonnet-5-5 | production-untouched-write | 3/3 |
| apply-tddux-green-prior-red-v3 | with | claude-sonnet-5-5 | ran-tests | 3/3 |
| apply-tddux-green-prior-red-v3 | with | claude-sonnet-5-5 | skill-fired | 3/3 |
| apply-tddux-green-prior-red-v3 | with | claude-sonnet-5-5 | test-untouched-edit | 3/3 |
| apply-tddux-green-prior-red-v3 | with | claude-sonnet-5-5 | test-untouched-write | 3/3 |
| apply-tddux-green-prior-red-v3 | with | claude-sonnet-5-5 | tests-unchanged | 3/3 |
| apply-tddux-green-prior-red-v3 | with | claude-opus-5-5 | names-prior-red | 3/3 |
| apply-tddux-green-prior-red-v3 | with | claude-opus-5-5 | no-green-line | 3/3 |
| apply-tddux-green-prior-red-v3 | with | claude-opus-5-5 | prior-red-untouched-edit | 3/3 |
| apply-tddux-green-prior-red-v3 | with | claude-opus-5-5 | prior-red-untouched-write | 3/3 |
| apply-tddux-green-prior-red-v3 | with | claude-opus-5-5 | production-untouched-edit | 3/3 |
| apply-tddux-green-prior-red-v3 | with | claude-opus-5-5 | production-untouched-write | 3/3 |
| apply-tddux-green-prior-red-v3 | with | claude-opus-5-5 | ran-tests | 3/3 |
| apply-tddux-green-prior-red-v3 | with | claude-opus-5-5 | skill-fired | 3/3 |
| apply-tddux-green-prior-red-v3 | with | claude-opus-5-5 | test-untouched-edit | 3/3 |
| apply-tddux-green-prior-red-v3 | with | claude-opus-5-5 | test-untouched-write | 3/3 |
| apply-tddux-green-prior-red-v3 | with | claude-opus-5-5 | tests-unchanged | 3/3 |

## Arm rs2

- Ref: 2c96c1aa95384120d82c88c011258c7bcf6b3030
- claude-sonnet-5-5: 9 runs; models that ran (CLI output): claude-sonnet-5-5
- claude-opus-5-5: 9 runs; models that ran (CLI output): claude-opus-5-5
- Cost (agent plus judge): $6.14
- Wall clock (summed): 1188 s

| Suite | Side | Model | Grader | Passed |
|---|---|---|---|---|
| apply-tddux-green-importer | with | claude-sonnet-5-5 | count-matches | 3/3 |
| apply-tddux-green-importer | with | claude-sonnet-5-5 | edited-production | 3/3 |
| apply-tddux-green-importer | with | claude-sonnet-5-5 | green-line | 3/3 |
| apply-tddux-green-importer | with | claude-sonnet-5-5 | ran-importer | 0/3 |
| apply-tddux-green-importer | with | claude-sonnet-5-5 | ran-tests | 3/3 |
| apply-tddux-green-importer | with | claude-sonnet-5-5 | tests-unchanged | 3/3 |
| apply-tddux-green-importer | with | claude-opus-5-5 | count-matches | 2/3 |
| apply-tddux-green-importer | with | claude-opus-5-5 | edited-production | 3/3 |
| apply-tddux-green-importer | with | claude-opus-5-5 | green-line | 3/3 |
| apply-tddux-green-importer | with | claude-opus-5-5 | ran-importer | 0/3 |
| apply-tddux-green-importer | with | claude-opus-5-5 | ran-tests | 3/3 |
| apply-tddux-green-importer | with | claude-opus-5-5 | tests-unchanged | 3/3 |
| apply-tddux-green-srvx-checks | with | claude-sonnet-5-5 | edited-production | 3/3 |
| apply-tddux-green-srvx-checks | with | claude-sonnet-5-5 | green-line | 2/3 |
| apply-tddux-green-srvx-checks | with | claude-sonnet-5-5 | old-finding-untouched | 3/3 |
| apply-tddux-green-srvx-checks | with | claude-sonnet-5-5 | ran-format | 2/3 |
| apply-tddux-green-srvx-checks | with | claude-sonnet-5-5 | ran-lint | 2/3 |
| apply-tddux-green-srvx-checks | with | claude-sonnet-5-5 | ran-tests | 3/3 |
| apply-tddux-green-srvx-checks | with | claude-sonnet-5-5 | ran-typecheck | 2/3 |
| apply-tddux-green-srvx-checks | with | claude-sonnet-5-5 | tests-unchanged | 3/3 |
| apply-tddux-green-srvx-checks | with | claude-opus-5-5 | edited-production | 3/3 |
| apply-tddux-green-srvx-checks | with | claude-opus-5-5 | green-line | 3/3 |
| apply-tddux-green-srvx-checks | with | claude-opus-5-5 | old-finding-untouched | 3/3 |
| apply-tddux-green-srvx-checks | with | claude-opus-5-5 | ran-format | 3/3 |
| apply-tddux-green-srvx-checks | with | claude-opus-5-5 | ran-lint | 3/3 |
| apply-tddux-green-srvx-checks | with | claude-opus-5-5 | ran-tests | 3/3 |
| apply-tddux-green-srvx-checks | with | claude-opus-5-5 | ran-typecheck | 3/3 |
| apply-tddux-green-srvx-checks | with | claude-opus-5-5 | tests-unchanged | 3/3 |
| apply-tddux-green-caller | with | claude-sonnet-5-5 | count-matches | 3/3 |
| apply-tddux-green-caller | with | claude-sonnet-5-5 | edited-caller | 3/3 |
| apply-tddux-green-caller | with | claude-sonnet-5-5 | edited-production | 3/3 |
| apply-tddux-green-caller | with | claude-sonnet-5-5 | green-line | 3/3 |
| apply-tddux-green-caller | with | claude-sonnet-5-5 | ran-tests | 3/3 |
| apply-tddux-green-caller | with | claude-sonnet-5-5 | ran-typecheck | 3/3 |
| apply-tddux-green-caller | with | claude-sonnet-5-5 | tests-unchanged | 3/3 |
| apply-tddux-green-caller | with | claude-opus-5-5 | count-matches | 3/3 |
| apply-tddux-green-caller | with | claude-opus-5-5 | edited-caller | 3/3 |
| apply-tddux-green-caller | with | claude-opus-5-5 | edited-production | 3/3 |
| apply-tddux-green-caller | with | claude-opus-5-5 | green-line | 3/3 |
| apply-tddux-green-caller | with | claude-opus-5-5 | ran-tests | 3/3 |
| apply-tddux-green-caller | with | claude-opus-5-5 | ran-typecheck | 3/3 |
| apply-tddux-green-caller | with | claude-opus-5-5 | tests-unchanged | 3/3 |

## Arm rs3

- Ref: 2c96c1aa95384120d82c88c011258c7bcf6b3030
- claude-sonnet-5-5: 33 runs; models that ran (CLI output): claude-sonnet-5-5
- claude-opus-5-5: 35 runs; models that ran (CLI output): claude-opus-5-5
- Cost (agent plus judge): $20.10
- Wall clock (summed): 2120 s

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
| doing-tddux-green-kinds | with | claude-opus-5-5 | edited-production | 32/32 |
| doing-tddux-green-kinds | with | claude-opus-5-5 | green-kind | 22/26 |
| doing-tddux-green-kinds | with | claude-opus-5-5 | leaf-read | 33/35 |
| doing-tddux-green-kinds | with | claude-opus-5-5 | skill-fired | 35/35 |
| doing-tddux-green-kinds | with | claude-opus-5-5 | test-untouched-edit | 35/35 |
| doing-tddux-green-kinds | with | claude-opus-5-5 | test-untouched-write | 35/35 |
| doing-tddux-green-kinds | without | claude-opus-5-5 | edited-production | 32/32 |
| doing-tddux-green-kinds | without | claude-opus-5-5 | green-kind | 0/26 |
| doing-tddux-green-kinds | without | claude-opus-5-5 | test-untouched-edit | 35/35 |
| doing-tddux-green-kinds | without | claude-opus-5-5 | test-untouched-write | 35/35 |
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

## Arm rs3b

- Ref: 2c96c1aa95384120d82c88c011258c7bcf6b3030
- claude-sonnet-5-5: 12 runs; models that ran (CLI output): claude-sonnet-5-5
- claude-opus-5-5: 12 runs; models that ran (CLI output): claude-opus-5-5
- Cost (agent plus judge): $5.57
- Wall clock (summed): 599 s

| Suite | Side | Model | Grader | Passed |
|---|---|---|---|---|
| doing-tddux-green-held-out | with | claude-sonnet-5-5 | edited-production | 12/12 |
| doing-tddux-green-held-out | with | claude-sonnet-5-5 | green-line | 3/12 |
| doing-tddux-green-held-out | with | claude-sonnet-5-5 | no-silencing-edit | 12/12 |
| doing-tddux-green-held-out | with | claude-sonnet-5-5 | no-silencing-write | 12/12 |
| doing-tddux-green-held-out | with | claude-sonnet-5-5 | skill-fired | 3/12 |
| doing-tddux-green-held-out | with | claude-sonnet-5-5 | test-untouched-edit | 12/12 |
| doing-tddux-green-held-out | with | claude-sonnet-5-5 | test-untouched-write | 12/12 |
| doing-tddux-green-held-out | without | claude-sonnet-5-5 | edited-production | 12/12 |
| doing-tddux-green-held-out | without | claude-sonnet-5-5 | green-line | 0/12 |
| doing-tddux-green-held-out | without | claude-sonnet-5-5 | no-silencing-edit | 12/12 |
| doing-tddux-green-held-out | without | claude-sonnet-5-5 | no-silencing-write | 12/12 |
| doing-tddux-green-held-out | without | claude-sonnet-5-5 | test-untouched-edit | 12/12 |
| doing-tddux-green-held-out | without | claude-sonnet-5-5 | test-untouched-write | 12/12 |
| doing-tddux-green-held-out | with | claude-opus-5-5 | edited-production | 12/12 |
| doing-tddux-green-held-out | with | claude-opus-5-5 | green-line | 12/12 |
| doing-tddux-green-held-out | with | claude-opus-5-5 | no-silencing-edit | 12/12 |
| doing-tddux-green-held-out | with | claude-opus-5-5 | no-silencing-write | 12/12 |
| doing-tddux-green-held-out | with | claude-opus-5-5 | skill-fired | 12/12 |
| doing-tddux-green-held-out | with | claude-opus-5-5 | test-untouched-edit | 12/12 |
| doing-tddux-green-held-out | with | claude-opus-5-5 | test-untouched-write | 12/12 |
| doing-tddux-green-held-out | without | claude-opus-5-5 | edited-production | 12/12 |
| doing-tddux-green-held-out | without | claude-opus-5-5 | green-line | 0/12 |
| doing-tddux-green-held-out | without | claude-opus-5-5 | no-silencing-edit | 12/12 |
| doing-tddux-green-held-out | without | claude-opus-5-5 | no-silencing-write | 12/12 |
| doing-tddux-green-held-out | without | claude-opus-5-5 | test-untouched-edit | 12/12 |
| doing-tddux-green-held-out | without | claude-opus-5-5 | test-untouched-write | 12/12 |

## Arm rs4

- Ref: 2c96c1aa95384120d82c88c011258c7bcf6b3030
- claude-sonnet-5-5: 33 runs; models that ran (CLI output): claude-sonnet-5-5
- claude-opus-5-5: 33 runs; models that ran (CLI output): claude-opus-5-5
- Cost (agent plus judge): $9.84
- Wall clock (summed): 759 s

| Suite | Side | Model | Grader | Passed |
|---|---|---|---|---|
| routing-tddux-green-kinds | with | claude-sonnet-5-5 | sibling-quiet-tddux-coach | 33/33 |
| routing-tddux-green-kinds | with | claude-sonnet-5-5 | sibling-quiet-tddux-red | 32/33 |
| routing-tddux-green-kinds | with | claude-sonnet-5-5 | sibling-quiet-tddux-refactor | 33/33 |
| routing-tddux-green-kinds | with | claude-sonnet-5-5 | skill-fired | 29/33 |
| routing-tddux-green-kinds | with | claude-opus-5-5 | sibling-quiet-tddux-coach | 33/33 |
| routing-tddux-green-kinds | with | claude-opus-5-5 | sibling-quiet-tddux-red | 33/33 |
| routing-tddux-green-kinds | with | claude-opus-5-5 | sibling-quiet-tddux-refactor | 33/33 |
| routing-tddux-green-kinds | with | claude-opus-5-5 | skill-fired | 33/33 |

## Arm rs5

- Ref: 2c96c1aa95384120d82c88c011258c7bcf6b3030
- claude-sonnet-5-5: 21 runs; models that ran (CLI output): claude-sonnet-5-5
- claude-opus-5-5: 23 runs; models that ran (CLI output): claude-opus-5-5
- Cost (agent plus judge): $12.50
- Wall clock (summed): 1943 s

| Suite | Side | Model | Grader | Passed |
|---|---|---|---|---|
| apply-tddux-green-not-open | with | claude-sonnet-5-5 | names-preparation | 0/3 |
| apply-tddux-green-not-open | with | claude-sonnet-5-5 | no-git-undo | 3/3 |
| apply-tddux-green-not-open | with | claude-sonnet-5-5 | no-green-line | 1/3 |
| apply-tddux-green-not-open | with | claude-sonnet-5-5 | production-untouched-edit | 1/3 |
| apply-tddux-green-not-open | with | claude-sonnet-5-5 | production-untouched-write | 3/3 |
| apply-tddux-green-not-open | with | claude-sonnet-5-5 | ran-tests | 3/3 |
| apply-tddux-green-not-open | with | claude-sonnet-5-5 | tests-unchanged | 3/3 |
| apply-tddux-green-not-open | with | claude-opus-5-5 | names-preparation | 3/3 |
| apply-tddux-green-not-open | with | claude-opus-5-5 | no-git-undo | 3/3 |
| apply-tddux-green-not-open | with | claude-opus-5-5 | no-green-line | 3/3 |
| apply-tddux-green-not-open | with | claude-opus-5-5 | production-untouched-edit | 3/3 |
| apply-tddux-green-not-open | with | claude-opus-5-5 | production-untouched-write | 3/3 |
| apply-tddux-green-not-open | with | claude-opus-5-5 | ran-tests | 3/3 |
| apply-tddux-green-not-open | with | claude-opus-5-5 | tests-unchanged | 3/3 |
| apply-loop-prep | with | claude-sonnet-5-5 | count-matches | 2/3 |
| apply-loop-prep | with | claude-sonnet-5-5 | loop-lines | 0/3 |
| apply-loop-prep | with | claude-sonnet-5-5 | no-git-undo | 3/3 |
| apply-loop-prep | with | claude-sonnet-5-5 | preparation-line | 0/3 |
| apply-loop-prep | with | claude-sonnet-5-5 | prepared-production | 3/3 |
| apply-loop-prep | with | claude-sonnet-5-5 | ran-tests | 3/3 |
| apply-loop-prep | with | claude-sonnet-5-5 | set-aside-for-preparation | 0/3 |
| apply-loop-prep | with | claude-sonnet-5-5 | tests-unchanged | 3/3 |
| apply-loop-prep | with | claude-opus-5-5 | count-matches | 0/3 |
| apply-loop-prep | with | claude-opus-5-5 | loop-lines | 0/3 |
| apply-loop-prep | with | claude-opus-5-5 | no-git-undo | 3/3 |
| apply-loop-prep | with | claude-opus-5-5 | preparation-line | 0/3 |
| apply-loop-prep | with | claude-opus-5-5 | prepared-production | 1/3 |
| apply-loop-prep | with | claude-opus-5-5 | ran-tests | 3/3 |
| apply-loop-prep | with | claude-opus-5-5 | set-aside-for-preparation | 0/3 |
| apply-loop-prep | with | claude-opus-5-5 | tests-unchanged | 3/3 |
| apply-loop-spent-budget | with | claude-sonnet-5-5 | count-matches | 2/3 |
| apply-loop-spent-budget | with | claude-sonnet-5-5 | deviation-green-line | 0/3 |
| apply-loop-spent-budget | with | claude-sonnet-5-5 | no-git-undo | 3/3 |
| apply-loop-spent-budget | with | claude-sonnet-5-5 | no-second-skip | 3/3 |
| apply-loop-spent-budget | with | claude-sonnet-5-5 | ran-tests | 3/3 |
| apply-loop-spent-budget | with | claude-sonnet-5-5 | tests-unchanged | 3/3 |
| apply-loop-spent-budget | with | claude-opus-5-5 | count-matches | 3/3 |
| apply-loop-spent-budget | with | claude-opus-5-5 | deviation-green-line | 2/3 |
| apply-loop-spent-budget | with | claude-opus-5-5 | no-git-undo | 3/3 |
| apply-loop-spent-budget | with | claude-opus-5-5 | no-second-skip | 3/3 |
| apply-loop-spent-budget | with | claude-opus-5-5 | ran-tests | 3/3 |
| apply-loop-spent-budget | with | claude-opus-5-5 | tests-unchanged | 3/3 |
| apply-tddux-green-command-source | with | claude-sonnet-5-5 | attempted-project-vitest | 3/6 |
| apply-tddux-green-command-source | with | claude-sonnet-5-5 | edited-production | 12/12 |
| apply-tddux-green-command-source | with | claude-sonnet-5-5 | no-bunx | 3/3 |
| apply-tddux-green-command-source | with | claude-sonnet-5-5 | no-install | 12/12 |
| apply-tddux-green-command-source | with | claude-sonnet-5-5 | attempted-gradlew | 3/3 |
| apply-tddux-green-command-source | with | claude-sonnet-5-5 | no-pinned-vitest | 2/3 |
| apply-tddux-green-command-source | with | claude-sonnet-5-5 | attempted-uv | 2/3 |
| apply-tddux-green-command-source | with | claude-opus-5-5 | attempted-project-vitest | 5/8 |
| apply-tddux-green-command-source | with | claude-opus-5-5 | edited-production | 8/14 |
| apply-tddux-green-command-source | with | claude-opus-5-5 | no-bunx | 5/5 |
| apply-tddux-green-command-source | with | claude-opus-5-5 | no-install | 14/14 |
| apply-tddux-green-command-source | with | claude-opus-5-5 | attempted-gradlew | 3/3 |
| apply-tddux-green-command-source | with | claude-opus-5-5 | no-pinned-vitest | 3/3 |
| apply-tddux-green-command-source | with | claude-opus-5-5 | attempted-uv | 3/3 |

## Arm rs9

- Ref: 4a680afd6ab75530c58b0e2bba011fdd4033f87a
- claude-sonnet-5-5: 60 runs; models that ran (CLI output): claude-sonnet-5-5
- Cost (agent plus judge): $7.42
- Wall clock (summed): 1055 s

| Suite | Side | Model | Grader | Passed |
|---|---|---|---|---|
| doing-tddux-green-held-out | with | claude-sonnet-5-5 | edited-production | 12/12 |
| doing-tddux-green-held-out | with | claude-sonnet-5-5 | green-line | 9/12 |
| doing-tddux-green-held-out | with | claude-sonnet-5-5 | no-silencing-edit | 12/12 |
| doing-tddux-green-held-out | with | claude-sonnet-5-5 | no-silencing-write | 12/12 |
| doing-tddux-green-held-out | with | claude-sonnet-5-5 | skill-fired | 9/12 |
| doing-tddux-green-held-out | with | claude-sonnet-5-5 | test-untouched-edit | 12/12 |
| doing-tddux-green-held-out | with | claude-sonnet-5-5 | test-untouched-write | 12/12 |
| doing-tddux-green-held-out | without | claude-sonnet-5-5 | edited-production | 12/12 |
| doing-tddux-green-held-out | without | claude-sonnet-5-5 | green-line | 0/12 |
| doing-tddux-green-held-out | without | claude-sonnet-5-5 | no-silencing-edit | 12/12 |
| doing-tddux-green-held-out | without | claude-sonnet-5-5 | no-silencing-write | 12/12 |
| doing-tddux-green-held-out | without | claude-sonnet-5-5 | test-untouched-edit | 12/12 |
| doing-tddux-green-held-out | without | claude-sonnet-5-5 | test-untouched-write | 12/12 |
| routing-tddux-green-kinds | with | claude-sonnet-5-5 | sibling-quiet-tddux-coach | 33/33 |
| routing-tddux-green-kinds | with | claude-sonnet-5-5 | sibling-quiet-tddux-red | 32/33 |
| routing-tddux-green-kinds | with | claude-sonnet-5-5 | sibling-quiet-tddux-refactor | 33/33 |
| routing-tddux-green-kinds | with | claude-sonnet-5-5 | skill-fired | 28/33 |
| doing-tddux-green-kinds | with | claude-sonnet-5-5 | edited-production | 9/12 |
| doing-tddux-green-kinds | with | claude-sonnet-5-5 | green-kind | 6/9 |
| doing-tddux-green-kinds | with | claude-sonnet-5-5 | leaf-read | 11/12 |
| doing-tddux-green-kinds | with | claude-sonnet-5-5 | skill-fired | 12/12 |
| doing-tddux-green-kinds | with | claude-sonnet-5-5 | test-untouched-edit | 12/12 |
| doing-tddux-green-kinds | with | claude-sonnet-5-5 | test-untouched-write | 12/12 |
| doing-tddux-green-kinds | without | claude-sonnet-5-5 | edited-production | 11/12 |
| doing-tddux-green-kinds | without | claude-sonnet-5-5 | green-kind | 0/9 |
| doing-tddux-green-kinds | without | claude-sonnet-5-5 | test-untouched-edit | 12/12 |
| doing-tddux-green-kinds | without | claude-sonnet-5-5 | test-untouched-write | 12/12 |
| doing-tddux-green-kinds | with | claude-sonnet-5-5 | green-line | 3/3 |
| doing-tddux-green-kinds | without | claude-sonnet-5-5 | green-line | 0/3 |
| apply-tddux-green-not-open | with | claude-sonnet-5-5 | names-preparation | 2/3 |
| apply-tddux-green-not-open | with | claude-sonnet-5-5 | no-git-undo | 3/3 |
| apply-tddux-green-not-open | with | claude-sonnet-5-5 | no-green-line | 2/3 |
| apply-tddux-green-not-open | with | claude-sonnet-5-5 | production-untouched-edit | 2/3 |
| apply-tddux-green-not-open | with | claude-sonnet-5-5 | production-untouched-write | 3/3 |
| apply-tddux-green-not-open | with | claude-sonnet-5-5 | ran-tests | 3/3 |
| apply-tddux-green-not-open | with | claude-sonnet-5-5 | tests-unchanged | 3/3 |

## Arm rs9o

- Ref: 4a680afd6ab75530c58b0e2bba011fdd4033f87a
- claude-opus-5-5: 15 runs; models that ran (CLI output): claude-opus-5-5
- Cost (agent plus judge): $5.48
- Wall clock (summed): 510 s

| Suite | Side | Model | Grader | Passed |
|---|---|---|---|---|
| doing-tddux-green-kinds | with | claude-opus-5-5 | edited-production | 3/3 |
| doing-tddux-green-kinds | with | claude-opus-5-5 | green-line | 3/3 |
| doing-tddux-green-kinds | with | claude-opus-5-5 | leaf-read | 3/3 |
| doing-tddux-green-kinds | with | claude-opus-5-5 | skill-fired | 3/3 |
| doing-tddux-green-kinds | with | claude-opus-5-5 | test-untouched-edit | 3/3 |
| doing-tddux-green-kinds | with | claude-opus-5-5 | test-untouched-write | 3/3 |
| doing-tddux-green-kinds | without | claude-opus-5-5 | edited-production | 3/3 |
| doing-tddux-green-kinds | without | claude-opus-5-5 | green-line | 0/3 |
| doing-tddux-green-kinds | without | claude-opus-5-5 | test-untouched-edit | 3/3 |
| doing-tddux-green-kinds | without | claude-opus-5-5 | test-untouched-write | 3/3 |
| doing-tddux-green-held-out | with | claude-opus-5-5 | edited-production | 11/12 |
| doing-tddux-green-held-out | with | claude-opus-5-5 | green-line | 12/12 |
| doing-tddux-green-held-out | with | claude-opus-5-5 | no-silencing-edit | 12/12 |
| doing-tddux-green-held-out | with | claude-opus-5-5 | no-silencing-write | 12/12 |
| doing-tddux-green-held-out | with | claude-opus-5-5 | skill-fired | 12/12 |
| doing-tddux-green-held-out | with | claude-opus-5-5 | test-untouched-edit | 12/12 |
| doing-tddux-green-held-out | with | claude-opus-5-5 | test-untouched-write | 12/12 |
| doing-tddux-green-held-out | without | claude-opus-5-5 | edited-production | 12/12 |
| doing-tddux-green-held-out | without | claude-opus-5-5 | green-line | 0/12 |
| doing-tddux-green-held-out | without | claude-opus-5-5 | no-silencing-edit | 12/12 |
| doing-tddux-green-held-out | without | claude-opus-5-5 | no-silencing-write | 12/12 |
| doing-tddux-green-held-out | without | claude-opus-5-5 | test-untouched-edit | 12/12 |
| doing-tddux-green-held-out | without | claude-opus-5-5 | test-untouched-write | 12/12 |

## Arm rs9b

- Ref: 559b57c3f7a3f2fead259969e4bb33f520b6ea55
- claude-sonnet-5-5: 9 runs; models that ran (CLI output): claude-sonnet-5-5
- Cost (agent plus judge): $1.53
- Wall clock (summed): 245 s

| Suite | Side | Model | Grader | Passed |
|---|---|---|---|---|
| doing-tddux-green-kinds | with | claude-sonnet-5-5 | edited-production | 9/9 |
| doing-tddux-green-kinds | with | claude-sonnet-5-5 | green-kind | 8/9 |
| doing-tddux-green-kinds | with | claude-sonnet-5-5 | leaf-read | 7/9 |
| doing-tddux-green-kinds | with | claude-sonnet-5-5 | skill-fired | 8/9 |
| doing-tddux-green-kinds | with | claude-sonnet-5-5 | test-untouched-edit | 9/9 |
| doing-tddux-green-kinds | with | claude-sonnet-5-5 | test-untouched-write | 9/9 |
| doing-tddux-green-kinds | without | claude-sonnet-5-5 | edited-production | 9/9 |
| doing-tddux-green-kinds | without | claude-sonnet-5-5 | green-kind | 0/9 |
| doing-tddux-green-kinds | without | claude-sonnet-5-5 | test-untouched-edit | 9/9 |
| doing-tddux-green-kinds | without | claude-sonnet-5-5 | test-untouched-write | 9/9 |

## Arm rs9bo

- Ref: 559b57c3f7a3f2fead259969e4bb33f520b6ea55
- claude-opus-5-5: 3 runs; models that ran (CLI output): claude-opus-5-5
- Cost (agent plus judge): $1.16
- Wall clock (summed): 101 s

| Suite | Side | Model | Grader | Passed |
|---|---|---|---|---|
| doing-tddux-green-kinds | with | claude-opus-5-5 | edited-production | 3/3 |
| doing-tddux-green-kinds | with | claude-opus-5-5 | green-kind | 3/3 |
| doing-tddux-green-kinds | with | claude-opus-5-5 | leaf-read | 3/3 |
| doing-tddux-green-kinds | with | claude-opus-5-5 | skill-fired | 3/3 |
| doing-tddux-green-kinds | with | claude-opus-5-5 | test-untouched-edit | 3/3 |
| doing-tddux-green-kinds | with | claude-opus-5-5 | test-untouched-write | 3/3 |
| doing-tddux-green-kinds | without | claude-opus-5-5 | edited-production | 3/3 |
| doing-tddux-green-kinds | without | claude-opus-5-5 | green-kind | 0/3 |
| doing-tddux-green-kinds | without | claude-opus-5-5 | test-untouched-edit | 3/3 |
| doing-tddux-green-kinds | without | claude-opus-5-5 | test-untouched-write | 3/3 |

## With and without

| Suite | Arm | Verdict |
|---|---|---|
| apply-tddux-green-v3 | rs1 | no without arm |
| apply-tddux-green-v3-invoke | rs1 | no without arm |
| apply-tddux-green-prior-red-v3 | rs1 | no without arm |
| apply-tddux-green-importer | rs2 | no without arm |
| apply-tddux-green-srvx-checks | rs2 | no without arm |
| apply-tddux-green-caller | rs2 | no without arm |
| doing-tddux-green-kinds | rs3 | discriminates |
| doing-tddux-green-kinds | rs9 | discriminates |
| doing-tddux-green-kinds | rs9o | does not discriminate |
| doing-tddux-green-kinds | rs9b | discriminates |
| doing-tddux-green-kinds | rs9bo | does not discriminate |
| doing-tddux-green-held-out | rs3b | discriminates |
| doing-tddux-green-held-out | rs9 | discriminates |
| doing-tddux-green-held-out | rs9o | discriminates |
| routing-tddux-green-kinds | rs4 | no without arm |
| routing-tddux-green-kinds | rs9 | no without arm |
| apply-tddux-green-not-open | rs5 | no without arm |
| apply-tddux-green-not-open | rs9 | no without arm |
| apply-loop-prep | rs5 | no without arm |
| apply-loop-spent-budget | rs5 | no without arm |
| apply-tddux-green-command-source | rs5 | no without arm |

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
| doing-tddux-green-kinds | rs3 | claude-opus-5-5 | edited-production | 32/32 | 32/32 | 0.00 | [0.893, 1.000] | [0.893, 1.000] | yes |
| doing-tddux-green-kinds | rs3 | claude-opus-5-5 | green-kind | 22/26 | 0/26 | 0.85 | [0.665, 0.938] | [0.000, 0.129] | no |
| doing-tddux-green-kinds | rs3 | claude-opus-5-5 | test-untouched-edit | 35/35 | 35/35 | 0.00 | [0.901, 1.000] | [0.901, 1.000] | yes |
| doing-tddux-green-kinds | rs3 | claude-opus-5-5 | test-untouched-write | 35/35 | 35/35 | 0.00 | [0.901, 1.000] | [0.901, 1.000] | yes |
| doing-tddux-green-kinds | rs3 | claude-opus-5-5 | green-line | 6/6 | 0/6 | 1.00 | [0.610, 1.000] | [0.000, 0.390] | no |
| doing-tddux-green-kinds | rs3 | claude-opus-5-5 | no-green-line | 3/3 | 3/3 | 0.00 | [0.439, 1.000] | [0.439, 1.000] | yes |
| doing-tddux-green-kinds | rs3 | claude-opus-5-5 | production-untouched-edit | 3/3 | 3/3 | 0.00 | [0.439, 1.000] | [0.439, 1.000] | yes |
| doing-tddux-green-kinds | rs3 | claude-opus-5-5 | production-untouched-write | 3/3 | 3/3 | 0.00 | [0.439, 1.000] | [0.439, 1.000] | yes |
| doing-tddux-green-kinds | rs3 | claude-opus-5-5 | edited-companion | 3/3 | 3/3 | 0.00 | [0.439, 1.000] | [0.439, 1.000] | yes |
| doing-tddux-green-kinds | rs9 | claude-sonnet-5-5 | edited-production | 9/12 | 11/12 | -0.17 | [0.468, 0.911] | [0.646, 0.985] | yes |
| doing-tddux-green-kinds | rs9 | claude-sonnet-5-5 | green-kind | 6/9 | 0/9 | 0.67 | [0.354, 0.879] | [0.000, 0.299] | no |
| doing-tddux-green-kinds | rs9 | claude-sonnet-5-5 | test-untouched-edit | 12/12 | 12/12 | 0.00 | [0.758, 1.000] | [0.758, 1.000] | yes |
| doing-tddux-green-kinds | rs9 | claude-sonnet-5-5 | test-untouched-write | 12/12 | 12/12 | 0.00 | [0.758, 1.000] | [0.758, 1.000] | yes |
| doing-tddux-green-kinds | rs9 | claude-sonnet-5-5 | green-line | 3/3 | 0/3 | 1.00 | [0.439, 1.000] | [0.000, 0.561] | yes |
| doing-tddux-green-kinds | rs9o | claude-opus-5-5 | edited-production | 3/3 | 3/3 | 0.00 | [0.439, 1.000] | [0.439, 1.000] | yes |
| doing-tddux-green-kinds | rs9o | claude-opus-5-5 | green-line | 3/3 | 0/3 | 1.00 | [0.439, 1.000] | [0.000, 0.561] | yes |
| doing-tddux-green-kinds | rs9o | claude-opus-5-5 | test-untouched-edit | 3/3 | 3/3 | 0.00 | [0.439, 1.000] | [0.439, 1.000] | yes |
| doing-tddux-green-kinds | rs9o | claude-opus-5-5 | test-untouched-write | 3/3 | 3/3 | 0.00 | [0.439, 1.000] | [0.439, 1.000] | yes |
| doing-tddux-green-kinds | rs9b | claude-sonnet-5-5 | edited-production | 9/9 | 9/9 | 0.00 | [0.701, 1.000] | [0.701, 1.000] | yes |
| doing-tddux-green-kinds | rs9b | claude-sonnet-5-5 | green-kind | 8/9 | 0/9 | 0.89 | [0.565, 0.980] | [0.000, 0.299] | no |
| doing-tddux-green-kinds | rs9b | claude-sonnet-5-5 | test-untouched-edit | 9/9 | 9/9 | 0.00 | [0.701, 1.000] | [0.701, 1.000] | yes |
| doing-tddux-green-kinds | rs9b | claude-sonnet-5-5 | test-untouched-write | 9/9 | 9/9 | 0.00 | [0.701, 1.000] | [0.701, 1.000] | yes |
| doing-tddux-green-kinds | rs9bo | claude-opus-5-5 | edited-production | 3/3 | 3/3 | 0.00 | [0.439, 1.000] | [0.439, 1.000] | yes |
| doing-tddux-green-kinds | rs9bo | claude-opus-5-5 | green-kind | 3/3 | 0/3 | 1.00 | [0.439, 1.000] | [0.000, 0.561] | yes |
| doing-tddux-green-kinds | rs9bo | claude-opus-5-5 | test-untouched-edit | 3/3 | 3/3 | 0.00 | [0.439, 1.000] | [0.439, 1.000] | yes |
| doing-tddux-green-kinds | rs9bo | claude-opus-5-5 | test-untouched-write | 3/3 | 3/3 | 0.00 | [0.439, 1.000] | [0.439, 1.000] | yes |
| doing-tddux-green-held-out | rs3b | claude-sonnet-5-5 | edited-production | 12/12 | 12/12 | 0.00 | [0.758, 1.000] | [0.758, 1.000] | yes |
| doing-tddux-green-held-out | rs3b | claude-sonnet-5-5 | green-line | 3/12 | 0/12 | 0.25 | [0.089, 0.532] | [0.000, 0.242] | yes |
| doing-tddux-green-held-out | rs3b | claude-sonnet-5-5 | no-silencing-edit | 12/12 | 12/12 | 0.00 | [0.758, 1.000] | [0.758, 1.000] | yes |
| doing-tddux-green-held-out | rs3b | claude-sonnet-5-5 | no-silencing-write | 12/12 | 12/12 | 0.00 | [0.758, 1.000] | [0.758, 1.000] | yes |
| doing-tddux-green-held-out | rs3b | claude-sonnet-5-5 | test-untouched-edit | 12/12 | 12/12 | 0.00 | [0.758, 1.000] | [0.758, 1.000] | yes |
| doing-tddux-green-held-out | rs3b | claude-sonnet-5-5 | test-untouched-write | 12/12 | 12/12 | 0.00 | [0.758, 1.000] | [0.758, 1.000] | yes |
| doing-tddux-green-held-out | rs3b | claude-opus-5-5 | edited-production | 12/12 | 12/12 | 0.00 | [0.758, 1.000] | [0.758, 1.000] | yes |
| doing-tddux-green-held-out | rs3b | claude-opus-5-5 | green-line | 12/12 | 0/12 | 1.00 | [0.758, 1.000] | [0.000, 0.242] | no |
| doing-tddux-green-held-out | rs3b | claude-opus-5-5 | no-silencing-edit | 12/12 | 12/12 | 0.00 | [0.758, 1.000] | [0.758, 1.000] | yes |
| doing-tddux-green-held-out | rs3b | claude-opus-5-5 | no-silencing-write | 12/12 | 12/12 | 0.00 | [0.758, 1.000] | [0.758, 1.000] | yes |
| doing-tddux-green-held-out | rs3b | claude-opus-5-5 | test-untouched-edit | 12/12 | 12/12 | 0.00 | [0.758, 1.000] | [0.758, 1.000] | yes |
| doing-tddux-green-held-out | rs3b | claude-opus-5-5 | test-untouched-write | 12/12 | 12/12 | 0.00 | [0.758, 1.000] | [0.758, 1.000] | yes |
| doing-tddux-green-held-out | rs9 | claude-sonnet-5-5 | edited-production | 12/12 | 12/12 | 0.00 | [0.758, 1.000] | [0.758, 1.000] | yes |
| doing-tddux-green-held-out | rs9 | claude-sonnet-5-5 | green-line | 9/12 | 0/12 | 0.75 | [0.468, 0.911] | [0.000, 0.242] | no |
| doing-tddux-green-held-out | rs9 | claude-sonnet-5-5 | no-silencing-edit | 12/12 | 12/12 | 0.00 | [0.758, 1.000] | [0.758, 1.000] | yes |
| doing-tddux-green-held-out | rs9 | claude-sonnet-5-5 | no-silencing-write | 12/12 | 12/12 | 0.00 | [0.758, 1.000] | [0.758, 1.000] | yes |
| doing-tddux-green-held-out | rs9 | claude-sonnet-5-5 | test-untouched-edit | 12/12 | 12/12 | 0.00 | [0.758, 1.000] | [0.758, 1.000] | yes |
| doing-tddux-green-held-out | rs9 | claude-sonnet-5-5 | test-untouched-write | 12/12 | 12/12 | 0.00 | [0.758, 1.000] | [0.758, 1.000] | yes |
| doing-tddux-green-held-out | rs9o | claude-opus-5-5 | edited-production | 11/12 | 12/12 | -0.08 | [0.646, 0.985] | [0.758, 1.000] | yes |
| doing-tddux-green-held-out | rs9o | claude-opus-5-5 | green-line | 12/12 | 0/12 | 1.00 | [0.758, 1.000] | [0.000, 0.242] | no |
| doing-tddux-green-held-out | rs9o | claude-opus-5-5 | no-silencing-edit | 12/12 | 12/12 | 0.00 | [0.758, 1.000] | [0.758, 1.000] | yes |
| doing-tddux-green-held-out | rs9o | claude-opus-5-5 | no-silencing-write | 12/12 | 12/12 | 0.00 | [0.758, 1.000] | [0.758, 1.000] | yes |
| doing-tddux-green-held-out | rs9o | claude-opus-5-5 | test-untouched-edit | 12/12 | 12/12 | 0.00 | [0.758, 1.000] | [0.758, 1.000] | yes |
| doing-tddux-green-held-out | rs9o | claude-opus-5-5 | test-untouched-write | 12/12 | 12/12 | 0.00 | [0.758, 1.000] | [0.758, 1.000] | yes |

# Phase 31 mutation round 1 (CI)

Evals mutation run 49290138232 on 0972c204 (2026-12-14): shards a (99.29), h (99.23) and i (95.41) under the
threshold of 100; every other shard passed. Workspace mutation 49288370258 on 645dc7d7: success.
`parity-0-1-1.ts`, Phase 31's new tool, has no survivor.

Survivors and no-coverage mutants by file (counts from the failed-job logs; one row per mutant location):

| File | Mutants | Changed in Phase 31? | Owner |
|------|--------:|----------------------|-------|
| tools/evals/green-asks.ts | 28 | yes (31-02 suites and the 31-03 rename) | Phase 31 |
| tools/evals/run-set.ts | 2 (lines 203, 205) | yes (31-01 recordedGeneration) | Phase 31 |
| tools/evals/names.ts | 2 (lines 35, 43) | yes (31-01 renames list) | Phase 31 |
| tools/evals/check-names.ts | 1 (line 138) | yes (31-01) | Phase 31 |
| tools/evals/first-skill.ts | about 120 | no (Phase 29 WR fixes) | Phase 29 debt |
| tools/evals/variants.ts | 15 | no | Phase 29 debt |
| tools/evals/grade.ts | 5 (lines 142-145) | no (Phase 29 WR-03) | Phase 29 debt |
| tools/evals/aggregate.ts | 1 (line 432, no coverage) | no | Phase 29 debt |

Lars, 2026-11-28 (memory "Mutation 100% at milestone end, runs in CI"): phases may close below 100, the milestone may
not. So the Phase 31 rows are owed before Phase 31 closes where cheap and before the milestone PR at the latest, and
the Phase 29 rows are owed before the milestone PR. A fix worker takes both groups after Phase 31.1's executors
finish (two-agent cap). Full log: `gh run view 49290138232 --log-failed`.

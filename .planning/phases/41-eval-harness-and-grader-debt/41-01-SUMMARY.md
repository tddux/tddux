---
phase: 41-eval-harness-and-grader-debt
plan: 01
subsystem: testing
tags: [eval-harness, refactoring, mutation-rows]

requires: []
provides:
  - "tools/evals/spend.ts: spendOf(runSetDir), and the types Spend and ModelSpend"
  - "tools/evals/models.ts: the constants sonnet and opus"
  - "an aggregate.ts without the spend code, the model names and the exports of the deleted spike"
affects: [41-06, 42, 43]

actuals:
  tokens: 74000
  basis: touched
  tasks: 3
  commits: 3
plan_head_before: db3e0f4be900aacc155a00a518c6c095220e2cf6
plan_head_after: d2162b9a31def7ec76e5926a3afe7d707a0057e7

tech-stack:
  added: []
  patterns: []

key-files:
  created:
    - tools/evals/spend.ts
    - tools/evals/models.ts
  modified:
    - tools/evals/aggregate.ts
    - tools/evals/plugin-eval.ts
    - tools/evals/mutation-rows.test.ts
    - .github/workflows/evals-mutation.yml

key-decisions:
  - "None beyond the plan: D-02, D-03, D-08 (model names), D-09 and D-20 were applied as written."

requirements-completed: []

coverage:
  - id: D1
    description: "The three Phase 29 spike modules are gone, with their tests, check entries and mutation row entries"
    requirement: HARN-01
    verification:
      - kind: unit
        ref: "tools/evals/mutation-rows.test.ts#each row mutates exactly its share of the files its Stryker config mutates, and each src row sees that share"
        status: pass
      - kind: other
        ref: "git grep -qE \"first-skill|green-asks|[/ ]variants\\.ts\" -- tools/evals .github (exit 1)"
        status: pass
    human_judgment: false
  - id: D2
    description: "The spend of a run set is computed in tools/evals/spend.ts alone, with unchanged behaviour"
    requirement: HARN-01
    verification:
      - kind: unit
        ref: "tools/evals/aggregate-spend.test.ts (unchanged)"
        status: pass
    human_judgment: false
  - id: D3
    description: "Each model name is written once in the source modules, with its old value"
    requirement: HARN-03
    verification:
      - kind: unit
        ref: "tools/evals/plugin-eval.test.ts (unchanged, pins the literal judge model)"
        status: pass
    human_judgment: false

duration: 6min
completed: 2026-12-30
status: complete
---

# Phase 41 Plan 01: Spend module, spike removal and model names Summary

**The spend code and the two model names each have a module of their own, 2,789 lines of Phase 29 spike code and tests are
gone, and `aggregate.ts` went from 910 to 814 lines.**

- Started 2026-12-30T10:18:36Z, about 6 minutes, 3 tasks, 18 files.

## Accomplishments

- `green-asks.ts`, `variants.ts` and `first-skill.ts` are deleted with their tests, their `check` entries and their
  mutation row entries.
- `spend.ts` computes the spend. A cost that cannot be read stays listed as unread.
- `models.ts` is the only source module or fixture that holds a model name. The values did not change.

## Exports for plan 41-06

| Module | Exports |
|--------|---------|
| `tools/evals/spend.ts` | `spendOf(runSetDir: string): Spend`, `Spend`, `ModelSpend` |
| `tools/evals/models.ts` | `sonnet`, `opus` |

`aggregate.ts` re-exports none of these. `assertOneCaseVersion`, `assertPlanCoversResults` and `RecordedRun` are now
private to it. Its undo code (`Undo`, `greenLine`, `undos`) is untouched. Row j of `evals-mutation.yml` holds
`green-kinds.ts,parity-0-1-1.ts,spend.ts`, row k holds `post-session.ts,regrade.ts`, and row i sees `models.ts`.

## Task Commits

1. **Task 1: delete the spike modules** - `bfd09947`
2. **Task 2: move the spend code** - `1743f50d`
3. **Task 3: one module for the model names** - `d2162b9a`

## Red lines

Each red run had exactly one failing test in `mutation-rows.test.ts` (`fail 1`).

| Task | Failing line |
|------|--------------|
| 1 | `'row i: seen names variants.ts, which the row does not mutate'`, and the same for `first-skill.ts` in row j and `green-asks.ts` in row k |
| 2 | `actual: [ [ 'j' ], [ 'j' ], [ 'i' ], [ 'k' ], [ 'k' ] ]` against `expected: [ [ 'j' ], [ 'j' ], [ 'j' ], [ 'k' ], [ 'k' ] ]` |
| 3 | `'row i: seen lacks models.ts'` |

In task 1 the split-row test itself passed after its edit: the four remaining files were already in rows j and k. The
test of the rows' `seen` lists gave the red.

## Importer search

The three names occurred in the 8 files the plan lists and nowhere else: the workflow, `package.json`,
`mutation-rows.test.ts`, and the spike modules and tests. The only imports were between the spike files. Nothing had to
move first.

## Verification

- All verify commands of the three tasks pass, and `tsc` exits 0 after each task.
- `slim.test.ts` and `post-session.test.ts` pass too, since they use a changed fixture module.
- No file under `evals/results/` changed. `aggregate-spend.test.ts` and `plugin-eval.test.ts` are unchanged.

## Deviations from Plan

- **Setup:** the plan says to run in the main checkout with no install. The orchestrator's brief replaced that: this ran
  in a worktree, after one `npm ci --ignore-scripts --prefix tools/evals`.

## Left open

- **Mutation scores of rows i, j and k** are not measured here: CI reads them after the push. `spend.ts` has no test file
  of its own; `aggregate-spend.test.ts` reaches it through `aggregate()`.
- **Exports only the spikes imported from modules outside this plan** still carry `export`: `descriptionCap` and
  `frontmatterScalar` in `check-skills.ts`, and `traceEvidence` in `grade.ts` and `triggerSettings` in `port-cases.ts`,
  which their own tests still import. They are used inside their modules, so nothing is dead. Not changed, because the
  plan does not own those files.
- **HARN-01 and HARN-03 are not finished by this plan alone:** the grader record and the other round 3 items are in plan
  41-02, so `requirements-completed` is empty.

## Self-Check: PASSED

The two new modules exist, the six spike files are not tracked, and the three commits are ancestors of HEAD.

---
phase: 31-fold-rename
plan: 01
subsystem: evals
status: complete
tags: [evals, names, run-set, renames, generations]
requires: []
provides:
  - "tools/evals/names.ts: `renames` generation list (one generation, the lz to tddux map) with currentName, generationOf, spelledAt and oldName over a list"
  - "tools/evals/run-set.ts: exported recordedGeneration; planRuns spells each case at the run set's generation"
affects: [31-03]
tech-stack:
  added: []
  patterns:
    - "A list of rename tables, oldest first; a recorded name is read at the oldest generation any of its run set's names holds"
key-files:
  created:
    - .planning/phases/31-fold-rename/31-01-CYCLE-LOG.md
  modified:
    - tools/evals/names.ts
    - tools/evals/run-set.ts
    - tools/evals/check-names.test.ts
    - tools/evals/run-set.test.ts
    - tools/evals/aggregate-old-runs.test.ts
decisions:
  - "The plan's one run-set test (mixed set is 0, current-only set is renames.length) became two tests, one cycle each, per test-first.md's two-behaviours rule"
  - "Each table's forward and back maps are cached in a WeakMap keyed by the table, so a passed-in list builds its maps once, like the real list"
  - "recordedGeneration reads the run folders of every model directory, not only when the listed names hold no old token; the minimum is the same, and the cost is one readdir per existing model folder"
requirements: [GRN-01]
metrics:
  duration: "about 55 minutes (start time not recorded; estimated from the session)"
  completed: 2026-12-14
estimate:
  tokens: 110000
  tasks: 2
actuals:
  tokens: 3400
  tasks: 2
  commits: 2
plan_head_before: 2917cc2a02fb934a1f1093c61000356c2daa6673
plan_head_after: dcaeb6f8
---

# Phase 31 Plan 01: Generation list for old run-set names Summary

names.ts now holds a list of rename tables, oldest first, and run-set.ts plans each recorded run set at its own
generation. The real list keeps its one lz to tddux table, so every recorded run set plans exactly as before. The
atomic rename commit (31-03) only appends `{ 'tddux-tpp': 'tddux-green' }` and its era tests.

## What changed

- `tools/evals/names.ts`: `renames: Renames` (exported type `Renames = readonly Readonly<Record<string, string>>[]`)
  replaces `renamedSkills`. `currentName(name, list = renames)` applies each generation forward in order.
  `generationOf(name, list = renames)` is the first generation whose old tokens `respell` would change in the name,
  else `list.length`. `spelledAt(name, generation, list = renames)` applies the back maps from the last generation down
  to `generation`, and returns the name as it is at or above `list.length`. `oldName(name, list = renames)` is
  `spelledAt(name, 0, list)`. `respell` is unchanged.
- `tools/evals/run-set.ts`: exported `recordedGeneration(runSet)` is the minimum `generationOf` over the listed suite
  and case names and the run-folder names under `<dir>/<arm>/<model>`, capped at `renames.length`. `planRuns` spells
  each case with `spelledAt(caseInfo.name, generation)`. `findSuite(roots, currentName(select.suite))` and the
  `suite X has no case Y` throw are unchanged. `isOld` and `recordedOld` are removed.
- Tests: check-names.test.ts asserts the one-generation list and pins the two-generation semantics on the invented
  fixture `eras = [{ 'aa-one': 'bb-one', 'aa-two': 'bb-two' }, { 'bb-one': 'cc-one' }]`. run-set.test.ts gains the two
  recordedGeneration tests. run-set.test.ts and aggregate-old-runs.test.ts read old names through `oldName(current)`.

## Commits

| Task | Commit | Message |
|------|--------|---------|
| 1 | f2bf27fd | refactor(evals): read old run-set names through a list of renames |
| 2 | dcaeb6f8 | test(evals): prove names round-trip across two renames in a row |

## Cycle log

`.planning/phases/31-fold-rename/31-01-CYCLE-LOG.md`: 3 cycles, each red a single-failure TAP run (`# fail 1`), and
9 test-after lines. Task 2's six fixture behaviours all passed on their first run against Task 1's code, so they are
pins. The generation logic itself was written in Task 1's refactor steps, where it behaves the same as before on the
real one-generation list. Task 2's fixture pins it after the fact. The CI mutation round after Wave 3 (Evals mutation
rows a and i) covers names.ts and run-set.ts.

## Checks (measured)

- `node --test tools/evals/check-names.test.ts tools/evals/run-set.test.ts tools/evals/aggregate-old-runs.test.ts tools/evals/eval.test.ts`
  after Task 1: 181 tests, 0 fail (baseline before the plan: 179, 0 fail).
- `node --test tools/evals/check-names.test.ts tools/evals/run-set.test.ts` after Task 2: 170 tests, 0 fail.
- `tsc -p tools/evals/tsconfig.json`: exit 0 after each task.
- Routing gate `check-rgr-routing.ts`: 229 PASS rows, no `[FAIL]` line, `SUMMARY: RGR-ROUTING GREEN`, exit 0.
- `check-skills.ts`: OK, 4 skills, 9 example lines, 6 grader definitions. `check-cases.ts`: OK, 42 suites, 341 cases,
  117 grader definitions, 117 fixtures. `identity.test.ts`: 54 tests, 0 fail.
- Acceptance: `export const renames` 1; `renamedSkills` absent from the four files; `export function recordedGeneration`
  1; `recordedOld` absent; `spelledAt(` in run-set.ts 1; `tddux-green` absent from names.ts and check-names.test.ts;
  `git diff --quiet 1777b2c9 -- evals/results` exit 0.
- Each staged diff: no email address other than the approved one, no non-ASCII byte.

## For the atomic rename commit (31-03)

Measured now with a read-only probe over the listed names in run-set.json (the git-ignored run folders are not in this
worktree): `after-23` is generation 0; `rename-23.2`, `v2-smoke-28` and `split-29` are generation 1 (`renames.length`).

| Era | Recorded name | Generation now | Spelling at generation 0 | Current spelling now | Current spelling after 31-03 (expected, not measured) |
|-----|---------------|----------------|--------------------------|----------------------|-------------------------------------------------------|
| lz (`after-23`) | `doing-lz-tpp-01` | 0 | `doing-lz-tpp-01` | `doing-tddux-tpp-01` | `doing-tddux-green-01`, read back at 0 as `doing-lz-tpp-01` |
| 0.1.1 (`rename-23.2`) | `trigger-tddux-tpp-01` | 1 | `trigger-lz-tpp-01` | `trigger-tddux-tpp-01` | `trigger-tddux-green-01`, read back at 1 as `trigger-tddux-tpp-01` |

split-29's listed suites (`routing-green-baseline{,-ws}`, `routing-green-green-consults-tpp{,-ws}`,
`routing-green-full-fold{,-ws}`) hold no `lz-` or `tddux-` token (`rg -c 'lz-|tddux-'` on its run-set.json exits 1), so
it plans at the current generation before and after the rename. Its bare `tpp` is not a whole `tddux-tpp` token.

## Deviations from Plan

1. **[test-first rule] One planned run-set test became two.** The plan's behaviour "a run set is spelled at the oldest
   generation any of its names holds" carried two assertions (mixed set is 0; current-only set is `renames.length`).
   test-first.md makes a two-behaviour item two tests, so the second is "a run set whose names hold no old token, with
   no run folders yet, is spelled at the current generation". Commit f2bf27fd.
2. **Behaviour in one edge case:** `recordedGeneration` lists the model folders even when a listed name already holds an
   old token, where `recordedOld` stopped early. The result is the same; a path at `<dir>/<arm>/<model>` that is a
   file, not a folder, would now throw on every run set instead of only on run sets with no old listed name.
3. **Ledger:** the plan-commit ledger file was not written under the worktree git dir (the worktree isolation refuses
   compound git commands); the base `2917cc2a` is recorded here and `git rev-list --count 2917cc2a..HEAD` measured 2
   before the docs commit.

## Known Stubs

None.

## Environment

Junctions created (not deleted): `tools/evals/node_modules` and `.claude/skills/tddux-red-workspace/node_modules`,
each to the main checkout's folder of the same path.

## Self-Check: PASSED

- Files: names.ts, run-set.ts, the three test files, 31-01-CYCLE-LOG.md and this SUMMARY exist.
- Commits f2bf27fd and dcaeb6f8 are ancestors of HEAD.
- The cycle log quotes no `# tests` or `# pass` line.

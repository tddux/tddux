---
phase: 33-preparatory-route
plan: 01
subsystem: red-workspace loop table
status: complete
tags: [loop-table, skip-budget, preparatory-route, repository-tooling]
requires: []
provides:
  - "loop table with a shared skip budget (skip and aside counts, budget guards, take and restore effects)"
  - "step unwritten-preparation for a preparation with the budget spent"
  - "check from two starts with the findings 'two set-asides in place' and 'a test set aside twice'"
affects: [33-02, 33-03]
tech-stack:
  added: []
  patterns:
    - "state key (label plus counts) for the search, label (step and routes) for cycle and dead-end findings"
    - "each finding string kept once across both starts"
key-files:
  created:
    - .planning/phases/33-preparatory-route/33-01-CYCLE-LOG.md
  modified:
    - .claude/skills/tddux-red-workspace/tools/loop-table/loop-table.ts
    - .claude/skills/tddux-red-workspace/tools/loop-table/check-loop-table.ts
    - .claude/skills/tddux-red-workspace/tools/loop-table/loop-table.test.ts
    - .claude/skills/tddux-red-workspace/tools/loop-table/check-loop-table.test.ts
decisions:
  - "Two cycles beyond the plan's test list: a restore on two set-asides leaves one, and unwritten-preparation can stop directly; each drives source the plan's table names that no listed test asked for"
  - "The route-entry and into-red structural pins took the plan's new forms inside cycle 12's green, since every order of the preparation edges moves the other pins"
metrics:
  duration: "about 45 min"
  completed: 2026-12-14
estimate:
  tokens: 55000
  tasks: 2
actuals:
  tokens: 12000
  tasks: 2
  commits: 2
plan_head_before: 530cc0caa73b5c9032c1e40f977cda11cee8abce
plan_head_after: b0361cdd
---

# Phase 33 Plan 01: Loop table skip budget Summary

The loop table now shares one skip budget across the impasse and preparation routes (a per-test skip count and a
count of set-asides in place, `free`/`spent` budget guards, `take`/`restore` effects), sends a preparation with the
budget spent through the new `unwritten-preparation` step, and the check explores from red with no other test set
aside and with one, reporting `two set-asides in place: <state>` and `a test set aside twice: <state>`.

## BASE and counts

- BASE: `530cc0caa73b5c9032c1e40f977cda11cee8abce`
- Loop-table CLI state count: BASE 55, after Task 1 84, after Task 2 81. Final line:
  `SUMMARY: LOOP-TABLE GREEN -- 81 states reachable from one test's red, with no other test set aside or with one, no cycle, no dead end, no second set-aside, every edge used; test-list growth is outside the model`
- Loop-table tests (TAP): BASE `# tests 19`, `# fail 0`; after `# tests 34`, `# pass 34`, `# fail 0`.
- Routing gate SUMMARY: unchanged from BASE (`SUMMARY: RGR-ROUTING GREEN -- 13 corpus cases exhaustive ...`).
- `tsc -p .claude/skills/tddux-red-workspace/tsconfig.tools.json`: exit 0. `workspace-layout.test.ts`: `# fail 0`.
- `git diff --stat BASE -- .claude/skills/tddux-red-workspace`: only the four files under `tools/loop-table/`.

## Commits

| Task | Commit | Subject |
|------|--------|---------|
| 1 | 9da7e5d9 | feat(loop-table): share one skip budget across set-asides and check from two starts |
| 2 | b0361cdd | feat(loop-table): route a preparation with a spent budget through unwritten-preparation |

## Cycles

15 numbered cycles and 9 test-after lines in `33-01-CYCLE-LOG.md`. Every numbered cycle's red run quotes `# fail 1`.

## Readings taken

All readings of the plan were taken as written: the set-aside-twice finding of its own; a set-aside finding names the
state the offending take enters; counts stop at 2 and at 0; key versus label; one finding per defect across the two
starts; the names `skip`, `aside`, `budget`, `setAside`, `unwritten-preparation`, `start`, `childStart`, `starts`;
the GREEN wording. Every finding string the plan predicted matched the run exactly
(`two set-asides in place: impasse-set-aside[impasse]{skip 1, aside 2}`,
`two set-asides in place: preparation[preparation]{skip 1, aside 2}`,
`a test set aside twice: preparation[preparation,impasse]{skip 2, aside 1}`), and adding the second start alone turned
exactly the five exact-list tests red that the plan named.

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 2 - Missing test] A restore on two set-asides leaves one in place (cycle 5)**
- **Found during:** Task 1
- **Issue:** the plan's tests take restore only from aside 1 and from aside 0, so a restore that always sets aside 0
  would pass them, and the `loop-table` mutation row runs at break 100 by the milestone's end.
- **Fix:** one extra cycle with its own red; `down` maps 2 to 1, otherwise 0.
- **Commit:** 9da7e5d9

**2. [Rule 2 - Missing test] unwritten-preparation can stop directly (cycle 14)**
- **Found during:** Task 2
- **Issue:** the extended PIN-after-preparation test passed without the `unwritten-preparation -> stopped` edge (stopped
  is reached through `prepared-red -> stopped`), so no listed test asked for that edge.
- **Fix:** one extra cycle with its own red, asserting the successors of `unwritten-preparation` are
  `['prepared-red', 'stopped']`.
- **Commit:** b0361cdd

**3. [Process] Structural pins changed inside a green (cycle 12)**
- **Found during:** Task 2
- **Issue:** the route-entry test (exactly one entry edge per route) and the into-red test enumerate the table, so
  every order of the new preparation edges moves one of them; neither could be red on its own first.
- **Fix:** in cycle 12's green both took the forms the plan prescribes: the route-entry test is now 'each route is
  entered from green only by edges that carry its once flag, and the two preparation edges carry complementary budget
  guards' (from, to and budget of each route's entry edges), and the into-red test gained
  `['unwritten-preparation', ['preparation']]`. Logged in the cycle log.
- **Commit:** b0361cdd

**4. [Process] Several Task 2 behaviors are test-after**
- The extended PIN test, the after-impasse walk, the child-start test, the committed table's no-set-aside-finding
  test and the seeded preparation test passed on their first run, because cycle 12's table change and cycle 15's
  finding already carried them; each is logged `test-after` with what it pins.

**5. [Comment accuracy] `seed` comment**
- `seed(route)` maps the route's entry edges to `{ from, to }`, so it now also drops the budget guard and set-aside
  effect; its comment says so. The function itself is unchanged, and the three per-route seeded cycle tests pass.

No once flag, guard, finding kind or start was removed; every expected value the plan names as unchanged is byte for
byte the same, and state counts moved only to the CLI's numbers (55 -> 110 -> 84 -> 81), each logged.

## Orchestrator steps still open

- Merge this branch by its exact name and push; the whole-suite gate is CI's `Evals check` workflow on that commit.
- Read the `loop-table` shard of the `Workspace mutation` workflow: both mutants on the CLI line
  `findings(loopTable).forEach((finding) => console.log(formatLine(row(false, 'loop table', finding))));` must be
  Killed by the tightened CLI row test. Not run locally (Lars, 2026-12-14: "You should delegate heavy work to CI while
  keeping targeted runs local").

## Known Stubs

None.

## Threat Flags

None: repository-only tooling, no new network, auth or file access surface.

## Self-Check: PASSED

- FOUND: 33-01-SUMMARY.md, 33-01-CYCLE-LOG.md
- FOUND: 9da7e5d9, b0361cdd (both ancestors of HEAD)

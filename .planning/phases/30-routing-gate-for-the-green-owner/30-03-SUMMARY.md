---
phase: 30-routing-gate-for-the-green-owner
plan: 03
subsystem: testing
tags: [routing-gate, handoffs, node-test]
status: complete

requires:
  - 30-01 (GateInputs.skillFolders and the 216-row pin)
provides:
  - "handoffs.ts: EdgeKind, Edge, allowedEdges, handbackFloor, handBacksIn, handBacks"
  - "gate rows [cls-01] hand-back -- <skill> for each of the three skills, after the forward-handoff rows"
affects: [30-05, 31]

actuals:
  tokens: 6800
  tasks: 2
  commits: 2
plan_head_before: 98d42cde0422d39c4080683fe69afc86f400375a
plan_head_after: a4eb59d7

tech-stack:
  added: []
  patterns:
    - "One readonly allowed-edge list { from, to, kind } drives both hand-off kinds; each phrase shape is checked only against edges of its own kind"

key-files:
  created:
    - .planning/phases/30-routing-gate-for-the-green-owner/30-03-CYCLE-LOG.md
  modified:
    - .claude/skills/tddux-red-workspace/tools/routing-gate/handoffs.ts
    - .claude/skills/tddux-red-workspace/tools/routing-gate/handoffs.test.ts
    - .claude/skills/tddux-red-workspace/tools/check-rgr-routing.ts
    - .claude/skills/tddux-red-workspace/tools/check-rgr-routing.test.ts

key-decisions:
  - "The hand-back pass condition, floor and detail branches were built by the Task 2 tests, not written ahead in Task 1, so Task 2 carries production code and is typed feat"
  - "The forward and hand-back details stay two parallel functions; the forward strings are byte-identical to 0.1.1"

requirements-completed: [GATE-03]

duration: about 35 minutes
completed: 2026-12-14
---

# Phase 30 Plan 03: Allowed edges and the hand-back rows Summary

The routing gate now checks hand-offs against one list of allowed edges with a kind (three forward steps of the loop,
two hand-backs from tddux-tpp) and reads the hand-back phrase `hand(s) (it) back to <slug>`; the shipped tddux-tpp
hand-back to tddux-red passes, and the gate is GREEN with 219 rows.

## Accomplishments

- `allowedEdges` replaces the single-target next-skill record (removed with its pin); the forward rows take their
  expected targets from the forward edges, with labels, floor, forward regex and every forward detail string unchanged.
- `handbackFloor` = `{ tddux-red: 0, tddux-tpp: 1, tddux-refactor: 0 }`, measured on the shipped tree.
- `handBacksIn` reads `/\bhands? (?:it )?back to (tddux-[a-z]+)/gi` over flattened text, slugs lowercased; both
  phrase readers share one `slugsIn` function.
- `handBacks(context)`: header `[cls-01] hand-back -- each skill hands back only along an allowed hand-back edge`, one
  row per skill, blank trailer; `runGate` joins it right after `forwardHandoffs`.

Final hand-back detail strings (plan 30-05's evasion entries expect only the row labels):

- below the floor: `<n> hand-back(s) found; floor <f>`
- none at floor 0: `no hand-back carried today (floor 0), so nothing to hold`
- allowed: `hands back to [<slugs>]`
- outside the edges: `hands back to [<slugs>]; allowed only [<targets>]`, or `...; allowed none` for a skill with no
  hand-back edge

## Task Commits

1. Task 1 (tracer): `6fb2af88` feat(routing-gate): check hand-offs against allowed edges and read the hand-back phrase
2. Task 2: `a4eb59d7` feat(routing-gate): pin hand-off kinds, floors and case against the allowed edges

## Measured results (final tree)

- Gate: exit 0, 219 `[PASS]`/`[FAIL]` rows, no `[FAIL]` row, last line `SUMMARY: RGR-ROUTING GREEN -- ...`. Rows:
  `[PASS] [cls-01] hand-back -- tddux-tpp -- hands back to [tddux-red]`, the two floor-0 rows passing, and
  `[PASS] [cls-01] forward handoff -- tddux-red -- hands forward to [tddux-tpp]` unchanged.
- Evasion suite: `SUMMARY: EVASIONS GREEN -- 40 CAUGHT, 0 OPEN, 7 unclosable CEILING, 0 unexplained`; no `[VERDICT ]`
  line, so no evasion record changed.
- `node --test` over handoffs, check-rgr-routing, workspace-layout and check-rgr-routing.evasions tests: 47 tests,
  47 pass, 0 fail. handoffs.test.ts alone: 18 pass.
- `tsc -p .claude/skills/tddux-red-workspace/tsconfig.tools.json`: exit 0.
- `rg -l nextSkill` over the workspace tools: no match (exit 1). `"tddux-red": 1,` still in handoffFloor.
- `git diff --quiet 06a5f9b6 -- plugins/tddux`: exit 0.

## TDD

9 red cycles and 3 `test-after` pins, logged in `30-03-CYCLE-LOG.md`, each red a TAP `# fail 1` run. The working-copy
tddux-red, tddux-tpp and tddux-refactor SKILL.md files and transformations.md were followed by hand (the plugin is
disabled here). Refactorings: Substitute Algorithm and Remove Dead Code (forward rows onto the edge list, record
removed), Extract Function (`slugsIn`, `handBackDetail`), Substitute Algorithm (`includes` over the target list).

## Deviations from Plan

1. **[Process - strict TDD]** The plan's Task 1 action described the full hand-back row (edge check, floor, all detail
   branches); Task 1 built only what its tests asked for (rows reading the phrase, passing), and the Task 2 tests drove
   the edge check, the `allowed only`/`allowed none` suffix, the floor and the floor-0 detail as red cycles 6-9. The
   Task 1 commit therefore carried hand-back rows that always passed; the Task 2 commit completed the rule. Because
   Task 2 added production code, its commit is typed `feat` instead of the plan's `test`; the subject text is the
   plan's otherwise.
2. **[Process]** The Task 1 commit first landed with a stale commit-message file left in the shared scratchpad by
   another session; it was amended at once (before any other commit) to the plan's message. No content changed.
3. The capitals and loose-wording behaviours and the forward cross-kind case passed on their first run and are logged
   as `test-after` pins, as the plan allowed.

## Junctions created

- `.claude/skills/tddux-red-workspace/node_modules` -> main checkout's `.claude/skills/tddux-red-workspace/node_modules`
  (for the `tsc` type gate; git-ignored, not committed).

## Known Stubs

None.

## Self-Check: PASSED

- Files exist: routing-gate/handoffs.ts, routing-gate/handoffs.test.ts, check-rgr-routing.ts,
  check-rgr-routing.test.ts, 30-03-CYCLE-LOG.md.
- Commits on HEAD: 6fb2af88, a4eb59d7.

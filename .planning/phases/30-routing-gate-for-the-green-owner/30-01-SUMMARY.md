---
phase: 30-routing-gate-for-the-green-owner
plan: 01
subsystem: testing
tags: [routing-gate, step-skills, node-test, ci]
status: complete

requires: []
provides:
  - tools/evals/step-skills.ts - the step-skill folder reader, the one exemption map and the both-ways list comparison
  - GateInputs.skillFolders, read in readContext from the root it is given
  - the gate row "[cls-01] skill list -- skillNames matches the step-skill folders"
affects: [30-02, 30-03, 30-04, 30-05, 31]

actuals:
  tokens: 12300
  tasks: 3
  commits: 3
plan_head_before: a3886fdf8c61cac83eef57ac94977de243bb3024
plan_head_after: 45191b6b

tech-stack:
  added: []
  patterns:
    - "A closed skill list is compared with the folders as sets, both ways, and an unreadable folder reads as none so the comparison reports every entry"

key-files:
  created:
    - tools/evals/step-skills.ts
    - tools/evals/step-skills.test.ts
    - .claude/skills/tddux-red-workspace/tools/routing-gate/skill-list.ts
    - .claude/skills/tddux-red-workspace/tools/routing-gate/skill-list.test.ts
    - .planning/phases/30-routing-gate-for-the-green-owner/30-01-CYCLE-LOG.md
  modified:
    - .claude/skills/tddux-red-workspace/tools/routing-gate/context.ts
    - .claude/skills/tddux-red-workspace/tools/check-rgr-routing.ts
    - .claude/skills/tddux-red-workspace/tools/check-rgr-routing.test.ts
    - .claude/skills/tddux-red-workspace/package.json
    - tools/evals/package.json
    - tools/evals/guard-controls.test.ts
    - .github/workflows/evals-mutation.yml
    - .github/workflows/workspace-mutation.yml
    - 15 routing-gate test files that call buildContext (skillFolders added)

key-decisions:
  - "skillListFindings sorts each finding group, driven by its own test, so the row detail does not depend on readdir or list order"
  - "The combined plan behaviour 'a folder the list lacks, and an exempt folder in the list' became two tests, one cycle each"

requirements-completed: [GATE-02]

duration: about 45 minutes
completed: 2026-12-14
---

# Phase 30 Plan 01: Step-skill folders and the skill-list gate row Summary

The routing gate now compares `skillNames` with the folders under `plugins/tddux/skills` that hold a `SKILL.md`
(less the one exemption, `tddux-coach`), both ways, through a node-builtins-only module in `tools/evals`; the shipped
tree passes with 216 rows.

## Accomplishments

- `tools/evals/step-skills.ts`: `stepSkillExemptions` (one entry, `tddux-coach` -> "explains TDD and routes nowhere;
  held to ASCII by check-skills"), `skillFoldersIn(root)` (sorted, SKILL.md only, `[]` when the folder cannot be
  listed) and `skillListFindings(listName, list, folders, exempt)` (folders the list lacks, then entries that are no
  step-skill folder, each group sorted). Imports only `node:fs` and `node:path`.
- `GateInputs.skillFolders` is required; `readContext` fills it with `skillFoldersIn(repoRoot)`; all 31
  `buildContext` call sites in 15 test files pass it.
- `routing-gate/skill-list.ts` adds one header line and one row; `runGate` joins it before the forward-handoff rows.
- CI and staging in the same commits as the code that needs them: Evals mutation shard i `seen` names
  `step-skills.ts`; the Workspace mutation push paths name it; `guard-controls.test.ts` stages it; both `check`
  scripts run the new test files.

## Task Commits

1. Task 1 (tracer): `fa71430c` feat(evals): read the step-skill folders and compare a skill list with them both ways
2. Task 2: `f04cac83` feat(routing-gate): read the step-skill folders into the gate context
3. Task 3: `45191b6b` feat(routing-gate): check the routing skill list against the step-skill folders

## Measured results (final tree)

- Gate: exit 0, 216 `[PASS]`/`[FAIL]` rows, no `[FAIL]` row, last line starts `SUMMARY: RGR-ROUTING GREEN`; the row
  `[PASS] [cls-01] skill list -- skillNames matches the step-skill folders` is present once.
- Evasion suite: `SUMMARY: EVASIONS GREEN -- 40 CAUGHT, 0 OPEN, 7 unclosable CEILING, 0 unexplained`.
- `node --test` over guard-controls, every routing-gate test, check-rgr-routing.evasions and check-variants: 261
  tests, 261 pass, 0 fail. step-skills + mutation-rows: 35 pass. skill-list + check-rgr-routing + workspace-layout:
  26 pass. identity, stryker-base, copies: 99 pass.
- `tsc` for tools/evals and for the red workspace (`tsconfig.tools.json`): exit 0.
- `git diff --quiet 06a5f9b6 -- plugins/tddux`: exit 0. `rg -c tddux-green` on surfaces.ts and step-skills.ts: exit 1.

## TDD

12 red cycles and 6 `test-after` pins, logged in `30-01-CYCLE-LOG.md`, each red a TAP `# fail 1` run. The working-copy
tddux-red, tddux-tpp and tddux-refactor SKILL.md files were followed by hand (the plugin is disabled here). One
refactoring applied: Extract Function (`absentFrom`) in step-skills.ts.

## Deviations from Plan

1. **[Rule 2 - Missing test]** The plan's step-skills behaviour "a step-skill folder the list lacks is reported, and an
   exempt folder in the list is reported" names two behaviours, so it became two tests (cycle 5 and a pin), per the
   one-behaviour-per-cycle rule in test-first.md.
2. **[Rule 2 - Missing test]** "Each group sorted" had no test in the plan's list; it got its own red cycle
   ('the findings in each group come out sorted') before the unreadable-folder cycle, whose expected output depends
   on it.
3. **[Rule 2 - Mutation coverage]** Added the pin 'the passing row names the list and the exempt folders, under its
   header line' in skill-list.test.ts, so the PASS detail, header and trailer are asserted whole.
4. The plan said "about seventeen files" / "15 test files" call `buildContext`; the type gate reported 31 call sites in
   15 test files, all updated in the Task 2 commit.

## Known Stubs

None.

## Self-Check: PASSED

- Files exist: tools/evals/step-skills.ts, tools/evals/step-skills.test.ts, routing-gate/skill-list.ts,
  routing-gate/skill-list.test.ts, 30-01-CYCLE-LOG.md.
- Commits on HEAD: fa71430c, f04cac83, 45191b6b.

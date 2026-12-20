---
phase: 30-routing-gate-for-the-green-owner
plan: 02
subsystem: testing
tags: [step-skills, check-skills, hygiene, node-test]
status: complete

requires:
  - tools/evals/step-skills.ts (skillFoldersIn, skillListFindings, stepSkillExemptions) from 30-01
provides:
  - the doingSkills-to-folders comparison in a full check-skills run
  - the exported coachSkill, tied by a test to the exemption map's one key
  - hygieneSkillTrees, the hygiene row "skill trees -- the scan list matches the skill folders", tddux-coach in the scan
affects: [30-05, 31]

actuals:
  tokens: 4600
  tasks: 2
  commits: 2
plan_head_before: 98d42cde0422d39c4080683fe69afc86f400375a
plan_head_after: d2428defbea18331f55f0fff373d3800613a5a5b

tech-stack:
  added: []
  patterns:
    - "Each hand-written skill list is compared with the step-skill folders in its own checker, through the node-builtins-only step-skills module"

key-files:
  created:
    - .planning/phases/30-routing-gate-for-the-green-owner/30-02-CYCLE-LOG.md
  modified:
    - tools/evals/check-skills.ts
    - tools/evals/check-skills.test.ts
    - .claude/skills/tddux-refactor-workspace/tools/check-hygiene.ts
    - .claude/skills/tddux-refactor-workspace/tools/check-hygiene.test.ts

key-decisions:
  - "Existing tests whose expected output the new comparisons change (the check-skills command-line test, the hygiene missing-anchors test) were edited as the red of their cycle, so the plan's added-folder and renamed-folder tests became pins"
  - "tddux-coach passes all three hygiene axes on the shipped text, so the fallback (keeping it out of the scan) was not needed"

requirements-completed: [GATE-02]

duration: about 35 minutes
completed: 2026-12-14
---

# Phase 30 Plan 02: Doing list and hygiene scan list against the step-skill folders Summary

A full `check-skills` run now holds `doingSkills` to the folders under `plugins/tddux/skills` that hold a SKILL.md
(less the one exemption), both ways, and the hygiene checker reads its four skill trees from the exported
`hygieneSkillTrees`, compares that list with the folders both ways with no exemption, and scans tddux-coach; the floor
rose to the measured wide 200 / verbatim 197.

## Accomplishments

- `tools/evals/check-skills.ts`: imports the step-skills module; `lintSkills` pushes
  `skillListFindings('doingSkills', ...)` only when no skill is named; `coachSkill` is exported, value unchanged;
  `doingSkills` stays literal. Header comment names the new check.
- `check-hygiene.ts`: `hygieneSkillTrees = ['tddux-refactor', 'tddux-tpp', 'tddux-red', 'tddux-coach'] as const`
  drives the skill-tree scan; the new row sits after the scope-floor row (PASS detail names the trees, FAIL detail
  joins the findings with `; `); one comment says why the list takes no exemption; `scopeFloor` is `{ wide: 200,
  verbatim: 197 }`; the header names the list.
- `check-hygiene.test.ts`: `stageScript` copies `tools/evals/step-skills.ts` beside `is-main.ts`, so the staged-run
  legs still run.

## Task Commits

1. Task 1 (tracer): `a7916178` feat(evals): check the doing-skill list against the step-skill folders
2. Task 2: `d2428def` feat(refactor-workspace): hold the hygiene scan list to the skill folders and scan tddux-coach

## Measured results (final tree)

- `node --test tools/evals/check-skills.test.ts tools/evals/step-skills.test.ts`: 127 tests, 127 pass, 0 fail.
- `node tools/evals/check-skills.ts`: `check-skills: OK - 4 skills, 9 example lines, 6 grader definitions`, exit 0.
- `node --test` over check-hygiene.test.ts and workspace-layout.test.ts: 34 tests, 34 pass, 0 fail.
- `node .claude/skills/tddux-refactor-workspace/tools/check-hygiene.ts`: exit 0, the row
  `[PASS] skill trees -- the scan list matches the skill folders -- tddux-refactor, tddux-tpp, tddux-red, tddux-coach`,
  `wide 200 / verbatim 197`, last line `SUMMARY: hygiene GREEN -- ASCII + work-email (200 files) + no-verbatim (197 files) all clean`.
- `tsc` for tools/evals (`tsconfig.json`) and the refactor workspace (`tsconfig.tools.json`): exit 0.
- `git diff --quiet 06a5f9b6 -- plugins/tddux`: exit 0. `rg -c tddux-green` on check-skills.ts and check-hygiene.ts:
  exit 1. Every acceptance `rg -c` in the plan printed 1.

## TDD

4 red cycles and 8 `test-after` pins, logged in `30-02-CYCLE-LOG.md`, each red a TAP `# fail 1` run of the whole
spec file. The working-copy tddux-red, tddux-tpp and tddux-refactor SKILL.md files were followed by hand (the plugin is
disabled here). No refactoring was applied.

## Deviations from Plan

1. **[Rule 1 - Test order]** The plan's first full-run test (an added folder) could not go red on its own: the
   unconditional comparison broke the existing filtered test 'a missing doing SKILL.md gives one problem instead of a
   crash', and the conditional one broke the existing command-line test, whose expected output did not yet carry the
   new finding. Per tddux-red step 5 (edit the existing tests a behaviour change touches), cycle 1's red was that
   command-line test's new expected output, the green was 6 (unconditional -> if), and the added-folder,
   renamed-folder, filtered-run and any-order tests became pins. The same happened in Task 2: the existing
   missing-anchors test (it removes tddux-refactor's SKILL.md) took the red for the real comparison, and the
   added-folder and renamed-folder tests became pins.
2. **[Rule 2 - Test precision]** The renamed-folder hygiene test asserts the whole failing-row list: renaming
   tddux-coach also drops both counts one below the new floor, so the scope-floor row fails beside the skill-trees row.

## Known Stubs

None.

## Junctions (not committed; node_modules is git-ignored)

- `tools/evals/node_modules` -> main checkout `tools/evals/node_modules`
- `.claude/skills/tddux-refactor-workspace/node_modules` -> main checkout `.claude/skills/tddux-refactor-workspace/node_modules`

## Self-Check: PASSED

- Files exist: tools/evals/check-skills.ts, tools/evals/check-skills.test.ts, H/tools/check-hygiene.ts,
  H/tools/check-hygiene.test.ts, 30-02-CYCLE-LOG.md.
- Commits on HEAD: a7916178, d2428def.

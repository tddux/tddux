---
phase: 34-green-kinds-and-strategy
plan: 02
subsystem: repository checks (tools/evals, red workspace loop table)
tags: [check-skills, loop-table, size-limit, kind-03]
status: complete
requires: []
provides:
  - "check-skills fails any shipped SKILL.md of 500 lines or more (skillLineLimit, checkLength)"
  - "loop-table pins: every reachable green state reaches refactor; no green -> green edge"
affects: [34-03, 34-04]
tech-stack:
  added: []
  patterns: ["seeded copy of the committed table to prove a pin can fail"]
key-files:
  created:
    - .planning/phases/34-green-kinds-and-strategy/34-02-CYCLE-LOG.md
  modified:
    - tools/evals/check-skills.ts
    - tools/evals/check-skills.test.ts
    - .claude/skills/tddux-red-workspace/tools/loop-table/loop-table.ts
    - .claude/skills/tddux-red-workspace/tools/loop-table/loop-table.test.ts
decisions:
  - "The SKILL.md line count is textLines(text).length less one only when the text ends with a newline, so CRLF and a missing final newline count alike"
  - "The no green -> green pin carries its own seeded copy (the committed edges plus an unguarded green -> green edge), so it shows it can fail without editing loop-table.ts"
metrics:
  duration: "about 15 minutes"
  completed: 2026-12-15
requirements: [KIND-01, KIND-03]
actuals:
  tokens: 5500    # chars/4 over the task diff (10345) plus the cycle log and this summary
  tasks: 2
  commits: 2      # git rev-list --count 048a3c7e..HEAD before this summary's own docs commit
plan_head_before: 048a3c7e5b5747d8b081f52db50d1a86178c319d
plan_head_after: be210b612745e2cdfa04705ca5a2317ef47bb3cb
---

# Phase 34 Plan 02: SKILL.md line limit and loop-table pins Summary

check-skills now fails any shipped SKILL.md of 500 lines or more (all three doing skills and tddux-coach), and the
loop table shows in comments and two seeded pins that a whole first green and a fix in place need no route of their
own.

BASE: `048a3c7e5b5747d8b081f52db50d1a86178c319d`.

## Commits

| Task | Commit | Subject |
|------|--------|---------|
| 1 | `ef63182e` | feat(evals): fail a shipped SKILL.md of 500 lines or more |
| 2 | `be210b61` | test(loop-table): a whole first green and a fix in place need no route of their own |

The cycle log and this summary go in the following `docs(34-02): cycle log and summary` commit.

## Baselines and after values

| Check | At BASE | After |
|-------|---------|-------|
| `node tools/evals/check-skills.ts` | `check-skills: OK - 4 skills, 9 example lines, 6 grader definitions` | same line |
| `check-loop-table.ts` SUMMARY | `LOOP-TABLE GREEN -- 149 states reachable ...` | same line, byte for byte |
| `rg -c "from: '" loop-table.ts` | 24 | 24 |
| SKILL.md lines: red / green / refactor / coach | 383 / 287 / 341 / 150 | unchanged (no shipped file touched) |

## What was built

- **Task 1 (D-11):** `export const skillLineLimit = 500` beside `descriptionCap`; a module-private
  `checkLength(path, text, problems)` that pushes `<path>: <n> lines, a SKILL.md stays under 500`, called beside
  `checkDescription` in `checkDoingSkill` and `checkCoach`. The header comment names "every SKILL.md stays under 500
  lines". Five tests: 500 lines (one problem), 499 (none), CRLF at 500, no final newline at 500, and the coach at 500.
- **Task 2 (D-09):** comments only on the green -> refactor, green -> stopped and green -> impasse-set-aside edges,
  worded as the plan's "Text to write". Two pins in loop-table.test.ts: every state at green that either start reaches
  has refactor among its successors (false on a seeded copy whose green -> refactor edge carries `once: 'impasse'`),
  and no green -> green edge exists (with a seeded copy holding one).

## Readings taken

- The line count reuses `textLines`, less one only for a final newline (the plan's reading).
- The rule covers all four shipped SKILL.md files; a filtered run checks only the named skills.
- No route was added, so no seeded route test; the reachable-green pin has its seeded copy (Phase 33 pattern).

## Checks run

- `node --test --test-reporter=tap tools/evals/check-skills.test.ts`: `# fail 0` (127 tests)
- `node tools/evals/check-skills.ts`: the BASE OK line
- `tsc -p tools/evals/tsconfig.json`: exit 0
- `node --test --test-reporter=tap loop-table.test.ts check-loop-table.test.ts`: `# fail 0` (45 tests)
- `node .claude/skills/tddux-red-workspace/tools/loop-table/check-loop-table.ts`: the BASE SUMMARY line, 149 states
- `node --test --test-reporter=tap .claude/skills/tddux-red-workspace/tools/workspace-layout.test.ts`: `# fail 0`
- `tsc -p .claude/skills/tddux-red-workspace/tsconfig.tools.json`: exit 0
- Acceptance counts: `skillLineLimit` 3, `checkLength\(` 3, `a SKILL.md stays under 500` in the test file 4,
  `500 lines` in check-skills.ts 1, `whole first green` in loop-table.ts 1, `from: '` 24.
- Staged-diff email scan before each commit: no email-shaped token (positive control on check-skills.test.ts found
  the public contact); no non-ASCII byte.

Left to CI (whole-suite and mutation gates, not run locally): the `Evals check` workflow, the `Evals mutation` shard
for check-skills.ts and the `Workspace mutation` loop-table shard.

## TDD Gate Compliance

Cycle log: `.planning/phases/34-green-kinds-and-strategy/34-02-CYCLE-LOG.md`. Four cycles with a red run of
`# fail 1` each (500-line doing, no final newline, coach, reachable-green seeded half), and three test-after pins (499,
CRLF, no green -> green); the 499 and CRLF pins each failed on a seeded wrong version of `checkLength` that was then
removed.

## Deviations from Plan

None in scope. Two notes:

- The no green -> green test carries a seeded half of its own, beyond the plan's test-after pin, so the done line's
  "each able to fail on a seeded copy" holds without editing loop-table.ts. It is still logged as test-after because
  its committed half passed on its first run.
- The CRLF test does not hold `textLines`'s CRLF fold on its own (splitting CRLF text on LF gives the same count); it
  holds against counting each CR as a break, shown by its seeded run. The fold itself stays covered by the existing
  "a SKILL.md with CRLF line endings reads as one with LF endings" test.

## Known Stubs

None.

## Threat Flags

None: no new endpoint, file access or trust boundary beyond the plan's threat model.

## Self-Check: PASSED

All six files exist; `ef63182e` and `be210b61` are ancestors of HEAD.

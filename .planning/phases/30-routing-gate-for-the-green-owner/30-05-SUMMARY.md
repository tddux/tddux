---
phase: 30-routing-gate-for-the-green-owner
plan: 05
subsystem: evasions
status: complete
tags: [evasions, routing-gate, skill-list, coverage, collisions, handoffs]
requires:
  - 30-01..30-04 (skill-list, hand-back, forward-handoff, ask-class coverage and token collision rows)
  - wave 2 and wave 3 review fixes (evasion suite at 53 entries, 43 caught, 0 open, 10 ceiling; gate at 229 rows)
provides:
  - a folder-operation evasion entry kind ("copy-skill", "rename-skill") with parse-time path checks and a hash-verified restore
  - seven caught entries (DIR1, DIR2, COV1, COV2, COL1, EDG1, EDG2) and one ceiling (COL2)
affects:
  - the orchestrator's CI round (push gsd/v0.1.2, forced Workspace mutation and Evals mutation runs at 100)
  - any later entry that edits a skill folder rather than a file
tech-stack:
  added: []
  patterns:
    - discriminated entry union narrowed on the presence of `op`
    - a table of folder operations, each with its apply and undo move
key-files:
  created:
    - .planning/phases/30-routing-gate-for-the-green-owner/30-05-CYCLE-LOG.md
  modified:
    - .claude/skills/tddux-red-workspace/tools/evasions/shape.ts
    - .claude/skills/tddux-red-workspace/tools/evasions/shape.test.ts
    - .claude/skills/tddux-red-workspace/tools/evasions/run.ts
    - .claude/skills/tddux-red-workspace/tools/evasions/run.test.ts
    - .claude/skills/tddux-red-workspace/tools/evasions/targets.ts
    - .claude/skills/tddux-red-workspace/tools/evasions/targets.test.ts
    - .claude/skills/tddux-red-workspace/tools/evasions/attack-entries.ts
    - .claude/skills/tddux-red-workspace/tools/evasions/attack-entries.test.ts
    - .claude/skills/tddux-red-workspace/tools/evasions/surface-entries.ts
    - .claude/skills/tddux-red-workspace/tools/evasions/surface-entries.test.ts
    - .claude/skills/tddux-red-workspace/tools/check-rgr-routing.evasions.test.ts
decisions:
  - "COV1, COV2, COL1, COL2, EDG1 and EDG2 live in surface-entries.ts, not only the four the plan's fallback named: with DIR1 and DIR2 attack-entries.ts is at 485 lines, and the hand-off entries would have taken it past the 500-line limit"
  - "COL2's planned first candidate (`rename this good test, `) is caught by `non-step-1 router -- beck-seam routes c3`, because `good test` is a corpus case token; the ceiling uses the `name` class's token instead (`decide how to name it, `), which no corpus case carries"
  - "A folder entry that does not land (source missing or not a folder, or target present) is a BAD TEST that names the problem; the text entries' BAD TEST wording is unchanged"
metrics:
  duration: about 40m (estimated; no start stamp was recorded)
  completed: 2026-12-14
  tasks: 3
  cycles: 9
  test_after: 14
actuals:
  tokens: 32000
  tasks: 3
  commits: 2
plan_head_before: 9638d1889012a3e13f3ad34fb0af338fc40a0c8b
plan_head_after: 21f84f43ac295526f0cd0dff9b9fbabc05d66227
---

# Phase 30 Plan 05: Evasion entries for the new routing gate rules Summary

The evasion suite can now copy or rename a skill folder in its temporary copy root, refusing any path outside
plugins/tddux/skills at parse time and verifying the restore by hashing the skills folder; eight new entries prove
the skill-list, ask-class coverage, token collision and hand-off rows catch their failure modes, and COL2 records the
one-token limit of the collision check as a ceiling.

## Commits

| Task | Commit | Message |
|------|--------|---------|
| 1 | d1650d05 | feat(evasions): add skill-folder operations and catch an extra skill folder |
| 2 | 21f84f43 | test(evasions): prove the new routing gate rules catch their failure modes |
| 3 | (none) | every light check passed; no fix was needed |

Commit range for the orchestrator: `06a5f9b6..HEAD` (phase); this plan `9638d18..21f84f43` plus the docs commit that
carries this file. Ready-to-push sha: the HEAD after the docs commit (reported in the executor's reply).
`origin/gsd/v0.1.2` read `9638d1889012a3e13f3ad34fb0af338fc40a0c8b` at the start and at the end of the plan: nothing
was pushed.

## Folder-operation entry kind

- shape.ts: an entry is a text edit (`find`, `repl`) or a folder edit (`op`, `to`), a union narrowed on `op`.
  parseEntry checks a folder entry at parse time: `op` is "copy-skill" or "rename-skill"; `file` matches
  `^plugins/tddux/skills/[a-z][a-z0-9-]*$`; `to` matches `^[a-z][a-z0-9-]*$` and differs from the source folder's
  name. The `repl` check moved into the text-edit branch (after the tracker and claim checks).
- run.ts: a folder entry runs inside the copy root. Rule 1: the source must be a folder and the target must not
  exist, otherwise `[BAD TEST] <id> -- folder <file> is missing or its sibling <to> exists`. The skills folder is
  hashed with `hashTree` before the operation, the operation is undone in a `finally` (remove the copy, or rename
  back), and rule 2 compares the hash maps path by path (size, then each path's hash).
- targets.ts: `coachFolder` and `refactorFolder`.

## Entries

| Id | File | Edit | Verdict | Label or reason | Rule disabled in a probe copy: `--only <id>` |
|----|------|------|---------|-----------------|-----------------------------------------------|
| DIR1 | tddux-coach folder | copy to tddux-blue | caught | skill list -- skillNames | `[EVADED  ] DIR1 ... gate exit 0` |
| DIR2 | tddux-refactor folder | rename to tddux-tidy | caught | skill list -- skillNames | `[EVADED  ] DIR2 ... gate exit 1 ... (gate WAS red, but on other checks: 42 failure(s))` |
| COV1 | red-green-refactor.md | "An ask to rename a variable belongs to tddux-refactor." before "Anything outside those" | caught | ask-class coverage -- beck-seam | `[EVADED  ] COV1 ... gate exit 0` |
| COV2 | tddux-red SKILL.md | "choose and write" -> "pick and write" | caught | ask-class coverage -- red-narrative | `[EVADED  ] COV2 ... gate exit 0` |
| COL1 | red-green-refactor.md | "decide how to structure this module, " after "clean up this function, " | caught | token collision -- beck-seam sentences | `[EVADED  ] COL1 ... gate exit 0` |
| COL2 | red-green-refactor.md | "decide how to name it, " after "clean up this function, " | ceiling (untracked) | a one-token class whose token appears covers the sentence itself | n/a: the gate stays GREEN |
| EDG1 | tddux-tpp SKILL.md | impasse "hand back to tddux-red" -> "hand back to tddux-tpp" | caught | hand-back -- tddux-tpp | `[EVADED  ] EDG1 ... gate exit 0` |
| EDG2 | tddux-tpp SKILL.md | "Then it hands forward to tddux-red." before "## Decision procedure" | caught | forward handoff -- tddux-tpp | `[EVADED  ] EDG2 ... gate exit 0` |

The probe (measured): a staged copy of the suite with the rule's row forced to pass (`row(findings.length === 0,`
-> `row(true,` in skill-list.ts; the coverage FAIL row and the seam collision FAIL row turned into PASS rows; `row(pass,`
-> `row(true,` in handoffs.ts), then `--only <id>`. Each caught entry printed EVADED and `EVASIONS RED -- 1 problem(s)`,
so each depends on its rule. Probe files lived in the session scratchpad; nothing there is committed.

Duplicates skipped: none. No planned entry repeats an existing entry's edit: CLS6 and CLS6b append a sentence after
"say so plainly and answer directly." (different text, different destination), M11d edits tddux-red's step 6, and no
existing entry edits the red narrative's role sentence, the seam's refactor-step example list or tddux-tpp's step 7.

No ceiling was closed by plans 30-03 or 30-04 beyond what the wave 2 and wave 3 fixes already recorded (M16 back to an
OPEN-5 ceiling, M16b caught); the counts here start from the measured base the brief gave: 53 entries, 43 caught,
0 open, 10 ceiling.

## Local checks on the final tree (measured, at 21f84f43)

- `git diff --quiet 06a5f9b6 -- plugins/tddux`: exit 0.
- `node .claude/skills/tddux-red-workspace/tools/check-rgr-routing.ts`: exit 0, 229 rows, 0 FAIL rows, last line
  starts `SUMMARY: RGR-ROUTING GREEN`.
- `node .claude/skills/tddux-red-workspace/tools/check-rgr-routing.evasions.ts`: exit 0,
  `entries: 61 (50 caught, 0 OPEN work, 11 unclosable ceilings)`,
  `SUMMARY: EVASIONS GREEN -- 50 CAUGHT, 0 OPEN, 11 unclosable CEILING, 0 unexplained`.
- `--list`: `61 entries -- 50 caught, 0 open, 11 ceiling.`
- `node tools/evals/check-skills.ts`: `check-skills: OK - 4 skills, 9 example lines, 6 grader definitions`.
- `node .claude/skills/tddux-refactor-workspace/tools/check-hygiene.ts`: exit 0,
  `SUMMARY: hygiene GREEN -- ASCII + work-email (200 files) + no-verbatim (197 files) all clean`.
- `node --test` over routing-gate/*.test.ts, lib/routing/*.test.ts, evasions/*.test.ts, check-rgr-routing.test.ts,
  check-rgr-routing.evasions.test.ts, workspace-layout.test.ts (all in .claude/skills/tddux-red-workspace/tools),
  tools/evals/guard-controls.test.ts and tools/evals/step-skills.test.ts: tests 523, pass 523, fail 0 (508 at the
  wave 3 base; 15 new tests). With plugin-tree.test.ts added: 529, all pass.
- `node --test tools/evals/step-skills.test.ts tools/evals/check-skills.test.ts tools/evals/guard-controls.test.ts
  tools/evals/mutation-rows.test.ts .claude/skills/tddux-refactor-workspace/tools/check-hygiene.test.ts
  .claude/skills/tddux-refactor-workspace/tools/workspace-layout.test.ts`: tests 203, pass 203, fail 0.
- `tsc` over tools/evals/tsconfig.json, tddux-red-workspace/tsconfig.tools.json and
  tddux-refactor-workspace/tsconfig.tools.json: each exit 0.
- Commit identities over `06a5f9b6..HEAD` (author and committer, 72 lines): every line is the approved public
  address.
- Not run (heavy-lock work, per the brief): Stryker, `claude`, and any `npm run check`. Nothing was pushed or
  dispatched.

The doingSkills and hygiene-scan list checks are proved by node:test temporary-tree fixtures (plan 30-02), not by
evasion entries, because the evasion suite runs only the routing gate.

## TDD record

Nine red-green cycles and fourteen `test-after` lines, in 30-05-CYCLE-LOG.md. Every red was run with
`node --test --test-reporter=tap <file>` and showed `# fail 1`. Pins that passed on their first run: the drive-rooted
and backslash `file` forms, the unknown operation (the first cycle's type narrowing already needed the check), a
missing `to`, a rename whose gate throws, and a same-sized tree with one changed file. The entries are data; each
one's proof is the suite run plus the rule-off probe above.

## Mutation notes for the CI round

New code the Workspace mutation rows will read: shape.ts (`editOf`, the two path patterns) and run.ts (`applyFolder`,
`folderOps`, `applyEdit`). Tests were written against the obvious mutants: each regex anchor and character class
(the drive-rooted and backslash pins cover the start anchor), each operand of the landed check, the size and per-path
parts of the restore comparison, and both undo moves. `force: true` was dropped from the copy's undo because the
target always exists there, which would have left an equivalent BooleanLiteral mutant. No Stryker disable comment
was added except the existing ceiling-claim pattern on COL2's `claim` (next-line StringLiteral, the same reason
the other ceilings carry).

## Deviations from Plan

**1. [Rule 3 - Blocking] Line-limit fallback widened to the hand-off entries**
- Found during: Task 2.
- Issue: attack-entries.ts was 460 lines at the base (the plan assumed 384). With DIR1 and DIR2 it is 485; EDG1 and
  EDG2 would take it past the 500-line limit workspace-layout.test.ts enforces.
- Fix: COV1, COV2, COL1, COL2, EDG1 and EDG2 are in surface-entries.ts (318 lines), with their pins in
  surface-entries.test.ts; DIR1 and DIR2 stay in attack-entries.ts. The suite order is therefore surface entries
  (ending COV1, COV2, COL1, COL2, EDG1, EDG2), then attack entries (ending CLS5, CLS6, CLS6b, DIR1, DIR2).
- Commit: 21f84f43.

**2. COL2 candidate**
- The plan's first candidate was caught by another rule (the c3 corpus case on the seam), so the plan's instruction
  for that case was followed to the next candidate rather than recording COL2 as caught; the second candidate lands
  and stays GREEN, so the limit is a real ceiling and D-14's expectation holds.

**3. Counts**
- The plan's totals (55 entries, 47 caught, 8 ceiling) assumed a 47/40/7 base; from the measured base 53/43/10 plus
  seven caught and one ceiling the totals are 61/50/11.

**4. Pins per entry**
- Each Task 2 entry was added and measured alone with `--only <id>` before the next; the shared pins (id lists,
  expected table, totals) were then updated once and the full suite and tests run. The order of the evidence differs
  from "each with its pins"; the result is the same.

**5. Plan commit ledger file**
- The ledger under the shared git dir could not be written from the isolated worktree; the base sha
  9638d1889012a3e13f3ad34fb0af338fc40a0c8b was recorded from `git rev-parse HEAD` at start instead.

## Known Stubs

None.

## Threat Flags

None. The folder operations are the surface T-30-18 and T-30-19 name, mitigated as planned: parse-time patterns
confine `file` and `to`, operations resolve against the temporary copy root only, the undo runs in a `finally`, and
the skills folder's hash map must match.

## Self-Check: PASSED

- Commits d1650d05 and 21f84f43 are ancestors of HEAD.
- Every modified file listed under key-files exists; 30-05-CYCLE-LOG.md and this file are committed together.

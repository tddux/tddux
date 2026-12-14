---
phase: 32-core-green-done-checks
plan: 01
subsystem: tddux-green done step, step-skill run output
tags: [tddux-green, green-done, done-checks, check-skills, run-output]
status: complete
requires:
  - 31.1 review fix round (31.1-REVIEW-FIX.md)
provides:
  - "green-done.md `## The done checks`: Real count, No test changed, No memorizing table, No unasked behavior, No refactoring"
  - "tddux-green step 8 runs the done checks before every GREEN line; a failed check undoes, writes no GREEN line, stops naming it"
  - "run-output clause in tddux-red, tddux-green and tddux-refactor, required by check-skills"
affects:
  - 32-02 (edits tddux-green, tddux-red, loop-text.test.ts, README.md, CHANGELOG.md after this plan)
tech-stack:
  added: []
  patterns:
    - "key-phrase ownership test: a phrase held by exactly one shipped file, inside one section"
    - "check-skills required-phrase rule matched in the Doing section only, whitespace folded, lower case"
key-files:
  created:
    - .planning/phases/32-core-green-done-checks/32-01-CYCLE-LOG.md
  modified:
    - plugins/tddux/references/green-done.md
    - plugins/tddux/skills/tddux-green/SKILL.md
    - plugins/tddux/skills/tddux-red/SKILL.md
    - plugins/tddux/skills/tddux-refactor/SKILL.md
    - tools/evals/check-skills.ts
    - tools/evals/check-skills.test.ts
    - tools/evals/loop-text.test.ts
    - tools/evals/shipped-contract.test.ts
    - README.md
    - CHANGELOG.md
decisions:
  - "A failed done check undoes the change through tddux-green's undo paragraph, writes no GREEN line and stops naming the check; it does not try the next candidate"
  - "The count rule's one home is the Real count check; tddux-green's run paragraph now says the change passes when every module-run test passes, then step 8 runs the done checks"
  - "No refactoring allows, for a combined change, an edit either of its two transformations needs"
metrics:
  duration: "about 35 minutes (17:22Z to 17:57Z)"
  completed: 2026-12-14
estimate:
  tokens: 85000
  tasks: 3
actuals:
  tokens: 47200    # chars/4 over the 11 changed files at HEAD (188814 chars); the BASE..HEAD diff itself is 33760 chars, about 8440
  tasks: 3
  commits: 3
plan_head_before: 6cda7328a41bca28428cdcc3317c7899c794bf12
plan_head_after: e631f8dd
---

# Phase 32 Plan 01: Core green-done checks Summary

tddux-green now runs five done checks, defined once in `plugins/tddux/references/green-done.md`, after its module runs
and before every GREEN line, and all three step skills keep the runner's summary lines and first failure line whole,
held by a check-skills rule.

## BASE and baselines

BASE: `6cda7328a41bca28428cdcc3317c7899c794bf12` (after the 31.1 review fix round; precondition held: 31.1-REVIEW-FIX.md
present, `git status --porcelain -- plugins tools evals .claude/skills/tddux-red-workspace` empty). Baselines are in
the cycle-log header, copied verbatim. After each task and at the end, every value matched its BASE record:

| Check | BASE | After Task 1 / 2 / 3 |
|-------|------|----------------------|
| routing gate | RGR-ROUTING GREEN, 229 rows, 0 FAIL, `[cls-01] hand-back -- tddux-green -- hands back to [tddux-red]` | same, each time |
| evasions | 56 CAUGHT, 0 OPEN, 11 unclosable CEILING, 0 unexplained | same |
| loop table | LOOP-TABLE GREEN, 55 states | same |
| check-skills | OK - 4 skills, 9 example lines, 6 grader definitions | same |
| check-provenance / check-citations | 197 files each | same |
| hygiene | wide 201 / verbatim 198, `scopeFloor { wide: 201, verbatim: 198 }` | same; no floor change needed |
| test-untouched graders | 28 | 28 |
| check-names (record) | 3746 files | 3747 (the cycle log) |

`git diff --quiet 6cda7328 -- evals .claude/skills/tddux-red-workspace` exits 0.

## Commits

| Task | Commit | Subject |
|------|--------|---------|
| 1 | 6836cefb | feat(tddux-green): run the done checks, starting with the real count, before the GREEN line |
| 2 | 24159742 | feat(tddux): keep the runner's summary lines and first failure line whole in every step skill |
| 3 | e631f8dd | feat(tddux-green): add the test, table, behavior and refactoring done checks |

## Cycle log

`.planning/phases/32-core-green-done-checks/32-01-CYCLE-LOG.md`: 17 cycles, each red with `# fail 1` from a TAP run
narrowed by `--test-name-pattern`, plus 2 `test-after` pins (Task 2's wrapped/case test and outside-the-section test,
which passed on their first run once the rule existed). Task 1: cycles 1-9; Task 2: cycles 10-11 and the two pins,
after a fixture refactor on a passing suite; Task 3: cycles 12-17.

## Full checks (heavy-lock slot)

Owner `tddux-32-01`, task `32-01 full checks: red, evals, refactor workspace npm check`, 30 minutes booked.
Acquired 2026-12-14T17:43:48Z, released 2026-12-14T17:50:17Z (lock free before and after; nobody waiting). The
orchestrator sends the starting and done notices.

| Check | Result |
|-------|--------|
| `npm --prefix .claude/skills/tddux-red-workspace run check` | exit 0; tests 1022, pass 1022, fail 0; LOOP-TABLE GREEN 55 states; RGR-ROUTING GREEN; EVASIONS GREEN 56/0/11/0; RED-REFS, variants, routing selfcheck, RED-SAMPLES GREEN |
| `npm --prefix tools/evals run check` | exit 0; tests 1309, pass 1308, fail 0, skipped 1 (the existing Windows execute-bit skip); check-cases OK 36 suites / 239 cases / 115 graders / 115 fixtures; check-skills OK 4/9/6; 197 files for citations and provenance; check-names OK (3747 files) |
| `npm --prefix .claude/skills/tddux-refactor-workspace run check` | exit 0; tests 479, pass 479, fail 0; every SUMMARY GREEN; hygiene GREEN 201 / 198 |
| `node --test .claude/skills/tddux-refactor-workspace/tools/check-hygiene.test.ts` | exit 0; tests 19, pass 19, fail 0 |
| `node tools/evals/check-names.ts` | `check-names: OK (3747 files)` |

## Readings taken

The plan's readings held as written: a failed done check undoes through the undo paragraph and stops without trying
the next candidate; the count rule's one home is check 1 and the run paragraph says "The change passes when every test
in those module runs passes, and step 8 then runs the done checks."; the already-red paragraph's count sentence stays;
check 5 allows an edit either transformation of a combined change needs; with no shell tool check 1 has no count and the
other checks read the change.

## Deviations from Plan

1. **Write-up order of check text, not content.** To keep one test per cycle red, some shipped sentences were written
   in parts across cycles (check 1 in three steps, check 3 in two, check 5 named first and given its key phrase in the
   next cycle). The final text is the plan's "Text to write" verbatim. No other text differs.
2. **tddux-green run sentence re-wrapped** so `first failure line` sits on one line; Task 2's acceptance command
   (`rg -c -F 'first failure line'`) is line-based and missed the wrapped first version. Text unchanged.
3. **Slot-end guard stop.** After release, the command that stopped the background guard matched its own command line
   (`stop-guard-32-01.ps1` contains `guard-32-01.ps1`) and also ended the Bash tool shell that ran it. Only processes
   whose command line held that script name were stopped; the guard is gone and the lock is free.
4. **Plan ledger file not written.** The worktree sandbox refused the `$(git rev-parse --git-dir)` ledger command;
   BASE is recorded in the cycle log and above, and `commits: 3` is counted from `git log --oneline 6cda7328..HEAD`.

No gate, pin, floor, evasion entry, exemption, grader or loop-table edge changed.

## Known Stubs

None.

## Orchestrator checkpoint (not done here)

The instruction-file review of green-done.md and the three SKILL.md diffs (BASE..HEAD) and its record in
`32-01-INSTRUCTION-REVIEW.md` are the orchestrator's, before 32-02.

## Self-Check: PASSED

- Files: green-done.md, the three SKILL.md files, check-skills.ts and its test, loop-text.test.ts,
  shipped-contract.test.ts, README.md, CHANGELOG.md and the cycle log exist at HEAD.
- Commits 6836cefb, 24159742 and e631f8dd are ancestors of HEAD.

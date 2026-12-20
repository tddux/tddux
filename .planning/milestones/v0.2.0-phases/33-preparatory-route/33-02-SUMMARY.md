---
phase: 33-preparatory-route
plan: 02
subsystem: tddux-green, green-done.md, seam order reference, routing gate data
status: complete
tags: [preparatory-route, open-check, seam-order, done-check-5, routing-gate]
requires: [33-01]
provides:
  - "tddux-green's open check at the end of step 4 and the not-open paragraph (no edit, no GREEN line, hand-back inside the loop, stop outside it, once per test)"
  - "plugins/tddux/references/seam-order.md: the seven-level seam order, written once"
  - "done check 5 naming parameter, factory, injection point, collaborator and seam edits, with the transformation's own code exempt"
  - "routing gate hand-back floor 3 for tddux-green; evasion EDG5"
affects: [33-03]
tech-stack:
  added: []
  patterns:
    - "a floor raise moves the fixtures and below-the-floor expectations that spell the old floor in the same green"
key-files:
  created:
    - plugins/tddux/references/seam-order.md
    - .planning/phases/33-preparatory-route/33-02-CYCLE-LOG.md
  modified:
    - plugins/tddux/skills/tddux-green/SKILL.md
    - plugins/tddux/references/green-done.md
    - .claude/skills/tddux-red-workspace/tools/routing-gate/handoffs.ts
    - .claude/skills/tddux-red-workspace/tools/routing-gate/handoffs.test.ts
    - .claude/skills/tddux-red-workspace/tools/evasions/handoff-entries.ts
    - .claude/skills/tddux-red-workspace/tools/evasions/handoff-entries.test.ts
    - .claude/skills/tddux-red-workspace/tools/check-rgr-routing.evasions.test.ts
    - .claude/skills/tddux-refactor-workspace/tools/check-hygiene.ts
    - .claude/skills/tddux-refactor-workspace/tools/check-hygiene.test.ts
    - tools/evals/loop-text.test.ts
    - tools/evals/shipped-contract.test.ts
    - README.md
    - CHANGELOG.md
decisions:
  - "Every Text to write sentence landed as written; no pin or gate rejected one"
  - "The handoffs fixture 'a hand-back outside the allowed edges fails with the label' gained a third phrase so it still reaches the allowed-edge label at floor 3 (not named in the plan)"
metrics:
  duration: "about 40 min"
  completed: 2026-12-14
estimate:
  tokens: 90000
  tasks: 3
actuals:
  tokens: 12800
  tasks: 3
  commits: 3
plan_head_before: bc0a4447b6d2c3906cb958248228edc2d4415df3
plan_head_after: 1fb526ea3b7153391c5318388f1dbe99376053fd
---

# Phase 33 Plan 02: Preparatory route, green side Summary

tddux-green now ends step 4 with an open check: when every candidate that passes the new test is dropped by done
check 5 alone, it makes no production edit and writes no GREEN line, hands back to tddux-red naming the preparatory
refactoring by its catalog name inside the loop (once per test), and stops naming the preparation outside it. Done
check 5 names new parameters, factories, injection points, collaborators and seams as structure-only edits, with the
named transformation's own code exempt, and the seven-level seam order lives once in the new
`plugins/tddux/references/seam-order.md`. The routing gate's tddux-green hand-back floor is 3 and evasion EDG5
catches the new hand-back worded outside the read shape.

## BASE and counts

BASE: `bc0a4447b6d2c3906cb958248228edc2d4415df3`

| Check | BASE | After |
|-------|------|-------|
| Routing gate SUMMARY | `RGR-ROUTING GREEN -- 13 corpus cases ...` | unchanged |
| Routing gate rows | 229 (0 FAIL) | 229 (0 FAIL) |
| tddux-green hand-back row | `[PASS] [cls-01] hand-back -- tddux-green -- hands back to [tddux-red]` | unchanged |
| Hand-back floor line | `"tddux-green": 2` | `"tddux-green": 3` |
| Evasions | 56 CAUGHT, 0 OPEN, 11 CEILING, 0 unexplained (67 entries) | 57 CAUGHT, 0 OPEN, 11 CEILING, 0 unexplained (68 entries) |
| Loop table | 81 states, GREEN | unchanged; `git diff --quiet BASE -- .../loop-table` exit 0 |
| check-skills | 4 skills, 9 example lines, 6 grader definitions | unchanged |
| check-provenance | 197 files | 198 files |
| check-citations | 197 files | 198 files |
| check-names (record) | 3769 files | 3771 files |
| Hygiene | wide 201 / verbatim 198; `scopeFloor` 201 / 198 | wide 202 / verbatim 199; `scopeFloor` 202 / 199 |
| tddux-green lines | 263 | 278 |

Each count moved only in the task the plan names: Task 1 the floor line; Task 2 provenance, citations and both
hygiene sets (+1 each); Task 3 one CAUGHT evasion and one entry. check-names is a record (+2: seam-order.md and the
cycle log).

## Commits

| Task | Commit | Subject |
|------|--------|---------|
| 1 | b6c91db7 | feat(tddux-green): hand a preparation back to tddux-red when the code is not open to the change |
| 2 | c6f02156 | feat(tddux): add the seam order reference and name seam and collaborator edits in done check 5 |
| 3 | 1fb526ea | test(routing-gate): catch the preparation hand-back worded outside the read shape; docs for the preparatory route |

## Cycles

22 numbered cycles, 10 `test-after` lines, one logged refactor (a rewrap of the stop-list line) and 6 `walk` lines in
`33-02-CYCLE-LOG.md`. Every numbered cycle's red run quotes `# fail 1`, except cycle 22, whose red is the `# fail 4`
the new entry caused (see Deviations).

## Readings taken

All six readings of the plan were taken as written: open is decided by check 5 alone; the not-open paragraph points to
done check 5 instead of listing the edits; once per test is worded "A test is prepared once at most" (the
`hand-back happens once` pin still counts 1); code the transformation writes is exempt; no Reference material bullet
for seam-order.md; the seam level is named in the hand-back when the preparation makes a seam or collaborator. Every
"Text to write" sentence is in the files byte for byte apart from line wrapping; the done-check-5 exemption wording
("the function an `expression -> function` change calls") is kept as written for the instruction review to judge.

## Worked-example walk

Fibonacci steps 1 to 5 and Word Wrap each read `open: yes | check 5: pass` (one `walk` line each in the cycle log).
Step 1's parameter `n` is one the test passes; step 4's `ofAcc(a, b, n)` is the accumulator function of a tail
recursion, exempt as code the named transformation writes; Word Wrap's new function is the function an
`expression -> function` change calls, so its impasse runs through step 7 as shipped. The new sentence needed no
change.

## Deviations from Plan

### Auto-fixed Issues

**1. [Process] Floor-spelled pins moved inside cycle 11's green (Task 1)**
- **Issue:** raising the hand-back floor 2 -> 3 turned four earlier handoffs.test.ts pins red at once (`# fail 4`);
  each spells the old floor or holds a two-phrase fixture, so none could be red alone before the raise.
- **Fix:** in the same green, 'a handoff that sits only in a reference file ...' and 'a skill that loses the
  hand-back ...' read `floor 3`, and 'the report names each hand-back target once ...' compares three sentences with
  a merged two-phrase text (`2 hand-back(s) found in SKILL.md; floor 3`), all as the plan prescribes. The fourth,
  'a hand-back outside the allowed edges fails with the label, even beside an allowed one', is not named in the
  plan: with two phrases it now fell below the floor and printed the floor row instead of the allowed-edge label, so
  its fixture gained a second `hand back to tddux-red` (three phrases) and its expected row is unchanged. The test
  still checks what it was written for; no expectation was loosened.
- **Commit:** b6c91db7

**2. [Process] Hygiene floor-relative tests red between cycles 12 and 13 (Task 2)**
- Creating seam-order.md (cycle 12's green) put the tree one file past the floor of 201 / 198, and three
  floor-relative tests in check-hygiene.test.ts went red; cycle 13's floor raise to 202 / 199 turned them green with
  no edit to them. Logged in cycle 12.

**3. [Process] Evasion-suite pins follow the entry (Task 3, cycle 22)**
- The four check-rgr-routing.evasions.test.ts tests that enumerate the table (char counts, `--list`, the
  never-failing gate, the real suite) were red together once EDG5 existed (`# fail 4`), so they could not be red one
  at a time before it. The record (removed 58, added 64, from the failing run), the order and every entry and CAUGHT
  count rose by exactly one; nothing else changed.

**4. [Order] Cycle 3's order test ran before the paragraph existed**
- The order test was written after the step 4 sentence and before the not-open paragraph, so it was red on its
  missing anchor and the paragraph's opening clause was its green; the remaining paragraph sentences each had their
  own exactly-once cycle.

No gate, floor, pin, evasion entry, allowed edge or loop-table edge was loosened. context-edits.test.ts needed no edit.

## Checks run (targeted, local)

- `node --test` on handoffs.test.ts + context-edits.test.ts (35 tests), loop-text + leaf-read-text +
  shipped-contract, check-hygiene.test.ts, handoff-entries.test.ts + check-rgr-routing.evasions.test.ts,
  shipped-contract + loop-text + identity: each `# fail 0` / exit 0.
- Routing gate, evasions, loop-table, check-skills, check-provenance, check-citations, check-names and hygiene CLIs:
  as in the table above.
- `tsc -p tools/evals/tsconfig.json` and `tsc -p .claude/skills/tddux-red-workspace/tsconfig.tools.json`: exit 0,
  no output.
- Not run locally (Lars, 2026-12-14: "You should delegate heavy work to CI while keeping targeted runs local"): any
  whole suite, Stryker, evals. The whole-suite gate is CI's `Evals check` and `Names check` on the orchestrator's
  push.

## Orchestrator steps still open

- Merge `worktree-agent-a18736579fa75554c` by its exact name and push; poll the `Evals check` and `Names check` runs
  and append each conclusion and run URL here.
- The instruction-file review of the BASE..HEAD diffs of tddux-green's SKILL.md, green-done.md and seam-order.md
  (`33-02-INSTRUCTION-REVIEW.md`), including a reviewer reading the Fibonacci worked example against the new check
  and judging the done-check-5 exemption wording; then the fix round.
- Read the `gate-rules` and `evasions` rows of `.github/workflows/workspace-mutation.yml` and the refactor
  workspace's `check-hygiene.ts` row after the fix-round push.

## Known Stubs

None.

## Threat Flags

None: shipped Markdown, repository tests and gate data only; no new network, auth or file access surface.

## Self-Check: PASSED

- FOUND: plugins/tddux/references/seam-order.md, 33-02-CYCLE-LOG.md, 33-02-SUMMARY.md
- FOUND: b6c91db7, c6f02156, 1fb526ea (each an ancestor of HEAD)

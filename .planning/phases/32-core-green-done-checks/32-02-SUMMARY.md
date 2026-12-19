---
phase: 32-core-green-done-checks
plan: 02
subsystem: tddux-green expectation hand-back, tddux-red step 5 and loop goal
tags: [tddux-green, tddux-red, expectation-hand-back, routing-gate, green-done]
status: complete
requires:
  - 32-01 and its instruction-review fix round (32-01-INSTRUCTION-REVIEW.md, status fixed)
provides:
  - "tddux-green undo paragraph: a contradicted earlier expectation is undone without the next candidate and handed back to tddux-red once per test, or stops outside the loop naming both tests; never edits either test"
  - "tddux-red step 5: an earlier expected value changes only against a quoted request sentence, else stop; the loop paragraph takes the hand-back"
  - "tddux-red goal: not reached while a hard-coded result still stands; green-done.md check 3 points to it"
  - "routing gate: tddux-green hand-back floor 2"
affects:
  - orchestrator instruction-file review of the tddux-green and tddux-red diffs (32-02-INSTRUCTION-REVIEW.md)
tech-stack:
  added: []
  patterns:
    - "an earlier test whose expected value the request supersedes is edited in the same red step as the new test"
key-files:
  created:
    - .planning/phases/32-core-green-done-checks/32-02-CYCLE-LOG.md
  modified:
    - plugins/tddux/skills/tddux-green/SKILL.md
    - plugins/tddux/skills/tddux-red/SKILL.md
    - plugins/tddux/references/green-done.md
    - .claude/skills/tddux-red-workspace/tools/routing-gate/handoffs.ts
    - .claude/skills/tddux-red-workspace/tools/routing-gate/handoffs.test.ts
    - .claude/skills/tddux-red-workspace/tools/routing-gate/context-edits.test.ts
    - tools/evals/loop-text.test.ts
    - tools/evals/shipped-contract.test.ts
    - README.md
    - CHANGELOG.md
decisions:
  - "tddux-red's goal sentence uses check 3's own term: no hard-coded result still standing, pointing to green-done.md's No memorizing table check for what one is"
  - "green-done.md check 3 no longer states the loop-goal rule; it says tddux-red's loop says how long a hard-coded result may stand"
  - "The new pins join the existing loopSentences table rather than new tables"
metrics:
  duration: "about 23 minutes (18:42Z to 19:05Z)"
  completed: 2026-12-14
estimate:
  tokens: 65000
  tasks: 2
actuals:
  tokens: 6510    # chars/4 over the BASE..HEAD diff (26040 chars)
  tasks: 2
  commits: 2
plan_head_before: eb410ac2fb68c1ca8a45a07c34f35d941f7d871e
plan_head_after: f5e2d0d70ca6bccbf271d74d12ee50367fc2d50d
---

# Phase 32 Plan 02: Expectation hand-back and the loop goal Summary

tddux-green now undoes a change that passes the new test but turns red an earlier test expecting a different
result for the same case, and hands both tests back to tddux-red once per test (outside the loop it stops naming
both); tddux-red changes that earlier expected value only against a quoted request sentence, and its loop does not
reach its goal while a hard-coded result still stands. The routing gate's tddux-green hand-back floor is 2.

## BASE and baselines

BASE: `eb410ac2fb68c1ca8a45a07c34f35d941f7d871e`. Precondition held: 32-01-INSTRUCTION-REVIEW.md exists with
`status: fixed` and no open finding that would block a merge. Baselines are copied verbatim in the cycle-log header.

| Check | BASE | After Task 1 | After Task 2 |
|-------|------|--------------|--------------|
| routing gate | RGR-ROUTING GREEN, 229 `[PASS]`, 0 `[FAIL]`, tddux-green `hands back to [tddux-red]` | same SUMMARY and count; tddux-green `hands back to [tddux-red, tddux-red]` | same as after Task 1; tddux-red rows `no hand-back carried today (floor 0), so nothing to hold` and `hands forward to [tddux-green]` |
| evasions | 56 CAUGHT, 0 OPEN, 11 CEILING, 0 unexplained | same (EDG1, EDG3, EDG4 CAUGHT) | same |
| loop table | LOOP-TABLE GREEN, 55 states | same | same |
| check-skills | OK - 4 skills, 9 example lines, 6 grader definitions | same | same |
| provenance / citations | 197 files each | same | same |
| hygiene | wide 201 / verbatim 198 | same | same |
| check-names | 3752 files | - | 3753 (the untracked cycle log) |
| `rg -c -F 'tddux-red' CHANGELOG.md` | 17 | - | 20 |

`git diff --quiet BASE -- .claude/skills/tddux-red-workspace/tools/loop-table .claude/skills/tddux-red-workspace/tools/evasions evals`
exits 0. The handoffs.ts diff is the one `handback` floor line. Step 7(a)'s line, the loop table's expectation edge
and the other byte-exact strings the plan lists each still occur once.

## Commits

| Task | Commit | Subject |
|------|--------|---------|
| 1 | bb84ad4e | feat(tddux-green): hand a contradicted earlier expectation back to tddux-red |
| 2 | f5e2d0d7 | feat(tddux-red): change an earlier expected value only against a quoted request sentence |

## Cycle log

`.planning/phases/32-core-green-done-checks/32-02-CYCLE-LOG.md`: 16 cycles, each red with `# fail 1` from a TAP run
narrowed by `--test-name-pattern`, plus one `test-after` line (the handoffs.test.ts fixtures moved to two
hand-backs, which held at floor 1). Task 1: cycles 1-8; Task 2: cycles 9-16.

## Checks run (no heavy-lock slot)

The brief replaced the plan's heavy-lock full-check slot: the full tools/evals `npm run check` is the orchestrator's,
run under the shared-machine lock after the merge. No lock was booked. Run here, each one plain command, exit 0:

| Check | Result |
|-------|--------|
| `npm run check` in .claude/skills/tddux-red-workspace | 1025 tests, 1025 pass, 0 fail; LOOP-TABLE GREEN 55; RGR-ROUTING GREEN; EVASIONS GREEN 56/0/11/0; RED-SAMPLES GREEN |
| `node --test` loop-text, leaf-read-text, shipped-contract, check-skills, identity (tools/evals) | 297 tests, 297 pass, 0 fail |
| `node --test` handoffs.test.ts, context-edits.test.ts (with the evals files above, after Task 1) | 270 tests, 0 fail |
| `node tools/evals/check-skills.ts` | `check-skills: OK - 4 skills, 9 example lines, 6 grader definitions` |
| `node tools/evals/check-names.ts` | `check-names: OK (3753 files)` |
| `node tools/evals/check-provenance.ts`, `check-citations.ts` | 197 files each, OK |
| `npm run check` in .claude/skills/tddux-refactor-workspace | 479 tests, 0 fail; every SUMMARY GREEN; hygiene 201 / 198 |
| `node --test tools/check-hygiene.test.ts` (refactor workspace) | 19 pass, 0 fail |

## Readings taken

As the plan states: the `expectation` once flag belongs to the cycle's test; a change that turns red one
contradicted test and another test takes today's path; tddux-red hands the edited earlier test over with the new
test and green treats both as new tests, naming the cycle's first new test in its GREEN line; while a hard-coded
result stands at the goal, the next test is a further example that drives it out. The context-edits order is
`[tddux-red, tddux-coach]`, confirmed from the passing run (the new phrase sits above step 7).

## Deviations from Plan

1. **Pins in the existing table.** The plan asked for a new exactly-once table for each skill. 32-01's fix round
   (F17) folded the separate done-step table into `loopSentences`, so the 14 new rows join that table. Same
   exactly-once assertion.
2. **Goal sentence wording (current terms).** The plan's "no hard-coded result that a test passes only through its
   literal input (green-done.md's done checks say when one stands)" became "no hard-coded result still standing (the
   No memorizing table check in green-done.md says what one is)". After the fix round, check 3 defines a hard-coded
   result as Fake It, a constant that does not look at the input, and says a branch on the test's literal input is
   never such a result; "passes only through its literal input" reads as that branch. The pin moved with it, from
   `no hard-coded result that a test passes only through its literal input` to `no\s+hard-coded\s+result\s+still\s+standing`.
   The plan's key_link pattern `literal input` from tddux-red to green-done.md no longer matches; the link is the
   "green-done.md" pointer in the goal sentence.
3. **README and CHANGELOG wording.** Same reason: "a hard-coded result (a constant that does not look at the
   input)" in place of "a hard-coded result that passes a test only through its literal input", and the Changed
   bullet is titled "`tddux-red`'s loop ends only without a hard-coded result" instead of "without a memorized
   fake", since a memorizing table is check 3's separate stop.
4. **green-done.md check 3 points to tddux-red (review finding carried from 32-01, assigned in the brief).** Its
   sentence "It is a legitimate green for that one test, but tddux-red's loop does not reach its goal while one
   still stands." became "It is a legitimate green for that one test, and tddux-red's loop says how long one may
   stand." The shipped-contract pin for the old sentence was replaced in the same commit by one that requires the
   pointer and forbids "reach(es) its goal" in the done checks (cycle 16). green-done.md was not in the plan's files.
5. **Reference material bullet unchanged.** The fix round (F16) already rewrote tddux-red's green-done.md bullet to
   "The done checks and the GREEN line tddux-green ends its step with, its move and its count", pinned in loop-text.
6. **Earlier expectations moved with the new test in cycles 1 and 2.** One shipped sentence moves three gate test
   results, and one floor line moves three; the earlier tests' expected values (the plan's behavior rows) were edited
   in the same red step as the new test, each run alone and red, as tddux-red's step 5 does.
7. **No heavy-lock slot, no full tools/evals check** (brief). See Checks run.
8. **Plan ledger file not written.** BASE is recorded above and in the cycle log; `commits: 2` is
   `git rev-list --count eb410ac2..HEAD` at SUMMARY time (the SUMMARY commit comes after).

No gate was loosened: the only gate change is the hand-back floor 1 -> 2; allowed edges, evasion entries, the loop
table, graders and every other floor are unchanged.

## Known Stubs

None.

## Threat Flags

None. The new route by which an earlier expected value changes is the one the plan's threat model covers (T-32-05,
T-32-06), held by the pins on the quoted-sentence rule, "Never edit either test yourself" and the once phrase.

## Orchestrator checkpoint (not done here)

The instruction-file review of the tddux-green and tddux-red SKILL.md diffs (BASE..HEAD), and of green-done.md's
changed sentence, with its record in `32-02-INSTRUCTION-REVIEW.md`, and the full tools/evals `npm run check` under
the shared-machine lock.

## Self-Check: PASSED

- Files: the two SKILL.md files, green-done.md, handoffs.ts and its tests, context-edits.test.ts, loop-text.test.ts,
  shipped-contract.test.ts, README.md, CHANGELOG.md and the cycle log exist at HEAD.
- Commits bb84ad4e and f5e2d0d7 are ancestors of HEAD.

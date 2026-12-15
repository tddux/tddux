---
phase: 34-green-kinds-and-strategy
plan: 03
subsystem: tddux-green
status: complete
tags: [tddux-green, green-kinds, kind-03, pins]
requires: [34-01, 34-02]
provides:
  - the whole-first-green exemption at the end of tddux-green step 7
  - the fix-in-place retry in the undo paragraph of "Doing the step"
  - seven kind leaves (condition edit, fix in place, no green to choose, outside ruling, reuse, two moves, whole first green) and their kinds.md rows, eight kinds in all
  - green-done.md's move-plus-move bullet for the two-moves kind
affects: [34-04, 36]
tech-stack:
  added: []
  patterns:
    - a leaf written over several greens so each new pin fails before the sentence it pins
    - floor equals count in the same commit (scopeFloor 206/203, 208/205, 211/208)
key-files:
  created:
    - plugins/tddux/skills/tddux-green/references/kind-whole-first-green.md
    - plugins/tddux/skills/tddux-green/references/kind-fix-in-place.md
    - plugins/tddux/skills/tddux-green/references/kind-condition-edit.md
    - plugins/tddux/skills/tddux-green/references/kind-reuse.md
    - plugins/tddux/skills/tddux-green/references/kind-two-moves.md
    - plugins/tddux/skills/tddux-green/references/kind-outside-ruling.md
    - plugins/tddux/skills/tddux-green/references/kind-no-green-to-choose.md
    - .planning/phases/34-green-kinds-and-strategy/34-03-CYCLE-LOG.md
  modified:
    - plugins/tddux/skills/tddux-green/SKILL.md
    - plugins/tddux/skills/tddux-green/references/kinds.md
    - plugins/tddux/references/green-done.md
    - tools/evals/loop-text.test.ts
    - tools/evals/shipped-contract.test.ts
    - .claude/skills/tddux-refactor-workspace/tools/check-hygiene.ts
    - .claude/skills/tddux-refactor-workspace/tools/check-hygiene.test.ts
decisions:
  - "The undo sentence ends 'the next candidate is the one step 3 names', not 'is Fake It, as step 3 says': after the 34-01 fix round step 3 takes Fake It's constant only when a constant passes the tests."
  - "The two-moves GREEN example must join one kind move and one listed transformation; a row whose move cell starts with 'none' shows no GREEN example."
metrics:
  completed: 2026-12-15
  duration: about 13 minutes (03:10Z to 03:23Z)
estimate:
  tokens: 110000
  tasks: 3
actuals:
  tokens: 7100
  tasks: 3
  commits: 3
plan_head_before: d9d194e30439e2543e0fbcb4f005a0d85164ebaf
plan_head_after: 020f500c
---

# Phase 34 Plan 03: Whole first green, fix in place and five more kinds Summary

tddux-green now exempts a whole first green from step 7's impasse check with no hand-back and no deviation clause,
fixes one plain wrong detail under Obvious Implementation in place once as the retry of that change, and its kinds
index lists eight kinds, each with an own-words leaf; green-done.md names a two-moves green as `<move> + <move>`.

`commits: 3` counts the task commits when this file was written (`git rev-list --count d9d194e3..HEAD`); the docs
commit that carries this file and the cycle log follows them. `actuals.tokens` is chars/4 over the BASE..HEAD diff
(28302 characters).

## Commits

| Task | Commit | Subject |
| --- | --- | --- |
| 1 | dad801a1 | feat(tddux-green): exempt a whole first green from the impasse hand-back and fix one wrong detail in place |
| 2 | 8a8f3c5b | feat(tddux-green): add the condition-edit and reuse kinds |
| 3 | 020f500c | feat(tddux-green): add the two-moves, outside-ruling and no-green-to-choose kinds |
| - | (this commit) | docs(34-03): cycle log and summary |

## Baselines at BASE and after

BASE: d9d194e30439e2543e0fbcb4f005a0d85164ebaf. Verbatim lines are in `34-03-CYCLE-LOG.md`.

| Check | BASE | After Task 1 | After Task 2 | After Task 3 |
| --- | --- | --- | --- | --- |
| check-rgr-routing.ts | GREEN, 229 rows, `hands back to [tddux-red]` | same | same | same |
| check-loop-table.ts | GREEN, 149 states | same | not in Task 2 verify | same |
| check-skills.ts | OK - 4 skills, 9 example lines, 6 grader definitions | same | same | same |
| check-provenance.ts | 200 files | 202 | 204 | 207 (BASE+7) |
| check-citations.ts | 200 files | 202 | 204 | 207 (BASE+7) |
| check-red-references.ts | GREEN, roster 120 | same | same | same |
| check-hygiene.ts | 204 / 201, floor 204/201 | 206 / 203, floor 206/203 | 208 / 205, floor 208/205 | 211 / 208, floor 211/208 |
| tddux-green SKILL.md lines | 317 | 324 | 324 | 324 |
| hand-back phrase lines (tddux-green) | SKILL.md 3 | 3, none in references | 3 | 3 |
| kinds.md table lines | 3 | 5 | 7 | 10 |
| tsc tools/evals and refactor workspace | -- | exit 0 | exit 0 | exit 0 |

After Task 3, `node --test tools/evals/loop-text.test.ts tools/evals/shipped-contract.test.ts
tools/evals/leaf-read-text.test.ts` exits 0 over 273 tests; `check-hygiene.test.ts` 19 of 19.

## What changed

- tddux-green SKILL.md: step 7 ends with "A whole first green, the kind references/kinds.md lists for the first test
  of a new unit, is exempt from this check: take it as its leaf says, with no hand-back and no deviation clause." The
  undo paragraph, right before "When the change broke a test", fixes one plain, small wrong detail in place once as
  the retry of that change, leaves the next-candidate try unused, names the move that change makes, and undoes on a
  second unexpected red or a cause that is not plain.
- kinds.md: seven rows added in alphabetical order (Condition edit, Fix in place, No green to choose, Outside ruling,
  Reuse, Two moves, Whole first green); named moves `condition edit`, `reuse`, `whole first green`; word cells "the
  move it completes", "the move taken", "none: no GREEN line" and `<move> + <move>`.
- Seven leaves in the fixed shape (title, Recognize by line equal to the cue, When it applies, The move, The GREEN
  line, Nearest neighbor), own words, no sources, no hand-off phrase, no seam-order pointer.
- green-done.md: the two-moves bullet after the combined-change bullet, which stays as it was.
- Pins: six KIND-03 count-once rows and the order test in loop-text.test.ts; the two-moves bullet test; the kinds
  list; the reuse precedence, condition-edit open check, outside-ruling and no-green-to-choose move tests; the
  GREEN-example test widened for the two-moves pair and the no-GREEN-line row; the hygiene floor pin.

## Readings taken

All the plan's readings held: the KIND-03 sentences live in SKILL.md and the detail in the leaves; outside the loop
the developer's first test counts like tddux-red's (the whole-first-green leaf); two moves outside the loop or under
step 7(b)'s conditions make the edits one at a time and name the smaller test, with no deviation clause; the
two-moves route reuses step 7(a)'s hand-back with no new SKILL.md sentence and no hand-back phrase; the
outside-ruling kind covers only a ruling against tests that pass now; no green to choose keeps today's stop; D-08's
narrowing (UNRESOLVED-2's default) is the whole-first-green leaf's rule.

## Deviations from Plan

1. **Undo sentence fitted to the current step 3 (brief: keep the current sentence, fit the addition).** The plan's
   "and the next candidate is Fake It, as step 3 says" became "and the next candidate is the one step 3 names",
   because the 34-01 fix round made step 3 take Fake It's constant only when a constant passes the tests, otherwise
   the next candidate in rank. The fix-in-place leaf says the same: "take the next candidate step 3 names, which is
   Fake It's constant when a constant passes the tests". The pinned part of the sentence is unchanged.
2. **Seeded reds for three tests the written text already passed.** The order test (Task 1) and the two widenings of
   the GREEN-example test (Task 3) were shown red on a seeded wrong version, then the seed was removed with the Edit
   tool; each is logged with its seed.
3. **Leaves written over several greens.** The reuse precedence, the condition-edit open check, the outside-ruling
   rules and the no-green-to-choose stop and PIN sentences were each added in their own cycle so their test failed
   first. The end text carries every point the plan lists.
4. **Outside-ruling wording.** "Before the GREEN line, write one sentence ..." failed the planned case-sensitive check
   for `before the GREEN line`; the sentence was reworded to "Write one sentence before the GREEN line that names ...".
5. **green-done.md bullet rewrapped** so the fixed string `names both, in the order made, as` sits on one line for the
   acceptance grep; no word changed.
6. **Staged-diff scan route.** The worktree isolation guard refused `git diff --cached --output=<scratchpad path>`, so
   each staged diff was scanned by `git diff --cached | rg` for email tokens (none) and non-ASCII bytes (none).
7. **Test runs.** Test files ran with `--test-reporter=dot` (plain, exit 0 read as pass, failures print in full); one
   Task 1 run was piped through `rg` to read the summary and then rerun plain. Routing-gate and red-refs output went
   to a scratch file and was read with `rg`, as in 34-01.

No gate, floor (other than the planned scopeFloor raises), evasion entry, grader or loop-table edge changed.

## Known Stubs

None.

## Threat Flags

None beyond the plan's register. T-34-09: the exemption sentence names the first test of a new unit only and is
pinned; the leaf tries Fake It first. T-34-10: "fix that detail in place once" and the second-red undo are pinned.
T-34-11: the outside-ruling leaf's "never edit, skip or loosen a test" is pinned. T-34-12: hand-back lines stay at 3
in SKILL.md and 0 in references; LOOP-TABLE GREEN at 149 states. T-34-13: nothing under `.oracle/` was read;
provenance, citations and hygiene reach all seven files. T-34-14: each staged diff held no email token and no
non-ASCII byte.

## Left for the orchestrator

- Merge and push, then the `Evals check` and `Names check` runs on the pushed commit (whole suites, Stryker and
  `check-rgr-routing.evasions.test.ts` are CI's).
- Oracle reviews (D-10, ten runs): kind-condition-edit.md and kind-reuse.md on `99-bottles-2e-js`;
  kind-whole-first-green.md, kind-two-moves.md and kind-fix-in-place.md on `tdd-by-example` and on `beck-blog`;
  kind-outside-ruling.md and kind-no-green-to-choose.md on `tdd-by-example`. A directive asking the whole first green
  for a condition D-08 does not carry goes to the `oracle` agent and Lars's gate (UNRESOLVED-2).
- The instruction-file review (D-13) of the d9d194e3..HEAD diffs of SKILL.md, green-done.md, kinds.md and the seven
  leaves, with the three walks the plan names and the Fibonacci step 2 check (N7), recorded in
  34-03-INSTRUCTION-REVIEW.md, and its fix round.
- STATE.md, ROADMAP.md and REQUIREMENTS.md (KIND-02, KIND-03).

## Self-Check: PASSED

All seven leaves and the cycle log exist; commits dad801a1, 8a8f3c5b and 020f500c are ancestors of HEAD.

---
phase: 33-preparatory-route
reviewed: 2026-12-14T23:54:31Z
depth: standard
files_reviewed: 23
files_reviewed_list:
  - .claude/skills/tddux-red-workspace/tools/loop-table/loop-table.ts
  - .claude/skills/tddux-red-workspace/tools/loop-table/loop-table.test.ts
  - .claude/skills/tddux-red-workspace/tools/loop-table/check-loop-table.ts
  - .claude/skills/tddux-red-workspace/tools/loop-table/check-loop-table.test.ts
  - .claude/skills/tddux-red-workspace/tools/routing-gate/handoffs.ts
  - .claude/skills/tddux-red-workspace/tools/routing-gate/handoffs.test.ts
  - .claude/skills/tddux-red-workspace/tools/evasions/handoff-entries.ts
  - .claude/skills/tddux-red-workspace/tools/evasions/handoff-entries.test.ts
  - .claude/skills/tddux-red-workspace/tools/check-rgr-routing.evasions.test.ts
  - .claude/skills/tddux-refactor-workspace/tools/check-hygiene.ts
  - .claude/skills/tddux-refactor-workspace/tools/check-hygiene.test.ts
  - tools/evals/loop-text.test.ts
  - tools/evals/shipped-contract.test.ts
  - tools/evals/green-asks.ts
  - tools/evals/green-asks.test.ts
  - tools/evals/parity-0-1-1.test.ts
  - plugins/tddux/skills/tddux-red/SKILL.md
  - plugins/tddux/skills/tddux-green/SKILL.md
  - plugins/tddux/skills/tddux-refactor/SKILL.md
  - plugins/tddux/references/green-done.md
  - plugins/tddux/references/seam-order.md
  - README.md
  - CHANGELOG.md
findings:
  critical: 0
  warning: 2
  info: 4
  total: 6
  necessity: 0
status: issues_found
---

# Phase 33: Code Review Report

**Reviewed:** 2026-12-14T23:54:31Z
**Depth:** standard
**Files Reviewed:** 23
**Status:** issues_found

## Summary

Scope: `3705a926..HEAD` (HEAD `5f504c24`; the only commit after `7d60b830` touches `.planning/` alone), `.planning/**`
excluded. The code and test files were read in full. The shipped Markdown was checked only for factual agreement with
the loop table and the gates, as the brief asks; its wording already had two instruction reviews.

Targeted runs, all on this checkout:

- `node check-loop-table.ts`: LOOP-TABLE GREEN, 81 states.
- `node check-rgr-routing.ts`: hand-back row PASS, RGR-ROUTING GREEN.
- `node --test` on loop-table, check-loop-table, handoffs, handoff-entries, loop-text and shipped-contract: 265 pass.
- `node --test` on green-asks, parity-0-1-1 and check-hygiene: 83 pass. The 1 skip is the existing Windows
  execute-bit test.
- The full evasion suite (`check-rgr-routing.evasions.test.ts`) was not run, because it mutates the working tree. It
  is left to CI.

A scratch probe changed the committed loop table to test how strong the checker is. Removing the `spent` guard from
`green -> unwritten-preparation` gives no checker finding, but the budget pin at `loop-table.test.ts:72` and the state
count catch it. Making expectation a take, or adding a `green -> red` spent edge, gives findings. The two restore
defects in WR-02 get no finding at all.

The phase works as built. The two warnings are cases where the loop table, which is supposed to prove the loop ends,
no longer covers everything the text and the model say.

## Warnings

### WR-01: The spent-budget impasse round trip that tddux-red now ships is not in the loop table, and adding it makes a cycle

**File:** `plugins/tddux/skills/tddux-red/SKILL.md:206-207`, `.claude/skills/tddux-red-workspace/tools/loop-table/loop-table.ts:49-51`, pinned by `tools/evals/loop-text.test.ts:213`
**Issue:** The instruction review fix G12 (commit 0bfab308) added this sentence: "An impasse hand-back for a test with
its skip budget spent sets nothing aside: hand the test to tddux-green again, saying that the skip budget is spent."
That is a green -> red -> green round trip. CONTEXT D-08 rejected exactly this route ("Rejected: tddux-green hands back
and tddux-red refuses it, which adds a round trip and an edge for the same result"). The loop table has no edge for
it: `loop-table.ts:49-50` says "With the budget spent there is no hand-back". The phase goal says the table "still
proves every path ends", and its header (`loop-table.ts:5-6`) says the routes the skills take are the contract. When
the probe adds the edge as written (`{ from: 'green', to: 'red', budget: 'spent' }`), the checker reports 10 cycles,
starting with `red -> green -> red`. Today the loop ends only because tddux-green's 7(b) reads the phrase. The table
does not prove it, and `loop-text.test.ts:213` now pins text for a route the model leaves out.
**Fix:** Pick one. (a) Model the route with a once flag so the table proves that one refusal ends it: add `'refused-impasse'` to
`routes`, add `{ from: 'green', to: 'impasse-refused', once: 'refused-impasse', budget: 'spent' }` and
`{ from: 'impasse-refused', to: 'green' }` (and `-> stopped`), add the step, and update the state count pin.
(b) Drop the sentence and rely on D-08 as decided. Either way, record in 33-CONTEXT.md that G12 overrode D-08.

### WR-02: The checker cannot see a missing restore or a restore with nothing to restore, so a second set-aside can pass GREEN

**File:** `.claude/skills/tddux-red-workspace/tools/loop-table/check-loop-table.ts:15-21,51-63`, enshrined by `check-loop-table.test.ts:201-211`
**Issue:** `State` counts the set-asides in place (`aside`) and how often this test was set aside (`skip`). It does
not record whether this test's own set-aside is in place now. So a `restore` edge works from any state.
`down(aside)` takes away the other test's set-aside in `childStart`, and the budget becomes `free`. The probe shows
the result. Add `setAside: 'restore'` to `red -> green` and from `childStart` the restore frees the budget,
`green -> preparation` takes a set-aside while the other test is still skipped, and `findings()` returns `[]` (59
states, GREEN). The opposite defect is also silent. Removing the `restore` from `preparation -> prepared-red`, from
`impasse-set-aside -> red`, or from both gives `[]`. Only the pinned count of 81 at `check-loop-table.test.ts:185`
changes. In the committed table, `skip` alone already spends the budget after any take, so no outcome depends on
the restore effects. The restore points the text sets ("right after the REFACTOR line", "right after that simpler
test's cycle") are therefore not checked by any property. The test at `check-loop-table.test.ts:201` asserts the
unsafe behaviour (one restore frees the other test's budget) as intended.
**Fix:** Track this test's own set-aside, for example `readonly mine: 0 | 1` in `State`: `take` sets it to 1, and
`restore` needs it to be 1 and sets it to 0. Report `restore with nothing of this test set aside: <key>` when a
restore fires with `mine === 0`, and `<step> left with this test still set aside` when the test reaches `done` with
`mine === 1`. Replace the test at line 201 with a seeded table that shows the new finding.

## Info

### IN-01: Redundant pins in loop-text.test.ts

**File:** `tools/evals/loop-text.test.ts:94-95`, `tools/evals/loop-text.test.ts:225,230`
**Issue:** The pattern at line 95 (`dropped by done check 5 alone`) is a suffix of the one at line 94, and the
pattern at line 230 is a prefix of the one at line 225. Each pair checks the same text twice. If the text changes, a
reader sees two failures and cannot tell which one is meant to hold.
**Fix:** Drop lines 95 and 230.

### IN-02: The handoffs floor test no longer tests merging two hand-backs into one sentence

**File:** `.claude/skills/tddux-red-workspace/tools/routing-gate/handoffs.test.ts:249-250`
**Issue:** The `merged` fixture used to be one sentence that covered two cases with one phrase ("At an impasse or on a
contradicted expectation, hand back to tddux-red."). That is the merge the floor comment at `handoffs.ts:37-38`
describes. It is now just `greenFloor - 1` separate sentences, the same as losing one hand-back, so nothing tests the
merge case.
**Fix:** Build `merged` as `handBackSentences(greenFloor - 2)` plus one sentence that names two cases and has a single
`hand back to tddux-red`.

### IN-03: The stop edges' comments in loop-table.ts leave out the declined-preparation stop

**File:** `.claude/skills/tddux-red-workspace/tools/loop-table/loop-table.ts:61,67`; `check-loop-table.ts:1`
**Issue:** tddux-red stops at once on a `REFACTOR: none` line for a preparation (`SKILL.md:183-184`). The edges that
carry that stop are `preparation -> stopped` and `unwritten-preparation -> stopped`. Their comments name only "turned
a test red" and "edits no longer in the conversation". The checker's header still says it checks "every state
reachable from the start". There are two starts now.
**Fix:** Add "or the preparation was declined (`REFACTOR: none`)" to both comments, and say "from each start" in the
checker header.

### IN-04: The one-copy seam-order pin catches only a complete copy that keeps the reference's wording and order

**File:** `tools/evals/shipped-contract.test.ts:215-221`
**Issue:** The regex matches only when all seven level phrases appear in order in the reference's own wording. A
partial or reworded restatement in another shipped file (for example "real dependency, then DI, then a default
parameter...") passes. The spec's held-out edge ("no restated copy") is therefore only partly enforced.
**Fix:** Also flag any shipped file other than seam-order.md that holds three or more of the seven level phrases, in
any order.

---

_Reviewed: 2026-12-14T23:54:31Z_
_Reviewer: Claude (gsd-code-reviewer)_
_Depth: standard_

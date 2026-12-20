---
phase: 33-preparatory-route
fixed_at: 2026-12-15T00:07:56Z
review_path: .planning/phases/33-preparatory-route/33-REVIEW.md
iteration: 1
findings_in_scope: 6
fixed: 6
skipped: 0
status: all_fixed
---

# Phase 33: Code Review Fix Report

**Fixed at:** 2026-12-15T00:07:56Z
**Source review:** .planning/phases/33-preparatory-route/33-REVIEW.md
**Iteration:** 1

**Summary:**
- Findings in scope: 6 (fix scope `all`: WR-01, WR-02, IN-01 to IN-04)
- Fixed: 6
- Skipped: 0

No shipped Markdown under `plugins/tddux` changed. Loop-table state count: 81 before, 149 after (all of the rise
comes from WR-01; WR-02 adds a state field that the committed table's other fields already determine, so the count
stays at 149).

## Fixed Issues

### WR-01: The spent-budget impasse round trip that tddux-red now ships is not in the loop table, and adding it makes a cycle

**Files modified:** `.claude/skills/tddux-red-workspace/tools/loop-table/loop-table.ts`,
`.claude/skills/tddux-red-workspace/tools/loop-table/check-loop-table.ts`,
`.claude/skills/tddux-red-workspace/tools/loop-table/loop-table.test.ts`,
`.claude/skills/tddux-red-workspace/tools/loop-table/check-loop-table.test.ts`,
`.planning/phases/33-preparatory-route/33-CONTEXT.md`
**Commit:** 02271fe7
**Status:** fixed: requires human verification (a model change)
**Applied fix:** Option (a), per the orchestrator's ruling (Claude's, not Lars's): tddux-red's sentence stays. New route
`refused-impasse` and step `impasse-refused`; edges `green -> impasse-refused` (once `refused-impasse`, budget
`spent`), `impasse-refused -> green` and `impasse-refused -> stopped`. The table stays GREEN with no cycle. New tests:
from the start with another test set aside the round trip happens once and the second impasse has no hand-back (green
then goes on to refactor and done); a seeded table whose edge keeps its budget guard but loses its once flag reports
`cycle: red -> green -> impasse-refused -> green`. The per-route seed test now also covers `refused-impasse`. The
budget pin at `loop-table.test.ts:72` lists the new route. 33-CONTEXT.md D-08 records that instruction review fix G12
overrode it.

### WR-02: The checker cannot see a missing restore or a restore with nothing to restore, so a second set-aside can pass GREEN

**Files modified:** `.claude/skills/tddux-red-workspace/tools/loop-table/check-loop-table.ts`,
`.claude/skills/tddux-red-workspace/tools/loop-table/check-loop-table.test.ts`,
`.claude/skills/tddux-red-workspace/tools/loop-table/loop-table.test.ts`
**Commit:** 8466cd6f
**Status:** fixed: requires human verification (a checker logic change)
**Applied fix:** `State` gains `own: 0 | 1` (this test's own set-aside in place now): a take sets it, a restore clears
it, and the state key shows it (`{skip 1, aside 2, own 1}`). Two new finding kinds: `restore with nothing of this test
set aside: <key>` and `done with this test still set aside: <key>`. The test that asserted one restore frees the other
test's budget now expects the first finding. Seeded-table tests: a restore added to the committed `red -> green` edge,
and the restore removed from each committed restore edge in turn (two tests), plus a small table for the done
finding. The GREEN summary line is unchanged.

### IN-01: Redundant pins in loop-text.test.ts

**Files modified:** `tools/evals/loop-text.test.ts`
**Commit:** 7331b771
**Applied fix:** Dropped the two shorter pins. The longer pin of each pair still holds its sentence exactly once; a
second copy of only the shorter fragment elsewhere in the same skill is no longer pinned on its own.

### IN-02: The handoffs floor test no longer tests merging two hand-backs into one sentence

**Files modified:** `.claude/skills/tddux-red-workspace/tools/routing-gate/handoffs.test.ts`
**Commit:** 59175dab
**Applied fix:** `merged` is now `handBackSentences(greenFloor - 2)` plus "At an impasse or on a contradicted
expectation, hand back to tddux-red."; the expected FAIL row is unchanged.

### IN-03: The stop edges' comments in loop-table.ts leave out the declined-preparation stop

**Files modified:** `.claude/skills/tddux-red-workspace/tools/loop-table/loop-table.ts`,
`.claude/skills/tddux-red-workspace/tools/loop-table/check-loop-table.ts`
**Commit:** 9cfe34e3
**Applied fix:** Both stop-edge comments name the `REFACTOR: none` decline; the checker header says "from each start".

### IN-04: The one-copy seam-order pin catches only a complete copy that keeps the reference's wording and order

**Files modified:** `tools/evals/shipped-contract.test.ts`
**Commit:** fa9df522
**Applied fix:** The seven level phrases are one list; the existing in-order pin is built from it, and a new test
fails when any shipped Markdown file but seam-order.md names three or more of them in any order (seam-order.md itself
is the positive control).

## Verification

Edits and commits ran in an isolated worktree on a temporary branch. A commit landed on `gsd/v0.1.2` meanwhile
(19e1539a, `.planning/AFK-LOG-v0.2.0.md` only), so the fast-forward failed; the temporary branch was rebased onto it
(no overlapping files) and then fast-forwarded. The hashes above are the rebased ones.

The final checks ran in the main checkout after the fast-forward:

- `node --test` on loop-table, check-loop-table, handoffs, loop-text and shipped-contract: 269 tests, 269 pass.
- `node .claude/skills/tddux-red-workspace/tools/loop-table/check-loop-table.ts`: LOOP-TABLE GREEN, 149 states.
- `node .claude/skills/tddux-red-workspace/tools/check-rgr-routing.ts`: RGR-ROUTING GREEN.
- `tsc -p .claude/skills/tddux-red-workspace/tsconfig.tools.json`: exit 0.
- `tsc -p tools/evals/tsconfig.json`: exit 0.

Not run: the evasion suite (`check-rgr-routing.evasions.test.ts`, mutates the tree), Stryker, evals and whole suites;
those are left to CI.

---

_Fixed: 2026-12-15T00:07:56Z_
_Fixer: Claude (gsd-code-fixer)_
_Iteration: 1_

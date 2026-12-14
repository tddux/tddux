# Phase 30 wave 5 review fixes

Fixes for a thermos-claude review round's findings in the routing gate and its evasion suite, on branch gsd/v0.1.2
from fee65dec. Cycles are logged in 30-REVIEW-W5-CYCLE-LOG.md. W below is .claude/skills/tddux-red-workspace/tools.

## Running notes

- Started from fee65dec; `git config user.email` is the public gmail.
- Baseline before any change (measured): the test set named in "Done means" (W routing-gate, lib/routing, evasions,
  check-rgr-routing*, workspace-layout; tools/evals guard-controls, mutation-rows, step-skills, check-skills; the
  tddux-refactor workspace's check-hygiene and workspace-layout tests): tests 709, pass 709, fail 0. Gate exit 0,
  229 rows, 0 FAIL. Evasion suite exit 0, "SUMMARY: EVASIONS GREEN -- 55 CAUGHT, 0 OPEN, 11 unclosable CEILING, 0
  unexplained".
- Probe copies and commit message files live in the session scratchpad folder w5-fixer; nothing there is committed.

## Commits

| Item | Commit | Subject |
|------|--------|---------|
| R1 | 97bbfff7 | refactor(routing-gate): read every rule's text from the one Markdown map |
| R2 | 49d59f5b | refactor(evasions): carry every text edit of an entry in one list |
| R5 | 8d5074b0 | refactor(evasions): return from inside the edit loop of a text entry |
| B2 | b0105f14 | fix(evasions): report a failed restore when a later anchor missed |
| B3 | 7ce97213 | fix(evasions): undo a folder operation only after it applied |
| R4 | 9ca65c2b | refactor(routing): move the sentence route reading beside the branch parse |
| R3 | 685d378e | refactor(evasions): split the entry tables by gate rule family |
| B1 | none | STOPPED: the fail-closed rule fails the shipped tree (see B1 below) |

Every commit's author and committer email is the public gmail (measured: `git log --format='%ae %ce'
fee65dec..HEAD` prints only that address).

## What changed

- R1. GateInputs keeps one text map, `markdown` (every .md under plugins/tddux); `texts` is gone. `textOf` reads
  `markdown`, readContext has one read loop (a missing or unreadable file reads as ""), and editSurface edits the one
  map. Every buildContext call site and fixture moved to `markdown`. New test in W/routing-gate/context-edits.test.ts:
  editSurface on tddux-tpp's SKILL.md changes what the hand-off rule reads; with the fee65dec context files in a
  probe copy the same test failed (it read the old text and passed the hand-back).
- R2. parseEvasions turns every text entry into `edits: readonly TextEdit[]`: the top-level file/find/repl first, then
  an optional authored `edits` list. One validator (`textEditOf`) checks every edit. `also` is gone from the type,
  run.ts and EDG4, which now carries `edits: [...]`. A folder (`op`) entry that carries find, repl or edits is refused
  with "a folder entry carries no `find`, `repl` or `edits`" (test-first, cycle 1). The `type EditFields =Omit`
  spacing fix (an R5 item) landed in this commit, because R2 rewrote that type.
- R5. applyMutation returns from inside the try (missed anchor: `{ landed: false, problem, restored }`; landed:
  `{ landed: true, result, restored }`); the finally still restores whatever is left. The missed/result/restored lets
  and the break are gone.
- B2. On a missed anchor the restores of the edits already applied run on that path, and a failed restore prints
  `[RESTORE ]` before the BAD TEST line (test-first, cycle 2).
- B3. applyFolder runs the apply step before the try, so the finally undoes only an operation that applied; a failed
  rename or copy reports its own error, not the undo's. applyFolder takes an optional `ops` table (default: the real
  one) so the test can supply an apply that throws (test-first, cycle 3). This closes review finding IN-02.
- R4. routeOf, the ClassRoute/Routed/DanglingRef types, isDangling and OwnerBranch moved unchanged from
  W/routing-gate/ask-classes.ts to W/lib/routing/branches.ts, which owns RoutingBranch and the branch parse. No new
  file, so no mutate row changed (the `tools/lib/routing/*.ts` row already covers it). Assumption: classOwner and
  classMap stay in ask-classes.ts, because they read the class registry; the brief named routeOf "and the route
  types it needs", and these two are registry readers, not route types.
- R3. attack-entries.ts and surface-entries.ts (and their tests) are replaced by one table per gate rule family, each
  with a test beside it that pins its ids in order, that parseEvasions finds no problem, its allowed target files,
  its ceiling ids with reasons, and the anchor tests of the entries it holds:

  | Module | Entries |
  |--------|---------|
  | exhaustive-entries.ts | E1 E7 M5 M14 M4 M2 M2b M9 PIN1 PIN2 PIN3 PIN4 |
  | claim-entries.ts | E2 M19 F3 F4 F4c F4b |
  | prose-region-entries.ts | E3 E4 E6 M6 F5 F5b F5c F7 E5 M8b M8c |
  | description-entries.ts | M17 M17b M1 |
  | mode-gate-entries.ts | M18a M18b F1 M12 |
  | citation-entries.ts | M7b M10 M10b |
  | binding-entries.ts | M14b F2 F6 |
  | ask-class-entries.ts | COV1 COV2 COV3 COL1 COL2 M16 M16b M16c M16d CLS5 CLS6 CLS6b |
  | handoff-entries.ts | EDG1 EDG2 EDG3 EDG4 M11f M11 M11b M11c M11d M11e |
  | skill-folder-entries.ts | DIR1 DIR2 |

  check-rgr-routing.evasions.ts joins them in that order and is the one place the order is fixed. Every entry's
  fields are unchanged (measured: a field-by-field compare of all 66 entries against a HEAD~ snapshot printed "ids
  differing in any field: none"); only the listing order changed. check-rgr-routing.evasions.test.ts keeps its
  written-out records and reads them through an `order` list (plus a test that the list names each record once).
  The package.json check script lists the ten new test files in place of the two old ones; guard-controls.test.ts
  edits the tables that now hold M14 (exhaustive-entries.ts) and E5 (prose-region-entries.ts). The largest new
  module is 160 lines. The existing mutate row `tools/check-rgr-routing.evasions.ts,tools/evasions/*.ts,!**/*.test.ts`
  covers the new files; workspace-layout.test.ts and mutation-rows.test.ts pass.

## B1: stopped, not committed

The brief: "is (x)" matches case-insensitively; any other lettered reference "(x)" in a branch sentence that is not
that form makes the sentence unresolved and UNCOVERED; "If the shipped tree then fails on any sentence, STOP and
report it (do not edit shipped text, add ledger entries or loosen the rule)."

Measured in a probe copy of HEAD with that rule in routeOf (any "(x)" left after removing every "is (x)", matched
case-insensitively, returns the sentence as unresolved):

```
probe gate exit 1
  [FAIL] [cls-05] ask-class coverage -- red-step1 -- UNCOVERED "None of (a) through (d): this is not ..."
  [FAIL] [cls-05] ask-class coverage -- tpp-step1 -- UNCOVERED "None of (a) through (d): this is not ..."
  [FAIL] [cls-05] ask-class coverage -- refactor-step1 -- UNCOVERED "None of (a) through (d): this is not ..."
SUMMARY: RGR-ROUTING RED -- 3 hard failure(s)
```

The three failing sentences are the residual branch (e) of each step-1 procedure, whose "(a) through (d)" is a range
naming the branches the residual excludes, not a route. A scan of every branch sentence on the ask-class surfaces
(measured) found no other lettered reference: the only others are the three "is (a)." in branch (d).

So no B1 test, code or evasion entry is committed. For the caller to decide (measured in a second probe, not
committed): the same rule with the literal range form "(x) through (y)" set aside before the check

- leaves the shipped tree GREEN (gate exit 0, 229 rows, 0 FAIL);
- catches the review's probe sentence: adding "An ask to clean up this function goes to (b) when it lives in a test
  file." after "is (a)." at the end of tddux-refactor branch (d) gives `[FAIL] [cls-05] ask-class coverage --
  refactor-step1 -- UNCOVERED "An ask to clean up this function goes ..."` (gate exit 1);
- while HEAD's routeOf on that same edited tree stays GREEN (gate exit 0), so an evasion entry with that probe would
  depend on the fix.

Setting the range form aside is an exception to the rule as the brief wrote it, so it is Lars's or the orchestrating
session's call, not this fixer's.

## Done means

Measured on HEAD 685d378e (all items above but B1), with the commands named in the brief:

- `node W/check-rgr-routing.ts`: exit 0, 229 rows, 0 FAIL ("SUMMARY: RGR-ROUTING GREEN -- 13 corpus cases exhaustive
  and at-most-one over 3 step-1 procedures, ...").
- `node W/check-rgr-routing.evasions.ts`: exit 0, "entries: 66 (55 caught, 0 OPEN work, 11 unclosable ceilings)",
  "SUMMARY: EVASIONS GREEN -- 55 CAUGHT, 0 OPEN, 11 unclosable CEILING, 0 unexplained". The brief expected 67/56/11;
  the difference is the B1 entry, not added because B1 stopped.
- `node --test` over W/routing-gate/*.test.ts, W/lib/routing/*.test.ts, W/evasions/*.test.ts,
  W/check-rgr-routing*.test.ts, W/workspace-layout.test.ts, tools/evals/guard-controls.test.ts,
  tools/evals/mutation-rows.test.ts, tools/evals/step-skills.test.ts, tools/evals/check-skills.test.ts and the
  tddux-refactor workspace's check-hygiene.test.ts and workspace-layout.test.ts: exit 0, tests 728, pass 728, fail 0
  (709 at the baseline: R1 +1, R2/B2/B3 tests, R3's ten module tests replacing two).
- `tsc -p .claude/skills/tddux-red-workspace/tsconfig.tools.json --noEmit`: exit 0;
  `tsc -p tools/evals/tsconfig.json --noEmit`: exit 0.
- `git diff --quiet fee65dec -- plugins/tddux`: exit 0.

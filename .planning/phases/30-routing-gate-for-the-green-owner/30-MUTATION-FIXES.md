# Phase 30 mutation round fixes

Source: the forced Workspace mutation CI run 49230705884 on f67de911 left three Phase 30 rows open. All three are
fixed in local commits on gsd/v0.1.2 (not pushed). Cycle log: `30-MUTATION-FIX-CYCLE-LOG.md`.

## M1: StringLiteral survivor at tools/lib/routing/branches.ts:130

Commit 351e90a3, `fix(routing): replace an "is (x)" reference with a space before the unread scan`.

The orchestrator's reading held (measured): with `sentence.replace(isRef, "")`, the sentence "How it reads as a
test (is (a)b)." became "... (b).", a lettered reference the sentence never held, so routeOf returned
`{ unread: 'b' }` instead of branch 1a's owner. The "Stryker was here!" mutant survived because a non-empty
replacement also keeps the two sides apart, which is the correct behaviour; the original "" was the bug.

- Test (drift.test.ts): `removing an "is (x)" reference never joins the text around it into a lettered reference`,
  red with `# fail 1` on the old code.
- Change: the replacement is `" "`. Stryker's only StringLiteral mutant of `" "` is `""`, which the new test kills
  (inferred from Stryker's StringLiteral rule; not run, CI runs mutation).

## M2: numeric-literal survivor at tools/evasions/run.ts:75

Commit 8e85dcb5, `test(evasions): pin that two edits to one file restore byte for byte`.

- Test (run.test.ts, through `runEvasions` via the existing `drive` utility; nothing new exported): an entry whose
  `edits` touch x1.md twice (`old` -> `new`, then `text` -> `words`) leaves x1.md byte-identical and prints no
  RESTORE line.
- Measured: passes on `splice(0)`; with `splice(-1)` applied by hand it fails with the file left at
  `x1.md new text\n` (the first edit). Reverted; `git diff` on run.ts was empty before the commit.

## M3: the `gate` shard hit the 90-minute timeout

Commit 17894ffb, `ci(mutation): split the routing gate shard in two`.

Split by line count of the non-test sources in tools/routing-gate (1742 lines):

| Row | Files | Lines |
|-----|-------|-------|
| `gate` | ask-classes, bindings, citations, claims, collisions, context-edits, context, contradictions, coverage | 911 |
| `gate-rules` | descriptions, drift, exhaustive, floors, handoffs, intro, mode-gates, single-axis, skill-list, tie-break | 831 |

`descriptions` moved to `gate-rules` from the brief's suggested split (982/760) to even the line counts. `gate`
keeps the folder glob with `!` exclusions of the ten `gate-rules` files, so a new file in the folder lands in
`gate`; `gate-rules` lists its files. The timeout stays 90 minutes. The red workspace's workspace-layout.test.ts
expects the new row name and still finds every source in exactly one row. No other file names the red shards
(searched with hidden files included; the refactor workspace's layout test only holds fixture rows). Mutant counts
per row are not known until CI runs; the split is by lines, not by mutants.

## Checks (measured, after the three commits)

- `npm.cmd run check` in .claude/skills/tddux-red-workspace: exit 0, 1003 tests, 1003 pass, 0 fail, every
  summary GREEN.
- `node .claude/skills/tddux-red-workspace/tools/check-rgr-routing.ts`: exit 0, 229 PASS rows, 0 FAIL.
- `node .claude/skills/tddux-red-workspace/tools/check-rgr-routing.evasions.ts`: exit 0, 67 entries, 56 caught,
  0 open, 11 ceiling, EVASIONS GREEN.
- `node .claude/skills/tddux-refactor-workspace/tools/check-hygiene.ts`: exit 0, hygiene GREEN (rerun after these
  records were written).
- `git diff --quiet 06a5f9b6 -- plugins/tddux`: exit 0.
- The workflow parses as YAML with 16 matrix rows and `timeout-minutes: 90`.

## Left open

- Stryker was not run locally (per the brief); the kill of both survivors and the new row times wait for the next
  Workspace mutation CI run. The 3 unnamed survivors of the timed-out `gate` run are also still to be named by it.
- Nothing pushed.

## Round 2

Source: Workspace mutation run 49246070501 on e09bbf31. The round 1 fixes held (routing and evasions rows pass) and
both split gate rows finished in time, leaving five survivors in tools/routing-gate. All committed locally, not pushed.

| Survivor | Verdict | Commit |
|----------|---------|--------|
| handoffs.ts:71 skillText `.join("\n\n")` -> `""` | real gap: a phrase could span two files of one skill. Test first (red `# fail 1`), then each file is read on its own and the slug lists concatenated; no join remains | caf295a0 `fix(routing): read hand-off phrases one skill file at a time` |
| collisions.ts:54 `findings.join("; ")` -> `""` | killed by a two-finding registry row test (hand mutant: fails) | 3258e9d1 `test(routing): pin the collision row's finding separator` |
| collisions.ts:11 `<=` -> `<` | equivalent (equal-length tokens sit inside each other only when equal, then the finding is identical); `Stryker disable next-line EqualityOperator` comment | 3258e9d1 |
| skill-list.ts:12 `findings.join("; ")` -> `""` | killed by a two-finding skill list test (hand mutant: fails) | d2af7c1f `test(routing): pin the skill list row's finding separator` |
| skill-list.ts:12 `exempt.join(", ")` -> `""` | equivalent (one-entry module constant); `Stryker disable next-line StringLiteral` comment, with the join moved to its own line so the comment does not also hide the killable findings separator | d2af7c1f |

The hand-off change left the gate and evasion results unchanged (measured): the six hand-off rows print as
before, the SKILL.md-only floor counts are untouched, and EDG1 to EDG4 stay CAUGHT.

Checks after the round 2 commits (measured): red workspace `npm.cmd run check` exit 0, 1006 tests, 1006 pass,
0 fail; routing gate 229 PASS, 0 FAIL; evasions 67 entries, 56 caught, 0 open, 11 ceiling, GREEN; hygiene GREEN;
`git diff --quiet 06a5f9b6 -- plugins/tddux` exit 0. Stryker was not run locally.

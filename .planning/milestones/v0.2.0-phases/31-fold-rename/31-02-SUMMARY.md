---
phase: 31-fold-rename
plan: 02
subsystem: evals
status: complete
tags: [evals, routing, green-asks, fold]
requires: []
provides:
  - "evals/tddux/routing-tddux-green (19 cases) and evals/tddux/routing-tddux-green-ws (15 cases), the green routing pair"
  - "tools/evals/green-asks.ts: writeArmSuites(root, arm, asks, suite?) and the exported greenSuite"
affects: [31-03]
tech-stack:
  added: []
  patterns: ["a generator's suite name is a parameter with the old name as its default, so the spike's arm tests keep their folders"]
key-files:
  created:
    - .planning/phases/31-fold-rename/31-02-CYCLE-LOG.md
  modified:
    - tools/evals/green-asks.ts
    - tools/evals/green-asks.test.ts
    - evals/tddux/routing-tddux-green/ (moved from routing-green-full-fold)
    - evals/tddux/routing-tddux-green-ws/ (moved from routing-green-full-fold-ws)
  removed:
    - evals/tddux/routing-green-baseline/ and -ws
    - evals/tddux/routing-green-green-consults-tpp/ and -ws
    - evals/tddux/routing-green-tpp-consult-only/ and -ws
decisions:
  - "D-11 carried out: the full-fold pair is the green routing suite routing-tddux-green; the six other arm suites are removed"
  - "The arm list, Arm, armSkills and expectedOwner stay exported for variants.ts and the spike's arm tests, which still write routing-green-<arm> folders in temp dirs"
metrics:
  duration: "about 25 minutes"
  completed: 2026-12-14
actuals:
  tokens: 9400
  tasks: 2
  commits: 2
plan_head_before: 2917cc2a02fb934a1f1093c61000356c2daa6673
plan_head_after: 9620b690aba6cb8df38268de38aed05bf732e150
---

# Phase 31 Plan 02: The green routing pair as routing-tddux-green Summary

The Phase 29 full-fold routing pair is now the green routing suite `routing-tddux-green` (19 cases) with its twin
`routing-tddux-green-ws` (15 cases), moved with `git mv` and written byte for byte by `tools/evals/green-asks.ts`; the
six other split-spike arm suites (102 cases) are removed, and `evals/results` is unchanged.

## Tasks

| Task | Name | Commit | Files |
|------|------|--------|-------|
| 1 | The green routing pair under its new name: generator names the suite, git mv the pair, drift test on the new pair | 3e25e6c3 | tools/evals/green-asks.ts, tools/evals/green-asks.test.ts, evals/tddux/routing-tddux-green/, evals/tddux/routing-tddux-green-ws/ |
| 2 | Remove the six other arm suites and record what split-29 keeps | 9620b690 | the six evals/tddux/routing-green-* arm folders (583 files) |

The docs commit (this SUMMARY and the cycle log) follows these two.

## What changed

- `writeArmSuites(root, arm, asks, suite = 'routing-green-<arm>')`: the base suite name is a fourth parameter, threaded
  through `suiteName`, `armCases` and `nearMissCase`; the twin is `<suite>-ws` and every case is `<suite>-<stem>`.
- `export const greenSuite = 'routing-tddux-green'`. The command line writes only
  `writeArmSuites(root, 'full-fold', greenAsks, greenSuite)` and prints `routing-tddux-green: 19 cases` and
  `routing-tddux-green-ws: 15 cases`.
- The header comment names the green routing pair and says the arm list stays for the variant check of the split spike.
  The scaffold comment text is unchanged, so the twin `scaffold.sh` bytes did not move.
- The pair and its 34 case folders moved with `git mv`; running the generator then rewrote the `name:` line of the 15
  twin `case.yaml` files (the only file contents that hold the suite name).
- The per-arm drift test is replaced by one test: the generator's output for the full-fold arm under `greenSuite`
  equals the committed pair with no first difference. The kind-case test stays on a temp dir.

## Checks (measured)

- Map-back check (scratch script, not committed): `map-back: 193 files now, 193 at 1777b2c9, 0 missing, 0 unequal`.
  Every file under the two new folders, with `routing-tddux-green` mapped back to `routing-green-full-fold` in its path
  and its text, equals `git show 1777b2c9:<mapped path>`. The 15 twin `case.yaml` files differ from the base until
  mapped, so the map does real work.
- After task 1: `node --test` on green-asks, variants and first-skill tests: 100 tests, 0 fail. `check-cases: OK - 42
  suites, 341 cases, 117 grader definitions, 117 fixtures`. `tsc -p tools/evals/tsconfig.json`: exit 0.
- After task 2: `check-cases: OK - 36 suites, 239 cases, 117 grader definitions, 117 fixtures`. `node --test` on
  green-asks, variants, first-skill and check-cases tests: 159 tests, 0 fail. Routing gate
  (`check-rgr-routing.ts`): RGR-ROUTING GREEN, 229 PASS rows, 0 FAIL. `check-skills: OK - 4 skills, 9 example lines,
  6 grader definitions`. `identity.test.ts`: 54 tests, 0 fail. `tsc`: exit 0.
- `git ls-files evals/tddux/routing-tddux-green evals/tddux/routing-tddux-green-ws | wc -l`: 193.
  `git ls-files evals/tddux/routing-green-full-fold evals/tddux/routing-green-full-fold-ws | wc -l`: 0.
  `git ls-files 'evals/tddux/routing-green-*' | wc -l`: 0.
- `git diff --quiet 1777b2c9 -- evals/results`: exit 0 (D-01).
- Staged-diff email scan before each commit: no address other than the approved one; no non-ASCII byte and no file
  mode change in the task 1 diff.

## What split-29 keeps (D-17)

`evals/results/split-29/run-set.json` lists `routing-green-baseline`, `routing-green-green-consults-tpp`,
`routing-green-full-fold` and their `-ws` twins. None of these suites exists any more (the full-fold pair now lives
under `routing-tddux-green`), so split-29 is read as files and is not re-planned. Its records are unchanged.

## The tddux-tpp grader fixtures

`evals/fixtures/graders/quiet-tddux-tpp.json` and `skill-fired-tddux-tpp.json` have no arm-suite user left. Measured
after task 2, the graders that name `tddux-tpp` sit in `trigger-tddux-tpp` (28 files), `trigger-tddux-red` (20),
`trigger-tddux-refactor` (18), `trigger-tddux-refactor-ws` (2), `routing` (12), `doing-tddux-tpp` (9) and
`advice-only` (1). The plan expected only trigger and doing suites; `routing` and `advice-only` also use them, so the
atomic rename (31-03) must respell those two suites' graders as well.

## TDD

One red-green cycle and two `test-after` pins, logged in `31-02-CYCLE-LOG.md` with the TAP `# fail 1` line of the red
run. Green was 4 (constant -> scalar); no refactor was warranted. The command-line block and the header comment are
not covered by a test (the script's main block runs only as a script); the drift test covers what it writes.

## Deviations from Plan

- **[Rule 3 - Blocking] Case folders renamed in batches of chained `git mv`, not a shell loop.** The worktree guard
  refused a `for` loop around `git mv`; the 34 folders were moved with plain `git mv` calls. Same result.
- **[Record] The tddux-tpp fixtures are also used by `routing` and `advice-only`**, not only the trigger and doing
  suites the plan named (see above). Nothing changed; recorded for 31-03.

No other deviation.

## Environment

- Junction created: `tools/evals/node_modules` -> the main checkout's `tools/evals/node_modules`. No other junction
  was needed (the routing gate ran without one in `.claude/skills/tddux-red-workspace`). No install was run.

## Known Stubs

None.

## Self-Check: PASSED

- FOUND: tools/evals/green-asks.ts, tools/evals/green-asks.test.ts, evals/tddux/routing-tddux-green/suite.json,
  evals/tddux/routing-tddux-green-ws/suite.json, .planning/phases/31-fold-rename/31-02-CYCLE-LOG.md
- FOUND: 3e25e6c3, 9620b690 (ancestors of HEAD)

---
phase: 31-fold-rename
plan: 04
subsystem: testing
tags: [tools-evals, parity, node-test, git, typescript]

requires:
  - phase: 31-fold-rename
    provides: the atomic rename (31-03) that moved plugins/tddux/skills/tddux-tpp to plugins/tddux/skills/tddux-green
provides:
  - tools/evals/parity-0-1-1.ts with exported parityRules (release, old and new folder, token pair, SKILL.md free region 3-16) and compareTrees
  - the parity CLI (exit 0 OK line, 1 one line per difference, 2 usage line for a release that does not resolve or a missing renamed folder)
  - tools/evals/parity-0-1-1.test.ts, 15 tests on pure maps and on fixture git repositories with a tddux@0.1.1 tag
  - the check-list entry in tools/evals/package.json and the row i seen entry in .github/workflows/evals-mutation.yml
affects: [31-06 verification (final parity CLI run), 31.1 (green behaviour changes; the fixture tests stay green)]

actuals:
  tokens: 4900
  tasks: 2
  commits: 2
plan_head_before: cd375ecd600d1dcfc5b309439b8b33bb839dfec9
plan_head_after: 194789aa040d74541baa8bbb39109728db093a70

tech-stack:
  added: []
  patterns:
    - "Free region aligned from the end: the lines before a free region compare by number, the lines after it compare against the current file's last lines, so the region may grow or shrink"
    - "A line missing on one side shows as `(no line)`, so a lost final newline is a difference"

key-files:
  created:
    - tools/evals/parity-0-1-1.ts
    - tools/evals/parity-0-1-1.test.ts
    - .planning/phases/31-fold-rename/31-04-CYCLE-LOG.md
  modified:
    - tools/evals/package.json
    - .github/workflows/evals-mutation.yml

key-decisions:
  - "A line that exists on one side only is written `(no line)` in the problem, unquoted, so `0.1.1 \"\", now (no line)` reads as a lost final newline and never as the text `undefined`"
  - "Missing-now problems come first, then each current file in tree order; a current file absent from 0.1.1 gets one `not in tddux@0.1.1` line in place of line problems"
  - "CRLF is normalized on the 0.1.1 side too, with its own test, so the plan's both-sides rule is pinned and not left to a mutant"

patterns-established:
  - "Parity CLI shape: tools/evals header comment with the usage line, isMain tail, usage on stderr with exit 2"

requirements-completed: [GRN-02]

coverage:
  - id: D1
    description: "compareTrees reports every difference between the 0.1.1 tddux-tpp folder and the tddux-green folder except the slug and the SKILL.md description lines 3-16"
    requirement: "GRN-02"
    verification:
      - kind: unit
        ref: "node --test tools/evals/parity-0-1-1.test.ts (15 tests)"
        status: pass
    human_judgment: false
  - id: D2
    description: "The real CLI run on this plan's base reports 4 files matching tddux@0.1.1"
    requirement: "GRN-02"
    verification:
      - kind: other
        ref: "node tools/evals/parity-0-1-1.ts at 194789aa (exit 0)"
        status: pass
    human_judgment: false

duration: 12min
completed: 2026-12-14
status: complete
---

# Phase 31 Plan 04: Parity check against tddux@0.1.1 Summary

**A tested TypeScript CLI in tools/evals reads the green-step skill folder at tddux@0.1.1 by tag and the renamed tddux-green folder from the working tree, maps the slug, frees the 0.1.1 SKILL.md description lines 3-16, and reports every other line, file and final-newline difference; on this base it reports 4 files matching.**

## Performance

- **Duration:** about 12 min
- **Started:** 2026-12-14T12:24:24Z
- **Completed:** 2026-12-14T12:36:13Z
- **Tasks:** 2
- **Files modified:** 5 (3 created, 2 modified)

## Accomplishments

- `parity-0-1-1.ts`: `parityRules` as data, `compareTrees(oldFiles, newFiles, rules)`, and the CLI. 0.1.1 bytes come from
  `gitIn(repo, ['show', ...]).stdout`, untrimmed; the working tree comes from `treeFiles`.
- `parity-0-1-1.test.ts`: 15 tests, 12 of them cycles and 3 `test-after` pins, on in-memory maps and on fixture git
  repositories tagged `tddux@0.1.1` (the commit identity is the approved gmail), so they stay green when Phase 31.1
  changes the skill.
- The test is in the `check` list of `tools/evals/package.json` after `variants.test.ts`; the script is in row i's
  `seen` list between `names.ts` and `port-cases.ts`; the CLI is in no check chain.

## CLI result on this plan's base

Run at `194789aa040d74541baa8bbb39109728db093a70` (the Task 2 commit; the base the plan started from is
`cd375ecd`, and the two plan commits change no skill file):

```text
parity-0-1-1: OK - 4 files match tddux@0.1.1 (slug mapped, SKILL.md lines 3-16 free)
```

Exit code 0. The same output came from the run before the Task 2 commit. No rename defect was found. The final run for
VERIFICATION belongs to 31-06.

## Checks

| Check | Result |
|-------|--------|
| `node --test tools/evals/parity-0-1-1.test.ts tools/evals/mutation-rows.test.ts` | 40 tests, 40 pass, 0 fail |
| `node tools/evals/node_modules/typescript/bin/tsc -p tools/evals/tsconfig.json` | exit 0, no output |
| `node tools/evals/parity-0-1-1.ts` | exit 0, the OK line above |
| `rg -c 'export function compareTrees' tools/evals/parity-0-1-1.ts` | 1 |
| `rg -c 'parity-0-1-1.test.ts' tools/evals/package.json` | 1 |
| `rg -c 'node parity-0-1-1.ts' tools/evals/package.json` | exit 1 (no match) |
| `rg -c -F ':(exclude)tools/evals/parity-0-1-1.ts' .github/workflows/evals-mutation.yml` | 1 |
| `rg -c -F 'the 0.1.1 description lines is free' tools/evals/parity-0-1-1.test.ts` | 1 |
| `rg -c -F 'loses its final newline' tools/evals/parity-0-1-1.test.ts` | 1 |
| Staged-diff email allowlist scan and non-ASCII scan, before each commit | no match (exit 1) both times |

The full `npm --prefix tools/evals run check` and Stryker were not run here (orchestrator and CI).

## Task Commits

1. **Task 1: parity end to end on a fixture repository** - `a55eb77b` (feat)
2. **Task 2: free description region, missing and extra files, line endings, then the real CLI run** - `194789aa` (test)

The SUMMARY and the cycle log go in one docs commit after these two.

## Files Created/Modified

- `tools/evals/parity-0-1-1.ts` - the rules, `compareTrees` and the CLI
- `tools/evals/parity-0-1-1.test.ts` - the fixture tests
- `tools/evals/package.json` - the test joins the `check` list
- `.github/workflows/evals-mutation.yml` - row i's `seen` list names the script
- `.planning/phases/31-fold-rename/31-04-CYCLE-LOG.md` - 12 cycles and 3 `test-after` lines, each red a `# fail 1` line

## Decisions Made

See `key-decisions` above: the `(no line)` marker for a line one side lacks, the problem order, and a separate test for
CRLF on the 0.1.1 side.

## Deviations from Plan

1. **Cycle split of the plan's behaviours.** Task 1's third behaviour named two (OK exit 0, exit 2 on a missing tag);
   the test-first rule makes that two tests. The CLI also got a test for exit 1 with its problem lines and one for a
   missing renamed folder (exit 2), which the action requires, plus a `test-after` pin that importing the module prints
   nothing. Task 2 gained a 0.1.1-side CRLF cycle and a `test-after` pin for a line added at the end, so each branch the
   code has is asked for by a test.
2. **Fixture move during cycle 7.** The first green of the free-region cycle broke cycle 2's test, whose short
   `SKILL.md` fixture had no description region. The change was undone, the free-region test was skipped with the
   runner's skip, cycles 1 and 2 moved to a full-size `SKILL.md` and a reference file on the green bar, the skip came
   off, the red ran again and the change went back in. Recorded in the cycle log.
3. **Task 1 commit carried no cycle log.** The plan commits the log with the SUMMARY; the log was written as each cycle
   ended and goes in the docs commit.

**Total deviations:** 3, none of them a code fix outside the plan's files. **Impact:** more tests than the behaviour
list names; no scope change.

## Issues Encountered

- `tools/evals/node_modules` was missing in the worktree. Created a junction (PowerShell `New-Item -ItemType Junction`)
  from `.claude/worktrees/agent-a2c3b9c1f7785dca8/tools/evals/node_modules` to the main checkout's
  `tools/evals/node_modules`. Nothing was installed. It is git-ignored and left in place.

## Known Stubs

None.

## Next Phase Readiness

- 31-06 runs the parity CLI for VERIFICATION; the CI mutation round after Wave 3 must report 100 for
  `parity-0-1-1.ts` (row i) and its test (row t). Mutants that may need a look there: the `--verify` and `--quiet`
  string literals of the `rev-parse` call (a missing tag fails `rev-parse` with or without them, inferred, not run).

## Self-Check: PASSED

- FOUND: tools/evals/parity-0-1-1.ts, tools/evals/parity-0-1-1.test.ts, .planning/phases/31-fold-rename/31-04-CYCLE-LOG.md
- FOUND: commits a55eb77b and 194789aa on HEAD

---
*Phase: 31-fold-rename*
*Completed: 2026-12-14*

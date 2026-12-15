---
phase: 34-green-kinds-and-strategy
plan: 01
subsystem: tddux-green
status: complete
tags: [tddux-green, green-kinds, strategy, tpp, pins]
requires: []
provides:
  - plugins/tddux/skills/tddux-green/references/kinds.md (the kinds index, error path row)
  - plugins/tddux/skills/tddux-green/references/kind-error-path.md
  - the strategy by confidence at the head of tddux-green step 3
  - the kind classification, leaf read, reuse exception and tie rule in step 4
  - green-done.md move slot for a kind's move name; done check 4 bound clause
  - .planning/phases/34-green-kinds-and-strategy/34-ORACLE-MODEL.md
affects: [34-03, 34-04, 36]
tech-stack:
  added: []
  patterns:
    - a list pinned once from the shipped index (kindRows parses kinds.md inside each test)
    - floor equals count in the same commit (scopeFloor 204/201)
key-files:
  created:
    - plugins/tddux/skills/tddux-green/references/kinds.md
    - plugins/tddux/skills/tddux-green/references/kind-error-path.md
    - .planning/phases/34-green-kinds-and-strategy/34-ORACLE-MODEL.md
    - .planning/phases/34-green-kinds-and-strategy/34-01-CYCLE-LOG.md
  modified:
    - plugins/tddux/skills/tddux-green/SKILL.md
    - plugins/tddux/references/green-done.md
    - tools/evals/shipped-contract.test.ts
    - tools/evals/leaf-read-text.test.ts
    - tools/evals/loop-text.test.ts
    - .claude/skills/tddux-refactor-workspace/tools/check-hygiene.ts
    - .claude/skills/tddux-refactor-workspace/tools/check-hygiene.test.ts
decisions:
  - "The plan's Text to write shipped unchanged; no gate rejected a sentence."
  - "Kind-leaf GREEN examples are required only for rows whose move cell is a named move, so a later row with words (no green to choose) needs no example line."
  - "Two-book leaves meet the reviewer's draft-only rule: each run's brief names the other book's claims for a contradiction-only check, and the tracer shows whether the reviewer honors it."
metrics:
  completed: 2026-12-15
  duration: not measured (start time not recorded); task commits at 2026-12-15T02:34:44Z and 02:39:20Z
estimate:
  tokens: 95000
  tasks: 3
actuals:
  tokens: 15000
  tasks: 3
  commits: 2
plan_head_before: 048a3c7e5b5747d8b081f52db50d1a86178c319d
plan_head_after: a80348b0
---

# Phase 34 Plan 01: Green kinds and strategy, tracer Summary

tddux-green now picks Obvious Implementation, Fake It or Triangulate by confidence at the head of step 3, classifies
each candidate in step 4 as one transformation or one kind from the new `references/kinds.md`, and names a kind's
move in the GREEN line; the index ships with one kind, error path, and its own-words leaf, every gate a later leaf
meets ran on it, and done check 4 lets a bounded wait keep its bound.

`commits: 2` counts the task commits at the time this file was written (`git rev-list --count 048a3c7e..HEAD`); the
docs commit that carries this file, the cycle log and the oracle model follows it.

## Commits

| Task | Commit | Subject |
| --- | --- | --- |
| 1 | 903b8a4b | feat(tddux-green): classify a green as a transformation or a kind, starting with error paths |
| 2 | a80348b0 | feat(tddux-green): choose the strategy by confidence before ranking, and let a bounded wait keep its bound |
| 3 | (this commit) | docs(34-01): oracle model, cycle log and summary |

## Baselines at BASE and after

BASE: 048a3c7e5b5747d8b081f52db50d1a86178c319d. Full verbatim lines are in `34-01-CYCLE-LOG.md`.

| Check | BASE | After Task 1 | After Task 2 |
| --- | --- | --- | --- |
| check-rgr-routing.ts | GREEN, 229 rows, tddux-green hand-back row `hands back to [tddux-red]` | same | same |
| check-loop-table.ts | GREEN, 149 states | not run (Task 1 verify does not list it) | GREEN, 149 states (same line) |
| check-skills.ts | OK - 4 skills, 9 example lines, 6 grader definitions | same | same |
| check-provenance.ts | 198 files | 200 (BASE+2) | 200 |
| check-citations.ts | 198 files | 200 (BASE+2) | 200 |
| check-red-references.ts | RED-REFS GREEN (roster 120) | GREEN (roster 120) | not run (not in Task 2 verify) |
| check-hygiene.ts | GREEN, 202 / 199; `scopeFloor` 202/199 | GREEN, 204 / 201; `scopeFloor` 204/201 | GREEN, 204 / 201 |
| tddux-green SKILL.md lines | 287 | 292 | 306 |
| hand-back phrase lines (tddux-green) | SKILL.md 3 | 3, none in references | 3 |
| numbered steps in tddux-green | 8 | 8 | 8 |
| tsc tools/evals | -- | exit 0 | exit 0 |
| tsc refactor workspace (tsconfig.tools.json) | -- | exit 0 | (no TypeScript change) |

Test files: after Task 2, `node --test tools/evals/loop-text.test.ts tools/evals/leaf-read-text.test.ts
tools/evals/shipped-contract.test.ts` exits 0 over 251 tests; `check-hygiene.test.ts` 19 of 19 pass.

## What changed

- `kinds.md`: Scope paragraph and a four-column table (Kind, Recognize by, Move name, Leaf), one row, error path.
- `kind-error-path.md`: title, `Recognize by:` line equal to the index cue, and the four headings When it applies,
  The move, The GREEN line (with the `text`-fenced example `GREEN: error path -- rejects a negative amount passes;
  5 tests green`), Nearest neighbor. No sources, titles or names.
- tddux-green SKILL.md: step 3 opens with the strategy (D-01, D-02 drop half, D-15); step 4 reads kinds.md in lower
  case, classifies, opens a kind's leaf, never ranks kinds, puts the reuse exception first and then the tie rule
  (D-04, D-20); the GREEN paragraph names a kind's move name; "Transformations vs refactorings" says a kind is not
  priority-ranked; the reference list links kinds.md.
- green-done.md: the placeholder bullet became the move-slot rule (D-06); done check 4 gained the bound clause
  (D-18).
- Pins: six kinds-index and leaf tests plus a `doneCheckPhrases` row in shipped-contract.test.ts; the kinds.md read
  test and a `readSentences` row in leaf-read-text.test.ts; the move-slot test, twelve strategy rows and the step 3
  order test in loop-text.test.ts; the hygiene floor pin.

## Readings taken

All the plan's readings held as written: the strategy is step 3's opening with no new step; Fake It is named by the
No memorizing table check; Triangulate passes one example and leaves the next to the red step; the drop to Fake It
uses the existing next-candidate try; the leaf carries no sources (credit stays in ATTRIBUTION.md); the fourth
heading is Nearest neighbor; the reuse exception is worded in step 4 without a link; the move name is `error path`
(UNRESOLVED-1 default).

## Worked example walk

Each of Fibonacci steps 1 to 5 and Word Wrap classifies as the transformation its text names and as no kind under the
new step 3 and step 4 (strategies: Obvious Implementation for steps 1, 3, 4 and 5, Fake It for step 2, Triangulate
for Word Wrap). No sentence needed a change. The six `walk` lines are in the cycle log.

## Deviations from Plan

1. **Test runs were not always unfiltered.** One Task 1 run of the three pin files was piped through `rg` to print
   the summary; it was rerun plain (dot reporter, exit 0). Routing-gate runs wrote their output to a scratch file
   and read the summary, row count and hand-back row from it, since the plain output is several hundred lines.
2. **Seeded reds for two tests that the written text already passed.** The priority/numbering test (Task 1) and the
   step 3 order test (Task 2) were shown red on a seeded wrong version, then the seed was removed with the Edit tool.
   Both are logged as cycles with the seed named.
3. **Leaf written in four greens, not one.** To keep each Task 1 test red before its change, the leaf was written in
   steps (title and cue; headings and prose; move name; example fence). The end text equals the plan's text.
4. **Staged-diff path.** The first `git diff --cached --output` to the short 8.3 scratchpad path was refused by the
   worktree isolation guard (the path holds `~`); the same folder's full long path was used instead.

No gate, floor (other than the planned scopeFloor raise), evasion entry, grader or loop-table edge changed.

## Known Stubs

None. The index lists one kind by design; 34-03 and 34-04 add the other ten.

## Threat Flags

None beyond the plan's register. T-34-01: the never-both classification, the leaf read and the done checks on kind
moves are pinned. T-34-02, T-34-03: the executor read nothing under `.oracle/`; provenance, citations and hygiene
reach both new files; each staged diff held no email token and no non-ASCII byte. T-34-04: only `scopeFloor` rose,
to the exact counts.

## Left for the orchestrator

- Merge and push, then the `Evals check` and `Names check` runs on the pushed commit (whole suites, Stryker and the
  `Workspace mutation` row for check-hygiene.ts are CI's).
- The oracle review of `kind-error-path.md` on clean-code and tdd-by-example with the inputs in 34-ORACLE-MODEL.md,
  recorded in 34-ORACLE-REVIEW.md.
- The instruction-file review (D-13) of the BASE..HEAD diffs of SKILL.md, green-done.md, kinds.md and
  kind-error-path.md, with the Fibonacci walk, recorded in 34-01-INSTRUCTION-REVIEW.md, and its fix round.
- STATE.md, ROADMAP.md and REQUIREMENTS.md (KIND-01, KIND-02) updates.

## Self-Check: PASSED

All five created files exist; commits 903b8a4b and a80348b0 are ancestors of HEAD.

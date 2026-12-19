---
phase: 35-wider-green-done-checks
plan: 01
subsystem: tddux-green run scope
status: complete
tags: [tddux-green, green-done, done-checks, pins]
requires: []
provides:
  - tddux-green runs the importer run after the module runs, then the fast suite when it is cheap
  - a wider-run failure is undone and run alone again inside the undo paragraph
  - done check 1 counts the widest run after the last edit, each test once
affects: [35-02]
tech-stack:
  added: []
  patterns: [count-once pin tables, fold-based order tests, doneCheckPhrases ownership rows]
key-files:
  created:
    - .planning/phases/35-wider-green-done-checks/35-01-CYCLE-LOG.md
    - .planning/phases/35-wider-green-done-checks/35-01-SUMMARY.md
  modified:
    - plugins/tddux/skills/tddux-green/SKILL.md
    - plugins/tddux/references/green-done.md
    - tools/evals/loop-text.test.ts
    - tools/evals/shipped-contract.test.ts
decisions:
  - The plan's "Text to write" was used verbatim; no gate rejected a sentence
  - Two order tests were written after their text had landed, so each was seen red on a seeded wrong order instead of on the current text
requirements: [DONE-04]
metrics:
  duration: about 25 minutes
  completed: 2026-12-17
actuals:
  tokens: 28000
  tasks: 2
  commits: 2
plan_head_before: 1fdfbd67ce4d1cfd6dd6eb94cc0e4a6b19df8167
plan_head_after: 302334f4
---

# Phase 35 Plan 01: Wider green-done checks, run scope -- Summary

tddux-green now widens its run after the module runs pass: every other test file that imports a production module
the change edited runs as one plain command, then the project's fast suite runs unless its last run in the reply
took a minute or more; a test that fails in either is undone and re-run alone, and done check 1 reads the count
from the widest run, each test once.

`commits: 2` counts the two task commits measured at SUMMARY time (`git rev-list --count 1fdfbd67..302334f4`); this
SUMMARY and the cycle log land in a third, docs commit.

## Commits

| Task | Commit | Subject |
|------|--------|---------|
| 1 | f4330af9 | feat(tddux-green): run the importer specs and the fast suite after the module runs |
| 2 | 302334f4 | feat(tddux-green): undo a wider-run failure and count the widest run once |
| docs | (this commit) | docs(35-01): cycle log and summary |

## Baselines at BASE and after

BASE: 1fdfbd67ce4d1cfd6dd6eb94cc0e4a6b19df8167.

| Check | BASE | After Task 1 | After Task 2 |
|-------|------|--------------|--------------|
| check-rgr-routing SUMMARY | RGR-ROUTING GREEN (13 corpus cases ... single-axis) | same line | same line |
| check-rgr-routing rows | 229 | 229 | 229 |
| tddux-green hand-back row | `[PASS] [cls-01] hand-back -- tddux-green -- hands back to [tddux-red]` | same | same |
| check-loop-table | LOOP-TABLE GREEN -- 149 states ... | same line | same line |
| check-skills | OK - 4 skills, 9 example lines, 6 grader definitions | same | same |
| check-provenance | [OK] no planning notes in 210 files | same | same |
| check-citations | [OK] no citations in 210 files | same | same |
| check-hygiene | GREEN, wide 214 / verbatim 211 | same | same |
| tddux-green lines | 337 | 346 | 349 |
| hand-back phrase lines | 3 | 3 | 3 |

The full BASE lines are in 35-01-CYCLE-LOG.md's header.

## Acceptance counts (after Task 2)

- `First\s+the\s+importer\s+run` in tddux-green: 1.
- `fast\s+suite` (case-insensitive) in tddux-green: 3 (2 after Task 1).
- `Never\s+install\s+a\s+dependency` in tddux-green: 1.
- Numbered steps `^[0-9]\. ` in tddux-green: 8.
- `from\s+the\s+widest\s+of\s+them`: 1 in green-done.md, none under `plugins/tddux/skills` (rg exit 1).
- Bold done checks in green-done.md: 5.
- `paragraph\s+on\s+tests\s+that\s+were\s+already\s+red` in tddux-green: 2.
- `Undoing\s+a\s+change\s+means` in tddux-green: 1.
- ASCII scan of `plugins/tddux`: rg exit 1 (clean).

## Checks run (each once per task, targeted)

- `node --test tools/evals/loop-text.test.ts`: 185 pass after Task 1, 189 pass after Task 2, 0 fail.
- `node --test tools/evals/shipped-contract.test.ts`: 67 pass after Task 1, 68 after Task 2, 0 fail.
- `node --test tools/evals/leaf-read-text.test.ts`: 29 pass, 0 fail (both tasks).
- `node --test tools/evals/green-kinds.test.ts`: 135 pass, 0 fail (both tasks).
- `tsc -p tools/evals/tsconfig.json`: exit 0, no output (both tasks).
- The checkers in the table above, at their BASE values.

Whole-file runs used the runner's own `dot` reporter (no failure marks, exit 0).

## Pins reworded (old -> new, same expected count)

| File | Table | Old | New |
|------|-------|-----|-----|
| loop-text.test.ts | `loopSentences` (count 1) | `/write\s+the\s+GREEN\s+line\s+as\s+soon\s+as\s+the\s+module\s+runs\s+and\s+the\s+done\s+checks\s+pass/g` | `/write\s+the\s+GREEN\s+line\s+as\s+soon\s+as\s+the\s+runs\s+after\s+the\s+change\s+and\s+the\s+done\s+checks\s+pass/g` |
| shipped-contract.test.ts | `doneCheckPhrases` | `'runs these checks after the module test runs that follow the change'` | `'runs these checks after the runs that follow the change and before its green line'` |
| shipped-contract.test.ts | `doneCheckPhrases` | `"the sum of the passed counts the runner's own summary prints for each module run after the change"` | `"is read from the runner's own summaries of the runs after the step's last edit, from the widest of them, each test counted once"` |
| shipped-contract.test.ts | `doneCheckPhrases` | `'the check fails when a module run shows no summary to read'` | `'the check fails when a run it reads shows no summary to read'` |

Added, not reworded: the `doneCheckPhrases` row `'the passed count of the fast suite when it ran, else the sum of the
passed counts of the module runs and the importer run, with no test file counted twice'`; the `widerRunSentences`
table in loop-text.test.ts (13 rows, each exactly once); two order tests ('tddux-green runs the module runs, then
the importer run, then the fast suite, before the undo paragraph' and 'tddux-green handles a wider-run failure inside
the undo paragraph, before its next-candidate rule'). No pin, floor, grader, evasion entry or loop-table edge was
removed or loosened. Searches of `tools/evals`, `.claude/skills/*-workspace` and `plugins` for each old wording
found no other holder (rg exit 1).

## Readings taken

The plan's readings, unchanged: the one-minute line and its no-duration default are stated with no source named
(Lars, 2026-12-17, "1: OK"); the importer run finds test files by searching for an import of each changed
production module (Lars, 2026-12-17, "2: OK"); "its last run in this reply" makes the first run in a reply happen;
the wider runs have no run before the change; the done-check intro and the loop paragraph's as-soon-as sentence
say "the runs after the change", so 35-02 needs no second rewording of them. Done check 4, the done-check failure
procedure and step 4's filter are unchanged.

## Deviations from Plan

1. **Order tests red on a seeded wrong version.** Both order tests were written after the sentences they order had
   landed (cycles 12 and 17), so each was run red against a temporary wrong order in SKILL.md (cycle 12: the
   fast-suite clause moved before the importer run; cycle 17: the three wider-run sentences moved after the
   next-candidate rule), then the text was put back with the Edit tool. The brief allows a seeded wrong version.
2. **One filtered run.** The first whole-file run of loop-text.test.ts after Task 1 was piped through `rg` to read
   its totals, against the plan's no-filter rule; it was re-run plain with the `dot` reporter, which every later
   whole-file run used.
3. **Heavy-lock status read skipped**, per the brief (Lars, 2026-12-17: "You are the only Claude session running so
   you don't need to comply with lars-shared-machine (heavy locks).").
4. **Staged-diff paths.** The worktree guard refused `git diff --cached --output=` with the scratchpad's 8.3 short
   path; the same command ran with the long path spelled out.

## Left to the orchestrator (plan "Orchestrator steps after this plan")

1. Merge branch `worktree-agent-ac3ac9a6b51c2bcf5` by its exact name, push once, and record the CI conclusions here:
   `Evals check` (its `Check (...)` and `Workspace check (...)` jobs), `Names check`, and the mutation workflows the
   push triggers. The whole suite, Stryker and `check-rgr-routing.evasions.test.ts` were not run locally.
2. Oracle review of the run-scope text on beck-blog (one `oracle-reviewer` run; drafts SKILL.md and green-done.md;
   scope from "When every test in those module runs passes" through "The change passes when every test in these
   runs passes", the undo paragraph's three wider-run sentences, done check 1 and the done-check intro; axes run
   scope, cost line, integrity), recorded in 35-ORACLE-REVIEW.md.
3. Instruction review of the BASE..HEAD diffs of the two shipped files with the full set, recorded in
   35-01-INSTRUCTION-REVIEW.md, briefed with 35-SPEC.md R1, R2, R3, R7, its Boundaries and "Resolved by Lars".
4. The fix round, its own review, and CI success on the fix push before 35-02 starts.

## Known Stubs

None.

## Self-Check: PASSED

- FOUND: plugins/tddux/skills/tddux-green/SKILL.md, plugins/tddux/references/green-done.md,
  tools/evals/loop-text.test.ts, tools/evals/shipped-contract.test.ts, 35-01-CYCLE-LOG.md.
- FOUND: f4330af9 and 302334f4 are ancestors of HEAD.

## After the gates (orchestrator)

The wording above changed in three review fix rounds and one last fix; 35-01-INSTRUCTION-REVIEW.md and
35-01-CYCLE-LOG.md hold each change and pin. The shipped text now: the fast suite is the project's test command
without its slow tests; a runner with no duration line is timed with a time command before and after it (Lars,
"3. Oracle directive D2: OK"); a fast suite red in this step is never skipped; a wider-run red is undone and the
same command run again; fix in place lives in kind-fix-in-place.md. Oracle (beck-blog) passed SKILL.md in round 4.
CI at 3b38e9bf: Names check, Evals check, Workspace mutation and Evals mutation all success.

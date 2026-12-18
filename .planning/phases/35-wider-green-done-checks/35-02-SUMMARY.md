---
phase: 35-wider-green-done-checks
plan: 02
subsystem: tddux-green project checks
status: complete
tags: [tddux-green, tddux-red, tddux-refactor, green-done, done-checks, pins, docs]
requires: [35-01]
provides:
  - tddux-green runs the project's own type check, lint and formatter after the test runs, on the change's lines only
  - the formatter keeps its changes to the change's lines; done check 5 agrees
  - a sixth done check, No silencing
  - all three step skills find the test command where the project names it, README.md and CONTRIBUTING.md included
  - README and CHANGELOG describe the whole phase
affects: []
tech-stack:
  added: []
  patterns: [count-once pin tables, fold-based order tests, doneCheckPhrases ownership rows, absence tests]
key-files:
  created:
    - .planning/phases/35-wider-green-done-checks/35-02-CYCLE-LOG.md
    - .planning/phases/35-wider-green-done-checks/35-02-SUMMARY.md
  modified:
    - plugins/tddux/skills/tddux-green/SKILL.md
    - plugins/tddux/skills/tddux-red/SKILL.md
    - plugins/tddux/skills/tddux-refactor/SKILL.md
    - plugins/tddux/references/green-done.md
    - tools/evals/loop-text.test.ts
    - tools/evals/shipped-contract.test.ts
    - README.md
    - CHANGELOG.md
decisions:
  - The plan's "Text to write" was used, with README.md and CONTRIBUTING.md added to the three source lists on Lars's scope addition
  - 35-01's fast-suite definition ("a separate script, config or tag") was left as it stands; it describes how a project keeps slow tests apart, not where the command is found
requirements: [DONE-05]
metrics:
  duration: about 45 minutes
  completed: 2026-12-17
actuals:
  tokens: 9000
  tasks: 3
  commits: 3
plan_head_before: 1cc23a2625f632260197dc061065cab587e312da
plan_head_after: 428f8e6d4e4fcabdbc2cdd3c229966d1852f9b18
---

# Phase 35 Plan 02: Wider green-done checks, the project's own checks -- Summary

After the test runs pass, tddux-green runs the project's own type check, lint and formatter: lint and the formatter
on the production files the change edited and never on a test file, the type check as the project defines it; only a
finding on a line the change added or changed counts, it is fixed once and the tests run again, and a finding left
fails the step. The formatter's changes stay on the change's lines. A sixth done check, No silencing, fails a green
that adds a suppression comment or a type assertion. All three step skills now find the test command in scripts,
Makefile and Nx targets, the runner's config, and commands the project's CLAUDE.md, AGENTS.md, README.md,
CONTRIBUTING.md, rules, the files they point to or its skills give.

`commits: 3` counts the three task commits (`git rev-list --count 1cc23a26..428f8e6d`); this SUMMARY and the cycle
log land in a fourth, docs commit.

## Commits

| Task | Commit | Subject |
|------|--------|---------|
| 1 | fea41078 | feat(tddux-green): run the project's type check, lint and formatter on the green's own lines |
| 2 | 58baa651 | feat(tddux-green): fail a green that silences a check with a comment or a type assertion |
| 3 | 428f8e6d | docs: describe the wider green runs and the project's own checks |
| docs | (this commit) | docs(35-02): cycle log and summary |

## Baselines at BASE and after

BASE: 1cc23a2625f632260197dc061065cab587e312da. Full BASE lines are in 35-02-CYCLE-LOG.md's header.

| Check | BASE | After Task 1 | After Task 2 | After Task 3 |
|-------|------|--------------|--------------|--------------|
| check-rgr-routing SUMMARY | RGR-ROUTING GREEN (13 corpus cases ... single-axis) | same line | same line | not re-run (docs only) |
| check-rgr-routing rows | 229 | 229 | 229 | - |
| tddux-green hand-back row | `[PASS] [cls-01] hand-back -- tddux-green -- hands back to [tddux-red]` | same | same | - |
| check-loop-table | LOOP-TABLE GREEN -- 149 states ... | same line | same line | - |
| check-skills | OK - 4 skills, 9 example lines, 6 grader definitions | same | same | - |
| check-provenance | [OK] no planning notes in 210 files | same | same | - |
| check-citations | [OK] no citations in 210 files | same | same | - |
| check-names | OK (3839 files) | - | - | OK (3840 files): the new cycle log is the one more file |
| check-hygiene | GREEN, wide 214 / verbatim 211 | same | same | same |
| tddux-green lines | 361 | 383 | 384 | 384 |
| hand-back phrase lines | 3 | 3 | 3 | 3 |

## Acceptance counts

Task 1: `type\s+check,\s+lint\s+and\s+formatter` in tddux-green 2; `and\s+step\s+8\s+then\s+runs\s+the\s+done\s+checks`
rg exit 1; `formatter\s+changing\s+the\s+lines` in green-done.md 1; `Never\s+install\s+a\s+dependency` 1; numbered steps
8; hand-back phrase lines 3; line count 383 (below 500).
Task 2: bold done checks in green-done.md 6; `No\s+silencing` 1 in green-done.md and 1 in tddux-green;
`type\s+assertion\s+that\s+tells\s+the\s+checker` under plugins/tddux/skills rg exit 1; line count 384.
Task 3: `six\s+done\s+checks` in README 1, `five\s+done\s+checks` rg exit 1; `runs\s+six\s+checks` in CHANGELOG 1,
`runs\s+five\s+checks` rg exit 1; `Wider\s+runs\s+and\s+the\s+project` 1; the email-token scan of README and CHANGELOG
prints only larsbrinknielsen@gmail.com (README's contact line).
ASCII scans of plugins/tddux, README.md and CHANGELOG.md: rg exit 1 (clean). `tsc -p tools/evals/tsconfig.json`: exit 0,
no output, after Tasks 1 and 2.

## Checks run (targeted)

- `node --test tools/evals/loop-text.test.ts`: 215 pass after Task 1, 216 after Task 2, 0 fail.
- `node --test tools/evals/shipped-contract.test.ts`: 70 after Task 1, 75 after Tasks 2 and 3, 0 fail.
- `node --test tools/evals/leaf-read-text.test.ts`: 29 pass (Tasks 1 and 2).
- `node --test tools/evals/green-kinds.test.ts`: 139 pass (Tasks 1, 2 and 3).
- `node --test tools/evals/identity.test.ts`: 53 pass (Task 3).
- The checker CLIs in the table above.

Whole-file runs used the runner's `dot` reporter (no failure mark, exit 0); each red run used the TAP reporter
narrowed by `--test-name-pattern`, and its `# fail 1` line is in the cycle log.

## Pins added and reworded

Added, each red before its text (cycle log rows 1 to 32): the `projectCheckSentences` table in loop-text.test.ts (18
rows, each exactly once: the test command's sources, the house-check sentences, the No silencing pointer, the stop-list
entry and step 8); the `testCommandSources` table over tddux-red and tddux-refactor; the absence
test 'no doing skill finds the test command only in the package scripts or the runner config'; the order test 'tddux-green
runs the type check, lint and formatter after the test runs pass and before the done checks'; the absence test
'tddux-green points to step 8 once, after the project checks'; six `doneCheckPhrases` rows in shipped-contract.test.ts
(done check 5's formatter sentence and five for No silencing).

Reworded, same expected values plus the new name: 'green-done.md lists the five done checks in order' became 'green-done.md
lists the six done checks in order' with `No silencing` added last. No other pin, floor, grader, evasion entry or
loop-table edge changed. Old wordings changed in shipped text (`found in the package scripts or the runner config` in
three skills, `and step 8 then runs the done checks`, `8. Apply the change and run the tests as`): a whitespace-tolerant
search of tools/evals, .claude/skills and evals found no pin holding them, apart from the new absence test.

## Readings taken

The plan's readings, unchanged: a type error in an unchanged caller is left to the test runs; a check nothing names is
skipped silently and a named one whose tool is missing gets one sentence; a finding the one fix cannot clear fails the
step like a failed done check (edits reversed, no other candidate, no GREEN line, the stop sentence names the check, the
finding, its file and line); the tests run again after the one fix and after any formatter change; the sixth check is
named No silencing and step 4's "done checks 2 to 5" filter is unchanged; the suppression list is the spec's.

## Deviations from Plan

1. **Scope addition: README.md and CONTRIBUTING.md as command sources.** The coordinator relayed Lars, verbatim
   (2026-12-17): "Commands could also be found in README.md or CONTRIBUTING.md files". The three source lists (tddux-green's
   run paragraph, tddux-red's and tddux-refactor's run sentences) read "... the project's CLAUDE.md, AGENTS.md, README.md,
   CONTRIBUTING.md, rules, the files they point to or its own skills give, run as they give it". The house-check sentence
   points to "the places the test command is", so it carries the addition with no word of its own. The R8 pins were
   reworded test-first (cycles 5 to 7). The orchestrator records the addition in 35-SPEC.md.
2. **CHANGELOG names where the test command is found.** The plan's docs text left out the R8 change, which reaches all
   three step skills; one sentence at the end of the new "Wider runs and the project's own checks" entry says it, under
   Lars's docs-follow-the-change rule. README states no source for the test command, so it needed no change for R8.
3. **One test-after with a seeded red.** The absence test for the old source wording passed on its first run, since
   cycles 1 to 3 had already removed the wording; it was run red against a seeded wrong version (the old clause put back
   in tddux-refactor), then the seed was removed with the Edit tool.
4. **Heavy-lock status read skipped**, per the brief (Lars, 2026-12-17: "You are the only Claude session running so you
   don't need to comply with lars-shared-machine (heavy locks).").
5. **The cycle log and SUMMARY commit together at the end**, as the plan's output section says, rather than with each
   task.

## Left to the orchestrator (plan "Orchestrator steps after this plan")

1. Merge branch `worktree-agent-a50a3b34417a0bd2a` by its exact name, push once, and record the CI conclusions here:
   `Evals check` (its `Check (...)` and `Workspace check (...)` jobs), `Names check`, and the mutation workflows the push
   triggers. Not run locally: the whole suite, Stryker, `check-rgr-routing.evasions.test.ts`, any eval.
2. Oracle review of the project-check text on beck-blog: drafts SKILL.md and green-done.md; scope the paragraph that
   starts "When the change passes, run the project's own type check" and its stop-list entry, done check 5's formatter
   sentence and done check 6; axes warnings, no cheating, small step; recorded in 35-ORACLE-REVIEW.md. The R8 source
   lists (with README.md and CONTRIBUTING.md) are outside that scope as the plan wrote it; the orchestrator decides
   whether they need a look.
3. Instruction review of the BASE..HEAD diffs of tddux-green SKILL.md and green-done.md with the full set, recorded in
   35-02-INSTRUCTION-REVIEW.md, briefed with 35-SPEC.md R4, R5, R6, R8, its Boundaries, edge table and "Resolved by
   Lars". tddux-red and tddux-refactor SKILL.md changed too (the run sentence only); the plan's review step names only
   the two green files.
4. The fix round, its own review, and CI success on the fix push; then the phase chain AGENTS.md requires.

## After the gates

Recorded by the orchestrator, 2026-12-18. The plan merged and was pushed; fix rounds 1 to 8 followed, each test-first
in tools/evals/loop-text.test.ts (cycle log 35-02-CYCLE-LOG.md). The oracle review passed with warnings at rounds 2 to
7 (35-ORACLE-REVIEW.md). Every instruction-review finding of rounds 1 to 7 is fixed or has a recorded disposition
(35-02-INSTRUCTION-REVIEW.md). Fix round 8 (ede8f6d6) has no review of its own by Claude's ruling: `/gsd-code-review
35` covers the whole phase diff. CI on ede8f6d6: Names check, Evals check, Evals mutation and Workspace mutation all
success. Earlier heads were superseded and their unfinished runs cancelled.

## Known Stubs

None.

## Self-Check: PASSED

- FOUND: every file in key-files.
- FOUND: fea41078, 58baa651 and 428f8e6d are ancestors of HEAD.

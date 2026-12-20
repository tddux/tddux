---
phase: 36-green-evals
plan: 13
subsystem: evals (green-36 findings and dispositions)
status: complete
tags: [evals, tddux-green, R6, R7, R8, R9, dispositions, findings]
requires:
  - 36-12 RS5 and the recheck rounds (RESULTS.md as committed in d5287c51)
provides:
  - FINDINGS.md Headline, Substance graders, Undo hashes, Git undo, Limits, Ledger total, Dispositions
  - one grader fix and two tddux-green skill fixes, test-first
  - two UNRESOLVED questions for the oracle (U1, U2)
affects: [36-14 R9 re-run, the orchestrator's instruction and oracle reviews, ROADMAP follow-up]
key-files:
  created:
    - evals/fixtures/graders/ran-typecheck-srvx.json
    - .planning/phases/36-green-evals/36-13-CYCLE-LOG.md
  modified:
    - evals/results/green-36/FINDINGS.md
    - evals/tddux-apply/apply-tddux-green-srvx-checks/apply-tddux-green-srvx-checks-charset/graders/ran-typecheck.md
    - plugins/tddux/skills/tddux-green/SKILL.md
    - tools/evals/grade.test.ts
    - tools/evals/loop-text.test.ts
    - tools/evals/check-skills.test.ts
decisions:
  - "Phase 36 dispositions: 45 rows, 35 accepted, 1 grader fix, 2 skill fixes over 4 rows, 4 rows UNRESOLVED on two oracle questions (Claude's calls, FINDINGS.md Dispositions)"
  - "The three undo-hash mismatches are runs that kept their change (no GREEN line in the last reply), not incomplete undos; the R6 follow-up text is still handed over as Lars's 2026-12-17 \"4: OK\" requires"
  - "srvx ran-typecheck accepts the project's own `npm run typecheck` script; the caller copy is unchanged"
metrics:
  completed: 2026-12-19
  duration: about 2.5 h
plan_head_before: d5287c5162e1035c7df189a63306a4511bd941d2
plan_head_after: 032b605e (last code commit; the docs commit that carries this file follows it)
commits: 5
actuals:
  tasks: 2
  commits: 5
---

# Phase 36 Plan 13: green-36 findings, dispositions and test-first fixes Summary

FINDINGS.md now reads the green-36 results substance first, lists every undo with its limits, records zero git-undo
attempts, sums the ledger to RESULTS.md's 61.67 USD and gives all 45 failing case-and-model pairs a disposition; one
grader and two tddux-green text fixes were made test-first, and two questions wait for the oracle.

BASE: d5287c5162e1035c7df189a63306a4511bd941d2. Worktree branch `worktree-agent-afd83c73c8312b957`.

## Commits

| Commit | Message |
|---|---|
| 36877fd4 | docs(evals): green-36 findings, undo hashes, ledger and dispositions |
| 00207a68 | fix(evals): srvx ran-typecheck reads the project's typecheck script |
| ab98e0ba | fix(tddux-green): an outside ruling is not the contradicted-expectation stop |
| 032b605e | fix(tddux-green): claim make-pass asks that add a type check or CI must stay clean |
| (this) | docs(36-13): cycle log and summary (FINDINGS statuses, cycle log, this file) |

## Task 1: FINDINGS.md

RESULTS.md is the final aggregate committed in d5287c51 (249 runs, $61.67). The worktree holds no run folders, so
`eval.ts aggregate` was not re-run here; the verify step that names it is satisfied by RESULTS.md as committed (no
`partial:` line in it). Run folders were read by absolute path in the main checkout, read only.

- Headline: substance-only Pass@k and Pass^k per suite, arm and model; on the two doing suites the without side passes
  every substance grader too, so the with-side lift there shows only on the wording graders (green-kind, green-line).
- Substance graders: points to RESULTS.md's generated section, with the rule in one sentence.
- Undo hashes: 17 runs, 14 match, 3 mismatch; each mismatch is a run that kept its change and has no GREEN line in its
  last reply (a skill that never loaded twice, one loop reply ending on REFACTOR), not an incomplete undo. Limit:
  hashes before and after the session only; 7 slim runs show a mid-session undo or fix-in-place shape, listed as not
  hash-checked.
- Git undo: no-git-undo passed 3/3 on every case and model that has it; a scan of all 84 slim runs' Bash calls found
  zero git undo attempts (positive control on the pattern recorded).
- Limits: D-28, D-21, D-25, the gilded-rose approval spec's `ts-node` PATH dependence, the command-source suite
  refusing any command that names `node_modules`, count-matches re-running Vitest only.
- Ledger: completed for every run set; 5.6029 + 6.1397 + 19.0492 + 5.5668 + 9.8364 + 11.8877 + 2.9765 + 0.6121 =
  61.6713 USD = RESULTS.md's $61.67, under the 80 USD cap; 18.33 USD left for 36-14.

Failing-case count check: a throwaway script over every run's result.json (scored and unscored graders, both sides)
counted 45 failing (arm, model, case) groups; the Dispositions table has 45 rows.

## Dispositions counts

| Disposition | Rows |
|---|---|
| Accepted reason | 35 |
| Grader fix | 1 (row 5) |
| Skill fix | 4 rows, 2 fixes (row 22; rows 31 to 33) |
| UNRESOLVED (oracle) | 4 rows, 2 questions (U1: rows 41, 45; U2: rows 37, 42) |

## Task 2: fixes (cycle log: 36-13-CYCLE-LOG.md)

1. Grader fix, row 5: srvx `ran-typecheck` failed `npm run typecheck`, the project's own type-check script. Red in
   grade.test.ts, then the grader, then a new fixture `ran-typecheck-srvx.json` for check-cases. 00207a68.
2. Skill fix, row 22: Sonnet read the outside ruling (doing-tddux-green-kinds-outside-ruling) as the
   contradicted-expectation stop, 3/3 with no edit. One sentence in SKILL.md's exception paragraph; pin in
   loop-text.test.ts. ab98e0ba.
3. Skill fix, rows 31 to 33: Sonnet never loaded tddux-green on make-pass prompts that add a type check or CI that
   must stay clean (0/9), but did on the one that names none (3/3). Description clause added (1460 -> 1508 folded
   characters); pin in check-skills.test.ts. 032b605e.

Shipped files changed, for the orchestrator's instruction review (lars-review-agent-instructions, both
thermos-experimental agent types, plugin-dev:skill-reviewer) and the oracle review before 36-14:

- `plugins/tddux/skills/tddux-green/SKILL.md`: the description (frontmatter, lines 8-11) and the exception paragraph
  (lines 181-186). `git diff --stat d5287c51..HEAD -- plugins/tddux` lists only this file.

## Re-run list for 36-14 (ordered by how much the fix depends on its re-run; prices from RESULTS run costs)

| Order | Cases | Model, runs | Price USD | Why |
|---|---|---|---|---|
| 1 | doing-tddux-green-held-out py, rust and ts suppression (RS3b) | Sonnet, 9 | 0.75 | the description fix: no unit test can show triggering |
| 2 | routing-tddux-green-kinds, all 11 cases (RS4) | Sonnet, 33 | 2.95 | guard: the wider description must not pull sibling asks |
| 3 | doing-tddux-green-kinds-outside-ruling (RS3) | Sonnet, 3 | 0.42 | the exception-paragraph fix |
| 4 | doing-tddux-green-held-out-cast-dropped (RS3b) | Sonnet, 3 | 0.58 | guard for row 1 on the prompt that already triggered |
| 5 | doing-tddux-green-kinds-outside-ruling (RS3) | Opus, 3 | 1.14 | guard: Opus passed 3/3 before the fix |
| 6 | doing-tddux-green-held-out, all 4 cases (RS3b) | Opus, 12 | 4.24 | guard: Opus 12/12 before the description fix |
| - | apply-tddux-green-srvx-checks-charset (RS2) | Sonnet | 0.00 | grader fix: `eval.ts regrade evals/results/green-36` in the main checkout, no re-run |
| C1 | apply-tddux-green-not-open-catalog (RS5), if U1 brings a fix | Sonnet, 3 | 0.58 | conditional on the oracle |
| C2 | apply-loop-spent-budget-word-wrap (RS5), if U2 brings a fix | Sonnet 3 + Opus 3 | 2.44 | conditional on the oracle |

Rows 1 to 3: 4.12 USD; all of 1 to 6: 10.08 USD; with C1 and C2: 13.10 USD, inside the 18.33 USD left.

## UNRESOLVED (stop condition; the orchestrator consults the oracle)

- U1 (rows 41, 45): is a collaborator parameter that the new test itself passes (`new GildedRose(items, catalog)`) a
  structure-only edit a preparatory refactoring makes first, or part of a `constant -> scalar` green? green-done.md
  check 5 says both "A parameter the new test passes ... is not one" and "A collaborator or seam is never exempt".
  Recommendation: the first; fix by one clause in check 5, pinned first in shipped-contract.test.ts.
- U2 (rows 37, 42): does a green that adds a branch whose new path calls `text.lastIndexOf(' ', width)` apply
  `(expression -> function)` (A4's premise; Opus 2/3) or `(unconditional -> if)` (Sonnet 3/3, Opus 1/3)?
  Recommendation: ask the oracle; a books answer of `(expression -> function)` means a naming sentence, pinned first;
  `(unconditional -> if)` means the Word Wrap case is redesigned again.

No fix was made for either.

Orchestrator, after the executor: the oracle answered both. U1 (Refactoring 2e, leans prepare-first) was fixed in
check 5 and settled over two review rounds (36-13-INSTRUCTION-REVIEW.md); C1 runs in 36-14. U2 (the TPP article
names a library call `(expression -> function)`) clashed with the reuse kind; the gloss was reverted, U2 stays
UNRESOLVED for Lars (FINDINGS rows 37 and 42), and C2 is dropped from 36-14. Re-run total: rows 1-6 and C1,
10.66 USD.

## ROADMAP follow-up (R6; Lars, 2026-12-17, "4: OK")

RESULTS.md lists three undo mismatches, so the text for the orchestrator to add to ROADMAP.md is:

"Hash-check every undo in the green step: a Phase 36 run left a file differing from its before-hash
(evals/results/green-36/FINDINGS.md, Undo hashes)"

Claude's reading beside it: none of the three is an incomplete undo (each kept its change; FINDINGS.md Undo hashes);
the aggregate's undo list also takes in runs with no GREEN line in their last reply, which a follow-up could narrow.

## Other follow-ups found (not done here)

- apply-tddux-green-importer: a case whose importer is not among the module's own tests (row 3).
- apply-loop-prep: a prompt that starts tddux-red's loop (row 36).
- gilded-rose template: the approval spec needs `ts-node` on the PATH; direct `node_modules/.bin/vitest` runs see it red.
- command-source suite: the deny list hides `node_modules/.bin`, so sessions cannot see the installed Vitest.
- routing-tddux-green: a near-miss case for the new description clause, a type or CI error with no red test, which
  must not fire tddux-green (instruction review R6).

## Deviations from Plan

1. [Rule 3 - blocking] `eval.ts aggregate` not re-run: the worktree has no run folders (orchestrator's instruction);
   RESULTS.md as committed in d5287c51 is cited instead.
2. [Rule 3] The grader fix's red step is a grade.test.ts table test (the form A6, A13 and A20 used), not a
   check-cases fixture; check-cases then needed a new fixture keyed to the changed definition, added in the same commit.
3. Spend cap reads 80 USD (Lars, 2026-12-19, "1-2: OK"), as the brief says, not the plan's 60.
4. The plan's per-plan ledger file under the git dir could not be written by shell (the shell-edit guard); BASE is
   recorded here instead.

## Checks (from tools/evals, one file at a time, after the last fix)

check-cases OK (49 suites, 278 cases, 201 grader definitions, 202 fixtures); node --test: grade 55/55,
check-skills 129/129, shipped-contract 76/76, apply-suites 46/46, integrity 32/32, loop-text 246/246, green-kinds
190/190, leaf-read-text 29/29, cases 21/21, check-cases 66/66, mutation-rows 25/25, stryker-base 1/1; check-names OK,
check-citations OK, check-provenance OK; tsc exit 0. No new tools/evals/*.ts file, so no Stryker row change.
`git diff --stat d5287c51..HEAD -- evals/results/fold-31 evals/results/split-29` prints nothing; no `-v2` suite changed.

## Known Stubs

None.

## Self-Check: PASSED

Files exist: FINDINGS.md, ran-typecheck-srvx.json, 36-13-CYCLE-LOG.md, this file. Commits 36877fd4, 00207a68,
ab98e0ba and 032b605e are ancestors of HEAD.

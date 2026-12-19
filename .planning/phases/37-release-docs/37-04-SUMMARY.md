---
phase: 37-release-docs
plan: 04
subsystem: tddux-coach
tags: [tddux-coach, green-step, kinds, done-checks, pins]
status: complete
requires: [37-01]
provides:
  - tddux-coach walk-through presents a green pick as a named transformation or a named kind
  - tddux-coach green list points to kinds.md and green-done.md
affects: [37-03]
tech-stack:
  added: []
  patterns: [pins seen red before the skill text changes]
key-files:
  created: []
  modified:
    - plugins/tddux/skills/tddux-coach/SKILL.md
    - tools/evals/loop-text.test.ts
decisions:
  - The two pointer bullets go at the end of the green list, kinds.md before green-done.md, the order the green step reads them.
metrics:
  completed: 2026-12-19
  tasks: 1
actuals:
  tokens: 2500
  tasks: 1
  commits: 1
plan_head_before: 7ca0d7461fcbea321fa530e3678fafacb8323a24
plan_head_after: e884a19e2afb7d1aa99a1aa5e6dd833a9825a4e8
---

# Phase 37 Plan 04: Coach green pick and pointers Summary

tddux-coach's guided green now presents the named transformation or the named kind, and its green list points to
the kinds index and the done checks; two pins in loop-text.test.ts hold both and were seen red first.

Task 2 is the orchestrator's: the four reviews have not run.

## BASE

`7ca0d7461fcbea321fa530e3678fafacb8323a24` (the plan was written at 60b3a5a2; 7ca0d746 adds only the plan commit).

## Red run

`node --test tools/evals/loop-text.test.ts` with the two pins added and the coach unchanged: exit 1, tests 250,
pass 248, fail 2. Only the two new tests failed:

- `tddux-coach presents a green pick as the named transformation or the named kind` --
  `AssertionError [ERR_ASSERTION]: Expected values to be strictly equal: 0 !== 1` (actual 0, expected 1)
- `tddux-coach points to kinds.md and green-done.md in its green list` --
  `AssertionError [ERR_ASSERTION]: Expected values to be strictly deep-equal` (actual `[ 0, 0 ]`, expected `[ 1, 1 ]`)

## Commit

- `e884a19e2afb7d1aa99a1aa5e6dd833a9825a4e8` fix(tddux-coach): present a green kind beside a transformation and
  point to the kinds index and done checks

`git diff --stat 7ca0d746..HEAD` lists only `plugins/tddux/skills/tddux-coach/SKILL.md` (12 insertions,
6 deletions: the reflowed Present-the-pick paragraph and two bullets) and `tools/evals/loop-text.test.ts`
(26 insertions). Author and committer: larsbrinknielsen@gmail.com. The staged-diff email scan printed no token.

## Verify results (on e884a19e, run one at a time from the worktree root)

| Command | Result |
|---------|--------|
| `node --test tools/evals/loop-text.test.ts` | exit 0, tests 250, pass 250, fail 0 |
| `node tools/evals/node_modules/typescript/bin/tsc -p tools/evals/tsconfig.json` | exit 0, no output |
| `node --test tools/evals/shipped-contract.test.ts` | exit 0, pass 88, fail 0 |
| `node --test tools/evals/identity.test.ts` | exit 0, pass 53, fail 0 |
| `node --test tools/evals/retired-names.test.ts` | exit 0, pass 1, fail 0 |
| `node --test tools/evals/green-kinds.test.ts` | exit 0, pass 194, fail 0 |
| `node tools/evals/check-skills.ts` | exit 0, `check-skills: OK - 4 skills, 9 example lines, 7 grader definitions` |
| `node tools/evals/check-names.ts` | exit 0, `check-names: OK (4465 files)` |
| `node tools/evals/check-citations.ts` | exit 0, `[OK] no citations in 210 files` |
| `node tools/evals/check-provenance.ts` | exit 0, `[OK] no planning notes in 210 files` |
| `claude plugin validate .` | exit 0, `Validation passed` |

Acceptance checks: `rg -c -F 'named transformation and the smallest'` exits 1; the kinds.md path, the
`${CLAUDE_PLUGIN_ROOT}/references/green-done.md` path and `named kind` each count 1 in the coach; the non-ASCII
scan of the coach and the test exits 1. The coach is 156 lines.

## New coach text and its sources

The green clause of the Present-the-pick paragraph (Guiding without edits):

> for green, the named transformation, or the named kind for a green the transformation list has no
> transformation for, and the smallest change that makes the test pass;

Rests on `plugins/tddux/skills/tddux-green/references/kinds.md` lines 3-4 (the greens the transformation list has
no transformation for), `plugins/tddux/references/green-done.md` lines 93-97 (the move is a transformation's name,
or for a green the transformation list has no transformation for, its kind's move name) and
`plugins/tddux/skills/tddux-green/SKILL.md` lines 45-47 (pick the transformation, or the kind).

The two bullets added at the end of the green list under Explaining:

> - The kind of a green the transformation list has no transformation for, how to recognize it and its
>   move name, and the situations the green step meets that call for a move of their own:
>   `${CLAUDE_PLUGIN_ROOT}/skills/tddux-green/references/kinds.md`

Rests on kinds.md lines 3-4 (Scope: the greens with no transformation, and the situations that call for a move of
their own) and line 9 (the index columns Kind, Recognize by, Move name), and tddux-green SKILL.md lines 438-439.

> - The done checks a green step runs on its change, and the GREEN line that names its move:
>   `${CLAUDE_PLUGIN_ROOT}/references/green-done.md`

Rests on green-done.md lines 3-4 (Scope: the done checks it runs on the change, then the GREEN line) and line 93
(`<move>` names the move), and tddux-green SKILL.md lines 444-446. No done check's wording and no GREEN line
template were copied (shipped-contract.test.ts passes).

## Coach lines that may read stale (for the reviews, not edited)

- `plugins/tddux/skills/tddux-coach/SKILL.md` lines 127-129, "Classify a change before ranking it": it names only
  a transformation (changes behavior, ranked) and a refactoring (structure only); a green kind changes behavior but
  is not on the ranked list, so the two-way split may read incomplete.
- Same file, description lines 6-7: "a question about which test, transformation or refactoring fits the code
  belongs to tddux-red, tddux-green or tddux-refactor" names no kind; a kind question routes the same way, so this
  likely reads fine, listed only for completeness.
- Lines 18 and 133 are 107 characters wide; both were that width at BASE and were not touched.

## Deviations from Plan

- The new test comment wraps over two lines, matching the file's comment width.
- Scratch files went to the long form of the session scratchpad path: the worktree guard refused the 8.3 short
  form for `git diff --output`.
- STATE.md, ROADMAP.md and REQUIREMENTS.md were not updated, per the brief.

Otherwise Task 1 ran as written.

## Known Stubs

None.

## Reviews

Task 2 (orchestrator): all four D-06 reviews passed; full record in `37-04-REVIEW-LOG.md`.

| Review | Verdict | Fixes |
|---|---|---|
| thermos-experimental claude-thermo-nuclear-reviewer | pass | cc72f4f5, 98e49fc4 |
| thermos-experimental claude-thermo-nuclear-code-quality-reviewer | pass | cc72f4f5, 98e49fc4 |
| /lars-review-agent-instructions (behavior, writing) | pass | 9c253d50 (F1); F2, W1 to backlog 999.10 |
| plugin-dev:skill-reviewer | pass | none; S1-S3 recorded with reasons |

Final plugin commit (REL for 37-03, D-12): 9c253d50f097e836fbdf89112f8123ed83bc7dd7. Verify set at that commit:
loop-text 252, check-skills 129, step-skills 10, shipped-contract 88, identity 53 pass; check-skills,
check-citations, check-provenance, check-names OK; tsc 0; `claude plugin validate .` passed.

## Self-Check: PASSED

- FOUND: plugins/tddux/skills/tddux-coach/SKILL.md, tools/evals/loop-text.test.ts
- FOUND: e884a19e (ancestor of HEAD)

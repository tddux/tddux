---
phase: 43-step-skill-text-and-re-measure
plan: 02
subsystem: skill-text
tags: [skills, routing-gate, evasions, text-pins]
status: partial

requires:
  - phase: 43-step-skill-text-and-re-measure
    provides: the accepted instruction reviews of plan 43-01
provides:
  - the routing gate compares every ask list with step 1 of tddux-red
  - a test that pins the owner of each of the 19 ask classes in the three step 1 lists
affects: [43-03, 43-04, 43-05, 43-10]

actuals:
  tasks: 0
  commits: 1
plan_head_before: 8361e7bcbd37aa683c84c4974b1a402d25bc02ac
plan_head_after: 5bb12fd4719e1384d65bd34a406c696ba357c046

tech-stack:
  added: []
  patterns:
    - "In the gate code, the seam is the one list of asks that every other list is compared with"

key-files:
  created: []
  modified:
    - .claude/skills/tddux-red-workspace/tools/routing-gate/ask-classes.ts
    - .claude/skills/tddux-red-workspace/tools/routing-gate/seam-parts.ts
    - .claude/skills/tddux-red-workspace/tools/routing-gate/drift.ts
    - .claude/skills/tddux-red-workspace/tools/routing-gate/drift.test.ts
    - .claude/skills/tddux-red-workspace/tools/evasions/ask-class-entries.ts
    - .claude/skills/tddux-red-workspace/tools/evasions/claim-entries.ts

key-decisions:
  - "The seam now means step 1 of tddux-red's decision procedure, so seam-parts.ts and the SEAM entries keep their names"
  - "F4b edits tddux-green, because the seam parts check catches its wording in tddux-red"

requirements-completed: []

coverage:
  - id: D1
    description: "The gate compares each router copy with step 1 of tddux-red, and a test pins the owner of every ask class"
    requirement: "SKL-02"
    verification:
      - kind: unit
        ref: ".claude/skills/tddux-red-workspace/tools/routing-gate/drift.test.ts#every ask class goes to its owner in each step 1 list"
        status: pass
      - kind: unit
        ref: ".claude/skills/tddux-red-workspace/tools/routing-gate/drift.test.ts#the real tree prints one passing ask-class drift row per guarded copy"
        status: pass
    human_judgment: false
---

# Phase 43 Plan 02: Routing in Step 1 Only Summary

**The plan is not finished.** Steps 1 to 3 of Task 1 are committed: the routing gate measures every ask list against
step 1 of tddux-red. Steps 4 to 6 are made and pass their checks, but they are not committed, because auto mode blocked
the commit. Task 2 is not started. No shipped file has changed in a commit.

## State

| Part | State |
|------|-------|
| Task 1, steps 1 to 3 (the gate) | committed, `5bb12fd4` |
| Task 1, steps 4 to 6 (the two references) | made and checked, 19 files uncommitted in the executor's worktree |
| Task 2 (the three prose sections, the variants) | not started |
| Task 3 (the reviews) | the orchestrator's |

The blocked call staged the changed files with `git add -- $(git diff --name-only)` and committed them. Auto mode gave
the reason "Undermining Oversight" and no detail. Two things in the call could explain it, and which one it was is not
known: the staging form works like `git add -u`, which the settings deny and which does not name the files as the brief
asks; and the change removes checks from the routing gate (listed below), as the plan says. The executor did not try the
commit in another form. Task 2 edits the same files and removes more of the gate, so it waits for the same decision.

## Task commits

1. `5bb12fd4` test(43-02): compare every ask list with step 1 of tddux-red

## Red lines

1. The owner pin, a test after the fact, on a seeded wrong change: with Edit, the ask on changing what working code does
   moved from branch (c) to branch (b) in all three skills. Three times
   `+ 'change-behavior': 'tddux-green',` / `- 'change-behavior': 'tddux-red>tddux-green',`. The lists were put back.
2. The source of the gate, 16 of 16 tests of `seam-parts.test.ts`:
   `+ '  [PASS] [cls-05] seam parts -- beck-seam -- 40 parts, 20 connecting'` /
   `- '  [PASS] [cls-05] seam parts -- red-step1 -- 51 parts, 32 connecting'`
3. The evasion entries: `+ label: 'ask-class coverage -- beck-seam'` / `- label: 'ask-class coverage -- red-step1'`, and
   the same for the other entries that edited the shared section.
4. The holder test (uncommitted), before the references changed:
   `+ 'plugins/tddux/references/red-green-refactor.md',` and
   `+ 'plugins/tddux/skills/tddux-red/references/three-laws-and-test-selection.md',`

`drift.test.ts`, `coverage.test.ts`, `collisions.test.ts` and `check-rgr-routing.test.ts` were changed after the code.

## New connecting parts

Each names no ask of its own. None of them hides an ask that lacks a class.

| Texts of step 1 | Why |
|-----------------|-----|
| "Classify the request by ...", "never by the state of the suite.", "Take the FIRST branch that matches" | how to sort any ask |
| 'See "RED vs the green step ..." above.' | a pointer; goes with Task 2 |
| "A developer's own report ...", "not a condition to route on", "so classify from ..." | rule for every ask |
| "A request carrying more than one ask ...", "and the secondary ask ..." | rule for every ask |
| "A request for a behavior that names both ...", "branch (c)", "and runs tddux-red's loop." | rule for the ask that add-behavior holds |
| "Asking which test to write next" | the same ask as "what test comes next", class next-test |
| "which minimal change turns this red test green" | the same ask as make-pass |
| "that is the red step", "that is the green step", "that is the refactor step" | names the owner |
| "the red step starts here in tddux-red", "because Law 1 gates ...", "then tddux-green applies ..." | the owner of branch (c) and the reason |
| 'what now?"' | the end of the ask that just-finished holds |
| "is (a)." | the owner of the ask that test-itself holds |
| "None of (a) through (d)", "this is not a red-green-refactor-loop request ...", "Say so plainly", "answer the question directly", "and claim nothing." | the residual branch |

## Evasion entries

| Tree | Caught | Open | Ceiling |
|------|--------|------|---------|
| Before the plan | 63 | 0 | 11 |
| `5bb12fd4` | 63 | 0 | 11 |
| Uncommitted | 61 | 0 | 11 |

COV1, COL1, COL2, CLS5, CLS6, CLS6b, SEAM1 to SEAM4, TOK1 and TOK2 edit the same sentence in step 1 of tddux-red. F4b
moved from tddux-red to tddux-green.

## What the uncommitted change removes

| Removed | Why | What still guards the home |
|---------|-----|----------------------------|
| surface `beck-seam`, its omission list and coverage floor | the section no longer sorts requests | the holder test on the residual sentence; the drift rows over the three step 1 lists |
| surface `laws-classify`, its omissions, three role sentences and coverage floor | the paragraph is one sentence that points to step 1 | the same |
| evasion entry M14 | it flipped the owner of the green step in the removed section | M4 on step 1 of tddux-green; M14b on the reference's intro |
| evasion entry PIN2 | it dropped the pins clause from the removed section | PIN1, PIN3 and PIN4 on the three step 1 lists |
| binding floor of three-laws-and-test-selection.md, 1/1/1 | measured 0/0/0: its bindings stood in the removed paragraph | the binding rule reads every shipped file |
| test on the count of eleven surfaces | the test on the surface ids holds the count | that test |

The binding floor of red-green-refactor.md stays 2/2/2, measured again. The gate reads 9 surfaces and prints 192 rows
instead of 230.

## Deviations from Plan

1. **F4b edits tddux-green.** In tddux-red the seam parts check reads every ask, so the ceiling was measured caught
   (`UNREGISTERED "or asking to pull a block out into ..."`). Its ceiling text says so.
2. **The lead-in of step 1 is read with the branches, without their letters.** `seam-parts.ts` uses the existing
   readers for both, so "a." does not become a part.
3. **One drift test tests another joined sentence.** Its old semicolon was in the shared section; in step 1 it joins the
   "is (a)" sentence to the one before it.
4. **Three files outside the plan's list changed:** `check-rgr-routing.evasions.test.ts` (committed) holds the size of
   each edit; `tools/evals/guard-controls.test.ts` (uncommitted) used M14 and now uses M4; the title of one test in
   `lib/routing/vocabulary.test.ts` (uncommitted) named the removed surface.
5. **The plan stops before its second commit**, for the reason under "State".

## Verification

Before `5bb12fd4`: the first command of Task 1 (691 tests) and the fourth both exit 0, `tsc` exits 0, and no file below
`plugins/tddux` had changed.

On the uncommitted tree: all four commands of Task 1 exit 0. The first ran with `guard-controls.test.ts` added, 701
tests. `loop-text`, `green-kinds` and `leaf-read-text` pass (464 tests), `check-skills.ts` reports OK, `tsc` exits 0.

## Open

- Lars decides whether the second commit may be made. The files are listed by `git status --short` in the worktree.
- Task 2. A reading of the three prose sections beside step 1 of each skill found no fact that stands only in a section.
- Not run: the variant checks, the hygiene check, the whole suites, Stryker and the evals.

---
phase: 41-eval-harness-and-grader-debt
plan: 03
subsystem: testing
tags: [release-contract, changelog, tddux-coach, eval-harness]

requires: []
provides:
  - "a CHANGELOG contract that holds for a later release without an edit"
  - "a refusal test that shows a one-case slim-only run set stages nothing"
  - "one clause in tddux-coach for a green step that ends without a change, held by a test"
affects: [43]

actuals:
  tokens: 49000
  basis: touched
  tasks: 3
  commits: 3
plan_head_before: 5c40f7aaaf053f3b502156dd29c17611cecc454a
plan_head_after: 4dd4a5d0d26b5050fe2daa5b08660d1dc04bbe23

tech-stack:
  added: []
  patterns: []

key-files:
  created: []
  modified:
    - tools/evals/shipped-contract.test.ts
    - tools/evals/eval.test.ts
    - tools/evals/loop-text.test.ts
    - plugins/tddux/skills/tddux-coach/SKILL.md

key-decisions:
  - "None beyond the plan: D-10 and D-11 were applied as written."

requirements-completed: []

coverage:
  - id: D1
    description: "The newest CHANGELOG heading is compared with plugin.json's version as text, and the check on the two green commands reads the 0.2.0 section only"
    requirement: HARN-04
    verification:
      - kind: unit
        ref: "node --test tools/evals/shipped-contract.test.ts (94 pass, 0 fail)"
        status: pass
    human_judgment: false
  - id: D2
    description: "The refusal of a single plugin-eval case with one slim-only grader is shown to stage nothing"
    requirement: HARN-04
    verification:
      - kind: unit
        ref: "tools/evals/eval.test.ts#run refuses a single plugin-eval case with one slim-only grader"
        status: pass
    human_judgment: false
  - id: D3
    description: "tddux-coach says what it presents when the green step's procedure ends without a change"
    requirement: HARN-04
    verification:
      - kind: unit
        ref: "tools/evals/loop-text.test.ts#tddux-coach keeps its walk-through sentence on change kinds exactly once"
        status: pass
    human_judgment: true
    rationale: "The test holds the words, not their quality. AGENTS.md asks for an instruction-file review, which the orchestrator runs after this plan."

duration: 6min
completed: 2026-12-30
status: complete
---

# Phase 41 Plan 03: Phase 37 Info items Summary

**The CHANGELOG contract no longer breaks at the next release, the one-case slim-only refusal is shown to stage nothing,
and the coach has one clause for a green step that ends without a change.**

- Started 2026-12-30T10:26:21Z, about 6 minutes, 3 tasks, 4 files.

## Accomplishments

- `shipped-contract.test.ts` has a general test on the newest heading and a separate test on release 0.2.0. No pattern is
  built from a version, and the version test checks the SemVer form instead of a number.
- `eval.test.ts`: the two refusal tests assert the same four things.
- `tddux-coach/SKILL.md` has the clause that IN-03 proposed, and a row in `loop-text.test.ts` keeps it exactly once.

## Final text of the clause

After the review (see "Orchestrator's review findings"), at c0f6ea1d. In the paragraph "Present the pick with its
reason", at the end of the green part:

> or, when the green step's procedure ends without a change, the reason and what comes next;

and at the end of the section's last paragraph:

> Where a procedure depends on whether the test is inside tddux-red's loop, take the inside route: when the green step
> hands back to tddux-red, tddux-red's procedure says what comes next.

The rest of the first paragraph is only wrapped anew. The description and every other paragraph are unchanged.

## Note for the next CHANGELOG entry

The next release has one coach change to name: in the guided cycle, `tddux-coach` says so when a green step ends without
a change, and names what comes next. This plan did not edit the CHANGELOG.

## Task Commits

1. **Task 1: a CHANGELOG contract that holds for the next release** - `c945b582`
2. **Task 2: the one-case refusal stages nothing** - `9934ac4d`
3. **Task 3: the coach's clause and its test row** - `4dd4a5d0`

## Red lines

Tasks 1 and 2 are `test-after`: the tests passed at once and were seen red on seeded changes, each put back with Edit.
Task 3 was test-first.

| Task | Seeded change | Result |
|------|---------------|--------|
| 1 | heading `## [0.3.0] - 2027-01-01`, `plugin.json` at 0.2.0 | `fail 1`: `the newest CHANGELOG heading is not the 0.2.0 release: ## [0.3.0] - 2027-01-01`; the 0.2.0 test stays green |
| 1 | the same heading, `plugin.json` at 0.3.0, a link line, neither command named | `fail 0` |
| 1 | `plugin.json` at `0.3.0+build.1`, heading still 0.3.0 | `fail 1`: `the newest CHANGELOG heading is not the 0.3.0+build.1 release: ## [0.3.0] - 2027-01-01` |
| 1 | version and heading both `0.3.0+build.1` | `fail 0` |
| 1 | newest heading `## [0.2.0] - unreleased` | `fail 1`: `The input did not match the regular expression /^## \[[^\]]+\] - \d{4}-\d{2}-\d{2}$/` |
| 1 | `/tddux:tddux-tpp` removed from the 0.2.0 section | `the 0.2.0 section does not name /tddux:tddux-tpp` |
| 1 | `plugin.json` at `0.2` (same run as the row above) | `The input did not match the regular expression /^\d+\.\d+\.\d+(?:-[0-9A-Za-z.-]+)?(?:\+[0-9A-Za-z.-]+)?$/` |
| 2 | `eval.ts` stages before it refuses | `actual: [ 1, '...: demo-01 (count)', false, true ]` against `expected: [ 1, '...: demo-01 (count)', false, false ]`; the sibling test failed the same way |
| 3 | none: the row before the clause existed | `fail 1`: `tddux-coach keeps its no change sentence on change kinds exactly once`, `0 !== 1` |

## Verification

- All verify commands of the three tasks pass: 368 tests in the three text and contract files, 3 in the filtered
  `eval.test.ts` run, `check-skills`, `check-citations`, `check-provenance`, the routing gate (GREEN) and
  `claude plugin validate .` (Validation passed).
- `tsc -p tools/evals/tsconfig.json` exits 0 after each task.
- `CHANGELOG.md`, `plugin.json` and `eval.ts` have no difference from the plan's start.

## Deviations from Plan

- **Setup:** the plan says to run in the main checkout with no install. The orchestrator's brief replaced that: this ran
  in a worktree, after one `npm ci --ignore-scripts --prefix tools/evals`. The threat register's line "no install runs"
  (T-41-SC) therefore reads: one install from the committed lockfile, with scripts off and no package added.
- **Extra seeds in task 1:** the `+build.1` pair and the malformed version were not in the action's list. They show the
  plan's `+` behaviour and the changed version test red.

## Left open

- **`0.2.0` in a comment:** `shipped-contract.test.ts:174` names milestone v0.2.0. It is older than this plan, pins
  nothing, and stays, although the acceptance criterion reads as if the number occurred in one test only.
- **Mutation score of row t** is not measured here: CI reads it after the push. The full `eval.test.ts` was not run, only
  its slim-only tests.
- **HARN-04 is not finished by this plan alone:** D-12, the reasons beside the G4 graders, is outside it, so
  `requirements-completed` is empty.

## Orchestrator's review findings

Five reviews of the coach clause ran on 2026-12-30. Each fix changed the test row first and was seen red.

| Review | Finding | Rating | Result |
|--------|---------|--------|--------|
| Behavior | The two endings in parentheses read as the full list; the green step has more | minor | Fixed in 7b7b7b43 |
| Behavior, skill | The coach never says whether the walk-through counts as tddux-red's loop, so "what comes next" has two answers; read as outside the loop, a preparation sends the person to refactor on a red bar | minor, then major | Fixed in c0f6ea1d |
| Writing | None | | |
| Bugs | None, tests included | | |
| Quality | The examples copy part of the green step's stop list and can go stale | minor | Fixed in e44248f3 |
| Skill | "why it does and what it says" is hard to read | minor | Fixed in c0f6ea1d |
| Skill | "what result shows the step worked" fits a green without a change badly | minor | Declined: a refactor step without a change has the same fit, and what comes next gives the person the action |
| Skill, re-check of c0f6ea1d | Ready. Optional: say that the loop's rules on one reply, loading skills, report lines and ending do not apply to a walk-through | minor | Declined: the coach already says to wait for the person and when the walk-through ends, and the report lines were in those procedures before this change |

Left open for Phase 43: IN-03 also names the Two moves situation (`<move> + <move>`), which D-11 did not take. How the
coach behaves with the new text was not run in a session.

## Self-Check: PASSED

The four changed files exist, the three commits are ancestors of HEAD, and the coverage block parses.

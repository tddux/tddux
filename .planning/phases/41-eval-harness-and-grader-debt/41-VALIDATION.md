---
phase: "41"
slug: "eval-harness-and-grader-debt"
# status lifecycle: draft (seeded by plan-phase) -> validated (set by validate-phase)
status: validated
nyquist_compliant: true
wave_0_complete: true
created: "2026-12-30"
---

# Phase 41: validation strategy

## Test infrastructure

| Property | Value |
|----------|-------|
| **Framework** | `node:test` with `@muirjs/madrox-node-test` 0.0.2 |
| **Config file** | `tools/evals/package.json` and `.claude/skills/tddux-red-workspace/package.json`, each with a `check` script |
| **Quick run command** | `node --test <the changed test files>` |
| **Full suite command** | both `check` scripts, in CI after a push |
| **Estimated runtime** | seconds for one test file; the full suites run in CI |

## Sampling rate

- **After every task commit:** the changed test files, and `node tools/evals/check-cases.ts` when a grader file changed
- **After every plan wave:** push, then both `check` scripts and the mutation rows in CI
- **Before the phase is verified:** CI green, and every mutation row of the changed files at 100
- **Longest wait for feedback on a task:** 60 seconds

## Requirement verification map

A task id is the plan and the number of its task: `41-02 T1` is task 1 of `41-02-PLAN.md`. Status is from the
audit of 2026-12-31.

| Requirement | Task | Secure behavior | Test type | Automated command | Status |
|-------------|------|-----------------|-----------|-------------------|--------|
| HARN-01 | 41-02 T1 | N/A | unit | `node --test tools/evals/grade.test.ts tools/evals/check-cases.test.ts` | covered |
| HARN-01 | 41-01 T2 | N/A | unit | `node --test tools/evals/aggregate-spend.test.ts` | covered |
| HARN-01 | 41-01 T1 | N/A | check | a tracked-file search for the three removed module names under `tools/evals` and `.github` finds nothing | covered |
| HARN-01 | 41-07 T2 (lint) | N/A | unit | `node --test tools/evals/grade.test.ts tools/evals/check-cases.test.ts` | covered |
| HARN-02 | 41-04 T1, T2, T3 | N/A | unit | `node --test .claude/skills/tddux-red-workspace/tools/evasions/*.test.ts .claude/skills/tddux-red-workspace/tools/loop-table/*.test.ts` | covered |
| HARN-03 | 41-02 T2, T3 | a deleted or rewritten test cannot pass substance | unit | `node --test tools/evals/check-cases.test.ts tools/evals/grade.test.ts tools/evals/integrity.test.ts` | covered; the held-out grader's sentence is a search only |
| HARN-03 | 41-01 T3 | N/A | unit | `node --test tools/evals/plugin-eval.test.ts tools/evals/dry-run.test.ts` | covered |
| HARN-04 | 41-03 T1, T2 | N/A | unit | `node --test tools/evals/shipped-contract.test.ts tools/evals/eval.test.ts` | covered |
| HARN-04 | 41-03 T3 | N/A | unit | `node --test tools/evals/loop-text.test.ts` | covered |
| HARN-04 | 41-02 T3 | N/A | check | `node tools/evals/check-cases.ts`; the text itself is read in review | covered; F6 and W2 deferred to Phase 42, part of IN-03 to Phase 43 |
| UNDO-01 | 41-06 T1 | an unread result says "not checked", never "match"; no file a transcript names is opened | unit | `node --test tools/evals/undos.test.ts tools/evals/trace.test.ts` | covered |
| UNDO-01 | 41-06 T2, 41-07 T1 | N/A | unit | `node --test tools/evals/undos.test.ts tools/evals/trace.test.ts tools/evals/aggregate-spend.test.ts` | covered, within the six accepted limits, see "Open" |
| UNDO-02 | 41-06 T3, 41-07 T2 | N/A | unit | `node --test tools/evals/aggregate.test.ts tools/evals/aggregate-spend.test.ts tools/evals/regrade.test.ts tools/evals/slim.test.ts` | covered |
| REG-01 | 41-05 T1, T2, T3 | N/A | evasion | `node .claude/skills/tddux-red-workspace/tools/check-rgr-routing.evasions.ts` | covered, with the recorded ceiling SEAM3 |
| REG-01 | 41-07 T3 | N/A | unit, evasion | `node --test .claude/skills/tddux-red-workspace/tools/routing-gate/seam-parts.test.ts .claude/skills/tddux-red-workspace/tools/evasions/ask-class-entries.test.ts` and the evasion suite | covered |
| all (D-20) | 41-01 T1 to T3, 41-05 T2, 41-06 T1 | N/A | unit | `node --test tools/evals/mutation-rows.test.ts .claude/skills/tddux-red-workspace/tools/workspace-layout.test.ts` | covered |

## Wave 0 requirements

- [x] `tools/evals/undos.test.ts` and `tools/evals/undos.fixtures.ts` (41-06 T1)
- [x] one integrity folder with a changed snapshot for `apply-loop-prep-catalog` (41-02 T3): `loop-prep-snapshot-rewritten`
- [x] grader fixtures for a `min` of 4, 5 and 7 (41-02 T2), and for the path key (41-02 T3)
- [x] evasion entries on the seam (41-05 T3)

## Open: nothing for validation

The undo rule's limits are decided. Lars answered "1: OK" to Claude's recommendation to accept the six limits listed
above `takesBack` in `tools/evals/undos.ts`; the overrides in 41-VERIFICATION.md record it. An accepted limit is no
behavior to test. The report legend names the limits, and `aggregate-spend.test.ts` holds its text.

Note by Claude, 2026-12-31: Lars has since given the sign-off that this section, the manual-only table and the approval
line call pending ("1. Sign-off for plan 41-06: OK"; see 41-VERIFICATION.md). At the audit it read:
One sign-off is still Lars's and is not given: that plan 41-06 changed nothing a slim session sees (see the manual-only
table below, and "Human Verification Required" in 41-VERIFICATION.md).

## Manual-only verifications

| Behavior | Requirement | Why manual | Instructions |
|----------|-------------|------------|--------------|
| The coach's clause for a green step without a change | HARN-04 | shipped instruction text; the test holds the sentence, not its effect | the instruction-file review of AGENTS.md |
| The undo replay on a real run | UNDO-01 | no recorded transcript exists on this machine | read the first slim run of Phase 42 or 43 by hand and compare |
| Plan 41-06 added no hook to slim runs | UNDO-01 | judgment-tier prohibition; `slim.test.ts` compares the whole `slimArgs` result, the rest is a reading of the diff | read the `tools/evals/slim.ts` diff; Lars has not signed it off |

## Sign-off

- [x] every task has an automated check or a Wave 0 dependency
- [x] no three tasks in a row without an automated check
- [x] no watch-mode flags
- [x] `nyquist_compliant: true` set in the frontmatter

**Approval:** validation passed, 2026-12-31. This is not the sign-off of the plan 41-06 prohibition, which is pending.

## Validation audit 2026-12-30

| Metric | Count |
|--------|-------|
| Requirements covered / partial / missing | 6 / 1 / 0 |
| Tasks covered / partial / missing (21 tasks) | 19 / 2 / 0 |
| Gaps found | 2 |
| Resolved | 1 |
| Open, waits for Lars | 1 |

- Resolved: the 41-06 prohibition "MUST NOT open a file that a transcript names" had no test aimed at it. Added to
  `tools/evals/undos.test.ts`. Against an in-memory mutant of `trace.ts` that reads the named file when it exists,
  that test alone fails (80 pass, 1 fails).
- Open: the undo rule's limits (41-06 T2, 41-07 T1).
- Run: every test file named above and its neighbors, one at a time, all exit 0; the case, skill, citation and
  provenance checks, the routing gate, the evasion suite (63 CAUGHT, 0 OPEN, 11 CEILING), the loop table,
  `claude plugin validate .`, and the `tools/evals` type check.
- CI on 7f65ecdd when audited: Names check and Evals check succeeded; Evals mutation and Workspace mutation in
  progress. So the mutation claim of 41-07 (every survivor killed or gone) is not confirmed. HEAD a7340d13 changes
  `undos.ts`, `aggregate.ts` and `aggregate-spend.test.ts` after that commit.
- Not run: Stryker, the whole `check` scripts, the red workspace's type check.

## Validation audit 2026-12-31

| Metric | Count |
|--------|-------|
| Requirements covered / partial / missing | 7 / 0 / 0 |
| Tasks covered / partial / missing (21 tasks) | 21 / 0 / 0 |
| Gaps found | 0 new |
| Resolved since the last audit | 1 (the undo rule's limits, accepted by Lars) |

- UNDO-01 is covered. Behavior inside the limits has tests: complete, incomplete and "not checked" verdicts and inexact
  put-backs in `undos.test.ts`, and the report's rows for incomplete undos in `aggregate-spend.test.ts`. The tests use
  fixtures only; the reading of a real run stays in the manual-only table.
- No test added.
- Run locally: `node --test tools/evals/undos.test.ts tools/evals/trace.test.ts` (116 pass, 0 fail) and
  `node --test tools/evals/aggregate-spend.test.ts` (27 pass, 0 fail).
- CI on 416e7191: Evals check (52806999523), Evals mutation (52806999652), Workspace mutation (52806999475), Guards
  mutation (52806999732) and Names check (52806999547) all succeeded. `git diff 416e7191 HEAD` shows no change outside
  `.planning`. This settles the mutation claim the last audit left open.
- The other rows rest on the last audit's local runs, the third verification and CI; they were not run again here.
- Not run: Stryker, the whole `check` scripts, the type checks, any paid session.

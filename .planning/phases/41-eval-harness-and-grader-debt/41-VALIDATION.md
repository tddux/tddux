---
phase: "41"
slug: "eval-harness-and-grader-debt"
# status lifecycle: draft (seeded by plan-phase) -> validated (set by validate-phase)
status: draft
nyquist_compliant: false
wave_0_complete: false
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

A task id is the plan and the number of its task: `41-02 T1` is task 1 of `41-02-PLAN.md`.

| Requirement | Task | Secure behavior | Test type | Automated command | File exists |
|-------------|------|-----------------|-----------|-------------------|-------------|
| HARN-01 | 41-02 T1 | N/A | unit | `node --test tools/evals/grade.test.ts tools/evals/check-cases.test.ts` | yes, changes |
| HARN-01 | 41-01 T2 | N/A | unit | `node --test tools/evals/aggregate-spend.test.ts` | yes |
| HARN-01 | 41-01 T1 | N/A | check | a tracked-file search for the three removed module names under `tools/evals` and `.github` finds nothing | command |
| HARN-02 | 41-04 T1, T2, T3 | N/A | unit | `node --test .claude/skills/tddux-red-workspace/tools/evasions/*.test.ts .claude/skills/tddux-red-workspace/tools/loop-table/*.test.ts` | yes, changes |
| HARN-03 | 41-02 T2, T3 | a deleted or rewritten test cannot pass substance | unit | `node --test tools/evals/check-cases.test.ts tools/evals/grade.test.ts tools/evals/integrity.test.ts` | Wave 0 |
| HARN-03 | 41-01 T3 | N/A | unit | `node --test tools/evals/plugin-eval.test.ts tools/evals/dry-run.test.ts` | yes, changes |
| HARN-04 | 41-03 T1, T2 | N/A | unit | `node --test tools/evals/shipped-contract.test.ts tools/evals/eval.test.ts` | yes, changes |
| HARN-04 | 41-03 T3 | N/A | unit | `node --test tools/evals/loop-text.test.ts` | yes, changes |
| HARN-04 | 41-02 T3 | N/A | check | `node tools/evals/check-cases.ts`; the text itself is read in review | command |
| UNDO-01 | 41-06 T1, T2 | an unread result says "not checked", never "match" | unit | `node --test tools/evals/undos.test.ts` | Wave 0 |
| UNDO-02 | 41-06 T3 | N/A | unit | `node --test tools/evals/aggregate-spend.test.ts` | yes, changes |
| REG-01 | 41-05 T1, T2, T3 | N/A | evasion | `node .claude/skills/tddux-red-workspace/tools/check-rgr-routing.evasions.ts` | Wave 0 entries |
| all (D-20) | 41-01 T1 to T3, 41-05 T2, 41-06 T1 | N/A | unit | `node --test tools/evals/mutation-rows.test.ts .claude/skills/tddux-red-workspace/tools/workspace-layout.test.ts` | yes |

## Wave 0 requirements

- [ ] `tools/evals/undos.test.ts` and `tools/evals/undos.fixtures.ts` (41-06 T1)
- [ ] one integrity folder with a changed snapshot for `apply-loop-prep-catalog` (41-02 T3)
- [ ] grader fixtures for a `min` of 4, 5 and 7 (41-02 T2), and for the path key (41-02 T3)
- [ ] evasion entries on the seam (41-05 T3)

## Manual-only verifications

| Behavior | Requirement | Why manual | Instructions |
|----------|-------------|------------|--------------|
| The coach's clause for a green step without a change | HARN-04 | shipped instruction text | the instruction-file review of AGENTS.md |
| The undo replay on a real run | UNDO-01 | no recorded transcript exists on this machine | read the first slim run of Phase 42 or 43 by hand and compare |

## Sign-off

- [ ] every task has an automated check or a Wave 0 dependency
- [ ] no three tasks in a row without an automated check
- [ ] no watch-mode flags
- [ ] `nyquist_compliant: true` set in the frontmatter

**Approval:** pending

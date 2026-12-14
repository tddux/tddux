---
phase: "31"
slug: "fold-rename"
# status lifecycle: draft (seeded by plan-phase) -> validated (set by validate-phase)
status: draft
nyquist_compliant: false
wave_0_complete: false
created: "2026-12-14"
---

# Phase 31 - Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | node:test (Node v26) with `@muirjs/madrox-node-test` |
| **Config file** | `tools/evals/package.json`, `.claude/skills/tddux-red-workspace/package.json`, `.claude/skills/tddux-refactor-workspace/package.json` (`check` scripts) |
| **Quick run command** | `node .claude/skills/tddux-red-workspace/tools/check-rgr-routing.ts && node tools/evals/check-skills.ts && node tools/evals/check-cases.ts && node --test tools/evals/identity.test.ts` |
| **Full suite command** | `npm --prefix .claude/skills/tddux-red-workspace run check`, `npm --prefix .claude/skills/tddux-refactor-workspace run check`, and `npm --prefix tools/evals run check` (heavy lock, or CI) |
| **Estimated runtime** | quick about 30 seconds; full workspace checks a few minutes each |

---

## Sampling Rate

- **After every task commit:** the quick run command plus the workspace check the task touched
- **After every plan wave:** all three full checks, then the CI checks after push
- **Before verification:** full suites green, gate 229 rows 0 FAIL, evasions 56 caught / 0 open / 11 ceiling, parity CLI 0 differences
- **Max feedback latency:** about 60 seconds for the quick command

---

## Per-Task Verification Map

Filled by the planner per task; the requirement-to-command map is in 31-RESEARCH.md "Validation Architecture".

| Requirement | Behavior | Test Type | Automated Command | File Exists |
|-------------|----------|-----------|-------------------|-------------|
| GRN-01 | gate passes on the renamed text | integration | `node .claude/skills/tddux-red-workspace/tools/check-rgr-routing.ts`; evasion suite | yes |
| GRN-01 | skill lists match the folders both ways | unit | `node --test tools/evals/step-skills.test.ts`; `node tools/evals/check-skills.ts`; hygiene check | yes |
| GRN-02 | parity with tddux@0.1.1 | unit + CLI | `node --test tools/evals/<parity>.test.ts`; `node tools/evals/<parity>.ts` | no, Wave 0 |
| SPLIT-03 | descriptions under 1,536, green named in exclusions | unit | `node tools/evals/check-skills.ts`; gate description rows | yes |
| SPLIT-03 | READMEs and CHANGELOG name exactly the folders | unit | `node --test tools/evals/identity.test.ts` | yes |
| D-17 | recorded run sets of every era plan with their spellings | unit | `node --test tools/evals/check-names.test.ts tools/evals/run-set.test.ts` | new legs, Wave 0 |
| D-21 | apply suite pins move only by the slug | unit | `node --test tools/evals/apply-suites.test.ts` | new test |
| EVAL-03 | run set plans the counted runs (unmetered) | unit | a count over the committed run set | prepare only |

---

## Wave 0 Requirements

- [ ] `tools/evals/<parity>.test.ts` -- GRN-02, fixtures in a temporary git repo
- [ ] generation legs in `check-names.test.ts` and `run-set.test.ts` -- D-17
- [ ] the reverse-map hash test in `apply-suites.test.ts` -- D-21

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| doing and apply suites at or above the baseline | EVAL-03 | metered; needs Lars's yes on run count and cost | run the prepared run set on both models after the yes |

---

## Validation Sign-Off

- [ ] All tasks have `<automated>` verify or Wave 0 dependencies
- [ ] Sampling continuity: no 3 consecutive tasks without automated verify
- [ ] Wave 0 covers all MISSING references
- [ ] No watch-mode flags
- [ ] Feedback latency < 60s
- [ ] `nyquist_compliant: true` set in frontmatter

**Approval:** pending

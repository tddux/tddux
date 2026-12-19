---
phase: "37"
slug: "release-docs"
# status lifecycle: draft (seeded by plan-phase) -> validated (set by validate-phase section 6)
status: draft
nyquist_compliant: false
wave_0_complete: false
created: "2026-12-19"
---

# Phase 37 -- Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | node:test (Node.js v26.13.0) with TypeScript type stripping, in `tools/evals` |
| **Config file** | `tools/evals/package.json` (`check` script), `tools/evals/tsconfig.json` |
| **Quick run command** | from `tools/evals`: `node --test identity.test.ts shipped-contract.test.ts retired-names.test.ts`, then `node check-names.ts`, `node check-citations.ts`, `node check-provenance.ts` |
| **Full suite command** | `npm run check` in `tools/evals`, in CI (`evals-check.yml`) after push |
| **Estimated runtime** | quick: about 2 seconds; full: minutes in CI |

---

## Sampling Rate

- **After every task commit:** the quick run command, plus `claude plugin validate .` when a manifest changed
- **After every plan wave:** push and read the CI result of the full check
- **Before `/gsd-verify-work`:** CI green on the pushed branch; EVAL-03 FINDINGS comparison table complete
- **Max feedback latency:** 60 seconds locally

---

## Per-Task Verification Map

Filled by the planner per task (requirement to test map in 37-RESEARCH.md, Validation Architecture).

| Requirement | Behavior | Test Type | Automated Command | File Exists | Status |
|-------------|----------|-----------|-------------------|-------------|--------|
| DOC-01 | plugin.json version is 0.2.0, marketplace has none | unit | `node --test shipped-contract.test.ts` (pin changed to 0.2.0 first, red before the bump) | yes | pending |
| DOC-01 | READMEs and manifests name exactly the skill folders, no old slug | unit | `node --test identity.test.ts` | yes | pending |
| DOC-01 | no retired name under plugins/tddux | unit | `node --test retired-names.test.ts` | yes | pending |
| DOC-01 | CHANGELOG 0.2.0 heading equals plugin.json version and names the removed and new commands | unit | new test (Wave 0, optional) | no | pending |
| DOC-01 | plugin text cites no source, carries no planning ids | checker | `node check-citations.ts`, `node check-provenance.ts` | yes | pending |
| DOC-01 | manifests valid | smoke | `claude plugin validate .` | yes | pending |
| DOC-01 | user-scope list holds no absolute home path | scan | `rg -i 'users.lars'` over the list exits 1, with a positive control | manual + scan | pending |
| EVAL-03 | run set plans the count Lars approves | probe | `planRuns` probe prints the count | Wave 0 (scratch) | pending |
| EVAL-03 | harness path works for both refs at zero cost | dry run | stub dry run, then `aggregate --allow-stub` with no `partial:` line | Wave 0 | pending |
| EVAL-03 | release rows not outside below 0.1.1 | manual table | `node tools/evals/eval.ts aggregate <run set>`, then the FINDINGS comparison table | after the paid run | pending |

*Status: pending / green / red / flaky*

---

## Wave 0 Requirements

- [ ] Version-pin edit in `shipped-contract.test.ts` (red before the bump)
- [ ] Optional: CHANGELOG heading version equals plugin.json version, section names both commands
- [ ] EVAL-03 scratch probe for the count and the stub dry run (zero cost)

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| CHANGELOG bullets match the shipped skill text | DOC-01 | judgment against green-done.md, seam-order.md, SKILL.md | read each bullet against the shipped text (37-RESEARCH.md stale list) |
| Lars's yes on the exact EVAL-03 count and cost | EVAL-03 | human gate | FINDINGS.md quotes his words before the first part |
| Release rows at or above 0.1.1 | EVAL-03 | needs a metered run | FINDINGS comparison table under the pass rule |
| User-scope list complete | DOC-01 | files outside the repo | rg over `~/.claude/` with a positive control, recorded in the list |

---

## Validation Sign-Off

- [ ] All tasks have `<automated>` verify or Wave 0 dependencies
- [ ] Sampling continuity: no 3 consecutive tasks without automated verify
- [ ] Wave 0 covers all MISSING references
- [ ] No watch-mode flags
- [ ] Feedback latency < 60s
- [ ] `nyquist_compliant: true` set in frontmatter

**Approval:** pending

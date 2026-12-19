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

| Task | Requirement | Behavior | Test Type | Automated Command (from the repo root) | File Exists | Status |
|------|-------------|----------|-----------|----------------------------------------|-------------|--------|
| 37-01 T1 | DOC-01 | plugin.json version is 0.2.0, marketplace has none | unit | `node --test tools/evals/shipped-contract.test.ts` (pin changed to 0.2.0 first, red before the bump) | yes | pending |
| 37-01 T1 | DOC-01 | newest CHANGELOG release heading equals plugin.json's version, names the removed and new commands, has the v0.2.0 tag link | unit | `node --test tools/evals/shipped-contract.test.ts` (new test, red before the CHANGELOG edit) | written in T1 | pending |
| 37-01 T1-T3 | DOC-01 | READMEs, manifests and CHANGELOG name exactly the skill folders, no old slug in READMEs or manifests | unit | `node --test tools/evals/identity.test.ts` | yes | pending |
| 37-01 T3 | DOC-01 | no retired name under plugins/tddux | unit | `node --test tools/evals/retired-names.test.ts` | yes | pending |
| 37-01 T3 | DOC-01 | plugin text cites no source, carries no planning ids | checker | `node tools/evals/check-citations.ts`, `node tools/evals/check-provenance.ts` | yes | pending |
| 37-01 T1, T3 | DOC-01 | manifests valid | smoke | `claude plugin validate .` | yes | pending |
| 37-01 T2 | DOC-01 | CHANGELOG bullets match the shipped text | manual + gates | per-bullet citation table in 37-01-SUMMARY.md; `rg -c` gates on the seven fixes | n/a | pending |
| 37-02 T1 | DOC-01 | user-scope search works and the list holds no home path or email | scan | `bash D:/tmp/gsd-37-02/search.sh` (both controls hit, exit 0); home-path and email `rg` over the list exit 1 | written in T1 | pending |
| 37-02 T2 | DOC-01 | no user-scope file edited (SC3) | hash | `sha256sum -c --quiet D:/tmp/gsd-37-02/hashes-before.txt` | written in T1 | pending |
| 37-03 T1 | EVAL-03 | run set plans 52 runs for (a') | probe | `planRuns` scratch probe prints 52 | scratch | pending |
| 37-03 T1 | EVAL-03 | harness path works for both refs at zero cost | dry run | stub `eval.ts run` on a scratch copy, then `node tools/evals/eval.ts aggregate D:/tmp/slim-claude-p/release-37-dry/release-37-dry --allow-stub`, no `partial:` line | n/a | pending |
| 37-03 T2 | EVAL-03 | Lars's yes on the exact count and cost | human gate | blocking checkpoint; FINDINGS.md `## Ruling` quotes him | n/a | pending |
| 37-03 T3 | EVAL-03 | release rows not outside below 0.1.1 | manual table | `node tools/evals/eval.ts aggregate evals/results/release-37`, then the FINDINGS comparison table | after the paid run | pending |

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

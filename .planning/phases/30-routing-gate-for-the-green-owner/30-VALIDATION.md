---
phase: "30"
slug: "routing-gate-for-the-green-owner"
status: validated
nyquist_compliant: true
wave_0_complete: true
created: "2026-12-14"
audited_at: "f67de911"
---

# Phase 30 -- Validation Strategy

> Per-phase validation contract. Audited after execution and the wave 5 review fixes, at HEAD f67de911.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | node:test (Node.js type stripping, erasable TypeScript) |
| **Config file** | none; tests sit beside their sources as `*.test.ts`, listed in each workspace `package.json` `check` script |
| **Quick run command** | `node --test <changed *.test.ts>` |
| **Full suite command** | see "Phase test set" below, plus the four gate scripts |
| **Estimated runtime** | ~30 seconds (test set), ~60 seconds (evasion suite) |

Phase test set (W = `.claude/skills/tddux-red-workspace/tools`):

```
node --test W/routing-gate/*.test.ts W/lib/routing/*.test.ts W/evasions/*.test.ts \
  W/check-rgr-routing.test.ts W/check-rgr-routing.evasions.test.ts W/workspace-layout.test.ts \
  tools/evals/step-skills.test.ts tools/evals/check-skills.test.ts tools/evals/guard-controls.test.ts \
  .claude/skills/tddux-refactor-workspace/tools/check-hygiene.test.ts
node W/check-rgr-routing.ts
node W/check-rgr-routing.evasions.ts
node tools/evals/check-skills.ts
node .claude/skills/tddux-refactor-workspace/tools/check-hygiene.ts
```

Measured at f67de911: test set exit 0, tests 694, pass 694, fail 0; routing gate exit 0, RGR-ROUTING GREEN; evasion
suite exit 0, `56 CAUGHT, 0 OPEN, 11 unclosable CEILING, 0 unexplained`, final gate after restores exit 0;
check-skills exit 0 (`OK - 4 skills`); hygiene exit 0 (200 / 197 files); `git diff --quiet 06a5f9b6..HEAD --
plugins/tddux` exit 0.

---

## Sampling Rate

- **After every task commit:** the changed module's `*.test.ts`
- **After every plan wave:** the phase test set and the four gate scripts
- **Before `/gsd-verify-work`:** all of the above green
- **Max feedback latency:** ~90 seconds

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Threat Ref | Secure Behavior | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|------------|-----------------|-----------|-------------------|-------------|--------|
| 30-01 | 01 | 1 | GATE-02 (skillNames both ways) | N/A | N/A | unit + evasion | `node --test tools/evals/step-skills.test.ts W/routing-gate/skill-list.test.ts`; evasions DIR1, DIR2 | yes | green |
| 30-02 | 02 | 2 | GATE-02 (doingSkills, hygiene trees both ways, one exemption list) | N/A | email allowlist and ASCII scans reach every skill tree | unit | `node --test tools/evals/check-skills.test.ts tools/evals/guard-controls.test.ts .claude/skills/tddux-refactor-workspace/tools/check-hygiene.test.ts` | yes | green |
| 30-03 | 03 | 2 | GATE-03 (allowed edges, hand-back phrase, floors) | N/A | N/A | unit + evasion | `node --test W/routing-gate/handoffs.test.ts`; evasions EDG1, EDG2, M11d | yes | green |
| 30-04 | 04 | 3 | GATE-01 (IR-13 reverse coverage, token collisions) | N/A | N/A | unit + evasion | `node --test W/routing-gate/coverage.test.ts W/routing-gate/collisions.test.ts W/routing-gate/ask-classes.test.ts W/lib/routing/*.test.ts`; evasions COV1, COV2, CLS6, CLS7, M16b, COL1 | yes | green |
| 30-05 | 05 | 4 | GATE-04 (evasion entries for every new rule) | N/A | N/A | evasion suite | `node W/check-rgr-routing.evasions.ts` (56 caught, 0 open, 0 unexplained) | yes | green |
| 30-05 | 05 | 4 | GATE-04 (mutation 100 in CI) | N/A | N/A | mutation (CI) | Workspace mutation 49230705884, Evals mutation 49230710204 on f67de911 | n/a | CI-pending |
| all | - | - | R6 no shipped text change | N/A | N/A | smoke | `git diff --quiet 06a5f9b6..HEAD -- plugins/tddux`; `node W/check-rgr-routing.ts` | n/a | green |

SPEC acceptance criteria 1-8, 10 and 11 map to the rows above and are green; criterion 9 (CI mutation 100) is
CI-pending. The narrowings N1-N6 in 30-VERIFICATION.md are recorded decisions or ceilings, not test gaps.

---

## Wave 0 Requirements

Existing infrastructure covers all phase requirements. The audit found no MISSING or PARTIAL behaviour, so it added
no test files.

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Changed gate files score mutation 100 | GATE-04, SPEC AC 9 | Stryker is heavy-lock work, measured in CI; runs were queued / in progress at audit time | `gh run view 49230705884` and `gh run view 49230710204`: every changed-file row must report score 100 and break 100 |

---

## Validation Sign-Off

- [x] All tasks have automated verify
- [x] Sampling continuity: no 3 consecutive tasks without automated verify
- [x] Wave 0 covers all MISSING references (none)
- [x] No watch-mode flags
- [x] Feedback latency < 90s
- [x] `nyquist_compliant: true` set in frontmatter

**Approval:** approved 2026-12-14, with the CI mutation row pending

## Validation Audit 2026-12-14

| Metric | Count |
|--------|-------|
| Gaps found | 0 |
| Resolved | 0 |
| Escalated | 0 |
| CI-pending | 1 (GATE-04 mutation) |

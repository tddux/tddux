---
phase: 34
slug: green-kinds-and-strategy
status: complete
nyquist_compliant: true
wave_0_complete: true
created: 2026-12-15
audited_at_head: f153340c
---

# Phase 34 -- Validation Strategy

> Nyquist validation map for Phase 34 (green kinds and strategy). No SPEC.md exists for this phase; the
> requirements are KIND-01, KIND-02 and KIND-03 from REQUIREMENTS.md.

## Test Infrastructure

| Property | Value |
| --- | --- |
| Framework | node:test (Node.js type stripping, TypeScript test files) |
| Config file | tools/evals/package.json (`check` script), tools/evals/tsconfig.json |
| Quick run command | `node --test --test-reporter=tap tools/evals/<file>.test.ts` (one file at a time) |
| Full suite command | tools/evals `check` script -- left to CI (Lars, 2026-12-14: "You should delegate heavy work to CI while keeping targeted runs local") |
| Estimated runtime | under 10 s per targeted file |

## Per-Requirement Verification Map

| Requirement | Plans | Behavior | Test type | Automated command | Status |
| --- | --- | --- | --- | --- | --- |
| KIND-01 | 34-01, 34-02, 34-04 | Strategy by confidence (Obvious Implementation, else Fake It, else Triangulate); an unexpected red under OI drops to Fake It; TPP ranks only generalizations | unit (text pins) | `node --test tools/evals/loop-text.test.ts` | green (174/0) |
| KIND-01 | 34-02 | tddux-green SKILL.md stays under 500 lines; the check fails at the limit | unit + CLI | `node --test tools/evals/check-skills.test.ts`; `node tools/evals/check-skills.ts` | green (127/0; OK - 4 skills) |
| KIND-02 | 34-01, 34-03, 34-04 | kinds.md lists eleven kinds, each cue equal to its leaf, each leaf with its move name and sections; move-plus-move form | unit (contract) | `node --test tools/evals/green-kinds.test.ts` | green (131/0) |
| KIND-02 | 34-01, 34-04 | Done-check move slot and check 4 bound clause in green-done.md | unit (text pins) | `node --test tools/evals/shipped-contract.test.ts` | green (67/0) |
| KIND-02 | 34-01 | SKILL.md step 4 reads kinds.md and the leaf | unit (text pins) | `node --test tools/evals/leaf-read-text.test.ts` | green (29/0) |
| KIND-02 | 34-04 | Shipped-text section reader used by the contract | unit | `node --test tools/evals/shipped-text.test.ts` | green (19/0) |
| KIND-02 | 34-01, 34-03 | Leaves in own words (no verbatim source text) | CLI | `node .claude/skills/tddux-refactor-workspace/tools/check-hygiene.ts` | green at verification (no-verbatim GREEN); not re-run in this audit |
| KIND-02 | all | Oracle fidelity of each leaf | manual (agent judgment) | none -- recorded per leaf and source in 34-ORACLE-REVIEW.md | manual |
| KIND-03 | 34-02, 34-03 | Whole first green exempt from impasse hand-back; fix in place counts as the retry (SKILL.md sentences) | unit (text pins) | `node --test tools/evals/loop-text.test.ts` | green (174/0) |
| KIND-03 | 34-02 | Loop table models the exemption with no cycle or dead end | unit + CLI | `node --test .claude/skills/tddux-red-workspace/tools/loop-table/loop-table.test.ts`; `node .claude/skills/tddux-red-workspace/tools/loop-table/check-loop-table.ts` | green (13/0; LOOP-TABLE GREEN, 149 states) |

## Manual-Only Verifications

| Behavior | Requirement | Why manual | Where recorded |
| --- | --- | --- | --- |
| Each leaf is faithful to its source books | KIND-02 | Judgment by the oracle agents over copyrighted text no test can read | 34-ORACLE-REVIEW.md; per-leaf pass table in 34-VERIFICATION.md |
| Claude picks the right kind and strategy in real use | KIND-01, KIND-02 | Agent behaviour, measured by evals | Phase 36 evals (EVAL-01), not this phase |

## Left to CI

The tools/evals `check` script (whole suite plus tsc), Stryker, every eval, and
check-rgr-routing.evasions.test.ts were not run in this audit.

## Validation Audit 2026-12-15

| Metric | Count |
| --- | --- |
| Requirements | 3 |
| Covered by automated checks | 3 |
| Gaps found | 0 |
| Gaps filled | 0 |
| Escalated | 0 |
| Manual-only items | 2 (oracle fidelity; real-use behaviour, Phase 36) |

## Validation Sign-Off

- [x] Every requirement has an automated command
- [x] Every targeted command run green at HEAD f153340c (except check-hygiene, green at verification)
- [x] No watch-mode flags
- [x] `nyquist_compliant: true`

**Approval:** approved 2026-12-15

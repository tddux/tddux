---
phase: "33"
slug: "preparatory-route"
status: validated
nyquist_compliant: true
wave_0_complete: true
created: "2026-12-15"
---

# Phase 33 - Validation Strategy

> Reconstructed after execution (State B) from 33-SPEC.md, 33-CONTEXT.md, the three PLANs and SUMMARYs,
> 33-VERIFICATION.md, 33-REVIEW.md, 33-REVIEW-FIX.md, 33-SECURITY.md and both INSTRUCTION-REVIEW files.
> Every command below was run by the gsd-nyquist-auditor at HEAD da740b2d on 2026-12-15 (UTC 00:20).

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | `node:test` (Node.js type stripping, `.ts` run directly) plus checker CLIs |
| **Config file** | none (package scripts in `tools/evals` and `.claude/skills/tddux-red-workspace`) |
| **Quick run command** | `node --test <single test file>` or one checker CLI (Lars 2026-12-14: targeted runs local) |
| **Full suite command** | CI Evals workflow (heavy runs and Stryker go to CI) |
| **Estimated runtime** | ~13 s for the nine phase test files together; each checker CLI under 5 s |

Abbreviation: `R=.claude/skills/tddux-red-workspace/tools`.

---

## Sampling Rate

- **After every task commit:** the changed test file and its checker CLI
- **After every plan wave:** the phase's test files and checker CLIs listed below
- **Before close:** CI Evals and Names checks green; mutation for the changed gate and loop-table code runs in CI
- **Max feedback latency:** ~15 s

---

## Per-Requirement Verification Map

| Requirement | Plans | Behaviour checked | Test Type | Automated Command | Result at HEAD | Status |
|-------------|-------|-------------------|-----------|-------------------|----------------|--------|
| PREP-01 / R1 open check | 33-02, 33-03 | tddux-green runs the open check before the first production edit; not open means no edit, no GREEN line, hand-back naming the preparation; mixed cases treated as open | text pins | `node --test tools/evals/loop-text.test.ts tools/evals/shipped-contract.test.ts` | 138/138, 63/63 pass | green |
| PREP-01 / R2 set aside and return | 33-01, 33-03 | runner's own skip, test kept on the list, tddux-refactor loaded, skip removed right after the REFACTOR line, test run alone, "already prepared once" carried | text pins + cross-skill phrase test | `node --test tools/evals/loop-text.test.ts` | pass | green |
| PREP-01 / R3 once per test | 33-02 | a second not-open result stops; table edge `green -> stopped` | text pin + state table | `node --test tools/evals/loop-text.test.ts`; `node $R/loop-table/check-loop-table.ts` | pass; LOOP-TABLE GREEN | green |
| PREP-02 / R4 skip budget | 33-01, 33-03 | one set-aside at a time and one per test across both routes; spent budget undoes by hand instead of a second skip; impasse with spent budget goes to 7(b) | state table + seeded tables + pins | `node --test $R/loop-table/loop-table.test.ts $R/loop-table/check-loop-table.test.ts`; `node $R/loop-table/check-loop-table.ts` | 149 states, no second set-aside; seeded free-guard removal fails | green |
| PREP-03 / R5 PIN after preparation is a stop | 33-01, 33-03 | no PIN line, preparation undone by hand, stop names refactoring, test, run result and skip; only `prepared-red -> stopped` allowed | text pin + state table | `node --test tools/evals/loop-text.test.ts $R/loop-table/check-loop-table.test.ts` | pass | green |
| PREP-03 / R6 preparatory entry | 33-01, 33-03 | entry applies named refactorings only, skips smell scan and loop audit, keeps net-cost verdict, skipped is not failing in every refactor step | text pins | `node --test tools/evals/loop-text.test.ts` | pass | green |
| PREP-04 / R7 seams through the route only | 33-02 | seven-level order in exactly one shipped file, in order (partial or reordered copy caught, IN-04); done check 5 names seam and collaborator; pointers present | text pins | `node --test tools/evals/shipped-contract.test.ts` | 63/63 pass | green |
| R8 loop table with the skip flag | 33-01 | both starts explored; no cycle, no dead end, no state with two set-asides, every edge used; restores match this test's own set-aside (WR-02); spent-budget impasse round trip modelled (WR-01) | model check + seeded failures | `node $R/loop-table/check-loop-table.ts`; `node --test $R/loop-table/check-loop-table.test.ts` | LOOP-TABLE GREEN, exit 0 | green |
| R9 routing gate, pins, docs | 33-02, 33-03 | hand-back floor tddux-green 3; merged hand-back sentence fails the floor (IN-02); evasion fixture for the preparation phrase; skill structure; refactor hygiene covers seam-order.md; README and CHANGELOG lines pinned | gate + unit | `node $R/check-rgr-routing.ts`; `node --test $R/routing-gate/handoffs.test.ts $R/evasions/handoff-entries.test.ts .claude/skills/tddux-refactor-workspace/tools/check-hygiene.test.ts tools/evals/green-asks.test.ts tools/evals/parity-0-1-1.test.ts`; `node tools/evals/check-skills.ts` | RGR-ROUTING GREEN; all files fail 0; check-skills OK - 4 skills | green |

The nine test files together: 355 tests, 354 pass, 0 fail, 1 skipped. The skip is green-asks.test.ts
"every twin scaffold script is executable", skipped on Windows by design (no execute bit); it does not cover any
Phase 33 requirement.

Not run here: `check-rgr-routing.evasions.test.ts` and the evasions CLI (they mutate the tree; the verifier recorded
57 CAUGHT, 0 OPEN at 0660da78), Stryker (CI), and evals.

---

## Wave 0 Requirements

Existing infrastructure covers all phase requirements. No test was added in this audit.

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| An agent following the shipped text runs the route at run time: open check before the edit, set-aside and return, skip budget, spent-budget undo, stop after a pass right after a preparation | PREP-01..04 | Deferred to Phase 36 by ruling (SPEC Out of scope; both INSTRUCTION-REVIEW "Not fixed here"). Behavioural evals cost claude -p spend. Phase 36's roadmap criteria name "each green kind" only, so the route must be added to its scope | Phase 36 apply and routing suites, including the seam-needed cases and the three route cases from the 33-03 review |
| tddux-refactor's preparatory entry adds no tidying or behaviour beyond the named preparation | R6 prohibition | Judgment-tier in the SPEC; pins prove the sentences exist, not that they are sufficient | Lars reads plugins/tddux/skills/tddux-refactor/SKILL.md preparatory entry (verifier cites lines 79-92) |
| No undo through git during the hand-undo paths | R4, R5 | Instruction-only guard; check-skills proves the sentence is present, not run-time conduct; hook deferred to backlog (33-SECURITY) | Covered by the Phase 36 route evals |

---

## Validation Sign-Off

- [x] All requirements have an automated command
- [x] Sampling continuity: no 3 consecutive tasks without automated verify
- [x] Wave 0 covers all MISSING references (none missing)
- [x] No watch-mode flags
- [x] Feedback latency < 15 s
- [x] `nyquist_compliant: true` set in frontmatter

**Approval:** approved 2026-12-15 (gsd-nyquist-auditor)

## Validation Audit 2026-12-15

| Metric | Count |
|--------|-------|
| Gaps found | 0 |
| Resolved | 0 |
| Escalated | 0 |

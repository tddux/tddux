---
phase: "31"
slug: "fold-rename"
status: validated
nyquist_compliant: true
wave_0_complete: true
created: "2026-12-14"
audited_at: "e7876d7a"
---

# Phase 31 -- Validation Strategy

> Per-phase validation contract. Audited after execution, code review fixes and the security audit, at HEAD e7876d7a.
> The draft seeded by plan-phase is replaced by this audit.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | node:test (Node.js type stripping, erasable TypeScript) with `@muirjs/madrox-node-test` |
| **Config file** | none; tests sit beside their sources as `*.test.ts`, listed in each workspace `package.json` `check` script |
| **Quick run command** | `node --test <changed *.test.ts>` |
| **Full suite command** | see "Phase test set" below |
| **Estimated runtime** | ~55 seconds (test set), a few minutes (red workspace check) |

Phase test set (E = `tools/evals`):

```
node --test E/parity-0-1-1.test.ts E/check-names.test.ts E/run-set.test.ts E/identity.test.ts \
  E/green-asks.test.ts E/step-skills.test.ts E/apply-suites.test.ts E/check-skills.test.ts E/retired-names.test.ts
node E/check-skills.ts
node E/check-cases.ts
node E/check-names.ts
npm --prefix .claude/skills/tddux-red-workspace run check
node .claude/skills/tddux-refactor-workspace/tools/check-hygiene.ts
```

Measured at e7876d7a (plus the audit's new test): the eight existing specs 453 pass, 0 fail; `retired-names.test.ts`
1 pass; check-skills `OK - 4 skills, 9 example lines, 6 grader definitions`; check-cases `OK - 36 suites, 239 cases,
115 grader definitions, 115 fixtures`; check-names `OK (3735 files)`; red workspace check 1023 tests 0 fail with
RGR-ROUTING, EVASIONS (56 caught, 0 open, 11 ceiling), RED-REFS, variants, routing selfcheck, LOOP-TABLE and
RED-SAMPLES all GREEN; hygiene GREEN (201 / 198 files); `tsc -p tools/evals/tsconfig.json` clean.

`node tools/evals/parity-0-1-1.ts` is a one-time Phase 31 gate (D-10) and fails at HEAD by design, because Phase 31.1
changed the skill body. It passed on the Phase 31 tree (31-VERIFICATION.md truth 4); its failing direction is pinned by
the 15 fixture tests in `parity-0-1-1.test.ts`, which stay in the standing check.

---

## Sampling Rate

- **After every task commit:** the changed module's `*.test.ts`
- **After every plan wave:** the phase test set
- **Before `/gsd-verify-work`:** all of the above green
- **Max feedback latency:** ~90 seconds for the test set

---

## Per-Task Verification Map

| Task ID | Plan | Wave | Requirement | Threat Ref | Secure Behavior | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|------------|-----------------|-----------|-------------------|-------------|--------|
| 31-01 | 01 | 1 | D-17 (names as rename generations; run sets spelled at their generation) | N/A | N/A | unit | `node --test tools/evals/check-names.test.ts tools/evals/run-set.test.ts` | yes | green |
| 31-02 | 02 | 1 | SC 6 (full-fold pair is routing-tddux-green; six arms removed) | N/A | N/A | unit | `node --test tools/evals/green-asks.test.ts` ("the generator writes the committed routing-tddux-green suites byte for byte"); `node tools/evals/check-cases.ts` | yes | green |
| 31-03 | 03 | 2 | GRN-01, SC 1-2 (routers, seam, corpus, hand-offs, red loop name tddux-green; skill lists both ways) | N/A | N/A | integration + evasion | red workspace `npm run check` (RGR-ROUTING, EVASIONS, RED-REFS, selfcheck c4 two-hop); `node --test tools/evals/step-skills.test.ts`; `node tools/evals/check-skills.ts` | yes | green |
| 31-03 | 03 | 2 | SC 1 (no shipped file or path names a retired skill name) | N/A | N/A | unit | `node --test tools/evals/retired-names.test.ts` | yes (added by this audit) | green |
| 31-03 | 03 | 2 | SC 1 (READMEs and CHANGELOG name exactly the skill folders) | N/A | N/A | unit | `node --test tools/evals/identity.test.ts` | yes | green |
| 31-03 | 03 | 2 | D-21 (apply suite pins move only by the slug) | N/A | N/A | unit | `node --test tools/evals/apply-suites.test.ts` | yes | green |
| 31-03 | 03 | 2 | hygiene (only the approved email, ASCII) over every skill tree | N/A | email allowlist-inversion and ASCII | unit | `node .claude/skills/tddux-refactor-workspace/tools/check-hygiene.ts`; `node --test .claude/skills/tddux-refactor-workspace/tools/check-hygiene.test.ts` | yes | green |
| 31-04 | 04 | 3 | GRN-02, SC 4 (parity with tddux@0.1.1 except name, paths, description) | N/A | N/A | unit + CLI | `node --test tools/evals/parity-0-1-1.test.ts` (15 tests incl. changed body line, missing / extra file, CLI exit 1 and 2); CLI one-time on the Phase 31 tree | yes | green |
| 31-05 | 05 | 3 | SPLIT-03, SC 3 (descriptions within 1,536 chars, tddux-green in sibling exclusions, make-pass claim) | N/A | N/A | unit + gate | `node tools/evals/check-skills.ts`; gate row "descriptions within the 1536-char cap and single-axis"; `node --test tools/evals/check-skills.test.ts` | yes | green |
| 31-06 | 06 | 4 | EVAL-03 Phase 31 half, SC 5 (doing and apply suites at or above 0.1.1) | N/A | N/A | metered eval | recorded run, `evals/results/fold-31/RESULTS.md` and `FINDINGS.md` (78 runs, none outside below) | yes | manual (done) |

---

## Wave 0 Requirements

- [x] `tools/evals/parity-0-1-1.test.ts` -- GRN-02 (31-04)
- [x] generation legs in `check-names.test.ts` and `run-set.test.ts` -- D-17 (31-01)
- [x] reverse-map test in `apply-suites.test.ts` -- D-21 (31-03)
- [x] `tools/evals/retired-names.test.ts` -- SC 1, added by this audit (see below)

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| doing and apply TPP suites at or above 0.1.1 on Opus 5.5 and Sonnet 5.5 | EVAL-03 (Phase 31 half) | metered `claude -p` runs, gated on Lars's yes | Done 2026-12-14 after Lars's "1-3: OK": 78 runs, 22 comparable rows, none outside below the baseline's 95% Wilson interval (`evals/results/fold-31/`). The Phase 37 re-run stays with Phase 37 |
| Changed tool files score mutation 100 | milestone rule (Lars 2026-11-28) | Stryker is heavy-lock / CI work | Survivors listed in 31-MUTATION.md are owed before the milestone PR; another worker is adding the killing tests |

---

## Validation Sign-Off

- [x] All tasks have automated verify, or a recorded manual run for the metered eval
- [x] Sampling continuity: no 3 consecutive tasks without automated verify
- [x] Wave 0 covers all MISSING references
- [x] No watch-mode flags
- [x] Feedback latency < 90s
- [x] `nyquist_compliant: true` set in frontmatter

**Approval:** approved 2026-12-14

## Validation Audit 2026-12-14

| Metric | Count |
|--------|-------|
| Gaps found | 1 |
| Resolved | 1 |
| Escalated | 0 |

Gap: SC 1 says the rename reaches every file that names the skill, but no check failed if `tddux-tpp` came back into
shipped text (D-09 finding 6 in 31-03-D09-REVIEW.md; `check-names.ts` polices only `lz` tokens). Proven by a temporary
break: changing `tddux-coach/SKILL.md` line 36 to "goes to tddux-tpp" left the routing gate, check-skills, check-names,
hygiene and the identity, step-skills, shipped-text and shipped-contract specs all green. The new
`tools/evals/retired-names.test.ts` reads every retired name from the rename tables in `names.ts` and fails when any
appears in a file or path under `plugins/tddux`; it failed on the break, passed after the revert, and joins the
`tools/evals` `check` script.

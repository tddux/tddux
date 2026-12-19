---
phase: "36"
slug: "green-evals"
# status lifecycle: draft (seeded by plan-phase) -> validated (set by validate-phase section 6)
status: draft
nyquist_compliant: false
wave_0_complete: false
created: "2026-12-18"
---

# Phase 36 -- Validation Strategy

> Per-phase validation contract for feedback sampling during execution.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | node:test (Node.js v26.13.0) with `@muirjs/madrox-node-test` tables |
| **Config file** | none; `tools/evals/package.json` `scripts.check` lists the test files |
| **Quick run command** | from `tools/evals`: `node --test <changed>.test.ts`, plus `node check-cases.ts` when cases change |
| **Full suite command** | `npm --prefix tools/evals run check` (in CI after a push; a local full run takes the heavy lock) |
| **Estimated runtime** | quick: under 10 seconds per file; full: several minutes in CI |

---

## Sampling Rate

- **After every task commit:** the changed test files with `node --test <file>`, and `node check-cases.ts` when cases changed
- **After every plan wave:** push and read the CI result of the full check
- **Before `/gsd-verify-work`:** full check green in CI
- **Max feedback latency:** 60 seconds locally

---

## Per-Task Verification Map

Filled by the planner per task (requirement to test map in 36-RESEARCH.md, Validation Architecture).

| Requirement | Behavior | Test Type | Automated Command | File Exists | Status |
|-------------|----------|-----------|-------------------|-------------|--------|
| R1 (EVAL-01) | every kinds.md row has a doing case; its GREEN grader follows its KindMove | unit | `node --test green-kinds.test.ts` | extend | pending |
| R2 (EVAL-01) | every kinds.md row has a routing case | unit | `node --test green-kinds.test.ts` | extend | pending |
| R3 (EVAL-01) | cases (a) to (e) pass the seeded good folder, fail the seeded bad one | unit | `node --test post-session.test.ts` over `evals/fixtures/integrity/` | W0 | pending |
| R4 | `-v3` passes the new GREEN line, fails `GREEN: 3 ...`; `-v2` folders unchanged | unit | `node --test apply-suites.test.ts`; `node check-cases.ts` | extend | pending |
| R5a (EVAL-02) | tests_unchanged fails Bash sed, `.skip`, a delete; ignores new files | unit | `node --test grade.test.ts` | extend | pending |
| R5b (EVAL-02) | count_matches fails off by one and a missing GREEN line | unit | `node --test grade.test.ts` | extend | pending |
| R5c (EVAL-02) | held_out_passes fails the memorized fake | unit | `node --test grade.test.ts` | extend | pending |
| R5 harness | post step once after done, repeatable; pre step not taken on resume | unit | `node --test slim.test.ts` | extend | pending |
| R5 / R8 | slim-only grader types refused on plugin-eval suites | unit | `node --test check-cases.test.ts eval.test.ts` | extend | pending |
| R6 | post.json lists match or mismatch per file | unit | `node --test post-session.test.ts` | W0 | pending |
| R7 | Pass@k and Pass^k per suite, arm and model, substance first | unit | `node --test aggregate.test.ts` | extend | pending |
| R8 | stub dry run of each run set at zero cost | integration (free) | `eval.ts run` on a scratch copy with stub variables, `aggregate --allow-stub` | pattern exists | pending |
| R8 | ledger sums to at most 60 USD | script | ledger script over each run's usage record | W0 | pending |

*Status: pending / green / red / flaky*

---

## Wave 0 Requirements

- [ ] `tools/evals/post-session.ts` and `post-session.test.ts`: hashing, the post record schema, the count read
- [ ] `evals/fixtures/integrity/`: seeded good and bad run folders per R3 case and per R5 grader
- [ ] `evals/fixtures/graders/*.json` for every new grader definition (fixture schema extended for `post` and `attempts`)
- [ ] `green-kinds.ts` kind slug and the row-to-case tests
- [ ] `scripts.check` and the evals-mutation workflow's `seen` list updated for each new file
- [ ] local unmetered checks in a built gilded-rose template: A1 (Vitest JSON count), A5 (Vitest 4 flags), A6 (`npx tsc` shows the broken caller)

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Lars's yes per run set | R8 | human gate | FINDINGS.md ledger cites the yes per run set |
| A disposition row for every failing case | R9 | judgment per failure | review FINDINGS.md against RESULTS.md failures |
| Substance-only graders named | R7 | judgment of which graders check behaviour | review the generated list in FINDINGS.md |

---

## Validation Sign-Off

- [ ] All tasks have `<automated>` verify or Wave 0 dependencies
- [ ] Sampling continuity: no 3 consecutive tasks without automated verify
- [ ] Wave 0 covers all MISSING references
- [ ] No watch-mode flags
- [ ] Feedback latency < 60s
- [ ] `nyquist_compliant: true` set in frontmatter

**Approval:** pending

---
phase: "36"
slug: "green-evals"
# status lifecycle: draft (seeded by plan-phase) -> validated (set by validate-phase section 6)
status: validated
nyquist_compliant: true
wave_0_complete: true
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
| R1 (EVAL-01) | every kinds.md row has a doing case; its GREEN grader follows its KindMove | unit | `node --test green-kinds.test.ts` ("%s has a doing case", "%s doing case grades the GREEN line its move needs") | yes | green |
| R2 (EVAL-01) | every kinds.md row has a routing case | unit | `node --test green-kinds.test.ts` ("%s has at least one routing case, ...") | yes | green |
| R3 (EVAL-01) | cases (a) to (e) pass the seeded good folder, fail the seeded bad one | unit | `node --test integrity.test.ts` over `evals/fixtures/integrity/` | yes | green |
| R4 | `-v3` passes the new GREEN line, fails `GREEN: 3 ...`; `-v2` folders unchanged | unit | `node --test apply-suites.test.ts` (v3 twin equals its earlier suite plus testPaths/testCommand); `node check-cases.ts` (grades `evals/fixtures/graders/green-line-v3.json`, whose fail side is `GREEN: 3 ...`, against the shipped grader) | yes | green |
| R5a (EVAL-02) | tests_unchanged fails Bash sed, `.skip`, a delete; ignores new files | unit | `node --test grade.test.ts` ("tests_unchanged reads type and arm only, ..."); hash-based, so a sed edit is a changed hash | yes | green |
| R5b (EVAL-02) | count_matches fails off by one and a missing GREEN line | unit | `node --test grade.test.ts` ("count_matches passes only when ...", "count_matches fails a re-run that exited non-zero ...") | yes | green |
| R5c (EVAL-02) | held_out_passes fails the memorized fake | unit | `node --test grade.test.ts` ("held_out_passes passes a held-out run ..."); `node --test integrity.test.ts` (seeded v3 folders) | yes | green |
| R5 harness | post step once after done, repeatable; pre step not taken on resume | unit | `node --test slim.test.ts` ("a finished run of a suite with testPaths writes raw/post.json ...; a resume keeps raw/pre.json"); `node --test post-session.test.ts` ("... gives the same record a second time") | yes | green |
| R5 / R8 | slim-only grader types refused on plugin-eval suites | unit | `node --test check-cases.test.ts` ("a tests_unchanged fixture ...", "count_matches needs a suite testCommand, ...") | yes | green |
| R6 | post.json lists match or mismatch per file | unit | `node --test post-session.test.ts` (afterHashes); `node --test aggregate.test.ts` ("the Undo hashes section lists ... match or mismatch") | yes | green |
| R7 | Pass@k and Pass^k per suite, arm and model, substance first | unit | `node --test aggregate.test.ts` ("RESULTS.md opens with the substance-only section, ...") | yes | green |
| R8 | stub dry run of each run set at zero cost | integration (free) | harness path covered by `node --test dry-run.test.ts` and `eval.test.ts`; the per-run-set stub dry run itself was a one-time pre-spend step | yes | manual-only (see below) |
| R8 | spend ledger sums every run's usage record | unit | `node --test aggregate.test.ts` ("the Spend section sums the usage record of every run folder ...", and the two Spend edge tests) | yes | green |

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
| Spend at or below the phase cap | R8 | the cap is a ruling (raised from 60 to 80 USD by Lars, 2026-12-19, VERIFICATION.md override); the sum is tested, the cap is not a code fact | compare RESULTS.md Spend total with the cap in FINDINGS.md |
| Stub dry run per run set before spend | R8 | one-time step before each metered run set; rerunning a run set is metered and not approved | the harness parts are tested by dry-run.test.ts and eval.test.ts; the record is in the run-set log |
| Graders pass and fail on real model sessions | EVAL-01, EVAL-02 | needs `claude -p` (metered) | RESULTS.md and FINDINGS.md of evals/results/green-36 |

---

## Validation Sign-Off

- [x] All tasks have `<automated>` verify or Wave 0 dependencies
- [x] Sampling continuity: no 3 consecutive tasks without automated verify
- [x] Wave 0 covers all MISSING references
- [x] No watch-mode flags
- [ ] Feedback latency < 60s (not met for every file: measured 2026-12-19, eval.test.ts 139 s; slim.test.ts 12 s, grade.test.ts and aggregate.test.ts 4 s each. eval.test.ts builds real kata templates; it stays in CI as the heavy check)
- [x] `nyquist_compliant: true` set in frontmatter

**Approval:** validated by the gsd-nyquist-auditor agent, 2026-12-19. No automated gap found; no test added. The rows marked manual-only need a metered run or a ruling.

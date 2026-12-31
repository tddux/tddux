---
phase: "42"
slug: "eval-case-redesign"
# status lifecycle: draft (seeded by plan-phase) -> validated (set by validate-phase section 6)
status: validated
nyquist_compliant: false
wave_0_complete: true
created: "2026-12-31"
audited: "2026-12-31"
---

# Phase 42 -- Validation Strategy

> Per-phase validation contract for feedback sampling during execution. Seeded from 42-RESEARCH.md, section
> "Validation Architecture".

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | `node:test` with `@muirjs/madrox-node-test` tables |
| **Config file** | `tools/evals/package.json`, `tools/evals/tsconfig.json` |
| **Quick run command** | `node tools/evals/check-cases.ts` |
| **Single files** | from `tools/evals`: `node --test apply-suites.test.ts`, and the same for templates, grader-patterns and integrity |
| **Full suite command** | `npm --prefix tools/evals run check`, in CI after a push |
| **Measured runtime** | quick command 0.7 s; apply-suites, grader-patterns, integrity about 1 s each; templates 59 s; eval 68 s |

---

## Sampling Rate

- **After every task commit:** the quick command and the test files changed
- **After every plan wave:** apply-suites, templates, grader-patterns and integrity, one file at a time; CI runs the rest
- **Before `/gsd-verify-work`:** CI green
- **Max feedback latency:** 60 seconds

---

## Per-Task Verification Map

Tasks: guard and near miss 42-01 T1; pins 42-01 T2; coach 42-01 T3; container 42-02 T1 to T3; argument 42-03 T1 to T3;
review, CI, templates and dry run 42-04 T1 to T3; paid run and findings 42-05 T1 to T3. All 15 tasks carry an
`<automated>` verify. Requirement-level map, measured on 2026-12-31 at 944e8ed4:

| Requirement | Task | Behavior | Test Type | Automated Command | Status |
|-------------|------|----------|-----------|-------------------|--------|
| CASE-01 | none | not-open and loop-prep cases redesigned | n/a | none | NOT COVERED: no case (D-24); Lars has not ruled (AFK log open item 18) |
| CASE-02 | none | spent-budget case redesigned | n/a | none | NOT COVERED: no case (D-23); Lars has not ruled (AFK log open item 18) |
| CASE-03 | 42-01 T1 | fails when `tddux-green` loads | grader fixture, folder hash | `check-cases.ts` (`quiet-tddux-green.json`), `apply-suites.test.ts` | green; limit F42-7: no project files, first turn only |
| CASE-04 | 42-02 T1, 42-03 T1 | red specs red, earlier specs green | template build | `node tools/evals/eval.ts template <name>`; the recipes in `templates.test.ts` | green for the recipes; the build is recorded in the summaries, not re-run by this audit and not run in CI |
| CASE-04 | 42-02, 42-03 | lookup against preparation; argument against a stop at the seam | fixtures, seeded runs | `check-cases.ts`, `integrity.test.ts`, `grader-patterns.test.ts` | green, partial: review WR-01, WR-02, WR-03, WR-06 (wrong sessions some graders miss) go to Phase 43 |
| CASE-05 | 42-01 T3 | kind named, no transformation as the move, no edit | reply table, fixtures | `grader-patterns.test.ts`, `check-cases.ts` | green, partial: review WR-07 (some correct replies fail) goes to Phase 43 |
| CASE-05 | 42-04 T2 | coach description unchanged | comparison with the base commit | `git diff --exit-code 193d0def -- plugins/tddux/skills/tddux-coach/SKILL.md` | green at this HEAD; a one-time check, no standing test |
| all | 42-01 T1 | recorded suites and overlays unchanged (D-17) | folder hashes | `apply-suites.test.ts` | green (168 tests) |
| all | 42-01 T2 | pins on 5.6, old results readable (D-20) | unit | `aggregate`, `aggregate-spend`, `plugin-eval`, `aggregate-old-runs`, `run-set`, `eval` tests | green; with `models.ts` seeded back to 5.5, 12 tests in the first three failed |

Also green: templates 42, grader-patterns 16, integrity 47, `check-cases.ts` (59 suites, 291 cases, 215 grader
definitions, 216 fixtures), `tsc --noEmit`. CI: "Evals check" succeeded on f0433f95; the later commits (bcc0f7d4,
944e8ed4) are not pushed, so CI has not run them. The full suite and the mutation run were not run by this audit.

The audit added no test: every built case has an automated check, and CASE-01 and CASE-02 have nothing to test.

---

## Wave 0 Requirements

- [x] `pinned` rows for the unpinned suites and overlays, taken at the phase's base commit
- [x] `tools/evals/models.ts` and the test files that spell the model names
- [x] rows in `templates.test.ts`, `grader-patterns.test.ts` and `apply-suites.test.ts` with each new suite

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Fresh readers name the expected move (D-09) | CASE-01, CASE-02 | a judgement about shipped text | done 2026-12-31, 42-PREMISES.md: both premises rejected |
| Template builds prove red and green | CASE-04 | needs the kata clone and an install | `node tools/evals/eval.ts template <name>` |
| Prompts and graders reviewed (D-22) | all | a review by agents | recorded in 42-04-SUMMARY.md |
| First slim run's `raw/undos.json` reads true (D-21) | all | compares a file with a transcript | 42-05 T1 |
| Paid run, at most the logged hard stop (D-19) | all | costs money | done, 42-05-SUMMARY.md |

---

## Validation Sign-Off

- [x] All tasks have `<automated>` verify or Wave 0 dependencies
- [x] Sampling continuity: no 3 consecutive tasks without automated verify
- [x] Wave 0 covers all MISSING references
- [x] No watch-mode flags
- [ ] Feedback latency < 60s (`eval.test.ts`, changed by 42-01 T2, takes 68 s here)
- [ ] `nyquist_compliant: true` set in frontmatter (CASE-01 and CASE-02 are not covered)

**Approval:** not compliant; CASE-01 and CASE-02 wait on Lars

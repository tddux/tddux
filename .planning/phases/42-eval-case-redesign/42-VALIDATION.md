---
phase: "42"
slug: "eval-case-redesign"
# status lifecycle: draft (seeded by plan-phase) -> validated (set by validate-phase section 6)
status: draft
nyquist_compliant: false
wave_0_complete: false
created: "2026-12-31"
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
| **Estimated runtime** | quick command: seconds; a template build: 22 to 36 seconds |

---

## Sampling Rate

- **After every task commit:** the quick command and the test files changed
- **After every plan wave:** apply-suites, templates, grader-patterns and integrity, one file at a time; CI runs the rest
- **Before `/gsd-verify-work`:** CI green
- **Max feedback latency:** 60 seconds

---

## Per-Task Verification Map

Tasks: guard and near miss 42-01 T1; pins 42-01 T2; coach 42-01 T3; container 42-02; argument 42-03; review, CI, templates
and dry run 42-04 T1 to T3; paid run and findings 42-05 T1 to T3. `/gsd-validate-phase` confirms them. Requirement-level
map:

| Requirement | Behavior | Test Type | Automated Command | File Exists | Status |
|-------------|----------|-----------|-------------------|-------------|--------|
| CASE-01, CASE-02 | premises rejected before planning (D-23, D-24) | n/a | 42-PREMISES.md | yes | n/a |
| CASE-04 | red specs red, earlier specs green | template build | `node tools/evals/eval.ts template <name>` for the two new templates | no -- W0 | pending |
| CASE-03 | fails when `tddux-green` loads | grader fixture | `node tools/evals/check-cases.ts` | yes | pending |
| CASE-04 | lookup against preparation; argument against a stop at the seam | fixtures and integrity | `check-cases.ts`, `node --test integrity.test.ts` | new | pending |
| CASE-05 | kind named, no transformation as the move, no edit | fixtures and a table of replies | `node --test grader-patterns.test.ts` | new rows | pending |
| CASE-05 | coach description unchanged | comparison with the base commit | `git diff --exit-code <base> -- plugins/tddux/skills/tddux-coach/SKILL.md` | n/a | pending |
| all | recorded suites and overlays unchanged (D-17) | folder hashes | `node --test apply-suites.test.ts` | extend `pinned` | pending |
| all | pins on 5.6, old results readable (D-20) | unit | the 14 test files of 42-RESEARCH.md, finding 4 | five need new names | pending |

---

## Wave 0 Requirements

- [ ] `pinned` rows for the unpinned suites and overlays, taken at the phase's base commit
- [ ] `tools/evals/models.ts` and the five test files that spell the old names
- [ ] rows in `templates.test.ts`, `grader-patterns.test.ts` and `apply-suites.test.ts` with each new suite

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Fresh readers name the expected move (D-09) | CASE-01, CASE-02 | a judgement about shipped text | done 2026-12-31, 42-PREMISES.md |
| Prompts and graders reviewed (D-22) | all | a review by agents | `/lars-review-agent-instructions` before the first paid run |
| First slim run's `raw/undos.json` reads true (D-21) | all | compares a file with a transcript | read both side by side before part 2 of the run |
| Paid run, at most the logged hard stop (D-19) | all | costs money | the steps of 42-RESEARCH.md, finding 6 |

---

## Validation Sign-Off

- [ ] All tasks have `<automated>` verify or Wave 0 dependencies
- [ ] Sampling continuity: no 3 consecutive tasks without automated verify
- [ ] Wave 0 covers all MISSING references
- [ ] No watch-mode flags
- [ ] Feedback latency < 60s
- [ ] `nyquist_compliant: true` set in frontmatter

**Approval:** pending

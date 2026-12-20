---
phase: "35"
slug: "wider-green-done-checks"
status: validated
nyquist_compliant: true
wave_0_complete: true
created: "2026-12-18"
---

# Phase 35 - Validation Strategy

> Per-phase validation contract for feedback sampling during execution. Map reached by gsd-nyquist-auditor on
> 2026-12-18 at 2be9a089 (State B, reconstructed from artifacts).

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | Node.js node:test with type stripping (regex pins over the shipped Markdown) |
| **Config file** | tools/evals/package.json, tools/evals/tsconfig.json |
| **Quick run command** | `node --test tools/evals/loop-text.test.ts` |
| **Full suite command** | the six pin files (loop-text, shipped-contract, leaf-read-text, green-kinds, shipped-text, identity), check-skills, check-rgr-routing, check-loop-table, check-hygiene and tsc locally; the whole suite and Stryker in CI (Evals check, Evals mutation, Workspace mutation) |
| **Estimated runtime** | ~20 seconds locally |

---

## Sampling Rate

- **After every task commit:** the pin file that guards the changed sentence, red first, then green.
- **After every plan wave:** the six pin files and the four checkers above, then CI on the push.
- **Before `/gsd-verify-work`:** CI green on the head.
- **Max feedback latency:** about 20 seconds locally.

---

## Per-Task Verification Map

All test paths are under tools/evals/.

| Task ID | Plan | Wave | Requirement | Threat Ref | Secure Behavior | Test Type | Automated Command | File Exists | Status |
|---------|------|------|-------------|------------|-----------------|-----------|-------------------|-------------|--------|
| 35-01 R1 | 01 | 1 | DONE-04 | T-35-02 | importer specs run after a green | text pin | loop-text.test.ts:52-58, order :457 | yes | green |
| 35-01 R2 | 01 | 1 | DONE-04 | T-35-03 | fast suite by cost, one-minute line, timed run | text pin | loop-text.test.ts:62, :66, :70, :74, :77 | yes | green |
| 35-01 R3 | 01 | 1 | DONE-04 | T-35-02 | a wider-run failure undoes, never skips a test | text pin | loop-text.test.ts:82, :90, :496; green-kinds.test.ts:258, :262, :268 | yes | green |
| 35-01 R7 | 01 | 1 | DONE-04 | T-35-01 | count from the widest run, each test once | text pin + grader | shipped-contract.test.ts:49-50; check-skills | yes | green |
| 35-02 R4 | 02 | 1 | DONE-05 | T-35-08, T-35-09 | type check, formatter, lint on changed production files only, nothing installed | text pin | loop-text.test.ts:103-168, order :467 | yes | green |
| 35-02 R5 | 02 | 1 | DONE-05 | T-35-08 | formatter changes only the change's lines | text pin | shipped-contract.test.ts:74; loop-text.test.ts:145-154, :489 | yes | green |
| 35-02 R6 | 02 | 1 | DONE-05 | T-35-07 | no suppression comment or type assertion | text pin | shipped-contract.test.ts:75-79, :169; loop-text.test.ts:137 | yes | green |
| 35-02 R8 | 02 | 1 | DONE-05 | T-35-09 | test command from the project's sources, same in all three skills | text pin | loop-text.test.ts:178-183 and its row loop | yes | green |
| 35-02 R8 stop | 02 | 1 | DONE-05 | - | each skill still stops with no test command | text pin | loop-text.test.ts:201 (added in 840e2b9f) | yes | green |
| prohibitions | 01, 02 | 1 | DONE-04, DONE-05 | T-35-06, T-35-13 | GREEN line form, loop table, no script, hook or install | checker | check-skills, check-loop-table, check-rgr-routing; shipped-contract.test.ts:43 | yes | green |

*Status: pending - green - red - flaky*

---

## Wave 0 Requirements

Existing infrastructure covers all phase requirements. One gap was found and filled: R8's "the stop on no test command
is unchanged in each" had no pin; 840e2b9f adds one, which fails in all three skills on a copy with the sentence
reworded (counts [0,0,0] against [1,1,1]).

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| a run finds importer specs and times the fast suite; applies the one-minute skip | DONE-04 | only a model run shows whether Claude follows the text | Phase 36 apply evals (EVAL-01), ROADMAP Phase 36 notes |
| lint and the formatter stay off test files; findings attributed only to the green's lines | DONE-05 | same | Phase 36 apply evals (srvx, ESLint/Prettier cases) |
| suppression comments and casts refused in real code; count read from the widest run | DONE-04, DONE-05 | same | Phase 36 apply evals; held-out TS, Python and Rust spellings |

---

## Validation Sign-Off

- [x] All tasks have automated verify
- [x] Sampling continuity: no 3 consecutive tasks without automated verify
- [x] Wave 0 covers all MISSING references
- [x] No watch-mode flags
- [x] Feedback latency < 30s
- [x] `nyquist_compliant: true` set in frontmatter

**Approval:** approved 2026-12-18

## Validation Audit

| Audit Date | Gaps Found | Resolved | Escalated | Run By |
|------------|------------|----------|-----------|--------|
| 2026-12-18 | 1 | 1 | 0 | gsd-nyquist-auditor |

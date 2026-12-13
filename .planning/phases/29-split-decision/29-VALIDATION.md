---
phase: "29"
slug: "split-decision"
status: draft
nyquist_compliant: false
wave_0_complete: false
created: "2026-12-13"
---

# Phase 29 -- Validation Strategy

> Per-phase validation contract for feedback sampling during execution. Source: `29-RESEARCH.md`, Validation
> Architecture.

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | `node:test` with `@muirjs/madrox-node-test` table tests; `tsc -p tsconfig.json` |
| **Config file** | `tools/evals/package.json` (`scripts.check`), `tools/evals/tsconfig.json` |
| **Quick run command** | `node --test <file>.test.ts` (from `tools/evals/`) |
| **Full suite command** | `npm run check` in `tools/evals` (heavy-lock work on this machine, or CI `evals-check.yml`) |
| **Estimated runtime** | quick about 1 s per file; full suite minutes |

---

## Sampling Rate

- **After every task commit:** the touched module's `node --test <file>.test.ts`, plus `node tools/evals/check-cases.ts`
  when suites or fixtures change
- **After every plan wave:** `npm run check` in `tools/evals` under the heavy lock
- **Before `/gsd-verify-work`:** full suite green, dry run recorded
- **Max feedback latency:** about 5 seconds for quick runs

---

## Per-Task Verification Map

Filled in from the plans' `<verify>` blocks once planning finishes. Requirement checks, from research:

| Req | Behaviour | Test Type | Automated Command | File Exists | Status |
|-----|-----------|-----------|-------------------|-------------|--------|
| R1 | `plugins/tddux` unchanged on gsd/v0.1.2 | git | `git diff beda28fc..HEAD -- plugins/tddux` is empty | n/a | pending |
| R1 | each variant stages and validates | smoke | `node tools/evals/eval.ts stage <sha>` then `claude plugin validate --strict` on the staged plugin | n/a | pending |
| R1/R2 | folders per variant, length cap, siblings named | unit | `node --test variants.test.ts` | W0 | pending |
| R3 | case list shape and suite drift | unit | `node --test green-asks.test.ts` | W0 | pending |
| R3 | loader, ASCII, email, fixtures | lint | `node tools/evals/check-cases.ts` | yes | pending |
| R4 | stubs dry run over every planned run, count = arms x 2 x cases x 3 | smoke | stubs env `node tools/evals/eval.ts run <scratch>/split-29-dry`, then `aggregate --allow-stub` | n/a | pending |
| R5 | first Skill call metric, Pass@3 / Pass^3, unfinished runs listed | unit | `node --test first-skill.test.ts` | W0 | pending |
| R5 | grader model agrees with the CLI | smoke | `node tools/evals/eval.ts crosscheck evals/results/split-29` | yes | pending |
| R6 | decision record fields and verbatim dated ruling | judgment | review of `29-DECISION.md` | n/a | pending |

---

## Wave 0 Requirements

- [ ] `tools/evals/green-asks.test.ts` -- R3 shape and drift
- [ ] `tools/evals/variants.test.ts` -- R1 folders and trees, R2 length and siblings
- [ ] `tools/evals/first-skill.test.ts` -- R5 metric
- [ ] `evals/fixtures/graders/` fixtures for the `tddux-green` graders
- [ ] `package.json` check list and the mutation workflow's `seen` entries for the new modules

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Decision record complete, Lars's ruling verbatim and dated | R6 | a ruling is Lars's | read `29-DECISION.md` against SPEC R6 |
| Paid run started only after Lars's approval | R5 | process gate | run-log timestamps after the approval recorded in `29-AFK-LOG.md` (2026-12-13 11:18Z) |

---

## Validation Sign-Off

- [ ] All tasks have `<automated>` verify or Wave 0 dependencies
- [ ] Sampling continuity: no 3 consecutive tasks without automated verify
- [ ] Wave 0 covers all MISSING references
- [ ] No watch-mode flags
- [ ] Feedback latency < 5s
- [ ] `nyquist_compliant: true` set in frontmatter

**Approval:** pending

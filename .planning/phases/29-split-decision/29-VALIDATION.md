---
phase: "29"
slug: "split-decision"
status: validated
nyquist_compliant: true
wave_0_complete: true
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

Audited 2026-12-14 by gsd-nyquist-auditor: 361 tests pass across green-asks, variants, first-skill, aggregate, grade,
check-names and check-skills; tsc clean; no new tests needed.

| Req | Behaviour | Test Type | Automated Command | File Exists | Status |
|-----|-----------|-----------|-------------------|-------------|--------|
| R1 | `plugins/tddux` unchanged on gsd/v0.1.2 except Lars's icon | git | `git diff --stat beda28fc..HEAD -- plugins/tddux` lists only `.claude-plugin/icon.png` (81fb44f3, added on Lars's instruction) | n/a | green |
| R1 | each variant stages and validates | smoke | `node tools/evals/eval.ts stage <sha>` then `claude plugin validate --strict` on the staged plugin | n/a | green (recorded, 29-02/29-03; not re-run: `claude` is off limits on the shared machine) |
| R1/R2 | folders per variant, length cap, siblings named | unit | `node --test variants.test.ts`; `node tools/evals/variants.ts evals/results/split-29` | yes | green |
| R3 | case list shape and suite drift | unit | `node --test green-asks.test.ts` | yes | green |
| R3 | loader, ASCII, email, fixtures | lint | `node tools/evals/check-cases.ts` (42 suites, 341 cases) | yes | green |
| R4 | stubs dry run over every planned run, count = arms x 2 x cases x 3 | smoke | stubs env `node tools/evals/eval.ts run <scratch>/split-29-dry`, then `aggregate --allow-stub` | n/a | green (recorded, FINDINGS.md "Dry run") |
| R5 | first Skill call metric, Pass@3 / Pass^3, unfinished runs listed | unit | `node --test first-skill.test.ts`; `node tools/evals/first-skill.ts evals/results/split-29` (666 planned, 0 unfinished, 0 stale) | yes | green |
| R5 | grader model agrees with the CLI | smoke | `node tools/evals/eval.ts crosscheck evals/results/split-29` | yes | green (recorded: 2514 agree, 0 disagree, 0 unchecked) |
| R6 | decision record fields and verbatim dated ruling | judgment | review of `29-DECISION.md` | n/a | manual-only (below) |

---

## Wave 0 Requirements

- [x] `tools/evals/green-asks.test.ts` -- R3 shape and drift
- [x] `tools/evals/variants.test.ts` -- R1 folders and trees, R2 length and siblings
- [x] `tools/evals/first-skill.test.ts` -- R5 metric
- [x] `evals/fixtures/graders/` fixtures for the `tddux-green` graders
- [x] `package.json` check list and the mutation workflow's `seen` entries for the new modules

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Decision record complete, Lars's ruling verbatim and dated | R6 | a ruling is Lars's | read `29-DECISION.md` against SPEC R6 |
| Paid run started only after Lars's approval | R5 | process gate | run-log timestamps after the approval recorded in `29-AFK-LOG.md` (2026-12-13 11:18Z); Lars confirmed the run as executed with "1: OK" (2026-12-13T23:02Z) |
| The 666 paid eval runs | R5 | metered spend | FINDINGS.md part log and `evals/results/split-29` |

The full `npm run check` in tools/evals was not run in this audit (heavy-lock work); it runs under the lock before the
milestone PR.

---

## Validation Sign-Off

- [x] All tasks have `<automated>` verify or Wave 0 dependencies
- [x] Sampling continuity: no 3 consecutive tasks without automated verify
- [x] Wave 0 covers all MISSING references
- [x] No watch-mode flags
- [x] Feedback latency < 5s
- [x] `nyquist_compliant: true` set in frontmatter

**Approval:** validated 2026-12-14

## Validation Audit 2026-12-14

| Metric | Count |
|---|---|
| Gaps found | 0 |
| Resolved | 0 |
| Escalated | 0 |

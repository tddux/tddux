---
phase: "40"
slug: "git-undo-guard-and-oracle-read-ban"
# status lifecycle: draft (seeded by plan-phase) -> validated (set by validate-phase section 6)
status: validated
nyquist_compliant: true
wave_0_complete: true
created: "2026-12-21"
validated: "2026-12-31"
---

# Phase 40 -- Validation Strategy

> Per-phase validation contract for feedback sampling during execution. Seeded from 40-RESEARCH.md, section
> "Validation Architecture".

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | `node:test` + `node:assert/strict` (Node.js type stripping; CI on Node 22, 24, 26) |
| **Config file** | `tools/evals/tsconfig.guards.json` (excludes both `register.ts` files) |
| **Quick run command** | `npm --prefix tools/evals run check:guards` |
| **Full suite command** | the quick command, `node --test tools/evals/guard-docs.test.ts`, then `claude plugin validate .`, `claude plugin validate plugins/tddux` and `claude plugin validate .claude/mods/oracle-firewall`; CI runs `npm --prefix tools/evals run check` and `check:guards` |
| **Estimated runtime** | ~2 seconds (measured 1.7 s for `check:guards`); probes are paid and gated, not part of sampling |

`claude plugin test` does not run these tests: they are `node:test` files, and the engine's test loader refuses the
`node:assert/strict` import.

---

## Sampling Rate

- **After every task commit:** Run the `node --test` command over the touched module's test file
- **After every plan wave:** Run the full suite command
- **Before `/gsd-verify-work`:** Full suite green, CI green, every probe set Lars approved recorded in the findings record
- **Max feedback latency:** 30 seconds

---

## Per-Task Verification Map

Task ids are `plan Tn`. Test paths: `G/` is `plugins/tddux/hooks/`, `F/` is `.claude/mods/oracle-firewall/hooks/`.

| Requirement | Task ids | Behavior | Test Type | Automated check | File Exists | Status |
|-------------|----------|----------|-----------|-----------------|-------------|--------|
| R1 / GUARD-02 | 40-03 T1, T2 | Armed only inside a step; hand-off stays armed; coach never arms; subagent per-loop arm | unit | `G/step-window.test.ts`, `G/call-verdict.test.ts`, `G/register.test.ts` | yes | green |
| R2 / GUARD-02 | 40-02 T1, T2, T3 | Every R2 form is an undo and is refused during a step | unit | `G/undo-forms.test.ts`, `G/git-undo-rules.test.ts`, `G/register.test.ts` | yes | green |
| R4 | 40-02 T2 | Reads and non-undo git pass | unit | `G/undo-forms.test.ts`, `G/register.test.ts` | yes | green |
| R6 | 40-02 T3, 40-03 T3 | Spellings caught; known misses stay misses and are named in README | unit + check | `G/undo-forms.test.ts`, `G/shell-segments.test.ts`, `tools/evals/guard-docs.test.ts` | yes | green |
| R5 / GUARD-03 | 40-03 T2, 40-06 T3 | Nothing checked outside a step | unit + probe (paid) | `G/step-window.test.ts`, `G/call-verdict.test.ts`, `G/register.test.ts`; 40-GIT-UNDO-PROBES.md | yes | green |
| R1 probe | 40-01 T2, T3; 40-06 T3 | Armed/unarmed read from the guard log | probe (paid, gated) | manual only | records yes; harness at `C:/tmp/slim-claude-p/guard-40/`, not committed | recorded |
| R7 / ORCL-02 | 40-04 T1, T2; 40-07 T3; 40-08 T1, T3 | Non-oracle callers refused, and the ban is turned on | unit + probe (paid) | `F/read-ban.test.ts`, `F/register.test.ts`, `tools/evals/guard-docs.test.ts` (settings) | yes | green |
| R9 / ORCL-03 | 40-04 T2; 40-07 T3; 40-08 T3 | Oracles pass with Read and Glob only | unit + probe (paid) | `F/read-ban.test.ts`, `F/register.test.ts` | yes | green |
| R8 | 40-04 T3; 40-07 T3 | Root-level search scrub | unit + probe (paid) | `F/scrub.test.ts`, `F/register.test.ts` | yes | green |
| R10 | 40-04 T2, T3 | Fail closed for store-naming calls only | unit | `F/store-path.test.ts`, `F/register.test.ts` | yes | green |
| R11 | 40-03 T3 | README no longer says "not a guard the plugin enforces" | check | `tools/evals/guard-docs.test.ts` | yes | green |
| R12 | 40-06 T3, 40-07 T3 | Findings record lists every probe with run id, cost, verdict, evidence, quoted yes | manual review | manual only | 40-ARM-PROBE.md, 40-GIT-UNDO-PROBES.md, 40-READ-BAN-PROBES.md | recorded |
| R3 | none | Recovery point and notice | n/a | not applicable under D-08 (every undo refused, no recovery point) | n/a | n/a |
| Structure | 40-03 T1, 40-04 T1 | Plugin and mod folder validate | check | `claude plugin validate` (local only, not in CI) | n/a | green |
| CI selection | 40-02 T1 (D-07) | `check:guards` runs both guard folders, and they hold tests | check | `tools/evals/guard-docs.test.ts` | yes | green |

---

## Wave 0 Requirements

- [x] `plugins/tddux/hooks/undo-forms.test.ts` -- rows U, P, S, K (40-RESEARCH.md, Test Row Inventory)
- [x] `plugins/tddux/hooks/step-window.test.ts` -- rows W
- [x] `.claude/mods/oracle-firewall/hooks/store-path.test.ts`, `read-ban.test.ts`, `scrub.test.ts` -- rows B, C, F
- [x] A guard-only tsconfig covering the pure modules and their tests, excluding both `register.ts` files
- [x] `.github/workflows/evals-check.yml`: guard `node --test` step and `.claude/mods/**` in its `paths`
- [x] A targeted local Stryker proof run on one guard module, then a CI mutation row (`guards-mutation.yml`; score from
  40-VERIFICATION.md, not rerun here)
- [x] Harness copy, at `C:/tmp/slim-claude-p/guard-40/` on this machine (the plan said `D:/tmp`)

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions / result |
|----------|-------------|------------|----------------------------|
| A `!` command naming the store (D-20) | R7 | A headless probe cannot type a `!` command | Done on 2026-12-31 (40-08-SUMMARY.md): Lars typed one that reads nothing. It ran with the guard loaded, and on a second try its output, the folder's name, was not withheld. D-20 was not met for `!` commands. Later that day a hook on `session.append` was added; Lars ran `/reload-plugins` and typed the command again, and Claude received the notice in place of the output. The command itself still runs: AR-40-05 (40-SECURITY.md) |
| Paid probe sets | R1, R2, R5, R7, R8, R9, R12 | Each set costs money and needs Lars's yes on count and cost | Run; recorded with Lars's quoted yes in the three probe records |

---

## Validation Sign-Off

- [x] All tasks have `<automated>` verify or Wave 0 dependencies (the three without are the Lars checkpoints: 40-06,
  40-07 and 40-08, Task 2)
- [x] Sampling continuity: no 3 consecutive tasks without automated verify
- [x] Wave 0 covers all MISSING references
- [x] No watch-mode flags
- [x] Feedback latency < 30s
- [x] `nyquist_compliant: true` set in frontmatter

**Approval:** validated by the gsd-nyquist-auditor, 2026-12-31

---

## Validation Audit 2026-12-31

Map rows: 15 (14 seeded, plus "CI selection").

| Class | Before | After |
|-------|--------|-------|
| COVERED | 9 | 12 |
| PARTIAL | 3 (R7, R11, CI selection) | 0 |
| MISSING | 0 | 0 |
| Manual only | 2 (R1 probe, R12) | 2 |
| Not applicable | 1 (R3) | 1 |

Gaps found 3, filled 3, escalated 0. All in `tools/evals/guard-docs.test.ts`:

- CI selection: `node --test` on a glob that matches no file exits 0 with 0 tests (measured, Node.js 26.15.1), so a
  moved guard folder would have passed `check:guards`.
- R7: nothing checked that `.claude/settings.json` turns the read ban on.
- R11: the removed README sentence was checked by a manual search only.

Measured: `check:guards` 790 of 790; `guard-docs.test.ts` 6 of 6; both type-checks and the three validations pass.

Open warning, no test added: the lexer is not linear on a long run of `>`. 50,000 characters took 106 ms, 100,000 took
430 ms, 200,000 took 4.7 s (Bash; PowerShell is alike), while 200,000 `a` took 7 ms. No Phase 40 requirement sets a time
limit, outside a step the command is never read, and a test with a limit would fail until
`plugins/tddux/hooks/shell-segments.ts` changes.

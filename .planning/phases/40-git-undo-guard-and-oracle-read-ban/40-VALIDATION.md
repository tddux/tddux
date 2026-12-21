---
phase: "40"
slug: "git-undo-guard-and-oracle-read-ban"
# status lifecycle: draft (seeded by plan-phase) -> validated (set by validate-phase section 6)
status: draft
nyquist_compliant: false
wave_0_complete: false
created: "2026-12-21"
---

# Phase 40 -- Validation Strategy

> Per-phase validation contract for feedback sampling during execution. Seeded from 40-RESEARCH.md, section
> "Validation Architecture".

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | `node:test` + `node:assert/strict` (Node.js type stripping; CI on Node 22, 24, 26) |
| **Config file** | none for the guards today -- Wave 0 adds a guard-only tsconfig |
| **Quick run command** | `node --test plugins/tddux/hooks/undo-forms.test.ts plugins/tddux/hooks/step-window.test.ts .claude/mods/oracle-firewall/hooks/store-path.test.ts .claude/mods/oracle-firewall/hooks/read-ban.test.ts .claude/mods/oracle-firewall/hooks/scrub.test.ts` |
| **Full suite command** | the quick command, then the guard tsconfig type-check, `claude plugin validate .` and `claude plugin validate .claude/mods/oracle-firewall`; CI runs `npm --prefix tools/evals run check` plus the new guard step |
| **Estimated runtime** | ~10 seconds (unit tests); probes are paid and gated, not part of sampling |

---

## Sampling Rate

- **After every task commit:** Run the `node --test` command over the touched module's test file
- **After every plan wave:** Run the full suite command
- **Before `/gsd-verify-work`:** Full suite green, CI green, every probe set Lars approved recorded in the findings record
- **Max feedback latency:** 30 seconds

---

## Per-Task Verification Map

Task ids are filled in by the planner's plans and confirmed by `/gsd-validate-phase`. Requirement-level map:

| Requirement | Behavior | Test Type | Automated Command | File Exists | Status |
|-------------|----------|-----------|-------------------|-------------|--------|
| R1 / GUARD-02 | Armed only inside a step; hand-off stays armed; coach never arms; subagent per-loop arm | unit | `node --test plugins/tddux/hooks/step-window.test.ts` | no -- W0 | pending |
| R2 / GUARD-02 | Every R2 form is an undo and is refused during a step | unit | `node --test plugins/tddux/hooks/undo-forms.test.ts` | no -- W0 | pending |
| R4 | Reads and non-undo git pass | unit | same | no -- W0 | pending |
| R6 | Spellings caught; known misses stay misses and are named in README | unit + check | same; `rg -F` per known-miss name in README.md | no -- W0 | pending |
| R5 / GUARD-03 | Nothing checked outside a step | unit + probe (paid) | step-window test; probe readout | no -- W0 | pending |
| R1 probe | Armed/unarmed read from the guard log | probe (paid, gated) | harness readout in `D:/tmp/slim-claude-p/guard-40/` | no -- harness copy | pending |
| R7 / ORCL-02 | Non-oracle callers refused | unit + probe (paid) | `node --test .claude/mods/oracle-firewall/hooks/read-ban.test.ts` | no -- W0 | pending |
| R9 / ORCL-03 | Oracles pass with Read and Glob only | unit + probe (paid) | same | no -- W0 | pending |
| R8 | Root-level search scrub | unit + probe (paid) | `node --test .claude/mods/oracle-firewall/hooks/scrub.test.ts` | no -- W0 | pending |
| R10 | Fail closed for store-naming calls only | unit | `node --test .claude/mods/oracle-firewall/hooks/store-path.test.ts` | no -- W0 | pending |
| R11 | README no longer says "not a guard the plugin enforces" | check | `rg -F "not a guard the plugin enforces" README.md` exits 1 | n/a | pending |
| R12 | Findings record lists every probe with run id, cost, verdict, evidence, quoted yes | check | findings record review | no | pending |
| R3 | Recovery point and notice | n/a | not applicable under D-08 (every undo refused, no recovery point) | n/a | n/a |
| Structure | Plugin and mod folder validate | check | `claude plugin validate .` | n/a | pending |

---

## Wave 0 Requirements

- [ ] `plugins/tddux/hooks/undo-forms.test.ts` -- rows U, P, S, K (40-RESEARCH.md, Test Row Inventory)
- [ ] `plugins/tddux/hooks/step-window.test.ts` -- rows W
- [ ] `.claude/mods/oracle-firewall/hooks/store-path.test.ts`, `read-ban.test.ts`, `scrub.test.ts` -- rows B, C, F
- [ ] A guard-only tsconfig covering the pure modules and their tests, excluding both `register.ts` files
- [ ] `.github/workflows/evals-check.yml`: guard `node --test` step and `.claude/mods/**` in its `paths`
- [ ] A targeted local Stryker proof run on one guard module, then a CI mutation row
- [ ] Harness copy in `D:/tmp/slim-claude-p/guard-40/`

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| A `!` command naming the store is refused (D-20) | R7 | A headless probe cannot type a `!` command | Lars runs `! ls .oracle` once in an interactive session after the ban lands; AGENTS.md records the result |
| Paid probe sets | R1, R2, R5, R7, R8, R9, R12 | Each set waits for Lars's yes on count and cost | Run only after the yes, recorded in the findings record |

---

## Validation Sign-Off

- [ ] All tasks have `<automated>` verify or Wave 0 dependencies
- [ ] Sampling continuity: no 3 consecutive tasks without automated verify
- [ ] Wave 0 covers all MISSING references
- [ ] No watch-mode flags
- [ ] Feedback latency < 30s
- [ ] `nyquist_compliant: true` set in frontmatter

**Approval:** pending

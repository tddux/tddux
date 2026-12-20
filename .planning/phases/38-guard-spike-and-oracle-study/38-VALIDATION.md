---
phase: "38"
slug: "guard-spike-and-oracle-study"
# status lifecycle: draft (seeded by plan-phase) -> validated (set by validate-phase section 6)
status: draft
nyquist_compliant: false
wave_0_complete: false
created: "2026-12-20"
---

# Phase 38 -- Validation Strategy

> Per-phase validation contract for feedback sampling during execution. The phase ships records, not code; each
> success criterion is checked against the records and the raw runs (38-RESEARCH.md, Validation Architecture).

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | none for the records; `claude plugin validate` and `tsc -p` for the throwaway mod |
| **Config file** | the mod's tsconfig, outside the mod folder, in `D:/tmp/slim-claude-p/guard-spike-38/` |
| **Quick run command** | `claude plugin validate D:/tmp/slim-claude-p/guard-spike-38/plugin` |
| **Full suite command** | the record checks in the map below |
| **Estimated runtime** | ~30 seconds |

---

## Sampling Rate

- **After every task commit:** ASCII scan and email allowlist scan on the changed record.
- **After every plan wave:** all record checks below.
- **Before verification:** all checks green; the gsd-verifier agent reaches the verdict.
- **Max feedback latency:** 60 seconds

---

## Per-Task Verification Map

Filled by the planner per task; the criterion-level checks are:

| Criterion | Requirement | Behaviour | Automated Command | Status |
|-----------|-------------|-----------|-------------------|--------|
| SC1 | GUARD-01 | No paid session before Lars's yes (given 2026-12-20, "1-2: OK") | file times of `runs/*.json` after the recorded yes; `costs.tsv` exists | pending |
| SC2 | GUARD-01 | One verdict per spike question, each shape row citing its mod-log files, each claim labelled | `rg -n "^## " 38-SPIKE-FINDINGS.md`; `rg -c "measured|inferred|documented"` | pending |
| SC2 cost | GUARD-01 | Total under the 2 USD hard stop, matching `costs.tsv` | a TypeScript read summing `total_cost_usd` (last result per process) | pending |
| SC2 model | GUARD-01 | Every run on Sonnet 5.5 | same read of `system/init` model and `modelUsage` keys | pending |
| SC3 | ORCL-01 | Study names each project's setup and the read-ban guard choice | `rg -n "^## " 38-ORACLE-STUDY.md` | pending |
| SC3 hygiene | ORCL-01 | No source read from a `.oracle/` folder | `rg -n "\.oracle/" 38-ORACLE-STUDY.md`, each hit read as a rule mention | pending |
| All | both | ASCII, banned words, email allowlist | `rg -n "[^\x00-\x7F]"` on both records; allowlist scan per AGENTS.md | pending |

---

## Wave 0 Requirements

- [ ] `D:/tmp/slim-claude-p/guard-spike-38/run-spike.ts` copy with the four changes, checked with `--dry-run`.
- [ ] Throwaway plugin (mod and stub skill) passing `claude plugin validate` and `tsc`.
- [ ] Throwaway repos for each shape, and `repo-market/` with the D-07 settings.
- [ ] `costs.tsv` ledger and the pre-run sum check.

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Workspace trust for the D-07 marketplace arm | GUARD-01 | Trust lives in `~/.claude.json`, outside the project; a headless run in an untrusted folder measures the trust gate, not consent | Lars accepts the trust dialog in one interactive `claude` start in `repo-market/`, or says yes to Claude setting and later removing the key |

---

## Validation Sign-Off

- [ ] All tasks have `<automated>` verify or Wave 0 dependencies
- [ ] Sampling continuity: no 3 consecutive tasks without automated verify
- [ ] Wave 0 covers all MISSING references
- [ ] No watch-mode flags
- [ ] Feedback latency < 60s
- [ ] `nyquist_compliant: true` set in frontmatter

**Approval:** pending

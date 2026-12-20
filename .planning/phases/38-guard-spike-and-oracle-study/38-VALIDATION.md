---
phase: "38"
slug: "guard-spike-and-oracle-study"
# status lifecycle: draft (seeded by plan-phase) -> validated (set by validate-phase section 6)
status: validated
nyquist_compliant: true
wave_0_complete: true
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

Criterion-level checks; the gsd-nyquist-auditor agent re-ran each command on 2026-12-20 (the commands come from the
38-01..04 plans' `<automated>` blocks).

| Criterion | Requirement | Behaviour | Automated Command | Status |
|-----------|-------------|-----------|-------------------|--------|
| SC1 | GUARD-01 | No paid session before Lars's yes (given 2026-12-20, "1-2: OK") | `readout.ts ... --after 2026-12-20T12:27:10Z`; run file times; `costs.tsv` | green (exit 0; every run 13:41Z-13:45Z) |
| SC2 | GUARD-01 | One verdict per spike question, each shape row citing its mod-log files, each claim labelled | `rg -n "^## " 38-SPIKE-FINDINGS.md`; `rg -c "measured|inferred|documented"` | partial: structure green (3/3 labelled verdicts, 22 cited mod-log files exist); the armed-snapshot path never ran, so Q2 is `inferred` and rests on the undo-forms selftest and the research probe |
| SC2 cost | GUARD-01 | Total under the 2 USD hard stop, matching `costs.tsv` | `readout.ts ... --max-total 2.00`; 1.80 ledger control | green (0.5406 USD over 6 runs; control refuses, exit 2) |
| SC2 model | GUARD-01 | Every run on Sonnet 5.5 | `readout.ts ... --expect-model claude-sonnet-5-5` | green (6 of 6) |
| SC3 | ORCL-01 | Study names each project's setup and the read-ban guard choice | `rg -n "^## " 38-ORACLE-STUDY.md` | green (7/7 sections, 51 claim rows, 4 choice lines) |
| SC3 hygiene | ORCL-01 | No source read from a `.oracle/` folder | `rg -n "\.oracle/" 38-ORACLE-STUDY.md`, each hit read as a rule mention | green (no source pattern; every hit a rule mention) |
| All | both | ASCII, banned words, email allowlist | `rg -n "[^\x00-\x7F]"` on the records; allowlist scan per AGENTS.md | green for ASCII and email; banned words enforced by the write hook, not re-scanned |

---

## Wave 0 Requirements

- [x] `D:/tmp/slim-claude-p/guard-spike-38/run-spike.ts` copy with the four changes, checked with `--dry-run`.
- [x] Throwaway plugin (mod and stub skill) passing `claude plugin validate` and `tsc`.
- [x] Throwaway repos for each shape, and `repo-market/` with the D-07 settings.
- [x] `costs.tsv` ledger and the pre-run sum check.

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual | Test Instructions |
|----------|-------------|------------|-------------------|
| Workspace trust for the D-07 marketplace arm | GUARD-01 | Trust lives in `~/.claude.json`, outside the project; a headless run in an untrusted folder measures the trust gate, not consent | Done: Lars said yes to Claude setting and later removing the key ("1: OK", 2026-12-20); `trust-show` prints `absent` |
| Interactive consent screen for a marketplace-installed mod | GUARD-01 | Headless runs cannot show the screen | Deferred to Phase 40 (38-VERIFICATION.md) |

---

## Validation Sign-Off

- [x] All tasks have `<automated>` verify or Wave 0 dependencies
- [x] Sampling continuity: no 3 consecutive tasks without automated verify
- [x] Wave 0 covers all MISSING references
- [x] No watch-mode flags
- [x] Feedback latency < 60s
- [x] `nyquist_compliant: true` set in frontmatter

**Approval:** gsd-nyquist-auditor, 2026-12-20 (PARTIAL on SC2 content only: a limit of the spike's measured
outcome, not a missing test; the auditor judged nyquist_compliant true with that caveat).

## Validation Audit

| Audit Date | Rows | Green | Partial | Missing | Run By |
|------------|------|-------|---------|---------|--------|
| 2026-12-20 | 7 + 4 Wave 0 | 10 | 1 | 0 | gsd-nyquist-auditor |

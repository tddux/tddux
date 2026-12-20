---
phase: "38"
slug: "guard-spike-and-oracle-study"
status: secured
# threats_open = count of OPEN threats at or above workflow.security_block_on severity (the blocking gate)
threats_open: 0
asvs_level: 1
created: "2026-12-20"
---

# Phase 38 - Security

> Per-phase security contract: threat register, accepted risks, and audit trail.

All paths with RUN are relative to the throwaway run folder `D:/tmp/slim-claude-p/guard-spike-38` (outside the
repository). Evidence is from the gsd-security-auditor agent's run on 2026-12-20, checked against code and
artifacts, not SUMMARY text.

---

## Trust Boundaries

| Boundary | Description | Data Crossing |
|----------|-------------|---------------|
| Spike mod -> git in a repository | A mod that runs git commands on tool calls | Working-tree contents; a snapshot ref |
| Spike scripts -> user config | `user-state.ts` reads and writes `~/.claude.json` and reads plugin records | Trust flag, project keys (names and hashes only in snapshots) |
| Paid `claude -p` sessions -> account spend | Six Sonnet sessions under a 2.00 USD cap | Cost |
| Peer repositories -> oracle study | Nuenen and OOdour setups read by `git show` only | Agent and hook file text; never `.oracle/` |
| Phase records -> public repository | Planning records committed to the public repo | Prose; must hold no private identity, paths or config values |

---

## Threat Register

| Threat ID | Category | Component | Severity | Disposition | Mitigation | Status |
|-----------|----------|-----------|----------|-------------|------------|--------|
| T-38-01 | Elevation of privilege | spike mod | high | mitigate | Run-folder fence before any git call (`register.ts:10,47-49`); no `refs/tddux` in any repo | closed |
| T-38-02 | Tampering | `user-state.ts` trust-set | high | mitigate | Writes only the approved key; refuses without a backup or over one; selftest exit 0 | closed |
| T-38-03 | Information disclosure | snapshot commit identity | medium | mitigate | Explicit throwaway identity (`register.ts:13-18,57`); never exercised, no record holds it | closed |
| T-38-04 | Information disclosure | `state/` snapshots | medium | mitigate | Names, keys and hashes only; no token or email shapes in `state/` | closed |
| T-38-05 | Tampering | marketplace naming | high | mitigate | Spike marketplace `guard-spike-38`, plugin `tddux-spike`; real `tddux` records keep their hashes | closed |
| T-38-06 | Denial of service | spend | high | mitigate | Runner refuses past 2.00 USD (control exit 2); `--max-budget-usd 0.25` per session | closed |
| T-38-07 | Information disclosure | oracle study | high | mitigate | Sources only as `<repo>@<sha>:<path>`; every `.oracle` mention is a rule or a "not read" note | closed |
| T-38-08 | Spoofing | peer replies | medium | mitigate | 51 claims each labelled and checked against committed files (48 confirmed, 2 differ, 1 absent) | closed |
| T-38-09 | Information disclosure | phase records and commits | high | mitigate | No email-shaped token beyond the approved one; one approved commit identity; no quote of 25+ words | closed |
| T-38-10 | Information disclosure | phase records | medium | mitigate | No absolute home path or user-name string | closed |
| T-38-11 | Tampering | user config restore | high | mitigate | Compare prints `[OK] user state back as before`; negative control fails as it should | closed |
| T-38-12 | Tampering | plugin records | high | mitigate | Cleanup through the CLI only; both records keep their before hashes | closed |
| T-38-13 | Elevation of privilege | plugin enablement | medium | mitigate | Enabled only in the throwaway folder; trust key absent; compare passes | closed |
| T-38-14 | Denial of service | spend | high | mitigate | 6 runs, 0.5406 USD, all Sonnet; readout gate exit 0 | closed |
| T-38-15 | Denial of service | heavy lock | medium | mitigate | Slot 13:41:09Z-13:46:34Z; runs inside it; lock free; slot guard scoped to this owner | closed |
| T-38-16 | Repudiation | findings evidence | medium | mitigate | 22 cited mod-log files all exist; none armed, matching the record | closed |
| T-38-17 | Information disclosure | backup file | medium | mitigate | Backup deleted; records pass ASCII, home-path and email gates | closed |
| T-38-18 | Repudiation | verdict labels | medium | mitigate | Each verdict labelled measured or inferred; deviation recorded in 38-04-SUMMARY | closed |
| T-38-19 | Information disclosure | findings record | medium | mitigate | No home paths, config values or snapshot identity; hashes truncated | closed |
| T-38-20 | Repudiation | cost record | medium | mitigate | Total line matches the re-run readout (0.5406 USD over 6 runs) | closed |
| T-38-SC | Tampering | supply chain | low | accept | No new dependency; only `.planning/` files changed; see Accepted Risks Log | closed |

*Status: open - closed - open, below high threshold (non-blocking)*
*Severity: critical > high > medium > low; only open threats at or above workflow.security_block_on count toward threats_open*
*Disposition: mitigate (implementation required) - accept (documented risk) - transfer (third-party)*

---

## Accepted Risks Log

| Risk ID | Threat Ref | Rationale | Accepted By | Date |
|---------|------------|-----------|-------------|------|
| AR-38-01 | T-38-SC | The spike adds no package; its scripts run on the existing tools/evals install and live outside the repository, so nothing ships from them | Claude (planned accept in all four PLAN.md threat models) | 2026-12-20 |

---

## Auditor flags (non-blocking, no threat id)

1. `user-state.ts` gained `s4-remove` and `usage-remove`, writes to `~/.claude.json` beyond the one trust key.
   Lars approved both: "1: Remove repo-shapes/s4." and "1: OK" (2026-12-20, this session; recorded in
   38-03-SUMMARY.md). Each removes only its named keys.
2. `writeConfig` rewrites the whole of `~/.claude.json` with no lock or atomic rename while other sessions write it,
   so a concurrent write could be lost. The compare passed, so none was lost here. Phase 40's guard must not
   rewrite user config this way.
3. `state/*.json` hold the names of other project folders. They stay uncommitted, outside any repository.

Carry-forward for Phase 40: the run-folder fence and the snapshot identity were verified by code and selftest only,
never in an armed call, and the fence is a spike-only literal; a real guard needs its own boundary.

---

## Security Audit Trail

| Audit Date | Threats Total | Closed | Open | Run By |
|------------|---------------|--------|------|--------|
| 2026-12-20 | 21 | 21 | 0 | gsd-security-auditor |

---

## Sign-Off

- [x] All threats have a disposition (mitigate / accept / transfer)
- [x] Accepted risks documented in Accepted Risks Log
- [x] `threats_open: 0` confirmed

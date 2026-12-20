---
phase: "29"
slug: "split-decision"
status: verified
# threats_open = count of OPEN threats at or above workflow.security_block_on severity (the blocking gate)
threats_open: 0
asvs_level: 1
created: "2026-12-14"
---

# Phase 29 - Security

> Per-phase security contract: threat register, accepted risks, and audit trail.

---

## Trust Boundaries

| Boundary | Description | Data Crossing |
|----------|-------------|---------------|
| repository -> public GitHub | cases, scaffold scripts, fixtures, FINDINGS.md, run-set.json, the decision record and PROJECT.md become public | maintainer identity, paths |
| local repository -> GitHub | spike branches stay local; committed review notes become public | variant skill text |
| spike branches -> gsd/v0.1.2 | variant text must never reach the milestone branch's plugins/tddux | shipped skill text |
| spike branches -> run set | a pinned SHA must match what was reviewed and validated | skill text under test |
| scaffold.sh -> plugin-eval sandbox | the script runs inside the CLI's temp sandbox for each twin run | files written to the sandbox |
| stub runs -> run-set folders | dry-run results must never reach a folder a paid run reads | result.json |
| harness -> metered Claude CLI | every started run spends money | spend |
| aggregate -> recheck.json | recheck keys a later run would pay for | spend |
| CLI output files -> reader | traces and result.json are parsed as untrusted input | eval records |
| this session -> shared machine | heavy parts compete with peer sessions for the machine | CPU, memory |
| orchestrator -> executor | a relayed ruling must be Lars's own words | approvals |

---

## Threat Register

| Threat ID | Category | Component | Severity | Disposition | Mitigation | Status |
|-----------|----------|-----------|----------|-------------|------------|--------|
| T-29-01 | Information disclosure | evals/tddux/routing-green-*, fixtures | high | mitigate | check-cases.ts email allowlist and ASCII scan (OK, 42 suites); allowlist-inversion scans before commits | closed |
| T-29-02 | Tampering | scaffold.sh in the -ws suites | medium | mitigate | relative paths only, no install or network; path shape test in green-asks.test.ts | closed |
| T-29-03 | Tampering | tracer stub results | medium | mitigate | tracer run set at D:/tmp/split-29/tracer-29, outside the repository | closed |
| T-29-04 | Tampering | plugins/tddux on gsd/v0.1.2 | high | mitigate | variants.ts baseline-tree check OK; plugins/tddux differs from beda28fc only by icon.png (Lars's instruction) | closed |
| T-29-05 | Information disclosure | spike branch commits | medium | mitigate | no spike branch on origin; spike commits under the public gmail | closed |
| T-29-06 | Repudiation | D-05 review | medium | mitigate | 29-INSTRUCTION-REVIEW.md committed by the orchestrator from two reviewer reports | closed |
| T-29-07 | Tampering | evals/results/split-29 | high | mitigate | dry run in D:/tmp/split-29/split-29-dry; no stub result under split-29 | closed |
| T-29-08 | Spoofing | first-skill.ts | high | mitigate | stub refusal without --allow-stub; stale-ref results listed and not counted; tests pass | closed |
| T-29-09 | Denial of service | first-skill.ts parsing | low | mitigate | zod safeParse and readJson; a bad file fails naming the file, never dropped silently | closed |
| T-29-10 | Tampering | recheck.json via --expand | medium | mitigate | Sonnet keys only, capped at recheckRuns, merged with mergeRecheck; 27 keys in the live file | closed |
| T-29-11 | Information disclosure | FINDINGS.md, run-set.json | medium | mitigate | email scan clean; only D:/tmp/split-29 paths outside the repository | closed |
| T-29-12 | Elevation of privilege | metered spend | high | mitigate | count, cost and stop rules committed before part S1; stop checks logged per part | closed |
| T-29-13 | Denial of service | heavy lock | medium | mitigate | withHeavyLock releases in finally; every part booked at most 30 minutes; R12 under Lars's quoted exception | closed |
| T-29-14 | Repudiation | model per run | medium | mitigate | plugin-eval refuses a model mismatch; 666 of 666 rows show the requested model | closed |
| T-29-15 | Tampering | resumability | medium | mitigate | one result.json per run; part rows committed; limit-stopped runs restarted, never counted as failed | closed |
| T-29-16 | Tampering | counted runs after a fix | high | mitigate | rerun sets old folders aside; stale excluded; stale 0 | closed |
| T-29-17 | Elevation of privilege | metered spend | high | mitigate | as T-29-12; aggregate only after the last paid part | closed |
| T-29-18 | Tampering | unreviewed skill text in a run | medium | mitigate | no fixes applied (29-SONNET-FIXES.md); run-set refs equal the reviewed spike tips | closed |
| T-29-19 | Repudiation | stage 2 call | low | mitigate | call recorded in 29-AFK-LOG.md and 29-DECISION.md before plan 06 acted | closed |
| T-29-20 | Elevation of privilege | stage 2 spend | high | mitigate | stage 2 deferred; no tpp-consult-only cell or folder | closed |
| T-29-21 | Elevation of privilege | aggregate recheck keys | high | mitigate | no run or rerun after the first successful aggregate; recheck.json holds only first-skill's 27 Sonnet keys | closed |
| T-29-22 | Repudiation | grading | medium | mitigate | crosscheck 2514 agree, 0 disagree, 0 unchecked, recorded in FINDINGS.md | closed |
| T-29-23 | Information disclosure | committed results | medium | mitigate | FIRST-SKILL.md and RESULTS.md name no path; email scan clean | closed |
| T-29-24 | Spoofing | Lars's ruling | high | mitigate | record pending until the ruling; ruling quoted verbatim; marks set only after it | closed |
| T-29-25 | Information disclosure | 29-DECISION.md, PROJECT.md, REQUIREMENTS.md | medium | mitigate | allowlist scan: only the public gmail | closed |
| T-29-SC | Tampering | npm installs | high | mitigate | no lockfile or dependency change since beda28fc | closed |

*Status: open / closed / open - below high threshold (non-blocking)*
*Severity: critical > high > medium > low - only open threats at or above workflow.security_block_on count toward threats_open*
*Disposition: mitigate (implementation required) / accept (documented risk) / transfer (third-party)*

### Auditor notes on closed rows

- T-29-04: plan 02's `git diff --quiet beda28fc..HEAD -- plugins/tddux` now exits 1 only for Lars's icon.png; the spike
  edits were made in the executor's own worktree rather than D:/tmp worktrees. No skill file changed on the milestone
  branch.
- T-29-10: residual, review IN-08: `--allow-stub --expand` could merge stub-derived keys into a real run set's
  recheck.json. Unused on split-29 (0 stub results); fix before the next metered run that uses --expand.
- T-29-12 / T-29-17: the stop rules are procedure, not code; part R12 (12 runs) has no written stop check, and was
  within limits after the fact. Lars's "1: OK" (2026-12-13T23:02Z) covers the run as executed.
- T-29-15: S2's part row reached FINDINGS.md with S2b's commit; the AFK log recorded S2's stop before S2b started.
- T-29-21: "aggregate runs once" was not met literally: one refused call, one successful run, then confirmation runs
  by the review fixer and the orchestrator. All came after the last paid part and added no recheck key.
- T-29-24: Lars's quoted words were checked as recorded text, not against his messages.

### Informational (no threat row)

- 4debdc00 narrowed aggregate's cases-tree guard mid-phase; WR-01 (b9b16f7a) and WR-03 (53028005) then shared it
  with first-skill.ts and added suite.json to a case's version.

---

## Accepted Risks Log

No accepted risks.

---

## Security Audit Trail

| Audit Date | Threats Total | Closed | Open | Run By |
|------------|---------------|--------|------|--------|
| 2026-12-14 | 26 | 26 | 0 | gsd-security-auditor (Opus 5.5) |

---

## Sign-Off

- [x] All threats have a disposition (mitigate / accept / transfer)
- [x] Accepted risks documented in Accepted Risks Log
- [x] `threats_open: 0` confirmed
- [x] `status: verified` set in frontmatter

**Approval:** verified 2026-12-14

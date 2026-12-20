---
phase: "31"
slug: "fold-rename"
status: verified
# threats_open = count of OPEN threats at or above workflow.security_block_on severity (the blocking gate)
threats_open: 0
asvs_level: 1
created: "2026-12-14"
---

# Phase 31 - Security

> Per-phase security contract: threat register, accepted risks, and audit trail.

---

## Trust Boundaries

From the six plans' `## Trust Boundaries` sections: run-set and suite names -> the file system (name guards);
recorded runs -> aggregate (era of a name); the 0.1.1 tag -> the parity check (git argv, no shell); shipped skill
text -> the routing gate and graders; local branch -> the public repository (maintainer identity); a metered eval run
-> spend (human gate).

---

## Threat Register

Severity threshold for blocking: high (`workflow.security_block_on`). Evidence: the auditor's report at 8e5746c1,
summarized; file:line references are at that commit.

| Threat ID | Category | Severity | Disposition | Mitigation | Status |
|-----------|----------|----------|-------------|------------|--------|
| T-31-01 | Tampering | medium | mitigate | run-set.ts:220 maps the suite name, cases.ts:240 asserts it against guards.ts namePattern (no `/` or `.`); schema validates every name field | closed |
| T-31-02 | Repudiation | medium | mitigate | recordedGeneration (run-set.ts:202-208) takes the oldest era of listed names and run folders; the loud missing-case throw stays; era tests in run-set and check-names pass (187) | closed |
| T-31-03 | Information disclosure | high | mitigate | 74 commits, 148 author/committer lines all the approved address (allowlist-inversion, positive control); no other email token or non-ASCII byte in 11,112 added lines | closed |
| T-31-SC | Tampering | low | accept | AR-31-01 | closed |
| T-31-04 | Tampering | medium | mitigate | green-asks generator writes the committed routing-tddux-green suites byte for byte (test passes); 3e25e6c3 renames differ only in 15 `name:` lines | closed |
| T-31-05 | Repudiation | low | mitigate | `git diff --quiet 1777b2c9 HEAD -- evals/results ':!evals/results/fold-31'` exits 0 | closed |
| T-31-06 | Tampering | high | mitigate | slug-mapped line multisets of the rename commit identical (1,647 lines, 0 residual) outside the 19 listed hand edits; released CHANGELOG sections byte-identical; no `tddux-tpp` under plugins/, README or .claude-plugin; WR-03 fix slug-only | closed |
| T-31-07 | Tampering | high | mitigate | identity.test.ts unchanged; checker changes are slug data; slugRe not widened; gate 229 rows and evasions 56/0/11 pass | closed |
| T-31-08 | Denial of service | medium | accept | AR-31-02 | closed |
| T-31-09 | Repudiation | medium | mitigate | parity-0-1-1.ts frees only the description scalar (WR-01), clamps the tail (IN-01), reads raw bytes with a status check and `ls-tree -z` (IN-02); 20/20 tests; independent check on 645dc7d7 | closed |
| T-31-10 | Tampering | low | accept | AR-31-03 | closed |
| T-31-11 | Spoofing | medium | mitigate | 31-05 pairs each description claim with a body line; D-09 fixes recorded; CHANGELOG discloses the changed description (WR-02, 9629edf9) | closed |
| T-31-12 | Tampering | high | mitigate | normalized rule-file diffs leave only the F2 re-anchor, the D-20 slugRe and import order; no verdict, expect, tracker or floor change in Phase 31 (the floor change is 31.1-03's) | closed |
| T-31-13 | Elevation of privilege | high | mitigate | 31-06 is `autonomous: false` with a blocking-human gate; FINDINGS.md quotes Lars's "1-3: OK" (b3dfa7bb) before the run lock; spend 11.58 USD under the 20 USD stop | closed |
| T-31-14 | Repudiation | medium | mitigate | run-set cells pinned to 645dc7d7 and d8d0def5, RESULTS.md refs match; cases tree unchanged during the run | closed |
| T-31-15 | Information disclosure | low | mitigate | no local user path in the committed fold-31 files (positive control); run folders gitignored | closed |

---

## Accepted Risks Log

| Risk ID | Threat Ref | Rationale | Accepted By | Date |
|---------|------------|-----------|-------------|------|
| AR-31-01 | T-31-SC | No package, dependency or lockfile is added or installed; only `check` script lines in two package.json files changed (measured). | plans 31-01..06; recorded by Claude | 2026-12-14 |
| AR-31-02 | T-31-08 | Consumers whose saved prompts call `/tddux:tddux-tpp` break; the CHANGELOG Unreleased entry names the breaking change, the replacement command and that no alias is kept, under Removed. Removing the command is Claude's reading (29-DECISION.md:147) of Lars's 2026-12-13 fold ruling; Lars approved the v0.2.0 milestone that follows from it ("1-4: OK", 2026-12-14). | plan 31-03; recorded by Claude | 2026-12-14 |
| AR-31-03 | T-31-10 | The parity check passes git arguments from a fixed tag and folder as argv with no shell (stage.ts:21). | plan 31-04; recorded by Claude | 2026-12-14 |

---

## Residuals (outside the register)

- No standing check fails if `tddux-tpp` returns to shipped files (D-09 finding 6); deferred to the milestone review.
- `.claude/skills/tddux-green-workspace/evals/evals.json` still holds `"skill_name": "tddux-tpp"`, left by D-03.
- The parity CLI reports differences at HEAD because Phase 31.1 changed the skill body; it is a one-time Phase 31
  gate (D-10), closed on 645dc7d7.

---

## Security Audit Trail

| Audit Date | Threats Total | Closed | Open | Run By |
|------------|---------------|--------|------|--------|
| 2026-12-14 | 16 | 16 | 0 | gsd-security-auditor at 8e5746c1 |

---

## Sign-Off

- [x] All threats have a disposition (mitigate / accept / transfer)
- [x] Accepted risks documented in Accepted Risks Log
- [x] `threats_open: 0` confirmed
- [x] `status: verified` set in frontmatter

**Approval:** verified 2026-12-14 (auditor verdict SECURED; accepted risks rest on plan decisions and are reported to
Lars at the review gate)

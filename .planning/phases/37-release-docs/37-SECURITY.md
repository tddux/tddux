---
phase: "37"
slug: "release-docs"
status: verified
# threats_open = count of OPEN threats at or above workflow.security_block_on severity (the blocking gate)
threats_open: 0
asvs_level: 1
created: "2026-12-20"
---

# Phase 37 - Security

> Per-phase security contract: threat register, accepted risks, and audit trail.

---

## Trust Boundaries

| Boundary | Description | Data Crossing |
|----------|-------------|---------------|
| local branch -> public repository | CHANGELOG, READMEs, manifests, coach text, records and commits become public at push | text, author identity |
| release text -> users' installs | users follow the migration note to change their commands and settings | commands, settings |
| `~/.claude` (private) -> `.planning/` (public) | paths and phrases from private files enter a committed record | file paths, matched phrases |
| Lars's approval -> metered spend | money is spent only on his own words for an exact count and price | approvals, run counts, USD |
| model session -> run folder | sessions edit and run code in copies below D:/tmp | files, test reports |
| coach text -> people guided through a green | a person follows the coach's account of what the green step picks | skill text |

---

## Threat Register

Verdict reached by gsd-security-auditor at b9d2a8f3 (phase range acbcbcc0^..9ee9ffc1, checks at HEAD). Threat model:
ASVS L1, block on high, in all 4 plans. T-37-SC is one row for the same threat in every plan.

| Threat ID | Category | Component | Severity | Disposition | Mitigation | Status |
|-----------|----------|-----------|----------|-------------|------------|--------|
| T-37-01 | Information disclosure | commits and docs carrying a non-approved email, a home path or a non-ASCII byte | high | mitigate | 172 author and committer identities in acbcbcc0^..HEAD all the approved gmail; 0 email tokens in messages; 7,796 added lines hold 16 email tokens, all the approved gmail, and 0 non-ASCII bytes; positive controls fired | closed |
| T-37-02 | Tampering | release text describing behavior the skill does not have | medium | mitigate | 37-01-SUMMARY.md citation table, one row per bullet; fix gates hold at HEAD; 37-REVIEW.md WR-01 and WR-02 fixed (9afec7bd, c52998b8) | closed |
| T-37-03 | Denial of service | a README or manifest spelling the removed command | medium | mitigate | no `tddux-tpp` outside CHANGELOG.md (control: 15 hits there); retired-names.test.ts and identity.test.ts pass | closed |
| T-37-04 | Tampering | the version in two places drifting | low | mitigate | shipped-contract.test.ts ties the newest CHANGELOG heading and tag link to plugin.json 0.2.0; marketplace.json has no version | closed |
| T-37-05 | Information disclosure | private user-scope text quoted into the public list | medium | mitigate | 15 rows; every matched-phrase cell is `tddux:tddux-tpp` or `tddux-tpp`; kinds are 2-4-word labels | closed |
| T-37-06 | Information disclosure | a home path or email in the list or SUMMARY | medium | mitigate | every path cell starts `~/.claude/`; email, home-path and non-ASCII scans empty | closed |
| T-37-07 | Tampering | a user-scope file edited by the plan | medium | mitigate | `sha256sum -c` of the six listed files: 6/6 OK at audit time | closed |
| T-37-08 | Elevation of privilege | a metered run without Lars's yes on count and price | high | mitigate | blocking-human checkpoint in 37-03-PLAN.md; transcript order: Lars's reply 22:23:36Z, ruling commit 22:24:00Z, first run 22:25:16Z; 52 runs as approved; Lars confirmed the quote 2026-12-20 ("1: OK") | closed |
| T-37-09 | Denial of service | spend past the 20 USD stop | high | mitigate | 52 result.json files sum to 11.0971 USD; no reruns or rechecks; stop rules in FINDINGS.md | closed |
| T-37-10 | Repudiation | the run measuring another plugin or cases tree | medium | mitigate | rel arms at 9c253d50, base arms at d8d0def5; one cases tree for all 52 runs, equal to the committed trees; no plugin or case drift during the run | closed |
| T-37-11 | Tampering | the pass rule loosened after the numbers | medium | mitigate | Pass rule, graders and stop rules sections byte-identical to c56c115f | closed |
| T-37-12 | Denial of service | runs colliding with another session's heavy work | medium | mitigate | eval.ts took the heavy lock per part (20 and 25 minutes booked); status read before each part; both parts under 30 minutes. Notices to named peers not checked (no artifact records them) | closed |
| T-37-13 | Information disclosure | a committed record carrying a home path, email or non-ASCII byte | medium | mitigate | only FINDINGS.md, RESULTS.md and run-set.json tracked under release-37; scans empty | closed |
| T-37-14 | Tampering | coach text stating a green outcome the green step does not have | medium | mitigate | 37-04-SUMMARY.md cites the source line ranges; pins red first; WR-03 (db01b0a0) pins the step 4 pointer | closed |
| T-37-15 | Elevation of privilege | a skill-text change accepted without the four reviews | high | mitigate | REVIEW-LOG has four `Verdict: pass` lines; transcripts show four separate review agents; log committed before 37-03 began | closed |
| T-37-16 | Repudiation | the release run pinned at a tree other than the reviewed one | medium | mitigate | `Final plugin commit: 9c253d50...` in the review log; all 26 rel runs record pluginTree equal to `9c253d50:plugins/tddux` | closed |
| T-37-17 | Information disclosure | a commit or the review log carrying an email, home path or non-ASCII byte | high | mitigate | as T-37-01; review log and 37-04-SUMMARY.md scans empty, paths repo-relative | closed |
| T-37-18 | Denial of service | a coach pointer that does not resolve | low | mitigate | check-skills.ts resolves every plugin-root path in the coach; both targets exist; check-skills OK | closed |
| T-37-SC | Tampering | npm/pip/cargo installs | low | accept | no package or lockfile changed in the phase range; through HEAD only the `check` script list in tools/evals/package.json changed (no dependency); the template build reused its existing build | closed (accepted, AR-37-01) |

---

## Accepted Risks Log

| Risk ID | Threat Ref | Rationale | Accepted By | Date |
|---------|------------|-----------|-------------|------|
| AR-37-01 | T-37-SC | no dependency or lockfile changed and no session ran an install; premise measured by the auditor | Lars, "1. Accept AR-37-01 for T-37-SC (installs): OK" | 2026-12-20 |

---

## Notes from the audit (not failed mitigations)

1. Shipped plugin text changed after REL 9c253d50 (milestone review, 43a8c8fc onward). The release run did not measure
   it; under the UNRESOLVED-2 default the PR #9 body must list it before the merge, and the body does not yet.
2. 37-04-SUMMARY.md writes its final-commit line in a longer form than the plan's verify pattern; the review-log line
   37-03 reads matches.
3. The pre-approval time in FINDINGS.md's Ruling reads "about 23:40 local"; the transcript has it at 23:31 local.
   Both precede part 2.
4. Part 2 booked 25 minutes against 20 in the FINDINGS booking table; within the 30-minute rule.
5. CHANGELOG bullets added by the milestone review (feb84734) have no row in the 37-01 citation table; the
   milestone review owns them.
6. heavy-lock.ts keeps no history; T-37-12 evidence comes from the transcript.

---

## Security Audit Trail

| Audit Date | Threats Total | Closed | Open | Run By |
|------------|---------------|--------|------|--------|
| 2026-12-20 | 19 | 18 | 1 (low, non-blocking) | gsd-security-auditor |
| 2026-12-20 | 19 | 19 | 0 | Lars accepted AR-37-01 |

---

## Sign-Off

- [x] All threats have a disposition (mitigate / accept / transfer)
- [x] Accepted risks documented in Accepted Risks Log (AR-37-01 accepted by Lars)
- [x] `threats_open: 0` confirmed
- [x] `status: verified` set in frontmatter

**Approval:** verified 2026-12-20, AR-37-01 accepted by Lars the same day

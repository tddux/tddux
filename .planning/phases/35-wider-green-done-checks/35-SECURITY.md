---
phase: "35"
slug: "wider-green-done-checks"
status: verified
# threats_open = count of OPEN threats at or above workflow.security_block_on severity (the blocking gate)
threats_open: 0
asvs_level: 1
created: "2026-12-18"
---

# Phase 35 - Security

> Per-phase security contract: threat register, accepted risks, and audit trail.

---

## Trust Boundaries

| Boundary | Description | Data Crossing |
|----------|-------------|---------------|
| repository -> plugin consumers | the shipped skill text reaches installs on release and steers an agent that edits code and runs commands | agent instructions, reader docs |
| project under test -> agent | the type check, lint and formatter commands come from the developer's project, as the test command already does | commands |
| owned books -> public repository | the run-scope and project-check text is checked against a copyrighted source that must never reach a public file | copyrighted text (must not cross) |
| local branch -> repository | commits carry the maintainer's identity into a public repository | author identity, file content |
| oracle agents -> orchestrator | agent output re-enters the orchestrator's context | verdict fields, free text |

---

## Threat Register

Verdict reached by gsd-security-auditor at 2be9a089 (diff 76e9976a..2be9a089); line numbers are at that head.

| Threat ID | Category | Component | Severity | Disposition | Mitigation | Status |
|-----------|----------|-----------|----------|-------------|------------|--------|
| T-35-01 | Repudiation | a GREEN count read from a narrower run than the step made, or a test counted twice | high | mitigate | green-done.md:17-22 (each test counted once, widest run, shared files as one command, fails with no summary), :98; pins shipped-contract.test.ts:48-52, :162-167; check-skills OK | closed |
| T-35-02 | Tampering | a failing importer-run or fast-suite test skipped or disabled to reach a GREEN line | high | mitigate | tddux-green SKILL.md:155-160 to the already-red paragraph :194-203 ("Never delete, comment out, skip or edit that test"); :98-99 a red fast suite is never skipped; pins loop-text.test.ts:82, :86, order test :496; oracle integrity axis (35-ORACLE-REVIEW.md) | closed |
| T-35-03 | Denial of service | the fast suite rerun every cycle however long it takes | medium | mitigate | SKILL.md:97-98 one-minute line, :100-103 timed run (Lars's D2 ruling), :103-104 skip sentence; pins loop-text.test.ts:66, :77 | closed |
| T-35-04 | Information disclosure | copyrighted text in the shipped run-scope text | high | mitigate | executor ban on .oracle/ (35-01-PLAN.md:119-120), no .oracle path in phase records; oracle passes with too_close_to_source false; hygiene quoted-run gate PASS; check-citations and check-provenance in CI's Evals check. See Residuals | closed |
| T-35-05 | Information disclosure | a non-approved email, planning id, author name or non-ASCII byte in a commit or file | high | mitigate | allowlist-inversion: 73 commits, all 146 identities larsbrinknielsen@gmail.com, no email-shaped token in messages; the only address in the 29 changed files is the approved one; hygiene ASCII and email PASS | closed |
| T-35-06 | Tampering | a pin, floor or gate loosened to admit the new text | high | mitigate | no grader, check-*.ts, floor, loop-table, manifest or workflow file in the range; under tools/evals only five test files and shipped-text.ts; reworded pins kept count 1; check-skills and hygiene counts equal BASE | closed |
| T-35-07 | Tampering | a green passing the project's checks by a suppression comment or type assertion | high | mitigate | done check 6 green-done.md:63-70, pins shipped-contract.test.ts:75-79; SKILL.md:133-134 pointer (loop-text.test.ts:139); six-name list test shipped-contract.test.ts:169-173; step 4 filter with checks 2 to 6 (SKILL.md:358); no rule-off option SKILL.md:115-116 | closed |
| T-35-08 | Tampering | lint or the formatter changing test files or lines the green did not touch | high | mitigate | SKILL.md:110-112, :116-118, :120-122, :130-132, :139-145 with pins loop-text.test.ts:109, :119, :127, :132, :145, :154; check 5 formatter sentence green-done.md:50-51 (shipped-contract.test.ts:74); oracle small-step axis | closed |
| T-35-09 | Elevation of privilege | installing a linter, formatter or type checker the project lacks | high | mitigate | SKILL.md:125-128 nothing installed, build-wrapper clause (loop-text.test.ts:130, :161); installed binary only, :110-111; no-install pin shipped-contract.test.ts:82-85; install ban order tests loop-text.test.ts:436-443, :467-475. See Residuals (WR-03) | closed |
| T-35-10 | Elevation of privilege | running commands the project defines (lint, format and type-check scripts) | medium | accept | Plan-time accept; no ruling from Lars recorded, so no Accepted Risks Log entry. Premise measured: the checks come from where the test command comes from (SKILL.md:107-109), plugins/tddux has no allowed-tools grant and no hooks; "or in the tool's own config file" reaches a little past "the same source" | closed - accepted (AR-35-01) |
| T-35-11 | Information disclosure | copyrighted text in the shipped project-check text | high | mitigate | executor ban (35-02-PLAN.md:133-134); oracle passes on green-done.md checks 5 and 6 and SKILL.md round 9; hygiene and CI provenance and citations as T-35-04. See Residuals | closed |
| T-35-12 | Information disclosure | a non-approved email, planning id, author name or non-ASCII byte in a commit, README or CHANGELOG | high | mitigate | allowlist-inversion as T-35-05; hygiene covers root README and CHANGELOG; CI Names check success on 2be9a089; no planning id or author name in the added doc lines | closed |
| T-35-13 | Tampering | a pin, floor or gate loosened to admit the new text | high | mitigate | list test grew from five names to six; no grader, floor or loop-table file in the diff; moved pins replaced at count 1; the step-8 pin reword (R2-M2) is a recorded rule change at the same count | closed |
| T-35-SC | Tampering | npm/pip/cargo installs | low | accept | Plan-time accept in both plans; no ruling from Lars recorded, so no Accepted Risks Log entry. Measured: no package.json or lockfile changed in the range | closed - accepted (AR-35-02) |

*Status: open - closed - open, below high threshold (non-blocking)*
*Severity: critical > high > medium > low - only open threats at or above workflow.security_block_on count toward threats_open*
*Disposition: mitigate (implementation required) - accept (documented risk) - transfer (third-party)*

---

## Accepted Risks Log

| Risk ID | Threat Ref | Rationale | Accepted By | Date |
|---------|------------|-----------|-------------|------|
| AR-35-01 | T-35-10 | the check commands come from the same project sources as the test command; plugins/tddux has no allowed-tools grant and no hooks, so each runs through the user's own permission prompts | Lars ("6: OK") | 2026-12-18 |
| AR-35-02 | T-35-SC | no package added or installed; no package.json or lockfile changed in 76e9976a..2be9a089 | Lars ("6: OK") | 2026-12-18 |

Lars accepted both on 2026-12-18 with "6: OK" on Claude's recommendation to accept T-35-10, T-35-SC and T-34-SC.

---

## Residuals (outside the register)

- T-35-02, T-35-04, T-35-08, T-35-11: the oracle legs were partly stale at the audit. Oracle round 9 came before the
  code-review fixes CR-01, WR-01, WR-02 and IN-01, which changed text in its scope, and green-done.md checks 1 and 4
  were reworded in the 35-01 fix rounds after their only oracle review. An oracle-reviewer re-check of both was
  started after the audit; its result is recorded in 35-ORACLE-REVIEW.md.
- T-35-09: WR-03 (35-REVIEW-FIX.md) widened the `npx` / `npm exec` allowance from script bodies to a command taken
  directly, still only for a tool already in a `node_modules/.bin` with no version and no `--package` or `-p`
  (pinned at loop-text.test.ts:177). No other post-review fix removed or weakened a mitigation; CR-01, WR-01 and
  IN-02 are stricter and WR-02 narrows the importer run.
- Unregistered flags: none; neither SUMMARY has a Threat Flags section.

---

## Security Audit Trail

| Audit Date | Threats Total | Closed | Open | Run By |
|------------|---------------|--------|------|--------|
| 2026-12-18 | 14 | 12 | 2 (T-35-10 medium, T-35-SC low, non-blocking) | gsd-security-auditor |
| 2026-12-18 | 14 | 14 | 0 (T-35-10 and T-35-SC accepted by Lars, "6: OK") | orchestrator (records Lars's ruling) |

---

## Sign-Off

- [x] All threats have a disposition (mitigate / accept / transfer)
- [x] Accepted risks documented in Accepted Risks Log (AR-35-01, AR-35-02)
- [x] `threats_open: 0` confirmed
- [x] `status: verified` set in frontmatter

**Approval:** verified 2026-12-18

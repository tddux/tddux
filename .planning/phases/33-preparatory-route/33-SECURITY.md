---
phase: "33"
slug: "preparatory-route"
status: verified
# threats_open = count of OPEN threats at or above workflow.security_block_on severity (the blocking gate)
threats_open: 0
asvs_level: 1
created: "2026-12-15"
---

# Phase 33 - Security

> Per-phase security contract: threat register, accepted risks, and audit trail.

---

## Trust Boundaries

| Boundary | Description | Data Crossing |
|----------|-------------|---------------|
| repository tooling -> shipped text | the loop table and its check prove the skills' routes end; the skill text follows them | loop contract (repository-only code) |
| repository -> CI | checks and mutation runs reach CI through the workspace scripts and the `loop-table` shard row | test and mutation results |
| repository -> plugin consumers | shipped skill text and references reach installs on release and steer an agent that edits code, skips tests and reverses edits | agent instructions |
| tddux-green -> tddux-red -> tddux-refactor -> tddux-red | the preparation hand-back, the set-aside, and the return for the same test | hand-back phrases, skip state |
| local branch -> repository | commits carry the maintainer's identity into a public repository | author identity, file content |

---

## Threat Register

| Threat ID | Category | Component | Severity | Disposition | Mitigation | Status |
|-----------|----------|-----------|----------|-------------|------------|--------|
| T-33-01 | Tampering | check-loop-table.ts passing a hollow table | high | mitigate | Tests with the free guard removed give the two set-aside findings (check-loop-table.test.ts:169-180); two-start unused-edge test (:98); CLI rows checked in full (:263-275); loop-table mutation row (workspace-mutation.yml:75-78), break 100, shard passed in CI run 49416742045 at 2b4aaed4; CLI GREEN, 149 states | closed |
| T-33-02 | Denial of service | endless green -> preparation -> green path | medium | mitigate | Both preparation edges carry the `preparation` once flag (loop-table.ts:64, :70); per-route seeded cycle tests (check-loop-table.test.ts:153-157); GREEN from both starts | closed |
| T-33-03 | Information disclosure | non-approved email or planning id in a commit or file | high | mitigate | Allowlist-inversion over 62595386..295035d1: only the approved gmail; workspace-layout.test.ts 15/15; direct planning-id scan of added lines outside .planning: 0 hits (control 382) | closed |
| T-33-04 | Tampering | the not-open path as a back door | high | mitigate | tddux-green SKILL.md:87-100; pins loop-text.test.ts:93-108; check-5 phrases shipped-contract.test.ts:73-79; green-done.md check 2 byte-identical to the phase start; 33-02 and 33-03 instruction reviews fixed | closed |
| T-33-05 | Denial of service | endless green -> red -> green preparation loop | medium | mitigate | "A test is prepared once at most" and the already-prepared-once stop, pinned (loop-text.test.ts:105-108, cross-skill phrase test); loop-table once flag; GREEN | closed |
| T-33-06 | Tampering | routing gate loosened for the new hand-back | high | mitigate | handoffs.ts changed only the floor (2 to 3) and its comment; handoff-entries.ts only gained lines (EDG5 at :60); loop table untouched in 33-02; evasions 57 CAUGHT / 0 OPEN at 0660da78, with shipped text and evasion sources unchanged to HEAD; gate 229 rows, 0 FAIL | closed |
| T-33-07 | Information disclosure | email, planning id, author or framework name, non-ASCII in seam-order.md and other new text | high | mitigate | Allowlist as T-33-03; provenance 198, citations 198, hygiene 202/199 (each one above the pre-33-02 record); seam-order.md has no framework or author name; no non-ASCII byte in shipped files | closed |
| T-33-08 | Tampering | the skip as a way out | high | mitigate | Skip-budget and spent-budget undo pins (loop-text.test.ts:213-218, :233-235); goal sentence unchanged; loop-table set-aside findings tested (check-loop-table.test.ts:109, :123, :169-180, :201-242) | closed |
| T-33-09 | Tampering | an undo through git that discards uncommitted work | high | mitigate | "Never undo through git" in tddux-red, pinned (loop-text.test.ts:206); check-skills.ts:58-71 rule, check-skills.test.ts 122/122; tddux-refactor SKILL.md:74 unchanged. Residual: AR-33-02 | closed |
| T-33-10 | Tampering | edits reconstructed from memory after a compaction | medium | mitigate | "stop and report instead of reconstructing them" (loop-text.test.ts:227) and the stop-list clause (:224), pinned | closed |
| T-33-11 | Elevation of privilege | the preparatory entry used for extra tidying or a behaviour change | medium | mitigate | "apply only the refactorings tddux-red named, with no other tidying" pinned (loop-text.test.ts:289); stop when a test passes right after a preparation, pinned (:205, :207-209); review G5. Lars's human check under 33-VERIFICATION is still open | closed |
| T-33-12 | Tampering | a new routing edge or a loosened gate | high | mitigate | Gate 229 rows, 0 FAIL; tddux-red has no hand-back and forwards only to tddux-green; tddux-refactor has neither; hand-back and forward scans on tddux-red exit 1 (control 3). See Residuals for the `takesIt` change | closed |
| T-33-13 | Information disclosure | email, planning id, author name or non-ASCII byte | high | mitigate | As T-33-03 and T-33-07; checker counts at their records | closed |
| T-33-SC | Tampering | npm/pip/cargo installs | low | accept | AR-33-01 | closed |

*Status: open - closed - open, below high threshold (non-blocking)*
*Severity: critical > high > medium > low - only open threats at or above workflow.security_block_on count toward threats_open*
*Disposition: mitigate (implementation required) - accept (documented risk) - transfer (third-party)*

---

## Accepted Risks Log

| Risk ID | Threat Ref | Rationale | Accepted By | Date |
|---------|------------|-----------|-------------|------|
| AR-33-01 | T-33-SC | No package, dependency or lockfile is added or installed; node_modules reach worktrees only as junctions to the main checkout. Measured: no package.json, lockfile or other dependency manifest changed in 62595386..295035d1. | plans 33-01, 33-02 and 33-03 (plan-time accept) | 2026-12-15 |
| AR-33-02 | T-33-09 (residual) | "Never undo through git" is an instruction only; no hook or deny rule enforces it, and the phase adds two hand-undo paths. A skill-scoped hook stays on for the whole session once a tddux skill loads and is dropped on resume (spike, AFK log 2026-12-15); a mod could scope a guard to the step. README.md:106-107 tells users the rule is not enforced. Deferred to backlog item 999.8 in ROADMAP.md. | Lars, 2026-12-15: "1: Defer to a later milestone" | 2026-12-15 |

---

## Residuals (outside the register)

- T-33-12: the `takesIt` expected counts changed from [1,0,1,0] to [0,0,1,0] in instruction review fix G17, against the plan's "expected counts unchanged". The rule still lives in tddux-green 7(b), pinned at loop-text.test.ts:237, and in green-done.md. Review rulings also removed three pin rows; each obligation is still pinned. Neither loosens the gate.
- T-33-03: workspace-layout.test.ts scans planning ids only in non-test source comments; the plan text also names tests. A direct scan of this phase's added lines covered the test files.
- T-33-08: the goal sentence "no skip it added still in place" is present and unchanged but has no pin.
- CI: the review-fix changes to loop-table.ts and check-loop-table.ts (WR-01, WR-02, IN-03) were pushed at 77a57420; their loop-table mutation run and the Evals check are read before the phase closes.

---

## Security Audit Trail

| Audit Date | Threats Total | Closed | Open | Run By |
|------------|---------------|--------|------|--------|
| 2026-12-15 | 14 | 14 | 0 | gsd-security-auditor |

---

## Sign-Off

- [x] All threats have a disposition (mitigate / accept / transfer)
- [x] Accepted risks documented in Accepted Risks Log
- [x] `threats_open: 0` confirmed
- [x] `status: verified` set in frontmatter

**Approval:** verified 2026-12-15

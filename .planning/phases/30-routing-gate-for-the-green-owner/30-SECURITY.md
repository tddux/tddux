---
phase: "30"
slug: "routing-gate-for-the-green-owner"
status: verified
# threats_open = count of OPEN threats at or above workflow.security_block_on severity (the blocking gate)
threats_open: 0
asvs_level: 1
created: "2026-12-14"
---

# Phase 30 - Security

> Per-phase security contract: threat register, accepted risks, and audit trail.

---

## Trust Boundaries

| Boundary | Description | Data Crossing |
|----------|-------------|---------------|
| file tree -> gate and checkers | the routing gate, check-skills.ts and check-hygiene.ts trust the folder listing under plugins/tddux/skills to say which skills exist | folder names (public) |
| shipped skill text -> gate | the gate reads asks, destinations and hand-off phrases from text that later phases rewrite | shipped Markdown (public) |
| evasion entry table -> file system | entries name paths the evasion suite copies, renames and rewrites | paths and text edits, applied to a temporary copy only |
| local branch -> repository and GitHub | commits carry the maintainer's identity; a push publishes them and starts CI | commit identity and content (public repo) |

---

## Threat Register

Severity threshold for blocking: high (`workflow.security_block_on`).

| Threat ID | Category | Component | Severity | Disposition | Mitigation | Status |
|-----------|----------|-----------|----------|-------------|------------|--------|
| T-30-01 | Repudiation | skillFoldersIn / skillListFindings | medium | mitigate | an unreadable folder yields no folders, so every list entry is reported; the gate row is a FAIL, never a skip (step-skills.ts, step-skills.test.ts, skill-list.ts) | closed |
| T-30-02 | Tampering | plugins/tddux shipped text | high | mitigate | `git diff --quiet 06a5f9b6 -- plugins/tddux` exits 0 at the final commit (positive control on a commit that did change it) | closed |
| T-30-03 | Information disclosure | new files and commits | high | mitigate | author and committer over 06a5f9b6..HEAD are only the approved address; allowlist-inversion over the changed files and commit messages; no non-ASCII byte | closed |
| T-30-04 | Denial of service | CI on the new import | medium | mitigate | push path, Evals shard seen entry, staged copies and check-script lines, guarded by mutation-rows.test.ts and both workspace-layout.test.ts files | closed |
| T-30-05 | Information disclosure | hygiene scan coverage of skill trees | high | mitigate | the skill-trees row compares hygieneSkillTrees with the folders both ways; tddux-coach joined the scan; scopeFloor 200/197 | closed |
| T-30-06 | Tampering | test fixtures | medium | mitigate | every fixture tree is made with mkdtempSync under os.tmpdir() and removed after; renames stay inside the copy | closed |
| T-30-07 | Repudiation | a filtered check-skills run | low | mitigate | the doing-list comparison runs on every full run; a filtered run skips it, pinned by tests | closed |
| T-30-08 | Information disclosure | commits and fixtures | high | mitigate | as T-30-03; the foreign address in check-hygiene.test.ts is assembled from parts with a reserved top-level domain | closed |
| T-30-09 | Tampering | handoffs.ts hand-back edges | medium | mitigate | every slug read is checked against the allowed edges of its own kind; cross-kind cases pinned; entries EDG1, EDG2 caught | closed |
| T-30-10 | Repudiation | handoffs.ts floors and forward phrase | medium | mitigate | floor values equal 0.1.1's and count SKILL.md only (restored in 2c55ddf2 after review fix 2a582efb had counted every Markdown file); the forward phrase only reads more; entry EDG4 caught | closed |
| T-30-11 | Repudiation | handBacksIn wording limit | low | accept | see Accepted Risks Log AR-30-01; ceiling entry M11f | closed |
| T-30-12 | Information disclosure | commits | high | mitigate | as T-30-03 | closed |
| T-30-13 | Tampering | coverage.ts | high | mitigate | every routing sentence on the checked surfaces is covered by a class the seam routes to its destination, or is a listed role sentence; entries COV1-COV3, CLS6, M16, M16b caught; limits recorded as ceilings M16c, M16d, CLS6b | closed |
| T-30-14 | Repudiation | roleSentences ledger | medium | mitigate | exact whole-sentence match per surface; stale entries and keys outside the checked surfaces fail; thermos-claude review of 30-04 | closed |
| T-30-15 | Repudiation | coverage.ts and collisions.ts on an unreadable surface | medium | mitigate | an undeclared or unparsed surface is a FAIL row with its reason (context.ts surface reads) | closed |
| T-30-16 | Tampering | collisions.ts | medium | mitigate | registry check and seam-sentence check; COL1 caught; the one-token limit is ceiling COL2 | closed |
| T-30-17 | Information disclosure | commits and probe scripts | high | mitigate | as T-30-03; probes stayed in the session scratchpad | closed |
| T-30-18 | Tampering | evasion folder operations | high | mitigate | anchored patterns confine `file` and `to`; operations resolve against a temporary copy root only; refused forms pinned in shape.test.ts | closed |
| T-30-19 | Repudiation | a folder operation left applied | medium | mitigate | undo in `finally`; the skills tree's hash map must match; final GREEN check on the copy | closed |
| T-30-20 | Repudiation | mutation score from a stale run | medium | mitigate | forced dispatches of both mutation workflows on the last commit, every row read by name, rerun after any later fix (30-05-PLAN.md) | closed |
| T-30-21 | Information disclosure | pushed commits | high | mitigate | identity check over the pushed range before each push | closed |
| T-30-22 | Denial of service | CI minutes | low | mitigate | at most three survivor rounds, then the open rows go to Lars | closed |
| T-30-SC | Tampering | package installs | low | accept | see Accepted Risks Log AR-30-02 | closed |

*Status: open / closed / open - below high threshold (non-blocking)*
*Severity: critical > high > medium > low - only open threats at or above workflow.security_block_on count toward threats_open*
*Disposition: mitigate (implementation required) / accept (documented risk) / transfer (third-party)*

---

## Accepted Risks Log

| Risk ID | Threat Ref | Rationale | Accepted By | Date |
|---------|------------|-----------|-------------|------|
| AR-30-01 | T-30-11 | The hand-back rule reads one phrase shape: "hand(s) back to <slug>" or "hand(s) it back to <slug>", case-insensitive, over whitespace-flattened text; the slug is `tddux-` plus letters and may follow backticks, asterisks, underscores or an opening link bracket. Edges are read in every Markdown file of the skill's folder; the floor counts SKILL.md only. Unread: another word between the verb and "back" (entry M11f), other verbs or spellings, a slug not written as `tddux-<letters>`, other markup before the slug. A wrong-target hand-back in such a wording passes while the shipped "hand back to tddux-red" stays. The shape is the shipped wording and is locked by decision D-09; a test pins the unread wordings; M11f records the ceiling (the forward counterpart is M11c). | plan 30-03 (D-09); recorded by Claude in the AFK run | 2026-12-14 |
| AR-30-02 | T-30-SC | No package, dependency or lockfile is added or installed in this phase; the only package.json changes are `check` script lines. | plan 30-01..05; recorded by Claude in the AFK run | 2026-12-14 |

---

## Residuals (outside the register)

- Review finding IN-03 (30-REVIEW.md, open): a folder under plugins/tddux/skills that has no SKILL.md is in no ASCII or email scan. It sits outside T-30-05's "skill tree" wording and predates this phase.
- Review finding IN-02 (30-REVIEW.md, open): an undo that throws in the evasion runner hides the original error; containment holds because the copy root is deleted in `finally`.
- The thermos-claude reviewer pair has not yet reviewed the gate-rule changes made by the review and audit fixes (d89d66bf..2c55ddf2); the orchestrator runs it before the phase closes.

---

## Security Audit Trail

| Audit Date | Threats Total | Closed | Open | Run By |
|------------|---------------|--------|------|--------|
| 2026-12-14 | 23 | 21 | 2 (below threshold) | gsd-security-auditor at e407eef2 |
| 2026-12-14 | 23 | 23 | 0 | gsd-security-auditor re-check of T-30-10 and T-30-11 at 3c13d485 |

---

## Sign-Off

- [x] All threats have a disposition (mitigate / accept / transfer)
- [x] Accepted risks documented in Accepted Risks Log
- [x] `threats_open: 0` confirmed
- [x] `status: verified` set in frontmatter

**Approval:** verified 2026-12-14 (auditor verdict; accepted risks AR-30-01 and AR-30-02 rest on plan decisions and are reported to Lars at the review gate)

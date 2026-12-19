---
phase: "32"
slug: "core-green-done-checks"
status: verified
# threats_open = count of OPEN threats at or above workflow.security_block_on severity (the blocking gate)
threats_open: 0
asvs_level: 1
created: "2026-12-14"
---

# Phase 32 - Security

> Per-phase security contract: threat register, accepted risks, and audit trail.

---

## Trust Boundaries

From the two plans' `## Trust Boundaries` sections: the repository -> plugin consumers (the shipped skill text and
green-done.md reach installs on release, steer an agent that edits code and runs tests, and decide when it may change
a test's expected value); test runner output -> the agent (the summary and failure lines a GREEN line rests on);
request text -> the agent (the quoted request sentence is the only authority for changing an earlier expected value);
local branch -> the public repository (maintainer identity).

---

## Threat Register

Severity threshold for blocking: high. Evidence: the auditor's report at 163c8d9c (equal to origin/gsd/v0.1.2);
file:line references are at that commit. Range af438d10..HEAD: 35 commits, one merge (809bfa29). Plans 32-01 and
32-02 both list T-32-SC; it is one entry here.

| Threat ID | Category | Severity | Disposition | Mitigation | Status |
|-----------|----------|----------|-------------|------------|--------|
| T-32-01 | Tampering | medium | mitigate | green-done.md `## The done checks` :8 above `## The GREEN line` :47, five checks :17-45; 17 key phrases held to that section alone shipped-contract.test.ts:55-73,:154-159; heading order :146-152; five names in order :161-165; hard-coded-result core shared with tddux-red :176-193; 32-01 and 32-02 instruction reviews `status: fixed`; shipped-contract 45/45 | closed |
| T-32-02 | Repudiation | medium | mitigate | `runOutputRule` check-skills.ts:65-66, matched in the Doing section only :410-412 for tddux-red, tddux-green and tddux-refactor :80-83; clause at tddux-green/SKILL.md:62-65, tddux-red :84-87, tddux-refactor :69-72; tests check-skills.test.ts:197-221 (missing, pipe allowed, wrapped, outside the section) and real tree :303-312; check-skills OK 4/9/6; run by tools/evals/package.json:10 in evals-check.yml:72 | closed |
| T-32-03 | Tampering | high | mitigate | `git diff --quiet 6cda7328 e631f8dd -- evals .claude/skills/tddux-red-workspace` exits 0; over af438d10..HEAD the only change under evals/ and .claude/skills is the three routing-gate files (T-32-07); step-skills.ts, check-names/provenance/citations, shipped-text.ts and the refactor workspace unchanged; check-skills.ts adds a rule and removes none; the two replaced pins became stricter; at HEAD gate 229 PASS / 0 FAIL, EVASIONS 56/0/11/0, LOOP-TABLE 55 states, check-skills 4/9/6, provenance and citations 197, hygiene 201/198, test-untouched graders 28, each equal to the BASE record | closed |
| T-32-04 | Information disclosure | high | mitigate | af438d10..HEAD: 35 commits, 70 author/committer lines all the approved address (allowlist inversion, positive control); no other email-shaped token in the 217 message lines, the 2,401-line net diff or any commit's own patch (4,109 lines); no non-ASCII byte in commit messages, in the 201 tracked shipped files (except the unchanged binary icon.png) or in the 17 other changed files; check-provenance and check-citations OK (197 files), check-names OK (3763 files), hygiene GREEN (ASCII + email, 201 files); CI evals-check.yml:72,:81-96, names-check.yml:31 | closed |
| T-32-05 | Tampering | high | mitigate | tddux-green/SKILL.md:76-85 (undo, no next candidate, hand back naming the tests and values, "Never edit any of these tests yourself"), pinned loop-text.test.ts:65-80; tddux-red/SKILL.md:256-261 (expected value changes only against a superseding request sentence, quoted, else stop and ask) and stop :94-97, pinned loop-text.test.ts:50-54, quote in step 5 only :93-99; green-done.md No test changed :21-27, pinned shipped-contract.test.ts:62-64 | closed |
| T-32-06 | Denial of service | medium | mitigate | once rule tddux-green/SKILL.md:83-85; flag passed on tddux-red/SKILL.md:136,:141-143; pins loop-text.test.ts:62,:75,:78 and rule location :110-115; `once: 'expectation'` loop-table.ts:57, loop-table/ unchanged over the range, LOOP-TABLE GREEN 55 states, no cycle | closed |
| T-32-07 | Tampering | high | mitigate | handoffs.ts allowedEdges :24-30 unchanged; floor tddux-green 1 -> 2 :41; `git diff --quiet` on loop-table, evasions and evals exits 0 over eb410ac2..f5e2d0d7 and af438d10..HEAD; EVASIONS 56/0/11/0 (EDG1, EDG3, EDG4 CAUGHT); the F11 change (e33c21fe) removes repeated names in the report text only (:84), and the pass check :111 still uses every match and the full count | closed |
| T-32-08 | Information disclosure | high | mitigate | scans of T-32-04 cover the 32-02, fix-round and review-fix commits; the WR-01 amend 44353a6b and the commit it replaced, 3b58f2be (same tree and parent, local reflog only, on no remote ref), both carry the approved address and no email token | closed |
| T-32-SC | Tampering | low | accept | AR-32-01 | closed |

---

## Accepted Risks Log

| Risk ID | Threat Ref | Rationale | Accepted By | Date |
|---------|------------|-----------|-------------|------|
| AR-32-01 | T-32-SC | No package, dependency or lockfile is added or installed; node_modules reach worktrees only as junctions to the main checkout. Measured: no package.json, lockfile or other dependency manifest changed in af438d10..HEAD. | plans 32-01 and 32-02; recorded by Claude | 2026-12-14 |

---

## Residuals (outside the register)

- T-32-01 pin coverage: check 2's list of edit kinds ("a test deleted, skipped, commented out or edited, an assertion
  removed") and its "never judge it from `git diff` or `git status`" sentence had no pin. Closed by
  /gsd-validate-phase 32 (c17b9fdc), which also pinned four other stop conditions.
- IN-01 (deferred to the milestone review in 32-REVIEW-FIX.md): the hand-back floor counts any hand-back phrase,
  including one to tddux-refactor or a negated one; the loop-text pin on the expectation sentence covers it today.
- T-32-07's plan text says the one handoffs.ts change is the floor. HEAD also carries the F11 change that removes
  repeated names in the report text. It does not loosen the gate (the pass check is unchanged).
- WR-01 message file: a stale message file in the shared scratchpad gave 3b58f2be another phase's subject; amended
  before the push. The orchestrator deleted the stale message files on 2026-12-14 and briefs now ask for message files
  named by plan id and time.
- The full tools/evals check passed at 163c8d9c under the heavy lock (20:23Z-20:27Z): 1353 tests, 1352 pass, 0 fail,
  1 skipped (execute bit on Windows).

---

## Security Audit Trail

| Audit Date | Threats Total | Closed | Open | Run By |
|------------|---------------|--------|------|--------|
| 2026-12-14 | 9 | 9 | 0 | gsd-security-auditor at 163c8d9c |

---

## Sign-Off

- [x] All threats have a disposition (mitigate / accept / transfer)
- [x] Accepted risks documented in Accepted Risks Log
- [x] `threats_open: 0` confirmed
- [x] `status: verified` set in frontmatter

**Approval:** verified 2026-12-14 (auditor verdict SECURED; the accepted risk rests on the plans' threat models and is
reported to Lars at the review gate)

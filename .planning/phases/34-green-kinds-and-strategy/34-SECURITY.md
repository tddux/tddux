---
phase: "34"
slug: "green-kinds-and-strategy"
status: verified
# threats_open = count of OPEN threats at or above workflow.security_block_on severity (the blocking gate)
threats_open: 0
asvs_level: 1
created: "2026-12-15"
---

# Phase 34 - Security

> Per-phase security contract: threat register, accepted risks, and audit trail.

---

## Trust Boundaries

| Boundary | Description | Data Crossing |
|----------|-------------|---------------|
| repository -> plugin consumers | the shipped skill text, the kinds index and the eleven kind leaves reach installs on release and steer an agent that edits code and runs tests; README and CHANGELOG tell readers what it does | agent instructions, reader docs |
| owned books -> public repository | leaf content is checked against copyrighted books that must never reach a public file | copyrighted text (must not cross) |
| outside instructions -> the green step | a brief or review steers the green; the outside-ruling leaf decides what wins | instructions |
| oracle agents -> orchestrator | agent output re-enters the orchestrator's context | verdict fields, free text |
| repository checks -> shipped plugin | the SKILL.md size rule and the loop model gate what ships | check results |
| local branch -> repository | commits carry the maintainer's identity into a public repository | author identity, file content |

---

## Threat Register

| Threat ID | Category | Component | Severity | Disposition | Mitigation | Status |
|-----------|----------|-----------|----------|-------------|------------|--------|
| T-34-01 | Tampering | a kind as a back door to escape TPP ranking or the done checks | high | mitigate | tddux-green SKILL.md:257-260 (a cue match is that kind, never both), :265-266 (open the leaf to confirm), :268-269 (done checks 2-5 drop candidates), :284-285 (a kind goes to step 8), :308-313 (done checks before every GREEN line); green-done.md:76-77 "a kind's move takes its place"; pins leaf-read-text.test.ts:60, loop-text.test.ts:139, :142, :337; leaf shape green-kinds.test.ts:58-72; instruction reviews 34-01, 34-03, 34-04. See Residuals | closed |
| T-34-02 | Information disclosure | copyrighted book text in kind-error-path.md | high | mitigate | No .oracle/ path in 048a3c7e..9b9b2d15 (.oracle is git-ignored); 34-01-SUMMARY.md:144-147; too_close_to_source is a revise cause (34-ORACLE-MODEL.md:103, :109); error path passes on both books (34-ORACLE-REVIEW.md:17-20); provenance and citations OK (210 files); hygiene no-verbatim GREEN (211 files), quoteThreshold 120 (check-hygiene.ts:25) | closed |
| T-34-03 | Information disclosure | email, planning id, author name or non-ASCII byte in 34-01 commits or files | high | mitigate | Allowlist-inversion over 048a3c7e..9b9b2d15: 84/84 commits author and committer email approved, no email-shaped token on any added line or commit message, no byte above 0x7F; hygiene ASCII (214) and email rows PASS; provenance and citations reach both new files | closed |
| T-34-04 | Tampering | a gate loosened to admit the new text | high | mitigate | scopeCounts 214/211 (check-hygiene.ts:27) equals the measured counts, rose monotonically 202/199 -> 214/211 (903b8a4b..9d4325e5), and check-hygiene.test.ts now pins it exactly; Doing-section example rule unchanged (shipped-contract.test.ts:125); no grader file (evals/fixtures/graders), handoffs.ts or evasion source changed; the change-kind list pin moved to an exact pin (green-kinds.test.ts:384-391). See Residuals (WR-02) | closed |
| T-34-05 | Tampering | instruction-like text in an oracle agent's output | medium | mitigate | 34-ORACLE-MODEL.md:105-111 and 34-ORACLE-REVIEW.md:3-4 (act on verdict fields only); oracle and oracle-reviewer have tools Read, Glob (.claude/agents/oracle.md:15, oracle-reviewer.md:15), unchanged in the range | closed |
| T-34-06 | Tampering | the size rule covering only some SKILL.md files, or miscounting | medium | mitigate | check-skills.ts:42 skillLineLimit, :193-199 checkLength, called in checkDoingSkill (:357) and checkCoach (:472); tests check-skills.test.ts:521 (500), :524-525 (499), :529 (CRLF), :533 (no final newline), :586 (coach), 127/0; CLI OK; Evals mutation success at a2ead70e (run 49448997397) and 6e60e01d (run 49482321335), both containing ef63182e | closed |
| T-34-07 | Denial of service | a route that makes the loop endless | medium | mitigate | loop-table.ts 24 edges at BASE and HEAD, comments only changed; LOOP-TABLE GREEN, 149 states; reachable-green pin with seeded copy (loop-table.test.ts), 13/0; check-loop-table.test.ts 32/0 | closed |
| T-34-08 | Information disclosure | non-approved email or planning id in a comment | high | mitigate | Allowlist-inversion as T-34-03; red workspace-layout.test.ts 15/0; planning-id scan of the 1603 added lines outside .planning: 0 hits (control 188 in .planning) | closed |
| T-34-09 | Tampering | whole-first-green exemption used for any big step | high | mitigate | Step 7 sentence scoped to the first test of a new unit and to Obvious Implementation (SKILL.md:304-307), pinned (loop-text.test.ts:172-176); leaf kind-whole-first-green.md:7-10, :16-17, :19-22, :36-37, pinned (green-kinds.test.ts:219-224); oracle tdd-by-example round 2 pass and beck-blog round 1 pass (34-ORACLE-REVIEW.md:29-30); first-test walk (34-03-CYCLE-LOG.md:199); review W1-W4. See Residuals (D-22) | closed |
| T-34-10 | Denial of service | an endless run of in-place fixes | medium | mitigate | SKILL.md:72-76; kind-fix-in-place.md:14-18 (fix once, a second red undoes, one next candidate, then stop); pins loop-text.test.ts:177-178, green-kinds.test.ts:191-194; no green -> green edge pinned with a seeded copy (loop-table.test.ts) | closed |
| T-34-11 | Tampering | an outside ruling used to weaken, skip or edit a passing test | high | mitigate | kind-outside-ruling.md:13-17, pinned (green-kinds.test.ts:179-185); done check 2 (green-done.md:21-27) has no hunk in 048a3c7e..9b9b2d15; SKILL.md:262-265 pinned (loop-text.test.ts:145-146) | closed |
| T-34-12 | Tampering | two moves routed through a new hand-back | medium | mitigate | 3 hand-back sentences in tddux-green SKILL.md (:81, :90, :296), as at BASE; none in references; kind-two-moves.md takes step 7(a)'s hand-back; RGR-ROUTING GREEN, 0 FAIL; handoffs.ts:41 floor unchanged; LOOP-TABLE GREEN, 149 states | closed |
| T-34-13 | Information disclosure | book text, author name or planning id in a 34-03 leaf | high | mitigate | Blind authoring (34-03-SUMMARY.md:154-155); every book-backed leaf ends on an oracle-reviewer pass; provenance and citations 210 files; hygiene GREEN; no author name or book title in kinds.md or the 11 leaves. See Residuals | closed |
| T-34-14 | Information disclosure | non-approved email or non-ASCII byte in a commit | high | mitigate | Allowlist-inversion as T-34-03; no byte above 0x7F on added lines or in commit messages; hygiene ASCII and email rows PASS | closed |
| T-34-15 | Denial of service | a bounded-loop green without its bound | medium | mitigate | kind-bounded-loop.md:14-18; green-done.md:41-44 check 4 clause; pins green-kinds.test.ts:267-268, :281-286, :350-360 and shipped-contract.test.ts:62-63; 34-04 review K7, R2-4, W2-2 | closed |
| T-34-16 | Tampering | the data kind shipping a table keyed by the tests' inputs | high | mitigate | kind-data.md:3, :7-8 (the request gives the value in full), :14-17 (names the No memorizing table check); kinds.md:13; pins green-kinds.test.ts:300-302; check 3 (green-done.md:28-37) runs on every candidate (SKILL.md:268-269) and before every GREEN line (:308-313) | closed |
| T-34-17 | Tampering | a no-book leaf drifting from accepted practice | medium | mitigate | Field-use line at kind-mechanism.md:10, kind-data.md:10, kind-bounded-loop.md:10, pinned (green-kinds.test.ts:393-408); oracle non-contradiction rounds 1 and 2 (34-ORACLE-REVIEW.md:43-46); 34-04 review overlap findings K3, K4, R2-3, W2-1. See Residuals | closed |
| T-34-18 | Information disclosure | book text, author, planning id or email in a 34-04 leaf, README or CHANGELOG | high | mitigate | Provenance and citations 210 files (207 + 3); planning-id scan of README.md and CHANGELOG.md: 0; no author name on added doc lines; hygiene ASCII, email and no-verbatim GREEN; allowlist-inversion as T-34-03. See Residuals | closed |
| T-34-SC | Tampering | npm/pip/cargo installs | low | accept | Plan-time accept in all four plans; no ruling from Lars recorded, so no Accepted Risks Log entry. Measured: the only dependency manifest changed is tools/evals/package.json, its check script line only; devDependencies and every lockfile unchanged | closed - accepted (AR-34-01) |

*Status: open - closed - open, below high threshold (non-blocking)*
*Severity: critical > high > medium > low - only open threats at or above workflow.security_block_on count toward threats_open*
*Disposition: mitigate (implementation required) - accept (documented risk) - transfer (third-party)*

---

## Accepted Risks Log

| Risk ID | Threat Ref | Rationale | Accepted By | Date |
|---------|------------|-----------|-------------|------|
| AR-34-01 | T-34-SC | no package added or installed; the only manifest change is tools/evals/package.json's check script line, devDependencies and every lockfile unchanged | Lars ("6: OK") | 2026-12-18 |

Lars accepted T-34-SC on 2026-12-18 with "6: OK" on Claude's recommendation to accept T-35-10, T-35-SC and T-34-SC.

---

## Residuals (outside the register)

- T-34-01: the clause "never both a transformation and a kind" (SKILL.md:259-260) lost its own pin in c013f82d; leaf-read-text.test.ts:60 now ends at "even when the list names part of its change". The rule is present; a reword of that clause alone would pass every test.
- T-34-09: the plan's "the leaf requires Fake It first and no smaller first test" was replaced by D-22 (34-CONTEXT.md:134-149, settled by the oracle): Obvious Implementation on a first test, and a first test shrunk only when too big to get green quickly. The old wording is pinned absent (green-kinds.test.ts:334). The leaf's "a big step on any test but the first of a new unit is not this kind either" (kind-whole-first-green.md:36-37) has no pin; the step 7 scope sentence does.
- T-34-12: handoffs.ts holds a floor of 3 hand-backs, not an exact count; a fourth "hand back to tddux-red" sentence along an allowed edge would pass the gate. Measured 3, equal to BASE.
- T-34-13: kind-outside-ruling.md's final text was judged on the D-19 oracle route, which has no too_close_to_source field; its one oracle-reviewer run (round 1) flagged none. The 34-04 no-book leaves are in the same position (T-34-18 does not list the field).
- T-34-17: no record says one reviewer read kinds.md and all eleven leaves together for cue overlaps (34-04-PLAN.md:148-149); the 34-04 review's overlap findings cover the new leaves against error path, condition edit and reuse.
- T-34-18: 34-04-SUMMARY.md does not state that its executor read nothing under .oracle/ (34-01 and 34-03 do).
- T-34-04: WR-02 (34-REVIEW.md): the kind-leaf GREEN-example test required an example only for rows with a named move. Fixed after the audit in 93446a81 (every form but `none` needs an example; seeded test failed first).
- Unregistered flag: 34-04 instruction review K1 (34-04-INSTRUCTION-REVIEW.md:25) found an edit loop in kind-data.md steered by run output, which can carry text from data files others wrote. Fixed in 351acdf5 (kind-data.md:14-16, "the request, never the output, gives the value"), pinned at green-kinds.test.ts:302 and :306, old clause pinned absent at :340.
- CI: Evals mutation run 49499388635 at 2cff831f was cancelled by the push of f153340c (the WR-01 fix); the first mutation run over the fixed green-kinds.ts, check-skills.ts and shipped-text.ts is run 49510295260 at f153340c.

---

## Security Audit Trail

| Audit Date | Threats Total | Closed | Open | Run By |
|------------|---------------|--------|------|--------|
| 2026-12-15 | 19 | 18 | 1 (T-34-SC, low, non-blocking) | gsd-security-auditor |
| 2026-12-18 | 19 | 19 | 0 (T-34-SC accepted by Lars, "6: OK") | orchestrator (records Lars's ruling) |

---

## Sign-Off

- [x] All threats have a disposition (mitigate / accept / transfer)
- [x] Accepted risks documented in Accepted Risks Log (AR-34-01)
- [x] `threats_open: 0` confirmed
- [x] `status: verified` set in frontmatter

**Approval:** verified 2026-12-15

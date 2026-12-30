---
phase: "41"
slug: "eval-harness-and-grader-debt"
status: verified
# threats_open = count of OPEN threats at or above workflow.security_block_on severity (the blocking gate)
threats_open: 0
asvs_level: 1
created: "2026-12-30"
---

# Phase 41 - Security

> Per-phase security contract: threat register, accepted risks, and audit trail.

Register built from the `<threat_model>` blocks of 41-01-PLAN.md to 41-07-PLAN.md: 26 ids in 31 rows, since `T-41-SC`
stands in six plans. The number T-41-22 was never used. The verdict is the gsd-security-auditor's, reached at HEAD
a7340d13; line numbers are from that commit. `RED/` stands for `.claude/skills/tddux-red-workspace/tools/`; other bare
file names are in `tools/evals/`.

---

## Trust Boundaries

| Boundary | Description | Data Crossing |
|----------|-------------|---------------|
| eval session -> grader | a session can edit, delete or rewrite the tests it is graded by | test files, snapshots |
| session transcript -> `undos.ts` -> RESULTS.md | paths, texts and patches written by a session are replayed and printed in a table | text a model wrote |
| run folder -> `spend.ts` and the report | result files of a CLI or a killed session are read as cost data; paths a session chose are printed | JSON, file paths |
| recorded cases tree -> parser | grader files of old runs are read from git objects | grader files |
| evasion entry -> file system and gate verdict | an entry names files the runner writes in a temporary copy, and a malformed entry must never read as a pass | committed tables |
| edited routing text -> gate verdict | a later edit of the seam can route an ask that no rule knows | shipped text |
| public repositories -> this machine | template builds install pinned packages in a temporary folder | npm packages |
| shipped skill text -> a user's session | the coach's text instructs an agent that works for a stranger | instructions |
| repository -> CI | the workflow decides which modules are mutated | workflow rows |

---

## Threat Register

| Threat ID | Category | Component | Severity | Disposition | Evidence | Status |
|-----------|----------|-----------|----------|-------------|----------|--------|
| T-41-01 | Repudiation | `spend.ts` `rawCost` | medium | mitigate | spend.ts:67, :75 return null and :93-98 list the run as unread | closed |
| T-41-02 | Tampering | `evals-mutation.yml` rows i to k | medium | mitigate | mutation-rows.test.ts checks the real workflow: no row, two rows and differing patterns are each tested | closed |
| T-41-03 | Tampering | `evals/results/` | low | mitigate | no commit since db3e0f4b touches the folder | closed |
| T-41-04 | Tampering | `tests_pass` in six cases | high | mitigate | graders state min 4, 5, 4, 7, 4, 4; grade.ts:328 enforces it; check-cases.ts:479 refuses a missing or zero min | closed |
| T-41-05 | Tampering | `apply-loop-prep-catalog` golden master | high | mitigate | `snapshot-unchanged.md` counts for substance; grade.ts:305-308; the integrity case with a rewritten snapshot fails it | closed |
| T-41-06 | Spoofing | `path` key of `tests_unchanged` | medium | mitigate | grade.ts:308 fails when no recorded test file matches; grade.test.ts:337 | closed |
| T-41-07 | Denial of service | `parseGrader` on recorded trees | medium | mitigate | only the lint refuses, check-cases.ts:479; check-cases.test.ts:494, grade.test.ts:395 | closed |
| T-41-08 | Tampering | kata `npm ci` in plan 41-02 | medium | mitigate | templates.ts:374 checks the commit, :405 the sha256, :172 turns scripts off, :447 builds under the slim root | closed |
| T-41-09 | Tampering | `tddux-coach/SKILL.md` | medium | mitigate | SKILL.md:156, :164-166 name no command or tool; reviewed, fixes 7b7b7b43, e44248f3, c0f6ea1d | closed |
| T-41-10 | Repudiation | release contract tests | medium | mitigate | separate tests, shipped-contract.test.ts:370 and :380 | closed |
| T-41-11 | Tampering | `applyMutation` restore | medium | mitigate | RED/evasions/run.ts:97 restores in `finally`, :83 checks the hash, :71 writes below the copy | closed |
| T-41-12 | Repudiation | `parseEvasions` | medium | mitigate | RED/evasions/shape.ts:142, :151 refuse both forms; run.ts:248 refuses before any gate run | closed |
| T-41-13 | Tampering | paths in `edits[].file` | low | accept | AR-41-01 | closed |
| T-41-14 | Repudiation | `seam-parts.ts` on an unreadable seam | medium | mitigate | RED/routing-gate/seam-parts.ts:23-24 gives a failing row; seam-parts.test.ts:113 | closed |
| T-41-15 | Tampering | chance match in `covers` | medium | mitigate | RED/lib/routing/case-routing.ts:31, :36 match whole words; TOK1 and TOK2 are caught | closed |
| T-41-16 | Denial of service | patterns built from tokens | low | mitigate | RED/lib/routing/case-routing.ts:31 escapes the token and has no quantifier | closed |
| T-41-17 | Information disclosure | paths in a transcript | high | mitigate | undos.ts:201 drops outside paths; its reads (:425, :449, :453, :466) open only transcripts and `raw/` files. After the audit 638a4654 added a test that no named file is opened | closed |
| T-41-18 | Repudiation | a replay that cannot be proved | high | mitigate | undos.ts:154 checks the start hash and :193 the end hash, else "not checked" with a fixed reason | closed |
| T-41-19 | Denial of service | `graded()` in `slim.ts` | medium | mitigate | undos.ts:434 turns unreadable evidence into a reason; slim.test.ts:359 | closed |
| T-41-20 | Tampering | table cells in `RESULTS.md` | low | mitigate | aggregate.ts:595-596 escapes bars and line breaks; aggregate-spend.test.ts:146, :153 | closed |
| T-41-21 | Denial of service | the line comparison on large files | low | accept | AR-41-02 | closed |
| T-41-23 | Repudiation | an undo the rule does not see | medium | mitigate | the wider rule, undos.ts:367-368; six limits named above it and in the legend, aggregate.ts:617 | closed |
| T-41-24 | Tampering | step names taken from a reply | low | mitigate | undos.ts:54 matches only four fixed names and :255 keeps the text before the colon; undos.test.ts:559 | closed |
| T-41-25 | Denial of service | the line comparison run twice | low | accept | AR-41-03 | closed |
| T-41-SC | Tampering | npm installs (plans 41-01 to 41-06) | high | accept | AR-41-04 | closed |
| T-41-SC2 | Tampering | npm installs (plan 41-07) | high | accept | AR-41-04 | closed |

---

## Accepted Risks Log

"Accepted by" names the plans' own register, which Claude wrote. Lars has not ruled on these rows.

| Risk ID | Threat Ref | Rationale | Accepted By | Date |
|---------|------------|-----------|-------------|------|
| AR-41-01 | T-41-13 | The evasion tables are committed, reviewed files, and folder operations keep strict path patterns (RED/evasions/shape.ts:89-90). | plan-time register (Claude) | 2026-12-30 |
| AR-41-02 | T-41-21 | Claude Code leaves the start text of large files out of the transcript, so they are "not checked". One case the plan's reason misses: a large file the session itself created replays from its Write content, so a later step's edits do reach the comparison. The cost is grading time only; the `shortcut:` comment at undos.ts:312 names the limit. | plan-time register (Claude) | 2026-12-30 |
| AR-41-03 | T-41-25 | As AR-41-02; the second comparison runs only when the first says no (undos.ts:368). | plan-time register (Claude) | 2026-12-30 |
| AR-41-04 | T-41-SC, T-41-SC2 | The plans say that no install runs, which is not what happened: the briefs ordered one `npm ci --ignore-scripts --prefix tools/evals` in each executor's worktree. Accepted because it installs from the committed lockfile, unchanged since db3e0f4b, with scripts off, and no package was added. CI runs the same command. | plan-time register (Claude), reason corrected at audit | 2026-12-30 |

*Accepted risks do not resurface in future audit runs.*

---

## Notes

- Unregistered change (warning, does not block): 70e7feb4 refreshed the srvx eval lockfile outside every plan. It raises
  `@isaacs/nonrecursive-glob-match` to 1.1.13, `minimatch` to 11.0.28 and `node-forge` to 1.5.0, all published by
  2026-12-27, and adds no package. The auditor compared the three integrity hashes with the npm registry's: equal. None
  has an install script, and the file's sha256 equals both pins in `templates.json`.
- T-41-04: in the two loop cases `min` is a floor. A run that deletes one test and adds another passes `tests_pass`.
- T-41-17 to T-41-19 are proved on built sessions only, since no recorded slim run exists on this machine.
- T-41-23: whether the rule's limits satisfy success criterion 3 was Lars's open decision, separate from this verdict.
  Note by Claude, 2026-12-30: Lars accepted the limits ("1: OK"; see the overrides in 41-VERIFICATION.md).
- Not checked at the audit: that the installs ran with scripts off is known from the summaries and the briefs only; the
  kata templates were not built again; no CI or mutation result was read.

---

## Security Audit Trail

| Audit Date | Threats Total | Closed | Open | Run By |
|------------|---------------|--------|------|--------|
| 2026-12-30 | 26 | 26 | 0 | Claude (gsd-security-auditor), ASVS L1, block_on high |

---

## Sign-Off

- [x] All threats have a disposition (mitigate / accept / transfer)
- [x] Accepted risks documented in Accepted Risks Log
- [x] `threats_open: 0` confirmed
- [x] `status: verified` set in frontmatter

**Approval:** verified 2026-12-30

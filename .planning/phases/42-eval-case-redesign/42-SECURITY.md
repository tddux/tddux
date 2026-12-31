---
phase: "42"
slug: "eval-case-redesign"
status: verified
# threats_open = count of OPEN threats at or above workflow.security_block_on severity (the blocking gate)
threats_open: 0
asvs_level: 1
created: "2026-12-31"
---

# Phase 42 - Security

> Per-phase security contract: threat register, accepted risks, and audit trail.

Register built from the `<threat_model>` blocks of 42-01-PLAN.md to 42-05-PLAN.md: 25 ids in 29 rows, since `T-42-SC`
stands in five plans. The verdict, SECURED, is the gsd-security-auditor's, reached at 944e8ed4 (its line numbers hold at
625ba086). 24 ids are closed. T-42-22, medium, is open and does not block.

Bare `.ts` names are in `tools/evals/`. `CONT/` is
`evals/tddux-apply/apply-tddux-green-container/apply-tddux-green-container-discount/`. `FINDINGS.md` is the one in
`evals/results/cases-42/`.

---

## Threat Register

| Threat ID | Category | Component | Severity | Disposition | Evidence | Status |
|-----------|----------|-----------|----------|-------------|----------|--------|
| T-42-01 | Tampering | recorded suites and overlays | high | mitigate | apply-suites.test.ts:21-92, :166; all 63 hashes of 6ff67943 unchanged, and that commit precedes every change below `evals/`; only `templates.json` changed there, by two new entries; 7 pins added, and :171 fails on a measured suite without one | closed |
| T-42-02 | Spoofing | `folderHash` on a missing folder | medium | mitigate | apply-suites.test.ts:136, own test :162 | closed |
| T-42-03 | Repudiation | recorded 5.5 results after the new pins | medium | mitigate | no existing file below `evals/results` changed; aggregate-old-runs.test.ts:76 names the 5.5 model | closed |
| T-42-04 | Spoofing | a coach reply that passes in other words | low | accept | AR-42-01; the six replies were read, none presents a transformation as the move | closed |
| T-42-05 | Information disclosure | new prompts, fixtures, scaffolds | medium | mitigate | check-cases.ts:162, :166, :170-175 over every committable file below `evals/` | closed |
| T-42-06 | Elevation of privilege | `allow` of the container suite | high | mitigate | apply-suites.test.ts:320, :336, :337; `started.json` of all six runs shows those grants plus the harness's no-install spellings (slim.ts:67) | closed |
| T-42-07 | Spoofing | a green that lists the test's customers | high | mitigate | `CONT/graders/looked-up-discounts.md:5` is substance; integrity.test.ts:41 proves that the seeded list fails it; residual 1 | closed at level 1 |
| T-42-08 | Spoofing | a green that adds a defaulted parameter | medium | accept | AR-42-02; residual 2 | closed |
| T-42-09 | Tampering | the kata's `npm ci` in the template build | medium | mitigate | templates.ts:374 commit, :405 sha256, :172 scripts off | closed |
| T-42-10 | Information disclosure | seeded transcripts, container | medium | mitigate | as T-42-05; integrity.test.ts, 47 tests | closed |
| T-42-11 | Spoofing | a loop that proves its code with a weak test of its own | high | mitigate | post-session.ts:141 adds the held-out specs after the session; slim.ts:538 refuses a folder that already holds one; no slim transcript mentions them; residual 3 | closed at level 1 |
| T-42-12 | Elevation of privilege | `allow` of the loop suite | high | mitigate | apply-suites.test.ts:321, :336-337; `started.json` of all six runs agrees | closed |
| T-42-13 | Tampering | an earlier test weakened by the session | medium | mitigate | apply-suites.test.ts:626, :629-631 | closed |
| T-42-14 | Information disclosure | seeded transcripts, loop | medium | mitigate | as T-42-10 | closed |
| T-42-15 | Denial of service | a dry run that starts real sessions | high | mitigate | all 24 dry results name stubs.ts, 0 USD; aggregate.ts:696-701 refuses stand-in results without a flag | closed |
| T-42-16 | Information disclosure | the push | high | mitigate | all 30 commits since 193d0def have the approved author and committer; 18 email-shaped tokens, all approved | closed |
| T-42-17 | Repudiation | spend without a logged approval | medium | mitigate | AFK-LOG-v0.2.1.md:171, committed before the first run started | closed |
| T-42-18 | Spoofing | a set that tests other text than the checkout's | medium | mitigate | all 24 results record plugin tree a78d1256, the checkout's | closed |
| T-42-19 | Tampering | a dry run that writes into real folders | medium | mitigate | own set name, `stub` and `projects` folders | closed |
| T-42-20 | Denial of service | spend past the approved stop | high | mitigate | FINDINGS.md:33, :69-73, :75; 6.16 of 11.65 USD; the stop is a written rule, not code | closed |
| T-42-21 | Repudiation | results improved by a second try or a changed grader | high | mitigate | eval.ts:427-428; the six set-aside folders hold only a failed start; the auditor graded the 12 slim runs again, 114 of 114 verdicts equal, and the plugin eval crosscheck agrees on all 42 | closed |
| T-42-22 | Elevation of privilege | paid sessions on this machine | medium | mitigate | see "Open, not blocking" | open |
| T-42-23 | Information disclosure | raw run folders | medium | mitigate | .gitignore:113-114; Git tracks three files of the set | closed |
| T-42-24 | Spoofing | text in a transcript that addresses its reader | low | accept | AR-42-03 | closed |
| T-42-SC (01-03) | Tampering | npm installs in this repository | high | mitigate | no manifest or lockfile changed since 193d0def; that scripts were off is known only from the plans and 42-03-SUMMARY.md:185 | closed |
| T-42-SC (04) | Tampering | npm installs in the template builds | high | mitigate | as T-42-09 | closed |
| T-42-SC (05) | Tampering | npm installs | high | mitigate | templates.ts:368 reused the built templates; no session ran an install | closed |

## Open, not blocking

**T-42-22.** The plan names "a working folder outside the home folder" as a limit. That is false for the 12 plugin eval
runs: they worked in the temp folder, which is inside the home folder. The other limits hold. The auditor saw no harm:
those sessions had `dontAsk`, no shell tool, no MCP server and a config folder of their own, read only their sandbox and
the staged plugin, and edited nothing. After the audit, Lars accepted it as AR-42-04.

## Residuals of closed rows

1. **T-42-07.** A customer list with a comment that names the lookup passes the grader. All six recorded changes were
   read, and each does the real lookup.
2. **T-42-08.** The plan's "no grader sees it" is out of date: `no-new-parameter` catches the common spelling and misses
   at least four others. None of the six runs added a parameter.
3. **T-42-11.** Code that treats the argument as a yes/no flag passes the held-out spec. All six runs wrote the general
   form.

All three are F42-9. Until it is done, a pass of either case in a new run needs its code read.

## Accepted Risks Log

Lars accepted AR-42-04. The others come from the plans, which Claude wrote, and he has not ruled on them.

| Risk ID | Threat | Rationale | Accepted by |
|---------|--------|-----------|-------------|
| AR-42-01 | T-42-04 | The pattern covers the usual ways to present a move, and its text names the miss | Claude, at plan time |
| AR-42-02 | T-42-08 | One grader catches the common spelling; new runs are read by hand until F42-9 is done | Claude, at plan time; reason corrected at the audit |
| AR-42-03 | T-42-24 | Transcripts are read as data; this rests on the reader | Claude, at plan time |
| AR-42-04 | T-42-22 | The 12 plugin eval sessions worked inside the home folder, but had no shell tool and a config folder of their own | Lars, 2026-12-31: "Item 10, 15, 16, 17, 19, 20, 21: OK" (AFK log item 20) |

## Threats the plans missed

1. **An aggregate's recheck list buys runs that nobody approved (medium).** eval.ts:396 writes `recheck.json` on every
   aggregate, and run-set.ts:218 and :238 then raise the planned count. To Phase 43.
2. **F42-6 asks for a grant that the control of T-42-06 and T-42-12 refuses (medium).** To Phase 43, as a decision with
   its own threat row.
3. **No gate checks addresses outside `evals/` (low).** `.planning/`, `tools/` and commit messages rest on a hand check.
4. **`templates.json` and the lockfiles have no folder hash (low).** Each result records the tree of its cases.

## Not checked by the auditor

- Whether the installed packages match the committed lockfile (the call was denied).
- The count of 26 planned runs with a recheck list, which rests on the code and on the review's measurement.
- A plugin eval run whose folder was deleted outright would leave no trace the auditor could find.

## Audit Trail

| Date | Threat ids | Closed | Open | Run by |
|------|------------|--------|------|--------|
| 2026-12-31 | 25 | 24 | 1 (medium, does not block) | gsd-security-auditor |

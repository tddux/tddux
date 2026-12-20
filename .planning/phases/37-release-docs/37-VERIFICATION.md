---
phase: 37-release-docs
verified: 2026-12-19T23:03:00Z
status: passed
human_verified: "Lars, 2026-12-20, \"1: OK\": confirms the EVAL-03 spend approval quote was his"
score: 13/13 must-haves verified
covered_files:
  - ".claude-plugin/marketplace.json"
  - ".planning/phases/37-release-docs/37-01-PLAN.md"
  - ".planning/phases/37-release-docs/37-01-SUMMARY.md"
  - ".planning/phases/37-release-docs/37-02-PLAN.md"
  - ".planning/phases/37-release-docs/37-02-SUMMARY.md"
  - ".planning/phases/37-release-docs/37-03-PLAN.md"
  - ".planning/phases/37-release-docs/37-03-SUMMARY.md"
  - ".planning/phases/37-release-docs/37-04-PLAN.md"
  - ".planning/phases/37-release-docs/37-04-REVIEW-LOG.md"
  - ".planning/phases/37-release-docs/37-04-SUMMARY.md"
  - ".planning/phases/37-release-docs/37-USER-SCOPE-TPP-LIST.md"
  - "CHANGELOG.md"
  - "README.md"
  - "evals/results/release-37/FINDINGS.md"
  - "evals/results/release-37/RESULTS.md"
  - "evals/results/release-37/run-set.json"
  - "plugins/tddux/.claude-plugin/plugin.json"
  - "plugins/tddux/README.md"
  - "plugins/tddux/skills/tddux-coach/SKILL.md"
covered_digest: "v4:sha256:0a87ba418168660745db037e8a15cb0fd521285f478e6d039a671f8826e95545"
behavior_unverified: 0
overrides_applied: 0
human_verification:
  - test: "Confirm that the checkpoint reply quoted in evals/results/release-37/FINDINGS.md section Ruling ('Which EVAL-03 option to buy: OK', 2026-12-19T22:23Z) is Lars's own reply to the item that recommended option (a'), 52 runs, about 11.33 USD, stop at 20 USD, and that it came before the first paid run."
    expected: "Lars confirms the quote and its timing. The first paid run in the run folders started 2026-12-19T22:25:16Z, two minutes after the quoted reply, and 52 runs at 11.10 USD stayed inside the approved count and the 20 USD stop."
    why_human: "Plan 37-03's prohibition (no metered run before Lars's own words naming an option) is judgment-tier. The verifier can check the timestamps and the count, but not that the quoted words are Lars's. Under the prohibition routing, a judgment-tier item gets a non-authoritative verdict (held) plus a flag for human review, never a silent pass."
---

# Phase 37: Release docs Verification Report

**Phase Goal:** The 0.2.0 release tells users that `tddux-green` does the green step and how to move off `/tddux:tddux-tpp`, and it still holds the TPP numbers measured in Phase 31.
**Verified:** 2026-12-19T23:03:00Z (2026-12-20 00:03 local)
**Status:** human_needed (one flagged judgment-tier prohibition; every truth verified)
**Re-verification:** No, initial verification

Scope note: every check was made against commit 9ee9ffc1, the phase's last commit. The milestone review ran in
another session at the same time. It had uncommitted edits to `plugins/tddux/references/green-done.md` and
`tools/evals/shipped-contract.test.ts`, which made `shipped-contract.test.ts` read 88 pass and 1 fail in the working
tree. While this report was being written, it committed 43a8c8fc (`green-done.md`, `typescript-and-tco.md`,
`shipped-contract.test.ts`) and began editing `tools/evals/loop-text.test.ts` and three step SKILL.md files. The
brief puts every change after REL 9c253d50 outside this phase. So the test files and checkers ran on a
`git archive 9ee9ffc1` copy, with a junction to `tools/evals/node_modules` and no install. The copy was deleted
afterwards, and the junction target was checked intact. `check-names` needs a git repository, so it ran in the main
checkout; the review's edits contain no `lz` name. `covered_files` leaves out `tools/evals/loop-text.test.ts` and
`tools/evals/shipped-contract.test.ts`, because the working tree no longer holds the content verified here. Every
file listed equals its 9ee9ffc1 content.

## Goal Achievement

### Observable Truths

| # | Truth | Status | Evidence |
|---|-------|--------|----------|
| 1 | ROADMAP SC1: README, CHANGELOG, `tddux-coach` pointers and manifests describe `tddux-green` under 0.2.0, and the CHANGELOG names the breaking change (`/tddux:tddux-tpp` is gone, use `/tddux:tddux-green`) | VERIFIED | plugin.json `"version": "0.2.0"`; CHANGELOG line 8 `## [0.2.0] - 2026-12-19`, `### Migrating from 0.1.x` maps the old command to the new one with no alias, `### Removed` names `/tddux:tddux-tpp`; both READMEs have `## Upgrading from 0.1.x` naming `/tddux:tddux-green` (root README 12 `tddux-green` hits); both manifest descriptions name tddux-green with "the simplest change that is enough"; coach green list points to `skills/tddux-green/...` and now to kinds.md and green-done.md |
| 2 | ROADMAP SC2 / EVAL-03: the renamed suites re-ran on the release candidate at or above their 0.1.1 numbers, after Lars's yes on the exact count and cost | VERIFIED | An independent tally over the 52 git-ignored run folders (not through `aggregate`) reproduces every one of the 24 rows in FINDINGS.md: 0 below, 2 above (Sonnet apply leaf-read 8/8 vs 3/8, count-matches 7/8 vs 3/8), 22 inside. One casesTree for all runs; refs REL 9c253d50 / d8d0def5 as declared; 0 model mismatches; cost 11.10 USD. A cross-day check against fold-31's recorded 0.1.1 rows also shows no release row below them. Ruling quoted before the first run (see Human Verification) |
| 3 | ROADMAP SC3: Lars gets a list of his user-scope files that name `tddux:tddux-tpp` for the green step; none of those files is edited | VERIFIED | `37-USER-SCOPE-TPP-LIST.md` lists 15 lines in 6 files. A fresh read-only `rg` re-run over the same scope (control hit) returns exactly those 15 path:line pairs. `sha256sum -c` over the executor's hashes-before.txt gives 6/6 OK now. `~/.claude` git shows no commit to the five tracked files since 2026-12-18 23:45 local (before the phase) and a clean status. Paths are `~/.claude/...` only; no email and no home path |
| 4 | D-04/D-07: plugin.json at 0.2.0, marketplace entry has no version, shipped-contract pins 0.2.0 | VERIFIED | Both manifests read at 9ee9ffc1; `the version lives in plugin.json only` passes. The red-first run is a SUMMARY claim; test and bump share commit 7d7e263c, so git cannot show the order |
| 5 | D-01: newest heading `## [0.2.0] - <date>`, tag link line first, no Unreleased, no compare link, a test ties the heading to plugin.json | VERIFIED | CHANGELOG lines 8 and 293; `rg` finds no `Unreleased` and no `compare/`; test `the CHANGELOG's newest release heading carries plugin.json's version and names both green commands` passes |
| 6 | D-03: the 0.2.0 section opens with the migration note (command map, no alias, GREEN line form, saved prompts and settings, updating an installed copy) | VERIFIED | CHANGELOG lines 13-23 |
| 7 | D-02/D-05: every 0.2.0 bullet agrees with the shipped text; the seven stale statements are fixed | VERIFIED | Spot-checked against shipped files at 9ee9ffc1: check 5 (green-done.md 55-73, the default rule and the "instead of the stop" route), seam-order.md 9-15 (level-3 rule), kinds.md 1-21 (seven kinds; four situations, counted), type-check "writes no files" wording, download-form list. All agree |
| 8 | D-05: both READMEs name `tddux-green` and `/tddux:tddux-green`, point to the CHANGELOG's migration note, and never spell the retired name | VERIFIED | `rg tddux-tpp` exits 1 on both READMEs, both manifests and all of `plugins/tddux`; the plugin README has the absolute CHANGELOG link; identity and retired-names tests pass |
| 9 | D-13: the coach walk-through presents a green pick as a transformation or a change kind, and its green list points to kinds.md and green-done.md, pinned | VERIFIED | Coach diff 7ca0d746..9ee9ffc1: walk-through clause "for green, the named move, a transformation or a change kind, and the smallest change..."; classify paragraph adds change kinds; two pointer bullets sit between the Green and Refactor lead lines. loop-text pins (`coachKindSentences` x3, pointer test with `assertInOrder`) pass, 252/252. Review fix cc72f4f5 replaced the plan's literal "named kind" wording (see Required Artifacts) |
| 10 | D-06/D-13: the four agent reviews ran with neutral briefs and each ended `Verdict: pass`; every finding has a disposition | VERIFIED | 37-04-REVIEW-LOG.md: `^Verdict: pass$` = 4, `^Verdict: ` = 4; 13 findings, all Low or minor, each fixed (cc72f4f5, 98e49fc4, 9c253d50) or recorded with a reason. The verifier did not re-run the reviews |
| 11 | D-12: REL = last plugin commit after the reviews, recorded by full SHA, and the release cells pin it | VERIFIED | At 9ee9ffc1, `git log -1 --format=%H -- plugins/tddux` = 9c253d50f097e836fbdf89112f8123ed83bc7dd7 = the log's `Final plugin commit:` = run-set.json rel refs = every rel result.json `ref`; `git diff --stat 9c253d50 9ee9ffc1 -- plugins/tddux` is empty |
| 12 | D-10/D-11: the pass rule and options were committed before any paid run, after a zero-cost stub dry run | VERIFIED | FINDINGS commits in order: c56c115f (pass rule, 22:07Z) -> 38aa1f3e (ruling, 22:24Z) -> first run startedAt 22:25:16Z -> 8598272b (results). `git diff c56c115f 9ee9ffc1` touches only Ruling, Part log and Comparison, so the Pass rule section did not change. Dry-run copy on disk: 52 result.json, 26 post.json, no nonzero `costUsd`. run-set.json at 9ee9ffc1 equals 55a010dd |
| 13 | D-07: `claude plugin validate .` and the doc and name checkers pass on the release candidate | VERIFIED | On 9ee9ffc1: shipped-contract 88/88, loop-text 252/252, identity 53/53, retired-names 1/1, green-kinds 194/194, tsc exit 0, check-skills OK (4 skills), check-citations OK, check-provenance OK, check-names OK (4477 files), `claude plugin validate .` passed |

**Score:** 13/13 truths verified (0 present, behavior-unverified)

### Prohibitions

| Plan | Prohibition | Tier | Disposition |
|------|-------------|------|-------------|
| 37-02 | MUST NOT write, edit or run a writing git command under `~/.claude` | test | Verified: the verifier re-ran `sha256sum -c D:/tmp/gsd-37-02/hashes-before.txt` (6/6 OK); `~/.claude` git status is clean for the listed files and has no commit to them during the phase |
| 37-03 | MUST NOT start a metered run before Lars's own words approve an option | judgment | Non-authoritative verdict: held (first run 22:25:16Z after the quoted ruling 22:23Z; 52 runs, the approved count; 11.10 USD under the 20 USD stop). Flagged: unverified-prohibition, human review recommended (see Human Verification) |

### Required Artifacts

| Artifact | Expected | Status | Details |
|----------|----------|--------|---------|
| `CHANGELOG.md` | 0.2.0 section, migration note, audited bullets | VERIFIED | verify.artifacts pass |
| `plugins/tddux/.claude-plugin/plugin.json` | 0.2.0, description, `tddux-green` keyword | VERIFIED | keyword present, the validator gives no warning |
| `tools/evals/shipped-contract.test.ts` | 0.2.0 pin, CHANGELOG heading test | VERIFIED | at 9ee9ffc1; changed since by the milestone review (43a8c8fc), outside this phase |
| `README.md`, `plugins/tddux/README.md` | upgrade pointer, corrected description | VERIFIED | key links to CHANGELOG verified |
| `.planning/phases/37-release-docs/37-USER-SCOPE-TPP-LIST.md` | the user-scope list | VERIFIED | matches a fresh search |
| `plugins/tddux/skills/tddux-coach/SKILL.md` | green pick clause, two pointers | VERIFIED | both `${CLAUDE_PLUGIN_ROOT}` paths resolve (check-skills) |
| `tools/evals/loop-text.test.ts` | coach pins | VERIFIED (pattern drift) | verify.artifacts reports `Missing pattern: named\s+kind`. Review fix cc72f4f5 changed the pinned clause to `named\s+move,\s+a\s+transformation\s+or\s+a\s+change\s+kind`, so the plan's regex is stale. The intent holds and the pins are real and green. Not a stub |
| `.planning/phases/37-release-docs/37-04-REVIEW-LOG.md` | four verdicts, final plugin commit | VERIFIED | |
| `evals/results/release-37/{run-set.json,FINDINGS.md,RESULTS.md}` | run set, rule, results | VERIFIED | |

### Key Link Verification

| From | To | Via | Status |
|------|----|-----|--------|
| shipped-contract.test.ts | CHANGELOG.md | newest-heading test | CONNECTED |
| plugins/tddux/README.md | CHANGELOG.md | absolute GitHub link | CONNECTED |
| README.md | CHANGELOG.md | relative link | CONNECTED |
| 37-USER-SCOPE-TPP-LIST.md | 37-02-SUMMARY.md | list copied into the SUMMARY | CONNECTED |
| loop-text.test.ts | tddux-coach SKILL.md | `skillText('tddux-coach')` | CONNECTED |
| tddux-coach SKILL.md | kinds.md, green-done.md | `${CLAUDE_PLUGIN_ROOT}` pointers | CONNECTED |
| run-set.json | doing-tddux-green-01, apply-tddux-green-v3-conjured | cells of both arms | CONNECTED |

### Data-Flow Trace (Level 4)

| Artifact | Data | Source | Produces Real Data | Status |
|----------|------|--------|--------------------|--------|
| FINDINGS.md comparison table | 24 grader rows | `arms.with[]` of 52 run-level result.json files under `evals/results/release-37/<arm>/<model>/<case>/run-<k>/` | Yes: an independent tally matches every row and the 11.10 USD spend | FLOWING |

### Behavioral Spot-Checks

| Behavior | Command | Result | Status |
|----------|---------|--------|--------|
| Version and CHANGELOG pins | `node --test tools/evals/shipped-contract.test.ts` (9ee9ffc1 copy) | 88 pass, 0 fail | PASS |
| Coach pins | `node --test tools/evals/loop-text.test.ts` (9ee9ffc1 copy) | 252 pass, 0 fail | PASS |
| Plugin structure | `claude plugin validate .` (9ee9ffc1 copy) | Validation passed | PASS |
| EVAL-03 numbers | scratch tally over the run folders' result.json | 24 rows, 0 below | PASS |

### Probe Execution

No probe declared, and no `scripts/` folder exists: SKIPPED.

### Requirements Coverage

| Requirement | Source Plan | Description | Status | Evidence |
|-------------|-------------|-------------|--------|----------|
| DOC-01 | 37-01, 37-02, 37-04 | README, CHANGELOG, coach pointers and manifests under 0.2.0; breaking change named; user-scope list to Lars | SATISFIED | Truths 1, 3-11 |
| EVAL-03 (release half) | 37-03 | renamed suites re-run on the release candidate at or above 0.1.1, after Lars's yes | SATISFIED | Truths 2, 11, 12 |

No orphaned requirements: REQUIREMENTS.md maps only DOC-01 and EVAL-03 to Phase 37. Both checkboxes there, and the
37-03 and 37-04 checkboxes in ROADMAP.md, are still unticked. That is for the orchestrator to update.

### Anti-Patterns Found

| File | Line | Pattern | Severity | Impact |
|------|------|---------|----------|--------|
| (phase-modified files) | - | TBD/FIXME/XXX/TODO/HACK/placeholder | none found | - |
| `37-04-SUMMARY.md` | 145 | No standalone `^Final plugin commit: <sha>$` line; the plan's verify expects one per file (the SHA appears inside a sentence) | Info | Record form only; the REL itself checks out (truth 11) |
| `README.md` | 163 | "picks the highest-priority transformation by TPP" | Info | Correct in its context (it applies to a change that handles more cases), and the plan's banned phrasings are gone |

Hygiene: the only email-shaped token in the phase files, release-37 records and shipped docs is the public gmail
(17 hits); all 28 phase commits use the gmail as both author and committer; non-ASCII and home-path scans of the
phase records and release-37 records exit 1.

### Human Verification Required

### 1. The EVAL-03 spend approval

**Test:** Read `evals/results/release-37/FINDINGS.md` section Ruling and confirm that "Which EVAL-03 option to buy: OK" (2026-12-19 23:23 local) is your own reply to the item recommending (a'): 52 runs, about 11.33 USD, stop at 20 USD.
**Expected:** Confirmed. The data agrees: the first paid run started at 23:25 local, and the run ended at 52 runs and 11.10 USD.
**Why human:** This is a judgment-tier prohibition. The verifier can check timing and count but not who wrote the words.

### Gaps Summary

No gaps. The release text describes `tddux-green` under 0.2.0 and names the breaking change with a migration note.
The coach now covers change kinds and points to their files. The EVAL-03 release re-run is backed by 52 run folders
that reproduce all 24 comparison rows, with none below the 0.1.1 baseline. Lars's user-scope list matches a fresh
search, and the listed files are unchanged. The status is human_needed only because of the judgment-tier spend
prohibition above.

Notes for the orchestrator:
- UNRESOLVED-2: 43a8c8fc, committed by the milestone review while this report was written, is a shipped-text change
  after REL 9c253d50 (`green-done.md` and `skills/tddux-green/references/typescript-and-tco.md`). More may follow:
  the review is still editing the three step SKILL.md files. The release run did not measure these changes. They
  go in the PR #9 body from `git diff --stat 9c253d50 HEAD -- plugins/tddux/skills plugins/tddux/references`, and
  nothing is re-run without Lars's yes.
- The routing query reports this report as stale whenever a covered file changes. The milestone review will
  trigger that. It reflects work outside this phase, not a regression in it.
- The `count-matches` caveat in FINDINGS (it needs the house GREEN line) does not change the verdict: without the
  two count-matches rows, no row reads below.

## Orchestrator note on the human item (not a verdict)

The quoted reply "Which EVAL-03 option to buy: OK" arrived as a user turn in the orchestrating session on 2026-12-19,
after the checkpoint item was put under `Blocked on Lars`, and before the first paid part started at 22:25Z; a later
user turn the same night read "Pre-approve all paid milestone runs as recommended". The orchestrator cannot prove
authorship beyond that, so the item stayed open for Lars to confirm. Lars, 2026-12-20, "1: OK" confirmed it; the
status moved from the verifier's human_needed to passed on that answer alone.

---

_Verified: 2026-12-19T23:03:00Z_
_Verifier: Claude (gsd-verifier)_

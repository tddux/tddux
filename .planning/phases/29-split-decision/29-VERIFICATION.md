---
phase: 29-split-decision
verified: 2026-12-14T00:20:00Z
status: passed
score: 8/8 must-haves verified
covered_files:
  - ".planning/phases/29-split-decision/29-01-PLAN.md"
  - ".planning/phases/29-split-decision/29-01-SUMMARY.md"
  - ".planning/phases/29-split-decision/29-02-PLAN.md"
  - ".planning/phases/29-split-decision/29-02-SUMMARY.md"
  - ".planning/phases/29-split-decision/29-03-PLAN.md"
  - ".planning/phases/29-split-decision/29-03-SUMMARY.md"
  - ".planning/phases/29-split-decision/29-04-PLAN.md"
  - ".planning/phases/29-split-decision/29-04-SUMMARY.md"
  - ".planning/phases/29-split-decision/29-05-PLAN.md"
  - ".planning/phases/29-split-decision/29-05-SUMMARY.md"
  - ".planning/phases/29-split-decision/29-06-PLAN.md"
  - ".planning/phases/29-split-decision/29-06-SUMMARY.md"
  - ".planning/phases/29-split-decision/29-07-PLAN.md"
  - ".planning/phases/29-split-decision/29-07-SUMMARY.md"
  - "evals/results/split-29/FINDINGS.md"
  - "evals/results/split-29/FIRST-SKILL.md"
  - "tools/evals/first-skill.ts"
  - "tools/evals/green-asks.ts"
  - "tools/evals/variants.ts"
covered_digest: "v4:sha256:28734f592ab74d04e8b17249af18e1b3d76743a5e2d72a39609227c0424df9a0"
behavior_unverified: 0
overrides_applied: 1
overrides:
  - must_have: "For each variant and model, the results show which skill fired per case from the CLI's own records, with Pass@k and Pass^k (ROADMAP SC3, SPLIT-01)"
    reason: "tpp-consult-only was measured routing-identical to green-consults-tpp by the R6 identical-listing probe and made moot by the full-fold ruling; Lars's 'OK' to the two-variant question accepts two run variants plus the R6 probe"
    accepted_by: "Lars (verbatim '2: OK', 2026-12-14 00:02 CET, recorded in 29-DECISION.md 'Lars's ruling' and 29-AFK-LOG.md)"
    accepted_at: "2026-12-13T23:02:00Z"
re_verification:
  previous_status: gaps_found
  previous_score: 5/8
  gaps_closed:
    - "A decision record names the chosen variant with its evidence and the flip rule that would reverse it (ROADMAP SC4, SPEC R6) -- flip rule for the full fold added in 51604c90"
  gaps_remaining: []
  regressions: []
gaps: []
deferred: []
---

# Phase 29: Split decision Verification Report

**Phase Goal:** Lars decides, on measured routing, whether `tddux-tpp` stays separate from `tddux-green`, so every later phase knows which skill owns the green step, whether `/tddux:tddux-tpp` stays a command, and which release label follows.
**Verified:** 2026-12-14T00:20:00Z
**Status:** passed
**Re-verification:** Yes -- after the flip rule (51604c90) and Lars's two confirmations (4a6ae428)

## Goal Achievement

Lars ruled (full fold: `tddux-green` owns the whole green step, `/tddux:tddux-tpp` goes, 0.2.0) on measured routing that the first report reproduced from `FIRST-SKILL.md`. The one failed truth and the two uncertain truths from the first report are now settled in the files.

### Observable Truths

| # | Truth | Status | Evidence |
|---|-------|--------|----------|
| 1 | SC1: three packaged variants exist as refs with `plugins/tddux/` unchanged, descriptions in the cap, a green-ask case set, dry run without spend | VERIFIED (regression check) | `node tools/evals/variants.ts evals/results/split-29`: "3 variant refs and the baseline OK". Spike tips ddd64b6b, 8cc3b6bf, 3ef25944 unchanged from the first report. Full checks of the first report not repeated; nothing under `tools/evals` or the refs changed since |
| 2 | SC2: the metered run starts only after Lars says yes to its exact run count and cost | VERIFIED | Lars's 11:18Z approval and sizing replies predate the first paid part (16:31Z). The first report's doubt (yes predates the exact count) is answered by Lars's "1: OK" (2026-12-14 00:02 CET, 23:02Z) to the question whether that approval covered the run as executed: 666 runs, 64.16 USD, within the 1156-run / 177 USD stop maximum. Recorded in 29-DECISION.md "Lars's ruling" and 29-AFK-LOG.md |
| 3 | SC3: for each variant and model, results show which skill fired per case from the CLI's own records, with Pass@k and Pass^k | PASSED (override) | Baseline, green-consults-tpp and full-fold on Sonnet 5.5 and Opus 5.5 measured (666 runs, recomputed in the first report from FIRST-SKILL.md). tpp-consult-only has no graded run, only the R6 probe. Override: Lars, "2: OK" to the two-variant question (his full-fold ruling accepts SPLIT-01's comparison of two run variants against the baseline, tpp-consult-only measured only by the R6 listing probe). See Override below |
| 4 | SC4 (content): the record names the chosen variant with evidence, the command decision, the A1 outcome and the release label | VERIFIED | 29-DECISION.md: "Stage 1 comparison", "Variants measured", "Results", "Recommendation (Claude's)", "Command decision", "A1", "Release label", "Lars's ruling". Full fold; `/tddux:tddux-tpp` goes, `/tddux:tddux-green` replaces it; A1 no longer applies; 0.2.0 |
| 5 | SC4 (flip rule): the record names the flip rule that would reverse the chosen variant | VERIFIED | 29-DECISION.md lines 152-159, "Flip rule for the full fold (Claude's)": split `tddux-tpp` back out as green-consults-tpp if (a) a same-suites re-run has green-consults-tpp's overall Pass^k beating full-fold's on both models or on Sonnet by 3+ of 34, (b) any full-fold run fires a wrong skill first or loses a near-miss where green-consults-tpp does not, or (c) later apply evals show the folded `tddux-green` picks the transformation worse. Labelled Claude's, measurable, and it is the reverse of the superseded rule. Line 150 now says the earlier "flip rule above" no longer applies and "the one below does" |
| 6 | Lars's ruling is quoted verbatim, dated and in ASCII; no decision in Lars's voice or before his ruling; SPLIT marks only after it | VERIFIED | Ruling quoted at 23:44 CET with straight quotes; `rg -P '[^\x00-\x7F]'` on 29-DECISION.md and 29-AFK-LOG.md finds nothing. Draft 8336e252 predates the ruling; marks come in f0c5ec79. The new confirmations are quoted only as "1: OK" and "2: OK", dated 00:02 CET = 23:02Z (matches commit time 4a6ae428), and the readings of items 1 and 2 are stated as what those answers confirm |
| 7 | `plugins/tddux/` on `gsd/v0.1.2` is unchanged by the phase | VERIFIED (regression check) | `git diff --stat beda28fc..HEAD -- plugins/tddux`: one file, `.claude-plugin/icon.png`, added at Lars's instruction. No skill file changed |
| 8 | REQUIREMENTS and PROJECT.md are updated; Core Value adapted per Lars's "Adapt the Core Value as/if necessary" | VERIFIED (regression check) | REQUIREMENTS.md lines 36, 40, 153, 154: SPLIT-01 and SPLIT-02 `[x]`, Complete. PROJECT.md Key Decisions row and Core Value unchanged since the first report |

**Score:** 8/8 truths verified (1 by override)

### Override

Truth 3 deviates from ROADMAP SC3 / SPLIT-01's literal "at least three variants measured on both models": tpp-consult-only has no graded run. Lars accepted this with "2: OK". His acceptance is recorded in the files as quoted text; I cannot confirm it against his message itself. If he did not give it, the override and the status fall back to `human_needed`.

### Required Artifacts

| Artifact | Expected | Status | Details |
|----------|----------|--------|---------|
| `.planning/phases/29-split-decision/29-DECISION.md` | comparison, recommendation, flip rule, command, A1, release, ruling | VERIFIED | All sections present, flip rule for the chosen variant added, Lars's two confirmations recorded |
| `evals/results/split-29/FIRST-SKILL.md` | per-run first skill, Pass@k / Pass^k | VERIFIED | Unchanged since the first report, which recomputed the counts |
| `evals/results/split-29/FINDINGS.md` | approvals, run set, stage 2 record, spend | VERIFIED | Unchanged |
| `tools/evals/{variants,green-asks,first-skill}.ts` | variant check, case generator, reader | VERIFIED | `variants.ts` check OK; files unchanged |
| `spike/v0.1.2-*` branches (3) | variant refs | VERIFIED | Same tips as before |
| `.planning/PROJECT.md`, `.planning/REQUIREMENTS.md`, `CLAUDE.md` | Key Decisions row, marks, Core Value | VERIFIED | See truth 8 |

### Key Link Verification

| From | To | Via | Status | Details |
|------|----|-----|--------|---------|
| FIRST-SKILL.md | 29-DECISION.md | results table copied from the reader's report | CONNECTED | Recomputed in the first report; identical |
| PROJECT.md Key Decisions | 29-DECISION.md | row names the file | CONNECTED | Unchanged |
| 29-DECISION.md "Lars's ruling" | 29-AFK-LOG.md | the confirmations appear in both | CONNECTED | AFK log row dated 23:02Z |

### Requirements Coverage

| Requirement | Source Plan | Description | Status | Evidence |
|-------------|-------------|-------------|--------|----------|
| SPLIT-01 | 29-01 to 29-07 | spike compares at least three variants, skill-fired, Opus 5.5 and Sonnet 5.5 | SATISFIED (override) | Two variants and the baseline on both models; third by the R6 probe; Lars's "2: OK" accepts this |
| SPLIT-02 | 29-05, 29-07 | decision recorded with evidence, flip rule, command decision, release label | SATISFIED | All five fields present, flip rule for the full fold included |

No orphaned requirements: REQUIREMENTS.md maps only SPLIT-01 and SPLIT-02 to Phase 29, and both appear in plan frontmatter. SPLIT-03 is Phase 31.

### Anti-Patterns Found

None blocking. Allowlist-inversion email scan of the phase folder (excluding the in-progress 29-REVIEW.md), PROJECT.md, REQUIREMENTS.md and CLAUDE.md: the only email-shaped token is the approved gmail address (other hits are `tddux@0.1.x-REQUIREMENTS.md` file names). Author and committer on `main..HEAD` are that address; the two committer exceptions are GitHub's own no-reply identity.

### Other Findings (info, not blocking)

- The restatement of items 1 and 2 in 29-DECISION.md is Claude's wording of its own questions; Lars's words are only "1: OK" and "2: OK". The questions themselves are not archived in the phase.
- The paragraph at 29-DECISION.md lines 173-177 still says SPLIT-01 is marked complete "on Claude's reading"; Lars's "2: OK" since confirms it. The record is consistent but the older sentence was not updated.
- Review R12 (the Core Value's "a second example" wording) stays open by design; it is outside SPLIT-01 and SPLIT-02.
- 29-AFK-LOG.md rows are out of chronological order and some stamps postdate their commits (first report); unchanged, cosmetic.
- The roadmap's Phase 30 title ("fourth step skill") and SPLIT-03 ("four step-skill descriptions") are stale under the fold; carried to the Phase 30-31 specs per the AFK log.
- ROADMAP.md still shows Phase 29 unchecked (phase completion is the orchestrator's step). 29-REVIEW.md is being written by the code reviewer and was not read.

## Gaps Summary

No gaps. The flip rule for the chosen variant exists, and Lars's confirmations settle both human items. The decision that later phases build on is recorded and consistent across 29-DECISION.md, PROJECT.md, REQUIREMENTS.md and CLAUDE.md: `tddux-green` owns the whole green step, `/tddux:tddux-tpp` goes, release 0.2.0.

---

_Verified: 2026-12-14T00:20:00Z_
_Verifier: Claude (gsd-verifier)_

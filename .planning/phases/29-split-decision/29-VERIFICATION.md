---
phase: 29-split-decision
verified: 2026-12-13T22:55:00Z
status: gaps_found
score: 5/8 must-haves verified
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
  - ".planning/phases/29-split-decision/29-DECISION.md"
  - "evals/results/split-29/FINDINGS.md"
  - "evals/results/split-29/FIRST-SKILL.md"
  - "tools/evals/first-skill.ts"
  - "tools/evals/green-asks.ts"
  - "tools/evals/variants.ts"
covered_digest: "v4:sha256:fd2afcc3a62f93618c7ab7a366362e746d53b5b6ffefc7e1bc6847643de423f5"
behavior_unverified: 0
overrides_applied: 0
gaps:
  - truth: "A decision record names the chosen variant with its evidence and the flip rule that would reverse it (ROADMAP SC4, SPEC R6)"
    status: partial
    reason: "The only flip rule in 29-DECISION.md reverses Claude's recommendation (green-consults-tpp to full-fold). After Lars ruled full fold, the record says 'the flip rule above is moot' and states no rule for reversing the chosen variant."
    artifacts:
      - path: ".planning/phases/29-split-decision/29-DECISION.md"
        issue: "Section 'Flip rule' is written for the superseded recommendation; 'Lars's ruling' declares it moot; no flip rule exists for full-fold"
    missing:
      - "A flip rule for the chosen variant, labelled Claude's, e.g. the measured result that would send the green step back to a separate tddux-tpp (the reverse of the existing rule: green-consults-tpp beats full-fold on Pass^k on both models or by 3+ of 34 on Sonnet, a wrong-skill-first run or lost near-miss under full-fold only, or Phase 30/36 apply evals showing the folded skill loses the transformation choice)"
deferred: []
human_verification:
  - test: "Confirm the metered run was within Lars's yes (ROADMAP SC2: starts only after Lars says yes to its exact run count and cost)"
    expected: "Lars confirms that his 2026-12-13 11:18Z 'Approve paid run but ensure that it is as resumable as possible' plus his 13:38Z to 13:41Z sizing replies covered the run as executed (612 base runs, 666 finished, 1156-run / 177 USD stop maximum, 64.16 USD spent), or says what was not covered"
    why_human: "The approval predates the exact count and cost; FINDINGS.md says 'The approval names no USD cap'. The 612 count (near-miss group, +72 runs) was Claude's decision after the yes. Whether that is 'the exact count and cost' is Lars's call, and the record has no retroactive acceptance"
  - test: "Confirm SPLIT-01 / SC3 is met with tpp-consult-only unmeasured by run"
    expected: "Lars confirms that two measured variants plus the R6 identical-listing probe (5 Sonnet probes, 0.11 USD) satisfy 'for each variant and model, the results show which skill fired', or accepts an override"
    why_human: "ROADMAP SC3 and REQUIREMENTS SPLIT-01 say at least three variants compared skill-fired on both models. tpp-consult-only has zero graded runs. 29-DECISION.md and 29-07-SUMMARY.md say SPLIT-01 was marked complete on Claude's reading that the ruling accepts this; the ruling quote does not mention it. Suggested override if accepted: must_have 'For each variant and model, the results show which skill fired', reason 'tpp-consult-only measured routing-identical to green-consults-tpp (R6) and made moot by the full-fold ruling', accepted_by Lars, accepted_at <ISO timestamp>"
---

# Phase 29: Split decision Verification Report

**Phase Goal:** Lars decides, on measured routing, whether `tddux-tpp` stays separate from `tddux-green`, so every later phase knows which skill owns the green step, whether `/tddux:tddux-tpp` stays a command, and which release label follows.
**Verified:** 2026-12-13T22:55:00Z
**Status:** gaps_found
**Re-verification:** No -- initial verification

## Goal Achievement

The core of the goal is met: Lars ruled (full fold; `tddux-green` owns the whole green step; `/tddux:tddux-tpp` goes; 0.2.0), on measured routing that I reproduced from `FIRST-SKILL.md`. Two literal contract items are not met or not confirmed: the flip rule for the chosen variant, and the "exact count and cost" yes plus the third variant's results.

### Observable Truths

| # | Truth | Status | Evidence |
|---|-------|--------|----------|
| 1 | SC1: three packaged variants exist as refs with `plugins/tddux/` unchanged, descriptions in the cap, a green-ask case set, dry run without spend | VERIFIED | Branches `spike/v0.1.2-green-consults-tpp` (ddd64b6b), `-tpp-consult-only` (8cc3b6bf), `-full-fold` (3ef25944) exist, each one commit on beda28fc; tpp-consult-only's `tddux-tpp` carries `user-invocable: false`. `node tools/evals/variants.ts evals/results/split-29` prints "3 variant refs and the baseline OK". `node --test` on variants, green-asks, first-skill: 99 pass, 0 fail. `check-cases`: OK, 42 suites, 341 cases. 136 committed `prompt.md` files under `routing-green-*` = 4 arms x 34 cases. Stubs dry run recorded in 29-03-SUMMARY and the AFK log (816 + 264 runs, zero cost); not re-run here (needs the heavy lock) |
| 2 | SC2: the metered run starts only after Lars says yes to its exact run count and cost | UNCERTAIN | Lars's own words, 11:18Z: "Approve paid run but ensure that it is as resumable as possible..."; first paid part 16:31Z, so timing is after a yes. But that yes predates the exact count; FINDINGS.md "Approvals" says it "names no USD cap"; the final 612-run base count (near-miss group added by Claude at 15:20Z) was never put to Lars as a number to approve. See human_verification 1 |
| 3 | SC3: for each variant and model, results show which skill fired per case from the CLI's own records, with Pass@k and Pass^k | UNCERTAIN | Baseline, green-consults-tpp and full-fold on Sonnet 5.5 and Opus 5.5: 666 planned, 666 finished, 0 unfinished, 0 stale (`first-skill.ts` output). I recomputed counts and Pass@k / Pass^k from FIRST-SKILL.md rows and they match 29-DECISION.md exactly (Sonnet baseline 26/16, green-consults-tpp 33/29, full-fold 32/30; Opus 34/32, 34/34, 34/34; 0 wrong-skill-first runs). tpp-consult-only has no graded run; only the R6 identical-listing probe. See human_verification 2 |
| 4 | SC4 (content): the record names the chosen variant with evidence, the command decision, the A1 outcome and the release label | VERIFIED | 29-DECISION.md sections "Stage 1 comparison", "Variants measured", "Results", "Recommendation (Claude's)", "Command decision", "A1", "Release label", "Lars's ruling". As ruled: full fold, `/tddux:tddux-tpp` goes (`/tddux:tddux-green` replaces it), A1 no longer applies (full-fold sent TPP-named asks to tddux-green 6/6 on both models), release 0.2.0. Release label stated as consequence only |
| 5 | SC4 (flip rule): the record names the flip rule that would reverse the chosen variant | FAILED | "Flip rule" section reverses Claude's recommendation (green-consults-tpp to full-fold); "Lars's ruling" ends "the flip rule above is moot". No rule for reversing full fold exists in the record. SPEC R6 acceptance: "the record has all five fields" |
| 6 | Lars's ruling is quoted verbatim, dated and in ASCII; no decision in Lars's voice or before his ruling; SPLIT marks only after it | VERIFIED | Ruling quoted at 2026-12-13 23:44 CET (22:44Z) with straight ASCII quotes (no non-ASCII bytes in 29-DECISION.md). Draft commit 8336e252 (23:28 CET) predates the ruling; marks and Key Decisions row come in f0c5ec79 (23:47 CET). The record labels Claude's reading where it infers (SPLIT-01 acceptance, stage 2 skip). I cannot independently confirm the quote against Lars's message; it is consistent across 29-DECISION.md, the PROJECT.md row and the summary |
| 7 | `plugins/tddux/` on `gsd/v0.1.2` is unchanged by the phase | VERIFIED | `git diff --stat beda28fc..HEAD -- plugins/tddux` shows one file: `plugins/tddux/.claude-plugin/icon.png`, added at Lars's instruction (AFK log 15:10Z, his words quoted). No skill file changed |
| 8 | REQUIREMENTS and PROJECT.md are updated, and the Core Value is adapted per Lars's "Adapt the Core Value as/if necessary" | VERIFIED | REQUIREMENTS.md: SPLIT-01 and SPLIT-02 `[x]`, traceability rows Complete (lines 36, 40, 153-154). PROJECT.md Key Decisions row names 29-DECISION.md; Core Value reads "`tddux-green` picks the transformation" in PROJECT.md and CLAUDE.md (f0c5ec79 diff) |

**Score:** 5/8 truths verified (0 present, behavior-unverified; 2 uncertain; 1 failed)

### Required Artifacts

| Artifact | Expected | Status | Details |
|----------|----------|--------|---------|
| `.planning/phases/29-split-decision/29-DECISION.md` | comparison, recommendation, flip rule, command, A1, release, ruling | PARTIAL | All sections present; flip rule moot for the chosen variant |
| `evals/results/split-29/FIRST-SKILL.md` | per-run first skill, Pass@k / Pass^k | VERIFIED | 666 rows; recomputed counts match the record |
| `evals/results/split-29/FINDINGS.md` | approvals, run set, stage 2 record, spend | VERIFIED | Present; spend 64.16 USD (FIRST-SKILL says 63.51 USD, the 0.65 USD difference is the 9 set-aside runs) |
| `tools/evals/{variants,green-asks,first-skill}.ts` | variant check, case generator, reader | VERIFIED | Tests pass (99/99) |
| `spike/v0.1.2-*` branches (3) | variant refs | VERIFIED | Local, one commit each |
| `.planning/PROJECT.md`, `.planning/REQUIREMENTS.md`, `CLAUDE.md` | Key Decisions row, marks, Core Value | VERIFIED | See truth 8 |

### Key Link Verification

| From | To | Via | Status | Details |
|------|----|-----|--------|---------|
| FIRST-SKILL.md | 29-DECISION.md | results table copied from the reader's report | CONNECTED | Recomputed from raw rows; identical |
| PROJECT.md Key Decisions | 29-DECISION.md | row names the file | CONNECTED | Row added in f0c5ec79 |

### Requirements Coverage

| Requirement | Source Plan | Description | Status | Evidence |
|-------------|-------------|-------------|--------|----------|
| SPLIT-01 | 29-01 to 29-07 | spike compares at least three variants, skill-fired, Opus 5.5 and Sonnet 5.5 | PARTIAL | Two variants run on both models plus baseline; third built, dry-run, not run (R6 probe only). Marked `[x]` on Claude's reading; see human_verification 2 |
| SPLIT-02 | 29-05, 29-07 | decision recorded with evidence, flip rule, command decision, release label | PARTIAL | All but the flip rule for the chosen variant; marked `[x]` |

No orphaned requirements: REQUIREMENTS.md maps only SPLIT-01 and SPLIT-02 to Phase 29, both claimed by plan frontmatter. SPLIT-03 is Phase 31.

### Anti-Patterns Found

None blocking. Email scan (allowlist inversion) of the phase folder, PROJECT.md, REQUIREMENTS.md and CLAUDE.md: the only email-shaped token is the approved gmail address; author and committer on `main..HEAD` are that address (the one other committer is GitHub's own no-reply identity).

### Other Findings (info)

- 29-AFK-LOG.md rows are out of order and some stamps (22:50Z and 22:55Z for plan 07) postdate the commits and the file's last write (commits at 22:28Z and 22:47Z), so the "stamped with `date -u`" claim does not hold for them. The ruling's own time (22:44Z) is right.
- "As ruled" in 29-DECISION.md carries consequences (A1 no longer applies, command replaced, 0.2.0) that Lars's words do not state. They follow from "folded", and the earlier 0.2.0 ruling covers the label, so this is a labelling nit, not a voice violation.
- Lars's reply began "1-2:" but 29-07-SUMMARY.md and the AFK log treat only item 1 as answered (R12, the Core Value "a second example" wording, stays open). The questions themselves are not archived in the phase, and 29-DECISION.md does not mention that R12 is open.
- Roadmap Phase 30 title ("fourth step skill") and SPLIT-03 ("four step-skill descriptions") are stale under the fold; carried to Phases 30-31 specs per the AFK log.
- ROADMAP.md still shows Phase 29 unchecked at line 133 (phase completion is the orchestrator's step).

## Gaps Summary

One gap blocks a literal reading of the contract: the decision record has no flip rule for the variant Lars chose. The rule written is for the superseded recommendation and the record calls it moot. Closure is a short, Claude-labelled flip rule for reversing the full fold in 29-DECISION.md.

Two items need Lars rather than a code change: whether his 11:18Z yes counted as "the exact count and cost" for the run as executed, and whether two run variants plus the R6 identical-listing probe satisfy "for each variant". Neither affects what later phases build on; the ownership, command and release decisions are recorded and consistent across 29-DECISION.md, PROJECT.md, REQUIREMENTS.md and CLAUDE.md.

---

_Verified: 2026-12-13T22:55:00Z_
_Verifier: Claude (gsd-verifier)_

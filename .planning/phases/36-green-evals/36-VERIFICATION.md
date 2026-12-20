---
phase: 36-green-evals
verified: 2026-12-19T16:56:00Z
status: passed
score: 13/13 must-haves verified (truth 4 by Lars's "1-6: OK", 2026-12-19T19:43Z)
covered_files:
  - .planning/REQUIREMENTS.md
  - .planning/ROADMAP.md
  - .planning/phases/36-green-evals/36-01-PLAN.md
  - .planning/phases/36-green-evals/36-01-SUMMARY.md
  - .planning/phases/36-green-evals/36-02-PLAN.md
  - .planning/phases/36-green-evals/36-02-SUMMARY.md
  - .planning/phases/36-green-evals/36-03-PLAN.md
  - .planning/phases/36-green-evals/36-03-SUMMARY.md
  - .planning/phases/36-green-evals/36-04-PLAN.md
  - .planning/phases/36-green-evals/36-04-SUMMARY.md
  - .planning/phases/36-green-evals/36-05-PLAN.md
  - .planning/phases/36-green-evals/36-05-SUMMARY.md
  - .planning/phases/36-green-evals/36-06-PLAN.md
  - .planning/phases/36-green-evals/36-06-SUMMARY.md
  - .planning/phases/36-green-evals/36-07-PLAN.md
  - .planning/phases/36-green-evals/36-07-SUMMARY.md
  - .planning/phases/36-green-evals/36-08-PLAN.md
  - .planning/phases/36-green-evals/36-08-SUMMARY.md
  - .planning/phases/36-green-evals/36-09-PLAN.md
  - .planning/phases/36-green-evals/36-09-SUMMARY.md
  - .planning/phases/36-green-evals/36-10-PLAN.md
  - .planning/phases/36-green-evals/36-10-SUMMARY.md
  - .planning/phases/36-green-evals/36-11-PLAN.md
  - .planning/phases/36-green-evals/36-11-SUMMARY.md
  - .planning/phases/36-green-evals/36-12-PLAN.md
  - .planning/phases/36-green-evals/36-12-SUMMARY.md
  - .planning/phases/36-green-evals/36-13-INSTRUCTION-REVIEW.md
  - .planning/phases/36-green-evals/36-13-ORACLE-REVIEW.md
  - .planning/phases/36-green-evals/36-13-PLAN.md
  - .planning/phases/36-green-evals/36-13-SUMMARY.md
  - .planning/phases/36-green-evals/36-14-PLAN.md
  - .planning/phases/36-green-evals/36-14-SUMMARY.md
  - .planning/phases/36-green-evals/36-A4-WORDWRAP-SUMMARY.md
  - .planning/phases/36-green-evals/36-AUDIT-FIX-SUMMARY.md
  - .planning/phases/36-green-evals/36-MUTANTS-E-SUMMARY.md
  - .planning/phases/36-green-evals/36-REGRADE-SUMMARY.md
  - evals/fixtures/graders/green-line-v3.json
  - evals/results/green-36/FINDINGS.md
  - evals/results/green-36/RESULTS.md
  - evals/results/green-36/run-set.json
  - evals/tddux-apply/apply-tddux-green-v3/apply-tddux-green-v3-conjured/graders/green-line.md
  - evals/tddux-apply/apply-tddux-green-v3/suite.json
  - plugins/tddux/references/green-done.md
  - plugins/tddux/references/seam-order.md
  - plugins/tddux/skills/tddux-green/SKILL.md
  - plugins/tddux/skills/tddux-green/references/kind-bounded-loop.md
  - plugins/tddux/skills/tddux-green/references/kind-data.md
  - plugins/tddux/skills/tddux-green/references/kind-mechanism.md
  - plugins/tddux/skills/tddux-green/references/kind-reuse.md
  - plugins/tddux/skills/tddux-green/references/kind-whole-first-green.md
  - tools/evals/aggregate.ts
  - tools/evals/check-cases.ts
  - tools/evals/eval.ts
  - tools/evals/grade.ts
  - tools/evals/green-kinds.ts
  - tools/evals/post-session.ts
  - tools/evals/regrade.ts
  - tools/evals/slim.ts
covered_digest: "v4:sha256:d6eee94002f5431b7b930e16e1a1ae7d5c8e27725808213d8ed58bea5dbc4f58"
behavior_unverified: 0
overrides_applied: 1
overrides:
  - must_have: "R8: the phase's total spend, reruns included, stays at or below 60 USD"
    reason: "Lars raised the phase cap to 80 USD after RS1's Sonnet part ran 1.7 times its price; measured phase spend is 77.67 USD (RESULTS.md Spend, 339 run folders, each from its own usage record)"
    accepted_by: "Lars, 2026-12-19, \"1-2: OK\", item 1 (quoted in evals/results/green-36/FINDINGS.md, Pre-approval)"
    accepted_at: "2026-12-19T01:32:00Z"
re_verification:
  previous_status: gaps_found
  previous_score: 10/13
  gaps_closed:
    - "R9 (36-14): every case with a skill fix is re-run at the fix commit -- R9b ran 12 runs at 559b57c3, the current shipped text"
    - "R6: the hash-check follow-up is in ROADMAP.md (Phase 999.10)"
  gaps_remaining: []
  regressions: []
human_verification:
  - test: "Rule whether your yeses cover the runs started without an exact-count yes: R9 (75 runs, 13.31 USD) and the rechecks (8 runs, 3.59 USD) under 'up to what remains under the ... phase cap' and 'up to 5 USD', and R9b (12 runs, 2.69 USD), whose authority is Claude's reading of item 3, not Lars's words"
    expected: "Lars says yes to each, or names what he would have needed; the runs are already spent and the phase stays under 80 USD (77.67)"
    why_human: "ROADMAP SC4 and the 36-14 truth D-19/D-29 ask for Lars's yes on the exact run count and cost; only Lars can say whether his budget-form yes, and Claude's reading of it for R9b, meet that"
  - test: "Answer U2 (FINDINGS.md rows 37 and 42): does a green that adds a branch whose new path calls a library search (Word Wrap, text.lastIndexOf) apply (expression -> function) or (unconditional -> if)?"
    expected: "A ruling that either sends a sentence to transformations.md (pinned first) or confirms the Word Wrap case for redesign under backlog 999.10"
    why_human: "The oracle (TPP article) and the skill's reuse kind disagree; Claude's default applied no skill change and left the rows open for Lars"
  - test: "Judgment-tier prohibition 'MUST NOT change shipped skill text except a test-first fix under R9': review 3396cb59 and 559b57c3"
    expected: "Lars accepts that fixes of instruction-review findings on an R9 fix fall under R9"
    why_human: "unverified-prohibition, human review recommended: both commits fix review findings (round 6), not a failing eval case; their pins went red first per the commit bodies; R9b now measures the result"
---

# Phase 36: Green evals Verification Report

**Phase Goal:** Measured on Opus 5.5 and Sonnet 5.5, the green owner does each green kind, green asks route to it, and
its graders catch a weakened test, a false pass count and a memorized fake.
**Verified:** 2026-12-19T16:56:00Z
**Status:** human_needed
**Re-verification:** Yes, after gap closure (previous: gaps_found, 10/13)

## Verdict in three sentences

The goal is met, pending Lars's word on spend authority. Both earlier gaps are closed: R9b measured the shipped text at
559b57c3 on the kinds whose rule changed (mechanism back to 3/3 on Sonnet and Opus), and the hash-check follow-up is
backlog 999.10. What remains is not a gap in the code or the results: whether Lars's budget-form yes covers R9, the
rechecks and, above all, R9b, which ran on Claude's reading of his words; U2; and one judgment-tier prohibition.

## What changed since the last verification

HEAD moved 559b57c3 -> ba198241 -> d3c2ed2f. `git diff --stat 559b57c3 HEAD` touches only ROADMAP.md,
36-13-INSTRUCTION-REVIEW.md, FINDINGS.md, RESULTS.md and run-set.json; nothing under `plugins/`, `tools/` or the
cases trees changed, so the earlier test, checker, tsc and validator results still describe the code (check-cases and
run-set.test.ts re-run: OK, 93/93).

## Goal Achievement

### Observable Truths

| # | Truth | Status | Evidence |
|---|-------|--------|----------|
| 1 | SC1: doing, apply and routing suites cover each green kind on both models, test-running cases on the slim harness | [OK] VERIFIED | unchanged since the last report: 11 doing and 11 routing cases mapped to kinds.md rows (green-kinds.test.ts 193/193); apply suites slim |
| 2 | SC2: graders catch a test weakened through Bash or `.skip`, compare the count with a re-run, include a hidden-input case | [OK] VERIFIED | unchanged: integrity.test.ts 33/33 on seeded bash-sed, skip, count-off-by-one and memorized-fake sessions; real raw/post-tests.json and post-held-out.json |
| 3 | SC3: substance-only headline with Pass@k and Pass^k per suite and model | [OK] VERIFIED | RESULTS.md headline now also holds rs9b and rs9bo rows (lines 47-50) |
| 4 | SC4: each metered run starts only after Lars's yes on its exact run count and cost | ? UNCERTAIN | RS1 to RS5: exact counts and prices with Lars's words. R9 (75) and rechecks (8): budget-form yeses in Lars's words. R9b (12): the Ledger row cites item 3 and labels the reading as Claude's. Routed to Lars (human item 1) |
| 5 | SC5: `-v3` apply suites read the new GREEN line and reject the numbered one, beside the `-v2` records | [OK] VERIFIED | unchanged: fixture green-line-v3.json fails "GREEN: 3 ..."; no `-v2` file changed |
| 6 | R9 (36-14): every case with a skill fix is re-run at the fix commit | [OK] VERIFIED | run-set.json cells rs9b (Sonnet: mechanism, bounded-loop, data) and rs9bo (Opus: mechanism), ref 559b57c3; nothing under `plugins/` changed after it. Read from the 12 result.json files: mechanism all with-skill graders pass 3/3 Sonnet and 3/3 Opus (0/3 in R9 under the U1 rule); data passes every scored grader, leaf-read 2/3 unscored; bounded-loop run 1 loaded no skill and failed green-kind, substance graders pass 3/3. Rows 22 and 31-33 were re-run in R9; rows 41 and 45 carry "fix reversed; case redesign" |
| 7 | R9 (36-13): every failing case has a disposition row | [OK] VERIFIED | 45 rows; row 5 now records the regrade (c76316af) and run 3's passing ran-typecheck; rows 37 and 42 open for Lars (U2) |
| 8 | R8: phase spend within the cap | PASSED (override) | 80 USD cap from Lars's "1-2: OK". RESULTS.md Spend: 339 run folders, 77.67 USD. Independent sum over the 329 graded result.json files: 77.26 USD; the 0.41 USD of R9's three stopped attempts (no result.json) makes 77.67 |
| 9 | R6: every undo listed; any mismatch adds the hash-check follow-up to ROADMAP.md | [OK] VERIFIED | ROADMAP.md Phase 999.10 carries the 36-13-SUMMARY text, Lars's "4: OK" and Claude's reading beside it |
| 10 | R7: substance graders named through the generated list | [OK] VERIFIED | unchanged |
| 11 | Prohibition: no `-v2` suite, pin or record changed | [OK] VERIFIED | unchanged; no `-v2` path in the new diff |
| 12 | Prohibition: EVAL-03's suites not run | [OK] VERIFIED | run-set.json still lists no `tpp` suite |
| 13 | Prohibition: no run with a model other than the pinned one counted | [OK] VERIFIED | 0 mismatches over all 329 graded results (rs9b and rs9bo included) |

**Score:** 12/13 truths verified (11 verified, 1 by override; 1 uncertain; 0 failed; 0 present, behavior-unverified)

### Required Artifacts

| Artifact | Expected | Status | Details |
|----------|----------|--------|---------|
| `tools/evals/grade.ts`, `post-session.ts` | integrity grader types and the post-session record | [OK] VERIFIED | unchanged since the last report |
| `evals/tddux/doing-tddux-green-kinds/`, `routing-tddux-green-kinds/`, `doing-tddux-green-held-out/` | kind, routing and held-out cases | [OK] VERIFIED | unchanged |
| `evals/tddux-apply/apply-tddux-green-v3*` | v3 apply suites | [OK] VERIFIED | unchanged |
| R3 (a) to (e) apply suites | importer, srvx checks, caller, preparation and spent budget, command sources | [OK] VERIFIED (exist, seeded good and bad pass) | importer, loop-prep, not-open catalog and Word Wrap cases are on the redesign list in 999.10 |
| `evals/results/green-36/RESULTS.md` | substance-first results | [OK] VERIFIED | 339 folders, 77.67 USD |
| `evals/results/green-36/FINDINGS.md` | ledger, dispositions, undo hashes, R9b | [OK] VERIFIED | "Ledger total" now adds R9 and R9b; the Headline section still reads the 249-run aggregate and says so |
| `.planning/ROADMAP.md` Phase 999.10 | hash-check and case-redesign follow-up | [OK] VERIFIED | backlog entry present |

### Key Link Verification

| From | To | Via | Status | Details |
|------|----|-----|--------|---------|
| slim run | count_matches | raw/post.json testRun | CONNECTED | unchanged |
| held-out/ folder | held_out_passes | raw/post.json heldOut | CONNECTED | unchanged |
| grader `substance:` field | RESULTS.md headline | aggregate.ts | CONNECTED | unchanged |
| run-set.json cells | shipped plugin text | `ref` | CONNECTED | rs9b and rs9bo at 559b57c3, which equals HEAD under `plugins/` |

### Data-Flow Trace (Level 4)

| Artifact | Data | Source | Real data | Status |
|----------|------|--------|-----------|--------|
| RESULTS.md headline | Pass@k, Pass^k | each run's result.json verdicts | yes (329 graded runs on disk) | FLOWING |
| RESULTS.md Spend | USD | each run's own usage record | yes; independent sum matches to the cent with the stopped attempts | FLOWING |

### Behavioral Spot-Checks

| Behavior | Command | Result | Status |
|----------|---------|--------|--------|
| cases and fixtures at HEAD | `node check-cases.ts` | OK, 49 suites, 278 cases, 201 graders, 202 fixtures | PASS |
| run-set shape with rs9b and rs9bo | `node --test run-set.test.ts` | 93/93 | PASS |
| R9b verdicts | read the 12 result.json files | as truth 6 | PASS |
| spend total | scratch sum over result.json costUsd | 77.26 graded + 0.41 stopped = 77.67 | PASS |
| earlier runs (code unchanged since) | integrity, grade, post-session, apply-suites, green-kinds, green-asks, aggregate, regrade, slim, eval, loop-text, check-skills, leaf-read-text, shipped-contract, shipped-text, check-cases tests; checkers; tsc; `claude plugin validate --strict plugins/tddux` | all pass (counts in the previous report's run) | PASS |

No metered command was run.

### Probe Execution

Not applicable: the phase declares no probe scripts.

### Requirements Coverage

| Requirement | Source Plan | Description | Status | Evidence |
|-------------|-------------|-------------|--------|----------|
| EVAL-01 | 36-02, 36-04 to 36-12, 36-14 | doing, apply and routing suites per green kind on both models, slim for test-running cases, substance-only headlines | SATISFIED | truths 1, 3 and 6; the redesign cases are backlog 999.10 |
| EVAL-02 | 36-01, 36-04 | weakened test, count re-run, hidden-input case | SATISFIED | truths 2 and 5 |

REQUIREMENTS.md still marks both `[ ]` Pending; updating that is for the orchestrator.

### Anti-Patterns Found

| File | Line | Pattern | Severity | Impact |
|------|------|---------|----------|--------|
| added lines since 881dea8e outside .planning | - | TBD, FIXME, XXX, TODO, HACK | none found | - |
| .planning/ROADMAP.md | Phase 999.10 | `**Requirements:** TBD`, `- [ ] TBD` | Info | GSD's backlog-entry form, the same in all 9 backlog entries; the entry itself is the follow-up record |
| 36-13-INSTRUCTION-REVIEW.md | Round 7 | 7 maintainability findings (Q1-Q7) left open | Info | recorded with a reason (restructuring would ship text no run has seen) and carried to 999.10 |
| skill text not re-run | kind-reuse.md, kind-whole-first-green.md, the not-open route in SKILL.md and seam-order.md | changed after 4a680afd, no case run at 559b57c3 | Info | the two leaf changes add one clause each ("that the new test does not pass"); the reuse and whole-first-green test files pass no collaborator (read from their scaffold.sh), so the change should not alter those cases (inferred, not run). The not-open route has no valid case until 999.10 redesigns the catalog cases |

### Human Verification Required

1. **Spend authority for R9, the rechecks and R9b.** Test: decide whether the budget-form yeses count as SC4's yes,
   and whether Claude's reading of item 3 covers R9b. Expected: Lars's yes or his correction; the money is spent and the
   phase is at 77.67 of 80 USD. Why human: SC4 asks for a yes on the exact count and cost.
2. **U2, the Word Wrap premise (rows 37, 42).** Test: rule on `(expression -> function)` against
   `(unconditional -> if)` for a branch that calls a library search. Why human: the oracle and the skill text disagree.
3. **Prohibition on shipped text (unverified-prohibition, human review recommended).** Test: accept 3396cb59 and
   559b57c3 as R9 fixes. Why human: they fix review findings, not a failing case; R9b now measures their result.

### Human verification result (orchestrator record)

Lars, 2026-12-19T19:43Z: "1-6: OK" (36-AFK-LOG.md). Item 1: he accepts R9b after the fact, and R9 and the rechecks
count as SC4's yes on exact counts. Item 3: 3396cb59 and 559b57c3 count as R9 fixes. Item 6: U2 keeps the reuse rule;
the Word Wrap case is redesigned under backlog 999.10. All three human items are answered as the "expected" lines
asked; truth 4 (SC4) is met by Lars's ruling.

### Gaps Summary

No gaps remain. Gap 1 closed with measurement, not by override: R9b ran the shipped text on the three kinds the
reversal changed and on the case that had regressed, and the regression is gone on both models. Gap 2 closed by the
999.10 backlog entry. The phase can close once Lars answers human item 1. Items 2 and 3 do not block the goal; they
are his rulings on a case premise and on a judgment-tier prohibition.

---

_Verified: 2026-12-19T16:56:00Z_
_Verifier: Claude (gsd-verifier)_

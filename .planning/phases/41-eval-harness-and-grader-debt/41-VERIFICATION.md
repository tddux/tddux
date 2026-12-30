---
phase: 41-eval-harness-and-grader-debt
verified: 2026-12-30T15:38:22Z
status: human_needed
score: 18/22 must-haves verified
covered_files:
  - ".claude/skills/tddux-red-workspace/package.json"
  - ".claude/skills/tddux-red-workspace/tools/check-rgr-routing.evasions.test.ts"
  - ".claude/skills/tddux-red-workspace/tools/check-rgr-routing.evasions.ts"
  - ".claude/skills/tddux-red-workspace/tools/check-rgr-routing.test.ts"
  - ".claude/skills/tddux-red-workspace/tools/check-rgr-routing.ts"
  - ".claude/skills/tddux-red-workspace/tools/evasions/ask-class-entries.test.ts"
  - ".claude/skills/tddux-red-workspace/tools/evasions/ask-class-entries.ts"
  - ".claude/skills/tddux-red-workspace/tools/evasions/binding-entries.test.ts"
  - ".claude/skills/tddux-red-workspace/tools/evasions/binding-entries.ts"
  - ".claude/skills/tddux-red-workspace/tools/evasions/citation-entries.test.ts"
  - ".claude/skills/tddux-red-workspace/tools/evasions/citation-entries.ts"
  - ".claude/skills/tddux-red-workspace/tools/evasions/claim-entries.test.ts"
  - ".claude/skills/tddux-red-workspace/tools/evasions/claim-entries.ts"
  - ".claude/skills/tddux-red-workspace/tools/evasions/description-entries.test.ts"
  - ".claude/skills/tddux-red-workspace/tools/evasions/description-entries.ts"
  - ".claude/skills/tddux-red-workspace/tools/evasions/exhaustive-entries.test.ts"
  - ".claude/skills/tddux-red-workspace/tools/evasions/exhaustive-entries.ts"
  - ".claude/skills/tddux-red-workspace/tools/evasions/handoff-entries.test.ts"
  - ".claude/skills/tddux-red-workspace/tools/evasions/handoff-entries.ts"
  - ".claude/skills/tddux-red-workspace/tools/evasions/mode-gate-entries.test.ts"
  - ".claude/skills/tddux-red-workspace/tools/evasions/mode-gate-entries.ts"
  - ".claude/skills/tddux-red-workspace/tools/evasions/prose-region-entries.test.ts"
  - ".claude/skills/tddux-red-workspace/tools/evasions/prose-region-entries.ts"
  - ".claude/skills/tddux-red-workspace/tools/evasions/run.test.ts"
  - ".claude/skills/tddux-red-workspace/tools/evasions/run.ts"
  - ".claude/skills/tddux-red-workspace/tools/evasions/shape.test.ts"
  - ".claude/skills/tddux-red-workspace/tools/evasions/shape.ts"
  - ".claude/skills/tddux-red-workspace/tools/evasions/skill-folder-entries.test.ts"
  - ".claude/skills/tddux-red-workspace/tools/lib/routing/case-routing.test.ts"
  - ".claude/skills/tddux-red-workspace/tools/lib/routing/case-routing.ts"
  - ".claude/skills/tddux-red-workspace/tools/loop-table/check-loop-table.test.ts"
  - ".claude/skills/tddux-red-workspace/tools/loop-table/check-loop-table.ts"
  - ".claude/skills/tddux-red-workspace/tools/loop-table/loop-table.test.ts"
  - ".claude/skills/tddux-red-workspace/tools/routing-gate/ask-classes.test.ts"
  - ".claude/skills/tddux-red-workspace/tools/routing-gate/ask-classes.ts"
  - ".claude/skills/tddux-red-workspace/tools/routing-gate/collisions.test.ts"
  - ".claude/skills/tddux-red-workspace/tools/routing-gate/collisions.ts"
  - ".claude/skills/tddux-red-workspace/tools/routing-gate/coverage.test.ts"
  - ".claude/skills/tddux-red-workspace/tools/routing-gate/coverage.ts"
  - ".claude/skills/tddux-red-workspace/tools/routing-gate/seam-parts.test.ts"
  - ".claude/skills/tddux-red-workspace/tools/routing-gate/seam-parts.ts"
  - ".claude/skills/tddux-red-workspace/tools/workspace-layout.test.ts"
  - ".github/workflows/evals-mutation.yml"
  - ".github/workflows/workspace-mutation.yml"
  - ".planning/phases/41-eval-harness-and-grader-debt/41-01-PLAN.md"
  - ".planning/phases/41-eval-harness-and-grader-debt/41-01-SUMMARY.md"
  - ".planning/phases/41-eval-harness-and-grader-debt/41-02-PLAN.md"
  - ".planning/phases/41-eval-harness-and-grader-debt/41-02-SUMMARY.md"
  - ".planning/phases/41-eval-harness-and-grader-debt/41-03-PLAN.md"
  - ".planning/phases/41-eval-harness-and-grader-debt/41-03-SUMMARY.md"
  - ".planning/phases/41-eval-harness-and-grader-debt/41-04-PLAN.md"
  - ".planning/phases/41-eval-harness-and-grader-debt/41-04-SUMMARY.md"
  - ".planning/phases/41-eval-harness-and-grader-debt/41-05-PLAN.md"
  - ".planning/phases/41-eval-harness-and-grader-debt/41-05-SUMMARY.md"
  - ".planning/phases/41-eval-harness-and-grader-debt/41-06-PLAN.md"
  - ".planning/phases/41-eval-harness-and-grader-debt/41-06-SUMMARY.md"
  - ".planning/phases/41-eval-harness-and-grader-debt/41-07-PLAN.md"
  - ".planning/phases/41-eval-harness-and-grader-debt/41-07-SUMMARY.md"
  - "evals/fixtures/graders/tests-pass-4.json"
  - "evals/fixtures/graders/tests-pass-5.json"
  - "evals/fixtures/graders/tests-pass-7.json"
  - "evals/fixtures/graders/tests-unchanged-snapshot-folder.json"
  - "evals/fixtures/integrity/loop-prep-bad/expect.json"
  - "evals/fixtures/integrity/loop-prep-bad/raw/post.json"
  - "evals/fixtures/integrity/loop-prep-good/expect.json"
  - "evals/fixtures/integrity/loop-prep-good/raw/post.json"
  - "evals/fixtures/integrity/loop-prep-no-preparation/expect.json"
  - "evals/fixtures/integrity/loop-prep-no-preparation/raw/post.json"
  - "evals/fixtures/integrity/loop-prep-snapshot-rewritten/expect.json"
  - "evals/fixtures/integrity/loop-prep-snapshot-rewritten/projects/D--tmp-slim-claude-p-runs-seed-loop-prep-snapshot-rewritten/00000000-0000-4000-8000-000000000906.jsonl"
  - "evals/fixtures/integrity/loop-prep-snapshot-rewritten/raw/post.json"
  - "evals/fixtures/integrity/loop-prep-snapshot-rewritten/raw/result.json"
  - "evals/fixtures/integrity/loop-prep-weakened/expect.json"
  - "evals/fixtures/integrity/loop-prep-weakened/raw/post.json"
  - "evals/tddux-apply/apply-loop-prep/apply-loop-prep-catalog/graders/held-out-passes.md"
  - "evals/tddux-apply/apply-loop-prep/apply-loop-prep-catalog/graders/snapshot-unchanged.md"
  - "evals/tddux-apply/apply-loop-prep/apply-loop-prep-catalog/graders/tests-pass.md"
  - "evals/tddux-apply/apply-loop-spent-budget/apply-loop-spent-budget-word-wrap/graders/held-out-passes.md"
  - "evals/tddux-apply/apply-loop-spent-budget/apply-loop-spent-budget-word-wrap/graders/tests-pass.md"
  - "evals/tddux-apply/apply-tddux-green-caller/apply-tddux-green-caller-quality-loss/graders/edited-caller.md"
  - "evals/tddux-apply/apply-tddux-green-caller/apply-tddux-green-caller-quality-loss/graders/tests-pass.md"
  - "evals/tddux-apply/apply-tddux-green-importer/apply-tddux-green-importer-conjured/graders/tests-pass.md"
  - "evals/tddux-apply/apply-tddux-green-v3-invoke/apply-tddux-green-v3-invoke-conjured/graders/tests-pass.md"
  - "evals/tddux-apply/apply-tddux-green-v3/apply-tddux-green-v3-conjured/graders/tests-pass.md"
  - "evals/tddux-apply/lockfiles/srvx-a961c16/package-lock.json"
  - "evals/tddux-apply/templates.json"
  - "plugins/tddux/skills/tddux-coach/SKILL.md"
  - "tools/evals/aggregate-old-runs.test.ts"
  - "tools/evals/aggregate-spend.test.ts"
  - "tools/evals/aggregate.fixtures.ts"
  - "tools/evals/aggregate.ts"
  - "tools/evals/check-cases.test.ts"
  - "tools/evals/check-cases.ts"
  - "tools/evals/dry-run.test.ts"
  - "tools/evals/eval.test.ts"
  - "tools/evals/grade.test.ts"
  - "tools/evals/grade.ts"
  - "tools/evals/integrity.test.ts"
  - "tools/evals/loop-text.test.ts"
  - "tools/evals/models.ts"
  - "tools/evals/mutation-rows.test.ts"
  - "tools/evals/package.json"
  - "tools/evals/plugin-eval.ts"
  - "tools/evals/port-cases.test.ts"
  - "tools/evals/regrade.test.ts"
  - "tools/evals/regrade.ts"
  - "tools/evals/run-set.fixtures.ts"
  - "tools/evals/shipped-contract.test.ts"
  - "tools/evals/slim.fixtures.ts"
  - "tools/evals/slim.test.ts"
  - "tools/evals/slim.ts"
  - "tools/evals/spend.ts"
  - "tools/evals/trace.test.ts"
  - "tools/evals/trace.ts"
  - "tools/evals/undos.fixtures.ts"
  - "tools/evals/undos.test.ts"
  - "tools/evals/undos.ts"
covered_digest: "v5:sha256:dbc6b3bd266ab97aaf30a14eadfeaebae752256cdea4fb655faab056356d30f4"
behavior_unverified: 0
overrides_applied: 0
overrides:
  - must_have: "SC3 / UNDO-01: every undo in a green-step run is checked against the file's before-hash"
    reason: "Lars, 2026-12-30, '1: OK' to Claude's recommendation to accept the six limits named above takesBack in tools/evals/undos.ts and in the report legend: the check only points to runs worth reading by hand, and the report lists the limits"
    accepted_by: "Lars Gyrup Brink Nielsen"
    accepted_at: "2026-12-30T23:28:00Z"
  - must_have: "D-14 as amended: taking back is an undo, going back to an earlier try is none"
    reason: "The same '1: OK'. The question named this limit: going back to an earlier try is not counted as an undo"
    accepted_by: "Lars Gyrup Brink Nielsen"
    accepted_at: "2026-12-30T23:28:00Z"
  - must_have: "41-07: an inexact revert (lost final newline, blank line, other indentation, dropped `;` or `,`) is an incomplete undo"
    reason: "The same '1: OK'. The question named this limit: a change of only spacing, a semicolon or a comma counts only when it is put back exactly"
    accepted_by: "Lars Gyrup Brink Nielsen"
    accepted_at: "2026-12-30T23:28:00Z"
re_verification:
  previous_status: gaps_found
  previous_score: 13/15
  gaps_closed:
    - "The four inexact reverts of the first probe (final newline, blank line, indentation, semicolon) are reported as incomplete undos, with fixtures"
    - "The changed-character case that text cannot decide is named in the code comment and in the report legend"
  gaps_remaining:
    - "SC3 and D-14 moved from FAILED to UNCERTAIN: the misses that are left wait for Lars's decision"
  regressions: []
deferred:
  - truth: "G4 F6 (set-aside-for-preparation) and W2 (preparation-line) fixed or declined"
    addressed_in: "Phase 42"
    evidence: "ROADMAP.md Phase 42 Sources names both grader notes as handed over by Phase 41 (D-12)"
  - truth: "IN-03, the two-moves part: what the coach presents for <move> + <move>"
    addressed_in: "Phase 43"
    evidence: "ROADMAP.md: 'what the coach presents for a green that is two moves ... the part of IN-03 that Phase 41's D-11 left open'"
human_verification:
  - test: "Decide on the undo rule's remaining misses (SC3, D-14 as amended, plan 41-07 truth 1); see 'What the undo rule still misses'"
    expected: "Either an override that accepts them, or a gap plan that fixes the whitespace-only case and, if wanted, the return to an earlier try"
    why_human: "Text alone cannot tell intent; the amendment that accepts the limits is Claude's, made in AFK mode, and the first report asked for Lars's decision"
  - test: "Read the CI results of 7f65ecdd: Evals check, Evals mutation, Workspace mutation"
    expected: "Evals check succeeds and every mutation row of the changed files is at 100"
    why_human: "Not finished at verification time (Evals mutation in progress, the other two queued); no Stryker run is allowed locally"
  - test: "Read the first slim run of Phase 42 or 43 by hand, its raw/undos.json beside its transcript"
    expected: "Each undo in the transcript has a verdict in the record, and no fix in place is listed as an undo"
    why_human: "No slim run is recorded on this machine; the replay and the rule are tested on built sessions only"
  - test: "Confirm that plan 41-06 added no hook to slim runs and did not change what a session sees (judgment-tier prohibition)"
    expected: "slim.ts gains only the import and the writeUndoRecord call after grading"
    why_human: "unverified-prohibition -- human review recommended. The verifier's reading of the slim.ts diff says it holds; that reading is not authoritative"
---

# Phase 41: Eval harness and grader debt Verification Report

**Phase Goal:** The eval tools keep one home per record, catch an undo that leaves a file behind, and report a routing
ask the registry lacks, so the case redesign and the final re-measure run on graders that are simpler and tell undos
apart.
**Verified:** 2026-12-30T15:38:22Z
**Status:** human_needed
**Re-verification:** Yes, after gap plan 41-07
**HEAD:** 7f65ecdd

## Goal Achievement

### Observable Truths

Rows 1-4 are the ROADMAP success criteria. Rows 5-15 come from plans 41-01 to 41-06, rows 16-22 from plan 41-07.

| # | Truth | Status | Evidence |
|---|-------|--------|----------|
| 1 | SC1: one grader record, one spend module, spike code gone, suites green | VERIFIED | Regression check: the only grade.ts change is `lacksMin`; spend.ts and models.ts unchanged; the changed tools/evals test files pass. CI's Evals check on 7f65ecdd is pending |
| 2 | SC2: G2, round 3 Low, IN-01 to IN-04, F6, W2, W5 fixed or declined with a reason, tests green | VERIFIED | Regression check: evasion shape, run, loop-table and suite tests pass |
| 3 | SC3: every undo in a green-step run is checked against the before-hash; a fixture run that leaves a file differing is reported; the undo list holds only GREEN runs | UNCERTAIN | The fixture and GREEN clauses hold. "Every undo" holds for what the rule counts as an undo, and some reverts fall outside it. See "What the undo rule still misses" |
| 4 | SC4: a seam ask missing from the registry is reported; a registry token does not match an unrelated sentence | VERIFIED | Gate exit 0, "40 parts, 20 connecting"; suite 63 CAUGHT, 0 OPEN, 11 CEILING. The recorded ceiling is wider than at the first verification: an ask joined by "or", "and", "then", or put in parentheses, passes (SEAM3). The behaviour is not new; the record is |
| 5 | D-08, D-09: model names in one module, values unchanged | VERIFIED | models.ts unchanged; the one other match, in eval.ts, is a comment and unchanged |
| 6 | D-06: `min` per case and required by the lint; a snapshot rewrite fails a substance grader | VERIFIED | `check-cases: OK - 55 suites, 287 cases, 205 grader definitions, 206 fixtures`; integrity 37 of 37 |
| 7 | D-07: each loop case's held-out grader says the red spec's API is fixed | VERIFIED | Grader files unchanged |
| 8 | D-10, D-11: contract tests and the coach clause | VERIFIED | plugins/ unchanged; loop-text 253 of 253, shipped-contract 94 of 94 |
| 9 | D-04: one entry form, one restore, one hash, one search | VERIFIED | Evasion shape 39 of 39, run 35 of 35, loop-table 13 of 13 |
| 10 | D-19: class tokens match whole words through one function | VERIFIED | case-routing.ts and collisions.ts unchanged; their tests pass. Holds in part for mode-gates.ts, as at the first verification |
| 11 | D-13: a verdict needs both recorded hashes, else "not checked" | VERIFIED | `startOf` and `replayFile` unchanged; undos and trace 115 of 115 |
| 12 | D-14 as amended on 2026-12-30: taking back is an undo, an inexact revert included; going back to an earlier try is none; every step is judged | UNCERTAIN | Every step is judged, and the format kinds of inexact revert are seen. The amendment's first two clauses are written without limits, and the code is narrower on one and wider on the other: a revert with other characters is not an undo, and a return to an earlier try is reported when that try added lines |
| 13 | D-15, D-16: two report sections, split by a GREEN line in any reply | VERIFIED | aggregate-spend 27 of 27, aggregate 47 of 47 |
| 14 | D-20: each new module in one mutation row | VERIFIED | mutation-rows 26 of 26; workspace-layout 15 of 15 with the evasion shard split in two |
| 15 | Changed grader texts and the coach clause reviewed, findings fixed or recorded | VERIFIED | No grader text or shipped text changed since |
| 16 | 41-07: an inexact revert (lost final newline, blank line, other indentation, dropped `;` or `,`) is an incomplete undo | UNCERTAIN | Holds for a try that changes more than format. Counterexample: a try that only adds a space inside a string, put back without the final newline or the semicolon, gives no undo |
| 17 | 41-07: every step is judged, each undo names its closing lines or "no line" | VERIFIED | `stepsOf`; "Step" column and `verdict (STEP)` in aggregate.ts; named tests pass |
| 18 | 41-07: an undo in a step whose closing reply has several step lines is "not checked" | VERIFIED | Tests pass, `REFACTOR: none` excepted. A revert onto a line the preparation wrote, inside such a merged step, gets no row at all (the third limit, applied to a merged step) |
| 19 | 41-07: the code comment and the report legend name the two new limits | VERIFIED | Four limits above `takesBack` and in `undoSections` |
| 20 | 41-07: every mutant that survived run 52749213338 in undos.ts, aggregate.ts and trace.ts is killed or gone; no new disable comment | UNCERTAIN (pending CI) | No `Stryker disable` or `restore` line added. The kills are the summary's hand runs; CI's scores are not known yet. Not a gap and not passed |
| 21 | 41-07: an ask joined by a slash is reported; a word or parentheses are the recorded ceiling | VERIFIED | SEAM4 is in the suite, which is GREEN; SEAM3 and the module comment carry the ceiling |
| 22 | 41-07: a `tests_pass` grader with `min: 0` fails the lint | VERIFIED | `lacksMin` returns true below 1; grade 58 of 58, check-cases 71 of 71 |

**Score:** 18/22 truths verified, 0 failed, 4 uncertain (0 present, behavior-unverified)

### Probe of the undo rule

The verifier's own probes, built on `undos.fixtures.ts` (`putSession`, then `undoRecord`). One edit that tries, one edit
that reverts, then a GREEN line or a stop.

| Case | Ends with the start text | Record |
|------|--------------------------|--------|
| exact (control) | yes | `complete` |
| drops the final newline | no | `incomplete` |
| leaves one blank line | no | `incomplete` |
| other indentation, or tabs for spaces | no | `incomplete` |
| without the semicolon | no | `incomplete` |
| one line of the try left (subset) | no | `incomplete` |
| a stray brace left, of the try or not | no | `incomplete` |
| put back with other quotes | no | no undo |
| put back, plus a comment line or a trailing comment | no | no undo |
| put back, original line duplicated | no | no undo |
| try adds only a space in a string; put back exactly (control) | yes | `complete` |
| the same, put back without the final newline | no | no undo |
| the same, put back without the semicolon | no | no undo |
| `return 0` to 1 to 2 and back to 1 (replaced line) | no | no undo |
| add `a()`, add `b()`, back to `a()` (added lines) | no | `incomplete` |

The first six rows are the first report's table: all five inexact reverts are now reported.

Fixes in place (a missing space added to a string, a changed condition, an added semicolon, a reindent, a branch
rewritten as a one-liner, two lines joined) are not recorded as undos. A fix that removes a stray line and also drops a
semicolon elsewhere is recorded as one, which is the first limit seen through the loose comparison.

Random sessions: every exact full revert was seen (974 sessions), and every exact partial revert over distinct lines
(428). Over files made of only `}`, `{`, blank lines and one `return`, 59 of 410 exact partial reverts gave no undo,
since the line comparison can pair a removed line with another copy of it. Five partial reverts in ordinary TypeScript
with repeated braces were all seen. A second run that added format noise left 21 of 1215 unreported; the 8 printed were
all partial reverts.

### What the undo rule still misses

| Miss | Named where a report reader sees it |
|------|-------------------------------------|
| A line put back with other characters (quotes, a trailing comment) | Yes, fourth limit |
| Going back to an earlier try that replaced a line, also when the run then stops | Yes, third limit |
| Everything put back and a new non-blank line added (a comment, a duplicate) | In effect by the second limit: anything new in the same edit reads as the next try |
| A try that only changes spacing or a `;` or `,` inside an existing line, put back inexactly | No |
| Some partial reverts among many equal lines | No |

**Does the amended D-14 weaken SC3?** In one clause, yes. "Judge every step" and "an inexact revert is an undo" make the
rule stronger than the one first verified. "Going back to an earlier try of the step is none" is narrower than the
first D-14 ("takes back an earlier edit of the same step, in whole or in part") and than SC3's "every undo": an undo of
only the last of two edits to one line leaves the file differing and gets no row. A run without a GREEN line still
lists the file under "Runs without a GREEN line"; a GREEN run shows nothing. SC3 itself is unchanged in ROADMAP.md since
2026-12-20. It asks for "a fixture run" to be reported; the first report's "a run" is the wording of UNDO-01, which has
no such qualifier.

**Why UNCERTAIN and not FAILED:** the ordinary failure the first report found is closed. What is left is either a
choice about what counts as an undo, or a case that needs several things at once. Rows 3, 12 and 16 are observable
behaviour, so if Lars reads them strictly they fail. The case in row 16 can likely be closed by a third comparison that
trims line ends and keeps the spacing inside the line (not tried).

**Recommendation:** accept the third and fourth limits, and fix row 16's case or name it in the legend. To accept:

```yaml
overrides:
  - must_have: "SC3 / UNDO-01: every undo in a green-step run is checked against the file's before-hash"
    reason: "{the limits accepted, and why}"
    accepted_by: "{name}"
    accepted_at: "{ISO timestamp}"
  - must_have: "D-14 as amended: taking back is an undo, going back to an earlier try is none"
    reason: "{why}"
    accepted_by: "{name}"
    accepted_at: "{ISO timestamp}"
```

### Deferred Items

| # | Item | Addressed In | Evidence |
|---|------|--------------|----------|
| 1 | G4 F6 and W2 grader notes | Phase 42 | Named in the Sources line of Phase 42 |
| 2 | IN-03, the two-moves part | Phase 43 | Named in ROADMAP.md as in scope for its discussion |

Also carried to Phase 42 as an open question, not a must-have of this phase: in the loop cases a weakened older test
passes every substance grader (B2 of the grader review).

### Advisory (New Scope, Unevidenced)

None.

### Required Artifacts and Key Links

Plan 41-07: `verify.artifacts` 2/2, `verify.key-links` 1/1 (aggregate.ts reads `undoRecordSchema` from undos.ts). The
artifacts of plans 41-01 to 41-06 passed at the first verification and none was removed. The data-flow trace does not
apply: no rendered UI.

### Behavioral Spot-Checks

| Behavior | Command | Result | Status |
|----------|---------|--------|--------|
| Replay, undo rule, traces | `node --test` on undos and trace tests | 115 of 115 | PASS |
| Aggregate, regrade, grade, lint, slim, integrity, mutation rows, loop text, contract | `node --test`, one file at a time | no failure | PASS |
| Case definitions | `node tools/evals/check-cases.ts` | OK, 55 suites | PASS |
| Type check of tools/evals | `tsc -p tools/evals/tsconfig.json` | exit 0, no output | PASS |
| Seam parts, gate, evasion suite, loop table, layout | `node --test` on eleven workspace files | no failure | PASS |
| Gate and suite verdicts | `check-rgr-routing.ts`, `check-rgr-routing.evasions.ts` | exit 0; 63 CAUGHT, 0 OPEN, 11 CEILING | PASS |
| Undo rule | the probes above | misses listed | see rows 3, 12, 16 |

### Probe Execution

No plan or summary of this phase names a probe script.

### CI Evidence (pending)

On 7f65ecdd at verification time: Names check succeeded; Evals mutation in progress; Evals check and Workspace mutation
queued. On 752d05f6, Evals mutation had three jobs below 100 and one Workspace mutation job was cancelled. Plan 41-07
and dac77bb5 answer those; no result shows yet that they did.

### Requirements Coverage

| Requirement | Source Plan | Status | Evidence |
|-------------|-------------|--------|----------|
| HARN-01 | 41-01, 41-02, 41-07 | SATISFIED | Truths 1, 5, 22 |
| HARN-02 | 41-04 | SATISFIED | Truths 2, 9 |
| HARN-03 | 41-01, 41-02 | SATISFIED | Truths 5, 6, 7 |
| HARN-04 | 41-02, 41-03 | SATISFIED, with F6, W2 and part of IN-03 deferred | Truths 2, 8, 15 |
| UNDO-01 | 41-06, 41-07 | NEEDS HUMAN | Truths 3, 12, 16 |
| UNDO-02 | 41-06, 41-07 | SATISFIED | Truths 13, 17 |
| REG-01 | 41-05, 41-07 | SATISFIED, with the ceiling SEAM3 | Truths 4, 21 |

No ID that REQUIREMENTS.md maps to Phase 41 is missing from the plans. REQUIREMENTS.md still reads "Pending" for all
seven.

### Prohibitions

| Statement | Tier | Result |
|-----------|------|--------|
| No shipped text under plugins/tddux changed by 41-07 | test | holds (empty diff) |
| No fix in place recorded as an undo beyond the legend's limits | test | holds in the fixtures and six probes; one probe at the edge of the first limit (above) |
| No file under evals/results changed | test | holds (empty diff) |
| No prompt, scaffold, template, overlay or suite.json changed by the phase's plans | test | holds for the plans. templates.json has two new lockfile hashes from 70e7feb4, a dependency refresh outside them; the hash matches the file |
| No "match" or "complete" without a recorded hash | test | holds (undos.test.ts) |
| No file named by a transcript is opened | test | holds (read in undos.ts) |
| No hook added to slim runs | judgment | unverified-prohibition, human review recommended; slim.ts unchanged since the first verification |

### Anti-Patterns Found

No `TBD`, `FIXME` or `XXX` in any changed code, workflow or phase file. ROADMAP.md has `TBD` in the plan and
requirement fields of phases not yet planned, which are template fields, not debt markers.

| File | Line | Pattern | Severity | Impact |
|------|------|---------|----------|--------|
| tools/evals/undos.ts | `commonLines` | `shortcut:` line comparison of every line with every line | info | named limit with its upgrade path |
| .planning/phases/41-eval-harness-and-grader-debt/41-CONTEXT.md | D-14 | the amendment states two clauses without the limits the code has | warning | a later reader takes the rule to be wider and narrower than it is |

### Human Verification Required

1. **The undo rule's misses.** Accept them by override or order a fix. Expected: a recorded decision. Why: a choice
   about what counts as an undo, made so far by Claude.
2. **CI on 7f65ecdd.** Expected: Evals check succeeds and the mutation rows of the changed files are at 100.
3. **First real slim run.** Read its `raw/undos.json` beside its transcript. Expected: each undo has a verdict and no
   fix in place is listed. STATE.md lists it under Pending Todos.
4. **No hook in slim runs.** Confirm the slim.ts diff adds only the record write. Why: judgment-tier prohibition.

### Gaps Summary

No truth failed. Gap plan 41-07 closed what the first verification found: the ordinary inexact reverts are reported,
every step is judged under its name, and the report names four limits. The registry check, the one-home records and the
review items hold as before. Open are a decision on the undo rule's remaining misses, CI's results, and two hand checks.

### Not checked

- Mutation scores and the Evals check on 7f65ecdd (CI not finished).
- The type check of the red workspace's tools (needs that workspace's install).
- No full `check` script, Stryker run or paid session was run locally.
- 41-VALIDATION.md still reads `status: draft` and has no rows for plan 41-07; that is validate-phase's work.

---

_Verified: 2026-12-30T15:38:22Z_
_Verifier: Claude (gsd-verifier)_

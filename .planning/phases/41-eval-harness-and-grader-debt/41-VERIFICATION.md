---
phase: 41-eval-harness-and-grader-debt
verified: 2026-12-30T14:56:00Z
status: gaps_found
score: 13/15 must-haves verified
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
  - ".github/workflows/evals-mutation.yml"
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
covered_digest: "v5:sha256:08604d57ffcdbfd2825e7cca32a3af757c07e163bee5fd20390fd7a1a868b56a"
behavior_unverified: 0
overrides_applied: 0
gaps:
  - truth: "SC3 / UNDO-01: every undo in a green-step run is checked against the file's before-hash, and a run that leaves a file differing from it is reported as an incomplete undo"
    status: failed
    reason: "An undo that removes the tried code but leaves anything not there before (indentation, a blank line, a lost final newline, a retyped line) is classed as a fix in place. The record holds no undo and nothing unchecked, so a run with a GREEN line has no row in either report section."
    artifacts:
      - path: "tools/evals/undos.ts"
        issue: "takesBack requires nothingNew (no removed or added line that was not already in the earlier difference), so an inexact revert never counts as an undo"
      - path: "tools/evals/aggregate.ts"
        issue: "undoSections legend names two limits of the rule and not this one"
      - path: "tools/evals/undos.test.ts"
        issue: "The fixtures for a file left behind cover a second file not taken back and a leftover that is a subset of the try; none covers an inexact revert"
    missing:
      - "A fixture for an inexact revert, and a rule that reports it as incomplete (comparing lines without whitespace and without blank lines in takesBack covers indentation, blank line and final newline)"
      - "For a revert with changed characters (a dropped semicolon), which text alone cannot tell from a fix in place: a decision by Lars, then either a rule or the limit named in the comment and the report legend"
  - truth: "D-14 (plan 41-06): an edit that takes back an earlier edit of the same step, in whole or in part, is an undo; an edit that takes nothing back is a fix in place"
    status: failed
    reason: "Same root cause. An edit that takes the whole try back and adds one line that differs takes something back, yet is classed as a fix in place. 'With nothing new' comes from research rule A and the plan's text, and is narrower than D-14."
    artifacts:
      - path: "tools/evals/undos.ts"
        issue: "takesBack"
    missing:
      - "Closed by the fix of the gap above"
deferred:
  - truth: "G4 F6 (set-aside-for-preparation) and W2 (preparation-line) fixed or declined"
    addressed_in: "Phase 42"
    evidence: "ROADMAP.md Phase 42 Sources names both grader notes as handed over by Phase 41 (D-12); v0.2.0-LARS-REVIEW.md gives the reason they were not changed"
  - truth: "IN-03, the two-moves part: what the coach presents for <move> + <move>"
    addressed_in: "Phase 43"
    evidence: "ROADMAP.md: 'what the coach presents for a green that is two moves ... the part of IN-03 that Phase 41's D-11 left open'"
human_verification:
  - test: "Read the first slim run of Phase 42 or 43 by hand, its raw/undos.json beside its transcript"
    expected: "Each undo in the transcript has a verdict in the record, and no fix in place is listed as an undo"
    why_human: "No slim run is recorded on this machine; the replay and the rule are tested on built fixtures only"
  - test: "Confirm that plan 41-06 added no hook to slim runs and did not change what a session sees (judgment-tier prohibition)"
    expected: "slim.ts gains only the import and the writeUndoRecord call after grading"
    why_human: "unverified-prohibition -- human review recommended. The verifier's reading of the slim.ts diff says it holds; that reading is not authoritative"
---

# Phase 41: Eval harness and grader debt Verification Report

**Phase Goal:** The eval tools keep one home per record, catch an undo that leaves a file behind, and report a routing
ask the registry lacks, so the case redesign and the final re-measure run on graders that are simpler and tell undos
apart.
**Verified:** 2026-12-30T14:56:00Z
**Status:** gaps_found
**Re-verification:** No, initial verification
**HEAD:** f7fbe9da (752d05f6 plus two rows in AFK-LOG-v0.2.1.md)

## Goal Achievement

### Observable Truths

Rows 1-4 are the ROADMAP success criteria. Rows 5-15 are plan must-haves that add detail to them.

| # | Truth | Status | Evidence |
|---|-------|--------|----------|
| 1 | SC1: one grader record, one spend module, spike code gone, suites green | VERIFIED | `graderSpecs` in grade.ts; no other non-test module in tools/evals quotes a grader type name; `spendOf` is defined in spend.ts only; the six spike files are not tracked and tools/evals and .github do not name them; Evals check succeeded on 752d05f6 (six OS and Node.js combinations plus both workspace checks) |
| 2 | SC2: G2, round 3 Low, IN-01 to IN-04, F6, W2, W5 fixed or declined with a reason, tests green | VERIFIED | Every text entry uses `edits`; evasions test 275 lines; run.ts hashes with `hashFile` and restores once; loop table explored once; quote styles declined (D-05); six `tests_pass` graders state `min`; both loop cases' held-out graders say the API is fixed; `minCalls`/`minPassed`; IN-01, IN-02, IN-04 fixed; IN-03 fixed for "ends without a change"; W5 reason beside edited-caller. F6, W2 and the two-moves part of IN-03 are deferred (below) |
| 3 | SC3: every undo checked against the before-hash; a file left differing is reported; the undo list holds only GREEN runs | FAILED | The GREEN filter holds. The check does not: see "Probe of the undo rule" |
| 4 | SC4: a seam ask missing from the registry is reported; a registry token does not match an unrelated sentence | VERIFIED | `seamParts` runs in the gate; `holdsToken` matches whole words for `covers` and the collision rule; evasion suite run here: SEAM1, SEAM2, TOK1, TOK2 caught, 62 CAUGHT, 0 OPEN, 11 CEILING. Recorded limit: an ask joined by a plain "or" to a registered one passes (D-18, a ceiling entry) |
| 5 | D-08, D-09: model names in one module, values unchanged | VERIFIED | models.ts holds `claude-sonnet-5-5` and `claude-opus-5-5`; no other non-test module in tools/evals does |
| 6 | D-06: `min` per case and required by the lint; a snapshot rewrite fails a substance grader | VERIFIED | min 4, 4, 7, 4, 4, 5; `check-cases: OK - 55 suites, 287 cases, 205 grader definitions, 206 fixtures`; snapshot-unchanged.md has `path` and `substance: true`; integrity test passes |
| 7 | D-07: each loop case's held-out grader says the red spec's API is fixed | VERIFIED | Both files hold the sentence |
| 8 | D-10, D-11: contract tests and the coach clause | VERIFIED | 0.2.0 section found by its heading; clause at tddux-coach/SKILL.md line 156; loop-text and shipped-contract tests pass |
| 9 | D-04: one entry form, one restore, one hash, one search | VERIFIED | Evasion shape, run, loop-table and suite tests pass |
| 10 | D-19: class tokens match whole words through one function | VERIFIED | `holdsToken` in case-routing.ts, imported by collisions.ts. mode-gates.ts uses `affirmedPhrasesIn` on corpus case tokens, not on registry class tokens, so REG-01 is not affected; the plan's "only place" criterion holds in part, as 41-05-SUMMARY says |
| 11 | D-13: a verdict needs both recorded hashes, else "not checked" with a reason | VERIFIED | `startOf` and `replayFile` check before and after; undos.test.ts passes |
| 12 | D-14: taking back in whole or in part is an undo | FAILED | `takesBack` also requires that nothing new appears |
| 13 | D-15, D-16: two report sections, split by a GREEN line in any reply | VERIFIED | `undoRows` in aggregate.ts; aggregate-spend.test.ts passes. The two disagreeing criteria of 41-06-SUMMARY were settled by following D-15, which is right |
| 14 | D-20: each new module in one mutation row | VERIFIED | mutation-rows.test.ts passes; spend.ts in row j, undos.ts in row k, models.ts in row i. Scores are reported below, not judged here |
| 15 | Changed grader texts and the coach clause reviewed, findings fixed or recorded | VERIFIED | Review tables in 41-02-SUMMARY and 41-03-SUMMARY; the fix commits are in the history |

**Score:** 13/15 truths verified (0 present, behavior-unverified)

### Probe of the undo rule

Built with the project's own fixture builder (`undos.fixtures.ts`, `putSession` then `undoRecord`), start text
`return 0;` in a function, one edit that tries a branch, one edit that reverts, then a GREEN line. In every row
`greenLine` is true and `notChecked` is empty, so the replay reached both hashes.

| Revert | Ends with the start text | Record |
|--------|--------------------------|--------|
| exact (control) | yes | `complete` |
| drops the final newline | no | `undos: []` |
| leaves one blank line | no | `undos: []` |
| retypes the line with other indentation | no | `undos: []` |
| retypes the line without the semicolon | no | `undos: []` |
| leaves one line of the try (subset) | no | `incomplete` |

Four of the five inexact reverts are not reported. They are the ordinary way an edit-by-hand revert goes wrong, which
is what the hash comparison is for.

**If Lars accepts the rule as built**, add to this file's frontmatter and verify again:

```yaml
overrides:
  - must_have: "SC3 / UNDO-01: every undo in a green-step run is checked against the file's before-hash"
    reason: "{why an inexact revert may go unreported}"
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

### Required Artifacts and Key Links

`verify.artifacts`: 21/21 pass across the six plans. `verify.key-links`: 17/17 CONNECTED. `undos.ts` is called by
slim.ts and regrade.ts and read by aggregate.ts. The level 4 data-flow trace does not apply: no rendered UI.

### Behavioral Spot-Checks

| Behavior | Command | Result | Status |
|----------|---------|--------|--------|
| Replay, traces, graders, integrity, case lint, mutation rows | `node --test` on six named files in tools/evals | no failure reported | PASS |
| Aggregate, spend, contract, loop text, regrade | `node --test` on five named files | no failure reported | PASS |
| Case definitions | `node tools/evals/check-cases.ts` | OK, 55 suites | PASS |
| Seam parts, tokens, gate, evasion suite, loop table, entry shape | `node --test` on eight named files | no failure reported | PASS |
| Evasion suite verdicts | `node check-rgr-routing.evasions.ts` | 62 CAUGHT, 0 OPEN, 11 CEILING | PASS |
| Inexact revert is reported | throwaway probe in the session scratchpad | not reported in four of five forms | FAIL |

### Probe Execution

No plan or summary of this phase names a probe script.

### CI on 752d05f6 (read with `gh run view`)

| Workflow | Conclusion | Detail |
|----------|------------|--------|
| Names check, Evals check, Guards mutation | success | |
| Evals mutation | failure | Three jobs below 100: src g 99.81 (1 survivor, trace.ts:310), src i 99.96 (1 survivor, aggregate.ts:576), src k 98.18 (10 survivors, all in undos.ts: lines 207, 305, 306, 312, 322, 356, 367) |
| Workspace mutation | cancelled | The job "tddux-red-workspace src evasions" did not finish, so that score is unmeasured |

The two grade.ts survivors of the run on 7fd27721 are not among these. Lars ruled that a phase may close below 100 and
the milestone may not, so these are not gaps. The survivors of src k lie in the ordering, line comparison, take-back and
lost-edit code of the undo rule, so parts of that rule are not pinned by a test.

### Requirements Coverage

| Requirement | Source Plan | Status | Evidence |
|-------------|-------------|--------|----------|
| HARN-01 | 41-01, 41-02 | SATISFIED | Truths 1, 5 |
| HARN-02 | 41-04 | SATISFIED | Truths 2, 9 |
| HARN-03 | 41-01, 41-02 | SATISFIED | Truths 5, 6, 7 |
| HARN-04 | 41-02, 41-03 | SATISFIED, with F6, W2 and part of IN-03 deferred | Truths 2, 8, 15 |
| UNDO-01 | 41-06 | BLOCKED | Truths 3, 12 |
| UNDO-02 | 41-06 | SATISFIED | Truth 13 |
| REG-01 | 41-05 | SATISFIED, with the plain-"or" ceiling | Truths 4, 10 |

No ID that REQUIREMENTS.md maps to Phase 41 is missing from the plans. REQUIREMENTS.md still reads "Pending" for all
seven.

### Prohibitions

| Statement | Tier | Result |
|-----------|------|--------|
| No file under evals/results changed | test | holds (empty diff) |
| No prompt, scaffold, template, overlay or suite.json changed | test | holds (only grader files differ under evals/tddux-apply) |
| No recorded grader file that parsed is refused | test | holds by unit tests; no real recorded run set was regraded |
| No plugin version, CHANGELOG or description change | test | holds (only the body of tddux-coach/SKILL.md differs) |
| No literal of an evasion entry lost | test | family tests pass; the seeded changes are recorded in 41-04-SUMMARY |
| No shipped text changed to suit the registry check | test | holds |
| No "match" or "complete" without a recorded hash | test | holds (undos.test.ts) |
| No file named by a transcript is opened | test | holds (read in undos.ts) |
| No hook added to slim runs | judgment | unverified-prohibition, human review recommended; the slim.ts diff is one import and one call |

### Anti-Patterns Found

No `TBD`, `FIXME` or `XXX` in any changed file.

| File | Line | Pattern | Severity | Impact |
|------|------|---------|----------|--------|
| tools/evals/undos.ts | 295 | `shortcut:` line comparison of every line with every line | info | named limit with its upgrade path |

### Human Verification Required

1. **First real slim run.** Read its `raw/undos.json` beside its transcript. Expected: each undo has a verdict and no
   fix in place is listed. Why: fixtures only so far.
2. **No hook in slim runs.** Confirm the slim.ts diff adds only the record write. Why: judgment-tier prohibition.

### Gaps Summary

One root cause: `takesBack` in `tools/evals/undos.ts` counts an edit as an undo only when nothing new appears, so a
revert that is not exact is not an undo and is not reported. The rest of the phase goal holds: one record per grader
type, one spend module, the spike code gone, the deferred review items done or handed on, and the registry check in the
gate.

### Not checked

- STATE.md (the Pending Todos entry for the hand check), the backlog 999.10 text in ROADMAP.md and 41-VALIDATION.md: one
  command that read all three was denied, and they were not read another way. The likely cause (an inference) is that
  the deny rule `sed * -i*` matched the `grep -n -i` in the same command.
- `nyquist_compliant: false` was not set in 41-VALIDATION.md, because only this report may be changed. If that file is
  part of a later fingerprint, set it before the next verification.
- No full `check` script, Stryker run or paid session was run locally.

---

_Verified: 2026-12-30T14:56:00Z_
_Verifier: Claude (gsd-verifier)_

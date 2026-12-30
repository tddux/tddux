---
phase: 41-eval-harness-and-grader-debt
verified: 2026-12-30T23:36:40Z
status: human_needed
score: 22/22 must-haves verified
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
covered_digest: "v5:sha256:2237bf57b23cbceefcd716ef1ddaa4c4b7fec3f54bcf04f9faa33b41cdf5e8a0"
behavior_unverified: 0
overrides_applied: 3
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
  previous_status: human_needed
  previous_score: 18/22
  gaps_closed:
    - "SC3, D-14 as amended and plan 41-07 truth 1: PASSED (override), Lars accepted the six limits"
    - "Plan 41-07 truth 5: CI shows 100 for undos.ts, aggregate.ts and trace.ts"
  gaps_remaining: []
  regressions: []
deferred:
  - truth: "G4 F6 (set-aside-for-preparation) and W2 (preparation-line) fixed or declined"
    addressed_in: "Phase 42"
    evidence: "ROADMAP.md Phase 42 Sources names both grader notes as handed over by Phase 41 (D-12)"
  - truth: "IN-03, the two-moves part: what the coach presents for <move> + <move>"
    addressed_in: "Phase 43"
    evidence: "ROADMAP.md: 'what the coach presents for a green that is two moves ... the part of IN-03 that Phase 41's D-11 left open'"
  - truth: "The first real slim run's raw/undos.json is read by hand against its transcript"
    addressed_in: "Phase 42 (or 43, at the first slim run)"
    evidence: "STATE.md Pending Todos names it as owed by plan 41-06; 41-CONTEXT.md allows no paid run in Phase 41. ROADMAP.md Phase 42 does not name the reading"
human_verification:
  - test: "Sign off the plan 41-06 prohibition: no hook added to slim runs, nothing a session sees changed (judgment tier)"
    expected: "Lars says yes. slim.ts gained one import and one call after grading; slimArgs is unchanged"
    why_human: "unverified-prohibition -- human review recommended. The plan marks it verification: judgment, which the verifier may not close by its own reading, although the diff evidence shows it holds"
---

# Phase 41: Eval harness and grader debt Verification Report

**Phase Goal:** The eval tools keep one home per record, catch an undo that leaves a file behind, and report a routing
ask the registry lacks, so the case redesign and the final re-measure run on graders that are simpler and tell undos
apart.
**Verified:** 2026-12-30T23:36:40Z
**Status:** human_needed
**Re-verification:** Yes, the third verification
**HEAD:** 3711d930

## Goal Achievement

### Observable Truths

Rows 1-4 are the ROADMAP success criteria. Rows 5-15 come from plans 41-01 to 41-06, rows 16-22 from plan 41-07.
Since 7f65ecdd the phase's code changed in comments and legend text (`undos.ts`, `aggregate.ts`), two tests and a
dependency pin.

| # | Truth | Status | Evidence |
|---|-------|--------|----------|
| 1 | SC1: one grader record, one spend module, spike code gone, suites green | VERIFIED | Test files below pass; CI Evals check on 416e7191 succeeded, both workspace checks included |
| 2 | SC2: G2, round 3 Low, IN-01 to IN-04, F6, W2, W5 fixed or declined with a reason, tests green | VERIFIED | Evasion shape, run and loop-table tests pass. F6, W2 and part of IN-03 are deferred |
| 3 | SC3: every undo in a green-step run is checked against the before-hash; a fixture run that leaves a file differing is reported; the undo list holds only GREEN runs | PASSED (override) | Fixture and GREEN clauses hold. "Every undo" has six limits. Override: the report lists them, accepted by Lars on 2026-12-30 |
| 4 | SC4: a seam ask missing from the registry is reported; a registry token does not match an unrelated sentence | VERIFIED | Gate exit 0; suite 63 CAUGHT, 0 OPEN, 11 CEILING. Recorded ceiling SEAM3: an ask joined by "or", "and", "then", or put in parentheses, passes |
| 5 | D-08, D-09: model names in one module, values unchanged | VERIFIED | models.ts unchanged |
| 6 | D-06: `min` per case and required by the lint; a snapshot rewrite fails a substance grader | VERIFIED | `check-cases: OK - 55 suites, 287 cases, 205 grader definitions, 206 fixtures`; integrity passes |
| 7 | D-07: each loop case's held-out grader says the red spec's API is fixed | VERIFIED | Grader files unchanged |
| 8 | D-10, D-11: contract tests and the coach clause | VERIFIED | loop-text and shipped-contract pass with Phase 40's later changes under plugins/ |
| 9 | D-04: one entry form, one restore, one hash, one search | VERIFIED | Evasion shape, run and loop-table tests pass |
| 10 | D-19: class tokens match whole words through one function | VERIFIED | case-routing and collisions tests pass. Holds in part for mode-gates.ts, as before |
| 11 | D-13: a verdict needs both recorded hashes, else "not checked" | VERIFIED | Code unchanged; undos and trace tests pass |
| 12 | D-14 as amended: taking back is an undo, an inexact revert included; going back to an earlier try is none; every step is judged | PASSED (override) | Every step is judged. Override: limits accepted by Lars on 2026-12-30. 41-CONTEXT.md D-14 now points to them |
| 13 | D-15, D-16: two report sections, split by a GREEN line in any reply | VERIFIED | aggregate and aggregate-spend tests pass |
| 14 | D-20: each new module in one mutation row | VERIFIED | mutation-rows and workspace-layout pass |
| 15 | Changed grader texts and the coach clause reviewed, findings fixed or recorded | VERIFIED | No grader text of this phase and no coach text changed since |
| 16 | 41-07: an inexact revert (lost final newline, blank line, other indentation, dropped `;` or `,`) is an incomplete undo | PASSED (override) | Holds for a try that changes more than format. Override: the spacing-only case is the fifth limit, accepted by Lars on 2026-12-30 |
| 17 | 41-07: every step is judged, each undo names its closing lines or "no line" | VERIFIED | Named tests pass |
| 18 | 41-07: an undo in a step whose closing reply has several step lines is "not checked" | VERIFIED | Tests pass, `REFACTOR: none` excepted |
| 19 | 41-07: the code comment and the report legend name the new limits | VERIFIED | Six limits above `takesBack` and in `undoSections`; aggregate-spend pins the legend text |
| 20 | 41-07: every mutant that survived run 52749213338 in undos.ts, aggregate.ts and trace.ts is killed or gone; no new disable comment | VERIFIED | Evals mutation 52806999652: all three files at 100.00, 0 survived, 0 without coverage; break threshold 100. No disable comment added since 7f65ecdd |
| 21 | 41-07: an ask joined by a slash is reported; a word or parentheses are the recorded ceiling | VERIFIED | Suite GREEN |
| 22 | 41-07: a `tests_pass` grader with `min: 0` fails the lint | VERIFIED | grade and check-cases tests pass |

**Score:** 22/22 truths verified, 3 of them by override (0 present, behavior-unverified)

### The judgment-tier prohibition (plan 41-06)

"MUST NOT add a hook to slim runs or change what a session sees."

| Evidence | Result |
|----------|--------|
| Commits of plan 41-06 (merge 2ebc0ee2) that touch `tools/evals/slim.ts` | one, 31af0a63, +2 lines: the import from `undos.ts` and `writeUndoRecord(...)` inside `graded()` |
| Where that call runs | after the post step and `gradeRun`, on a session that has ended; it writes `raw/undos.json` in the run's result folder, not in the session's working folder |
| What a session is started with (`slimArgs`) | cwd, prompt file, out file, model, `--rules none`, timeout, `--offline`, `--permission-mode dontAsk`, plugin dir, allow, deny; no settings or hook flag, not touched by 41-06 |
| Guard against a new flag | `slim.test.ts` compares the whole `slimArgs` result; it passes |
| Other files of the merge | no file under `plugins/`, no prompt, scaffold, template or suite definition |

The verifier's reading is that the prohibition holds, on mechanical evidence. It stays flagged
(unverified-prohibition, human review recommended) only because the plan marks it judgment tier and no person has
signed it off. Lars has not been asked about it. The launcher that `slimArgs` feeds is outside this repository, so no
commit of this plan could change it.

### Deferred Items

| # | Item | Addressed In | Evidence |
|---|------|--------------|----------|
| 1 | G4 F6 and W2 grader notes | Phase 42 | Named in the Sources line of Phase 42 |
| 2 | IN-03, the two-moves part | Phase 43 | Named in ROADMAP.md as in scope for its discussion |
| 3 | First real slim run read by hand | Phase 42 or 43 | STATE.md Pending Todos |

Item 3 does not hold this phase open: no real run can exist inside a phase that allows no paid run (`evals/results`
holds no `raw/post.json` on this machine), no success criterion of Phase 41 asks for one (SC3 names a fixture run),
and D-14 places the check at the first real run. Its trackers are STATE.md, D-14 and 41-VALIDATION.md. A line under
Phase 42 in ROADMAP.md would keep it from being missed.

Also carried to Phase 42 as an open question, not a must-have: in the loop cases a weakened older test passes every
substance grader (B2 of the grader review).

### Advisory (New Scope, Unevidenced)

None.

### Required Artifacts and Key Links

Unchanged since the second verification: plan 41-07 `verify.artifacts` 2/2 and `verify.key-links` 1/1, plans 41-01 to
41-06 passed at the first; no artifact was removed since 7f65ecdd. The data-flow trace does not apply: no rendered UI.

### Behavioral Spot-Checks

| Behavior | Command | Result | Status |
|----------|---------|--------|--------|
| Eval tools: aggregate (3 files), undos, trace, grade, check-cases, integrity, regrade, slim, mutation rows, loop text, contract, eval, copies, plugin-eval, dry-run | `node --test`, one file at a time | every file exit 0 | PASS |
| Workspace: evasion shape and run, loop table (2), case routing, collisions, seam parts, ask classes (2), coverage, layout, gate, suite | `node --test`, one file at a time | every file exit 0 | PASS |
| Gate and suite verdicts | `check-rgr-routing.ts`, `check-rgr-routing.evasions.ts` | exit 0; 63 CAUGHT, 0 OPEN, 11 CEILING | PASS |
| Case definitions | `node tools/evals/check-cases.ts` | OK, 55 suites | PASS |
| Type check of tools/evals | `tsc -p tools/evals/tsconfig.json` | exit 0 | PASS |

### CI Evidence

Read with `gh run view`; every job of every run succeeded.

| Commit | Run | Id |
|--------|-----|----|
| 7f65ecdd | Evals mutation; Workspace mutation | 52781023785; 52781023720 |
| 416e7191 | Evals check; Names check; Guards mutation; Evals mutation; Workspace mutation | 52806999523; 52806999547; 52806999732; 52806999652; 52806999475 |

`416e7191..3711d930` changes only `.planning` files.

### Test Quality Audit

| Check | Result |
|-------|--------|
| Disabled tests on requirements | none seen; no skip reported as a failure or gate |
| New test of 638a4654 | behavioral: the start text is on disk at the named path, so a code path that opened it would replay the file and leave `notChecked` empty |
| Legend test | pins the text of the limits, not the behavior of each limit; the limits are accepted misses, so no requirement rests on it |

### Probe Execution

No plan or summary of this phase names a probe script.

### Requirements Coverage

| Requirement | Source Plan | Status | Evidence |
|-------------|-------------|--------|----------|
| HARN-01 | 41-01, 41-02, 41-07 | SATISFIED | Truths 1, 5, 22 |
| HARN-02 | 41-04 | SATISFIED | Truths 2, 9 |
| HARN-03 | 41-01, 41-02 | SATISFIED | Truths 5, 6, 7 |
| HARN-04 | 41-02, 41-03 | SATISFIED, with F6, W2 and part of IN-03 deferred | Truths 2, 8, 15 |
| UNDO-01 | 41-06, 41-07 | SATISFIED with the six accepted limits | Truths 3, 12, 16 |
| UNDO-02 | 41-06, 41-07 | SATISFIED | Truths 13, 17 |
| REG-01 | 41-05, 41-07 | SATISFIED, with the ceiling SEAM3 | Truths 4, 21 |

No ID that REQUIREMENTS.md maps to Phase 41 is missing from the plans.

### Prohibitions

| Statement | Tier | Result |
|-----------|------|--------|
| No shipped text under plugins/tddux changed by 41-07 | test | holds (later changes there are Phase 40's) |
| No fix in place recorded as an undo beyond the legend's limits | test | holds in the fixtures |
| No file under evals/results changed | test | holds |
| No prompt, scaffold, template, overlay or suite.json changed by the phase's plans | test | holds |
| No "match" or "complete" without a recorded hash | test | holds (undos.test.ts) |
| No file named by a transcript is opened | test | holds, now with its own test (638a4654) |
| No hook added to slim runs | judgment | unverified-prohibition, human review recommended; see above |

### Decision Coverage

All trackable CONTEXT.md decisions are honored by shipped artifacts (20 of 20).

### Anti-Patterns Found

No `TBD`, `FIXME` or `XXX` added since 7f65ecdd.

| File | Line | Pattern | Severity | Impact |
|------|------|---------|----------|--------|
| tools/evals/undos.ts | `commonLines` | `shortcut:` line comparison of every line with every line | info | named limit with its upgrade path |
| 41-VALIDATION.md, 41-SECURITY.md | "Open", note on T-41-23 | still read the undo limits as undecided; `nyquist_compliant: false` | info | stale since Lars's answer; validate-phase updates the first |
| .planning/ROADMAP.md, REQUIREMENTS.md | progress row, status table | Phase 41 reads "Not started" and "Pending" | info | updated when the phase closes |

### Human Verification Required

1. **The plan 41-06 prohibition.** Question for Lars: do you accept that plan 41-06 added no hook to slim runs and
   changed nothing a session sees? The recording code runs after the session has ended and been graded, and the
   arguments a session starts with are unchanged. Claude recommends yes. Why a person: the plan marks it judgment
   tier.

### Gaps Summary

No gap. All 22 truths hold, three by Lars's override for the undo rule's six limits, and CI confirms the mutation
claim that was pending. One sign-off is left, on the judgment-tier prohibition.

### Not checked

- No Stryker run, full `check` script or paid session was run locally.
- The override text records Lars's "1: OK" as the file and the brief give it; the verifier did not see the message.
- The undo probes of the second verification were not run again; `undos.ts` changed only in its comment since.
- Mutation logs were read for the Evals mutation run 52806999652 only; the other mutation runs by their conclusion.
- The replay has not met a real transcript (deferred item 3).

---

_Verified: 2026-12-30T23:36:40Z_
_Verifier: Claude (gsd-verifier)_

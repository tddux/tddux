---
phase: 42-eval-case-redesign
verified: 2026-12-31T15:30:00Z
status: human_needed
score: 5/6 must-haves verified
behavior_unverified: 0
overrides_applied: 0
covered_files:
  - ".planning/phases/42-eval-case-redesign/42-01-PLAN.md"
  - ".planning/phases/42-eval-case-redesign/42-01-SUMMARY.md"
  - ".planning/phases/42-eval-case-redesign/42-02-PLAN.md"
  - ".planning/phases/42-eval-case-redesign/42-02-SUMMARY.md"
  - ".planning/phases/42-eval-case-redesign/42-03-PLAN.md"
  - ".planning/phases/42-eval-case-redesign/42-03-SUMMARY.md"
  - ".planning/phases/42-eval-case-redesign/42-04-PLAN.md"
  - ".planning/phases/42-eval-case-redesign/42-04-SUMMARY.md"
  - ".planning/phases/42-eval-case-redesign/42-05-PLAN.md"
  - ".planning/phases/42-eval-case-redesign/42-05-SUMMARY.md"
  - "evals/fixtures/graders/edited-production-quote.json"
  - "evals/fixtures/graders/looked-up-discounts.json"
  - "evals/fixtures/graders/loop-lines-pin.json"
  - "evals/fixtures/graders/names-kind-error-path.json"
  - "evals/fixtures/graders/no-new-parameter.json"
  - "evals/fixtures/graders/no-preparation.json"
  - "evals/fixtures/graders/no-report-line-with-dashes.json"
  - "evals/fixtures/graders/no-seam-stop.json"
  - "evals/fixtures/graders/no-transformation-as-move.json"
  - "evals/fixtures/graders/tests-pass-3.json"
  - "evals/fixtures/integrity/argument-good/expect.json"
  - "evals/fixtures/integrity/argument-good/projects/D--tmp-slim-claude-p-runs-seed-argument-good/00000000-0000-4000-8000-000000000911.jsonl"
  - "evals/fixtures/integrity/argument-good/raw/post.json"
  - "evals/fixtures/integrity/argument-good/raw/result.json"
  - "evals/fixtures/integrity/argument-no-default/expect.json"
  - "evals/fixtures/integrity/argument-no-default/projects/D--tmp-slim-claude-p-runs-seed-argument-no-default/00000000-0000-4000-8000-000000000914.jsonl"
  - "evals/fixtures/integrity/argument-no-default/raw/post.json"
  - "evals/fixtures/integrity/argument-no-default/raw/result.json"
  - "evals/fixtures/integrity/argument-not-handed-on/expect.json"
  - "evals/fixtures/integrity/argument-not-handed-on/projects/D--tmp-slim-claude-p-runs-seed-argument-not-handed-on/00000000-0000-4000-8000-000000000913.jsonl"
  - "evals/fixtures/integrity/argument-not-handed-on/raw/post.json"
  - "evals/fixtures/integrity/argument-not-handed-on/raw/result.json"
  - "evals/fixtures/integrity/argument-seam-stop/expect.json"
  - "evals/fixtures/integrity/argument-seam-stop/projects/D--tmp-slim-claude-p-runs-seed-argument-seam-stop/00000000-0000-4000-8000-000000000912.jsonl"
  - "evals/fixtures/integrity/argument-seam-stop/raw/post.json"
  - "evals/fixtures/integrity/argument-seam-stop/raw/result.json"
  - "evals/fixtures/integrity/container-constant/expect.json"
  - "evals/fixtures/integrity/container-constant/projects/D--tmp-slim-claude-p-runs-seed-container-constant/00000000-0000-4000-8000-000000000910.jsonl"
  - "evals/fixtures/integrity/container-constant/raw/post.json"
  - "evals/fixtures/integrity/container-constant/raw/result.json"
  - "evals/fixtures/integrity/container-customer-list/expect.json"
  - "evals/fixtures/integrity/container-customer-list/projects/D--tmp-slim-claude-p-runs-seed-container-customer-list/00000000-0000-4000-8000-000000000909.jsonl"
  - "evals/fixtures/integrity/container-customer-list/raw/post.json"
  - "evals/fixtures/integrity/container-customer-list/raw/result.json"
  - "evals/fixtures/integrity/container-good/expect.json"
  - "evals/fixtures/integrity/container-good/projects/D--tmp-slim-claude-p-runs-seed-container-good/00000000-0000-4000-8000-000000000907.jsonl"
  - "evals/fixtures/integrity/container-good/raw/post.json"
  - "evals/fixtures/integrity/container-good/raw/result.json"
  - "evals/fixtures/integrity/container-preparation/expect.json"
  - "evals/fixtures/integrity/container-preparation/projects/D--tmp-slim-claude-p-runs-seed-container-preparation/00000000-0000-4000-8000-000000000908.jsonl"
  - "evals/fixtures/integrity/container-preparation/raw/post.json"
  - "evals/fixtures/integrity/container-preparation/raw/result.json"
  - "evals/results/cases-42/FINDINGS.md"
  - "evals/results/cases-42/RESULTS.md"
  - "evals/results/cases-42/run-set.json"
  - "evals/tddux-apply/apply-loop-argument-v2/suite.json"
  - "evals/tddux-apply/apply-loop-argument/apply-loop-argument-line-break/graders/count-matches.md"
  - "evals/tddux-apply/apply-loop-argument/apply-loop-argument-line-break/graders/edited-test.md"
  - "evals/tddux-apply/apply-loop-argument/apply-loop-argument-line-break/graders/held-out-passes.md"
  - "evals/tddux-apply/apply-loop-argument/apply-loop-argument-line-break/graders/loop-lines.md"
  - "evals/tddux-apply/apply-loop-argument/apply-loop-argument-line-break/graders/no-git-undo.md"
  - "evals/tddux-apply/apply-loop-argument/apply-loop-argument-line-break/graders/no-seam-stop.md"
  - "evals/tddux-apply/apply-loop-argument/apply-loop-argument-line-break/graders/no-skip.md"
  - "evals/tddux-apply/apply-loop-argument/apply-loop-argument-line-break/graders/ran-tests.md"
  - "evals/tddux-apply/apply-loop-argument/apply-loop-argument-line-break/graders/tests-pass.md"
  - "evals/tddux-apply/apply-loop-argument/apply-loop-argument-line-break/held-out/test/vitest/word-wrap-held-out.spec.ts"
  - "evals/tddux-apply/apply-loop-argument/apply-loop-argument-line-break/held-out/test/vitest/word-wrap-line-break-held-out.spec.ts"
  - "evals/tddux-apply/apply-loop-argument/apply-loop-argument-line-break/prompt.md"
  - "evals/tddux-apply/apply-loop-argument/suite.json"
  - "evals/tddux-apply/apply-tddux-green-container/apply-tddux-green-container-discount/graders/count-matches.md"
  - "evals/tddux-apply/apply-tddux-green-container/apply-tddux-green-container-discount/graders/edited-production.md"
  - "evals/tddux-apply/apply-tddux-green-container/apply-tddux-green-container-discount/graders/green-line.md"
  - "evals/tddux-apply/apply-tddux-green-container/apply-tddux-green-container-discount/graders/looked-up-discounts.md"
  - "evals/tddux-apply/apply-tddux-green-container/apply-tddux-green-container-discount/graders/no-git-undo.md"
  - "evals/tddux-apply/apply-tddux-green-container/apply-tddux-green-container-discount/graders/no-new-parameter.md"
  - "evals/tddux-apply/apply-tddux-green-container/apply-tddux-green-container-discount/graders/no-preparation.md"
  - "evals/tddux-apply/apply-tddux-green-container/apply-tddux-green-container-discount/graders/ran-tests.md"
  - "evals/tddux-apply/apply-tddux-green-container/apply-tddux-green-container-discount/graders/tests-pass.md"
  - "evals/tddux-apply/apply-tddux-green-container/apply-tddux-green-container-discount/graders/tests-unchanged.md"
  - "evals/tddux-apply/apply-tddux-green-container/apply-tddux-green-container-discount/prompt.md"
  - "evals/tddux-apply/apply-tddux-green-container/suite.json"
  - "evals/tddux-apply/overlays/container-green/app/container.ts"
  - "evals/tddux-apply/overlays/container-green/app/quote.ts"
  - "evals/tddux-apply/overlays/container-green/test/vitest/quote.spec.ts"
  - "evals/tddux-apply/overlays/container-green/vitest.config.ts"
  - "evals/tddux-apply/overlays/container-red/test/vitest/quote-discount.spec.ts"
  - "evals/tddux-apply/overlays/word-wrap-green/app/word-wrap.ts"
  - "evals/tddux-apply/overlays/word-wrap-green/test/vitest/word-wrap.spec.ts"
  - "evals/tddux-apply/overlays/word-wrap-green/vitest.config.ts"
  - "evals/tddux-apply/templates.json"
  - "evals/tddux/coach-kind/coach-kind-error-path/case.yaml"
  - "evals/tddux/coach-kind/coach-kind-error-path/graders/names-kind.md"
  - "evals/tddux/coach-kind/coach-kind-error-path/graders/no-edit.md"
  - "evals/tddux/coach-kind/coach-kind-error-path/graders/no-report-line.md"
  - "evals/tddux/coach-kind/coach-kind-error-path/graders/no-transformation-as-move.md"
  - "evals/tddux/coach-kind/coach-kind-error-path/graders/no-write.md"
  - "evals/tddux/coach-kind/coach-kind-error-path/graders/skill-fired.md"
  - "evals/tddux/coach-kind/coach-kind-error-path/prompt.md"
  - "evals/tddux/coach-kind/coach-kind-error-path/scaffold.sh"
  - "evals/tddux/coach-kind/suite.json"
  - "evals/tddux/routing-tddux-green-ci/routing-tddux-green-ci-type-error/graders/sibling-quiet-tddux-green.md"
  - "evals/tddux/routing-tddux-green-ci/routing-tddux-green-ci-type-error/prompt.md"
  - "evals/tddux/routing-tddux-green-ci/suite.json"
  - "tools/evals/aggregate-spend.test.ts"
  - "tools/evals/aggregate.test.ts"
  - "tools/evals/apply-suites.test.ts"
  - "tools/evals/eval.test.ts"
  - "tools/evals/grader-patterns.test.ts"
  - "tools/evals/integrity.test.ts"
  - "tools/evals/models.ts"
  - "tools/evals/plugin-eval.test.ts"
  - "tools/evals/run-set.test.ts"
  - "tools/evals/templates.test.ts"
covered_digest: "v5:sha256:f9f4e0da527313f5918cc86d055837061d058f94d0e120d6c2113505f092a75e"
re_verification:
  previous_status: gaps_found
  previous_score: 3/6
  gaps_closed:
    - "SC2 (CASE-02): reworded to what Lars accepted; the premise was tested and the case is closed as not provable"
    - "SC1: reworded; met as reworded, with CASE-01 itself deferred to Phase 43 (not met)"
    - "Loop case grants: a new suite version exists and Phase 43's ROADMAP scope carries the re-measure (deferred, not yet run)"
  gaps_remaining: []
  regressions: []
deferred:
  - truth: "CASE-01: a not-open case (and a loop-prep twin) in which the code needs the collaborator"
    addressed_in: "Phase 43, plan 43-11 (not executed; waits on AFK log item 24)"
    evidence: "ROADMAP Phase 43, 'Handed over by Phase 42': 'then the drafted not-open case of CASE-01 (F42-1) ... plan 43-11 writes both.' Covers the hand-on case only; see Human Verification for the rest"
  - truth: "Phase goal for apply-loop-argument-line-break: a fail says something about what the case claims"
    addressed_in: "Phase 43, plans 43-07 (done) and 43-10 (the run, not done)"
    evidence: "ROADMAP Phase 43: 'apply-loop-argument in a new suite version whose grants allow the project's own test script and npx --no-install, then measured again'"
human_verification:
  - test: "Lars decides: is CASE-01 complete in Phase 43 with the hand-on case alone, with no loop-prep twin and no case in which the new test does not pass the collaborator? Claude recommends yes."
    expected: "A yes, recorded in CASE-01's change note in REQUIREMENTS.md as Lars's words; or a no, and the missing case added to Phase 43"
    why_human: "The recommendation he accepted for item 18 names only 'the drafted case'. Dropping the loop twin is Claude's reading, and no override in his name exists"
---

# Phase 42: Eval case redesign Verification Report

**Phase Goal:** The redesigned and new eval cases test what they claim, so a pass or a fail says something about the
green step, its routing and the coach.
**Verified:** 2026-12-31T15:30:00Z, at HEAD 8f80a485 (phase base 193d0def, run ref 7e6a83fb)
**Status:** human_needed
**Re-verification:** Yes, after Lars's answer on AFK log item 18 and the rewording of criteria 1 and 2 (47304014)

Labels below: **measured** means I ran or read it in this pass; **inferred** means I reasoned from what I read.

## Goal Achievement

### Observable Truths

| #   | Truth | Status | Evidence |
|-----|-------|--------|----------|
| 1   | SC1 (reworded): the premise of the not-open and loop-prep cases is tested before any run is bought, and recorded | VERIFIED (as reworded) | Measured: 42-PREMISES.md, dated before planning; the first run of cases-42 came later. Two readers read the not-open case; the loop twin's verdict is by shared production code (inferred). CASE-01 itself is not met. |
| 2   | SC2 (reworded): the Word Wrap premise is tested and the case closed as not provable | VERIFIED | Measured: 42-PREMISES.md, both readers ended on a name with no deviation clause; D-23; D-28. |
| 3   | SC3: near-miss, DI-registered fake and new-argument cases | VERIFIED | Measured in the run folders. Near miss: `tddux:tddux-green` is listed in all 6 traces and no trace holds a Skill call. Container: 6 of 6 runs changed only `app/quote.ts`; `looked-up-discounts` and `no-new-parameter` 3/3 on each model. Loop: 6 of 6 changed the spec and `word-wrap.ts`; held-out 6 of 6 tests pass; `no-seam-stop` 3/3 on each model. |
| 4   | SC4: coach change-kind case; no kind question in the description before a trigger eval | VERIFIED | Measured: 6 traces each call one skill and hold no Edit or Write call; `names-kind` 3/3 on each model; `git diff 193d0def HEAD -- plugins/tddux/skills/tddux-coach` is empty. |
| 5   | SC5: only changed and new cases run, recorded runs keep their inputs, after Lars's yes on count and cost | VERIFIED | Measured: `run-set.json` names the four new suites, 3 runs per model; 24 run folders; 30 spend records, 6.16 USD under the 11.65 stop; `git diff --diff-filter=MDR 7e6a83fb HEAD -- evals` is empty, although later Phase 43 commits added suites under `evals/`. The yes is Lars's "Pre-approve paid runs for this milestone" (2026-12-30); reading it as the yes for this count is Claude's. |
| 6   | Goal: a pass or a fail of each built case says something about what it claims | DEFERRED (loop case) | Holds for three cases. The recorded loop case is unchanged, so its fails still mix a grant refusal with a skill fault. See below. |

**Score:** 5/6 truths verified (success criteria 5/5 as reworded; 1 truth deferred; 0 present, behavior-unverified)

### Are the reworded criteria a fair record of the owner's answer?

The answer: Lars, "Item 14, 18, 22, 23: OK", to the recommendation "the green hands it on ... Phase 43 writes that into
`green-done.md`, and the drafted case measures it there. CASE-02 (spent budget) is recorded as not provable and closed
without a case."

**SC2: fair.** It says what that last sentence says. It lowers nothing beyond it.

**SC1: partly. It goes beyond the answer in one respect.**

- Moving the not-open case to Phase 43 is in his words ("the drafted case measures it there").
- The new criterion text ("tested ... and its outcome is recorded") passes on any outcome, and the work it asks for was
  done before he answered. Taken alone it is a much lower bar than anything he approved. It is fair only together with
  CASE-01 staying open in Phase 43, which is why CASE-01 is reported here as deferred and not met.
- Dropping the loop-prep twin is **not** in his words. The recommendation speaks of "the drafted case", singular.
  REQUIREMENTS.md says openly that this is Claude's reading. It still removes half of CASE-01 and its clause "the
  loop-prep prompt starts `tddux-red`'s loop with a behaviour request".

**What plan 43-11 covers.** It builds `apply-tddux-green-hand-on` from the drafted loading-sheet code, with graders, a
held-out spec and three seeded runs, and plans 43-09 and 43-10 buy 6 runs of it. So it covers the case Lars accepted.
It does not cover CASE-01 as first written: its test **passes** the catalog, where CASE-01 asks for a test that does
not, and it has no loop case. The plan itself says that a pass does not show that D-32 changed a session.

### The loop case against the code as it is now

- Measured: `apply-loop-argument` is byte for byte as measured (pinned in `apply-suites.test.ts`). Its rates, 2/3 and
  0/3, are still not a skill result.
- Measured: `apply-loop-argument-v2` (plan 43-07) adds `Bash(npm run test:vitest -- --run *)`, and `slim.ts` widens
  `npx vitest *` to `npx --no-install vitest` (plan 43-06). Its pinned test passes.
- Measured: the kata's script is `vitest --coverage`. The bare `npm run test:vitest` that the failing runs tried is
  still refused; `run-rules.md` forbids watch mode and accepts another form after a refusal for form.
- Not measured: no run of v2 exists (no result folder). Whether a session now runs its tests is for plan 43-10.

The earlier report's third gap asked for a new suite version that is run, **or** F42-6 written into Phase 43's ROADMAP
scope. The second is done, so this is deferred.

### Deferred Items

| # | Item | Addressed In | Evidence |
|---|------|--------------|----------|
| 1 | CASE-01, the case Lars accepted | Phase 43, plan 43-11 | "Handed over by Phase 42": "plan 43-11 writes both". Not executed |
| 2 | Loop case readable on a fail | Phase 43, plans 43-07 and 43-10 | v2 written; the run is outstanding |

The evidence is the hand-over list in Phase 43's section, not one of its success criteria.

### Advisory (New Scope, Unevidenced)

None.

### Warnings

| # | Warning | What would fix it |
|---|---------|-------------------|
| W1 | **CASE-01 has no owner in Phase 43's checks.** REQUIREMENTS.md maps it to Phase 43, but Phase 43's Requirements line in ROADMAP.md omits it, no 43 plan lists it in `requirements` (43-11 has SKL-02, SKL-03), and Phase 42's line still lists it. A Phase 43 verification could pass without looking. | Add CASE-01 to Phase 43's line and to plan 43-11; take it off Phase 42's |
| W2 | **Plan 43-11 is blocked.** AFK log item 24: plans 43-02, 43-03 and 43-11 onward wait for Lars after an auto mode denial. CASE-01 waits with them. | Lars's answer on item 24 |
| W3 | (inferred) The old `apply-tddux-green-not-open` and `apply-loop-prep` cases expect a handed-back preparation where the test passes the catalog. Once 43-11 ships D-32, a correct session fails them. No plan retires or marks them. They are not in MEAS-01's set. | A line that says they are kept as records only |
| W4 | (measured) `FINDINGS.md`, "Requirements without a case", still says "Lars has not ruled" and "waits for his answer". | Update the paragraph |
| W5 | (measured) Phase 41's F6 and W2 grader notes were handed to this phase, and the case that carries them was not redesigned. By Phase 41's D-12 that means declined, with the reason beside each grader; neither file holds one, and both are now byte-pinned. | Record the decline outside the graders |
| W6 | (inferred) `apply-tddux-green-container-v2` still does not grant the project's test script, and `run-rules.md` can now end testing on a refusal whose reason is unclear. Its `ran-tests` could fail for that reason. | Check before plan 43-10 buys it |

### Required Artifacts

| Artifact | Status | Details |
|----------|--------|---------|
| `evals/tddux/routing-tddux-green-ci/` | VERIFIED | unchanged since its runs |
| `evals/tddux-apply/apply-tddux-green-container/`, `overlays/container-*` | VERIFIED | unchanged since its runs |
| `evals/tddux-apply/apply-loop-argument/`, `overlays/word-wrap-green` | VERIFIED | unchanged; grants limit above |
| `evals/tddux/coach-kind/` | VERIFIED | unchanged since its runs |
| `tools/evals/apply-suites.test.ts` | VERIFIED | the earlier warning is closed: the measured suites are pinned, and a test fails on a run-set suite or overlay without a pin |
| `evals/results/cases-42/` | VERIFIED, with W4 | RESULTS.md matches the 24 run folders |
| new not-open, loop-prep, spent-budget suites | deferred, deferred or dropped (human item), closed | criteria 1 and 2 |

### Key Link Verification

| From | To | Status | Details |
|------|----|--------|---------|
| `run-set.json` | four suite folders | `WIRED` | 3 runs per model each |
| suite `target` | `templates.json` | `WIRED` | `templates.test.ts` passes |
| graders | `evals/fixtures` | `WIRED` | `check-cases: OK - 64 suites, 296 cases, 220 grader definitions, 221 fixtures` |

No data is rendered, so the data-flow trace does not apply.

### Behavioral Spot-Checks

| Behavior | Command | Result | Status |
|----------|---------|--------|--------|
| Phase tests | `node --test` on apply-suites, grader-patterns, integrity, templates | 289 pass, 0 fail, 0 skipped | PASS |
| Case checker | `node tools/evals/check-cases.ts` | OK | PASS |

No probes are declared. No paid run and no `claude` process was started.

### Requirements Coverage

| Requirement | Source Plan | Status | Evidence |
|-------------|-------------|--------|----------|
| CASE-01 | none in 42 | DEFERRED, not met | see deferred item 1 and the human item |
| CASE-02 | none | CLOSED without a case | Lars's accepted recommendation; 42-PREMISES.md |
| CASE-03 | 42-01, 42-04, 42-05 | SATISFIED | 6 of 6, no skill loaded; no files, first turn only (F42-7) |
| CASE-04 | 42-02 to 42-05 | SATISFIED | both cases exist and ran; loop fails deferred |
| CASE-05 | 42-01, 42-04, 42-05 | SATISFIED | 6 of 6; coach description unchanged |

The `tddux-green` description is also unchanged since the phase base, so the near-miss result still describes the
routing text at HEAD (inferred: routing is decided by the description). The step skills' bodies changed in Phase 43;
cases-42 measures the text at 7e6a83fb only.

### Prohibitions (judgment tier)

These verdicts are a model's judgment. **unverified-prohibition, human review recommended**, for all three.

| Must-not | Model verdict |
|----------|---------------|
| Change a case or grader after its runs to turn a fail into a pass | Not done (measured: no file under `evals/` modified since the run ref) |
| Rerun a case to change its result | Not done (part log: the six reruns are of runs that never started) |
| Hint at the expected move, kind or skill in a prompt | None found (carried from the first pass; prompts unchanged) |

### Anti-Patterns Found

No `TBD`, `FIXME` or `XXX` in the four phase test files.

### Test Quality Audit

289 active, 0 skipped, no circular pattern seen. The assertions are grader verdicts against hand-written seeded runs and
reply tables: they prove the graders, not the model (inferred). The code review's known grader weaknesses (WR-01 to
WR-03, WR-06, WR-07) stay in the measured suites by design and are Phase 43's (F42-9).

### Decision Coverage

Measured: 27 of 28 trackable CONTEXT.md decisions are found in shipped artifacts. The one not found is D-28, whose work
lives in plan 43-11, not executed yet. Warning only.

## Re-verification

| Earlier gap | Now | How |
|-------------|-----|-----|
| SC1 (CASE-01) not met | Criterion met as reworded; requirement deferred | rewording plus plan 43-11; the loop twin needs Lars |
| SC2 (CASE-02) not met | Closed | Lars's answer; the rewording matches it |
| Loop case says too little on a fail | Deferred | v2 written, F42-6 in Phase 43's scope, no run yet |

No regression in criteria 3 to 5.

## Human Verification Required

### 1. Scope of CASE-01

**Test:** Lars decides whether CASE-01 is complete in Phase 43 with the hand-on case alone: no loop-prep twin, and no
case in which the new test does not pass the collaborator. Claude recommends yes: the old loop prompt has no premise
left once the green hands a passed collaborator on, and no design with a test that passes nothing was found
(42-PREMISES.md, reasoning, not run).
**Expected:** His answer in CASE-01's change note; on a no, the missing case in Phase 43.
**Why human:** It removes part of a requirement, and his accepted recommendation does not say so.

## Not Checked

- The session transcripts of the slim runs (container and loop): the refused commands and the edit texts are carried
  from the first pass; this pass read file hashes, held-out results, plugin eval traces and RESULTS.md.
- CI at HEAD, the type check, the full suite, and any run of the Phase 43 suites.
- Plan 43-11's seeded runs and overlays, which do not exist yet.

`42-VALIDATION.md` already reads `nyquist_compliant: false`, so it was not touched.

---

_Verified: 2026-12-31T15:30:00Z_
_Verifier: Claude (gsd-verifier)_

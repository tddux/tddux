---
phase: 42-eval-case-redesign
verified: 2026-12-31T19:03:21Z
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
covered_digest: "v5:sha256:d5d348ffc36086d5f1e7ab71b4f6c27459756e72632925ac0ed9d4869107c35f"
re_verification:
  previous_status: gaps_found
  previous_score: 3/6
  gaps_closed:
    - "SC2 (CASE-02): reworded to what Lars accepted; the premise was tested and the case is closed as not provable"
    - "SC1: reworded; met as reworded, with CASE-01 itself deferred to Phase 43 (not met), its scope settled by Lars (D-29)"
    - "Loop case grants: a new suite version exists and Phase 43's ROADMAP scope carries the re-measure (deferred, not yet run)"
  gaps_remaining: []
  regressions: []
deferred:
  - truth: "CASE-01: the hand-on case (no loop twin, no case whose test does not pass the collaborator: Lars, D-29)"
    addressed_in: "Phase 43, built by plan 43-11 and run by plan 43-10 (neither executed)"
    evidence: "ROADMAP Phase 43 Requirements line names CASE-01; plans 43-10 and 43-11 list it in requirements; REQUIREMENTS.md: complete once the hand-on case has run"
  - truth: "Phase goal for apply-loop-argument-line-break: a fail says something about what the case claims"
    addressed_in: "Phase 43, plans 43-07 (done) and 43-10 (the run, not done)"
    evidence: "ROADMAP Phase 43: 'apply-loop-argument in a new suite version whose grants allow the project's own test script and npx --no-install, then measured again'"
human_verification:
  - test: "Lars confirms the three must-nots of the phase: no case or grader was changed after its runs to turn a fail into a pass; no case was rerun to change its result; no prompt hints at the expected move, kind or skill. Claude recommends yes."
    expected: "A yes, recorded here; or a no naming the case, run or prompt"
    why_human: "The plans mark all three as judgment tier, so a model's verdict is not authoritative and a flagged one may not be folded into passed"
---

# Phase 42: Eval case redesign Verification Report

**Phase Goal:** The redesigned and new eval cases test what they claim, so a pass or a fail says something about the
green step, its routing and the coach.
**Verified:** 2026-12-31T19:03:21Z, at HEAD acd2fd6e (phase base 193d0def, run ref 7e6a83fb)
**Status:** human_needed
**Re-verification:** Yes, after Lars's answers on AFK log items 18 and 25 and the rewording of criteria 1 and 2

Labels below: **measured** means I ran or read it in a re-verification pass; **inferred** means I reasoned from what I
read.

## Goal Achievement

### Observable Truths

| #   | Truth | Status | Evidence |
|-----|-------|--------|----------|
| 1   | SC1 (reworded): the premise of the not-open and loop-prep cases is tested before any run is bought, and recorded | VERIFIED (as reworded) | Measured: 42-PREMISES.md, dated before planning; the first run of cases-42 came later. Two readers read the not-open case; the loop twin's verdict is by shared production code (inferred). CASE-01 itself is not met. |
| 2   | SC2 (reworded): the Word Wrap premise is tested and the case closed as not provable | VERIFIED | Measured: 42-PREMISES.md, both readers ended on a name with no deviation clause; D-23; D-28. |
| 3   | SC3: near-miss, DI-registered fake and new-argument cases | VERIFIED | Measured in the run folders. Near miss: `tddux:tddux-green` is listed in all 6 traces and no trace holds a Skill call. Container: 6 of 6 runs changed only `app/quote.ts`; `looked-up-discounts` and `no-new-parameter` 3/3 on each model. Loop: 6 of 6 changed the spec and `word-wrap.ts`; held-out 6 of 6 tests pass; `no-seam-stop` 3/3 on each model. |
| 4   | SC4: coach change-kind case; no kind question in the description before a trigger eval | VERIFIED | Measured: 6 traces each call one skill and hold no Edit or Write call; `names-kind` 3/3 on each model; `git diff 193d0def HEAD -- plugins/tddux/skills/tddux-coach` was empty at 8f80a485. |
| 5   | SC5: only changed and new cases run, recorded runs keep their inputs, after Lars's yes on count and cost | VERIFIED | Measured: `run-set.json` names the four new suites, 3 runs per model; 24 run folders; 30 spend records, 6.16 USD under the 11.65 stop; `git diff --diff-filter=MDR 7e6a83fb HEAD -- evals` is empty, although later Phase 43 commits added suites under `evals/`. The yes is Lars's "Pre-approve paid runs for this milestone" (2026-12-30); reading it as the yes for this count is Claude's. |
| 6   | Goal: a pass or a fail of each built case says something about what it claims | DEFERRED (loop case) | Holds for three cases. The recorded loop case is unchanged, so its fails still mix a grant refusal with a skill fault. See below. |

**Score:** 5/6 truths verified (success criteria 5/5 as reworded; 1 truth deferred; 0 present, behavior-unverified)

### Are the reworded criteria a fair record of the owner's answers?

Two answers, both 2026-12-31:

- "Item 14, 18, 22, 23: OK", to "the green hands it on ... Phase 43 writes that into `green-done.md`, and the drafted
  case measures it there. CASE-02 (spent budget) is recorded as not provable and closed without a case."
- "Case-01 done: OK" (D-29), to "Is CASE-01 done once the new 'hand it on' case has run? I recommend yes, without
  building the red-green loop variant or the one where the test doesn't pass the value."

**SC2: fair.** It says what the first answer says.

**SC1: fair now.** My earlier pass found that dropping the loop-prep twin went beyond the first answer. The second
answer covers it, and the case whose test does not pass the collaborator, in so many words. The bar for CASE-01 is
lower than first written, and it is the owner who lowered it. One thing stands: the criterion text ("tested ... and its
outcome is recorded") passes on any outcome, so it is fair only with CASE-01 open in Phase 43. It now is, on that
phase's Requirements line.

**What plan 43-11 covers.** It builds `apply-tddux-green-hand-on` from the drafted loading-sheet code, with graders, a
held-out spec and three seeded runs, and plans 43-09 and 43-10 buy 6 runs of it. That is the case CASE-01 now asks for.
Completion turns on the case having **run**, not passed. The plan itself says that a pass does not show that D-32
changed a session.

### The loop case against the code as it is now

- Measured: `apply-loop-argument` is byte for byte as measured (pinned in `apply-suites.test.ts`). Its rates, 2/3 and
  0/3, are still not a skill result.
- Measured: `apply-loop-argument-v2` (plan 43-07) adds `Bash(npm run test:vitest -- --run *)`, and `slim.ts` widens
  `npx vitest *` to `npx --no-install vitest` (plan 43-06). Its pinned test passes.
- Measured: the kata's script is `vitest --coverage`. The bare `npm run test:vitest` that the failing runs tried is
  still refused; `run-rules.md` forbids watch mode and accepts another form after a refusal for form.
- Not measured: no run of v2 exists (no result folder). Whether a session now runs its tests is for plan 43-10.

The first report's third gap asked for a new suite version that is run, **or** F42-6 written into Phase 43's ROADMAP
scope. The second is done, so this is deferred.

### Deferred Items

| # | Item | Addressed In | Evidence |
|---|------|--------------|----------|
| 1 | CASE-01, the hand-on case | Phase 43, plans 43-11 and 43-10 | on the Requirements line and in both plans; not executed |
| 2 | Loop case readable on a fail | Phase 43, plans 43-07 and 43-10 | v2 written; the run is outstanding |

Item 2 rests on the hand-over list in Phase 43's section, not on one of its success criteria.

### Advisory (New Scope, Unevidenced)

None.

### Warnings

| # | Warning | What would fix it |
|---|---------|-------------------|
| W4 | (measured) `FINDINGS.md`, "Requirements without a case", still says "Lars has not ruled" and "waits for his answer". Left as it is: plan 43-09's check fails on any change to a file under `evals/` that existed at its base. CONTEXT D-28, D-29 and REQUIREMENTS.md hold the current record. | Nothing now |
| W5 | (measured) Phase 41's F6 and W2 grader notes were handed to this phase, and the case that carries them was not redesigned. By Phase 41's D-12 that means declined, with the reason beside each grader; neither file holds one, and both are byte-pinned. | Record the decline outside the graders |

Closed since the first re-verification pass (measured):

- W1: CASE-01 is on Phase 43's Requirements line and in plans 43-10 and 43-11, and off Phase 42's.
- W2: AFK log item 24 is approved.
- W3: plan 43-09, Task 1, says that no later set may take `apply-tddux-green-not-open` or `apply-loop-prep`.
- W6: `apply-tddux-green-container-v2` grants the project's test script (7f62baa4); its pinned test passes; not run.

### Required Artifacts

| Artifact | Status | Details |
|----------|--------|---------|
| `evals/tddux/routing-tddux-green-ci/` | VERIFIED | unchanged since its runs |
| `evals/tddux-apply/apply-tddux-green-container/`, `overlays/container-*` | VERIFIED | unchanged since its runs |
| `evals/tddux-apply/apply-loop-argument/`, `overlays/word-wrap-green` | VERIFIED | unchanged; grants limit above |
| `evals/tddux/coach-kind/` | VERIFIED | unchanged since its runs |
| `tools/evals/apply-suites.test.ts` | VERIFIED | the measured suites are pinned, and a test fails on a run-set suite or overlay without a pin |
| `evals/results/cases-42/` | VERIFIED, with W4 | RESULTS.md matches the 24 run folders |
| new not-open, loop-prep, spent-budget suites | replaced by the hand-on case (deferred), dropped by Lars, closed | criteria 1 and 2 |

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
| CASE-01 | none in 42 | DEFERRED, not met | see deferred item 1; D-29 |
| CASE-02 | none | CLOSED without a case | Lars's accepted recommendation; 42-PREMISES.md |
| CASE-03 | 42-01, 42-04, 42-05 | SATISFIED | 6 of 6, no skill loaded; no files, first turn only (F42-7) |
| CASE-04 | 42-02 to 42-05 | SATISFIED | both cases exist and ran; loop fails deferred |
| CASE-05 | 42-01, 42-04, 42-05 | SATISFIED | 6 of 6; coach description unchanged |

The `tddux-green` description was also unchanged since the phase base at 8f80a485, so the near-miss result still
describes the routing text (inferred: routing is decided by the description). The step skills' bodies changed in Phase
43; cases-42 measures the text at 7e6a83fb only.

### Prohibitions (judgment tier)

These verdicts are a model's judgment. **unverified-prohibition, human review recommended**, for all three.

| Must-not | Model verdict |
|----------|---------------|
| Change a case or grader after its runs to turn a fail into a pass | Not done (measured: no file under `evals/` modified since the run ref) |
| Rerun a case to change its result | Not done (part log: the six reruns are of runs that never started) |
| Hint at the expected move, kind or skill in a prompt | None found (measured: the four prompts read; "test-first" and "red, green and refactor" name the practice) |

### Anti-Patterns Found

No `TBD`, `FIXME` or `XXX` in the four phase test files.

### Test Quality Audit

289 active, 0 skipped, no circular pattern seen. The assertions are grader verdicts against hand-written seeded runs and
reply tables: they prove the graders, not the model (inferred). The code review's known grader weaknesses (WR-01 to
WR-03, WR-06, WR-07) stay in the measured suites by design and are Phase 43's (F42-9).

### Decision Coverage

Measured: 27 of 29 trackable CONTEXT.md decisions are found in shipped artifacts. The two not found are D-28 and D-29,
whose work lives in plan 43-11, not executed yet. Warning only.

## Re-verification

| Earlier gap | Now | How |
|-------------|-----|-----|
| SC1 (CASE-01) not met | Criterion met as reworded; requirement deferred | rewording, D-29, plan 43-11 |
| SC2 (CASE-02) not met | Closed | Lars's answer; the rewording matches it |
| Loop case says too little on a fail | Deferred | v2 written, F42-6 in Phase 43's scope, no run yet |

No regression in criteria 3 to 5 at acd2fd6e: the four phase test files give 289 pass and `check-cases` is OK.

The question of the first re-verification pass, the scope of CASE-01, is answered (D-29).

## Human Verification Required

### 1. The three must-nots

**Test:** Lars confirms that no case or grader was changed after its runs to turn a fail into a pass, that no case was
rerun to change its result, and that no prompt hints at the expected move, kind or skill. Claude recommends yes, on the
evidence under Prohibitions.
**Expected:** A yes; or a no naming the case, run or prompt. A yes leaves nothing between this phase and `passed`.
**Why human:** The plans mark all three as judgment tier. The first re-verification pass flagged them but left them out
of this list, which was an error.

## Not Checked

- The session transcripts of the slim runs (container and loop): the refused commands and the edit texts are carried
  from the first pass; the re-verification read file hashes, held-out results, plugin eval traces and RESULTS.md.
- CI at HEAD, the type check, the full suite, and any run of the Phase 43 suites.
- The changes since 8f80a485 outside this phase (the guard's test and record, the core value sentence).
- Plan 43-11's seeded runs and overlays, which do not exist yet.

`42-VALIDATION.md` already reads `nyquist_compliant: false`, so it was not touched.

---

_Verified: 2026-12-31T19:03:21Z_
_Verifier: Claude (gsd-verifier)_

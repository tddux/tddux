---
phase: 42-eval-case-redesign
verified: 2026-12-31T09:26:51Z
status: gaps_found
score: 3/6 must-haves verified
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
covered_digest: "v5:sha256:018eeb5cc748fdbdaa80bd25ba9c3e48238ba781482c26cff717956587e2189b"
gaps:
  - truth: "SC1 (CASE-01): in the not-open and loop-prep catalog cases the code needs the collaborator while the new test does not pass it, and the loop-prep prompt starts tddux-red's loop with a behaviour request"
    status: failed
    reason: "No case was built (Claude's decision D-24, after two blind readers let the green add what the case calls a preparation). The two old cases are unchanged and keep the broken premise. Lars has not ruled (AFK log open item 18). No later phase's ROADMAP text names this work."
    artifacts:
      - path: "evals/tddux-apply/apply-loop-prep/"
        issue: "Unchanged since 193d0def; the prompt still names an existing red test"
      - path: "evals/tddux-apply/apply-tddux-green-not-open/"
        issue: "Unchanged since 193d0def; the new test still passes the catalog"
    missing:
      - "Lars's answer to item 18 (what green-done.md check 5 means), then the two new suite versions, or the move of CASE-01 and SC1 to Phase 43 in ROADMAP.md and REQUIREMENTS.md"
  - truth: "SC2 (CASE-02): the Word Wrap spent-budget case's premise holds under the kept reuse rule"
    status: failed
    reason: "No redesigned case exists (Claude's decision D-23: not provable, since both blind readers named a move with no deviation clause). The old case is unchanged. Lars has not ruled. No later phase names it."
    artifacts:
      - path: "evals/tddux-apply/apply-loop-spent-budget/"
        issue: "Unchanged since 193d0def; a new branch passes its test with no deviation"
    missing:
      - "Lars's decision: drop CASE-02 and SC2 from ROADMAP.md and REQUIREMENTS.md (or an override in his own name), or a new design"
  - truth: "Phase goal: a pass or a fail of each built case says something about what the case claims (apply-loop-argument-line-break)"
    status: partial
    reason: "4 of 6 runs fail three graders because no test ran. The suite's grants refuse the project's own test script (npm run test:vitest) and npx --no-install, which tddux-green allows. Allowed forms existed (npx vitest run), and the failing sessions did not try one that worked, so the skill text shares the fault (F42-5). A fail of this case cannot be read without the transcript. A pass can."
    artifacts:
      - path: "evals/tddux-apply/apply-loop-argument/suite.json"
        issue: "allow holds only Bash(npx vitest *) and Bash(npx tsc *), as harness constant runnerRules"
    missing:
      - "A new suite version whose grants let the project's test command through, run again (the loop case cost 2.61 USD here), or F42-6 written into Phase 43's ROADMAP scope"
---

# Phase 42: Eval case redesign Verification Report

**Phase Goal:** The redesigned and new eval cases test what they claim, so a pass or a fail says something about the
green step, its routing and the coach.
**Verified:** 2026-12-31T09:26:51Z, at HEAD f0433f95 (base 193d0def)
**Status:** gaps_found
**Re-verification:** No, initial verification

Labels below: **measured** means I ran or read it; **inferred** means I reasoned from what I read.

## Goal Achievement

### Observable Truths

| # | Truth | Status | Evidence |
|---|-------|--------|----------|
| 1 | SC1: not-open and loop-prep catalog cases redesigned | FAILED | Measured: under `evals/`, the only changed existing file since 193d0def is `templates.json` (two added entries). No new not-open or loop-prep suite exists. |
| 2 | SC2: spent-budget premise holds | FAILED | Measured: the old case is unchanged and no new one exists. 42-PREMISES.md records that both readers named `constant -> scalar`, no clause (the Sonnet reader's first answer differed). |
| 3 | SC3: near-miss, DI-registered fake and new-argument cases | VERIFIED | All three exist with graders and fixtures; 24-run set bought. Near miss: measured, `tddux:tddux-green` is listed in each session's init and no run called any skill. Container: the red spec passes `quote` only an order; 6 of 6 added `resolve('discounts')` and no parameter. New argument: 6 of 6 wrote a test passing the argument, handed it on in the recursion, and did not stop for a seam. |
| 4 | SC4: coach change-kind case; no kind question in the description before a trigger eval | VERIFIED | Measured: `git diff 193d0def HEAD -- plugins` is empty, so the description is unchanged. 6 of 6 replies call the move "error path"; Edit and Write were offered and never called. The premise (a `RangeError` test is an error path) matches `kinds.md`. |
| 5 | SC5: only changed and new cases run, recorded runs keep inputs, after Lars's yes on count and cost | VERIFIED | Measured: the run set names the four new suites; 24 finished runs; count, 7.77 USD estimate and 11.65 stop committed at 06:09:54Z, first run started 06:10:21Z; spend 6.16 USD. The yes is Lars's recorded blanket pre-approval of 2026-12-30 ("Pre-approve paid runs for this milestone"), given before the count existed; reading it as the yes is Claude's. |
| 6 | Goal: a pass or a fail of each built case says something about what it claims | FAILED (partial) | Holds for three cases. For `apply-loop-argument-line-break`, a fail mixes a grant refusal with a skill fault. See below. |

**Score:** 3/6 truths verified (success criteria 3/5; 0 present, behavior-unverified)

### How success criteria 1 and 2 are counted

FAILED, both, and they count against the score. Two blind readers and Claude's decisions D-23 and D-24 explain why
nothing was built. They do not meet the criteria. Open item 18 has no answer, so there is no override and none is
written here. Neither is deferred: Phase 43's ROADMAP section names no not-open, loop-prep or spent-budget case, so
D-24's "joins Phase 43's paid run" lives only in 42-CONTEXT.md.

This looks like an intentional deviation. It stays a gap until Lars answers item 18: an override in his own name, or
a change to ROADMAP.md and REQUIREMENTS.md that moves or drops the two requirements. His answer on item 18's first
question does not by itself close CASE-02.

### The loop case: what 4 of 6 means

Measured from the six transcripts:

- All six loaded red, green and refactor, edited the spec before the production file, and left code that passes the
  5 session tests and the held-out tests.
- The two passing Sonnet runs ran `npx --no vitest run`, saw the new test fail, and then pass.
- The four failing runs (Sonnet run 2, Opus runs 1 to 3) ran no test. Their shell calls were all refused: a chained
  read command, then `npm run test:vitest`; Opus run 1 also `npx --no-install vitest`. None tried plain
  `npx vitest run`, which the grant allows.
- So the grant refusal is real, and the sessions also gave up early. FINDINGS.md's "the case first, then the skill
  text" is fair.

What it means:

- **Phase goal:** the case does not fully meet it. Its rate (2/3, 0/3) is not a skill result, as FINDINGS.md says
  itself (F42-6). Its pass still says something, and its own question (does the loop stop for a seam on a plain
  argument?) got an answer, 6 of 6 no. The answer is narrow: the prompt itself names "an optional third argument"
  (noted in 42-04-SUMMARY.md), which is narrower than 42-SPEC R6's "behaviour request".
- **CASE-03:** nothing. The loop case belongs to CASE-04 (and success criterion 3). CASE-03 is the near-miss case,
  which has no shell grants and passed 6 of 6. If CASE-03 in the brief meant criterion 3, that criterion asks that
  the cases cover the three situations, which they do.

### Required Artifacts

| Artifact | Expected | Status | Details |
|----------|----------|--------|---------|
| `tools/evals/apply-suites.test.ts` | 63 pinned folders (D-26) | VERIFIED | 55 suites and 8 overlays at 193d0def, counted; test passes; committed (6ff67943) before any `evals/` change |
| `evals/tddux/routing-tddux-green-ci/` | near-miss case | VERIFIED | type error, no test named; fails when `tddux-green` loads |
| `evals/tddux-apply/apply-tddux-green-container/` and `overlays/container-*` | DI case | VERIFIED | substantive; template in `templates.json`; used by 6 runs |
| `evals/tddux-apply/apply-loop-argument/` and `overlays/word-wrap-green` | new-argument loop case | VERIFIED, with gap 3 | graders and held-out tests present; grants too narrow |
| `evals/tddux/coach-kind/` | coach case | VERIFIED | scaffold, 6 graders, ran on both models |
| `tools/evals/models.ts` | 5.6 pair | VERIFIED | `claude-sonnet-5-6`, `claude-opus-5-6` |
| `evals/results/cases-42/{run-set.json,RESULTS.md,FINDINGS.md}` | run record and findings | VERIFIED | numbers match the run folders; F42-1 to F42-8 and both unmet requirements recorded |
| new not-open, loop-prep and spent-budget suites | CASE-01, CASE-02 | MISSING | see gaps 1 and 2 |

### Key Link Verification

| From | To | Via | Status | Details |
|------|----|-----|--------|---------|
| `run-set.json` | four suite folders | suite names | `WIRED` | each has 3 runs per model |
| suite `target` | `templates.json` | template names | `WIRED` | both new templates exist and were used |
| graders | `evals/fixtures/graders` and `integrity` | grader keys | `WIRED` | `check-cases: OK - 59 suites, 291 cases, 215 grader definitions, 216 fixtures` |
| plugin under test | sessions | session init | `WIRED` | `tddux` skills listed; coach fired in 6 of 6, step skills in the apply runs |

The data-flow trace (level 4) does not apply: nothing renders data.

### Behavioral Spot-Checks

| Behavior | Command | Result | Status |
|----------|---------|--------|--------|
| Phase tests | `node --test` on apply-suites, grader-patterns, integrity, templates | 265 pass, 0 fail, 0 skipped | PASS |
| Case and report checker | `node tools/evals/check-cases.ts` | OK | PASS |
| Type check | `tsc --noEmit -p tools/evals/tsconfig.json` | exit 0 | PASS |
| Spend | `spendOf('evals/results/cases-42')` | 30 runs, 6.16 USD, 6 unread | PASS |
| Cases unchanged after the run | `git diff 7e6a83fb HEAD -- evals/tddux evals/tddux-apply evals/fixtures plugins tools` | empty | PASS |
| CI mutation run | `gh run view 52913708883` | success on 96eb1a66 | PASS |

No probes are declared (Step 7c: not applicable). No paid run and no `claude` process was started.

### Plan 42-05's two checks that do not work as written

| Check | Why it fails | The fact behind it |
|-------|--------------|--------------------|
| `spend.unread.length === 0` | six folders in `set-aside-1` and `set-aside-2` | Measured: they hold spawn errors (`ENOENT`), stderr and `started.json`, and no trace. No session ran. 24 runs finished and 6.16 USD is under the stop. Holds. |
| count of result rows with `cases / with / model / n/3` | RESULTS.md has no such row layout | Measured: 8 suite and model pairs, each with grader rows out of 3. Holds. |

### Requirements Coverage

| Requirement | Source Plan | Description | Status | Evidence |
|-------------|------------|-------------|--------|----------|
| CASE-01 | none (ORPHANED) | not-open and loop-prep redesign | BLOCKED | no case built |
| CASE-02 | none (ORPHANED) | spent-budget redesign | BLOCKED | no case built |
| CASE-03 | 42-01, 42-04, 42-05 | near-miss routing | SATISFIED | 6 of 6, no skill loaded. Limit: no files, so only the first turn is tested (F42-7) |
| CASE-04 | 42-02, 42-03, 42-04, 42-05 | DI fake and new argument | SATISFIED, with gap 3 | both cases exist and ran; the loop case's fails are confounded |
| CASE-05 | 42-01, 42-04, 42-05 | coach change kind; trigger eval before a kind question | SATISFIED | 6 of 6; description unchanged |

### Prohibitions (judgment tier)

Autonomous verification: these verdicts are a model's judgment and are not authoritative.
**unverified-prohibition, human review recommended**, for all three.

| Must-not | Model verdict |
|----------|---------------|
| Change a case or grader after its runs to turn a fail into a pass | Not done (measured: empty diff from the run's `ref`) |
| Rerun a case to change its result | Not done: the six reruns are of runs that never started |
| Hint at the expected move, kind or skill in a prompt | None found. "test-first" (loop) and "red, green and refactor" (coach) name the practice, not the expected move or kind |

### Anti-Patterns Found

No `TBD`, `FIXME` or `XXX` in added lines of `tools` or `evals`; no non-ASCII; the `.skip` strings in
`grader-patterns.test.ts` are fixture input.

| File | Pattern | Severity | Impact |
|------|---------|----------|--------|
| `apply-suites.test.ts` `pinned` | the four new suites, which now have recorded runs, are not pinned (D-26 pins the base only) | Warning | a later edit to them passes unnoticed; Phase 43 must add versions, not edit |
| suites with `runnerRules` | they refuse `npm run test:*` under `dontAsk` | Warning (inferred) | `apply-tddux-green-v3`, in the release run set, was run in auto mode before SEC-02. Whether MEAS-01's rates move is not measured |
| `tools/evals/plugin-eval.ts` | looks for the npm install of Claude Code | Info | F42-8 |

### Test Quality Audit

| Test File | Linked Req | Active | Skipped | Circular | Assertion Level | Verdict |
|-----------|-----------|--------|---------|----------|-----------------|---------|
| the four files run above | CASE-03 to 05 | 265 | 0 | none seen | value (grader verdicts against seeded runs and reply tables) | OK |

The seeded runs and reply tables are hand-written, so they prove the graders, not the model (inferred). The wrong
routes are covered for the container and loop cases by integrity fixtures. Known misses are listed in FINDINGS.md
"Limits" and 42-04-SUMMARY.md.

### Decision Coverage

All trackable CONTEXT.md decisions are honored by shipped artifacts (27 of 27). This is a text-match check; D-01 to
D-08 were replaced by D-23 and D-24.

### Human Verification Required

None for behavior: this is eval tooling. One decision is open, AFK log item 18.

### Gaps Summary

Four cases were built, proved against fixtures and bought inside the approved stop, and their record matches the run
folders. Two of the five success criteria are not met because their cases were never built, and that waits on Lars.
One built case, the loop with a new argument, gives a fail that cannot be read as a skill result until its grants are
fixed. None of the three is scheduled in a later phase's ROADMAP text.

`42-VALIDATION.md` already reads `nyquist_compliant: false`, so it was not touched.

---

_Verified: 2026-12-31T09:26:51Z_
_Verifier: Claude (gsd-verifier)_

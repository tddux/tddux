---
phase: 32
slug: core-green-done-checks
status: complete
nyquist_compliant: true
created: 2026-12-14
audited_at: c17b9fdc
---

# Phase 32 - Validation Strategy

Built from 32-SPEC, 32-CONTEXT, 32-01/02 PLAN and SUMMARY, INSTRUCTION-REVIEW, VERIFICATION, REVIEW, REVIEW-FIX
and SECURITY. Run by gsd-nyquist-auditor.

## Test Infrastructure

| Property | Value |
|----------|-------|
| Framework | node:test (Node.js type stripping), Muir table tests |
| Quick run | `node --test tools/evals/shipped-contract.test.ts` (from tools/evals) |
| Structural checks | `node tools/evals/check-skills.ts`, `node tools/evals/check-names.ts` |
| Workspace gates | `npm run check` in `.claude/skills/tddux-red-workspace` (loop table, routing gate, evasions) and `.claude/skills/tddux-refactor-workspace` |
| Full suite | `npm run check` in tools/evals (run by the orchestrator under the shared machine lock) |

## Requirement-to-Test Map

| Req | Behavior | Automated proof | Status |
|-----|----------|-----------------|--------|
| DONE-01 / R1 | One shared done step, five checks in order, above the GREEN line; failed-check procedure only there | shipped-contract: "holds the done checks once, above the GREEN line", "lists the five done checks in order", the 18 "lives only in the done checks" ownership tests; leaf-read-text pin (Read in tddux-green step 4) | green |
| R2 | Real count from the runner's summary; no GREEN line on a failing run | ownership pins on the count phrases; new pin "a run with any failing test gets no green line" | green |
| R3 | No test changed: edit kinds, own edits only, never from git diff/status | ownership pins ("an expected value replaced...", "the edits tddux-red and tddux-refactor made earlier...", "production code that shares a file..."); new pins on the edit-kind list and "never judge it from `git diff` or `git status`" | green |
| R4 | No memorizing table; hard-coded result allowed for one test, goal rule owned by tddux-red | ownership pins; "allows a hard-coded result for one test..."; "defines a hard-coded result as tddux-red does"; scope test; loop-text pin in tddux-red workspace; new pin on the check's question | green |
| R5 | No unasked behavior, judged by reading | ownership pins; new pin "no coverage tool is run or installed for it" | green |
| R6 | No refactoring inside the green | ownership pin on the transformation phrase; new pin on the list of edits (rename, extraction, move, reordering, reformat) | green |
| DONE-02 / R7 | Expectation hand-back to tddux-red, once per cycle | routing gate (229 rows) `[cls-01] hand-back -- tddux-green` at floor 2; loop-text pins; evasions 56 caught / 0 open / 11 ceilings | green |
| R8 | Loop table follows green -> expectation-hand-back -> red or stopped | tddux-red workspace `npm run check`: LOOP-TABLE GREEN, 55 states | green |
| DONE-03 / R9 | Test runs keep summary and first failure line whole in red, green and refactor | check-skills.ts `runOutputRule` per Doing section; shipped-contract "keep the runner's summary lines and first failure line whole" | green |

## Gap Closed in This Audit

32-SECURITY.md Residuals: check 2's edit-kind list and its git diff / git status sentence had no pin. A scan of the
other checks found four more stop conditions with no pin (check 1 failing run, check 3 question, check 4 coverage
tool, check 5 edit list). All six are now one Muir table test, "the done checks hold the stop condition ...", in
`tools/evals/shipped-contract.test.ts`, held to the done-checks section (commit c17b9fdc).

Fail-first proof: all six phrases are in the current text, so the proof used a scratch copy. A script in the
session scratchpad wrote a copy of green-done.md with the six clauses removed and a scratch copy of the test file
(`tools/evals/scratch-cut.test.ts`) whose done-checks section read that copy. Run: 7 fail, 44 pass; the six new
tests failed with "... is missing from the done checks section". The seventh ("lists the five done checks in
order") failed only because the scratch copy folded line breaks. The scratch test file was deleted after the run.

## Check Results (at c17b9fdc)

| Command | Result |
|---------|--------|
| `node --test shipped-contract.test.ts` | exit 0, 51 tests, 51 pass |
| `node check-skills.ts` | exit 0 |
| `node check-names.ts` | exit 0 |
| `npm run check` (tddux-red-workspace) | exit 0 |
| `npm run check` (tddux-refactor-workspace) | exit 0 |

No gate, floor or pin was loosened; pinned counts unchanged.

## Manual-Only / Deferred to Phase 36 Evals

| Behavior | Why not covered here |
|----------|----------------------|
| An agent actually runs the five checks and stops on the first failure | Run-time behavior; text pins prove the instruction exists, not that it is followed |
| An agent judges check 2 from its own edits rather than git diff | Run-time behavior |
| An agent reports a count read from the runner's summary, not by hand | Run-time behavior |
| Hand-back happens once and red updates only against a quoted request sentence | Run-time behavior; the routing gate counts phrases only |

## Open Items

- IN-01 (32-REVIEW-FIX, deferred to the milestone review): the hand-back floor counts any hand-back phrase.

## Validation Sign-Off

- [x] Every requirement has an automated text or structure check
- [x] Each new test failed first on a scratch copy
- [x] Run-time behavior listed as deferred, not claimed

**Approval:** approved 2026-12-14

---
status: complete
phase: 39-eval-session-safety-and-inputs
source: [39-01-SUMMARY.md, 39-02-SUMMARY.md, 39-03-SUMMARY.md, 39-04-SUMMARY.md, 39-05-SUMMARY.md, 39-06-SUMMARY.md, 39-07-SUMMARY.md]
started: 2026-12-21T00:00:00Z
updated: 2026-12-21T00:00:00Z
---

## Current Test

[testing complete]

## Tests

### 1. dontAsk refuses an unlisted command in a real session
expected: a slim session under `--permission-mode dontAsk` refuses `npm run typecheck` and `node -e "1"`, which the suite does not allow
result: pass
source: automated
coverage_id: D-01
evidence: probe session b2c08f4a, evals/results/safety-39/FINDINGS.md

### 2. Each allowed spelling of the test runner runs under dontAsk
expected: `npx vitest`, `npx --no vitest`, `npx --no -- vitest`, `npm exec --no vitest --`, `npm exec --no -- vitest`, `./node_modules/.bin/vitest` and `node_modules/.bin/vitest` run; `node -e "1"` is refused
result: pass
source: automated
coverage_id: D-12
evidence: probe sessions 4aeb657a and 91bfb94f, evals/results/npx-no-39/FINDINGS.md parts A and C

### 3. The new srvx suites run end to end on the srvx-a961c16 template
expected: each of the three srvx suites added in plan 39-03 finishes a slim run with a result.json
result: pass
source: automated
coverage_id: D-05
evidence: evals/results/safety-39/FINDINGS.md part B

### 4. Dependabot alerts on the old srvx lockfile read fixed
expected: after the milestone PR merges to main, every alert on evals/tddux-apply/lockfiles/srvx/package-lock.json reads `fixed`
result: skipped
reason: "Deferred follow-up: checkable only after the merge to main (Lars, 2026-12-21, \"1: OK\" to closing Phase 39 with this item deferred to the milestone close)"

### 5. An unprompted red session runs its tests under dontAsk
expected: on the next slim eval run Lars approves for its own purpose, `permission_denials` holds no vitest, tsc, oxlint or oxfmt call in any spelling, and a red srvx run on the v4 suites passes `ran-tests`
result: skipped
reason: "Deferred follow-up: needs a paid run approved for its own purpose (Lars, 2026-12-21, \"1: OK\" to closing Phase 39 with this item deferred to the milestone close)"

## Summary

total: 5
passed: 3
issues: 0
pending: 0
skipped: 2

## Gaps

[none]

## Deferred Follow-Ups

- test: 4
  idea: "Read the old srvx lockfile's Dependabot alerts as fixed after the milestone merge (39-03-SUMMARY has the gh api command)"
  deferred_at: 2026-12-21
- test: 5
  idea: "On the next approved slim eval run, confirm no test-runner spelling is refused and the red srvx v4 ran-tests verdict passes"
  deferred_at: 2026-12-21

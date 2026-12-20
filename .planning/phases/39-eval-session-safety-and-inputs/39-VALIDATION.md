---
phase: 39
slug: eval-session-safety-and-inputs
status: complete
nyquist_compliant: true
wave_0_complete: true
created: 2026-12-21
---

# Phase 39 - Validation Strategy

Reconstructed after execution from 39-01..07 PLAN/SUMMARY, 39-VERIFICATION.md, 39-REVIEW.md, 39-SECURITY.md and
39-CONTEXT.md (D-01..D-14).

## Test Infrastructure

| Property | Value |
|----------|-------|
| Framework | node:test (Node.js type stripping), table tests via `@muirjs/madrox-node-test` |
| Quick run | `node --test tools/evals/<file>.test.ts` |
| Case lint | `node tools/evals/check-cases.ts` |
| Type check | `node tools/evals/node_modules/typescript/bin/tsc -p tools/evals/tsconfig.json` |
| run-slim (repo `~/.claude`) | `node --test references/slim-claude-p/slim-args.test.ts` |

## Per-Requirement Verification Map

| Requirement / decision | Behaviour | Test | Status |
|------------------------|-----------|------|--------|
| SEC-02, D-01, D-02 | slim sessions run `--offline --permission-mode dontAsk`; run-slim accepts only auto or dontAsk | `tools/evals/slim.test.ts` (slimArgs row); `slim-args.test.ts` ("runs in auto mode unless dontAsk", "rejects every permission mode but auto and dontAsk", "passes dontAsk to claude online and offline") | green |
| SEC-02 (refusal in a live session) | an unlisted command is refused, allowed spellings run | manual-only: evals/results/safety-39 and evals/results/npx-no-39 FINDINGS.md (sessions 4aeb657a, 91bfb94f, 867b8ac2, bae4f267) | manual |
| D-11 | only the node_modules Read denies drop, only offline outside auto mode | `slim-args.test.ts` ("drops only the node_modules Read denies...", "puts the filtered permissions into the settings of an offline dontAsk run") | green |
| SEC-03, D-03 | `.exe` / `.cmd` spellings denied, one table row each | `tools/evals/apply-suites.test.ts` (command-source-v2 deny rows) | green |
| HARN-05, D-04 | post-step git calls ignore a session-set `core.fsmonitor` hook | `tools/evals/post-session.test.ts` ("hashRunFolder ... fsmonitor", "runPostStep finishes without running a core.fsmonitor hook") | green |
| INP-01, D-05, D-07 | srvx v3 suites copy v2 cases on template `srvx-a961c16`; earlier suites hash to their pins | `tools/evals/apply-suites.test.ts` (pinned hashes, v3-from-v2 rows) | green |
| D-06 | old `lockfiles/srvx/package-lock.json` is gone from HEAD | `tools/evals/apply-suites.test.ts` ("every suite whose template names a committed lockfile no longer in the tree is a pinned earlier version": exactly 5 such suites, so the file coming back fails it) | green |
| INP-02 | 25 Dependabot alerts read closed | manual-only, after the merge to main (VERIFICATION truth 4) | manual |
| INP-03, D-08, D-10 | committed lockfiles are byte-identical to their template pins; gilded-rose and srvx-a961c16 are pinned | `tools/evals/templates.test.ts` (the srvx-a961c16 recipe's sha256 computed from the committed bytes; "every gilded-rose recipe reads the kata lockfile committed in this repository, and its bytes hash to the pin"; `from` staging); `check-cases.ts` (pinned upstream exemption) | green |
| D-09 | npm audit before commit | manual-only, one-time audit recorded in 39-04-SUMMARY | manual |
| D-12 | four no-install spellings per npx tool rule, nothing else changed | `tools/evals/slim.test.ts` (`allowCases` table) | green |
| D-13 | both node_modules/.bin spellings per npx tool rule | `tools/evals/slim.test.ts` (`noInstallRules`) | green |
| D-14 | red srvx v4 = v3 except the ran-tests pattern of green-srvx-checks-v2 | `tools/evals/apply-suites.test.ts` (v4-from-v3 rows); `tools/evals/grader-patterns.test.ts` | green |
| Review CR-01, WR-01/02 | aggregate refuses mixed permission modes; resume refuses another mode | `tools/evals/aggregate.test.ts`; `tools/evals/slim.test.ts` ("resumeSlimRun fails ... another permission mode") | green |

## Manual-Only Verifications

| Behaviour | Why manual | Evidence |
|-----------|------------|----------|
| dontAsk refuses an unlisted call and runs each allowed spelling | needs paid claude sessions | evals/results/safety-39, evals/results/npx-no-39 FINDINGS.md |
| Dependabot alerts closed | GitHub state after merge | read on GitHub post-merge |
| npm audit of the kata lockfile | one-time, upstream bytes | 39-04-SUMMARY, D-10 |

## Validation Audit 2026-12-21

| Metric | Count |
|--------|-------|
| Gaps found | 0 |
| Resolved | 0 |
| Escalated | 0 |

The auditor first reported two gaps (D-06 deletion, INP-03 real-bytes pin) and added `tools/evals/lockfile-pins.test.ts`.
On review, both were already covered by the existing `apply-suites.test.ts` and `templates.test.ts` tests named above,
so the duplicate file was removed before commit.

## Validation Sign-Off

- [x] Every requirement and decision has an automated test or a recorded manual-only reason
- [x] No implementation file changed
- [x] tsc exit 0; check-cases OK

**Approval:** approved 2026-12-21

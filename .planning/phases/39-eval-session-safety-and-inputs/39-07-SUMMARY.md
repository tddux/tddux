---
phase: 39-eval-session-safety-and-inputs
plan: 07
subsystem: evals
tags: [dontAsk, allow-list, SEC-02, gap-closure]
requires: [39-06]
provides:
  - the eval harness adds ./node_modules/.bin/<tool> and node_modules/.bin/<tool> beside each Bash(npx <tool> *) allow rule
key-files:
  modified:
    - tools/evals/slim.ts
    - tools/evals/slim.test.ts
    - evals/results/npx-no-39/FINDINGS.md
decisions:
  - D-13 (Lars, 2026-12-20, "1: OK")
metrics:
  tasks: 2
  completed: 2026-12-20
  spend_usd: 0.0038
---

# Phase 39 Plan 07: the bin-path spellings under dontAsk

Base 865ebd67 (plan and D-13 committed).

## Task 1 (7464c6ae)

Red first, slim.test.ts 71 pass, 5 fail:

```
not ok 3 - slimArgs turns {plugin} into the staged plugin folder as a drive-rooted rule path, and drops its rules with no plugin
not ok 4 - slimArgs allows the no-install spellings of each npx tool rule: red srvx v3, plugin arm
not ok 5 - slimArgs allows the no-install spellings of each npx tool rule: red srvx v3, no-plugin arm
not ok 6 - slimArgs allows the no-install spellings of each npx tool rule: green srvx checks v2, plugin arm
not ok 10 - slimArgs allows the no-install spellings of each npx tool rule: the v1 green suite, legacy suffix
```

After: slim.test.ts 76 pass, stubs.test.ts pass, tsc exit 0, check-cases OK, suites unchanged since 1c43cb66,
`node D:/tmp/phase39/npx-no-argv.ts` printed `[OK] run-slim passes the no-install spellings to claude` with the four
bin-path rules added to what it checks.

## Task 2

Haiku probe, session 91bfb94f, 0.0038 USD, slot 22:18:05Z to 22:18:19Z: `./node_modules/.bin/vitest`,
`node_modules/.bin/vitest` and `./node_modules/.bin/tsc --version` ran; `node -e "1"` refused. Pass rule met.
Recorded as part C in evals/results/npx-no-39/FINDINGS.md.

## Deviations

- Claude wrote this small plan in the main session from 39-06's checked plan, without a separate planner or
  plan-checker run.
- The slot lasted 14 seconds; peers got one notice after it, not a "starting" notice before it.
- The lock commands ran without `--work`: not a work repository, and after 16:00.

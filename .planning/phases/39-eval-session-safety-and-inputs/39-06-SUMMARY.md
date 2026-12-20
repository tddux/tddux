---
phase: 39-eval-session-safety-and-inputs
plan: 06
subsystem: evals
tags: [dontAsk, npx, allow-list, SEC-02, gap-closure]
requires: [39-02, 39-05]
provides:
  - the eval harness adds npx --no, npx --no --, npm exec --no and npm exec --no -- beside each Bash(npx <tool> *) allow rule
affects: [39 verification]
key-files:
  modified:
    - tools/evals/slim.ts
    - tools/evals/slim.test.ts
  created:
    - evals/results/npx-no-39/run-set.json
    - evals/results/npx-no-39/FINDINGS.md
    - evals/results/npx-no-39/RESULTS.md
decisions:
  - D-12 carried out as ruled (Lars, 2026-12-20, "1: OK")
metrics:
  tasks: 3
  completed: 2026-12-20
  spend_usd: 0.19
---

# Phase 39 Plan 06: the no-install npx spellings under dontAsk

Base dec72848 (plan committed). Gap: 39-VERIFICATION.md, criterion 1 / SEC-02 "the commands its suite allows still
run".

## Task 1: the harness change (524c4775)

Red first, `node --test --test-reporter=tap tools/evals/slim.test.ts`, 71 pass, 5 fail:

```
not ok 3 - slimArgs turns {plugin} into the staged plugin folder as a drive-rooted rule path, and drops its rules with no plugin
not ok 4 - slimArgs allows the no-install spellings of each npx tool rule: red srvx v3, plugin arm
not ok 5 - slimArgs allows the no-install spellings of each npx tool rule: red srvx v3, no-plugin arm
not ok 6 - slimArgs allows the no-install spellings of each npx tool rule: green srvx checks v2, plugin arm
not ok 10 - slimArgs allows the no-install spellings of each npx tool rule: the v1 green suite, legacy suffix
```

The three rows that must stay unchanged (no npx tool, `Bash(npm test)`, an existing `Bash(npx --no vitest *)`) passed
from the start. After `withNoInstallSpellings` in slim.ts, applied before `expandAllow`: slim.test.ts 76 pass,
stubs.test.ts 4 pass, tsc exit 0, check-cases OK (53 suites, 285 cases), `git diff --quiet 504d1eb8 -- evals/tddux-apply`
exit 0. `node D:/tmp/phase39/npx-no-argv.ts` printed `[OK] run-slim passes the no-install spellings to claude`.

## Task 2: Lars's answers

Asked before execution. Lars: "1: OK" (all four spellings, accepting T-39-18) and "2: I'm happy with both, whatever
gives the best feedback". Claude's reading: run the Haiku probe and the Sonnet run, combined stop 0.60 USD. Recorded in
the plan (`<answered>`) and in evals/results/npx-no-39/FINDINGS.md under `## Ruling`.

## Task 3: the runs (4f50c929 prepared, 9b7f3e51 results)

- Part A, Haiku probe, session 4aeb657a, 0.0058 USD: `npx vitest`, `npx --no vitest`, `npx --no -- vitest`,
  `npm exec --no vitest --`, `npm exec --no -- vitest` and `npx --no tsc` all ran; `node -e "1"` refused. Pass rule met.
  `npx --no tsc --noEmit --skipLibCheck` reached npm, which rejected `--noEmit` as its own option (EUNKNOWNCONFIG):
  the measured T-39-18 parsing, in a real call.
- Part B, Sonnet run of `apply-tddux-red-srvx-v3-r1`, session bae4f267, 0.18 USD: started with the added rules
  (`raw/started.json`), but called `./node_modules/.bin/vitest run ...`, which no rule covers, and was refused.
  Verdict under the pass rule: not shown. red-line passed, ran-tests failed.
- Spend 0.19 USD of the 0.60 USD stop.

## Open: the `node_modules/.bin/<tool>` spelling

Part B's session, and earlier slim sessions on this machine (100 vitest, 69 tsc, 14 oxlint, 7 oxfmt calls), run an
allowed tool by its bin path. D-12 does not name it, so it is still refused. Left for Lars to rule on.

## Deviations

- The probe used `test/log.test.ts`: the `srvx-a961c16` template has no `test/content-type.test.ts`.
- Probe step 4 was `npm exec --no vitest -- run ...`, so its arguments reach vitest past npm's parsing.
- The first probe try hit the account usage limit before the session started (zero tokens, zero cost); its result
  was set aside as `result-usage-limit.json` and the probe rerun at 21:56Z.
- `npx-no-argv.ts` first read the `--settings` allow list, where run-slim keeps only its own offline rules; the suite
  rules travel in `--allowedTools`, as the plan said, and the script was corrected to check there.
- The lock commands ran without `--work`: not a work repository, and after 16:00.

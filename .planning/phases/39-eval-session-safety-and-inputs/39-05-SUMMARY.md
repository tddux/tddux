---
phase: 39-eval-session-safety-and-inputs
plan: 05
subsystem: evals
tags: [dontAsk, probe, srvx, SEC-02, INP-01, paid-run]
requires: [39-02, 39-03, 39-04]
provides:
  - a real dontAsk session refusing calls outside its allow list while allowed calls, a cd chain, a plugin skill and a plugin Read run
  - one finished Sonnet run of each new srvx suite
affects: [39 verification]
key-files:
  created:
    - evals/results/safety-39/run-set.json
    - evals/results/safety-39/FINDINGS.md
    - evals/results/safety-39/RESULTS.md
decisions:
  - Lars, 2026-12-20, on the count and cost: "1: OK"
metrics:
  tasks: 3
  completed: 2026-12-20
  spend_usd: 0.39
---

# Phase 39 Plan 05: the dontAsk probe and the srvx suite runs

REF 3b48f9215d2cc9c174b7c8344518347f088d6161, staged at `dist/eval/3b48f9215d2c/tddux-71386f7af313`.

## Task 1: prepared, no spend (fcfefb55)

- Probe `D:/tmp/phase39/probe.ts` and prompt `D:/tmp/phase39/probe-raw/prompt.txt` (throwaway, not committed). Its dry
  run printed `--permission-mode dontAsk`, `--model haiku`, the staged plugin and its POSIX `Read(...)` rule, and no
  `node_modules` rule.
- Stub dry run of the three harness runs (lock 19:34Z): exit 0, three `run-1 done`, aggregate exit 0; the stub's
  `argv.jsonl` holds `"--permission-mode","dontAsk"` 3 times.

## Task 2: Lars's yes

Lars, 2026-12-20: "1: OK" to part A (1 Haiku probe) and part B (3 Sonnet runs), about 0.45 USD, hard stop 1.00 USD.
Recorded in FINDINGS.md under `## Ruling` (e5d53fa2).

## Task 3: the runs (fc55d9ef)

- Part A, slot 19:58Z: session b2c08f4a, Haiku 5.5, 0.0058 USD. `npm run typecheck` and `node -e "1"` refused
  ("Permission to use Bash has been denied because Claude Code is running in don't ask mode."), both listed in
  `permission_denials`; `npx vitest run`, `cd test && ls`, the tddux-coach skill and the plugin Read ran. Pass rule met.
- Part B, harness slot 20:30Z: three runs finished, 0.38 USD. The green run ran the suite with nothing refused. Both
  red runs wrote their test and then had `npx --no vitest ...` and `npx --no tsc ...` refused, since the suites allow
  `Bash(npx vitest *)` and `Bash(npx tsc *)` only.
- Spend 0.39 USD of the 1.00 USD stop.

## Verdicts

- SEC-02 behaviour: shown.
- INP-01: the three new srvx suites ran and finished.

## Open: `npx --no` forms refused under dontAsk

Earlier slim transcripts on this machine hold 292 `npx --no vitest`, 216 `npm exec --no`, 84 `npx --no --` and 54
`npx --no tsc` calls, against 2100 `npx vitest run` and 463 `npx tsc --noEmit`. Under auto mode the classifier let
them run; under dontAsk they are refused, so a share of sessions lose their test runs to the permission mode. The
suites' allow lists are frozen in pinned versions, so the fix belongs in the harness. Left for the phase verifier and a
gap-closure plan.

## Deviations

- The staged folder is the plugin root itself (`.claude-plugin/` at its top), not a folder holding `plugin/`.
- The lock commands ran without `--work`: not a work repository, and after 16:00.
- Commit fcfefb55's FINDINGS.md named the staged plugin's absolute path, which check-cases flags; fc55d9ef replaced it
  with a description. check-cases was not run before fcfefb55 was pushed.

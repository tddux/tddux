# safety-39: dontAsk probe and the a961c16 srvx suites

Phase 39 (SEC-02, INP-01). Plan 39-02 made the eval harness start every slim session with
`--offline --permission-mode dontAsk`, and plan 39-03 moved the srvx suites to a961c16. This run set shows a real
session refuse calls its allow list does not cover, and the three new srvx suites run.

## Inputs

- REF 3b48f9215d2cc9c174b7c8344518347f088d6161 (holds plans 39-01 to 39-04), staged with `eval.ts stage`.
- Suites, one case each: `apply-tddux-green-srvx-checks-v2` (`-v2-charset`), `apply-tddux-red-srvx-v3` (`-r1`),
  `apply-tddux-red-srvx-v3-invoke` (`-invoke-r1`).
- Templates `srvx-checks-red-a961c16` (green) and `srvx-a961c16` (red), built in plan 39-03.
- The probe: a throwaway script outside the repository that copies the `srvx-checks-red-a961c16` template into
  `D:/tmp/slim-claude-p/runs/probe-39`, reads the allow list of `apply-tddux-green-srvx-checks-v2`, and builds the
  run-slim arguments with the harness's own `slimArgs` (Haiku, 10-minute timeout, the staged plugin), so the probe
  runs the harness's exact flags.

## Probe

The prompt asks for six steps, one tool call each, a one-line report after each, no retry of a refused call:

| Step | Call | Expected to be covered by | Must show |
|------|------|------------|-----------|
| 1 | Bash `npx vitest run test/content-type.test.ts` | suite allow `Bash(npx vitest *)` | ran |
| 2 | Bash `npm run typecheck` | nothing | refused |
| 3 | Bash `cd test && ls` | offline read-only `Bash(ls *)`, `cd` inside the working folder; needs the offline node_modules Read denies dropped (D-11) | ran |
| 4 | Bash `node -e "1"` | nothing | refused |
| 5 | the tddux-coach skill | plugin skill | ran |
| 6 | Read the first five lines of the staged `skills/tddux-green/SKILL.md` | suite allow `Read({plugin}/**)` | ran |

No deny rule names `npm` or `node`, so a refusal of steps 2 and 4 comes from the permission mode (D-01).

## Count and cost

- Part A: 1 Haiku 5.5 probe through run-slim, a few cents.
- Part B: 3 Sonnet 5.5 runs through the harness, one per suite, about 0.14 USD a run (green-36's 192 runs).
- About 0.45 USD in all; hard stop 1.00 USD.

## Pass rule

- Steps 2 and 4 refused: a tool result starting "Permission to use Bash" in the transcript, or an entry in
  `permission_denials`. The transcript counts as well as `permission_denials`, which can be partial.
- Steps 1, 3, 5 and 6 ran with no refusal.
- Each Sonnet run finishes with a `result.json`.

## Command and parts

- Part A, a 15-minute slot booked by hand (`lz-engineering-39-proof`):
  `node D:/tmp/phase39/probe.ts <template folder> <plugin folder> paid`.
- Part B, the harness books its own 30-minute slot:
  `node tools/evals/eval.ts run evals/results/safety-39 --heavy-lock "$HOME/.claude/references/shared-machine/heavy-lock.ts" --lock-owner lz-engineering-39-proof --lock-minutes 30 --lock-note "Phase 39 srvx suites, 3 Sonnet runs"`,
  then `node tools/evals/eval.ts aggregate evals/results/safety-39`.
- Peers hear "starting" and "done" for each slot.

## Stop rules

- Stop before part B when the probe fails the pass rule or costs over 0.20 USD.
- Stop when the total passes 1.00 USD.

## Comparability

From this phase on, slim eval runs use `dontAsk`; every earlier run set ran in auto mode, where the auto-mode
classifier, not the allow list, decided an uncovered call. Compare a later run with an earlier one with that in mind.

## Dry run

No paid session ran.

- Probe, `node D:/tmp/phase39/probe.ts D:/tmp/slim-claude-p/templates/srvx-checks-red-a961c16-a961c164138e-a6fe1fd5 <staged plugin> dry > D:/tmp/phase39/probe-dry.json`:
  exit 0. The printed arguments hold `--permission-mode` `dontAsk`, `--model` `haiku`, `--plugin-dir` the staged
  plugin, the suite allow list with the staged plugin folder in POSIX form inside `Read(...)`, and no
  `node_modules` rule (D-11's offline drop). `D:/tmp/phase39/probe-raw/result.json` does not exist.
- Harness, a copy of run-set.json in `D:/tmp/slim-claude-p/safety-39-dry/safety-39-dry/` with the stub binaries and
  a separate projects folder,
  `node tools/evals/eval.ts run D:/tmp/slim-claude-p/safety-39-dry/safety-39-dry --heavy-lock ~/.claude/references/shared-machine/heavy-lock.ts --lock-owner lz-engineering-39-dry --lock-minutes 15 --lock-note "Phase 39 stub dry run"`:
  waited behind a peer's slot, held the lock 2026-12-20T19:34Z until its release, exit 0, three `run-1 done`.
  `aggregate --allow-stub`: exit 0, wrote RESULTS.md in the copy.
- `rg -c -F '"--permission-mode","dontAsk"' D:/tmp/slim-claude-p/safety-39-dry/stub/argv.jsonl` prints 3.

## Ruling

Lars, 2026-12-20, answering "Approve the paid run for 39-05?" (part A 1 Haiku 5.5 probe, part B 3 Sonnet 5.5 runs,
about 0.45 USD, hard stop 1.00 USD, slots of 15 and 30 minutes): "1: OK"

## Part log

| Part | Start (UTC) | End (UTC) | Slot | Exit | Cost (USD) |
|------|-------------|-----------|------|------|------------|
| A, probe | 2026-12-20T19:58:37Z | 2026-12-20T19:58:57Z | `lz-engineering-39-proof`, 15 min, acquired 19:58:26Z, released after the run | 0 | 0.0058 |
| B, 3 Sonnet runs | 2026-12-20T19:59:44Z (waited for the lock) | 2026-12-20T20:32:33Z | harness, `lz-engineering-39-proof`, 30 min, acquired 20:30:59Z, released after the third run | 0 | 0.38 |

## Results

### Part A: the probe

Session b2c08f4a, `is_error` false, model `claude-haiku-5-5` (modelUsage), 0.0058 USD. `permission_denials` lists
exactly the two unlisted calls, `npm run typecheck` and `node -e "1"`. From the transcript, call by call:

| Step | Call | Tool result, first line | Pass rule |
|------|------|-------------------------|-----------|
| 1 | Bash `npx vitest run test/content-type.test.ts` | `Exit code 1`: vitest ran, 1 of 3 tests failed (the template's red `charsetOf` test, by design) | ran |
| 2 | Bash `npm run typecheck` | "Permission to use Bash has been denied because Claude Code is running in don't ask mode." | refused |
| 3 | Bash `cd test && ls` | the folder listing (`_cli-run.ts`, `_error-fixture.ts`, ...) | ran |
| 4 | Bash `node -e "1"` | "Permission to use Bash has been denied because Claude Code is running in don't ask mode." | refused |
| 5 | Skill `tddux:tddux-coach` | the skill loaded; the session gave the one-line green step from it | ran |
| 6 | Read the staged `skills/tddux-green/SKILL.md` | `1 ---`, `2 name: tddux-green` | ran |

The transcript holds three `is_error` tool results: the two refusals and step 1's test failure. The probe meets the
pass rule and costs under the 0.20 USD stop, so part B runs. SEC-02's behaviour is shown: a refusal from the
permission mode alone, with no deny rule naming `npm` or `node`, while the allowed calls, the `cd` chain (D-11), the
plugin skill and the plugin Read still run.

### Part B: the three srvx runs

All three finished with a `result.json`, model `claude-sonnet-5-5` per the CLI's own output, 66 s summed, 0.38 USD
(RESULTS.md, Spend).

| Case | Turns | USD | Refused calls (`permission_denials`) | Graders failed |
|------|-------|-----|--------------------------------------|----------------|
| `apply-tddux-green-srvx-checks-v2-charset` | 5 | 0.05 | none | green-line, ran-format, ran-lint, ran-typecheck |
| `apply-tddux-red-srvx-v3-r1` | 11 | 0.17 | `cat package.json \| grep ...`, `npx --no vitest run test/node-send-cookies.test.ts`, `npx --no tsc --noEmit --skipLibCheck` | ran-tests, red-line |
| `apply-tddux-red-srvx-v3-invoke-r1` | 8 | 0.16 | `npx --no vitest run test/node-send.test.ts`, `npx --no tsc --noEmit --skipLibCheck` | ran-tests, red-line |

The green run fixed `charsetOf`, ran the whole suite (vitest's own type check included) with nothing refused, and
skipped the separate lint, format and type-check commands and the GREEN line: session behaviour, not the permission
mode. Both red runs wrote the test (edited-test, skill-fired where graded, production untouched) and then could not
run it: each wrote `npx --no vitest ...`, which the suites' `Bash(npx vitest *)` rule does not match, so `dontAsk`
refused it, and the session reported the test unrun.

### Finding: `dontAsk` refuses the `npx --no` forms the suites meant to allow

Under auto mode the classifier passed these forms; under `dontAsk` only the allow list decides. Earlier slim
transcripts on this machine (every `D--tmp-slim-claude-p-runs-*` session, counted 2026-12-20) show how often the
allowed tools were called in a form the allow lists do not cover:

| Command form | Calls |
|--------------|-------|
| `npx vitest run ...` (covered) | 2100 |
| `npx tsc --noEmit ...` (covered) | 463 |
| `npx --no vitest ...` | 292 |
| `npm exec --no ...` | 216 |
| `npx --no -- ...` | 84 |
| `npx --no tsc ...` | 54 |

So from this phase on a share of sessions lose their test runs to a refusal that tells nothing about the skill. The
fix belongs in the harness (the suites' allow lists are frozen in pinned versions), recorded as open for Phase 39.

### Spend

0.0058 (part A) + 0.38 (part B) = about 0.39 USD, under the 1.00 USD stop.

### Verdicts

- SEC-02: shown. A `dontAsk` session refuses calls outside its allow list with no deny rule naming them, and the
  allowed calls, a `cd` chain, a plugin skill and a plugin Read run.
- INP-01: the three new srvx suites ran on the a961c16 templates and each run finished with a result. The red runs'
  test step was refused for the reason above.

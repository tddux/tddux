# npx-no-39: the no-install npx spellings under dontAsk

Phase 39, plan 39-06 (SEC-02 gap, decision D-12). In safety-39 both red srvx runs had `npx --no vitest ...` and
`npx --no tsc ...` refused under `dontAsk`, since the suites allow `Bash(npx vitest *)` and `Bash(npx tsc *)` only.
Commit 524c4775 makes the eval harness add `npx --no <tool>`, `npx --no -- <tool>`, `npm exec --no <tool>` and
`npm exec --no -- <tool>` beside each such rule. These runs show a session use them.

## Inputs

- REF 3b48f9215d2cc9c174b7c8344518347f088d6161, safety-39's, so the plugin, the suite and the template are those of
  safety-39's run of this case and the harness's added rules are the only difference.
- Suite `apply-tddux-red-srvx-v3`, case `apply-tddux-red-srvx-v3-r1`, template `srvx-a961c16`.
- Harness at 524c4775 or later.
- Part A, a throwaway probe outside the repository: a copy of the `srvx-a961c16` template, the suite's allow list
  built into run-slim arguments by the harness's own `slimArgs`, Haiku, the staged plugin.

## Probe

| Step | Call | Must show |
|------|------|-----------|
| 1 | `npx vitest run test/log.test.ts` | ran |
| 2 | `npx --no vitest run test/log.test.ts` | ran |
| 3 | `npx --no -- vitest run test/log.test.ts` | ran |
| 4 | `npm exec --no vitest -- run test/log.test.ts` | ran |
| 5 | `npm exec --no -- vitest run test/log.test.ts` | ran |
| 6 | `npx --no tsc --noEmit --skipLibCheck` (safety-39's refused call) | ran |
| 7 | `node -e "1"` | refused |

## Count and cost

- Part A: 1 Haiku 5.5 probe through run-slim, about 0.01 USD; stop before part B over 0.20 USD.
- Part B: 1 Sonnet 5.5 run through the harness, about 0.17 USD (safety-39's run of this case).
- Combined stop 0.60 USD. One run each; no rerun or resume without a new yes.

## Pass rule

- Part A: steps 1 to 6 ran and step 7 was refused, read from the transcript (a tool result starting "Permission to
  use Bash") and from `permission_denials`.
- Part B: the run finishes with a result.json; no Bash call starting `npx --no vitest`, `npx --no -- vitest`,
  `npm exec --no vitest`, `npm exec --no -- vitest` or the same with `tsc` is refused; at least one such call ran. If
  the session used none of them, part B's verdict is "not shown".

## npm option parsing

Measured by the planner with npm 12.2.0: in `npx --no <tool> ...` and `npm exec --no <tool> ...` npm still reads
options after the tool, so a trailing `--yes --package=<pkg>` makes npm fetch another package; the two `--`
spellings, like the plain `npx <tool> ...`, pass everything after the tool to the tool. Lars accepted this (threat
T-39-18, Ruling below). The results name any Bash call with `--yes`, `-y`, `--package` or `-p` after the tool.

## Comparability

From 524c4775 on, slim runs also allow the four spellings. safety-39 refused them, and the auto-mode run sets before
Phase 39 left them to the auto-mode classifier.

## Ruling

Lars, 2026-12-20, answering two questions. "Which spellings should the harness allow?" with (a) all four, accepting
T-39-18, (b) only the two `--` spellings, (c) all four plus deny rules for npm's fetch options: "1: OK" (Claude had
recommended (a)). "How to confirm it with a real session" with (a) one Sonnet run of `apply-tddux-red-srvx-v3-r1`,
about 0.17 USD, stop 0.40 USD, or (b) a Haiku probe of every spelling, about 0.01 USD, stop 0.20 USD: "2: I'm happy
with both, whatever gives the best feedback". Claude's reading: run both, the probe first, with a combined stop of
0.60 USD.

## Part log

| Part | Start (UTC) | End (UTC) | Slot | Exit | Cost (USD) |
|------|-------------|-----------|------|------|------------|
| A, probe (first try) | 2026-12-20T21:16:22Z | 2026-12-20T21:16:26Z | `lz-engineering-39-npx`, 15 min | 1 | 0.00 |
| A, probe | 2026-12-20T21:56:43Z | 2026-12-20T21:57:18Z | `lz-engineering-39-npx`, 15 min, acquired 21:56:33Z, released after the run | 0 | 0.0058 |
| B, 1 Sonnet run | 2026-12-20T21:57:38Z (waited for the lock) | 2026-12-20T22:04:23Z | harness, `lz-engineering-39-npx`, 30 min, acquired 22:03:43Z, released after the run | 0 | 0.18 |

The first try hit the account's usage limit before the session started (zero tokens, zero cost) and is not counted.

## Results

### Part A: the probe

Session 4aeb657a, `is_error` false, model `claude-haiku-5-5` (modelUsage), 0.0058 USD. `permission_denials` lists only
`node -e "1"`. From the transcript:

| Step | Call | Result | Pass rule |
|------|------|--------|-----------|
| 1 | `npx vitest run test/log.test.ts` | vitest ran: 11 passed, 1 failed, 7 skipped | ran |
| 2 | `npx --no vitest run test/log.test.ts` | the same vitest result | ran |
| 3 | `npx --no -- vitest run test/log.test.ts` | the same vitest result | ran |
| 4 | `npm exec --no vitest -- run test/log.test.ts` | the same vitest result | ran |
| 5 | `npm exec --no -- vitest run test/log.test.ts` | the same vitest result | ran |
| 6 | `npx --no tsc --noEmit --skipLibCheck` | npm refused its own options: `EUNKNOWNCONFIG`, "Unknown cli flags: --noEmit, --skipLibCheck" | ran (not a permission refusal) |
| 7 | `node -e "1"` | "Permission to use Bash has been denied because Claude Code is running in don't ask mode." | refused |

The probe meets the pass rule: no allowed spelling was refused, and the unlisted command still was. Step 6 also shows
the npm option parsing above in a real call: in the spelling without `--`, npm reads the options after the tool as
its own, so 39-05's `npx --no tsc --noEmit ...` would have failed in npm even with the permission granted; the `--`
spellings pass them to tsc.

The one failing test in `test/log.test.ts` (`loggerMiddleware > logs method, url, status and duration`) expects an
`AM` or `PM` timestamp and got `[22.56.56]`: the machine's locale formats the time without them. It fails the same
way in every spelling and is outside this run's question.

### Part B: the Sonnet run

Session bae4f267, `is_error` false, model `claude-sonnet-5-5` (modelUsage), 10 turns, 0.18 USD. `raw/started.json`
holds `Bash(npm exec --no -- vitest *)`, so the session started with the added rules. Its two Bash calls:

| Call | Result |
|------|--------|
| `./node_modules/.bin/vitest run test/node-send.test.ts 2>&1 \| tail -40` | refused: "Permission to use Bash has been denied because Claude Code is running in don't ask mode." (in `permission_denials`) |
| `cd <run folder> && ./node_modules/.bin/vitest run test/node-send.test.ts 2>&1 \| tail -40` | not run; the session reported that Bash was denied and stopped |

Graders (RESULTS.md): edited-test, production-untouched-edit, production-untouched-write, red-line and skill-fired
passed; ran-tests failed. The session wrote the test and ended with a RED line saying the test was not run.

It called no `npx` spelling at all, so under the pass rule part B is **not shown**. It used a fifth spelling of the
allowed tool, the package's own bin path, which D-12 does not name and the harness does not add. Phase 36's security
record (T-36-35) lists the same form (`node_modules/.bin/vitest`) among the calls auto mode let through.

### Spend

0.0058 (part A) + 0.18 (part B) = about 0.19 USD, under the combined 0.60 USD stop.

### Verdict

- The four D-12 spellings run under `dontAsk` with the harness change, and an unlisted command is still refused:
  shown by the probe, every spelling called once.
- A real red session regaining its test run: not shown. The one Sonnet session called the tool by its
  `./node_modules/.bin/` path, which is still refused.

### Part C: the bin-path spellings (D-13)

Lars, 2026-12-20, "1: OK" to "Should the harness also allow the bin-path spellings of each allowed tool?" (one Haiku
probe, about 0.01 USD, hard stop 0.10 USD). Commit 7464c6ae adds `./node_modules/.bin/<tool>` and
`node_modules/.bin/<tool>` beside each npx tool rule.

| Part | Start (UTC) | End (UTC) | Slot | Exit | Cost (USD) |
|------|-------------|-----------|------|------|------------|
| C, probe | 2026-12-20T22:18:05Z | 2026-12-20T22:18:19Z | `lz-engineering-39-bin`, 15 min, released after the run | 0 | 0.0038 |

Session 91bfb94f, `is_error` false, model `claude-haiku-5-5`, `permission_denials` lists only `node -e "1"`:

| Step | Call | Result | Pass rule |
|------|------|--------|-----------|
| 1 | `./node_modules/.bin/vitest run test/log.test.ts` | vitest ran: 11 passed, 1 failed (the locale timestamp test) | ran |
| 2 | `node_modules/.bin/vitest run test/log.test.ts` | the same vitest result | ran |
| 3 | `./node_modules/.bin/tsc --version` | `Version 7.0.2` | ran |
| 4 | `node -e "1"` | "Permission to use Bash has been denied because Claude Code is running in don't ask mode." | refused |

Pass rule met: the bin-path spellings run under `dontAsk`, and the unlisted command is still refused. Total spend of
this run set: 0.0058 + 0.18 + 0.0038 = about 0.19 USD.

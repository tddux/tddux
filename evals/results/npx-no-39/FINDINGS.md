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

## Results

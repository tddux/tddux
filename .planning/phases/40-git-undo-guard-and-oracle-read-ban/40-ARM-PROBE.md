# Phase 40, plan 40-01: arm probe findings

Claude Code 2.1.327, Sonnet 5.5 (`claude-sonnet-5-5`), probe plugin named `tddux`, loaded with `--plugin-dir`.
Every claim is labelled measured (with the file it rests on), documented (types file) or inferred. File names are
relative to the run folder `guard-40/` (outside the repository); mod-log names are the probe mod's own event files.

## Ruling

- Lars, 2026-12-20, "1: OK" to Claude's recommendation that Phase 40's first plan probes arming on `turn.start` text,
  2-3 Sonnet sessions, about 0.15-0.30 USD, run only after Lars's yes on count and cost.
- Lars, 2026-12-21, "5: OK" to "Plan 40-01, the arm probe: may it run once planned?" (2-3 Sonnet sessions, about
  0.15-0.30 USD, hard stop 0.40 USD; Claude posts the exact run plan before it starts).

## Runs and cost

| Label | Prompt | Session id | Model | Cost (USD) | is_error | Outcome | Evidence |
|-------|--------|------------|-------|-----------:|----------|---------|----------|
| a1 | a1.md (typed `/tddux:tddux-green`) | 91026940-79c6-44e8-a23c-dfa9dff3464e | claude-sonnet-5-5 | 0.0397 | false | typed command reached the mod as `command.run` | runs/a1.json, mod-log/1797832617364-0001 to 1797832625707-0013 |
| a2 | a2.md (model asked to load the skill) | 430f9af9-16e6-4268-8ad2-9d90ca6a1481 | claude-sonnet-5-5 | 0.0355 | false | model called the Skill tool | runs/a2.json, mod-log/1797832643398-0001 to 1797832651851-0014 |
| a3s | a3s.md (subagent calls the Skill tool) | 69691128-0c24-4dfd-9663-aca23f7f5bef | claude-sonnet-5-5 | 0.0903 | false | subagent started and called the Skill tool | runs/a3s.json, mod-log/1797832669827-0001 to 1797832686239-0019 |

- Total 0.1655 USD over 3 processes, inside the 0.40 USD stop (measured: readout totals line and costs.tsv, 3 rows,
  last running sum 0.1655). No re-run happened; a3s was the third process under the plan's rule (both a1 and a2
  answered their questions, so the subagent case ran).
- Ledger `ended_utc`: 05:57:06Z, 05:57:32Z, 05:58:06Z (measured: costs.tsv). The heavy-lock slot ran about
  05:56Z to 05:58Z, 06:56 to 06:58 local (reported by the main session; the lock was free at the readout, measured).
- The runner exits 1 on multi-turn runs, so each run was judged by the readout, which exits 0 (measured).

## What reached the mod

Typed command (a1, phase A-typed) and model-started step (a2, phase A-model). Order is the file sequence number.

| Event | Typed (a1) | Model-started (a2) |
|-------|-----------|--------------------|
| `command.run` | reached: `command` is `tddux:tddux-green`, `args` is empty (1797832618114-0002-command.run.json) | no file (0 of 14 events in a2) |
| `prompt.submit` | reached: `command` is `{name: "tddux:tddux-green", args: ""}`, `text` is `/tddux:tddux-green` (1797832618193-0003) | reached, no `command` field, `text` is the prompt sentence (1797832644086-0002) |
| `turn.start` | reached: `text` is `<command-message>tddux:tddux-green</command-message>` then `<command-name>/tddux:tddux-green</command-name>` (1797832618843-0004) | reached: `text` is the prompt sentence, no skill name (1797832644490-0003) |
| `skill.prompt` | no file (0 of 13 events in a1) | no file (0 of 14 events); the later `prompt.submit` 1797832645593-0005 carries a task-notification that the mod's `skill.prompt` hook was skipped because `cc-plugin-sec-default` runs first |
| Skill `tool.call` | no file (the typed command expands in the engine, no model Skill call) | reached: `input` is `{skill: "tddux:tddux-green"}`, no `agentId` (1797832645524-0004-tool.call.json) |
| `tool.check` for Bash | reached before the model's Bash command ran (1797832620068-0006) | reached (1797832646923-0007) |

- Order in a1: `command.run` (0002), `prompt.submit` (0003), `turn.start` (0004), first Bash `tool.call` (0005). All
  three signals come before the first Bash call (measured).
- Order in a2: Skill `tool.call` (0004), then first Bash `tool.call` (0006) (measured).
- Both sessions logged under the folder named by `TDDUX_GUARD_LOG_DIR`: every record has `logDirFrom` set to `env`
  (measured, every file in mod-log).
- The second turn of every session (B-later) has a plain `turn.start` text and no `command`, so a typed or Skill
  signal is not repeated on later turns (measured: 1797832623670-0009 for a1).
- The `skill.prompt` hook never arrived for a plugin mod in a1 or a2: the Phase 38 finding holds again (measured).

## Arm signal

typed command: `command.run`, field `command`, which is the plugin-prefixed skill name (`tddux:tddux-green`); match `^tddux:tddux-(red|green|refactor)$` and never `tddux-coach`. It arrives before the turn's first Bash call. `prompt.submit` `command.name` carries the same value and the `turn.start` text `<command-name>/tddux:tddux-green</command-name>` is a third copy to use only as a fallback (measured: a1 files 0002, 0003, 0004).

model-started step: Skill `tool.call`, field `input.skill`, the plugin-prefixed name (`tddux:tddux-green`); match `^tddux:tddux-(red|green|refactor)$` and never `tddux-coach`. It arrives before the turn's first Bash call. The model was asked for "the tddux-green skill" without the prefix and the raw value was still `tddux:tddux-green`, so the guard also tolerates the bare form `tddux-green` (inferred, one sample; the bare form was not seen) (measured: a2 file 0004).

Recommendation: the guard arms on both signals, per loop (`agentId` when present). Neither verdict is `none`, so R1 can hold as written for both cases.

## Subagent fields

- A general-purpose subagent started by the Agent tool raised its own events with an `agentId` (here
  `a4a790d31b6853dbe`): its `turn.start` (1797832673480-0005), its Skill `tool.call` with `input.skill`
  `tddux:tddux-green` (1797832675830-0006), its Bash `tool.call` (1797832677654-0007), its Bash `tool.check`
  (1797832677668-0008) and its `turn.complete` with `reason` `answer` (1797832680786-0011). Measured.
- The main loop's own events carry no `agentId`: the Agent `tool.call` (1797832673412-0004), the later
  `turn.complete` (1797832682270-0013) and the second-turn events. Measured.
- Documented: the types file declares `agentId` on `tool.call` and `turn.complete` and says a loop's events carry
  it (claude-code.d.ts, lines near 394-405 and 680-684). The measurement agrees.
- A subagent's Skill call can therefore be told apart from the main loop's, so the per-loop arm rests on measured
  fields (inferred consequence for plan 40-03: key the arm window by `agentId`, with no id for the main loop).

subagent fields: measured

## Env and log

- `$.env.get('TDDUX_GUARD_LOG_DIR')` returned the folder in all three sessions; no fallback folder was used
  (measured: `logDirFrom` is `env` in every record).
- `claude plugin validate` on the probe plugin reported one warning, no author information, and listed the hooks
  `session.start, turn.start, prompt.submit, command.run, skill.prompt, tool.call, tool.check{tool=Bash},
  turn.complete, session.end`. It marked `prompt.submit`, `command.run`, `tool.call` and `tool.check{tool=Bash}` as
  gating hooks with a `.catch`, and reported `env writes: nothing` (measured, re-run when this record was written).
- Harness deviations from Task 1: the dry-run output is one compact JSON line so the plan's `rg` check matches;
  `slot-guard.ps1` was also renamed to guard-40; `buildEnv` drops unknown variables, so `TDDUX_GUARD_LOG_DIR` is
  passed to the child conditionally; a `.catch` sits on every gating hook; two extra logged fields (`text` on
  `prompt.submit`, `args` on `command.run`).

## Open

- `tool.check` reached the mod for Bash in all three sessions, for the main loop and for the subagent (files
  1797832620068-0006, 1797832646923-0007, 1797832677668-0008; measured). This settles that `tool.check` is
  observable for Bash. Whether a `tool.check` hook can refuse a backgrounded Bash call (40-RESEARCH.md Pitfall 1)
  was not probed here, because the probe only logs.
- The sessions inherited Lars's user-scope allow list through `--settings` (for example `Bash(git *)`, `Bash(rm *)`),
  with `--allowedTools "Bash(git status:*)"` added on top. The plan's threat-model line "the allow list holds
  `git status` only" is therefore not accurate, as in Phase 38. Stub skill bodies and a throwaway repository kept
  the exposure small; nothing beyond `git status --short` ran (measured: Bash `tool.call` records show only that
  command). Later probe plans should state the allow list as inherited.
- Log quirk: in a3s the sequence number 11 is used by two files (a `turn.complete` and a `prompt.submit`) and
  number 10 has no file, and the main loop's first-turn `turn.complete` carries the phase label B-later. Phase
  labels follow the next prompt, so they can lag one event (inferred). Match by event and `agentId`, not by phase
  label or sequence number.
- User state: `user-state.ts compare` is expected to report the engine-written `projects` entry for the `repo-arm`
  folder in the user's Claude config (inferred from Phase 38; the compare was not run by the writer of this
  record). Lars removes that entry; this plan changed nothing in the user's config.
- The bare skill name `tddux-green` as a Skill `input.skill` value was not observed; one sample each only.

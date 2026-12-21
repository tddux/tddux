---
phase: 40-git-undo-guard-and-oracle-read-ban
plan: 01
requirements: [GUARD-02]
status: complete
---

# Phase 40, plan 40-01: arm probe summary

## Result

The arm signal is measured for both cases (details and file names in `40-ARM-PROBE.md`):

- typed command: `command.run`, field `command` = `tddux:tddux-green`, before the first Bash call.
- model-started step: Skill `tool.call`, `input.skill` = `tddux:tddux-green`, before the first Bash call.
- Subagent fields: measured. A subagent's Skill `tool.call` and `turn.complete` carry its `agentId`; the main loop's
  events carry none.
- The `skill.prompt` hook again never reached the plugin mod (Phase 38 finding, seen in a1 and a2).
- Recommendation for plan 40-03: arm on both signals, match `tddux:tddux-red|green|refactor` (plugin-prefixed),
  never `tddux-coach`. Neither verdict is `none`, so R1 can hold as written.

## What ran

- Free proofs (Task 1, reported by the main session): `claude plugin validate` on the probe plugin (re-run for the
  record: one warning about the missing author, four gating hooks listed with `.catch`), the type-check of the hooks
  module, the dry run showing hooks on and the 0.15 USD cap, and the ledger control that refused (exit 2).
- Paid sessions (Task 2), one at a time on Sonnet 5.5 inside one heavy-lock slot (about 05:56Z to 05:58Z, 06:56 to
  06:58 local), run through `run-spike.ts` in `D:/tmp/slim-claude-p/guard-40/`:

| Label | Session id | Cost (USD) | is_error |
|-------|------------|-----------:|----------|
| a1 | 91026940-79c6-44e8-a23c-dfa9dff3464e | 0.0397 | false |
| a2 | 430f9af9-16e6-4268-8ad2-9d90ca6a1481 | 0.0355 | false |
| a3s | 69691128-0c24-4dfd-9663-aca23f7f5bef | 0.0903 | false |

- Total 0.1655 USD over 3 processes (measured: readout totals), inside the 0.40 USD stop and inside Lars's
  approved envelope of 0.15-0.30 USD. No re-run; the third process was a3s, the subagent case.
- Readout command: `node D:/tmp/slim-claude-p/guard-40/readout.ts --runs D:/tmp/slim-claude-p/guard-40/runs
  --mod-log D:/tmp/slim-claude-p/guard-40/mod-log --expect-model claude-sonnet-5-5`. It reports the model as
  claude-sonnet-5-5 for all three runs.

## Deviations

- Harness (from Task 1): the dry-run output was reformatted to one compact JSON line so the plan's check can match
  it; `slot-guard.ps1` was also renamed to guard-40; the `buildEnv` allow list drops unknown variables, so
  `TDDUX_GUARD_LOG_DIR` is passed to the child conditionally; a `.catch` was added on every gating hook; two extra
  fields are logged (`text` on `prompt.submit`, `args` on `command.run`).
- The plan's threat-model line "the allow list holds `git status` only" was not accurate: the sessions inherited
  Lars's user-scope allow list through `--settings`, with `--allowedTools "Bash(git status:*)"` on top (the same
  as Phase 38). Stub skills and a throwaway repository kept the exposure small; only `git status --short` ran.
- `user-state.ts compare` was not run by the author of this record. It is expected to name the engine-written
  `projects` entry for the `repo-arm` folder; the entry exists for Lars to remove. Nothing under the user's config
  was written by this plan.
- Log quirk: in a3s one sequence number is used twice and another is missing, and a phase label can lag one event.
  Match events by name and `agentId`.

## Open for the next plans

- Plan 40-03 reads `## Arm signal` and the line `subagent fields: measured` in `40-ARM-PROBE.md`.
- Whether `tool.check` can refuse a backgrounded Bash call is not settled (the probe only logs); `tool.check`
  does reach the mod for Bash, for the main loop and for a subagent.

## Commit

Not committed by the writer of this file; the main session commits `40-ARM-PROBE.md` and this file as
`docs(40-01): record the arm probe`.

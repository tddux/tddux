# Plan 40-04 review gate, round 1

Reviewed: `git diff a1509c16..9c64ac26 -- .claude/mods tools/evals/package.json`, 2026-12-30. Reviewers: D = the deep bug
reviewer, Q = the code-quality reviewer (both `thermos-experimental`), T = `plugin-dev:skill-reviewer` on the texts and
manifests. Nothing blocks a merge, since nothing enables the mod yet; the Fix rows are due before plan 40-07 probes it.
The decisions below are Claude's (AFK run). "The store" is the sealed book folder.

## Fix

| Id | Finding | Change |
|----|---------|--------|
| F1 | D1 (major): a prompt's `@` path is read through the event `prompt.mention`, for which the engine raises no `tool.call`. A brief sent with the Agent tool may carry one | A third hook, on `prompt.mention`: when `mention` or `path` names the store and the caller may not read it, answer `{ deny: refusalText }`. Its `.catch` checks `next.called` first, then denies when the event names the store or cannot be read, as the guard's does. `oracle` and `oracle-reviewer` pass |
| F2 | D2 (major), T6, T7: a file list loses store paths without a word, so a list cut at the engine's limit can come back empty and untrue | Every `scrubbed` answer carries the notice in `context`, the engine's field for text the model reads after a result; context of other hooks stays in front of it. The separate last line in Grep content goes. The notice says that entries which name the store were left out, also those of other files that only mention it, which Read can open; for a truncated list it also says to search a narrower folder |
| F3 | D3: a root-level Glob by an oracle is scrubbed, against R8 and R9 | When something was dropped or withheld, look the caller up and hand back the engine's own object to a caller that may use that tool on the store. A clean result costs no lookup |
| F4 | D4: the tests pass when the guard's own matcher is narrowed | Assert that the guard and the mention hook have no matcher |
| F5 | D5, D14, Q5, T8: comments promise more than the code does | Header of `register.ts`: a hook that throws refuses calls that name the store; a module that does not load leaves the store unguarded; Lars repairs it from a terminal outside Claude Code, then `/reload-plugins`. `store-path.ts`: input that cannot be read counts as naming the store. The scrub's comment on who gets there is corrected |
| F6 | D6, T2: a withheld failure reads like a withheld success | Two texts. After an error: the call ended in an error and its output was withheld. After a success: it ended without an error, its output was withheld, and what it did stands, so it is not repeated |
| F7 | D7: shell output is withheld over `bashEditDiff`, a field the model never sees | Leave that one field out of a shell's check; every other field, known or not, still counts |
| F8 | D8, T1, T3, T4, T5: the texts give a false cause and advice that leads to a refusal | `withheldText`: a line of the output names the folder of the store; open a repository file with Read; narrow a git command with `-- <paths>`. `refusalText`: as T3 proposes, plus that a commit message goes in a file for `git commit -F`. Neither writes the folder's name |
| F9 | D8: Grep with a `glob` that only excludes the store is refused | A Grep `glob` that starts with `!` is not judged; the scrub still covers the result |
| F10 | D10: a colour code right before the folder's name hides it | Take terminal colour codes out of a text before the pattern is tested |
| F11 | D12: tools that open no file are refused over their text | Add `ReportFindings`, `SetGoal` and `ScheduleWakeup` to the message tools, each checked against the types file |
| F12 | Q1, Q2, Q4: the guard asks one question twice, looks the caller up twice, and carries two unions nobody narrows | `mayReadStore(tool, caller)` and `callerOf(agentId, agents)` (the type, `main` or `unknown`) replace `decideReadBan`, `ReadBanDecision` and `callerTypeOf`; one lookup serves the decision and the log; `ScrubDecision` is one interface |
| F13 | Q3: nothing says that CI does not type-check either `register.ts` | A comment in `tools/evals/tsconfig.guards.json` with the reason and the command |
| F14 | Q6, Q8: the same spellings in three test files, and tables far from their loops | Spellings live in `store-path.test.ts`; each `forEach` stands under its table |
| F15 | T9, T10: the plugin's description does not say it is not for users | T's wording in `plugin.json` and `marketplace.json` |

## Declined

- **D9, exempt plain `git show`, `git log`, `git diff` and `git blame`.** Measured by the reviewer: 13% of the last 300
  commits' `git show` output names the folder, 3% without `.planning/`. Better texts come first; the exemption adds a
  command parser to a guard whose value is that it is simple. To be weighed again with the log after plan 40-08, and
  put to Lars there.
- **D11, saved output files.** Accepted in the plan's threat model (T-40-18). Plan 40-08 names it first among the misses.
- **Q7, delete three tests of pure functions.** The plan asks for those rows by name.
- **D12, `Skill` and `Workflow` as message tools.** Whether `@` paths in their text are expanded is not known.

## Round 2: re-check of the merged fixes (75e58f0a)

F1 to F15 landed in 359ca9a1 to 65d3d3d2, merged in 75e58f0a. On the merged tree: 635 guard tests, 81 repository tests,
the type-check of `register.ts` and three plugin validators pass. Two rows changed form: F9 judges each pattern of a
`glob` by itself, and F3 made the shortcut for calls that name the store unneeded. A fresh reviewer then read the
change: no blocker, one unconfirmed major, four minors, and yes to probing in plan 40-07.

| Id | Finding | Decision |
|----|---------|----------|
| R1 | Major, unconfirmed: an `@` mention of a store folder raises no `prompt.mention` (the types say "a directory aside"), so a listing could reach any agent | Probe it in plan 40-07, in the main loop and in a brief to a subagent. If a listing arrives, a hook on `prompt.attachment` closes it before plan 40-08 |
| R2 | Minor: "ended without an error" is false for a shell command that was interrupted or still runs in the background, and the task id is lost | Fix before 40-07: a text for that state, which names the task id |
| R3 | Minor: the notice about dropped entries tells a caller that a guessed file name is in the store | Accepted: a silent, incomplete list misleads every ordinary search, while this gives away one guessed name at a time and no text |
| R4 | Minor: `-- <paths>` does not help when a commit message names the folder | Fix before 40-07: the advice also names a format without messages, such as `--format=%h` |
| R5 | Minor: the reason of a refused mention reaches only the debug log | Fix before 40-07: answer `{ type: null, context: [text] }` without calling `next`, which reads nothing and tells the model why |

R2 and R4 are in 4ae41b2d, R5 is in the commit that adds this line, each test-first; 639 guard tests and the type-check
pass. The gate is closed. R1 stays open as a probe of plan 40-07.

## Owed elsewhere

- **Plan 40-07 (probe):** whether an `@` path in an Agent brief raises `prompt.mention` for the subagent; whether the model
  reads the `context` notice, also when a list comes back empty; what it reads for a withheld error.
- **Plan 40-08 (`AGENTS.md`):** the misses, saved output first; oracles are started with the Agent tool, since a workflow's
  agents are in no list; a module that does not load leaves the store unguarded; MCP and LSP results are not scrubbed.

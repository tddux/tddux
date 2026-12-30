---
phase: 40-git-undo-guard-and-oracle-read-ban
plan: 04
subsystem: guards
tags: [oracle-firewall, plugin-mod, hooks-module, node-test, typescript]

requires:
  - phase: 40-02
    provides: tools/evals/tsconfig.guards.json, which already covers the mod's folder, and the check:guards script
  - phase: 40-03
    provides: the house form of a hooks module and its log function (plugins/tddux/hooks/register.ts)
provides:
  - .claude/mods, the repository-only marketplace tddux-dev with the plugin oracle-firewall
  - store-path.ts (namesStore, holdsStoreName, refusesOnFailure), which imports nothing
  - read-ban.ts (reachesStore, callerTypeOf, decideReadBan, refusalText, guardFailedText)
  - scrub.ts (scrubGlob, scrubGrep, decideScrub, withheldText, scrubFailedText, droppedLinesNotice)
  - register.ts with the guard first, the scrub second, a catch on each, and the log behind ORACLE_FIREWALL_LOG_DIR
  - register.test.ts, which drives the hooks module with a stand-in engine
affects: [40-07, 40-08]

actuals:
  tokens: 135000
  tasks: 3
  commits: 7
plan_head_before: a1509c169e9d8d3b11bf48ff52b378ce621d9560
plan_head_after: 726dd6579edc603fc3d5c9daeeb32d6638b26cdc

tech-stack:
  added: []
  patterns:
    - a thin hooks module over pure, table-tested decision modules
    - register.ts is loaded by URL in its test, so tsconfig.guards.json needs no engine types and no exclude
    - the scrub functions take the least of the engine's result types, and register.ts passes the engine's typed results in, so a renamed field fails the type-check

key-files:
  created:
    - .claude/mods/.claude-plugin/marketplace.json
    - .claude/mods/oracle-firewall/.claude-plugin/plugin.json
    - .claude/mods/oracle-firewall/hooks/hooks.json
    - .claude/mods/oracle-firewall/hooks/register.ts
    - .claude/mods/oracle-firewall/hooks/register.test.ts
    - .claude/mods/oracle-firewall/hooks/store-path.ts
    - .claude/mods/oracle-firewall/hooks/store-path.test.ts
    - .claude/mods/oracle-firewall/hooks/read-ban.ts
    - .claude/mods/oracle-firewall/hooks/read-ban.test.ts
    - .claude/mods/oracle-firewall/hooks/scrub.ts
    - .claude/mods/oracle-firewall/hooks/scrub.test.ts
  modified:
    - tools/evals/package.json

key-decisions:
  - "Each string and key of a tool input is tested by itself, never the serialized text, because an escaped line break puts a letter right before the folder name and hides it"
  - "No text the mod returns names the store folder; it says the sealed book store"
  - "Whatever still names the store after the scrub of a search is withheld whole, so a shell result and a result field the scrub does not know are covered by one rule"
  - "An errored result that names the store is withheld with a denial, which the model reads as an error"
  - "A log record's verdict says what was decided, and a separate failed field says that the hook had failed"

requirements-completed: []

coverage:
  - id: D1
    description: "The read-ban decision: callers, judged fields, message tools, spellings and the refusal text"
    requirement: ORCL-02
    verification:
      - kind: unit
        ref: ".claude/mods/oracle-firewall/hooks/read-ban.test.ts"
        status: pass
    human_judgment: false
  - id: D2
    description: "oracle and oracle-reviewer pass with Read and Glob"
    requirement: ORCL-03
    verification:
      - kind: unit
        ref: ".claude/mods/oracle-firewall/hooks/read-ban.test.ts"
        status: pass
    human_judgment: false
  - id: D3
    description: "When the guard fails, only a call that names the store or has no JSON form is refused"
    requirement: ORCL-02
    verification:
      - kind: unit
        ref: ".claude/mods/oracle-firewall/hooks/store-path.test.ts"
        status: pass
      - kind: unit
        ref: ".claude/mods/oracle-firewall/hooks/register.test.ts"
        status: pass
    human_judgment: false
  - id: D4
    description: "The scrub of search results, the withholding of other answers that name the store, and the catch of the scrub"
    requirement: ORCL-02
    verification:
      - kind: unit
        ref: ".claude/mods/oracle-firewall/hooks/scrub.test.ts"
        status: pass
      - kind: unit
        ref: ".claude/mods/oracle-firewall/hooks/register.test.ts"
        status: pass
    human_judgment: false
  - id: D5
    description: "The firewall log: off by default, one file per decision about the store, no text of the call in it"
    requirement: ORCL-02
    verification:
      - kind: unit
        ref: ".claude/mods/oracle-firewall/hooks/register.test.ts"
        status: pass
    human_judgment: false

duration: 32min
completed: 2026-12-30
status: complete
---

# Phase 40 Plan 04: oracle-firewall mod Summary

**The repository-only oracle-firewall mod refuses every caller except the two oracle agents when a tool call names the
sealed book store, takes store paths out of search results, withholds any other output that names the store, and can log
its decisions.**

Two workers built it: the first tasks 1 and 2, the second task 3. `requirements-completed` is empty because plan 40-07
measures both requirements on sessions and plan 40-08 enables the mod. Nothing enables it yet, and no session has run
it: everything below is unit-tested with a stand-in engine.

STORE below stands for the store's folder name.

## Commits

| Task | Commit | Subject |
|------|--------|---------|
| 1 | 8e5944fe | feat(40-04): add the oracle-firewall mod with its store pattern and first refusals |
| 2 | b5189dc0 | feat(40-04): decide the read ban by caller, tool and judged fields |
| 3 | 726dd657 | feat(40-04): scrub store paths from search results and add the firewall log |

`actuals.commits` is `git rev-list --count` over the range, so it also counts the planning and merge commits in it.
`actuals.tokens` is an estimate of characters divided by four over the diff and the files read; `basis` is left out.

## Accomplishments

- `store-path.ts`: the one pattern; `holdsStoreName(input)`, which tests every string and key; `refusesOnFailure(input)`,
  which the guard's catch asks and which also refuses an input with no JSON form.
- `read-ban.ts`: judged fields per tool as data, the message tools, the caller rule, the refusal text and the
  failed-guard text.
- `scrub.ts`: `scrubGlob` and `scrubGrep` drop names and lines that name the store and give back the same object when
  nothing is dropped. `decideScrub` passes a denial on, withholds an error that names the store, runs the search's own
  scrub, and withholds whatever still names the store, which is the whole rule for shells.
- `register.ts`: the guard on `tool.call` with no matcher, then the scrub on Glob, Grep, Bash, PowerShell and Monitor,
  each with its catch. When the scrub fails after the call ran, the result is withheld; before that, the call runs.
- The log: one file per decision about the store, with `ts`, `seq`, `event`, `tool`, `loop`, `caller`, `verdict`,
  `failed` and `namesStore`. A call that names no store and has nothing to scrub writes nothing.
- `check:guards` runs every test file of the mod's folder by pattern.

### Counts after a scrub

- Glob: `numFiles` is the number of names left. `totalMatches` and `countIsComplete` go.
- Grep: `numFiles` is the number of names left, or in count mode the number of lines left, and `numMatches` is their
  sum. `numLines` is the number of lines left, without the notice. `totalFiles` and `totalLines` go.
- The totals go because they would tell how many files the store holds.

## Rows first seen failing

| Row | Failing line |
|-----|--------------|
| five store spellings (relative, `./`, upper case, Windows, worktree copy) | `false !== true` |
| folder names that go on with `-notes` or `_x`, and the database vendor's domain | `true !== false` |
| the main loop is refused a Read in the store | `'pass' !== 'refuse'` |
| the oracle agent passes with a Read in the store | `'refuse' !== 'pass'` |
| the main loop passes with a Read outside the store | `'refuse' !== 'pass'` |
| when the guard fails: a command with the store at the start of a line | `false !== true` |
| when the guard fails: an input that cannot be serialized | `TypeError [Error]: Converting circular structure to JSON` |
| oracle Glob, oracle-reviewer Glob and oracle-reviewer Read in the store pass | `'refuse' !== 'pass'` |
| a Bash command with the store at the start of a line is refused | `'pass' !== 'refuse'` |
| Grep for the folder name, Edit of a text that names it, Bash whose description names it | `'refuse' !== 'pass'` |
| the ten message tools | `'refuse' !== 'pass'` |
| a call that names no store passes without asking for the agent list | `+ listed: 1` against `- listed: 0` |
| Glob list with a store path (relative, `./`, Windows, folder with a space) | `+ numFiles: 3` against `- numFiles: 2` |
| Glob list with no store path, empty, or scrubbed before | `Values have same structure but are not reference-equal` |
| Glob totals after a drop | `+ totalMatches: 40` |
| Grep file list | `+ numFiles: 2` against `- numFiles: 1` |
| Grep content | `+ numLines: 4` against `- numLines: 2`, and no notice |
| Grep results with nothing to drop, or scrubbed before | `Expected "actual" to be reference-equal to "expected"` |
| Grep counts | `+ numMatches: 45` against `- numMatches: 5` |
| Grep result that loses a file name and keeps its content | `- content: '1:x'` |
| shell stdout, stderr and an unknown field that name the store | `+ verdict: 'passed'` against `- verdict: 'withheld'` |
| an error whose text or stored result names the store | `+ verdict: 'passed'` against `- verdict: 'withheld'` |
| a scrubbed search as an answer, with other hooks' context kept | `+ verdict: 'withheld'` against `- verdict: 'scrubbed'` |
| the ten rows of the second registration | `TypeError [Error]: not a function` |
| the nine log rows | `0 !== 1` |

`test-after`, green on their first run: a shell result and an error that name no store, a denied search, a search with
nothing to drop as an answer, a search that still names the store after its scrub, the three texts, the two calls that
write no log, the log with no folder named, a log that cannot be written, two decisions that get two log files, and the
remaining rows of tasks 1 and 2.

## Seeded faults

- Tasks 1 and 2: 44 faults on scratch copies of the hooks folder, all caught, and each of the 83 rows failed on one.
- Task 3: 55 more faults on scratch copies. Two passed unseen at first (a denial run through the scrub, and a log number
  that never rises). One row was changed and one added, and the rerun caught all of them. Every task 3 row failed on at
  least one. The task 2 row "Read with no path" was not turned red in this run; three of the older faults no longer fit
  the new text of `register.ts`.

On the real files, put back with Edit:

| Fault | Result |
|-------|--------|
| the Read-and-Glob rule for the oracles removed | oracle Grep, oracle Bash and oracle-reviewer Write rows fail: `'pass' !== 'refuse'` |
| the pattern's lookahead removed | the `-notes` and `_x` rows fail in both test files: `true !== false`, `'refuse' !== 'pass'` |
| the pattern widened to match the empty string and the word without its dot | the `oracle.md`, vendor domain and empty-string rows fail: `true !== false` |
| `stderr` left out of the check in `decideScrub` | the standard error row fails (the output comes back where `- deny: 'oracle-firewall: ...'` is expected), and so does the PowerShell row of `register.test.ts` |
| a field of `GlobResult` renamed | the type-check of `register.ts` fails: `error TS2345`, the property is missing in the engine's type |

## Message tools against the types file

Claude Code 2.1.358, tool table at line 26037 on. Present: Agent, SendMessage, SendUserMessage, TodoWrite, TaskCreate,
TaskUpdate, AskUserQuestion, PushNotification, WrapUp. **Absent: SubagentHandback.** It exists at run time (both workers
had it) and stays on the list. All judged file and shell tools, SendFile and SendUserFile are present.

## Checks, after task 3

| Check | Result |
|-------|--------|
| `npm --prefix tools/evals run check:guards` (includes `tsc -p tsconfig.guards.json`) | exit 0, 545 of 545 |
| tsc on `register.ts` with the types of 2.1.358 | exit 0 |
| `claude plugin validate .claude/mods` | exit 0, no finding |
| `claude plugin validate .claude/mods/oracle-firewall` | exit 0, passed with warnings |
| `claude plugin validate .` | exit 0, no finding |
| `identity` and `mutation-rows` tests | exit 0, 79 of 79 |
| `on('tool.call'` in `register.ts` | 2 |
| `.catch(` in `register.ts` | 2 |
| process calls, planning ids and non-ASCII characters in `.claude/mods` | none |
| `.claude/settings.json` absent; `.claude/agents` unchanged since 5d4ec803; no `firewall` path in `plugins/tddux` | yes |

Both reports on the mod, `.claude/mods` and `.claude/mods/oracle-firewall`, say:

```text
./register.ts hooks: tool.call, tool.call{tool=Glob|Grep|Bash|PowerShell|Monitor}
./register.ts gating hook with .catch: tool.call
./register.ts gating hook with .catch: tool.call{tool=Glob|Grep|Bash|PowerShell|Monitor}
./register.ts calls: $.agent.list (via listAgents), $.env.get (via log), $.fs.write (via log)
./register.ts env writes: nothing
./register.ts env reads: ORACLE_FIREWALL_LOG_DIR
```

The plugin report adds warnings: no icon, and its own type-check of the `*.test.ts` files does not know `node:test`,
`node:assert/strict` or `import.meta.url`. No tool call of either session was refused with the mod's text.

## Deviations from Plan

**By decision of the orchestrator, for task 3**

1. An errored result that names the store is withheld, not returned as it came. The types file lets a hook return
   `{ deny }` or an object marked `isError: true`, but says that core sets the mark. A denial is documented as "the model
   receives the text as an error result", so the mod returns `{ deny }`. What the model reads for a denial after an
   error is not spelled out there and was not measured.
2. A Grep text result that loses lines ends with one notice that lines naming the sealed store were left out. It is not
   added again when a scrubbed result is scrubbed again. **A file list (Glob, and Grep in `files_with_matches` mode) has
   no place for a notice**, so a caller reads a cut list as a shorter or an empty one.

**By instruction of the orchestrator's briefs:** `npm --prefix tools/evals ci` ran in each worktree; `D:/tmp` was read as
`C:/tmp`; `rg` is not installed, so its checks ran with grep or the Grep tool; the Phase 38 spike mod is gone, so the
module follows the research and the engine's types; `register.test.ts` is an extra file.

**In the work**

1. [Rule 1 - Bug] The plan's catch asks `namesStore(JSON.stringify(e))`. A line break before the folder name is
   serialized as a backslash and an `n`, so the pattern saw a letter and passed the call. Each string is now tested by
   itself (b5189dc0).
2. `check:guards` names the mod's tests by a pattern, not by three paths, so task 3 did not change
   `tools/evals/package.json`. The criterion that wants the three file names on that line cannot hold as written.
3. The refusal and the failed-guard text say what happened and what to do next, and name no folder.
4. The tool-field table, the spelling rows and the message-tool rows each went in as one edit.
5. Shells have no function of their own that looks at `stdout` and `stderr`. Any answer that still names the store after
   the scrub is withheld, which also covers the other text fields of a shell result. The seeded `stderr` control left
   that field out of the check.
6. Whether a call is exempt because its input names the store is asked of `reachesStore`, the guard's own question, so
   `scrub.ts` has no second function for it.
7. The scrub's catch returns `scrubFailedText`, not the withheld text, because the output was not seen to name the store.
8. The log has no verdict `failed`. The verdict says what was decided, and `failed: true` marks a decision made by a
   catch handler. `withheld` or `passed` on the scrub's side is therefore readable after a failure too.
9. A scrubbed answer keeps the `context` that other hooks attached; the plan's form would have dropped it.

## Known limits, for the list of plan 40-08

- The Windows short name of the folder (`ORACLE~1`) is not matched. Not tested on disk.
- A tool that is not on the message list is judged by every string, so a Skill call, a CronCreate prompt or a
  ThreadsSendMessage that names the store is refused.
- While the guard fails, a brief to an oracle or an Edit whose new text names the store is refused too.
- A Grep for the folder name itself outside the store loses every hit that names it; the notice says so. So does any
  line of a repository file that names the store, `.gitignore` and `AGENTS.md` included, and a shell command that prints
  such a line is withheld whole.
- Shell output is missed where a letter or digit comes right before the folder name: after a colour code
  (`--color=always`) or after an escaped line break in printed JSON. By the pattern; not tested.
- A large shell output is saved to a file, which a later Read can open unscrubbed.
- The log looks the caller up again after the decision, so its `caller` could differ if the agent list failed only once.

## For plan 40-07 to look at on a session

- That Grep shows its notice when every line was dropped and `numLines` is 0.
- What the model reads when an errored command is withheld.

## Still to come

CI on the branch, the fixture probes (plan 40-07) and the enabling (plan 40-08).

The orchestrator's review gate closed on 2026-12-30 after two rounds; `40-04-REVIEW-GATE.md` has every finding. It
changed parts of what this summary describes: a third hook on `prompt.mention`, separate texts for a command that ended,
failed or is unfinished, a notice in `context` on every scrubbed search, and colour codes taken out before the check.

## Self-Check: PASSED

The files exist, the three commits are ancestors of HEAD, and `uat.classify-coverage` reads all five coverage rows.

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
  - register.ts with the guard on every tool call; the scrub and the log are still to come
  - register.test.ts, which drives the hooks module with a stand-in engine
affects: [40-07, 40-08]

actuals:
  tokens: 70000
  tasks: 2
  commits: 2
plan_head_before: a1509c169e9d8d3b11bf48ff52b378ce621d9560
plan_head_after: b5189dc0c4e1dcf4b5cd4119c64b799610fb5182

tech-stack:
  added: []
  patterns:
    - a thin hooks module over pure, table-tested decision modules
    - register.ts is loaded by URL in its test, so tsconfig.guards.json needs no engine types and no exclude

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
  modified:
    - tools/evals/package.json

key-decisions:
  - "Each string and key of a tool input is tested by itself, never the serialized text, because an escaped line break puts a letter right before the folder name and hides it"
  - "No text the mod returns names the store folder; it says the sealed book store"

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
    description: "The scrub of search results and the firewall log"
    requirement: ORCL-02
    verification: []
    human_judgment: true
    rationale: "Not built yet: task 3 is handed to the next worker."

duration: 15min
completed: 2026-12-30
status: partial
---

# Phase 40 Plan 04: oracle-firewall mod Summary (partial: tasks 1 and 2 of 3)

**The repository-only oracle-firewall mod refuses every caller except the two oracle agents when a tool call names the
sealed book store. The scrub of search results and the log are not built.**

The orchestrator asked for a hand-off after task 2. `requirements-completed` is empty because the scrub is part of
ORCL-02, and plan 40-07 measures both requirements on sessions. Nothing enables the mod.

STORE below stands for the store's folder name.

## Commits

| Task | Commit | Subject |
|------|--------|---------|
| 1 | 8e5944fe | feat(40-04): add the oracle-firewall mod with its store pattern and first refusals |
| 2 | b5189dc0 | feat(40-04): decide the read ban by caller, tool and judged fields |
| 3 | none | not started; no file of it exists |

`actuals.tokens` is an estimate of characters divided by four over the diff and the files read; `basis` is left out.

## What tasks 1 and 2 built

- `store-path.ts`: the one pattern; `holdsStoreName(input)`, which tests every string and key; `refusesOnFailure(input)`,
  which the guard's catch asks and which also refuses an input with no JSON form.
- `read-ban.ts`: judged fields per tool as data, the message tools, the caller rule, the refusal text and the
  failed-guard text.
- `register.ts`: the guard on `tool.call` with no matcher, and its catch. The agent list is asked for only when a call
  names the store.
- `check:guards` runs every test file of the mod's folder by pattern.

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

The other rows passed on their first run (`test-after`). 44 seeded faults on scratch copies of the hooks folder were all
caught, and each of the 83 rows failed on at least one of them.

## Seeded controls on the real files, put back with Edit

| Fault | Result |
|-------|--------|
| the Read-and-Glob rule for the oracles removed | oracle Grep, oracle Bash and oracle-reviewer Write rows fail: `'pass' !== 'refuse'` |
| the pattern's lookahead removed | the `-notes` and `_x` rows fail in both test files: `true !== false`, `'refuse' !== 'pass'` |
| the pattern widened to match the empty string and the word without its dot | the `oracle.md`, vendor domain and empty-string rows fail: `true !== false` |
| the stderr check removed | open: task 3 |

## Message tools against the types file

Claude Code 2.1.358, tool table at line 26037 on. Present: Agent, SendMessage, SendUserMessage, TodoWrite, TaskCreate,
TaskUpdate, AskUserQuestion, PushNotification, WrapUp. **Absent: SubagentHandback.** It exists at run time (this worker
had it) and stays on the list. All judged file and shell tools, SendFile and SendUserFile are present.

## Checks

| Check | Result |
|-------|--------|
| `node --test` on store-path and read-ban | exit 0 |
| `npm --prefix tools/evals run check:guards` (includes `tsc -p tsconfig.guards.json`) | exit 0, 491 of 491 |
| tsc on `register.ts` with the types of 2.1.358 | exit 0 |
| `claude plugin validate .claude/mods` | exit 0, no finding |
| `claude plugin validate .claude/mods/oracle-firewall` | exit 0, passed with warnings |
| `claude plugin validate .` | exit 0, no finding |
| `identity` and `mutation-rows` tests | exit 0 |
| task 1 and task 2 counts by grep | as the plan expects |
| `.claude/settings.json` absent; `.claude/agents` unchanged since 5d4ec803; no `firewall` path in `plugins/tddux` | yes |

Both reports on the mod, `.claude/mods` and `.claude/mods/oracle-firewall`, say:

```text
./register.ts hooks: tool.call
./register.ts gating hook with .catch: tool.call
./register.ts calls: $.agent.list (via listAgents)
```

The plugin report adds warnings: no icon, and its own type-check of the `*.test.ts` files does not know `node:test`,
`node:assert/strict` or `import.meta.url`. No tool call of the session was refused with the mod's text.

## Deviations from Plan

**By instruction of the orchestrator's brief:** `npm --prefix tools/evals ci` ran in the worktree; `D:/tmp` was read as
`C:/tmp`; `rg` is not installed, so its checks ran with grep; the Phase 38 spike mod is gone, so the module follows the
research and the engine's types; `register.test.ts` is an extra file; the run stops after task 2.

**In the work**

1. [Rule 1 - Bug] The plan's catch asks `namesStore(JSON.stringify(e))`. A line break before the folder name is
   serialized as a backslash and an `n`, so the pattern saw a letter and passed the call. Each string is now tested by
   itself (b5189dc0).
2. `check:guards` names the mod's tests by a pattern, not by three paths. The task 3 criterion that wants the three file
   names on that line cannot hold as written.
3. The refusal and the failed-guard text say what happened and what to do next, and name no folder.
4. The tool-field table, the spelling rows and the message-tool rows each went in as one edit.

## Known limits, for the list of plan 40-08

- The Windows short name of the folder (`ORACLE~1`) is not matched. Not tested on disk.
- A tool that is not on the message list is judged by every string, so a Skill call, a CronCreate prompt or a
  ThreadsSendMessage that names the store is refused.
- While the guard fails, a brief to an oracle or an Edit whose new text names the store is refused too.

## Handoff

### Test list left for task 3 (`scrub.ts`, `scrub.test.ts`, then `register.ts` and `register.test.ts`)

1. File lists: a relative, a backslash, a `./` and a folder-with-a-space store path is dropped. A list with no store
   path, an empty list and a scrubbed list come back as the same array.
2. Lines: a line that names a store path anywhere is dropped; text without one comes back unchanged.
3. Glob and Grep results: names, content lines and count lines dropped, counts follow, the same object when nothing is
   dropped.
4. Shell results, Bash and PowerShell: a store line in stdout withholds, one in stderr withholds, neither passes.
5. Exempt calls: the call's own input names the store (`reachesStore` answers it), a denial, Monitor.
6. The withheld text holds no path from the output and no marker word.
7. `register.test.ts`: the scrub is the second registration (`run(1, ...)`). A scrubbed Glob, an unchanged result as the
   very same object, a withheld Bash, the catch with `next.called` true and false, and the log on and off. The stand-in
   engine needs `env.get` and `fs.write`, and the log must hold no command, path or result line.

### Open points for the next worker

- **Errored results.** The plan returns them as they came. A command that exits non-zero probably arrives as
  `isError: true` with its output as text (inferred, not measured), so a `find` or `rg` that prints store paths and
  fails would leak them. This worker meant to withhold an errored result whose `text` or `result` names the store, as
  a recorded deviation. What the model reads for a deny after an error is not in the types file.
- **Counts.** Leave out `totalMatches`, `countIsComplete`, `totalFiles` and `totalLines` once something is dropped: they
  would give the store's file count away, and all four are optional. In count mode take the dropped lines out of
  `numFiles` and `numMatches`. The meaning of the Grep counts per mode has no comment in the types file.
- **Catch text.** When the scrub itself throws, the output was not seen to name the store, so it needs a text of its own.
  Fail closed: go by the tool name, so that a result without its expected field throws and is withheld.
- **Log.** Decide, then log, then return, in the catch too. `passed` only for an oracle that was checked. The form to
  copy is `log` in `plugins/tddux/hooks/register.ts`; the env name is `ORACLE_FIREWALL_LOG_DIR`.
- **Silent drops.** A Grep for the folder name itself will report no lines, since every hit names it. The plan adds no
  notice; tell the orchestrator or plan 40-08.
- A large shell output is saved to a file (`persistedOutputPath`), which a later Read can open unscrubbed.

### Types file, `C:/tmp/slim-claude-p/guard-40/types/claude-code.d.ts`

| Line | Fact |
|------|------|
| 31401 | Glob: `durationMs`, `numFiles`, `filenames: string[]`, `truncated`, optional `totalMatches`, `countIsComplete`, `timedOut`, `stoppedByMessage`, `cwd` |
| 31421 | Grep: optional `mode` (`content`, `files_with_matches`, `count`), `numFiles`, `filenames: string[]`, optional `content: string`, `numLines`, `numMatches`, `totalFiles`, `totalLines`, `appliedLimit`, `appliedOffset`, `timedOut`, `stoppedByMessage`, `cwd` |
| 30967 | Bash: `stdout`, `stderr`, `interrupted`; `persistedOutputPath` at 31023 |
| 31683 | PowerShell: `stdout`, `stderr`, `interrupted`; `persistedOutputPath` at 31695 |
| 31599 | Monitor: `taskId`, `timeoutMs`, optional flags; no output |
| 20963 | `ToolCallResult`: `{ deny }`, or `{ result, context?, ref?, text?, isReadOnly? }`, or `{ isError: true, result: unknown, text? }` |
| 20968 | a deny after an answer without error: the model reads `<tool> ran, and a plugin withheld its result: <text>` |
| 10041 | `next(e)` types its result by the tool `e` is narrowed to, so call `next(e)` inside each `e.tool` branch |
| 1774 | `next.called` in a catch: the handler runs once the call has settled, and a later `next(e)` replays it |

### Acceptance criteria still open

- All of task 3's, and its verify block, `scrub.test.ts` in `check:guards` through the pattern included.
- The seeded stderr control.
- `on('tool.call'` twice in `register.ts`, two `.catch(`, the env name in the validator's report.
- This SUMMARY's `status`, coverage row D4 and `requirements-completed`.

### Machine notes

`npm ci` ran in this worktree only. The scripts used here are in
`C:/Users/larsb/AppData/Local/Temp/claude/s/195140791754/scratchpad/exec-40-04/`: `checks.sh` (all checks), `t.sh` (the
mod's tests, failures only), `seed.ts` (faults on a scratch copy; a JSON file of extra faults is its second argument) and
`commit.sh`, which has this worktree's path written in it.

## Still to come after task 3

The orchestrator's review gate, CI on the branch, the fixture probes (plan 40-07) and the enabling (plan 40-08).

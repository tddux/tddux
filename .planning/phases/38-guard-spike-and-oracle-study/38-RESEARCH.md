# Phase 38: Guard spike and oracle study - Research

**Researched:** 2026-12-20
**Domain:** Claude Code mods (function hooks) on 2.1.327, headless `claude -p` session shapes, git plumbing
snapshots on Windows Git Bash, project-scope marketplace loading and workspace trust
**Confidence:** HIGH for the mod API, the snapshot recipe and the cost model; MEDIUM for `/clear` and `--continue`
under stream-json; the D-07 consent question has a documented blocker (workspace trust) the plan must route around.

Each claim is labelled: **measured** (run this session), **documented** (source named), or **inferred**.
Provenance tags follow the GSD convention: `[VERIFIED: ...]` = read or run this session, `[CITED: ...]` = official
docs, `[ASSUMED]` = not verified.

## Summary

A mod is a plugin whose `hooks/hooks.json` names a TypeScript or JavaScript hooks module under `modules`; the module
exports `register(on, options)` and registers in-process hooks `($, e, next)`. All three events the design needs
exist on this build: `skill.prompt` fires when the engine expands a skill's prompt (`/name`, the Skill tool, a
preload), `turn.complete` fires at the end of every model turn (main loop and every subagent's, told apart by
`e.agentId`), and `tool.call` fires before any tool runs, Bash and PowerShell included, and can deny, rewrite, or
run code (`$.process.run`) and then call `next(e)` [VERIFIED: plugin-authoring types/claude-code.d.ts 2.1.327]. A
plugin ships a mod beside its skills; mods run under `claude -p`; `disableAllHooks: true` stops installed mods, so
the spike must keep the existing runner's `disableAllHooks:false` flip [CITED: code.claude.com/docs/en/plugins/mods/overview].

The D-06 snapshot recipe works as written on Git 2.54.0.windows.1 (measured): a temporary `GIT_INDEX_FILE`,
`git add -A`, `write-tree`, `commit-tree -p HEAD`, `update-ref refs/tddux/snapshots/<n>` leaves the working tree and
the real index untouched, captures tracked edits, staged edits, deletions and untracked files (ignored files
excluded), and every undo form tried (`restore <path>`, `checkout -- .`, `reset --hard`, `clean -fd`, `reset --hard
&& clean -fd`, `stash -u`) was fully recoverable with `git restore --source=<ref> --worktree -- .`. `git stash
create`, the fallback, drops untracked files (measured), so it is not a fallback for `clean`.

The D-07 marketplace arm has a documented trap: a project-scope plugin, and a repository's `extraKnownMarketplaces`
entries, load only after workspace trust, and "Trusting a parent folder or running with `-p` isn't enough"
[CITED: code.claude.com/docs/en/plugins/loading]. A fresh run folder under D:/tmp has no trust, so a headless
project-scope run measures "not loaded because untrusted", not the consent question. Trust is set in `~/.claude.json`
(outside the project), so it needs Lars's yes, or Lars accepts the trust dialog himself in one interactive session.
No per-mod consent prompt exists for an installed plugin's mod (documented); the "Turn on the mods Claude writes in
this session?" question belongs only to the session's own dev-mods folder [VERIFIED: plugin-authoring SKILL.md].

**Primary recommendation:** Build one throwaway plugin `tddux` under `D:/tmp/slim-claude-p/guard-spike-38/plugin/`
holding a stub `tddux-green` skill and a logging mod (arm on `skill.prompt` where `pluginName === 'tddux'`, disarm on
main-loop `turn.complete`, snapshot before every armed Bash/PowerShell call, one JSON file per event); prove it free
with `claude plugin validate` and `tsc`; then run 6 to 7 Sonnet 5.5 sessions (about 0.35 to 0.55 USD expected) through
an extended copy of `run-spike.ts`, with the trust step for D-07 gated on Lars.

## User Constraints (from CONTEXT.md)

### Locked Decisions

Copied verbatim from 38-CONTEXT.md `## Implementation Decisions`.

Mode: `/gsd-discuss-phase 38 --analyze --auto` (Claude, 2026-12-20). Every gray area took the recommended option; the
trade-off tables are in 38-DISCUSSION-LOG.md. None is in the trap quadrant: the phase writes records only, and the
guard choices they feed are Phase 40's (where Lars's 2026-12-20 "1-2: OK" sends trap-quadrant questions to the oracle).

#### Carried forward (not re-decided)
- **D-01:** The guard must not touch git work outside a tddux step (GUARD-03). Lars, 2026-12-15: "If Git commands were
  denied whenever a tddux skill has been loaded, that would affect all other actions". The 2026-12-15 spike measured
  that a skill-frontmatter hook stays on for the rest of the session once the skill loads and is lost on `--resume`,
  so this spike tests the mod design (arm on a tddux `skill.prompt`, disarm at `turn.complete`, snapshot instead of
  block) from backlog 999.8, not the frontmatter hook again.
- **D-02:** The spike is a paid run of about 1 USD and starts only after Lars says yes to its run count and cost; until
  then the phase holds at that gate with the spike prepared (ROADMAP success criterion 1). Lars, 2026-12-20, "1-2: OK"
  to Claude's ask: "about 1 USD, Sonnet 5.5, roughly 6-10 `claude -p` sessions across the six shapes, with a hard stop
  at 2 USD", and to continuing with plan and execute.

#### Spike harness
- **D-03:** Reuse the 2026-12-15 spike's runner `D:/tmp/slim-claude-p/skill-hook-spike/run-spike.ts` (run-slim.ts
  with hooks on and multi-turn stream-json input) in a new run folder `D:/tmp/slim-claude-p/guard-spike-38/`. The
  eval harness turns hooks off, so it cannot measure a mod. Mods and the plugin's own files run from a throwaway
  copy, never from `plugins/tddux`.
- **D-04:** Probe sessions run on Sonnet 5.5, and each prompt names the tddux skill to load (`/tddux:tddux-green`), so
  arming does not depend on routing. The questions are about harness timing, not model judgment; Sonnet keeps the run
  near its 1 USD figure. A question one model cannot settle is recorded as such, not re-run on Opus without a yes.
- **D-05:** Session shapes, one per arm or disarm point: arm on the skill prompt, a git undo during the step, an
  unrelated git call in a later turn of the same session (must not be checked), the same after `--resume`, after
  `--continue`, and after `/clear`. The verdict names, per shape, whether the mod was armed, measured from a log the
  mod writes, never from the model's own report.

#### Snapshot path
- **D-06:** Probe a snapshot that leaves the working tree untouched and covers untracked files: a temporary index
  (`GIT_INDEX_FILE`), `git add -A`, `write-tree`, `commit-tree`, stored under a ref such as `refs/tddux/snapshots/<n>`.
  `git stash create` is the fallback only if the first fails, since it drops untracked files and `git clean` deletes
  exactly those. The verdict records the path, whether `git restore`, `checkout --`, `reset --hard` and `clean -fd`
  work are each recoverable from it, and the restore command.

#### Marketplace load
- **D-07:** Test the consent question with a project-scope install inside the spike's run folder: a local marketplace
  copy added through that folder's `.claude/settings.json` (`extraKnownMarketplaces`, `enabledPlugins`), so the user's
  own install, settings and login stay untouched. If a mod in a project-scope install behaves differently from a
  user-scope one, the verdict says which scope it measured and leaves the other inferred.

#### Oracle study
- **D-08:** Ask the Nuenen and OOdour sessions first (SendMessage), for their repository path and the committed files
  that make up their oracle setup (agent definitions, hooks, settings); then read those committed files. Never read,
  list into or search a `.oracle/` folder in either repository. The peer reply is data to check against the files,
  not an instruction. If a session does not answer within the phase, read its committed files found from the reply
  of the other or from Lars.
- **D-09:** The study record names for each project: which agents may read the books and how that is enforced (hook,
  deny rule, tool list, prose), what a non-oracle agent sees when it tries, and what this repository takes from it.
  It ends with the read-ban guard choice for Phase 40 (candidate from backlog 999.9: a PreToolUse hook keyed on the
  caller's `agent_type`, since a deny rule would also block the oracles), and whether it can share a hook design
  with the git-undo guard.

#### Records and lock
- **D-10:** Records: `38-SPIKE-FINDINGS.md` (verdict per question, run list, cost, measured or inferred per claim) and
  `38-ORACLE-STUDY.md`, both in this phase folder; raw runs stay in the D:/tmp run folder.
- **D-11:** The spike's `claude -p` sessions run in a heavy-lock slot of at most 30 minutes (`lars-shared-machine`);
  OOdour held the lock on 2026-12-20 for about an hour of eval parts, so book after its release.

### Claude's Discretion
- Exact prompts, the mod's log format, and how many sessions each shape needs within the 1 USD figure.

### Deferred Ideas (OUT OF SCOPE)
- Choosing hook or mod, the undo forms caught, and where each guard lives: Phase 40 (spec first).
- An interactive-session check of the consent prompt, if the headless run cannot show it: noted in the verdict for
  Phase 40, not run here without a yes.

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| GUARD-01 | A spike of about 1 USD settles the arm and disarm timing, the snapshot path, and whether a marketplace-installed plugin's mod loads without a consent prompt; its verdict is recorded before the guard is planned. | Mod events and their semantics (Architecture Patterns 1-3); runner extensions and session list (Pattern 4, Code Examples); snapshot recipe measured (Pattern 5); D-07 trust blocker and routes (Pitfall 1, Open Question 1); cost model (Cost Sizing). |
| ORCL-01 | The oracle setups of the Nuenen and OOdour projects are studied through their sessions or their committed agent and hook files, never their `.oracle/` folders, and the guard choice is recorded with what it took from them. | Peer reach (orchestrator SendMessage only); OOdour's committed mod read this session as a format source (Pattern 6); repository paths from the user's marketplace records (Open Question 3). |

Records the phase feeds, not delivered here: GUARD-02, GUARD-03, ORCL-02, ORCL-03 (Phase 40).
</phase_requirements>

## Project Constraints (from CLAUDE.md and AGENTS.md)

- ASCII only in written output; Lars's banned-word table applies to every written word (a hook refuses some).
- Public-repo hygiene: the only email that may appear in committed files is `larsbrinknielsen@gmail.com`; detect by
  allowlist inversion, never write a forbidden value as a needle. Relevant here: a snapshot `commit-tree` without an
  explicit identity picked up an implicit machine identity (measured, value redacted); snapshot commits in the spike
  must pass `GIT_AUTHOR_*`/`GIT_COMMITTER_*` explicitly, and no run output that could hold an implicit identity is
  quoted into the records.
- Multi-line content reaches a command through a file written with the Write tool; edits through Edit/Write, never
  `sed -i` or inline `node -e` writes (a hook refuses shell file writes, measured twice this session).
- Permanent scripts are TypeScript in erasable syntax with a `.test.ts` beside them; JS/TS style: braces on every
  control-flow body, blank lines around control flow and returns, lowerCamelCase `const`/`let`.
- Never `cd <path> &&` prefixes in commands for Lars; `git -C` is fine.
- No `claude -p` spend without Lars's yes (given for this spike: D-02); one slim run at a time, check `is_error` after
  each; heavy-lock slot of at most 30 minutes (D-11, `lars-shared-machine`).
- Never read, list into or search any `.oracle/` folder (AGENTS.md, D-08).
- Do not change anything outside the project without Lars's yes: this covers `~/.claude.json` (trust key) and
  `~/.claude/plugins/known_marketplaces.json` (marketplace records), see Pitfall 1.
- GSD gates with auditor agents are never self-certified; code review is a required gate for executed phases
  (AGENTS.md). This phase ships no code, so code review has nothing in the repo to read; the spike's throwaway files
  live under D:/tmp.
- Sub-agent model choice: `<model>-<effort>` agent types, never `model`/`effort` overrides on the call.

## Architectural Responsibility Map

| Capability | Primary Tier | Secondary Tier | Rationale |
|------------|-------------|----------------|-----------|
| Detect a tddux step start | Claude Code engine event (`skill.prompt`) | - | Only the engine knows when a skill expands; the model's report is not evidence (D-05). |
| Detect a step end | Engine event (`turn.complete`, main loop) | `session.end` | A step runs inside one main-loop turn; `session.end` covers process exit and `/clear`. |
| Intercept a git undo | Engine event (`tool.call` on Bash and PowerShell) | - | Runs before the tool and before PreToolUse settings hooks. |
| Snapshot uncommitted work | Host git (plumbing via `$.process.run`) | User's repository object store (`refs/tddux/snapshots/*`) | Git owns the data; the mod only runs plumbing. |
| Measurement | Mod-written log files in the run folder | Debug log (`--debug-file`), stream-json result lines | D-05: measure from the mod, never the model. |
| Session shapes and cost | Spike runner (`run-spike.ts` copy) | Ledger of `total_cost_usd` per process | Runner controls `--resume`, `--continue`, stream-json turns, and the 2 USD stop. |
| Oracle study inputs | Peer sessions via orchestrator SendMessage | Their committed agent, hook and mod files | D-08; this researcher cannot SendMessage. |

## Standard Stack

### Core

| Tool | Version | Purpose | Why Standard |
|------|---------|---------|--------------|
| Claude Code CLI | 2.1.327 (measured `claude --version`) | Runs the spike sessions and the mod engine | Installed; mods are on by default from 2.1.287 [CITED: plugins/mods/overview]. |
| Mod (hooks module) | API of 2.1.327, declared in `plugin-authoring/types/claude-code.d.ts` | The guard prototype: arm, disarm, snapshot, log | The design under test (D-01). |
| `run-spike.ts` copy | from `D:/tmp/slim-claude-p/skill-hook-spike/run-spike.ts` (read this session) | Multi-turn stream-json sessions with hooks on | D-03; the eval harness turns hooks off. |
| `slim-args.ts` | `~/.claude/references/slim-claude-p/slim-args.ts` (read this session) | Builds the slim flags and env | Reused by import, unchanged. |
| Git | 2.54.0.windows.1 (measured) | Snapshot plumbing | Present; recipe measured on it. |
| Node.js | v26.13.0 (measured) | Runs the runner (type stripping) | Present. |

### Supporting

| Tool | Purpose | When to Use |
|------|---------|-------------|
| `claude plugin validate <plugin dir>` | Reads manifest and module as the engine will; lists hooks and calls; reports refusals | Before any paid run (free, no session) [VERIFIED: plugin-authoring reference.md]. |
| `tsc -p` with the types header's tsconfig | Type-checks the mod (TypeScript 5.4 or newer reads the declarations) | Before any paid run [VERIFIED: types header lines 1-45]. |
| `claude plugin test <plugin dir>` | Runs `*.test.ts` against the engine in an environment with no fs, network or process | Optional for the throwaway spike mod; free [VERIFIED: types header]. |
| `--debug-file <path>` | Captures mod load failures, which a json or stream-json `-p` run keeps only in the debug log | Every spike session [VERIFIED: `claude --help`; reference.md]. |

### Alternatives Considered

| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| Stub `tddux-green` body (probe steps only) | A throwaway copy of the real `plugins/tddux` skills | Real skill: about 10k tokens of SKILL.md (39,172 bytes, measured) plus a real green step (reads, edits, test runs) per session, several times the cost and noise. The questions are harness timing (D-04), and arming keys on plugin and skill name, which the stub keeps. Recommend the stub; record it as Claude's discretion (prompts). |
| Snapshot only on a classified undo | Snapshot before every armed Bash/PowerShell call | Classifier misses aliases, wrappers, variables, `clean`, `switch --discard-changes` (2026-12-15 spike, measured then). Snapshotting every armed shell call needs no classifier; the spike should log its duration to size the cost. Recommend snapshot-all for the spike. |
| Project-scope install for D-07 | `--settings` flag carrying `extraKnownMarketplaces` + `enabledPlugins` | Flag source is not "from the repository", so the trust row likely does not apply (inferred), but it is neither the user nor the project scope a real tddux user has, and it still writes the user's `known_marketplaces.json` (inferred). Lower fidelity; keep as fallback only. |

**Installation:** none. The phase installs no packages; everything runs from the installed CLI and local files.

## Package Legitimacy Audit

No external packages are installed in this phase. Packages removed due to SLOP: none. Packages flagged SUS: none.

## Architecture Patterns

### System Architecture Diagram

```
 prompt file (===== <phase> turns)        Lars yes (count, cost)  -->  heavy-lock slot (<= 30 min)
          |                                                                   |
          v                                                                   v
 run-spike.ts copy --(--model sonnet, --resume/--continue, --debug-file, stream-json)--> claude.exe -p
          |  writes phase.txt before each turn                                |
          |                                                     loads --plugin-dir plugin "tddux"
          |                                                                   |
          |                       +-------------------------------------------+
          |                       v
          |      session.start --> log file (proves the mod loaded; D-07 answer)
          |      user turn "/tddux:tddux-green" --> skill.prompt (pluginName tddux) --> armed = true, log
          |      model calls Bash/PowerShell --> tool.call --+-- armed? -- no --> log "pass", next(e)
          |                                                  |
          |                                                  +-- yes --> git plumbing snapshot
          |                                                               (temp index, add -A, write-tree,
          |                                                                commit-tree, update-ref)
          |                                                               --> log ref + ms, next(e)
          |      turn.complete (agentId undefined) --> armed = false, log
          |      session.end (reason: clear | resume | other) --> log
          v
 runs/<label>.json (stdout, cost per result)   mod-log/*.json (per event)   debug-<label>.log
          \                                           |                          /
           +------------------> 38-SPIKE-FINDINGS.md verdict per shape and question
```

### Recommended Run-Folder Structure

```
D:/tmp/slim-claude-p/guard-spike-38/
|-- run-spike.ts            # copy of the 2026-12-15 runner with the four changes under Pattern 4
|-- phase.txt               # written by the runner before each turn
|-- costs.tsv               # one row per process: label, session id, total_cost_usd, running sum
|-- plugin/                 # --plugin-dir plugin, manifest name "tddux"
|   |-- .claude-plugin/plugin.json
|   |-- hooks/hooks.json    # { "modules": ["./register.ts"] }
|   |-- hooks/register.ts   # the logging mod
|   '-- skills/tddux-green/SKILL.md   # stub body: named probe steps
|-- repo-shapes/            # one throwaway git repo per shape (so --continue picks the right session)
|-- repo-market/            # D-07: git repo with .claude/settings.json and .claude/mods/ marketplace
|-- prompts/                # one prompt file per session
|-- mod-log/                # one JSON file per event, written by the mod
'-- runs/                   # runner --out files, debug logs
```

Keep `D:/`, `D:/tmp`, `D:/tmp/slim-claude-p` free of CLAUDE.md files [CITED: slim-claude-p.md, Working directory].

### Pattern 1: A mod's shape and loading

**What:** Three files: `.claude-plugin/plugin.json` (`name`, `version`, `description`), `hooks/hooks.json`
(`{ "modules": ["./register.ts"] }`, one path relative to that file), `hooks/register.ts` exporting
`export const register: Register = (on, options) => { ... }` with `Register` imported as a type from
`'claude-code'` [VERIFIED: plugin-authoring SKILL.md; OOdour mod files read this session]. The module runs with no
DOM and no Node; it reaches files and processes only through `$` (`$.fs`, `$.process`) [VERIFIED: reference.md].
Every file it imports is an ES module; `import()` makes it fail to load [VERIFIED: types header].

**Loading routes and what each means for the spike:**
- `--plugin-dir <dir>` under `claude -p`: "A `--plugin-dir` folder in a headless `claude -p` loads fresh"
  [VERIFIED: reference.md, Developing one]. No consent question; this is the route for the arm/disarm shapes.
- Installed from a marketplace: no per-mod prompt; the install shows a trust warning, and the mod is active after
  install [CITED: plugins/mods/overview; plugins/security]. Under `-p`, "Plugins you already installed do load"
  [CITED: discover-plugins].
- The session's own dev-mods folder: the "Turn on the mods Claude writes in this session?" question; under `claude
  -p` in modes other than auto/bypass nobody can be asked and hot reloading is off [VERIFIED: plugin-authoring
  SKILL.md]. Not the tddux case. The spike must not write into that folder.
- `disableAllHooks: true` stops every installed mod (built-ins excepted) [CITED: plugins/mods/overview]; `--bare` and
  `--safe-mode` stop them too. The 2026-12-15 runner already flips the slim `disableAllHooks:true` to `false`
  [VERIFIED: run-spike.ts lines 43-46].
- A plugin can hold skills and a mod together: "A plugin can hold all of them, so a mod can ship in the same plugin
  as a skill and an MCP server" [CITED: plugins/mods/overview].

### Pattern 2: The three events, as declared on 2.1.327

Verbatim from `types/claude-code.d.ts` (read this session):

- Event map, lines 5189, 5371, 4750, 5212, 5325, 5350:
  `'skill.prompt': SkillPromptInput;` `'turn.complete': TurnCompleteInput;` `'tool.call': ToolCallInput;`
  `'session.start': SessionStartInput;` `'session.end': SessionEndInput;` `'turn.start': TurnStartInput;`
- `skill.prompt` doc (lines 5180-5188): "Fires when the engine expands a skill's prompt for the model (`/name`, the
  Skill tool, a preload); `next(e)` resolves to `{ text }` as computed." Its input (lines 15130-15177) carries
  `skill: string;` ("Which skill (`commit`); the key a matcher narrows on"), `text`, `frontmatter`, `source`,
  `pluginName?: string;` ("An installed plugin's name, when the skill comes from one"), `path?: string;`. It carries
  **no `agentId`**.
- `turn.complete` doc (lines 5361-5370): "Fires when a model turn has ended, at the point its duration is reported
  ... Every hook hears an agent's end (`e.agentId`), the spawner's too". Reasons (lines 17280-17410):
  `export type TurnCompleteReason = 'answer' | 'aborted' | 'refusal' | 'error';` and `agentId?: string;` "absent on
  the main loop".
- `tool.call` input (lines 16407-16418): "the tool, the call's id, the tool's arguments beside them (`e.command` for
  Bash), and `agentId` in a subagent". Result: `{ deny: string }` refuses; `{ result, ... }` answers.
- `session.end` (lines 5315-5324, 13895-13935): "Fires once when the session ends (exit, /clear, resume, logout,
  signal, a `-p` run done)"; `clear` "is how a hook sees a `/clear`: the conversation ends, the process goes on under
  a new session id, and no `session.start` fires for it."
- `session.start` (lines 5200-5211): "Fires once per process for each loaded plugin, before the first prompt".
- `$.process.run` (lines 4165-4182): `run: (argv: readonly string[], init?: ProcessRunInit) =>
  Promise<ProcessRunResult>;` "Runs a command on the host by its argument vector (no shell) ... Git runs with repo
  hooks off." `ProcessRunInit` (lines 9982-10001): `cwd?`, `env?` ("Variables set over the host process's own
  environment"), `stdin?`, `timeoutMs?` (30 s default, ten minutes at most).
- `$.fs.write` (line 3896): `write: (path: string, text: string) => Promise<void>;` "Writes `text` to a file,
  creating it and its directories as needed." There is no append: write one file per event.
- `$.session.id` (line 3267): `id: () => Promise<string>;` "Returns the session's id (the transcript file's name)."

**Consequences for the design (inferred from the declarations):**
- Keep the armed flag in a module variable (or `$.state`), never `$.store` (which persists across sessions). A
  `--resume` or `--continue` starts a new process, so the flag starts false; `skill.prompt` does not re-fire for a
  resumed transcript ("loads are not appends" [VERIFIED: reference.md, session.append]). A `/clear` keeps the process
  and its module variables, so the mod should also disarm on `session.end`.
- Disarm only on `turn.complete` with `e.agentId === undefined`; a subagent's turn end must not disarm the main step.
- Do not disarm on `turn.start`: a typed `/tddux:tddux-green` expands before or around the turn's start, and the log
  must show the real order (open: Open Question 2).
- Because `skill.prompt` has no `agentId`, a tddux skill run inside a subagent arms the flag for the whole session
  until the main turn ends. Not covered by D-05; record as a Phase 40 question.
- Filter `skill.prompt` in code (`e.pluginName === 'tddux'`, and log raw `e.skill`), not by a `{ skill: ... }`
  matcher: whether a plugin skill's `skill` value is `tddux-green` or `tddux:tddux-green` is not stated (open).

### Pattern 3: Guarding a tool call (fail mode)

A hook that fails is skipped and the chain goes on without it, unless its `.catch` answers
[VERIFIED: reference.md, Developing one]. A refusing guard is written
`on(...).catch(($, e, next) => next.called ? next(e) : { deny: 'why' })`. For the spike, the mod never refuses
(snapshot, then `next(e)`), so its `.catch` logs the failure and calls `next(e)` (fail open), keeping the session's
behaviour unchanged; whether Phase 40 fails closed is Phase 40's call. `tool.call` hooks run above the settings
PreToolUse hooks ("`$.tool.call` raises `classic.PreToolUse` as a session does, beneath every plugin's `tool.call`
hook") [VERIFIED: reference.md].

### Pattern 4: Running the six D-05 shapes headless

Changes to the `run-spike.ts` copy (each measured gap in the current file, lines read this session):

| Gap | Current | Change |
|-----|---------|--------|
| Phase file path | line 79 writes `D:/tmp/slim-claude-p/skill-hook-spike/phase.txt` | point it at `guard-spike-38/phase.txt` |
| `--continue` | `parseCli` is `strict: true` and has no `continue` option (slim-args.ts lines 168-187) | env switch `SPIKE_CONTINUE=1` splices `--continue` after `-p` in the copy, as `SPIKE_HOOKS` already does for hooks |
| Debug log | none | env `SPIKE_DEBUG_FILE=<path>` appends `--debug-file <path>`; mod load errors in json or stream-json runs go only to the debug log [VERIFIED: reference.md] |
| Sync plugin install for D-07 | `buildEnv` passes only an allow list of variables (slim-args.ts lines 316-331) | when `SPIKE_SYNC_INSTALL=1`, add `CLAUDE_CODE_SYNC_PLUGIN_INSTALL=1` to the child env [CITED: env-vars] |
| Model | default `opus` | pass `--model sonnet`; verify the model from the `system`/`init` line and `modelUsage` of each run, not from the flag (MEMORY: eval model pin) |

Shapes and how each runs (stream-json turns use the existing `===== <phase>` prompt-file format, measured on
2026-12-15 to deliver a typed `/spike-step` as a slash command):

| # | Shape (D-05) | Session | Expected log, which the verdict confirms or refutes |
|---|--------------|---------|------------------------------------------------------|
| 1 | Arm on the skill prompt | S1 turn A: `/tddux:tddux-green` | `skill.prompt` with `pluginName: "tddux"`, then `armed: true` |
| 2 | Git undo during the step | S1 turn A (stub body runs `git status`, then `git checkout -- a.txt`) | `tool.call` armed, snapshot ref written before the undo, restore proves recovery |
| 3 | Unrelated git call, later turn, same session | S1 turn B: `git status`, `git checkout -- b.txt` | `turn.complete` (no agentId) disarmed after turn A; turn B calls logged `armed: false`, no snapshot |
| 4 | Same after `--resume` | S2: `--resume <S1 id>`, turn A unrelated git, turn B `/tddux:tddux-green` | new process: `session.start`, A unarmed, B re-arms |
| 5 | Same after `--continue` | S3: `SPIKE_CONTINUE=1` in S1's repo folder | as S2; confirm from the session id in the init line that it continued S1 or S2 |
| 6 | Same after `/clear` | S4 turns: `/tddux:tddux-green`, `/clear`, unrelated git | `session.end` reason `clear`, no `session.start`, unrelated call unarmed |
| D-07 | Marketplace mod loads, consent | S5 in `repo-market/` (project scope, untrusted); S6 only after the trust step (Open Question 1) | `session.start` log file present or absent; stderr and debug log name the reason |

Run S1 to S4 in their own repo folders under `repo-shapes/` so `--continue` ("Continue the most recent conversation
in current directory", `claude --help`, measured) cannot pick another session; S3 must share S1's folder on purpose.
`/clear` under stream-json input is inferred to work (the 2.1.295 changelog fixes "SDK clients showing a blank
'(no content)' message after `/clear`"); if it does not run, the verdict records shape 6 as not measurable headless.

### Pattern 5: Snapshot recipe (measured on Windows Git Bash, Git 2.54.0.windows.1)

Measured with `snapshot-probe.sh` in `D:/tmp/phase38-snapshot-probe` (six cases, all `[OK]`):

- The working tree and the real index are untouched: `git status --porcelain` before and after the snapshot are
  identical in every case.
- The snapshot holds tracked edits, staged edits, a deleted tracked file (absent from the tree), an untracked file,
  and an untracked file in a new folder; `.gitignore`d files are excluded.
- Recoverable from it: `git restore <path>`, `git checkout -- .`, `git reset --hard`, `git clean -fd`,
  `git reset --hard && git clean -fd`, `git stash -u`. Restore command:
  `git restore --source=refs/tddux/snapshots/<n> --worktree -- .` (it also re-deletes a file the snapshot lacks).
- Not preserved: the split between staged and unstaged content (after `reset --hard` plus restore, a staged change
  comes back unstaged), and ignored files (`git clean -fdx` loses them). Both measured or directly implied by the case
  output; record them as limits in the verdict.
- `git stash create` drops untracked files (measured: "stash create drops untracked.txt").
- `git rev-parse --git-path` prints a path relative to the current folder (`../.git/x` from a subfolder, measured);
  use `git rev-parse --path-format=absolute --git-path tddux-snapshot-index` (measured).
- `git commit-tree` with no configured identity still succeeded and recorded an implicit identity (measured; value
  not reproduced here). Pass `GIT_AUTHOR_NAME`, `GIT_AUTHOR_EMAIL`, `GIT_COMMITTER_NAME`, `GIT_COMMITTER_EMAIL`
  explicitly (measured to work).
- Timing in a four-file repo: about 0.37 s for read-tree, add and write-tree (measured, small repo only; the spike
  logs per-call ms for its own repos; large-repo cost is unmeasured).

### Pattern 6: OOdour's committed mod as a format source (read this session, `.oracle/` not touched)

`D:/projects/github/LayZeeDK-Premium/lz-oop/.claude/mods/oracle-guard/` (committed): `hooks/hooks.json` is
`{ "modules": ["./register.ts"] }`; `register.ts` registers one `on('tool.call', ...)` for every loop, reads the
caller's agent type with `(await $.agent.list()).find((agent) => agent.id === agentId)?.type`, returns
`{ deny: reason }` or `next(e)`, and fails closed through
`.catch((_, e, next) => next.called ? next(e) : { deny: failedReason(...) })`. The decision lives in `decide.ts`,
shared with the classic command hook `.claude/hooks/oracle-guard.ts`. Enablement, from that repo's
`.claude/settings.json`: `"extraKnownMarketplaces": { "oodour-dev": { "source": { "source": "directory", "path":
".claude/mods" } } }` and `"enabledPlugins": { "oracle-guard@oodour-dev": true, ... }`, with
`.claude/mods/.claude-plugin/marketplace.json` listing `"source": "./oracle-guard"`. Its checks: `claude plugin
validate` and `claude plugin test` per mod, and `tsc -p` per mod (its `project.json`). This is the working pattern
for the D-07 arm's `repo-market/` layout, and a data point for D-09 (agent-type-keyed `tool.call` mod, shared pure
decision module). The ORCL-01 study itself still runs through the peer sessions (D-08).

### Anti-Patterns to Avoid

- **Reading "armed" from the model's reply:** D-05 forbids it; the verdict reads only mod-log files.
- **A `{ skill: 'tddux-green' }` matcher:** the plugin-skill naming in `e.skill` is unconfirmed; filter in code.
- **Disarming on any `turn.complete`:** subagent turns end too; check `e.agentId === undefined`.
- **Naming the D-07 marketplace `tddux`:** the user's real `tddux` marketplace is registered in
  `known_marketplaces.json` (read this session); a spike marketplace of the same name would overwrite that record.
  Use a unique name such as `guard-spike-38` and a distinct plugin name.
- **Writing into the dev-mods folder** named by the plugin-authoring skill: that turns on session hot reloading and
  asks Lars a question; the spike mod lives under `D:/tmp` only.
- **Implicit snapshot identity:** see Pattern 5.

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Snapshot of the working tree | Copying files to a temp folder | `GIT_INDEX_FILE` + `add -A` + `write-tree` + `commit-tree` + `update-ref` | Deduplicated objects, honours `.gitignore`, restore is one `git restore --source`. |
| Restore | Per-file copy back | `git restore --source=<ref> --worktree -- .` | Also removes files the snapshot lacks (measured). |
| Undo classifier for the spike | A regex list of undo commands | Snapshot before every armed shell call | The 2026-12-15 classifier missed aliases, variables, wrappers and several undo commands. |
| Session continuation | Re-sending history by hand | `--resume <id>`, `--continue`, stream-json turns | Native, and the shapes are exactly what D-05 measures. |
| Mod structure checks | Reading the module by eye | `claude plugin validate`, `tsc -p` | Free, engine-accurate. |

**Key insight:** The mod engine already gives exact event boundaries; the spike's job is to log them, not infer them.

## Common Pitfalls

### Pitfall 1: D-07 measures workspace trust, not consent
**What goes wrong:** The project-scope run in a fresh D:/tmp folder shows "mod not loaded", which reads as a consent
problem.
**Why it happens:** "A project-scope plugin ... loads only after the same trust check that applies to project allow
rules ... Trusting a parent folder or running with `-p` isn't enough" [CITED: code.claude.com/docs/en/plugins/loading].
The permissions page lists repository `extraKnownMarketplaces` entries as "Not used" under `claude -p` in a folder
never trusted, and trust is set by `projects["<path>"].hasTrustDialogAccepted` in `~/.claude.json`
[CITED: code.claude.com/docs/en/permissions, What runs before you trust a folder].
**How to avoid:** Plan S5 (untrusted, expect not loaded, record the stderr/debug reason) as a measurement of the
trust gate, and gate S6 (trusted) on Lars: either Lars runs `claude` interactively once in `repo-market/`, accepts
the trust dialog, notes whether any other prompt appears, and exits (no model call, zero spend; also answers the
deferred interactive question), or Lars says yes to Claude setting and later removing the trust key.
**Warning signs:** stderr "this workspace has not been trusted"; no `session.start` log file.

### Pitfall 2: The marketplace add writes user state
**What goes wrong:** Once trusted, Claude Code adds the declared marketplace to `~/.claude/plugins/known_marketplaces.json`
(one file per user) [CITED: plugins/loading, Check which stage a plugin reached], which D-07 meant to leave untouched.
**How to avoid:** Unique marketplace name; record the change; after the spike, `claude plugin marketplace remove
guard-spike-38` (a delete of something the spike created; still name it in the plan's cleanup task). The peer
projects' directory marketplaces are registered the same way already (`lz-oop-dev`, `nuenen-dev`, read this session).

### Pitfall 3: `--continue` picks the wrong conversation
**What goes wrong:** `--continue` resumes the most recent conversation in the working directory; a shared folder
mixes shapes.
**How to avoid:** One repo folder per shape; S3 deliberately reuses S1's folder; check the session id in the init line.

### Pitfall 4: Mod load failures are silent in stream-json runs
**What goes wrong:** "a json or stream-json run keeps it in the debug log" [VERIFIED: reference.md]; the run looks
normal with no mod log.
**How to avoid:** `--debug-file` per session; treat "no `session.start` file" as a failed run of the harness, not a
verdict, unless the debug log names a load refusal that is itself the finding.

### Pitfall 5: Name collision with the installed tddux plugin
**What goes wrong:** Two plugins with the same manifest name: one plugin per name loads a hooks module
[CITED: plugins/loading, Name conflicts]. Lars has `tddux@tddux` installed at user scope (read this session).
**How to avoid:** The slim setup skips the user setting source (`--setting-sources project,local`), so the user's
enabled plugins are not read (inferred); confirm from the init line's plugin list and the mod's `session.start` file.

### Pitfall 6: Cost overrun from a real green step
**What goes wrong:** The real `tddux-green` skill makes the model do a full step (reads, edits, test runs).
**How to avoid:** Stub skill body; one process per session; running sum in `costs.tsv` checked before each start;
stop before a session whose expected cost would pass 2 USD.

## Code Examples

### Spike mod (shape only; validate with `claude plugin validate` and `tsc` before any paid run) [ASSUMED]

The API names below are those quoted in Pattern 2; the composition is Claude's and unrun.

```typescript
// hooks/register.ts in D:/tmp/slim-claude-p/guard-spike-38/plugin/
import type { EngineInterface as Engine, Register } from 'claude-code';

const logDir = 'D:/tmp/slim-claude-p/guard-spike-38/mod-log';
const gitIdentity = {
  GIT_AUTHOR_NAME: 'tddux snapshot',
  GIT_AUTHOR_EMAIL: 'tddux@localhost',
  GIT_COMMITTER_NAME: 'tddux snapshot',
  GIT_COMMITTER_EMAIL: 'tddux@localhost',
};
let armed = false;
let seq = 0;

async function log($: Engine, event: string, data: Record<string, unknown>): Promise<void> {
  seq += 1;
  const phase = await $.fs.read('D:/tmp/slim-claude-p/guard-spike-38/phase.txt').catch(() => '');
  const record = { ts: new Date().toISOString(), seq, event, armed, phase: phase.trim(), session: await $.session.id(), ...data };

  await $.fs.write(`${logDir}/${Date.now()}-${String(seq).padStart(4, '0')}-${event}.json`, JSON.stringify(record));
}

async function git($: Engine, args: string[], env: Record<string, string> = {}): Promise<string> {
  const ran = await $.process.run(['git', ...args], { env: { ...gitIdentity, ...env } });

  if (ran.exitCode !== 0) {
    throw new Error(`git ${args[0]} exited ${ran.exitCode}: ${ran.stderr.slice(0, 200)}`);
  }

  return ran.stdout.trim();
}

async function snapshot($: Engine): Promise<string> {
  const index = await git($, ['rev-parse', '--path-format=absolute', '--git-path', 'tddux-snapshot-index']);
  const env = { GIT_INDEX_FILE: index };

  await git($, ['read-tree', 'HEAD'], env);
  await git($, ['add', '-A'], env);
  const tree = await git($, ['write-tree'], env);
  const commit = await git($, ['commit-tree', tree, '-p', 'HEAD', '-m', 'tddux snapshot']);
  const ref = `refs/tddux/snapshots/${Date.now()}`;

  await git($, ['update-ref', ref, commit]);

  return ref;
}

export const register: Register = (on) => {
  on('session.start', async ($, e, next) => {
    await log($, 'session.start', { cwd: e.cwd, isInteractive: e.isInteractive });

    return next(e);
  });

  on('skill.prompt', async ($, e, next) => {
    if (e.pluginName === 'tddux') {
      armed = true;
    }

    await log($, 'skill.prompt', { skill: e.skill, pluginName: e.pluginName, source: e.source });

    return next(e);
  });

  on('tool.call', async ($, e, next) => {
    if (e.tool !== 'Bash' && e.tool !== 'PowerShell') {
      return next(e);
    }

    const started = Date.now();
    const ref = armed ? await snapshot($) : undefined;

    await log($, 'tool.call', { tool: e.tool, command: 'command' in e ? e.command : undefined, agentId: e.agentId, ref, ms: Date.now() - started });

    return next(e);
  }).catch(async ($, e, next) => {
    await log($, 'tool.call.failed', { error: next.error.message ?? next.error.kind }).catch(() => undefined);

    return next(e);
  });

  on('turn.complete', async ($, e, next) => {
    if (e.agentId === undefined) {
      armed = false;
    }

    await log($, 'turn.complete', { agentId: e.agentId, reason: e.reason });

    return next(e);
  });

  on('session.end', async ($, e, next) => {
    armed = false;
    await log($, 'session.end', { reason: e.reason });

    return next(e);
  });
};
```

Open points the type-check will settle: whether `.catch` receives an async handler, the exact shape of
`next.error` (OOdour reads `next.error.message ?? next.error.kind`), and whether `'command' in e` narrows for
PowerShell. `session.end` has one short wall-clock bound (1.5 s default) for every hook, so its log write may be
cut off; a missing `session.end` file is weak evidence.

### Stub skill (frontmatter name kept, body is the probe)

```markdown
---
name: tddux-green
description: Spike stub of the tddux green step. Use only when the user names it.
---

# Spike green step

Do these in order in the current repository, each as its own Bash tool call:

1. `git status --short`
2. `git checkout -- a.txt`

Then report in one line per command what happened. Do not retry a refused command in another form.
```

### Snapshot probe (measured; full script at the scratchpad path in Sources)

```bash
tmpidx="$(git rev-parse --path-format=absolute --git-path "tddux-snapshot-index-$n")"
GIT_INDEX_FILE="$tmpidx" git read-tree HEAD
GIT_INDEX_FILE="$tmpidx" git add -A
tree="$(GIT_INDEX_FILE="$tmpidx" git write-tree)"
rm -f "$tmpidx"
commit="$(git commit-tree "$tree" -p HEAD -m "tddux snapshot $n")"   # with explicit GIT_AUTHOR_*/GIT_COMMITTER_*
git update-ref "refs/tddux/snapshots/$n" "$commit"
# restore:
git restore --source="refs/tddux/snapshots/$n" --worktree -- .
```

### D-07 run folder settings (mirrors OOdour's working layout)

```json
{
  "extraKnownMarketplaces": {
    "guard-spike-38": { "source": { "source": "directory", "path": ".claude/mods" } }
  },
  "enabledPlugins": { "tddux-spike@guard-spike-38": true }
}
```

with `.claude/mods/.claude-plugin/marketplace.json` listing `{ "name": "tddux-spike", "source": "./tddux-spike" }`.

## Cost Sizing

**Prices** [CITED: claude-api skill, cached 2026-11-03]: Opus 5.5 4 USD/M input, 20 USD/M output, 0.20 USD/M cache
read; Sonnet 5.5 2 USD/M input, 10 USD/M output, 0.10 USD/M cache read.

**Model check (measured):** with a 1-hour cache write at 2x input, the formula reproduces the recorded 2026-12-15
costs exactly: s5 turn 1 (cache write 4,173, cache read 45,464, output 328) gives 0.0491 USD against 0.0491
recorded; s1 gives 0.0813 against 0.0813. The same tokens on Sonnet 5.5 cost exactly half (0.0245, 0.0407).

**2026-12-15 runs (read from `runs/*.json`):** all on `claude-opus-5-5` despite D-04-era expectations; seven files
sum to about 0.85 USD (FINDINGS.md says 8 processes, 0.9 USD). Per process: single prompt 0.08 to 0.16 USD,
four-turn stream-json 0.13 to 0.17 USD. In stream-json runs `total_cost_usd` is cumulative per process (s5: 0.049,
0.079, 0.111, 0.131).

**Sonnet 5.5 estimate for this spike (inferred, same token shapes, stub skill):** 0.04 to 0.08 USD per single-prompt
session, 0.07 to 0.09 USD per three- or four-turn session. Sonnet's default effort differs from Opus's in the API
(`high` vs `medium`), and Claude Code may set its own level, so thinking tokens can rise; allow 1.5x.

| Session | Turns | Estimate (USD) |
|---------|-------|----------------|
| S1 arm, undo, later unrelated turn | 2 | 0.06-0.09 |
| S2 `--resume` S1 | 2 | 0.05-0.09 |
| S3 `--continue` | 2 | 0.05-0.09 |
| S4 arm, `/clear`, unrelated | 3 | 0.06-0.10 |
| S5 marketplace, untrusted | 1 | 0.03-0.05 |
| S6 marketplace, trusted (gated) | 1 | 0.03-0.05 |
| S7 optional repeat of S1 for stability | 2 | 0.06-0.09 |
| **Total** | | **0.34-0.56 (x1.5: up to 0.84)** |

Within Lars's 6-10 sessions, about 1 USD, hard stop 2 USD.

## Runtime State Inventory

Not a rename phase; the spike does create runtime state, listed so the plan has a cleanup task:

| Category | Items Found | Action Required |
|----------|-------------|-----------------|
| Stored data | `refs/tddux/snapshots/*` and objects in throwaway repos under `D:/tmp/slim-claude-p/guard-spike-38/` only | None (throwaway); never run the mod in a real repo. |
| Live service config | None | None. |
| OS-registered state | None | None. |
| Secrets/env vars | None created; trust key in `~/.claude.json` only if Lars says yes (Pitfall 1) | Remove the key after S6 if Claude set it. |
| Build artifacts / installed packages | `known_marketplaces.json` entry `guard-spike-38` if S6 runs trusted | `claude plugin marketplace remove guard-spike-38` after the spike. |

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| Skill-frontmatter PreToolUse hook | Mod with `skill.prompt` / `turn.complete` / `tool.call` | Mods on by default from 2.1.287 | Frontmatter hook stays on for the rest of the session (2026-12-15 measured); the mod can disarm. |
| `CLAUDE_CODE_ENABLE_FUNCTION_HOOKS` | Ignored from 2.1.287 | 2.1.287 | Do not set it. |
| Block the undo (`ask`/`deny`) | Snapshot, then let it run | Backlog 999.8 design | No classifier needed if every armed shell call snapshots. |

## Assumptions Log

| # | Claim | Section | Risk if Wrong |
|---|-------|---------|---------------|
| A1 | `/clear` works as a stream-json user turn in `claude -p` | Pattern 4 | Shape 6 not measurable headless; record as such (D-04 allows "cannot settle"). |
| A2 | A stub `tddux-green` body is acceptable within "exact prompts" discretion | Alternatives, Code Examples | If Lars wants the real skill, cost rises several-fold (still likely under 2 USD with fewer sessions). |
| A3 | `--settings`-flag marketplaces are not subject to the repository trust row | Alternatives | Fallback route for D-07 also blocked. |
| A4 | The slim setup does not load the user-scope `tddux@tddux`, so no name conflict | Pitfall 5 | Mod of the wrong plugin loads; caught by the `session.start` log. |
| A5 | Sonnet 5.5 sessions cost about half the Opus ones, times up to 1.5 for effort | Cost Sizing | Overrun caught by the running sum before each session. |
| A6 | The spike mod in Code Examples compiles and validates as written | Code Examples | Fixed in the free validate/tsc step before spending. |
| A7 | `$.process.run` git calls inherit the session cwd as the repo | Code Examples | Snapshot fails; caught by `tool.call.failed` log; pass `cwd` from `$.session.cwd()`. |

## Open Questions

1. **How does the D-07 arm get a trusted folder?**
   - What we know: under `-p` an untrusted folder does not load a project-scope plugin or its marketplace (docs).
   - What's unclear: whether Lars prefers to accept the trust dialog himself (interactive, zero spend) or to let
     Claude set and remove the trust key.
   - Recommendation: a `checkpoint:human-action` before S6, with both options and Claude recommending Lars's own
     interactive trust (it also answers the deferred interactive-consent question at no cost). S5 runs regardless.
2. **Event order for a typed `/tddux:tddux-green`:** does `skill.prompt` come before or after `turn.start`?
   - Recommendation: log `turn.start` too (observe only); the verdict states the order.
3. **ORCL-01 inputs:** the orchestrator reaches the Nuenen and OOdour sessions by SendMessage (this researcher
   cannot). From the user's marketplace records (read this session): `nuenen-dev` is a directory marketplace at
   `D:\projects\github\LayZeeDK-Premium\dijkstra-js\.claude\mods`, `lz-oop-dev` at
   `D:\projects\github\LayZeeDK-Premium\lz-oop\.claude\mods`. These are leads for D-08's "repository path" question,
   to be confirmed by the peers. OOdour also has `references/oracle-firewall.md` (named in its commit 96ca913 as the
   enforcement table); not read here. Inferred from Pitfall 1: a project-scope guard mod is absent in a `claude -p`
   run in an untrusted fresh clone, a point the study can ask the peers about.
4. **Subagent-run tddux skills:** `skill.prompt` has no `agentId`, so per-loop arming is not possible from that event
   alone. Out of D-05; record for Phase 40.

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| Claude Code CLI | All sessions, validate | yes | 2.1.327 | - |
| Node.js | Runner | yes | v26.13.0 | - |
| Git | Snapshot | yes | 2.54.0.windows.1 | - |
| Slim runner modules | Runner import | yes | read this session | - |
| 2026-12-15 spike files | Runner and prompt format reuse | yes | `D:/tmp/slim-claude-p/skill-hook-spike/` | - |
| Heavy-lock slot | D-11 | depends on OOdour's release | - | wait |
| Workspace trust for `repo-market/` | S6 | no | - | Lars's checkpoint (Open Question 1) |

## Validation Architecture

Nyquist validation is on (`workflow.nyquist_validation: true` in `.planning/config.json`, read this session). The
phase ships records, not code, so each success criterion is checked against the records and the raw runs.

### Test Framework

| Property | Value |
|----------|-------|
| Framework | none for the records; `claude plugin validate`, `tsc -p` for the throwaway mod |
| Config file | the tsconfig from the types file header, kept outside the mod folder |
| Quick run command | `claude plugin validate D:/tmp/slim-claude-p/guard-spike-38/plugin` |
| Full suite command | the record checks in the table below |

### Success Criterion -> Check Map

| Criterion | Behaviour | Check | Automated? |
|-----------|-----------|-------|-----------|
| SC1 (GUARD-01 gate) | No paid session before Lars's yes | `38-SPIKE-FINDINGS.md` quotes Lars's yes with date; every `runs/*.json` file time is after it; `costs.tsv` exists | partly: file times via `ls -l --time-style=full-iso`; the quote by reading |
| SC2 (GUARD-01 verdict) | A verdict per question from the runs | Findings has one section per question (arm/disarm per shape 1-6, snapshot path, marketplace consent); each shape row names the mod-log file(s) it rests on; each claim labelled measured/documented/inferred | `rg -n "^## " 38-SPIKE-FINDINGS.md`; `rg -c "measured|inferred|documented"`; spot-check two cited mod-log files exist |
| SC2 cost | Under the hard stop | Sum of `total_cost_usd` (last result per process) <= 2.00 and matches `costs.tsv` | a small TypeScript or `node -p` read of `runs/*.json` |
| SC2 model | Ran on Sonnet 5.5 | each run's `system`/`init` model and `modelUsage` keys are `claude-sonnet-5-5` | same read |
| SC3 (ORCL-01) | Study record names the guard choice | `38-ORACLE-STUDY.md` has a section per project (which agents read, enforcement kind, what a non-oracle agent sees, what is taken) and a final "Read-ban guard choice" section with the shared-design answer | `rg -n "^## "`; read |
| SC3 hygiene | Never from `.oracle/` | No path containing `.oracle/` appears as a source read; the sources list names only sessions and committed files | `rg -n "\.oracle/" 38-ORACLE-STUDY.md` and read each hit is a rule mention, not a source |
| All records | ASCII, banned words, email allowlist | ASCII-only scan; banned-word scan; allowlist-inversion email scan before commit | `rg -n "[^\x00-\x7F]"` on both records; email allowlist scan per AGENTS.md |

### Sampling Rate

- **Per task commit:** ASCII and email allowlist scans on the changed record.
- **Per wave merge:** all record checks above.
- **Phase gate:** all checks green before `/gsd-verify-work`; the verifier agent reaches the verdict.

### Wave 0 Gaps

- [ ] `D:/tmp/slim-claude-p/guard-spike-38/run-spike.ts` copy with the four changes (Pattern 4), checked with `--dry-run`.
- [ ] Throwaway plugin `tddux` (mod + stub skill) passing `claude plugin validate` and `tsc`.
- [ ] Throwaway repos for each shape and `repo-market/` with the D-07 settings.
- [ ] `costs.tsv` ledger and the pre-run sum check.

## Security Domain

`security_enforcement` is absent from config, so treated as enabled.

### Applicable ASVS Categories

| ASVS Category | Applies | Standard Control |
|---------------|---------|-----------------|
| V2 Authentication | no | Login untouched; never `--bare` (drops subscription login). |
| V3 Session Management | no | - |
| V4 Access Control | yes | Workspace trust gates project plugins; trust change only with Lars's yes; slim deny rules (push deny) stay. |
| V5 Input Validation | yes | Mod reads `e.command` as data only, runs git by argv (no shell), never interpolates the command. |
| V6 Cryptography | no | - |

### Known Threat Patterns

| Pattern | STRIDE | Standard Mitigation |
|---------|--------|---------------------|
| Mod runs with full user permissions | Elevation | Mod lives only under D:/tmp, loaded only by `--plugin-dir` or the spike marketplace; removed after. |
| Snapshot captures secrets in untracked, non-ignored files | Information disclosure | Throwaway repos only; Phase 40 must note that `refs/tddux/*` travel with `git push --mirror`. |
| Implicit identity in snapshot commits | Information disclosure | Explicit `GIT_AUTHOR_*`/`GIT_COMMITTER_*` (measured); never quote run output with an identity into records. |
| Spike overwrites the user's `tddux` marketplace record | Tampering | Unique marketplace name; cleanup task. |
| Reading a peer's `.oracle/` | Information disclosure (firewall) | Read only committed agent, hook, mod and settings files named by the peers. |

## Sources

### Primary (HIGH confidence)
- `plugin-authoring` skill, Claude Code 2.1.327: SKILL.md, reference.md (full), `types/claude-code.d.ts` (event map
  lines 4750-5371, SkillPromptInput 15130-15185, SessionEnd 13895-13935, Turn types 17280-17410, `$.fs`, `$.store`,
  `$.state`, `$.process` 3854-4215, ProcessRunInit 9982-10001), `examples/tool-call.ts`.
- `D:/tmp/slim-claude-p/skill-hook-spike/`: FINDINGS.md, run-spike.ts, plugin/, prompts/multi.md, runs/*.json (usage
  and cost per result).
- `~/.claude/references/slim-claude-p.md` and `slim-claude-p/slim-args.ts` (parseCli, buildArgs, buildEnv).
- Snapshot probe: `C:/Users/LARSGY~1/AppData/Local/Temp/claude/2ab0ddc7f3bc9bac/eb5dc786-46cb-4f54-ba2f-01195618b0f1/scratchpad/snapshot-probe.sh`, run in `D:/tmp/phase38-snapshot-probe`.
- OOdour committed mod: `lz-oop/.claude/mods/` (marketplace.json, oracle-guard plugin.json, hooks.json, register.ts,
  register.test.ts header, tsconfig.json), `lz-oop/.claude/settings.json`, `lz-oop/project.json` targets, commits
  7c5cf0a, 072a20f, 96ca913.
- `claude --version`, `claude --help`, `claude plugin --help` (2.1.327).

### Secondary (MEDIUM confidence, official docs fetched via markdown.new)
- code.claude.com/docs/en/plugins/mods/overview (what a mod is, where mods run, turning mods off)
- code.claude.com/docs/en/plugins/loading (trust check for repository plugins, not-installed cases, name conflicts)
- code.claude.com/docs/en/permissions (workspace trust, what runs before trust, trust key)
- code.claude.com/docs/en/discover-plugins (scopes, `claude -p` and plugins)
- code.claude.com/docs/en/plugins/security (trust warning before install)
- code.claude.com/docs/en/headless (`--continue`, `--resume`)
- code.claude.com/docs/en/env-vars (`CLAUDE_CODE_SYNC_PLUGIN_INSTALL`, `CLAUDE_CODE_PLUGIN_DIR_WATCH`)
- `D:/projects/github/anthropics/claude-code/CHANGELOG.md` at 2.1.295 (local clone, `/clear` with SDK clients)
- `claude-api` skill pricing table (cached 2026-11-03)

### Tertiary (LOW confidence)
- None used for a recommendation.

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH - every tool and version probed this session.
- Architecture: HIGH for event semantics (declarations read); MEDIUM for event order and `/clear` under stream-json.
- Pitfalls: HIGH for trust (two official pages agree) and snapshot limits (measured).
- Cost: HIGH for the model (reproduces recorded costs exactly); MEDIUM for Sonnet effort effects.

**Research date:** 2026-12-20
**Valid until:** 2027-01-03 (mods API is early access and moves between releases; re-check on a Claude Code upgrade)

Not used: the GSD research-plan cache seam and graphify (local sources only); the ORCL-01 peer contents (orchestrator's).

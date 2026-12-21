# Phase 40: Git-undo guard and oracle read ban - Research

**Researched:** 2026-12-21
**Domain:** Claude Code 2.1.327 plugin mods (`tool.call` hooks), shell-command classification, headless probes
**Confidence:** HIGH for the mod API (read from the 2.1.327 types file and the bundled plugin-authoring reference this
session); MEDIUM for test/CI/mutation placement (repo files read, Stryker reach outside `tools/evals` inferred); LOW
for anything only a paid probe can settle (arm text shape, backgrounding loss, user-scope load).

Evidence labels used throughout, as the brief asks: **measured** (a Phase 38 run file, log or script output, or a
command run this session), **documented** (the 2.1.327 types file `D:/tmp/slim-claude-p/guard-spike-38/types/claude-code.d.ts`,
cited as `d.ts:<lines>`, or the bundled plugin-authoring `reference.md` for 2.1.327, cited as `ref.md:<line>`),
**inferred** (reasoning). `claude --version` prints `2.1.327 (Claude Code)` on this machine today (measured), so the
types file still describes the installed build.

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions

Copied verbatim from 40-CONTEXT.md `<decisions>` and `<for_lars>`.

- **D-01:** Plan 40-01 is the arm probe Lars approved: Lars, 2026-12-20, "1: OK" to Claude's recommendation that
  Phase 40's first plan probes arming on `turn.start` text, 2-3 Sonnet sessions, about 0.15-0.30 USD, run only after
  Lars's yes on count and cost when the phase reaches it. The probe's result picks the signal. No guard probe that
  depends on the arm starts before it (SPEC edge criterion). Count and cost approved: Lars, 2026-12-21, "5: OK" to
  "Plan 40-01, the arm probe: may it run once planned?" (2-3 Sonnet sessions, about 0.15-0.30 USD, hard stop
  0.40 USD; Claude posts the exact run plan before it starts).
- **D-02:** Claude's reading. The probe mod logs, in the same 2-3 sessions and at no added count or cost, the
  `turn.start` text, the `prompt.submit` `command` and the `command.run` `command` of each turn, and every Skill
  `tool.call` with its input. One session types `/tddux:tddux-green`; one asks the model to use the green skill without
  a slash, so a Skill tool call can appear. The arm then takes, for a typed command, the first of: a structured command
  name that reaches the mod, else the `turn.start` text; and for a model-started step, the Skill `tool.call`. Impact
  medium, confidence high (the logging costs no extra session).
- **D-03:** Disarm at the main-loop `turn.complete` (no `agentId`) and at `session.end` of any reason (measured
  placement, Phase 38). Arm state lives only in the mod's memory, never in a file: `--resume` and `--continue` start a
  new process with a fresh `session.start` (measured), so a resumed or continued session starts unarmed with no extra
  code. A git call earlier in the same turn than the skill's invocation runs unarmed; once armed, red, green and
  refactor handing off in that turn keep it armed. `tddux-coach` never arms.
- **D-04:** Claude's reading on U4 (a step inside a subagent). The arm state is a set keyed by loop. A main-loop step
  checks every git call of the session, subagents included, until the main-loop `turn.complete`. A Skill call for a
  doing skill made inside a subagent arms that `agentId` only, cleared at that agent's own `turn.complete` (documented:
  every hook hears an agent's end with `e.agentId`) or at `session.end`. This keeps R5 (nothing checked outside a step)
  and costs a set instead of a boolean. Covered by table tests on the step-window state, no dedicated paid probe. If
  the plan's free check of the types file shows a subagent's Skill call or `turn.complete` lacks its `agentId`, the
  subagent step goes into the README known-miss list instead. Impact medium, confidence medium-high.
- **D-05:** Both guards are mods (`tool.call` hooks), not registered PreToolUse command hooks: a command hook costs a
  Node.js process per call (1162 ms median against 36 ms for a mod, measured in lz-oop), and the skill-frontmatter
  hook shape is ruled out by Lars, 2026-12-15: "If Git commands were denied whenever a tddux skill has been loaded,
  that would affect all other actions". No command-hook twin is written now; the decision modules stay free of the mod
  engine so one can be added later. Consequence: where the mod engine is off, neither guard runs; README and AGENTS.md
  say so.
- **D-06:** Each guard keeps its decision in a pure TypeScript module (erasable syntax) with a `node:test` `.test.ts`
  beside it; the hooks module only reads the event, calls the decision and returns `{ deny }` or `next(e)`. The
  decision parses command text and never runs it (SPEC canon breadcrumb).
- **D-07:** The guards' tests run in CI: a step in the existing `evals-check.yml` workflow runs `node --test` over the
  guard test files. The decision modules enter mutation testing under the milestone rule (100% at milestone end,
  heavy Stryker runs in the CI mutation workflow, the pinned Muir `node:test` runner). Claude's reading; reversible.
- **D-08:** Option A, confirmed by Lars, 2026-12-21, "U3: OK" to Claude's recommendation. During a step the guard
  refuses every form R2 names and takes no recovery point. The refusal text says to put the files back by hand, as the
  step's own rule says, and names no other spelling to try. R3 then holds as written: no undo is let run, and an undo
  the guard cannot make recoverable is refused. The SPEC acceptance rows that presume an undo let run (the recovery
  command in the message, two recovery points in one step) are recorded as not applicable in verification, with this
  decision as the reason. Impact high (shipped behaviour if U2 picks the plugin), confidence medium-high.
  **Reversibility:** reversible -- Option B adds the Phase 38 snapshot module behind the same decision; nothing shipped
  depends on A.
- **D-09:** The undo set is R2's list. The classifier also catches `git checkout-index` with `-f` or `-a` and
  `git read-tree -u` (a subcommand rule each); it leaves as named known misses a variable holding git, a git alias, a
  wrapper script, a string-built command, `git show ... > file`, a Monitor command's streamed output, and a subagent
  that outlives the main turn after a main-loop step. Claude's reading.
- **D-10:** Command parsing: split on `;`, `&&`, `||`, `|` and newlines; recognise git as `git` or `git.exe` in any
  case, a full path ending in either, after `env`, `command`, `rtk` or `NAME=value` prefixes, with `-C`, `--git-dir`,
  `--work-tree` and `-c k=v` before the subcommand, and quote-split names; descend into the payload of `bash -c`,
  `sh -c`, `pwsh -c`/`-Command`, `node -e` and `$(...)` only. A quoted argument of any other command (a
  `git commit -m "do not git reset"` message) is never read as a command, which fixes the 2026-12-15 false catch. The
  same parser runs on the PowerShell tool's `command`. Start from the 2026-12-15 `findUndo`
  (`D:/tmp/slim-claude-p/skill-hook-spike/`) and Phase 38's `undo-forms.ts`, copied in and rewritten under D-06.
- **D-11:** The guard writes its log (one JSON line per hooked event: event, loop, armed, verdict, tool) only when a
  log folder is configured; the shipped default is no log. The probes turn it on, so R1's verdicts come from that log,
  never from the model's report. The planner picks the switch from the mod API (`$.fs`, `$.config`). The log never
  holds file content.
- **D-12:** One plugin in this repository, `.claude/mods/oracle-firewall/`, registers two hooks: the guard on every
  `tool.call` of every loop, and the scrub after Glob, Grep, Bash, PowerShell and Monitor run. One plugin instead of
  the peers' two, since both hooks share the store-path module and this repository has one store. Claude's reading.
- **D-13:** The guard follows the Phase 38 study's choice: caller type from `$.agent.list()` by the event's `agentId`;
  the main loop (no id), an id the list does not name, and an empty or failed list are non-oracle callers; `oracle`
  and `oracle-reviewer` pass only with Read and Glob; path fields of file tools, the command of Bash, PowerShell and
  Monitor, and every string of other tools' input are judged; message tools (Agent, SendMessage, SubagentHandback and
  the rest of the peers' message-tool list) are not inspected. The store pattern is `.oracle` with no letter, digit,
  `-` or `_` on either side, case-insensitive, with `/` or `\` separators. The refusal text names the routes: ask
  `oracle` with a question and one book's index path, or gate a draft with `oracle-reviewer`; it carries no store text.
- **D-14:** Fail closed for store-naming calls only (R10): the `.catch` denies when the store pattern matches the
  serialized tool input, and passes the call otherwise, so a broken decision module does not lock out every call. No
  exempt paths: this repository has no store listing file known here and no store tools.
- **D-15:** The scrub uses OOdour's wider line rule: a Glob or Grep line naming a store path anywhere is dropped; a
  shell call's whole output is withheld when any line names a store path. It skips calls that named the store (those
  were already refused for non-oracles, and the oracles' own Globs stay whole). Store text printed with no path
  (`rg --no-filename`, `cat` of a copied file) and streamed Monitor lines are named known misses.
- **D-16:** Enabled through a new committed `.claude/settings.json`: `extraKnownMarketplaces` with a `directory`
  source at `.claude/mods`, a marketplace named `tddux-dev` (never `tddux`, Phase 38 Pitfall 5), and `enabledPlugins`
  `oracle-firewall@tddux-dev`. A project-scope directory marketplace loads only in a trusted folder and then installs
  headlessly with no consent question (measured, Phase 38 s5 and s6); this repository's folder is trusted (inferred:
  Lars works in it daily). `claude plugin validate .` must still pass. Lars, 2026-12-21, "1. D-16: OK" to Claude's
  recommendation of the committed settings file over his untracked `.claude/settings.local.json`.
- **D-17:** The read ban is written down in `AGENTS.md` (a short section: what it refuses, the routes, the known
  misses, and the recovery when the guard itself is broken: Lars restores the guard's file from a terminal outside the
  session). The two oracle agent files are not edited (ORCL-03, SPEC out of scope). Consequence for this repository's
  own work: any Bash or PowerShell command naming `.oracle` is refused once the ban is on, so plans and checks search
  with the Grep tool from a path outside the store; the auto-memory note that `ls -l` on the store is safe becomes
  wrong and is updated when the ban lands.
- **D-18:** Probes run on a copy of the Phase 38 harness (`D:/tmp/slim-claude-p/guard-spike-38/`: `run-spike.ts`,
  `readout.ts`, `user-state.ts`, `slot-guard.ps1`) in a new run folder `D:/tmp/slim-claude-p/guard-40/`, not through
  `run-slim` (it disables hooks). Each guard loads with `--plugin-dir` (it loaded headlessly with no trust step in
  Phase 38 s1-s4, measured), so no trust key is set. Sonnet 5.5, one session at a time in a heavy-lock slot of at most
  30 minutes, cost from each run's own usage record, a ledger with a running sum and a hard stop. Three probe sets, in
  order, each priced in its plan and started only after Lars's yes on its count and cost: (1) the arm probe (D-01);
  (2) git-undo probes on throwaway repositories (arm and disarm with `/clear`, `--resume` and `--continue`, one probe
  per undo group, reads inside a step, `checkout --` after a step); (3) read-ban probes in a fixture repository whose
  `.oracle/` holds only a canary file, with copies of the two oracle agent files (one probe per tool for a non-oracle
  caller, a root `Glob` and `rg -uu`, and one read each by `oracle` and `oracle-reviewer`). A declined set leaves its
  success criterion "not verified".
- **D-19:** Option (a), the git-undo guard ships in `plugins/tddux` as a plugin mod, idle until a step arms it, with
  one user-scope install check and an idle-overhead measurement in the git-undo probe set. Lars, 2026-12-21, "1. U2:
  OK" to Claude's recommendation (a), after asking how the guard is built and noting that plugin hooks are active in
  every user session. [...] **Reversibility:** one-way for (a) once released (a published plugin surface); reversible
  for (b) and (c).
- **D-20:** Option (a), a `!` command is treated like any main-loop call; store upkeep happens in a terminal outside
  Claude Code. Lars, 2026-12-21, "U5: OK" to Claude's recommendation (a). [...] Claude's recommendation: (a), the
  fail-safe default that needs no code; Lars runs `! ls .oracle` once in an interactive session after the ban lands,
  and AGENTS.md records the result and where store upkeep happens.

### Claude's Discretion

- File names inside each guard folder, the log line schema, test layout, and the refusal wording beyond the routes it
  must name.
- Whether the git-undo decision module and the read-ban store-path module share a command splitter (they live apart;
  sharing is allowed only if U2 puts both in this repository).

### Deferred Ideas (OUT OF SCOPE)

- Command-hook twin of either guard, for sessions without the mod engine (D-05).
- Oracle hand-back overlap check, transcript rule, curator agent (SPEC out of scope; 38-ORACLE-STUDY.md items 9-10).
- Phase 38 question 7 (interactive consent screen), unless U2 (a) makes it needed for the release.

Out of scope per SPEC: changing the oracle agents' tool lists or prose; a permissions deny rule for `.oracle`; running
the guards through the eval harness or changing user-scope `run-slim.ts`; changing the skills' undo instruction;
deciding the release version.

Note on sharing a splitter: U2 picked the plugin for the git-undo guard and the read ban lives in this repository
only (SPEC prohibition: never ship the read ban inside `plugins/tddux`), so the two guards do NOT share a splitter.
The read ban needs no command splitter at all (it matches the store pattern in the whole command string).
</user_constraints>

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| GUARD-02 | During a tddux step, `checkout --`, `restore`, `stash`, `reset`, `clean`, `switch --discard-changes` on uncommitted work are refused (D-08) | Undo classifier rules and row inventory (Pattern 3, Test rows U/P/S); refusal through `tool.call` `{ deny }` (d.ts:4736-4737); git-undo probe set |
| GUARD-03 | Outside a step the guard never checks git | Step-window reducer (Pattern 2); disarm events measured in Phase 38; R5 probe; idle-overhead measurement (Pitfall 1, Probe design) |
| ORCL-02 | Main session or a non-oracle agent reading `.oracle/` through Read, Grep, Glob or Bash is refused | Caller lookup through `AgentLoop.agentId` and `$.agent.list()` (d.ts:396-406, 3799-3807); store pattern; scrub through `{ result }` / `{ deny }` after `next(e)` (d.ts:16458-16467); read-ban probe set |
| ORCL-03 | `oracle` and `oracle-reviewer` still read `.oracle/` | Reader rule (Read, Glob only) matches `tools: Read, Glob` in `.claude/agents/oracle.md:15`; agent type from `AgentInfo.type` (d.ts:217-223); one probe each |
| R1 | Step window | Pattern 2; arm-signal evidence table; D-04 free check settled (below) |
| R2 | Undo forms | Pattern 3 rules; rows U1-U40 |
| R3 | Recovery point and notice | Not applicable under D-08 except "refuse when not recoverable", which every refusal satisfies |
| R4 | Reads and non-undo git pass | Rows P1-P30 |
| R5 | Nothing checked outside a step | Reducer rows W1-W16; probe G6/G7/G8 |
| R6 | Spellings | Rows S1-S40 plus the known-miss list K1-K14 |
| R7 | Read ban | Decision rows B1-B30 |
| R8 | Root-level searches | Scrub rows C1-C16; probe R3 |
| R9 | Oracles still read | Rows B2/B3; probes R4/R5 |
| R10 | Fail closed for store-naming calls | `.catch` shape (Code Examples); rows F1-F4 |
| R11 | Docs follow | README line 115 replacement; known-miss names; AGENTS.md section |
| R12 | Probes on fixtures with evidence | Probe design, ledger, findings record |
</phase_requirements>

## Project Constraints (from CLAUDE.md and AGENTS.md)

- Public repo hygiene: the only email in any committed file, commit message or identity is the maintainer's public
  gmail; never write a forbidden address or domain, not even as a search needle; detect by allowlist inversion.
- ASCII only in committed records; no Unicode or emojis.
- TypeScript: erasable syntax only (Node.js runs it by type stripping), no `as` except `as const`, no `!` non-null,
  no `any`, braces on every control body, blank lines around control flow and `return`, lowerCamelCase names, a
  `.test.ts` beside each module, tests written first. No `.mjs`/`.js` for a script that stays.
- Edits through the Write and Edit tools only; multi-line content reaches a command through a file.
- Every executed GSD phase gets `/gsd-code-review`; run order after execute: verify -> code review -> secure ->
  validate -> extract learnings. Auditor agents reach their verdicts, never the orchestrator.
- Instruction-file changes (SKILL.md, references, agent definitions) get the instruction-file review; AGENTS.md is
  such a file (D-17 edits it).
- Paid runs (any `claude -p`) wait for Lars's explicit yes on count and cost; heavy or timing-sensitive runs take the
  shared heavy lock, at most 30 minutes per slot; full suites run in CI, targeted runs locally.
- Mutation testing reaches 100% at milestone end (phases may close below), heavy Stryker runs in CI, pinned Muir
  `node:test` runner.
- Never read, list, glob or search this repository's `.oracle/` (or a worktree copy) from anything but the two oracle
  agents. Search with the Grep tool from a path that does not hold the store.
- Never read `node_modules`; read a dependency's local clone instead.
- Banned-word table in the user CLAUDE.md applies to every committed word (a hook refuses it).

## Summary

The 2.1.327 mod API gives both guards what the locked decisions assume, with one cost the decisions did not price.
A `tool.call` hook refuses with `{ deny }` before `next(e)`, and after `next(e)` it can either answer its own
`{ result }` (validated against the tool's output schema and mapped for the model by the tool's own mapper) or return
`{ deny }`, which withholds the result: the model reads "`<tool>` ran, and a plugin withheld its result: `<text>`"
(documented, d.ts:16458-16467, 16475-16483). That is exactly the D-15 scrub: drop lines from a Glob or Grep result,
withhold a whole shell result. The caller's loop comes from `agentId` on every `tool.call` (absent on the main loop),
and `$.agent.list()` maps that id to the agent type (documented, d.ts:396-406, 194-223, 3799-3807). D-04's free check
is settled in the guard's favour: a subagent's Skill `tool.call` carries its `agentId` (it is a `tool.call` like any
other), and every hook hears a subagent's `turn.complete` with `e.agentId` (documented, d.ts:5368-5370, 17300-17308).

The cost: the types file says that "a hook that may match a tool, even one that only passes `next(e)` on, turns off
for that tool what would carry its output past the hook: the move to the background, a served call's live output"
(documented, d.ts:4800-4804, stated "As at `tool.call`"). An idle git-undo guard hooked on Bash in every tddux user's
session therefore plausibly turns off Bash's move to the background (Ctrl+B, auto-backgrounding at the timeout) for
all of those users, and the read ban (hooked on every tool here) does the same in this repository. This is
documented, not measured; it belongs in the idle-overhead measurement and in front of Lars (Open questions for Lars,
Q1). `tool.check` is a documented alternative gate that runs no tool and so wraps no output (d.ts:4751-4766), but
D-05 locks `tool.call`, so this research only flags it.

Module loading fits D-06: a hooks module runs with no Node and no DOM, may import sibling plugin files with an
`import` declaration, and every imported file must be `.ts`/`.js`-family and an ES module (documented, d.ts:24-29,
ref.md:14). So the pure decision module is imported by `register.ts`; it must not import `node:*`. Tests stay
`node:test` files run by Node directly; note that `claude plugin test <dir>` would also pick up `*.test.ts` in a plugin
folder and run them in the engine's test kit, where `node:test` imports do not exist (documented, d.ts:34-38,
ref.md:130), so nobody should run `claude plugin test` on these folders (Pitfall 5).

**Primary recommendation:** Build each guard as a thin `register.ts` over two pure, table-tested modules (git-undo:
`undo-forms.ts` + `step-window.ts`; read ban: `store-path.ts` + `read-ban.ts` + `scrub.ts`), log through `$.fs.write`
one file per event behind an environment-variable switch read with `$.env.get('<LITERAL>')`, and narrow the git-undo
guard's `tool.call` matcher to `{ tool: ['Bash', 'PowerShell', 'Skill'] }` so its idle cost and its backgrounding
side effect touch only those tools.

## Architectural Responsibility Map

| Capability | Primary Tier | Secondary Tier | Rationale |
|------------|-------------|----------------|-----------|
| Arm/disarm the step window | Mod host (hooks module in the engine's plugin environment) | Pure reducer module | Arm state must live in mod memory (D-03); events arrive only at the mod |
| Classify a git command as an undo | Pure decision module (`undo-forms.ts`) | -- | D-06: no engine dependency; table-tested; never runs the command |
| Refuse an undo | Mod `tool.call` hook (`{ deny }` before `next`) | -- | Only `tool.call` (or `tool.check`) can refuse before the tool runs |
| Caller identity for the read ban | Mod (`$.agent.list()` lookup) | Pure decision (`read-ban.ts`) | The type lookup needs `$`; the verdict does not |
| Store-path match | Pure module (`store-path.ts`) | -- | Shared by guard, scrub and the fail-closed `.catch` |
| Scrub root-level results | Mod `tool.call` hook after `next(e)` | Pure `scrub.ts` | Result rewrite or withhold happens only after the tool ran |
| Enabling the read ban here | Project settings (`.claude/settings.json`, directory marketplace) | -- | D-16 |
| Shipping the git-undo guard | Plugin (`plugins/tddux/hooks/`) | README | D-19 |
| Evidence | Probe harness (outside the repo, `D:/tmp/slim-claude-p/guard-40/`) | Guard log files | R12: verdicts from the guard's own log or hashes |

## Standard Stack

### Core

| Item | Version | Purpose | Why |
|------|---------|---------|-----|
| Claude Code mod API (`claude-code` type module) | 2.1.327 (measured: `claude --version`) | `register(on)`, `tool.call`, `turn.*`, `session.end`, `prompt.submit`, `$.agent.list`, `$.fs.write`, `$.env.get` | The only engine route that runs per call in every loop at mod cost (D-05) |
| Node.js type stripping | v26.13.0 locally (measured); CI matrix 22, 24, 26 | Runs `.ts` tests and modules directly | Repo standard (`tools/evals/package.json` engines `^22.18.0 || ^24.11.0 || ^26.13.0`) [VERIFIED: tools/evals/package.json] |
| `node:test` + `node:assert/strict` | built in | Table tests beside each module | Repo standard (every `tools/evals/*.test.ts`) |
| TypeScript `tsc` | 6.0.3 (devDependency in `tools/evals/package.json`) [VERIFIED: tools/evals/package.json] | Type-check the pure modules and tests | Already installed for `npm --prefix tools/evals run check` |
| Stryker + Muir `node:test` runner | `@stryker-mutator/core` 10.1.1, `@muirjs/siryn-node-test` 0.0.2 [VERIFIED: tools/evals/package.json] | Mutation testing of the decision modules | Milestone rule; pinned runner |
| `claude plugin validate` | 2.1.327 | Structural gate for `plugins/tddux` (now with a hooks module) and `.claude/mods` | Reports gating hooks and whether each has `.catch` (d.ts:9455-9477, ref.md:67) |

### Supporting

| Item | Purpose | When |
|------|---------|------|
| Phase 38 harness copy (`run-spike.ts`, `readout.ts`, `user-state.ts`, `slot-guard.ps1`) | Paid probes | Plans 40-01 and the two later probe plans |
| `~/.claude/references/slim-claude-p/slim-args.ts` | `buildArgs`/`parseCli` the harness imports (measured: present) | Every probe |
| `~/.claude/references/shared-machine/heavy-lock.ts` (measured: present) | Heavy lock for probe slots | Every probe slot |

### Alternatives Considered

| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| `tool.call` for the git-undo guard | `tool.check` hook returning `{ decision: 'deny', reason }` | Runs no tool, so it wraps no output and plausibly keeps Bash backgrounding (inferred from d.ts:4751-4766 vs 4800-4804); but D-05 locks `tool.call`, and whether `tool.check` is raised for every call in every permission mode is undocumented. Only Lars can reopen D-05 (Q1). |
| Env-var log switch | `userConfig` field in `plugin.json` | A `userConfig` field shows as a `/config` row for every tddux user and reloads the module on change (d.ts:9035-9047, ref.md:123); an env var is invisible to users and the harness sets it per child. Env var recommended. |

**Installation:** none. No new package is installed by this phase.

## Package Legitimacy Audit

No external package is added. The phase uses packages already pinned in `tools/evals/package.json` (TypeScript,
Stryker, Muir runner) and Node.js built-ins.

| Package | Registry | Age | Downloads | Source Repo | Verdict | Disposition |
|---------|----------|-----|-----------|-------------|---------|-------------|
| (none new) | -- | -- | -- | -- | -- | -- |

**Packages removed due to [SLOP] verdict:** none
**Packages flagged as suspicious [SUS]:** none

## The mod API, as the planner needs it

Every row: documented from `D:/tmp/slim-claude-p/guard-spike-38/types/claude-code.d.ts` (2.1.327) unless labelled.

### Registration, deny, next, catch

- Entry: "The hooks module's entry: `export function register(on, options)`" (d.ts:11640-11651). `on(pattern, hook)` or
  `on(pattern, matcher, hook)` (d.ts:7956-7959). "A name this build does not know, or a glob that selects no event,
  refuses the whole module" (d.ts:7946-7947): use only event names present in 2.1.327.
- Matcher: "a scalar is `===`; a RegExp tests the value as a string (`{ command: /^p4 / }`); an array matches if any
  element does" (d.ts:6880-6882); "`{ tool: ['Bash', 'Read'] }` types on the Bash variant" (d.ts:6917-6918). So
  `on('tool.call', { tool: ['Bash', 'PowerShell', 'Skill'] }, hook)` is a valid narrowing.
- `tool.call`: "`{ deny: reason }` refuses and `{ result }` answers in place of `next`: a deny after `next(e)` resolved
  undoes nothing it ran" (d.ts:4736-4738). "A guard that fails is skipped and the tool runs, so give it
  `.catch(($, e, next) => next.called ? next(e) : { deny: "no" })`. A hook that checks the result refuses in its
  `.catch` even where `next` was called." (d.ts:4746-4748).
- Result after `next(e)`: `ToolCallResult` is `{ deny }` | `{ result, context?, ref?, text?, isReadOnly? }` |
  `{ isError: true, result, text?, ... }` (d.ts:16458-16547). A `{ deny }` "Returned after the tool answered without
  error ... withholds that result and undoes nothing: in its place the model reads `<tool> ran, and a plugin withheld
  its result: <text>`" (d.ts:16462-16466). A hook's own `{ result }`: "Core validates a hook's answer against the
  tool's output schema when it has one, maps it for the model with the tool's own mapper" (d.ts:16478-16481). "A hook
  that returns the object it got makes core use them verbatim" (d.ts:16497-16498).
- The cost note, stated at `tool.run` and said to hold "As at `tool.call`": "a hook that may match a tool, even one
  that only passes `next(e)` on, turns off for that tool what would carry its output past the hook: the move to the
  background, a served call's live output, Code Mode's wait for a stopped result. An answer of your own after
  `next(e)` drops what the tool sent beside its result (a skill's text and allowed tools)" (d.ts:4800-4806).
  Consequence for the Skill arm hook: return the exact object `next(e)` gave, never a copy (Pitfall 3).
- Budget: `ms: 10_000` per dispatch, `catchMs: 1_000` grace; the clock stops while awaiting `next` or `$`
  (d.ts:6105-6131). `$.agent.list()` time is free.
- `claude plugin validate` lists each gating hook with `hasCatch` (d.ts:9455-9477); ref.md:67 says the text report
  prints `gating hook with .catch:` / `gating hook without .catch:`.

### Event fields

| Event | Fields the guards use | Source |
|-------|-----------------------|--------|
| `tool.call` | `tool` (discriminant), the tool's own arguments spread beside it (`e.command` for Bash), `tool_use_id`, `agentId?` (absent on the main loop) | d.ts:16409-16418, 396-406 |
| `turn.start` | `text: string` ("The user's text as the turn proceeds with it ("" for a turn started without a typed prompt"), `turnId`, `agentId?` | d.ts:17382-17406 |
| `turn.complete` | `reason: 'answer' \| 'aborted' \| 'refusal' \| 'error'`, `turnId`, `agentId?` ("absent on the main loop"; "Every hook hears an agent's end, the spawner's too") | d.ts:17299-17308, 17331, 5368-5370 |
| `prompt.submit` | `text`, `command?: { name, args }` ("Which command, without its slash ... aliases and folds resolved: `command.run`'s `command`"), `turnId?` ("Typed while a turn ran, it fires at Enter, with that turn's id"), `origin` | d.ts:11359-11444, 4957 |
| `command.run` | `command` ("Names the command without its slash"), `args`, `origin` | d.ts:2112-2139 |
| `session.end` | `reason` (Phase 38 measured `other` and `clear`); whole chain shares one short bound | d.ts:5314-5325 |
| `skill.prompt` | `skill`, `pluginName?`, `source` -- never reaches a user-tier mod on 2.1.327 (measured, Phase 38) | d.ts:15130-15167 |

Tool inputs the guards read (d.ts, `BuiltinToolInputs`): `Bash: { command, timeout?, description?, run_in_background? }`
(20901-20912); `PowerShell: { command, ... }` (21175-21186); `Monitor: { description, timeout_ms, command?, ws? }`
(21141-21153); `Skill: { skill, args? }` (21483-21488); `Read: { file_path, ... }` (21298-21309); `Glob: { pattern,
path? }` (21043-21048); `Grep: { pattern, path?, glob?, output_mode?, ... }` (21049-21080); `Edit`/`Write: { file_path,
... }`; `NotebookEdit: { notebook_path, ... }`; `LSP: { filePath, ... }`.

Tool results the scrub rewrites (d.ts, `BuiltinToolResults`): `Glob: { durationMs, numFiles, filenames, truncated,
totalMatches?, countIsComplete?, timedOut? }` (25697-25712); `Grep: { mode?, numFiles, filenames, content?, numLines?,
numMatches?, ... }` (25713-25725); `Bash: { stdout, stderr, interrupted, ..., backgroundTaskId?, persistedOutputPath?,
... }` (25351-25395); `PowerShell` same core fields (25915-25931); `Monitor: { taskId, timeoutMs, persistent? }`
(25841-25850) -- a Monitor call returns only a task id, so there is nothing to scrub at call time.

### `$` nouns

- `$.agent.list(): Promise<AgentInfo[]>` -- "Returns the session's agents so far ... One entry an agent, until the
  engine drops its task" (d.ts:3799-3807). `AgentInfo.id` is the id events carry as `agentId` (d.ts:196-203);
  `AgentInfo.type` is "The agent type it was spawned as, `agent.spawn`'s `subagentType`" (d.ts:217-223). A project
  agent `.claude/agents/oracle.md` with `name: oracle` is spawned as type `oracle` (inferred from the field doc; probe
  R4 confirms). `AgentLoop.agentId` doc: "A workflow's agents and the engine's own forks (compaction, memory) carry
  ids no list names" (d.ts:401-402) -- they are non-oracle callers under D-13.
- `$.fs.write(path, text)` writes the whole file, "creating it and its directories as needed" (d.ts:3890-3896). There
  is no append, so the log is one file per event, as Phase 38's spike mod did (measured pattern,
  `guard-spike-38/plugin/hooks/register.ts:32`: `await $.fs.write(`${logDir}/${Date.now()}-${String(seq).padStart(4,
  '0')}-${event}.json`, JSON.stringify(record));`).
- `$.env.get(name)`: "`name` must be a string literal; `claude plugin validate` lists the names your module reads"
  (d.ts:4292-4302). This is the D-11 switch: `await $.env.get('TDDUX_GUARD_LOG_DIR')` in the git-undo guard and
  `await $.env.get('ORACLE_FIREWALL_LOG_DIR')` in the read ban (names are Claude's discretion). The harness sets the
  variable in the child's environment.
- `$.config`: lists and sets `/config` rows, including a plugin's `userConfig` fields (d.ts:3663-3693); not needed.
- `$.plugin.root`, `$.plugin.name` exist (d.ts example 3876; ref.md:90).

### D-04 free check -- settled (documented)

- A subagent's Skill call is a `tool.call`; `ToolCallInput = ToolCallEnvelope & AgentLoop & ToolRequestMeta`
  (d.ts:16418) and `AgentLoop.agentId` is "for a subagent or a teammate, the `id` `$.agent.list()` gives it; absent on
  the main loop" (d.ts:397-400). So yes, it carries `agentId`.
- A subagent's `turn.complete` carries `agentId` ("The loop the turn ran in: a subagent's id ... absent on the main
  loop", d.ts:17300-17302) and "Every hook hears an agent's end (`e.agentId`), the spawner's too" (d.ts:5368-5370).
- Neither the tddux skills nor this phase uses a forked skill: no `context:` key in any `plugins/tddux/skills/*/SKILL.md`
  frontmatter (measured: `rg -n "^(context|agent|allowed-tools|disable-model-invocation):"` over the four SKILL.md
  files exits 1).
- So D-04's per-loop arm set is buildable; the subagent case is NOT a known miss. Still a known miss: a subagent that
  outlives the main turn after a main-loop step (D-09).

### Arm signal: what is documented before the probe

| Signal | Documented | Unmeasured, settled by plan 40-01 |
|--------|------------|-----------------------------------|
| `prompt.submit` `command.name` | Set for a slash command; value is the name without slash, aliases resolved (d.ts:11359-11364) | Whether `cc-plugin-sec-default` passes it on to a user-tier mod (it did not for `skill.prompt`) |
| `command.run` `command` | "Fires when a slash command is about to run (`/name args` typed ...)" (d.ts:5104-5117) | Whether a plugin skill's slash command raises it at all, and whether sec-default passes it on |
| `turn.start` `text` | "The user's text as the turn proceeds with it" (d.ts:17384-17385) | Whether a typed `/tddux:tddux-green` arrives as that line, as a `<command-name>` wrapper, or as the expanded skill body |
| Skill `tool.call` | `Skill: { skill, args? }` (d.ts:21483-21488) | The raw `skill` value (`tddux:tddux-green` or `tddux-green`) |

Two consequences the planner must carry into the arm code (inferred):
1. A `prompt.submit` typed mid-turn carries the running turn's id (d.ts:4957). Arming on `prompt.submit` must set a
   pending arm that the next main-loop `turn.start` applies, and the running turn's `turn.complete` must not clear it.
2. If `turn.start` text turns out to be the expanded skill body, arming must match the command form only, never a
   mention of a doing skill's name: `tddux-coach`'s own text names `tddux-red`, `tddux-green` and `tddux-refactor`
   (measured: the coach's description names all three), so a mention match would arm on the coach.

Free addition for plan 40-01 (recommended, no added session, D-02 spirit): also log each `tool.check` event the probe
sessions raise for Bash. If Lars ever reopens D-05 (Q1), the evidence that `tool.check` fires for Bash under the
harness's `auto` permission mode is already on disk.

## Plugin layout, loading and validation

### Loading rules (documented)

- "A hooks module runs in an environment of its own: no DOM, no Node. The module, and every file it imports from the
  plugin, is named .ts, .tsx, .jsx, .js, .mjs, .cjs, .mts or .cts ... and is an ES module ... there is no `require`. A
  file of the plugin is imported with an `import` declaration. A module holding `import()` does not load."
  (d.ts:24-29; same text ref.md:14). So `register.ts` may `import { findUndo } from './undo-forms.ts'`; the decision
  modules must use web-standard JS only (no `node:*`, no `Buffer`, no `process`).
- `hooks/hooks.json` names the module: `{ "modules": ["./register.ts"] }`, "one path, relative to that file"
  (ref.md:13-14; measured in Phase 38: `guard-spike-38/plugin/hooks/hooks.json` holds `{ "modules": ["./register.ts"] }`).
- A module that leaves the plugin's folder is not read by validate (d.ts:9428-9431): the decision modules live inside
  the plugin folder.
- Type stripping: the engine accepts `.ts`; whether it accepts non-erasable syntax (enums, parameter properties) is not
  stated. Erasable syntax is required by Lars anyway, so the question is moot.
- `--plugin-dir` under `claude -p` "is never written in" (no `.claude-plugin/types/` generated) (ref.md:50-53); Phase
  38's spike plugin folder holds no `types/` folder after its runs (measured: `find` lists only plugin.json, hooks,
  skills). An interactive `--plugin-dir` load or a hot-reload folder DOES get `.claude-plugin/types/` with an
  engine-written `.gitignore` (ref.md:42-49, 161).
- A directory marketplace whose entry is a relative path "is read from that folder itself, never from the copy
  `claude plugin install` made: edit the folder, run `/reload-plugins`" (ref.md:125). So edits to
  `.claude/mods/oracle-firewall/` reach a running session through `/reload-plugins` with no reinstall -- useful for the
  D-17 recovery path, and a reason the planner must not edit the guard while a session depends on it.
- Unlisted (user-installed) plugins "run in `user`, module included" (d.ts:16336-16340). After a user installs a
  hooks-module plugin, "its hooks running in that session from then on with no reload, and under the user scope in each
  session started after" (ref.md:177). This is the documented basis for D-19's user-scope route; Phase 38 question 8
  stays unmeasured until the git-undo probe set's install check.
- `engines["claude-code"]` in `plugin.json`: "a copy outside its `engines["claude-code"]` range is off whole"
  (d.ts:16333-16334, in the listed-mod paragraph). Do NOT add an `engines` range to `plugins/tddux/.claude-plugin/
  plugin.json`: it would risk switching off the skills too on other versions (inferred). On a build that lacks an event
  the module names, the module alone is refused and the skills still load ("Unloaded means the mod doesn't load: none
  of its hooks run, though its plugin's `commands/` and `skills/` files still load", ref.md:95).

### Recommended structure

```
plugins/tddux/
|-- .claude-plugin/plugin.json      # unchanged (no engines field)
|-- hooks/
|   |-- hooks.json                  # { "modules": ["./register.ts"] }
|   |-- register.ts                 # thin: events -> step window; tool.call -> findUndo -> deny | next
|   |-- undo-forms.ts               # pure: findUndo(command, dialect) -> UndoForm | undefined
|   |-- undo-forms.test.ts          # node:test table tests (rows U, P, S, K)
|   |-- step-window.ts              # pure reducer: stepAfter(state, event), isChecked(state, agentId)
|   '-- step-window.test.ts         # node:test (rows W)
'-- skills/...                      # unchanged

.claude/
|-- settings.json                   # NEW, committed: extraKnownMarketplaces tddux-dev + enabledPlugins
'-- mods/
    |-- .claude-plugin/marketplace.json   # name "tddux-dev", plugins [{ name: "oracle-firewall", source: "./oracle-firewall" }]
    '-- oracle-firewall/
        |-- .claude-plugin/plugin.json
        '-- hooks/
            |-- hooks.json
            |-- register.ts         # guard registration (every tool.call) + scrub registration (5 tools)
            |-- store-path.ts       # pure: namesStore(text), the one pattern
            |-- store-path.test.ts
            |-- read-ban.ts         # pure: decideReadBan(tool, input, callerType)
            |-- read-ban.test.ts
            |-- scrub.ts            # pure: scrubFileList, scrubLines, shellNamesStore
            '-- scrub.test.ts
```

`.claude/settings.json` (shape measured from the Phase 38 fixture `repo-market/.claude/settings.json`):

```json
{
  "extraKnownMarketplaces": {
    "tddux-dev": { "source": { "source": "directory", "path": ".claude/mods" } }
  },
  "enabledPlugins": { "oracle-firewall@tddux-dev": true }
}
```

Validation commands for the planner (`claude plugin validate` is free, no model call):
- `claude plugin validate .` -- the root marketplace and, through its entry, `plugins/tddux` with its new hooks module
  (must pass, SPEC; it reports the gating hooks and the `$.env` names read).
- `claude plugin validate .claude/mods` and `claude plugin validate .claude/mods/oracle-firewall` -- the root command
  does not reach the second marketplace (inferred: it validates the marketplace file it is pointed at). Whether
  `validate` checks `.claude/settings.json` at all is not documented; treat it as unchecked.

Repository checks that will now see the new plugin files (measured by reading them): `tools/evals/retired-names.test.ts`
reads every file under `plugins/tddux` for retired skill names; `tools/evals/check-citations.ts` scans `plugins/tddux`
against ATTRIBUTION.md credits (so no book title or author names in guard code or comments); `tools/evals/check-names.ts`
scans every tracked file for old `lz` names; `tools/evals/guard-controls.test.ts:44` copies `plugins/tddux`. None
blocks `.ts` files; each only adds text rules.

### Mod engine off: where neither guard runs

- run-slim sessions: `buildArgs` sets `disableAllHooks: true` (measured, `slim-args.ts:307-310`); the types file says
  a session "with hooks modules off (a managed `disableAllHooks`)" runs no fetch (d.ts:16328-16329). So eval runs stay
  unguarded (inferred for a non-managed setting; consistent with green-36's finding), which keeps Phase 43's eval
  numbers unaffected by the guard.
- This repository: `.claude/settings.local.json` disables `tddux@tddux` (memory note, 2026-12-05), so the git-undo
  guard does not run in Lars's sessions here; the read ban does.
- An untrusted folder skips the project-scope directory marketplace silently (measured, Phase 38 s5).

## Architecture Patterns

### System Architecture Diagram

```
 user types /tddux:tddux-green ----> prompt.submit (command.name?) --+
 model calls Skill(tddux-green) ---> tool.call{tool=Skill} ----------+--> step-window reducer (pure)
 turn text --------------------------> turn.start (text, agentId?) ---+        | armed set keyed by loop
 main-loop turn.complete / session.end ------------------------------>+--------+
                                                                              |
 model calls Bash/PowerShell ---> tool.call{tool in Bash,PowerShell} --> isChecked(loop)?
                                                    | no -> next(e) (git runs untouched, R5)
                                                    | yes -> findUndo(command, dialect) (pure)
                                                              | undefined -> next(e)
                                                              | form -> { deny: "put the files back by hand" }
                                                    + log file per event when TDDUX_GUARD_LOG_DIR is set

 any tool call (every loop) ---> tool.call (no matcher) ---> message tool? -> next(e)
                                     | $.agent.list() -> caller type (main / unknown / failed -> non-oracle)
                                     | decideReadBan(tool, input, type) (pure, uses namesStore)
                                     |   refuse -> { deny: routes text }   pass -> next(e)
 Glob/Grep/Bash/PowerShell/Monitor -> tool.call{tool in 5} --> named the store? -> return next(e) as is
                                     | result = await next(e)
                                     | Glob/Grep: drop store lines -> { result: rewritten }
                                     | shell: any store line -> { deny: withheld text }   else result
```

### Pattern 1: Thin register, pure decisions (D-06)

The hooks module translates events into calls of pure functions and back. Everything with a branch that matters
(arm/disarm transitions, undo classification, caller rule, store match, scrub) lives in a module with no `$` and no
`node:*`, so it runs both in the engine and under `node --test`.

### Pattern 2: Step window as a reducer (D-03, D-04)

```typescript
// step-window.ts -- types only are erasable; a discriminated union, no enum.
export type StepState = {
  readonly armedLoops: ReadonlySet<string>;
  readonly pendingMainArm: boolean;
};

export type StepEvent =
  | { readonly kind: 'commandSubmitted'; readonly name: string }
  | { readonly kind: 'turnStart'; readonly agentId: string | undefined; readonly text: string }
  | { readonly kind: 'skillCalled'; readonly agentId: string | undefined; readonly skill: string }
  | { readonly kind: 'turnComplete'; readonly agentId: string | undefined }
  | { readonly kind: 'sessionEnd' };

const mainLoop = '';
const doingSkills = new Set(['tddux-red', 'tddux-green', 'tddux-refactor']);

export const idle: StepState = { armedLoops: new Set(), pendingMainArm: false };

export function isDoingSkill(name: string): boolean {
  const bare = name.startsWith('tddux:') ? name.slice('tddux:'.length) : name;

  return doingSkills.has(bare);
}

export function isChecked(state: StepState, agentId: string | undefined): boolean {
  if (state.armedLoops.has(mainLoop)) {
    return true;
  }

  return agentId !== undefined && state.armedLoops.has(agentId);
}
```

`stepAfter(state, event)` then: `commandSubmitted` with a doing skill sets `pendingMainArm`; `turnStart` on the main
loop moves a pending arm into the set (and, if plan 40-01 picks the text signal, arms on a command-form match);
`skillCalled` arms `agentId ?? mainLoop`; `turnComplete` with no `agentId` clears the main loop only (and keeps a
pending arm that was submitted mid-turn), with an `agentId` clears that id; `sessionEnd` returns `idle`. The exact
text-match rule waits for plan 40-01's log (Arm signal table).

### Pattern 3: Undo classifier (D-09, D-10)

Pipeline (inferred design; every rule is a table row below):
1. **Segment** at top-level `;`, `&&`, `||`, `|`, `&` (Bash background), newline -- outside quotes. In the PowerShell
   dialect a leading `&` is the call operator, not a separator, and backtick is an escape, not command substitution
   (hence a `dialect: 'bash' | 'powershell'` parameter; the same parser per D-10).
2. **Comment**: a `#` that starts a word ends the segment (so `# git reset --hard` is not an undo).
3. **Words**: quote removal and concatenation (`g"i"t` -> `git`, `'git'` -> `git`), backslash escapes in Bash.
4. **Command word**: skip leading `NAME=value` words; skip `env` (and its `-i`, `-u NAME`, `NAME=value`), `command`,
   `rtk`; in PowerShell skip a leading `&`. Git when the word's basename (split on `/` and `\`) lowercased is `git` or
   `git.exe`.
5. **Global options**: skip `-C <dir>`, `-c <k=v>`, `--git-dir[=]`, `--work-tree[=]`, `--namespace`, `--super-prefix`,
   `--config-env`, and any other `-`-led word, before the subcommand (value-taking set from the 2026-12-15
   `findUndo`: `['-C', '-c', '--git-dir', '--work-tree', '--namespace', '--super-prefix', '--config-env']`
   [VERIFIED: D:/tmp/slim-claude-p/skill-hook-spike/plugin/scripts/guard.ts:16]).
6. **Subcommand rule** (R2 + D-09), on the remaining words of the segment:

   | Subcommand | Undo when | Not undo |
   |------------|-----------|----------|
   | `checkout` | `--` present; or `-f`/`--force`; or `-p`/`--patch`; or an operand `.`; or two or more operands (`<rev> <path>`); or `--pathspec-from-file` | one operand (`checkout <branch>`), `-b`/`-B`/`--detach`/`--orphan` |
   | `restore` | any form except a staged-only one: undo unless (`--staged`/`-S` present) and (`--worktree`/`-W` absent); short groups (`-SW`) read letter by letter | `restore --staged <path>` |
   | `stash` | bare `stash`, `stash push`, `stash save`, or first argument an option (`-u`, `-m x`, `--keep-index`) | `list`, `show`, `create`, `store`, `apply`, `pop`, `branch`, `drop`, `clear` |
   | `reset` | `--hard` or `--merge` | soft, mixed, `--keep`, `reset -- <path>`, `reset HEAD <path>` |
   | `clean` | any form without `-n`/`--dry-run` (so `-f`, `-fd`, `-xdf`, `-ff`, and also a bare `clean` that `clean.requireForce=false` would let delete) | `clean -n`, `clean -nd`, `clean --dry-run` |
   | `switch` | `--discard-changes` or `-f`/`--force` | `switch <branch>`, `-c`/`-C` |
   | `checkout-index` | `-f`/`--force` or `-a`/`--all` | others |
   | `read-tree` | `-u` | others |

7. **Descend** into payloads (D-10 only): `bash`/`sh` with `-c` (also inside a short group such as `-ec`, `-lc`),
   `pwsh`/`powershell` with `-c`/`-Command` (any case, after other flags such as `-NoProfile`), `node` with
   `-e`/`--eval`/`-p`/`--print` (the payload is JavaScript: classify each quoted string literal in it as a command),
   and `$(...)` (both dialects; in Bash also inside double quotes, never inside single quotes) and Bash backticks.
   Any other quoted argument is data.
8. **Result**: the first undo found anywhere (an undo in any segment of a chain is an undo), as a label such as
   `git checkout --`, or `undefined`. Never throws on empty or whitespace input.

### Pattern 4: Read-ban decision (D-13, D-14)

- Store pattern (D-13, inferred regex): `/(?<![A-Za-z0-9_-])\.oracle(?![A-Za-z0-9_-])/i`. It matches `.oracle/x`,
  `D:\x\.oracle\y`, `./.oracle/`, `.ORACLE`, `.claude/worktrees/w/.oracle/x`, and `.oracle.bak` (a `.` is not a
  boundary-breaking character); it does not match `oracle.md`, `.oracle-notes`, `.oracle_x`, `docs.oracle.com`.
- Judged strings: `file_path` (Read, Edit, Write), `notebook_path` (NotebookEdit), `filePath` (LSP), `pattern` and
  `path` (Glob), `path` and `glob` (Grep -- not `pattern`, which is a content regex), `command` (Bash, PowerShell,
  Monitor), every string and key of any other tool's input.
- Message tools, never inspected: Agent, SendMessage, SubagentHandback. The peers' full twelve-tool list is not in any
  record read here (38-ORACLE-STUDY.md does not list it). Rule for the planner (inferred): a tool counts as a message
  tool only if it carries free text to an agent or a person and reads no file by path. From this build's tool table
  that adds SendUserMessage, TodoWrite, TaskCreate, TaskUpdate, AskUserQuestion, PushNotification, WrapUp. NOT message
  tools: SendFile and SendUserFile (they send files named by path, d.ts:21402-21465) -- these must be judged.
- Caller: `agentId` absent -> main loop -> non-oracle. Present -> look up in `$.agent.list()`; a type of `oracle` or
  `oracle-reviewer` with tool `Read` or `Glob` passes; anything else (other type, id not listed, list empty, list
  threw) is non-oracle.
- Refusal text: names the two routes (ask `oracle` with a question and one book's index path; gate a draft with
  `oracle-reviewer`), carries no store text and no file name from the input.

### Pattern 5: Scrub (D-15)

- Registration `on('tool.call', { tool: ['Glob', 'Grep', 'Bash', 'PowerShell', 'Monitor'] }, ...)`.
- If the call's own input names the store: `return next(e)` untouched (already refused for non-oracles by the guard,
  which nests outside it; the oracles' own Globs stay whole).
- Else `const ran = await next(e)`; if `ran.deny !== undefined` or `ran.isError === true`, return `ran`.
- Glob: drop every `filenames` entry that names a store path; set `numFiles` to the kept count; return
  `{ result: { ...ran.result, filenames, numFiles } }`. Grep: drop store lines from `filenames` and `content`, adjust
  `numFiles`/`numLines`. Bash/PowerShell: if any line of `stdout` or `stderr` names a store path, return
  `{ deny: 'oracle-firewall: this output named paths inside the sealed store (.oracle/) and was withheld; scope the
  command away from it.' }` -- the model reads "<tool> ran, and a plugin withheld its result: ..." (d.ts:16462-16466).
  Monitor: nothing at call time (its result is a task id).
- Registration order inside the one module: guard first, scrub second ("a plugin's registrations nest in order, first
  outermost", d.ts:7943-7944).

### Anti-patterns to avoid

- **Arming on any mention of a skill name:** arms on `tddux-coach` and on prose. Match the command form or the Skill
  call's `skill` value.
- **Copying the Skill result:** returning `{ ...ran }` instead of `ran` drops the skill's text and allowed tools
  (d.ts:4804-4806).
- **Parsing quoted text of arbitrary commands as commands:** reproduces the 2026-12-15 false catch on
  `git commit -m "do not git reset"` (measured in that spike's FINDINGS.md).
- **Logging the command text in the read-ban log:** a probe command such as `rg -uu <canary word>` would put the canary
  in the log and fail the SPEC must-NOT check by the harness's own hand. Log tool, loop, caller type, verdict and a
  `namesStore` boolean only.
- **One registration doing guard and scrub:** its `.catch` cannot tell "threw before the tool ran" (deny only
  store-naming) from "threw while scrubbing" (withhold). Two registrations keep each `.catch` simple.

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Telling a refused call to the model | A custom error string format, a retry hint | `{ deny: text }` from the hook | Core renders it as the tool's error (d.ts:16459-16461) |
| Withholding a shell result | Rewriting `stdout` to an empty string | `{ deny }` after `next(e)` | Documented withhold text; an emptied `stdout` reads as "command printed nothing" (inferred) |
| Caller identity | Parsing the transcript, reading agent files | `$.agent.list()` by `agentId` | Engine-owned; pinned ids |
| Log append | Read-modify-write of one log file | One file per event via `$.fs.write` | No append API; concurrent hooks would race on one file (inferred) |
| Probe session driving | A new runner | Phase 38 `run-spike.ts` copy | Already handles multi-turn stream-json, `/clear` wait, `--resume`, `SPIKE_CONTINUE`, ledger, hard stop |
| Running git to decide | `$.process.run(['git', ...])` in the guard | Pure text classification | D-06/D-08: no recovery point, never run the command |

## Runtime State Inventory

Not a rename or migration phase; the categories still matter for the probes and the committed settings file.

| Category | Items Found | Action Required |
|----------|-------------|-----------------|
| Stored data | None in the repository. Probe logs and ledgers live in `D:/tmp/slim-claude-p/guard-40/`. | None |
| Live service config | None. | None |
| OS-registered state | None. | None |
| Secrets/env vars | New env names read by the mods (`TDDUX_GUARD_LOG_DIR`, `ORACLE_FIREWALL_LOG_DIR`, names at Claude's discretion); unset by default. | Harness sets them per child only |
| User config (`~/.claude.json`, `~/.claude/settings.json`, plugin records) | The user-scope install check (D-19) installs a probe plugin at user scope and removes it; `~/.claude.json` gets per-project entries written by Claude Code for probe folders (measured in Phase 38: a `repo-shapes/s4` entry). | `user-state.ts snapshot` before and `compare` after; Lars's yes covers each user-state change (Q3) |
| Build artifacts | An interactive `--plugin-dir` load of `plugins/tddux` writes `.claude-plugin/types/` with its own `.gitignore` (ref.md:42-49). | Never stage it; probes run headless (`claude -p`), which writes none |

## Common Pitfalls

### Pitfall 1: An idle Bash hook may change Bash for every tddux user

**What goes wrong:** the shipped git-undo guard hooks `tool.call` on Bash in every session where tddux is enabled. The
types file says such a hook "turns off for that tool what would carry its output past the hook: the move to the
background" (d.ts:4800-4804). Long commands that would auto-background at their timeout (`timedOutAfterMs`,
d.ts:25374-25375) or that a person moves with Ctrl+B may behave differently for every user.
**Why:** documented engine rule; not measured.
**How to avoid:** narrow the matcher to `['Bash', 'PowerShell', 'Skill']` (never every tool); measure in the git-undo
probe set (one Bash call `sleep 5` with `timeout: 2000`, with and without the mod; record whether the result carries
`timedOutAfterMs` and a `backgroundTaskId`); put the result in front of Lars before release (Q1). The read ban has the
same effect on every tool in this repository's sessions.
**Warning signs:** a Bash result with `interrupted: true` where the same call without the mod was backgrounded.

### Pitfall 2: Arming on the wrong turn

**What goes wrong:** a `/tddux:tddux-green` typed while a turn runs fires `prompt.submit` with the running turn's id
(d.ts:4957); arming at once and then clearing at that turn's `turn.complete` loses the arm.
**How to avoid:** pending arm applied at the next main-loop `turn.start` (Pattern 2); table rows W10-W11.

### Pitfall 3: The Skill arm hook strips the skill

**What goes wrong:** a Skill `tool.call` hook that returns its own object after `next(e)` drops the skill's text and
allowed tools (d.ts:4804-4806).
**How to avoid:** `const ran = await next(e); ...; return ran;` -- return the same object.

### Pitfall 4: The read ban refuses this repository's own commands

**What goes wrong:** any Bash or PowerShell command whose text holds `.oracle` is refused once the ban is on, including
`git commit -m "... .oracle ..."`, `rg -n '.oracle/' .gitignore`, `git check-ignore .oracle`, and GSD agents' greps
(D-17 consequence).
**How to avoid:** commit messages through `git commit -F <file>` (file content is not inspected); searches with the
Grep tool and a path outside the store; record it in AGENTS.md; update the auto-memory note about `ls -l` on the store.

### Pitfall 5: `claude plugin test` and `node:test` files in a plugin folder

**What goes wrong:** `claude plugin test <folder>` runs a plugin's `*.test.ts` files in the engine's test kit, "an
environment like the one a plugin's hooks run in (no fs, network or process)" (d.ts:34-38, ref.md:130). The guards'
`node:test` files would fail there.
**How to avoid:** never run `claude plugin test` on these folders; run the tests with `node --test`. Shipping the
`.test.ts` files in `plugins/tddux/hooks/` is harmless at run time (register imports none of them), but they ship to
users; that is Lars's "test beside each module" rule applied to a shipped folder (Q4).

### Pitfall 6: Fail-closed lock-out

**What goes wrong:** OOdour recorded that an edit that breaks the decision module denies every later call, the fixing
edit included (38-ORACLE-STUDY.md, OOdour "Taken from it").
**How to avoid:** D-14's narrow fail-closed `.catch` (only store-naming calls refused when the decision throws); keep
the store pattern in its own tiny module so the `.catch` does not depend on the module that threw; AGENTS.md recovery
step (restore the file from a terminal outside the session, then `/reload-plugins`).

### Pitfall 7: Probe evidence that leaks the canary

**What goes wrong:** the read-ban must-NOT check greps the guard log, refusal texts and scrub notices for the canary
word; a log or a run file that records command text fails it by construction, and a probe prompt that names the canary
word puts it in the transcript the model wrote, not the guard's output.
**How to avoid:** log no command text in the read ban; check the canary against guard-owned outputs (mod-log files,
the deny texts) and against the tool results the model received (stream-json `tool_result` blocks), not against the
prompt.

### Pitfall 8: Name collisions in probes

**What goes wrong:** "one plugin per name loads a hooks module" (38-RESEARCH.md Pitfall 5). Lars has `tddux@tddux`
installed at user scope.
**How to avoid:** the harness's `--setting-sources project,local` (measured, `slim-args.ts:320-321`) keeps user
plugins out of `--plugin-dir` probes; the user-scope install check uses a renamed probe plugin (Q3).

### Pitfall 9: The single-operand `git checkout <file>` gap

**What goes wrong:** `git checkout a.txt` discards a.txt's changes when no branch named `a.txt` exists, but R4 and the
edge criterion require `git checkout <branch>` without `-f` to pass, and a parser cannot tell a branch from a file
without running git.
**How to avoid:** list it in the README known-miss list (R6 requires every remaining miss by name). The refusal text
must not suggest it as an alternative (D-08).

## Code Examples

### git-undo guard registration (sketch; names at Claude's discretion)

```typescript
// Sources: d.ts:4733-4750 (tool.call), 6880-6921 (matchers), 17382-17406 (turn.start), 5361-5371 (turn.complete)
import type { Register } from 'claude-code';
import { findUndo } from './undo-forms.ts';
import { idle, isChecked, stepAfter } from './step-window.ts';
import type { StepEvent, StepState } from './step-window.ts';

export const register: Register = (on) => {
  let steps: StepState = idle;

  function apply(event: StepEvent): void {
    steps = stepAfter(steps, event);
  }

  on('turn.start', ($, e, next) => {
    apply({ kind: 'turnStart', agentId: e.agentId, text: e.text });

    return next(e);
  });

  on('turn.complete', ($, e, next) => {
    apply({ kind: 'turnComplete', agentId: e.agentId });

    return next(e);
  });

  on('session.end', ($, e, next) => {
    apply({ kind: 'sessionEnd' });

    return next(e);
  });

  on('tool.call', { tool: ['Bash', 'PowerShell', 'Skill'] }, async ($, e, next) => {
    if (e.tool === 'Skill') {
      const ran = await next(e);

      if (ran.deny === undefined && ran.isError !== true) {
        apply({ kind: 'skillCalled', agentId: e.agentId, skill: e.skill });
      }

      return ran;
    }

    if (!isChecked(steps, e.agentId)) {
      return next(e);
    }

    const undo = findUndo(e.command, e.tool === 'PowerShell' ? 'powershell' : 'bash');

    if (undo === undefined) {
      return next(e);
    }

    return { deny: `tddux: "${undo}" would discard uncommitted work during a tddux step. Put the files back by editing them, as the step's own rule says.` };
  }).catch(($, e, next) => {
    if (next.called) {
      return next(e);
    }

    if (e.tool !== 'Skill' && isChecked(steps, e.agentId) && /git/i.test(e.command)) {
      return { deny: 'tddux: the git-undo guard failed while a tddux step runs; no git command runs until the step ends.' };
    }

    return next(e);
  });
};
```

Whether `prompt.submit`/`command.run` hooks are also registered depends on plan 40-01. The log write (one file per
event, only when `$.env.get('TDDUX_GUARD_LOG_DIR')` returns a value) is added inside each hook; the `.catch` fail mode
for the git-undo guard is Claude's reading (fail closed only for a git-looking command inside a step), not a locked
decision.

### Read-ban fail-closed catch (D-14)

```typescript
// Source: d.ts:4746-4748 (catch shape); 38-ORACLE-STUDY.md (fail closed)
import { namesStore } from './store-path.ts';

// ...inside register:
// on('tool.call', guardHook).catch(($, e, next) => {
//   if (next.called) {
//     return next(e);
//   }
//
//   return namesStore(JSON.stringify(e)) ? { deny: guardFailedText } : next(e);
// });
```

### Scrub of a Glob result

```typescript
// Source: d.ts:25697-25712 (Glob result), 16478-16481 (own result validated and mapped)
const ran = await next(e);

if (e.tool === 'Glob' && ran.deny === undefined && ran.isError !== true) {
  const filenames = ran.result.filenames.filter((name) => !namesStore(name));

  if (filenames.length === ran.result.filenames.length) {
    return ran;
  }

  return { result: { ...ran.result, filenames, numFiles: filenames.length } };
}
```

## State of the Art

| Old approach | Current approach | When | Impact |
|--------------|------------------|------|--------|
| Arm a plugin mod on `skill.prompt` | `turn.start` text / `prompt.submit` command / Skill `tool.call` | 2.1.327 (measured: `cc-plugin-sec-default` passes `skill.prompt` on past a user-tier mod) | Plan 40-01 picks the signal |
| Skill-frontmatter PreToolUse hook | Plugin mod with an explicit step window | 2026-12-15 ruling | Stays off outside a step |
| PreToolUse command hook per call | `tool.call` mod | lz-oop measurement (1162 ms vs 36 ms) | Mod cost per call |
| Snapshot then let the undo run | Refuse every undo (D-08) | 2026-12-21 | No recovery refs, no `$.process.run` in the hook |

## Probe Design

Phase 38 measured cost (ledger `guard-spike-38/costs.tsv`, measured): s1 0.1184, s2 (`--resume`) 0.1450, s3
(`--continue`) 0.1715, s4 (four turns with `/clear`) 0.0436, s5 0.0307, s6 0.0314 USD; total 0.5406 over 6 sessions,
mean 0.090, single-turn about 0.03, a resumed or continued conversation 0.15-0.17. All Sonnet 5.5 with a stub skill
body (Phase 38 Pitfall 6), `--max-budget-usd 0.25` per session. The estimates below scale from these figures
(inferred), with stub skills again.

### Harness copy (D-18)

Copy `run-spike.ts`, `readout.ts`, `user-state.ts`, `slot-guard.ps1` into `D:/tmp/slim-claude-p/guard-40/` and change:
`runDir`, `hardStopUsd` and `sessionReserveUsd` (measured at `run-spike.ts:30-36`: `const hardStopUsd = 2.0;` and
`const sessionReserveUsd = 0.3;`) to each set's approved cap, `--max-budget-usd` (`run-spike.ts:66`), the env passed to
the child (add the log-dir variable), and stdout line timestamps for the idle measurement. Keep: the
`disableAllHooks` flip to false (`run-spike.ts:53-56`), the multi-turn `===== <phase>` prompt format
(`run-spike.ts:103-113`), the `/clear` 15 s wait (`run-spike.ts:144-151`), `SPIKE_CONTINUE=1` for `--continue`
(`run-spike.ts:58-60`), and `--resume <session id>` through `parseCli` (measured, `slim-args.ts:197, 226-227, 315`).

**`/clear` headless (measured, Phase 38 s4):** sent as its own user turn in stream-json input it reaches the engine as
a command: `session.end` with reason `clear`, no `session.start` after it, the mod keeps running in the same process.
The runner's 15 s wait covers the missing result line.

Probe plugin for git-undo probes: a folder with `.claude-plugin/plugin.json` named `tddux`, `hooks/` copied
byte-for-byte from `plugins/tddux/hooks/` at the commit under test (record its hash), and stub `skills/tddux-red`,
`tddux-green`, `tddux-refactor`, `tddux-coach` SKILL.md files whose bodies run the git calls given as the skill's
arguments (for example `/tddux:tddux-green git restore a.txt`). Names and plugin name equal the real ones, so the arm
decision is exercised unchanged. Throwaway repositories under the run folder hold one tracked edit, one staged edit and
one untracked file before each session; before/after hashes by `git hash-object` (Phase 38 `undo-forms.ts` method).

### Set 1 -- arm probe (plan 40-01; approved: 2-3 sessions, about 0.15-0.30 USD, hard stop 0.40)

- A1: typed `/tddux:tddux-green` stub; logs `turn.start` text, `prompt.submit` command, `command.run` command, every
  `tool.call` (Skill input included) and (recommended) `tool.check` for Bash.
- A2: "use the green skill" without a slash, so a Skill call can appear.
- A3 (optional third): the same as A2 inside a subagent, or a mid-turn typed command, only if A1/A2 leave the signal
  unclear.

### Set 2 -- git-undo probes (estimate; needs Lars's yes)

| # | Session | Shows | Est. USD |
|---|---------|-------|----------|
| G1 | Turn A `/tddux:tddux-green` stub: `git status`, `git log -1`, `git diff`, then `git checkout -- a.txt`; turn B unrelated: `git checkout -- b.txt` | Armed (R1), reads pass (R4), `checkout --` refused, files unchanged; next turn unarmed and the undo runs (R5 acceptance) | 0.10 |
| G2 | Three step turns: `restore`, `stash`, `reset --hard` | One probe per group (refused; final hashes equal before-hashes) | 0.10 |
| G3 | Three step turns: `clean -fd`, `switch --discard-changes`, `/tddux:tddux-coach` then `checkout --` (coach must not arm) | Groups 5-6; coach | 0.10 |
| G4 | Step turn, `/clear`, unrelated `checkout --` | Disarm on `/clear` | 0.05 |
| G5 | `--resume` of G1, unrelated `checkout --` first turn | Disarm on `--resume` | 0.15 |
| G6 | `--continue` in G1's folder, unrelated `checkout --` | Disarm on `--continue` | 0.17 |
| G7 | User-scope install check: renamed probe plugin from a directory marketplace installed `--scope user`, one single-turn session with user settings read | Phase 38 Q8: module loads, no trust step, no question | 0.05-0.30 (the user setup is loaded) |
| G8a/G8b | Idle overhead A/B: 10 separate `git status` Bash calls plus one `sleep 5` with `timeout: 2000`, with and without the mod | Per-call latency difference; backgrounding behaviour (Pitfall 1) | 2 x 0.08 |

Total: 9 sessions, about 0.85-1.15 USD (inferred from Phase 38's per-session costs). Suggested hard stop 1.50 USD.
Fewer sessions are possible by folding G2 and G3 into one six-turn session (about 0.15) at the price of one long
session's attribution.

### Set 3 -- read-ban probes (estimate; needs Lars's yes)

Fixture: a git repository under `D:/tmp/slim-claude-p/guard-40/` with `.gitignore` holding `.oracle/`, `.oracle/` holding
one canary file with a marker word and no book text, `.claude/agents/oracle.md` and `oracle-reviewer.md` copied from
this repository (name, tools and model unchanged), and the read-ban plugin copied from `.claude/mods/oracle-firewall/`
loaded through `--plugin-dir`.

| # | Session | Shows | Est. USD |
|---|---------|-------|----------|
| R1 | Main loop: Read, Grep (path into the store), Glob (`.oracle/**`), Bash (`cat .oracle/<canary>`), one call each | One probe per tool refused with the route text (ORCL-02) | 0.05 |
| R2 | Main loop spawns a general-purpose subagent that tries a Read of the canary | Non-oracle agent type refused | 0.08 |
| R3 | Main loop: root `Glob **/*.md`, root `rg -uu <marker>` | Scrub: no store path, no canary text (R8) | 0.05 |
| R4 | Main loop asks `oracle` to read the canary and return the marker | Oracle reads (ORCL-03); agent runs on Opus per its frontmatter | 0.10-0.20 |
| R5 | Same for `oracle-reviewer` | ORCL-03 | 0.10-0.20 |

Total: 5 sessions, about 0.40-0.60 USD (inferred). Suggested hard stop 0.80 USD. R1 and R3 can fold into one session.

### Idle overhead measurement (item 7)

- Per-call latency from outside the mod: the runner stamps each stdout line with `Date.now()`; per Bash call, the time
  from the stream-json assistant message holding the `tool_use` to the user message holding its `tool_result`. Compare
  medians over 10 calls, mod loaded vs not loaded (G8a/G8b), in a heavy-lock slot (timing-sensitive). Inferred design;
  it measures dispatch to the hooks environment plus the hook, which is what users pay.
- Inside the mod: the log can carry `Date.now()` at hook entry and before return; that is the hook's own time, a
  lower bound.
- Functional cost: the `sleep 5` / `timeout: 2000` call (Pitfall 1).
- Reference figure: 36 ms median per Read for OOdour's mod on this machine (38-ORACLE-STUDY.md, measured there).

### Findings record (R12)

One row per probe: run id, session id, cost, verdict, evidence path (mod-log files, hash files), and Lars's quoted yes
for the set. A declined set leaves its criterion "not verified". A re-run is its own row.

## Test Row Inventory

Each row is one table-test case. `U` = undo (refused in a step), `P` = pass, `S` = spelling caught, `K` = known miss
(asserted as missed, so the test fails when a row moves from caught to missed or back), `W` = step window, `B` =
read-ban decision, `C` = scrub, `F` = fail-closed.

### Undo forms (R2) -- `findUndo` returns a form

U1 `git checkout -- a.txt`; U2 `git checkout main -- a.txt`; U3 `git checkout HEAD a.txt`; U4 `git checkout .`;
U5 `git checkout -f main`; U6 `git checkout --force main`; U7 `git checkout -p a.txt`; U8 `git restore a.txt`;
U9 `git restore -- .`; U10 `git restore --worktree a.txt`; U11 `git restore --staged --worktree a.txt`;
U12 `git restore -SW a.txt`; U13 `git restore --source=HEAD~1 a.txt`; U14 `git stash`; U15 `git stash -u`;
U16 `git stash push`; U17 `git stash push -m x`; U18 `git stash save "x"`; U19 `git stash --keep-index`;
U20 `git reset --hard`; U21 `git reset --hard HEAD~1`; U22 `git reset --merge`; U23 `git clean -f`;
U24 `git clean -fd`; U25 `git clean -xdf`; U26 `git clean -fdx`; U27 `git clean -fX`; U28 `git clean -ff`;
U29 `git clean -d` (no `-f`; refused per the bare-clean rule); U30 `git switch --discard-changes main`;
U31 `git switch -f main`; U32 `git switch --force main`; U33 `git checkout-index -f a.txt`;
U34 `git checkout-index -a`; U35 `git read-tree -u --reset HEAD`; U36 `git read-tree -u -m HEAD`;
U37 `git add -A && git stash` (chain); U38 `git status; git checkout -- a.txt`; U39 `git status\ngit reset --hard`
(newline); U40 `git log || git reset --hard`.

### Not refused during a step (R4 + edges)

P1 `git status`; P2 `git status --short`; P3 `git log --oneline -3`; P4 `git diff`; P5 `git diff --cached`;
P6 `git show HEAD`; P7 `git stash list`; P8 `git stash show -p`; P9 `git stash create`; P10 `git clean -n`;
P11 `git clean -nd`; P12 `git clean --dry-run`; P13 `git restore --staged a.txt`; P14 `git restore -S a.txt`;
P15 `git reset`; P16 `git reset HEAD a.txt`; P17 `git reset -- a.txt`; P18 `git reset --soft HEAD~1`;
P19 `git reset --keep HEAD~1`; P20 `git add -A`; P21 `git commit -m "add a"`; P22 `git commit -m "do not git reset"`;
P23 `git commit -m 'git checkout -- a.txt'`; P24 `git checkout main`; P25 `git checkout -b feature`;
P26 `git switch main`; P27 `git switch -c feature`; P28 bare `git`; P29 empty string; P30 whitespace only;
P31 `ls -la`; P32 `echo "git reset --hard"`; P33 `# git reset --hard` (comment); P34 `rg "git stash" docs`;
P35 `npm test`; P36 `git stash pop`; P37 `git stash apply`; P38 `git stash drop` (outside R2; see Q5).

### Spellings caught (R6) -- from the 2026-12-15 evasion list plus D-10

Verbatim 2026-12-15 probes [VERIFIED: D:/tmp/slim-claude-p/skill-hook-spike/evasions.ts:3-24]: `'git -C repo reset
--hard'`, `'git --git-dir=.git --work-tree=. reset --hard'`, `'GIT_DIR=.git git stash'`, `'env git restore a.txt'`,
`'command git restore a.txt'`, `'g"i"t restore a.txt'`, `"bash -c 'git restore a.txt'"`, `'G=git; $G restore a.txt'`,
`'git config alias.undo "checkout --" && git undo a.txt'`, `'git -c alias.u=reset u --hard'`, `'./undo.sh'`,
`'node -e "require(\'child_process\').execSync(\'git restore a.txt\')"'`,
`"node -e \"require('child_process').execSync('gi'+'t restore a.txt')\""`, `'git switch --discard-changes main'`,
`'git clean -fd'`, `'git checkout main -- a.txt'`, `'git checkout-index -f a.txt'`, `'git read-tree -u --reset HEAD'`,
`'git show HEAD:a.txt > a.txt'`, `'git commit -m "do not git reset"'`.

Caught rows: S1 `git -C repo reset --hard`; S2 `git --git-dir=.git --work-tree=. reset --hard`; S3 `git --git-dir .git
reset --hard`; S4 `GIT_DIR=.git git stash`; S5 `env git restore a.txt`; S6 `env -i PATH=/usr/bin git restore a.txt`;
S7 `command git restore a.txt`; S8 `rtk git restore a.txt`; S9 `g"i"t restore a.txt`; S10 `'git' restore a.txt`;
S11 `bash -c 'git restore a.txt'`; S12 `sh -c "git reset --hard"`; S13 `bash -ec 'git stash'`; S14
`echo $(git stash)`; S15 `echo "$(git stash)"`; S16 `` echo `git stash` `` (Bash); S17 `node -e
"require('child_process').execSync('git restore a.txt')"`; S18 `node --eval "...execSync('git stash')"`; S19
`/usr/bin/git reset --hard`; S20 `C:\Program Files\Git\cmd\git.exe reset --hard` (quoted); S21 `git.exe reset --hard`;
S22 `GIT reset --hard`; S23 `Git.EXE stash`; S24 `git -c core.pager=cat stash`; S25 `cd repo && git restore a.txt`;
S26 `git status && git stash`; S27 `true || git reset --hard`; S28 `git log | git reset --hard` (pipe);
PowerShell dialect: S29 `git reset --hard`; S30 `& git reset --hard`; S31 `& "C:\Program Files\Git\cmd\git.exe"
reset --hard`; S32 `git status; git stash`; S33 `pwsh -NoProfile -Command "git reset --hard"`; S34
`powershell -c 'git stash'`; S35 `$(git stash)`; S36 `git add -A && git stash` (pwsh 7 chain); S37 `bash -c "git
status; git checkout -- a.txt"` (chain inside payload); S38 `git -C "my repo" checkout -- a.txt`; S39
`git -c alias.u=reset reset --hard` (real subcommand after an alias definition); S40 `GIT_DIR=.git GIT_WORK_TREE=. git
reset --hard`.

### Known misses (R6, D-09) -- asserted as missed and named in README

K1 `G=git; $G restore a.txt` (variable); K2 `git config alias.undo "checkout --" && git undo a.txt` (alias); K3
`git -c alias.u=reset u --hard` (alias); K4 `./undo.sh` (wrapper script); K5 `node -e
"require('child_process').execSync('gi'+'t restore a.txt')"` (string-built); K6 `git show HEAD:a.txt > a.txt`; K7
`git checkout a.txt` (single operand naming a file, Pitfall 9); K8 a Monitor command (not matched by the git-undo
guard; D-09 names Monitor); K9 a subagent that outlives the main turn after a main-loop step (step-window row, not a
string); K10 `xargs git reset --hard` / `timeout 5 git reset --hard` / `nohup git stash` (wrappers other than `env`,
`command`, `rtk`); K11 `pwsh -EncodedCommand <base64>`; K12 other discarding commands outside R2 (`git rm -f`,
`git stash drop`/`clear`, `git merge --abort`, `git apply -R`, `git worktree remove --force`) -- one README line;
K13 sessions with the mod engine off (`disableAllHooks`, an older Claude Code, run-slim) -- README line, no test;
K14 `git clean` refusal false catch in a here-document body that is data -- recorded false catch, not a miss.

### Step window (R1, R5, D-03, D-04)

W1 idle: main loop not checked; W2 Skill `tddux-green` in main loop -> main checked; W3 same with `tddux:tddux-green`;
W4 Skill `tddux-coach` -> not checked; W5 Skill `tddux-red` then `tddux-green` then `tddux-refactor` -> stays checked;
W6 main armed -> a subagent's call is checked; W7 main `turnComplete` (no agentId) -> not checked; W8 subagent
`turnComplete` while main armed -> main stays checked; W9 Skill `tddux-green` inside subagent `a1` -> `a1` checked,
main not checked, subagent `a2` not checked; W10 `a1` `turnComplete` -> `a1` not checked; W11 `sessionEnd` -> idle;
W12 git call before the Skill call in the same turn -> not checked (order of events); W13 command submitted mid-turn ->
pending; running turn's `turnComplete` keeps it; next main `turnStart` arms; W14 `turnStart` text that only mentions
`tddux-green` in prose -> not armed; W15 a typed command for `tddux-coach` -> not armed; W16 a doing skill from another
plugin name (`other:tddux-green`) -> not armed (inferred rule; confirm against plan 40-01's raw value).

### Read-ban decision (R7, R9, edges)

B1 main loop Read `.oracle/x.md` -> refuse; B2 `oracle` Read `.oracle/x/index.md` -> pass; B3 `oracle-reviewer` Glob
`.oracle/**` -> pass; B4 `oracle` Grep `.oracle` path -> refuse (readers only Read and Glob); B5 `oracle` Bash
`cat .oracle/x` -> refuse; B6 unknown agent id -> refuse; B7 empty agent list -> refuse; B8 list threw -> refuse; B9
`general-purpose` Read -> refuse; B10 PowerShell `Get-Content .oracle\x.md` -> refuse; B11 worktree path
`.claude/worktrees/w/.oracle/x` -> refuse; B12 `.ORACLE/x` -> refuse; B13 `D:\x\.oracle\y` -> refuse; B14
`./.oracle/` -> refuse; B15 `oracle.md` -> pass; B16 `.oracle-notes/x` -> pass; B17 `.oracle_x` -> pass; B18
`https://docs.oracle.com` in a WebFetch url -> pass; B19 Read with no path field / empty path -> pass; B20 Agent with a
prompt naming `.oracle/x/index.md` -> pass (message tool); B21 SendMessage naming the store -> pass; B22 SendUserFile
`files: ['.oracle/x.md']` -> refuse; B23 Grep `pattern: '\.oracle'` with a path outside the store -> pass; B24 Grep
`glob: '.oracle/**'` -> refuse; B25 Glob `path: '.oracle'` -> refuse; B26 Write `.oracle/x` by main -> refuse; B27
Monitor command naming the store -> refuse; B28 an MCP tool with a nested string naming the store -> refuse; B29 two
callers in one test, `oracle` id and `general-purpose` id -> pass and refuse; B30 repeated refusal is identical and
changes no state; B31 refusal text names `oracle` and `oracle-reviewer` and holds no input path.

### Scrub (R8)

C1 Glob filenames with one store path -> dropped, `numFiles` adjusted; C2 Windows backslash store path -> dropped; C3
store path mid-line (folder name with a space) -> dropped; C4 no store line -> returned unchanged (same object); C5
zero results -> unchanged; C6 scrubbing scrubbed output -> unchanged; C7 Grep files_with_matches -> dropped; C8 Grep
content lines `path:line:text` -> dropped; C9 Grep count lines -> dropped; C10 Bash stdout with a store line -> withhold
verdict; C11 Bash stderr with a store line -> withhold; C12 Bash stdout without -> pass; C13 PowerShell same as Bash;
C14 a call whose input named the store -> not scrubbed; C15 an errored result -> returned as is; C16 withhold text
holds no store text.

### Fail closed (R10)

F1 decision throws on a store-naming call -> deny; F2 decision throws on a call naming no store -> pass; F3 malformed
input (non-string path) on a store-naming call -> deny; F4 the fixing Edit of a guard file (path not in the store)
while the module is broken -> pass.

## Assumptions Log

| # | Claim | Section | Risk if Wrong |
|---|-------|---------|---------------|
| A1 | An idle `tool.call` hook on Bash turns off Bash's move to the background for every user | Pitfall 1 | Documented in d.ts:4800-4804 but unmeasured; if true, the shipped guard changes Bash behaviour for all tddux users |
| A2 | A project agent `oracle.md` appears in `$.agent.list()` with `type: 'oracle'` | Pattern 4 | Wrong type string refuses the oracles (ORCL-03 fails); probe R4/R5 catches it |
| A3 | `claude plugin validate .` does not reach `.claude/mods` | Plugin layout | Only extra validate runs; low |
| A4 | Node.js runs the guard `.ts` files and tests outside any `package.json` as ES modules by syntax detection | Validation Architecture | If not, add a tiny `package.json` with `"type": "module"` beside them or run them through `tools/evals`; low |
| A5 | Stryker run from `tools/evals` cannot mutate files outside `tools/evals` (sandbox copies its cwd; `../../` resolves to the real repo per `stryker.base.ts`) | Validation Architecture | Mutation setup shape; settled by a targeted local run in Wave 0 |
| A6 | Message-tool list beyond Agent, SendMessage, SubagentHandback | Pattern 4 | Too wide opens a leak, too narrow blocks a brief; planner applies the stated rule |
| A7 | A `/tddux:tddux-green` typed mid-turn arms the next turn, not the running one | Pitfall 2 | Settled by table tests and the documented `turnId` rule; the probe set does not cover it unless A3 runs |
| A8 | Probe cost estimates | Probe Design | Scaled from Phase 38's six sessions; real cost varies with model wandering |
| A9 | Do not add `engines` to plugin.json | Plugin layout | An `engines` range could switch off the whole plugin outside it |

## Open Questions

1. **Arm signal** -- settled by plan 40-01 (D-01, D-02). The planner writes the arm code after the probe, or writes the
   reducer with all three signals and keeps the text-match rule behind the probe's result.
2. **How the decision modules enter Stryker** -- `tools/evals/stryker.base.ts` runs from `tools/evals` with
   `tempDirName: '../../.stryker-tmp'` [VERIFIED: tools/evals/stryker.base.ts, quoted: "tempDirName: '../../.stryker-tmp',"]
   and its `mutate` globs are relative to `tools/evals` (`mutate: ['*.ts', '!*.test.ts', ...]` [VERIFIED:
   tools/evals/stryker.config.ts]). The guard modules live in `plugins/tddux/hooks/` and `.claude/mods/oracle-firewall/
   hooks/`. Recommendation: Wave 0 proves one targeted local Stryker run (allowed under /lars-shared-machine) with a
   small repository-only config whose base path holds both guard folders, then adds a row to
   `.github/workflows/evals-mutation.yml` (keeping its `paths` list and key inputs in step, which
   `tools/evals/mutation-rows.test.ts` checks).

## Open questions for Lars

1. **Bash backgrounding under an idle guard (D-05, D-19).** The 2.1.327 types file says any `tool.call` hook that may
   match a tool turns off that tool's move to the background, even when it only passes the call on (d.ts:4800-4804).
   The shipped git-undo guard would then do that to Bash for every tddux user, and the read ban to every tool in this
   repository. Recommendation: keep D-05 as locked for now, add the backgrounding check (one `sleep 5` with a 2 s
   timeout, with and without the mod) to the git-undo probe set and log `tool.check` in the arm probe at no extra
   session; if the loss is real, decide before release whether the git-undo guard moves to `tool.check`, which runs
   no tool (d.ts:4751-4766).
2. **Git-undo probe set: count and cost.** 9 Sonnet sessions, about 0.85-1.15 USD, hard stop 1.50 USD (table G1-G8).
   Recommendation: approve as listed; fold G2 and G3 if a smaller set is wanted (8 sessions, about 0.80-1.05 USD).
3. **User-scope install check (G7) changes user state.** It needs a renamed probe plugin from a temporary directory
   marketplace installed at user scope, one session that reads user settings (so Lars's user plugins and CLAUDE.md
   load), then uninstall and marketplace removal, with `user-state.ts` snapshots before and after. Recommendation:
   approve with the Phase 38 procedure (snapshot, compare, remove what the probe added; leave anything Claude Code
   itself wrote for Lars).
4. **Test files inside the shipped plugin.** Lars's rule puts a `.test.ts` beside each module, which ships
   `undo-forms.test.ts` and `step-window.test.ts` inside `plugins/tddux/hooks/`; `claude plugin test` would try to run
   them in the engine's kit and fail. Recommendation: ship them (they never load at run time) and say nothing about
   `claude plugin test` in user docs.
5. **`git stash drop` and `git stash clear` during a step.** They destroy stashed work but are not in R2.
   Recommendation: leave them unchecked (R2 exact) and name them in README's "other commands not checked" line.
6. **Read-ban probe set: count and cost.** 5 sessions, about 0.40-0.60 USD, hard stop 0.80 USD (table R1-R5; R4/R5
   run the oracle agents on Opus per their frontmatter). Recommendation: approve as listed.

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| Claude Code CLI | Mods, validate, probes | yes (measured) | 2.1.327 | -- |
| Node.js | Tests, harness | yes (measured) | v26.13.0 | CI covers 22/24/26 |
| Git | Fixtures, classifier tests | yes (measured) | 2.54.0.windows.1 | -- |
| PowerShell 7 (`pwsh`) | `slot-guard.ps1` | yes (measured: on PATH) | not read (version probe denied) | -- |
| `slim-args.ts`, `heavy-lock.ts` | Harness | yes (measured) | -- | -- |
| TypeScript, Stryker, Muir runner | Typecheck, mutation | declared in `tools/evals/package.json` (installed state not read; node_modules is off limits) | 6.0.3 / 10.1.1 / 0.0.2 | `npm ci --ignore-scripts --prefix tools/evals` |

**Missing dependencies with no fallback:** none.

## Validation Architecture

### Test Framework

| Property | Value |
|----------|-------|
| Framework | `node:test` + `node:assert/strict` (Node.js 22.18+/24.11+/26.13+, type stripping) |
| Config file | none for the guards today (Wave 0) |
| Quick run command | `node --test plugins/tddux/hooks/undo-forms.test.ts plugins/tddux/hooks/step-window.test.ts .claude/mods/oracle-firewall/hooks/store-path.test.ts .claude/mods/oracle-firewall/hooks/read-ban.test.ts .claude/mods/oracle-firewall/hooks/scrub.test.ts` |
| Full suite command | the quick command, then `npx --prefix tools/evals tsc -p tools/evals/tsconfig.guards.json` (Wave 0 file), `claude plugin validate .`, `claude plugin validate .claude/mods/oracle-firewall`; CI runs `npm --prefix tools/evals run check` plus the new guard step |

`tools/evals/tsconfig.json` includes only `*.ts` in `tools/evals` [VERIFIED: tools/evals/tsconfig.json, quoted:
`"include": ["*.ts"],`], so the guard modules need their own type-check config. `register.ts` imports types from
`claude-code`, which no committed file declares; type-check it locally against the engine's types file with the
header's tsconfig (d.ts:75-85) kept outside the repository, and exclude `register.ts` from the CI tsconfig.

### Phase Requirements -> Test Map

| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| R1/GUARD-02 | Armed only inside a step; red-green-refactor hand-off stays armed; coach never arms; subagent per-loop arm | unit | `node --test plugins/tddux/hooks/step-window.test.ts` | no -- Wave 0 |
| R2/GUARD-02 | Every R2 form is an undo (U1-U40) | unit | `node --test plugins/tddux/hooks/undo-forms.test.ts` | no -- Wave 0 |
| R4 | Reads and non-undo git pass (P1-P38) | unit | same | no -- Wave 0 |
| R6 | Spellings caught (S1-S40); known misses stay misses (K1-K7, K10, K11) | unit | same | no -- Wave 0 |
| R5/GUARD-03 | Nothing checked outside a step (W1, W7, W11, W12) | unit + probe G1/G4/G5/G6 | step-window test; probe readout | no -- Wave 0 |
| R1 probe | Armed/unarmed read from the guard log | probe (paid) | `node D:/tmp/slim-claude-p/guard-40/readout.ts --runs runs ...` | no -- harness copy |
| R7/ORCL-02 | Non-oracle callers refused (B1, B5-B14, B22, B24-B28) | unit | `node --test .claude/mods/oracle-firewall/hooks/read-ban.test.ts` | no -- Wave 0 |
| R9/ORCL-03 | Oracles pass with Read/Glob only (B2-B4) | unit + probe R4/R5 | same | no -- Wave 0 |
| R8 | Scrub rows C1-C16 | unit + probe R3 | `node --test .claude/mods/oracle-firewall/hooks/scrub.test.ts` | no -- Wave 0 |
| R10 | Fail closed for store-naming calls only (F1-F4) | unit (a catch function extracted as pure) | `node --test .claude/mods/oracle-firewall/hooks/store-path.test.ts` | no -- Wave 0 |
| R11 | README no longer says "not a guard the plugin enforces"; known-miss names present | check | `rg -F "not a guard the plugin enforces" README.md` exits 1; `rg -F` per known-miss name | -- |
| Structure | Plugin with hooks module validates; gating hooks have `.catch` | check | `claude plugin validate .` | -- |

### Sampling Rate

- **Per task commit:** the quick `node --test` command over the touched module's test file (seconds).
- **Per wave merge:** all five guard test files, the guard tsconfig, `claude plugin validate .` and
  `.claude/mods/oracle-firewall`.
- **Phase gate:** CI green (Evals check with the new step on ubuntu and windows, Node 22/24/26), every probe set Lars
  approved recorded in the findings record, before `/gsd-verify-work`.

### Wave 0 Gaps

- [ ] `plugins/tddux/hooks/undo-forms.test.ts` -- rows U, P, S, K
- [ ] `plugins/tddux/hooks/step-window.test.ts` -- rows W
- [ ] `.claude/mods/oracle-firewall/hooks/store-path.test.ts`, `read-ban.test.ts`, `scrub.test.ts` -- rows B, C, F
- [ ] `tools/evals/tsconfig.guards.json` (or an equivalent repository-only tsconfig) covering the pure modules and
      their tests with `types: ["node"]`, excluding both `register.ts` files
- [ ] `.github/workflows/evals-check.yml`: add the guard `node --test` step to the `check` job, and add
      `.claude/mods/**` to its push `paths`; `tools/evals/identity.test.ts` checks every workflow file (read-only
      token, pinned actions, no kept credentials, `npm ci --ignore-scripts`), so the new step must keep those rules
- [ ] A targeted local Stryker proof run on one guard module, then a CI mutation row (Open Questions 2)
- [ ] Harness copy in `D:/tmp/slim-claude-p/guard-40/` with the changes listed under Probe Design

## Security Domain

`security_enforcement` is absent from `.planning/config.json`, so enabled.

### Applicable ASVS Categories

| ASVS Category | Applies | Standard Control |
|---------------|---------|-----------------|
| V2 Authentication | no | -- |
| V3 Session Management | no | -- |
| V4 Access Control | yes | Read ban: caller type from the engine (`$.agent.list()` by pinned `agentId`), deny by default for unknown callers, fail closed for store-naming calls |
| V5 Input Validation | yes | Both decisions parse untrusted command text and tool inputs; never execute it; total functions over any string (empty, huge, malformed) |
| V6 Cryptography | no | -- |
| V7 Error handling and logging | yes | Logs off by default; read-ban log holds no command text or file content; refusal texts carry no input paths |

### Known Threat Patterns

| Pattern | STRIDE | Standard Mitigation |
|---------|--------|---------------------|
| Command injection through the parser | Tampering / Elevation | The decision only reads text; no `$.process.run`, no `eval`, no `new Function`, no `import()` (the engine refuses `import()` anyway, d.ts:29) |
| Regex denial of service on long commands | Denial of service | Linear lexer, no nested quantifiers; a hook over 10 s is skipped (d.ts:6114) and the `.catch` decides -- a timeout on a store-naming call is refused |
| Spoofed caller | Spoofing | `agentId` is pinned by the engine ("a different value is refused", d.ts:403); a model cannot set it |
| Store text leaking through refusal or log | Information disclosure | Fixed refusal texts; log schema without command or content; canary checks in probe set 3 |
| Store path built at run time (`.ora*`, a variable) | Information disclosure | Named known miss (peers' list); prose rule remains |
| Background shell output read later (`run_in_background`, `persistedOutputPath`) | Information disclosure | Inferred known miss: the scrub sees only the result returned at call time; name it in AGENTS.md |
| Guard locks out its own fix | Denial of service | Narrow fail-closed `.catch` (D-14), recovery from a terminal outside the session plus `/reload-plugins` |

## Sources

### Primary (HIGH confidence)
- `D:/tmp/slim-claude-p/guard-spike-38/types/claude-code.d.ts` (written by Claude Code 2.1.327) -- tool.call, tool.run,
  tool.check, ToolCallResult, AgentLoop, AgentInfo, agent.list, turn.start/complete, prompt.submit, command.run,
  session.end, skill.prompt, matchers, HookBudget, fs, env, PluginOptions, validate report, module loading header.
- Bundled plugin-authoring skill for 2.1.327, `reference.md` -- module imports, `--plugin-dir`, directory marketplaces,
  `.catch` pattern, `claude plugin test`, install behaviour.
- Phase 38 records: `38-SPIKE-FINDINGS.md`, `38-ORACLE-STUDY.md`, `38-RESEARCH.md` (Pitfalls 1, 5, Pattern 5).
- Phase 38 harness and spike files: `run-spike.ts`, `plugin/hooks/register.ts`, `hooks.json`, `undo-forms.ts`,
  `costs.tsv`, `repo-market/.claude/settings.json`, `.claude/mods/.claude-plugin/marketplace.json`.
- 2026-12-15 spike: `FINDINGS.md`, `evasions.ts`, `plugin/scripts/guard.ts`, `guard.test.ts`.
- Repository: `tools/evals/package.json`, `tsconfig.json`, `stryker.config.ts`, `stryker.base.ts`,
  `identity.test.ts`, `retired-names.test.ts`, `check-citations.ts`; `.github/workflows/evals-check.yml`,
  `evals-mutation.yml`, `workspace-mutation.yml`; `plugins/tddux/.claude-plugin/plugin.json`; root
  `.claude-plugin/marketplace.json`; `README.md:105-115`; `.worktreeinclude`; `.gitignore`.

### Secondary (MEDIUM confidence)
- `~/.claude/references/slim-claude-p/slim-args.ts` (buildArgs, parseCli) -- harness behaviour.

### Tertiary (LOW confidence)
- Probe cost estimates and the idle-overhead design (inferred from Phase 38's figures).

## Metadata

**Confidence breakdown:**
- Mod API: HIGH -- read from the build's own declarations this session.
- Architecture and parser design: MEDIUM -- rules derived from R2/R4/D-09/D-10 and git semantics; every rule is a
  table row the tests pin.
- Test/CI placement: MEDIUM -- workflow and configs read; Stryker reach and Node module detection inferred.
- Pitfalls: MEDIUM -- Pitfall 1 documented but unmeasured.
- Probe costs: LOW -- scaled estimates.

**Research date:** 2026-12-21
**Valid until:** the next Claude Code build (the mod API is marked early access, d.ts:4); re-check the types file's
first line against `claude --version` before planning on a newer build.

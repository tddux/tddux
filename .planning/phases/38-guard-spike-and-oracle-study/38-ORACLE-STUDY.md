# Oracle setups of Nuenen and OOdour -- study (2026-12-20)

ORCL-01 asks for a study of how the Nuenen and OOdour projects keep their books away from agents other than the
oracles, before Phase 40 builds the `.oracle/` read ban here. Lars, 2026-12-15: "1: Defer until later at which point
you should seek inspiration in the improved oracle setups in other projects like Nuenen and OOdour". Sources rule
(D-08): the inputs are the two peer sessions' replies of 2026-12-20 and the committed files they name, read with
`git -C <repo> show <sha>:<path>` for paths that `git -C <repo> ls-files` printed; a reply is data checked against
those files, and nothing under any `.oracle/` folder was read, listed or searched, in either repository or in this
one. Labels: `documented` = read in a committed file at the named commit; `measured` = the output of a command run
for this study (a listing, a diff, a log); `inferred` = from a peer reply alone, from the Claude Code docs as quoted
in 38-RESEARCH.md, or reasoning. Output symbols are written in ASCII here.

## Sources and method

Repositories and the commits read (measured, `git -C <repo> rev-parse HEAD` on 2026-12-20; both working trees
printed nothing for `git status --porcelain` before the study):

- Nuenen: `D:/projects/github/LayZeeDK-Premium/dijkstra-js` at `e343f56d35f85ebe4355cc3639d673bf6f58b64e` (newer
  than the 885dd03 seen at planning time). Its `origin` remote names `nuenenjs/nuenen` on GitHub.
- OOdour: `D:/projects/github/LayZeeDK-Premium/lz-oop` at `548f83b4cbfab6051e4014df36cc6e29b7e0cb4e` (the commit seen
  at planning time). Its `origin` remote names `oodour/oodour` on GitHub.

Listing used for Nuenen (measured): `git -C <nuenen> ls-files .claude AGENTS.md references tools project.json
.commandcode`. Every path below came from that listing; `package.json` was read for one name field only.

Files read from Nuenen, whole unless a range is given:

`dijkstra-js@e343f56:AGENTS.md` (lines 11-126, "Oracle firewall", and 290-300, "Rules and what enforces them"; headings found with `rg -n '^#'`)
`dijkstra-js@e343f56:references/oracle-firewall.md`
`dijkstra-js@e343f56:.claude/agents/oracle.md`
`dijkstra-js@e343f56:.claude/agents/oracle-reviewer.md` (lines 1-30: frontmatter and the opening paragraphs)
`dijkstra-js@e343f56:.claude/agents/oracle-curator.md` (lines 1-60: frontmatter and the critical rules)
`dijkstra-js@e343f56:.claude/settings.json`
`dijkstra-js@e343f56:.claude/mods/.claude-plugin/marketplace.json`
`dijkstra-js@e343f56:.claude/mods/oracle-guard/.claude-plugin/plugin.json`
`dijkstra-js@e343f56:.claude/mods/oracle-guard/hooks/hooks.json`
`dijkstra-js@e343f56:.claude/mods/oracle-guard/hooks/register.ts`
`dijkstra-js@e343f56:.claude/mods/oracle-guard/hooks/decide.ts`
`dijkstra-js@e343f56:.claude/mods/oracle-guard/hooks/paths.ts`
`dijkstra-js@e343f56:.claude/mods/oracle-scrub/hooks/register.ts`
`dijkstra-js@e343f56:.claude/mods/oracle-scrub/hooks/scrub.ts`
`dijkstra-js@e343f56:.claude/hooks/oracle-guard.ts`
`dijkstra-js@e343f56:.claude/hooks/oracle-hand-back.ts`
`dijkstra-js@e343f56:.claude/hooks/hook-input.ts`
`dijkstra-js@e343f56:tools/source-overlap.ts` (lines 1-40, and `rg -n` for the threshold default)
`dijkstra-js@e343f56:tools/store-check.ts` (lines 1-40)
`dijkstra-js@e343f56:project.json` (`rg -n overlap` and `rg -n '"name"'` only)
`dijkstra-js@e343f56:package.json` (`rg -n` for the name field only)

Also run (measured): `git -C <nuenen> log --oneline -5 -- .claude/mods .claude/hooks` (subjects only) and
`git -C <nuenen> remote -v`.

Listings used for OOdour (measured): `git -C <oodour> ls-files .claude AGENTS.md references tools`, and
`git -C <oodour> ls-files .commandcode .claude/oracle-curator-entry`, which printed nothing. To compare the two
setups, `git ls-tree -r` printed the blob id of each shared path at both commits; a path with the same blob id in both
repositories has the same content, so only the paths whose ids differ were read. The plan's `diff <(git show ...)
<(git show ...)` form was refused by this session's worktree check, so blob ids took its place.

Same content in both repositories (measured, equal blob ids): `.claude/hooks/hook-input.ts`,
`.claude/mods/oracle-guard/hooks/paths.ts`, both mods' `.claude-plugin/plugin.json` and `hooks/hooks.json`, and the
`.node-test/tsconfig.json` files. Every other shared path differs.

Files read from OOdour, whole unless a range is given:

`lz-oop@548f83b:AGENTS.md` (lines 12-40, 56-73 and 122-149 of the "Oracle firewall" section; headings found with `rg -n '^#'`)
`lz-oop@548f83b:references/oracle-firewall.md` (lines 1-8, and 85-140: "Enforcement and its gaps" and "Changing the firewall"; lines 50-84 searched with `rg -n` for the overlap limits)
`lz-oop@548f83b:.claude/agents/oracle.md` (lines 1-30)
`lz-oop@548f83b:.claude/agents/oracle-reviewer.md` (lines 1-25)
`lz-oop@548f83b:.claude/agents/oracle-curator.md` (lines 1-60)
`lz-oop@548f83b:.claude/agents/eval-judge.md` (lines 1-20)
`lz-oop@548f83b:.claude/settings.json`
`lz-oop@548f83b:.claude/mods/.claude-plugin/marketplace.json`
`lz-oop@548f83b:.claude/mods/oracle-guard/hooks/register.ts`
`lz-oop@548f83b:.claude/mods/oracle-guard/hooks/decide.ts`
`lz-oop@548f83b:.claude/mods/oracle-scrub/hooks/register.ts`
`lz-oop@548f83b:.claude/mods/oracle-scrub/hooks/scrub.ts`
`lz-oop@548f83b:.claude/hooks/oracle-guard.ts`
`lz-oop@548f83b:.claude/hooks/oracle-hand-back.ts` (lines 1-40 and 95-200)

Also run (measured): `git -C <oodour> log --oneline --reverse -- .claude/mods .claude/hooks .claude/settings.json`
(subjects only), `git -C <oodour> log --oneline --diff-filter=A` on the guard, scrub and hand-back files, and
`git -C <oodour> remote -v`.

In this repository (measured): `git ls-files .claude ':!.claude/skills'`, `git ls-files tools`, the `tools:` lines of
`.claude/agents/oracle.md` and `.claude/agents/oracle-reviewer.md`, `.gitignore` lines 122-125, and
`.planning/REQUIREMENTS.md` lines 83-90.

## Nuenen (dijkstra-js)

### Who may read

Three agent types may reach the store; every other caller, the main loop included, may not.

- `oracle` (`.claude/agents/oracle.md`): `tools: Read, Glob`, `model: opus`. Answers one question from one store
  entry, handed its `index.md` path as a string; writes no files and never returns the source's wording or paths
  (documented).
- `oracle-reviewer` (`.claude/agents/oracle-reviewer.md`): `tools: Read, Glob`, `model: opus`. Gates a draft against
  one entry and returns only a verdict (pass, revise or blocked); read-only (documented).
- `oracle-curator` (`.claude/agents/oracle-curator.md`): `tools: Read, Glob, Grep, Write, Edit, Bash, WebFetch,
  WebSearch, Skill`, `model: sonnet`. Adds and fixes store entries, writes only inside the entry it was handed plus
  that entry's line in the store listing, and reports metadata only. Its description calls it the only agent besides
  the two readers that the guard lets in, and the only writer (documented).
- Any caller may Read the store listing `.oracle/README.md`, and any caller may run the two store tools as described
  under Enforcement (documented, `decide.ts`).

The guard narrows the two readers further than their tool lists: `decide.ts` lets `oracle` and `oracle-reviewer`
through only for `Read` and `Glob`, lets `oracle-curator` through for every tool but confines its Write, Edit,
MultiEdit and NotebookEdit targets to this project's store folder, and denies every agent, the curator included, a
path that names an oracle agent's subagent transcript (documented).

### Enforcement

| Layer | Kind | File | What it catches | What it misses | Label |
|-------|------|------|-----------------|----------------|-------|
| oracle-guard mod | mod (`tool.call`, every loop) | `.claude/mods/oracle-guard/hooks/register.ts`, `decide.ts`, `paths.ts` | Any tool call naming the store, matched case-insensitively as `.oracle` with no letter, digit, `-` or `_` on either side: in path fields for Read, Edit, MultiEdit, Write, NotebookEdit, Glob, Grep and LSP, in the command for Bash, PowerShell and Monitor, and in every string (keys included) of any other tool's input except twelve message tools. The caller's type comes from `$.agent.list()` matched on the event's `agentId`; the main loop has no id and an id the list does not name has no type, so both are judged as non-oracle callers. Also denies a Glob or Grep aimed at a `subagents` folder under `.claude/projects`, any named oracle transcript (owner read from the `.meta.json` beside it, denied when unreadable), and `source-overlap` with `--min-words` under 6. Fails closed: its `.catch` denies with a "guard failed" reason when the hook threw before passing the call on. | A store path built at run time (a glob such as `.ora*`, a variable); free text in the message tools (`Agent`, `SendMessage`, `SubagentHandback` and others); the text a Write or Edit carries; an edit that makes either store tool print text; the curator's shell; a recursive listing from the root that never names the store; any session where the mod engine is off or `oracle-guard@nuenen-dev` is not enabled (the firewall reference's own list). A project-scope plugin also loads only in a trusted folder (38-RESEARCH.md Pitfall 1). | documented (misses: documented in `references/oracle-firewall.md`; trust: inferred) |
| oracle-guard command hook | hook (PreToolUse command, not registered) | `.claude/hooks/oracle-guard.ts`, `hook-input.ts` | The same decision, imported from the mod's `decide.ts`, with the caller from the hook input's `agent_type` and the project from `CLAUDE_PROJECT_DIR`; fails closed the same way. Kept for sessions without the mod engine. | Everything, as committed: `.claude/settings.json` registers it on no event, so it runs only where someone adds it as a `*` PreToolUse hook. When run, it costs one Node.js process per call (in lz-oop the firewall reference records a median of 1162 ms against 36 ms for the mod). | documented |
| oracle-scrub mod | mod (`tool.call` on Glob, Grep, Bash, PowerShell, Monitor; after the tool runs) | `.claude/mods/oracle-scrub/hooks/register.ts`, `scrub.ts` | Removes lines whose first token is a store path from Glob and Grep results that did not aim at the store; withholds the whole output of a shell call that did not aim at the store when any line lists or mentions a store path. Keys on the call, not on the caller's agent type. If the scrub throws after the tool ran, it withholds the output; if it throws before, the call runs unscrubbed. | Shell output that carries file text with no store path; `tree` output; lines a Monitor command streams after the call returns; sessions where the mod engine is off or the plugin is not enabled. | documented |
| oracle-hand-back hook | hook (command, registered on PreToolUse matcher `SubagentHandback` and on SubagentStop) | `.claude/hooks/oracle-hand-back.ts`, `hook-input.ts`, `tools/source-overlap.ts` | A report from `oracle`, `oracle-reviewer` or `oracle-curator` that shares a run of 6 or more words with the store: it denies the `SubagentHandback` call, or blocks the stop, with the run positions and a rewrite instruction. On its own failure it denies at PreToolUse and blocks the first stop. | Close paraphrase; runs under 6 words; a second stop when the check itself fails (let through with a warning, so an agent is never held forever); look-alike letters from another script. | documented |
| Permissions deny rule | deny rule | `.claude/settings.json` | Nothing: the committed settings hold hooks, `enabledPlugins`, `extraKnownMarketplaces` and `sandbox`, and no `permissions` block. | All routes; a deny rule on the store path would also refuse the oracle agents. | documented (absence), inferred (why) |
| Agent tool lists | tool list | `.claude/agents/oracle.md`, `oracle-reviewer.md`, `oracle-curator.md` | The two readers cannot write, search with Grep or run a shell; the guard repeats that limit for store calls. | Nothing about other agents: a tool list limits only the agent it belongs to. The curator's list is broad, and its shell is unrestricted. | documented |
| Firewall prose | prose | `AGENTS.md` "Oracle firewall" and "Rules and what enforces them"; `references/oracle-firewall.md` | The one rule (the sources' expression must not enter context or output, memory included), the tier table, the need-to-route table, what to write, and what each layer misses. Covers routes no layer sees, such as reciting from memory or reading source text found outside the store. | Not enforced by itself: it holds only while an agent reads and obeys it. | documented |
| Overlap check | tool and Nx target | `tools/source-overlap.ts`, `project.json` target `tooling:overlap` | Verbatim runs of 8 or more words between the store and the committed docs, agent and skill files, the Command Code mod and the packages; prints positions, a length and an entry name, never text. | Paraphrase; the `ci` configuration skips it because no CI checkout holds the store. | documented |
| Command Code mod | mod (other harness) | `.commandcode/mods/oracle/` | Per `AGENTS.md`: the same three layers for Command Code sessions in one mod. | Not read for this study (see Not checked). | measured (present in the listing), documented (AGENTS.md) |

### What a non-oracle agent sees

- A refused call returns the guard's reason, which opens "oracle-guard: this call reaches the sealed store (.oracle/),
  which only the oracle agents may open." and goes on to list the permitted routes: ask the `oracle` agent with a
  question plus one entry's index path, gate a draft with `oracle-reviewer`, run the two store tools, read the
  listing, search for the literal string with the Grep tool from outside the store, or brief the curator (documented,
  `decide.ts`).
- A Glob or Grep from the root returns its results with every store line removed and the file count lowered to match,
  with no notice. A shell command whose output lists the store is refused after it ran, with "oracle-scrub: this
  output listed paths inside the sealed store (.oracle/) and was withheld." and advice to scope the command
  (documented, `scrub.ts`).
- An oracle agent's report that copies 6 or more words never reaches the driver: the agent is sent back with the word
  positions and told to rewrite those passages, or to mark them withheld after a second attempt (documented,
  `oracle-hand-back.ts`).

### Taken from it

- Take: a guard that decides per tool call from the caller's agent type, with the decision in a pure module that a
  mod and a command hook can both import. Reason: one tested decision, and either harness route can run it.
- Take: fail closed through the `.catch` that denies when the guard threw before passing the call on. Reason: a guard
  that crashes must not open the store.
- Take: the store-path pattern with boundaries on both sides, matched case-insensitively, judged in path fields,
  shell commands and every string of other tools' input. Reason: it catches the plain routes (Read, Glob, Grep, Bash)
  that ORCL-02 names without refusing a file such as `oracle.md`.
- Take: a refusal text that names the permitted route. Reason: the refused agent learns to ask the `oracle` agent
  instead of retrying.
- Take: the readers allowed only `Read` and `Glob` on store paths. Reason: it matches the tool lists of this
  repository's two oracle agents (checked in What this repository takes).
- Take: the README exemption only if this repository's store has a listing file; decided in Phase 40. Reason: the
  exemption is useful only where such a file exists.
- Do not take: the curator agent and its write rule. Reason: ORCL-02 and ORCL-03 name only `oracle` and
  `oracle-reviewer`; this repository has no curator.
- Do not take now: the hand-back hook, the scrub mod and the overlap tool. Reason: they need an overlap tool that this
  repository does not have; they are candidates for later, named in Read-ban guard choice.
- Do not take: the Command Code mod and the transcript rules tied to Nuenen's layout. Reason: no Command Code here;
  the transcript rule is a later candidate, not part of ORCL-02.

## OOdour (lz-oop)

OOdour is the setup Nuenen was ported from on 2026-11-21 (documented, Nuenen's `references/oracle-firewall.md`). The
two share the same layers, the same store-path pattern, the same reader rule and the same refusal text; OOdour has
since added held writes for two agents and a wider scrub (measured by the blob ids and the files read).

### Who may read

- `oracle` and `oracle-reviewer`: `tools: Read, Glob`, `model: opus`, read-only, one entry per call, answers or a
  verdict in their own words (documented). Same reader rule in the guard as Nuenen: they pass only for `Read` and
  `Glob` (documented, `decide.ts`).
- `oracle-curator`: the same broad tool list as Nuenen's (`Read, Glob, Grep, Write, Edit, Bash, WebFetch, WebSearch,
  Skill`, `model: sonnet`). Differs from Nuenen: its Write, Edit, MultiEdit and NotebookEdit calls pass only inside
  the one entry folder the driver names in `.claude/oracle-curator-entry`, or on the store listing; with no entry
  named, every write is refused. The entry file is read for the curator's calls only and is not committed (measured:
  `ls-files` printed nothing for it). Its shell stays unguarded, which its own rules say in so many words
  (documented).
- `eval-judge` (`tools: Read, Grep, Glob, Write`, no shell) is not an oracle agent; the same guard holds its writes to
  its verdict and report files under `dist/eval-rounds/` (documented). It shows the guard used for a second purpose:
  holding one agent type's writes to named paths.
- Any caller may Read the store listing, and run the two store tools as one command from the project folder
  (documented, same rule as Nuenen).

### Enforcement

| Layer | Kind | File | What it catches | What it misses | Label |
|-------|------|------|-----------------|----------------|-------|
| oracle-guard mod | mod (`tool.call`, every loop) | `.claude/mods/oracle-guard/hooks/register.ts`, `decide.ts`, `paths.ts` | Everything Nuenen's guard catches, with the same caller lookup (`$.agent.list()` by `agentId`; the main loop and unknown ids count as non-oracle callers) and the same fail-closed `.catch`. Adds: curator writes outside the named entry folder and the listing; any curator write while the entry file is missing or names more than one folder; `eval-judge` writes outside its own judge files. `paths.ts` is the same file in both. | Nuenen's list, plus what OOdour's firewall reference adds: a shell command that names a `subagents` folder rather than a transcript file; a script that imports the overlap tool's corpus loader; a project root that `/cd` or a worktree move changed (inferred there); whether the session's cwd follows a shell `cd` (not measured there). Sessions without the mod engine or with `oracle-guard@oodour-dev` off, where nothing denies. | documented |
| oracle-guard command hook | hook (PreToolUse command, no longer registered) | `.claude/hooks/oracle-guard.ts`, `hook-input.ts` | The same decision, also reading the curator entry file; fails closed. | Not run: `.claude/settings.json` registers only the hand-back hook. The firewall reference gives the reason: a median of 1162 ms per Read as a hook against 36 ms as a mod, measured on Lars's machine. | documented |
| oracle-scrub mod | mod (`tool.call` on Glob, Grep, Bash, PowerShell, Monitor; after the tool runs) | `.claude/mods/oracle-scrub/hooks/register.ts`, `scrub.ts` | As Nuenen, but a Glob or Grep line is dropped when it names a store path anywhere in the line (a path under a folder whose name holds a space, for example), where Nuenen drops only lines that start with one. | As Nuenen: shell output with file text and no store path; `tree`; streamed Monitor lines; mod engine off. | documented |
| oracle-hand-back hook | hook (command, registered on PreToolUse matcher `SubagentHandback` and on SubagentStop) | `.claude/hooks/oracle-hand-back.ts`, `tools/source-overlap.ts` | Same decision as Nuenen's, split into smaller functions. The firewall reference calls it the floor: as a settings hook it runs in every session, headless runs and subagents included, where the mods may be off. | As Nuenen, plus a gate that fails before it starts (no type stripping, a syntax error), which exits 1 as a non-blocking error and lets the report through unchecked (inferred there, not tried). | documented |
| Permissions deny rule | deny rule | `.claude/settings.json` | Nothing: no `permissions` block, as in Nuenen. | All routes. | documented |
| Agent tool lists | tool list | `.claude/agents/*.md` | The readers cannot write, search with Grep or run a shell; `eval-judge` has no shell. | Nothing about other agents; the curator's shell. | documented |
| Firewall prose | prose | `AGENTS.md` "Oracle firewall" (the one rule, an Access table, the route table, What you write, Enforcement); `references/oracle-firewall.md` | The same rule as Nuenen, memory included; the route for adding a source names the curator entry file. OOdour has no "Rules and what enforces them" table (measured from the headings). | Not enforced by itself. | documented |
| Overlap tool | tool | `tools/source-overlap.ts` | Verbatim runs, 8 words for a draft and 6 for a hand-back, printed as positions. | Close paraphrase, which the reference leaves to the writer and `oracle-reviewer`. Whether an Nx target runs it was not checked (`project.json` was outside the listing). | documented |

No Command Code mod: `git ls-files .commandcode` printed nothing (measured).

### What a non-oracle agent sees

The same as in Nuenen (documented): the guard's refusal opens with "oracle-guard: this call reaches the sealed store
(.oracle/), which only the oracle agents may open." and lists the routes; the scrub silently drops store lines from
Glob and Grep results and withholds a shell result that lists the store, with the same "oracle-scrub: this output
listed paths inside the sealed store (.oracle/) and was withheld." text; the hand-back hook returns an oracle agent's
copied report to it for a rewrite. Two refusals exist only in OOdour: a curator write outside the named entry gets a
reason naming `.claude/oracle-curator-entry`, and an `eval-judge` write outside its files gets a reason naming
`dist/eval-rounds/`.

### Taken from it

- Take: the reasons the command hook is not registered: the per-call cost (1162 ms against 36 ms, measured in
  lz-oop) and the mod's coverage of every loop. Reason: the same cost would fall on every tool call of every GSD agent
  here.
- Take: the wider scrub rule (a store path anywhere in a line). Reason: it is the newer of the two and drops a case the
  older one keeps.
- Take: the hand-back hook as a settings hook rather than a mod, when it is taken. Reason: OOdour records it as the
  layer that holds where the mods are off.
- Take: the lesson in "Changing the firewall": an edit that breaks the decision module denies every later call, the
  fixing edit included, and Lars recovered with `git stash push -- <file>` run by `!`. Reason: a fail-closed guard here
  needs the same warning and a small, tested decision module.
- Take, as a pattern for later: holding one agent type's writes to named paths, as OOdour does for `eval-judge`.
  Reason: the same guard could hold other agents here; not needed for ORCL-02.
- Do not take: the curator entry file and its write rule. Reason: this repository has no curator agent.

## Peer claims checked

Each statement of a reply is one row; a bullet that makes several claims is split. Verdicts come from the committed
files at the commits above, never from the reply alone.

| # | Project | Peer said | Committed file shows | Verdict | Label |
|---|---------|-----------|----------------------|---------|-------|
| 1 | Nuenen | The repository is `D:/projects/github/LayZeeDK-Premium/dijkstra-js` | `rev-parse HEAD` there prints `e343f56`, and its listing holds the oracle files the reply names | confirmed | measured |
| 2 | Nuenen | Its GitHub name is `nuenenjs/nuenen` | `git remote -v` names `nuenenjs/nuenen` for `origin` | confirmed | measured |
| 3 | Nuenen | That repository is public | No committed file read here states its visibility | not in committed files | inferred |
| 4 | Nuenen | The setup was ported on 2026-11-21 from lz-oop | `AGENTS.md` Enforcement and the `references/oracle-firewall.md` header both record the port from `lz-oop` on that date | confirmed | documented |
| 5 | Nuenen | `AGENTS.md` has an "Oracle firewall" section with the rule, a tier table, a need-to-route table and Enforcement | `AGENTS.md` headings at lines 11, 22, 29, 59 and 96 hold exactly those parts | confirmed | documented |
| 6 | Nuenen | `AGENTS.md` has a table "Rules and what enforces them" | Line 290; its row for store text names the firewall layers and `tooling:overlap` | confirmed | documented |
| 7 | Nuenen | The rules also live in `references/oracle-firewall.md` and `references/oracle-store.md` | Both are in the listing; the first was read and holds the enforcement table with misses; the second was not read | confirmed | measured |
| 8 | Nuenen | `oracle.md` has Read and Glob | Its frontmatter is `tools: Read, Glob` | confirmed | documented |
| 9 | Nuenen | `oracle-reviewer.md` returns a verdict only | Its description says it returns only a structured verdict; `tools: Read, Glob` | confirmed | documented |
| 10 | Nuenen | `oracle-curator.md` is the only writer | Its description says it is the only agent that may write in the store; `decide.ts` confines its writes to the store folder and refuses store paths to every non-oracle caller | confirmed | documented |
| 11 | Nuenen | The guard is the mod `.claude/mods/oracle-guard/` on `tool.call` | `register.ts` registers one `on('tool.call', ...)` with no tool filter | confirmed | documented |
| 12 | Nuenen | The guard's tests are in `.node-test/` | The listing holds `.node-test/decide.test.ts` and `.node-test/paths.test.ts`, and also `hooks/register.test.ts` outside that folder | confirmed | measured |
| 13 | Nuenen | `.claude/hooks/oracle-guard.ts` is a command-hook twin not run from settings | It imports `decide` from the mod; `.claude/settings.json` registers only the hand-back hook | confirmed | documented |
| 14 | Nuenen | The scrub is the mod `.claude/mods/oracle-scrub/` | `register.ts` and `scrub.ts` there, listed in `marketplace.json` | confirmed | documented |
| 15 | Nuenen | The hand-back hook `.claude/hooks/oracle-hand-back.ts` runs on PreToolUse `SubagentHandback` and on SubagentStop from `.claude/settings.json` | Settings registers that command under PreToolUse with matcher `SubagentHandback` and under SubagentStop | confirmed | documented |
| 16 | Nuenen | The mods are enabled as `oracle-guard@nuenen-dev` and `oracle-scrub@nuenen-dev` | `enabledPlugins` holds both; `extraKnownMarketplaces.nuenen-dev` is a directory source at `.claude/mods`, whose `marketplace.json` is named `nuenen-dev` | confirmed | documented |
| 17 | Nuenen | `tools/source-overlap.ts` reports positions, never text | Its header says it prints a location, a run length and an entry, never matched text | confirmed | documented |
| 18 | Nuenen | `tools/store-check.ts` is the second store tool | Its header says it checks index against files and prints counts, never content; the guard exempts it | confirmed | documented |
| 19 | Nuenen | The Nx target `tooling:overlap` runs at 8 words | `project.json` (project `tooling`) target `overlap` runs the tool with no `--min-words`, and the tool's default is `draftMinWords = 8` | confirmed | documented |
| 20 | Nuenen | Command Code gets all three layers in one mod, `.commandcode/mods/oracle/` | The folder is in the listing; `AGENTS.md` describes guard, scrub and hand-back in that one mod; the mod itself was not read | confirmed | documented |
| 21 | Nuenen | The guard denies any tool call naming a store path unless the caller is an oracle agent | The readers pass only for `Read` and `Glob`; the curator passes but its writes must stay in the store; oracle transcripts are denied to every agent | differs | documented |
| 22 | Nuenen | The guard exempts the store `README.md` and the two tools | The listing passes only as a Read whose path ends in the store's own `README.md`; the tools pass only as one `node tools/...` command run from the project folder, and `--min-words` under 6 is refused | confirmed | documented |
| 23 | Nuenen | The guard fails closed | `register.ts` denies with `failedReason` when the hook threw before passing the call on; the command hook does the same in its `catch` | confirmed | documented |
| 24 | Nuenen | The deny reason points at asking the oracle agent with a question plus one entry's index path | The reason in `decide.ts` names that route first, then the other permitted routes | confirmed | documented |
| 25 | Nuenen | Prose covers the routes the guard cannot see | `AGENTS.md` says the layers back the prose and none replaces it; `references/oracle-firewall.md` lists each layer's misses | confirmed | documented |
| 26 | OOdour | The repository is `D:/projects/github/LayZeeDK-Premium/lz-oop` | `rev-parse HEAD` there prints `548f83b`, and its listing holds the files the reply names | confirmed | measured |
| 27 | OOdour | The rules are in the `AGENTS.md` "Oracle firewall" section | Heading at line 12, with the one rule, Access, routes, What you write and Enforcement | confirmed | documented |
| 28 | OOdour | `references/oracle-firewall.md` says what each layer misses | Its "Enforcement and its gaps" table has a Misses column for all four layers | confirmed | documented |
| 29 | OOdour | The rules also live in `references/oracle-store.md` | The file is in the listing; not read | confirmed | measured |
| 30 | OOdour | The agents include `.claude/agents/oracle.md` | Present, with `tools: Read, Glob` | confirmed | documented |
| 31 | OOdour | `oracle-reviewer.md` has Read and Glob only | Its frontmatter is `tools: Read, Glob` | confirmed | documented |
| 32 | OOdour | `oracle-curator.md` is the only writer | Its description says so; `decide.ts` holds its writes to the store and refuses store paths to other callers | confirmed | documented |
| 33 | OOdour | The curator's entry is named in `.claude/oracle-curator-entry` | `decide.ts` and `oracle-curator.md` name that file as the driver-written source of the entry; the file itself is not committed (`ls-files` printed nothing) | confirmed | documented |
| 34 | OOdour | The guard is the mod `.claude/mods/oracle-guard/` on `tool.call` | `register.ts` registers one `on('tool.call', ...)` | confirmed | documented |
| 35 | OOdour | The guard is keyed on agent type | `register.ts` finds the type in `$.agent.list()` by the event's `agentId` and passes it to `decide.ts` | confirmed | documented |
| 36 | OOdour | It denies any tool call naming a store path | `decide.ts` denies such a call from any non-oracle caller; readers pass only for Read and Glob, and it also denies oracle transcripts, low overlap thresholds and held writes | confirmed | documented |
| 37 | OOdour | Its allow-list is the store `README.md`, `tools/source-overlap.ts` and `tools/store-check.ts` | The listing passes as a Read only; the two tools pass only as one command run from the project folder | confirmed | documented |
| 38 | OOdour | The deny reason points at asking the oracle agent | The reason text names that route first, as in Nuenen | confirmed | documented |
| 39 | OOdour | The guard fails closed | `register.ts` denies with `failedReason` when the hook threw before passing the call on; the command hook does the same | confirmed | documented |
| 40 | OOdour | `.claude/hooks/oracle-guard.ts` makes the same decision as a command hook and is no longer registered | It imports `decide` from the mod; `.claude/settings.json` registers only the hand-back hook; `AGENTS.md` says settings no longer runs it | confirmed | documented |
| 41 | OOdour | The hand-back hook runs on PreToolUse `SubagentHandback` and on SubagentStop | Settings registers it under PreToolUse with matcher `SubagentHandback` and under SubagentStop | confirmed | documented |
| 42 | OOdour | It sends the oracle back while its report shares 6 or more consecutive words with the store | `review()` checks reports of `oracle`, `oracle-reviewer` and `oracle-curator` at the 6-word hand-back threshold and returns a rewrite instruction | confirmed | documented |
| 43 | OOdour | The scrub mod removes store paths from Glob and Grep results not aimed at the store | `register.ts` and `scrub.ts` do so after the tool runs | confirmed | documented |
| 44 | OOdour | The scrub withholds shell output that lists store paths | The shell hook returns the `withheld` refusal when any line names a store path | confirmed | documented |
| 45 | OOdour | The overlap tool is `tools/source-overlap.ts` | In the listing; its thresholds are recorded in the firewall reference | confirmed | measured |
| 46 | OOdour | The mods are enabled in `.claude/settings.json` as `oracle-guard@oodour-dev` and `oracle-scrub@oodour-dev` | `enabledPlugins` holds both; `extraKnownMarketplaces.oodour-dev` is a directory source at `.claude/mods`, whose `marketplace.json` is named `oodour-dev` | confirmed | documented |
| 47 | OOdour | Each script has a `.test.ts` | The listing holds a test beside each hook, mod module and store tool | confirmed | measured |
| 48 | OOdour | History: the guard moved from a hook to a mod for speed | Subjects 4682ecc, 7c5cf0a and 072a20f move the decision into a module, add the mod and let it guard every call; the firewall reference gives the 1162 ms and 36 ms medians | confirmed | measured |
| 49 | OOdour | History: the scrub was added after store paths leaked into Glob and Grep results | `log --diff-filter=A` shows the scrub's `register.ts` added in the first guard commit, 2fa6467, with the guard hook and the hand-back gate; the reference names the Glob leak, measured 2026-11-15, as the gap it closes; no later add is visible | differs | measured |
| 50 | OOdour | History: the hand-back check on `SubagentHandback` was added later | be72ad5 "gate reports sent through SubagentHandback" follows 2fa6467; the reference records the 6-word run that passed a SubagentStop-only gate | confirmed | measured |
| 51 | OOdour | Gap: prose recited from memory; only the overlap check and review catch it | The one rule names memory as a route; the reference says the overlap check catches verbatim runs only and leaves paraphrase to the writer and `oracle-reviewer` | confirmed | documented |

## What this repository takes

Today here (measured at 3ed799a, the base of this plan):

- `git ls-files .claude ':!.claude/skills'` lists two files: `.claude/agents/oracle.md` and
  `.claude/agents/oracle-reviewer.md`. Both have `tools: Read, Glob` and `model: opus`.
- No committed `.claude/settings.json`, no hooks, no mods, and `git ls-files tools` lists nothing, so there is no
  overlap tool. `.gitignore` ignores `.oracle/` (line 125).
- The read ban is prose only: the two agents' critical rules, the briefs, and the `AGENTS.md` rule that routes
  trap-quadrant questions to the `oracle` agent. GSD agents hold Read, Grep, Glob and Bash (ROADMAP backlog 999.9),
  and nothing refuses them.

What Phase 40 takes, combined (each a recommendation for its spec; inferred where it rests on reasoning):

1. A `tool.call` mod keyed on the caller's agent type, looked up from the engine's agent list by `agentId` (Nuenen and
   OOdour, same code). It refuses every loop, the main one included, from one hook.
2. The decision in a pure module beside the mod, tested with `node:test`, written so a PreToolUse command hook could
   import it (both). One decision for either harness route.
3. Fail closed through the `.catch` (both), with OOdour's warning about edits that break the module.
4. The store-path pattern with boundaries on both sides, case-insensitive (both): path fields of Read, Edit, Write,
   Glob, Grep and the rest; the command of Bash, PowerShell and Monitor; every string of other tools; and the message
   tools left uninspected, so a brief to the `oracle` agent that holds an `index.md` path still goes through (both).
5. Readers pass only for `Read` and `Glob` (both), which equals the tool lists of this repository's two oracle agents,
   so ORCL-03 holds with no change to the agents.
6. A refusal text that names the permitted route: ask the `oracle` agent with a question and one book's index path, or
   gate a draft with `oracle-reviewer` (both).
7. The scrub of Glob, Grep and shell results, with OOdour's wider line rule (OOdour). Reason: a root-level Glob lists
   files in the git-ignored store (measured in lz-oop on 2026-11-15), and a root-level shell search reads store text
   without naming the store, so the guard alone leaves root-level Glob and shell searches open.
8. A directory marketplace in a new committed `.claude/settings.json` (`extraKnownMarketplaces` with a
   `directory` source at `.claude/mods`, plus `enabledPlugins`), as both peers enable theirs, under a name of its own,
   never `tddux` (38-RESEARCH.md Pitfall 5).
9. Later, not in ORCL-02: the hand-back overlap check as a settings hook (needs an overlap tool this repository does
   not have), the transcript rule that denies oracle agents' transcripts to other agents (both), and held writes for
   other agent types (OOdour's `eval-judge` pattern).
10. Not taken: the curator agent and its entry file, the Command Code mod, the eval-judge rule, the Nx overlap target.

## Read-ban guard choice

This is the recommendation D-09 asks for, written as Claude's reading for Phase 40's spec; choosing hook or mod, and
where each guard lives, stay Phase 40's decisions (38-CONTEXT.md, Deferred Ideas).

Choice: a `tool.call` mod in this repository's `.claude/mods/`, keyed on the caller's agent type, that refuses any tool call naming `.oracle` unless `oracle` or `oracle-reviewer` makes it with Read or Glob, fails closed, and exempts nothing else at first; a scrub mod beside it; the decision in a pure module a command-hook twin can import.
Taken from Nuenen: the guard's shape (agent-type lookup, pure decision module, fail-closed `.catch`, store-path pattern, message tools left open, reader rule, refusal text naming the route) and its layer-by-layer list of misses as the model for this repository's own.
Taken from OOdour: the measured case against registering the command hook (1162 ms against 36 ms per call), the wider scrub line rule, the hand-back hook as a settings-level floor for later, and the warning that a broken decision module locks every later call.
Shares a design with the git-undo guard: partly -- both are `tool.call` mods that decide per call from session state, with the decision in a pure tested module, but they live and ship apart, key on different state, must never refuse different callers, and fail in opposite directions.

Reasons:

- Mechanism (inferred, from both peers' records): a mod rather than a registered PreToolUse command hook, because the
  hook costs a Node.js process per tool call (a median of 1162 ms per Read against 36 ms for the mod, measured in
  lz-oop on this machine) and every GSD agent's every call would pay it. The command-hook twin stays possible because
  the decision module does not depend on the mod engine; Phase 40 may keep it unregistered, as both peers do.
- Why a permissions deny rule alone does not fit (inferred): a deny rule in settings applies to every caller, so a rule
  on `.oracle` would refuse `oracle` and `oracle-reviewer` too and break ORCL-03. Neither peer has one (documented).
- How the caller is identified (documented in both): the event's `agentId` looked up in `$.agent.list()`; the type is
  the agent definition's name. The main loop has no `agentId` and is refused like any non-oracle caller, which matches
  the rule that store text must never reach the driver's context; an id the list does not name is refused too.
  Whether a command Lars runs with `!` passes through `tool.call` was not checked (inferred, open for Phase 40), and it
  decides how Lars keeps the store up to date once the guard is on.
- Fail mode (documented in both, chosen here by inference): closed. A guard that cannot decide must not open the store.
  The cost is the lock-out OOdour recorded: an edit that breaks the module denies the fixing edit too, so the module
  stays small and tested, and the recovery step (Lars restores the file with `!`) is written down beside it.
- Exempt paths (inferred): none at first. The peers exempt their store listing and two store tools; this repository has
  no overlap or store-check tool (measured), and whether a listing file exists in its store was not checked because
  that would mean listing the store. Phase 40 adds an exemption only with a tool or file that needs it.
- A consequence to plan for (inferred from `decide.ts`): a shell command that holds the string `.oracle` is refused, so
  this project's own plans and checks that run `rg ... '.oracle/'` through Bash must switch to the Grep tool with a
  path outside the store, as both peers' route tables say.
- Scrub now, hand-back later (inferred): ORCL-02 names Glob and Bash; a Glob or shell search from the root reaches
  store files without naming the store, which only the scrub catches. The hand-back check needs an overlap tool and
  guards a different leak (an oracle copying words out), which the two agents' prose covers until then.
- Where it lives (inferred): `.claude/mods/` in this repository, enabled through a new committed
  `.claude/settings.json`, repository-only. The store exists only here, so the guard has nothing to protect in a
  user's project; the git-undo guard, by contrast, may ship inside `plugins/tddux`. A project-scope mod loads only in a
  trusted folder, and `-p` does not grant trust (38-RESEARCH.md Pitfall 1, documented there from the Claude Code docs);
  `38-SPIKE-FINDINGS.md` records the measured marketplace and project-scope load route, and Phase 40 reads it before
  relying on this one.
- Shares a design (inferred): the same shape (a `tool.call` hook that decides per call from session state: the agent
  type for the read ban, the armed step for the git-undo guard; a decision module beside the hook, as both peers keep
  one). What keeps them apart: the read ban lives in this repository and the git-undo guard may ship in the plugin; the
  ban must never refuse `oracle` and `oracle-reviewer`, the git-undo guard must never touch git outside a tddux step
  (GUARD-03); the ban fails closed, while the git-undo design under test snapshots and lets the call continue. They
  can share a test layout and a module pattern, not one mod or one decision.

## Not checked

- The Command Code mod `.commandcode/mods/oracle/` in Nuenen: present in the listing, not read; it serves another
  harness, and its description comes from Nuenen's `AGENTS.md` only.
- The tests of every hook, mod and tool in both repositories (`*.test.ts`, `.node-test/`): listed, not read or run.
  No tool or test in either repository was run.
- `references/oracle-store.md` in both repositories, `references/agent-workflow.md`, and the parts of `AGENTS.md`,
  `references/oracle-firewall.md` and the agent files outside the ranges named under Sources and method.
- OOdour's `tools/source-overlap.ts` and `tools/store-check.ts`: their blobs differ from Nuenen's and were not read;
  OOdour's `project.json` was outside the listing, so whether an Nx target runs its overlap check is open.
- Whether either GitHub repository is public; whether the user-level marketplace record still says `lz-oop-dev`
  (38-RESEARCH.md Open Question 3) now that the committed name is `oodour-dev`.
- Whether this repository's store has a listing file: checking would mean listing `.oracle/`.
- Whether a command run with `!` passes through `tool.call`, and whether a project-scope mod loads here without a
  prompt: Phase 40, with `38-SPIKE-FINDINGS.md` for the second.
- Nuenen's working tree changed during the study (`git status --porcelain` printed seven modified files after Task 1,
  none before): its own session was working. This study ran only `ls-files`, `ls-tree`, `show`, `log`, `remote` and
  `rev-parse` there and wrote nothing; the files read are the committed blobs at `e343f56`, which the working-tree
  edits do not change. OOdour's working tree likewise gained two untracked files under `.scratch/` during the study,
  from its own session; its committed blobs at `548f83b` are what was read.

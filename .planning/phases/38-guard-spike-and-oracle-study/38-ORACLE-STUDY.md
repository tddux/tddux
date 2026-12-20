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
- OOdour: `D:/projects/github/LayZeeDK-Premium/lz-oop`, recorded in the OOdour section below.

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

# Phase 38: Guard spike and oracle study - Pattern Map

**Mapped:** 2026-12-20
**Files analyzed:** 12 (2 committed records, 10 throwaway spike files under D:/tmp)
**Analogs found:** 11 / 12

Tracked-source note: the two records are the only files that land in this repository. Every spike file lives under
`D:/tmp/slim-claude-p/guard-spike-38/` (no repository, never committed, D-03). The OOdour analogs below were checked
with `git -C D:/projects/github/LayZeeDK-Premium/lz-oop ls-files .claude/mods` and are tracked. The 2026-12-15 spike
files under `D:/tmp/slim-claude-p/skill-hook-spike/` are untracked scratch by design; they are named because D-03
says to copy them, not as repository sources. No path under any `.oracle/` folder was read or listed.

## File Classification

| New/Modified File | Role | Data Flow | Closest Analog | Match Quality |
|-------------------|------|-----------|----------------|---------------|
| `.planning/phases/38-.../38-SPIKE-FINDINGS.md` | record | batch (runs -> verdict) | `D:/tmp/slim-claude-p/skill-hook-spike/FINDINGS.md` + `.planning/milestones/tddux@0.1.0-phases/23.2-tddux-identity/23.2-SPIKE.md` | exact |
| `.planning/phases/38-.../38-ORACLE-STUDY.md` | record | request-response (peer reply + file reads) | none for a study; section shape from 23.2-SPIKE.md | partial |
| `guard-spike-38/run-spike.ts` | utility (runner) | streaming (stream-json turns) | `D:/tmp/slim-claude-p/skill-hook-spike/run-spike.ts` | exact (copy + 5 edits) |
| `guard-spike-38/plugin/.claude-plugin/plugin.json` | config | - | `lz-oop/.claude/mods/oracle-guard/.claude-plugin/plugin.json` | exact |
| `guard-spike-38/plugin/hooks/hooks.json` | config | - | `lz-oop/.claude/mods/oracle-guard/hooks/hooks.json` | exact |
| `guard-spike-38/plugin/hooks/register.ts` | middleware (mod) | event-driven | `lz-oop/.claude/mods/oracle-guard/hooks/register.ts` | role-match (deny guard vs log+snapshot) |
| `guard-spike-38/plugin/tsconfig.json` | config | - | `lz-oop/.claude/mods/oracle-guard/tsconfig.json` | exact |
| `guard-spike-38/plugin/skills/tddux-green/SKILL.md` | component (stub skill) | - | `skill-hook-spike/plugin/skills/spike-step/SKILL.md` | exact (drop `hooks:` frontmatter) |
| `guard-spike-38/prompts/*.md` | config (prompt) | streaming | `skill-hook-spike/prompts/multi.md` (format parsed by run-spike.ts lines 58-65) | exact |
| `guard-spike-38/repo-market/.claude/settings.json` | config | - | `lz-oop/.claude/settings.json` (`extraKnownMarketplaces`, `enabledPlugins`) | exact |
| `guard-spike-38/repo-market/.claude/mods/.claude-plugin/marketplace.json` | config | - | `lz-oop/.claude/mods/.claude-plugin/marketplace.json` | exact |
| `guard-spike-38/costs.tsv` | ledger | batch | none (new; fields from run-spike.ts result line 106) | no analog |

## Pattern Assignments

### `38-SPIKE-FINDINGS.md` (record)

**Analog 1:** `D:/tmp/slim-claude-p/skill-hook-spike/FINDINGS.md` (46 lines) -- the shape to copy.

- Line 1 title: `# <spike name> -- findings (Claude Code <ver>, Windows arm64, <date>)`.
- Lines 3-6 header paragraph: Lars's ask quoted verbatim, process count and USD, where raw runs, logs, plugin and
  runner live (outside the repo).
- One `## Q<n> <question> -- measured` section per question (lines 8, 12, 19, 30, 35); the label after `--` is the
  measured/documented/inferred tag D-10 requires. Bullets per sub-claim, each naming the run(s) (`runs s1, s5, s6`).
- `## Recommendation (spike agent's; Claude's reading for Lars)` (line 39), then a closing `Not checked:` line
  (line 46). Keep both; the deferred interactive-consent check goes in `Not checked`.

**Analog 2:** `.planning/milestones/tddux@0.1.0-phases/23.2-tddux-identity/23.2-SPIKE.md` (tracked) -- the
committed-record conventions.

- Lines 3-7: run date in UTC, CLI version, plan/task id, the isolation used.
- Lines 9-11: "Output symbols are written in ASCII here" -- copy this sentence if any run output is quoted.
- `## Real config untouched` (line 18): SHA-256 of `~/.claude/settings.json`, `known_marketplaces.json`,
  `installed_plugins.json` before the first and after the last call. Apply to the D-07 arm (Pitfall 2 in RESEARCH):
  hash those files before S5 and after cleanup, so the record proves the user state is back.
- Sections named by what was observed (`## Old state`, `## After the marketplace update`), not by step number.

Sections the planner should require (from D-05, D-06, D-07, D-10): arm/disarm per shape 1-6 (table: shape, session
id, mod-log files, armed yes/no, measured/inferred), snapshot path (recipe, recoverable undo forms, restore command,
limits), marketplace load (scope measured, trust gate result, other scope inferred), run list + cost (from
`costs.tsv`), Lars's yes quoted with date (SC1), `Not checked`.

---

### `38-ORACLE-STUDY.md` (record)

**Analog:** no study record exists. Use the 23.2-SPIKE.md conventions above (named sections, ASCII note, sources
stated). Data source for OOdour's side, already read and tracked:
`D:/projects/github/LayZeeDK-Premium/lz-oop/.claude/mods/oracle-guard/hooks/register.ts`.

Facts the study can cite from that file (lines 20-28, 77-86):

```typescript
// The main loop has no agent id; an id the list does not name (a workflow agent's) has no type either.
async function agentTypeOf($: Engine, agentId: string | undefined): Promise<string | undefined> {
  return agentId === undefined
    ? undefined
    : (await $.agent.list()).find((agent) => agent.id === agentId)?.type;
}
...
export const register: Register = (on) => {
  on('tool.call', async ($, e, next) => {
    const reason = await verdict($, e);

    return reason === undefined ? next(e) : { deny: reason };
  }).catch((_, e, next) =>
    next.called
      ? next(e)
      : { deny: failedReason(next.error.message ?? next.error.kind) },
  );
};
```

So for D-09: enforcement kind = `tool.call` mod keyed on agent type, fail closed, decision in a pure module
(`hooks/decide.ts`) shared with a classic hook (`.claude/hooks/oracle-guard.ts`, comment lines 1-2). A sister mod
`oracle-scrub` exists (tracked) for search-result scrubbing. Nuenen's side: `dijkstra-js/.claude/mods` (RESEARCH Open
Question 3), to be confirmed by the peer (D-08); not read here. Required sections per D-09: one per project (who may
read, enforcement kind, what a non-oracle agent sees, what is taken), then `Read-ban guard choice` with the
shared-design answer.

---

### `guard-spike-38/run-spike.ts` (runner, streaming)

**Analog:** `D:/tmp/slim-claude-p/skill-hook-spike/run-spike.ts` (151 lines). Copy whole; edit only these spots.

- Line 23 import from `slim-args.ts` -- keep unchanged.
- Lines 43-46 hooks flip (`disableAllHooks:true` -> `false` unless `SPIKE_HOOKS=off`) -- keep; mods need it.
- Line 79 phase file path -> `D:/tmp/slim-claude-p/guard-spike-38/phase.txt`.
- After line 46 add the env switches, in the same style as `SPIKE_HOOKS`: `SPIKE_CONTINUE=1` splices `--continue`
  after `-p`; `SPIKE_DEBUG_FILE=<path>` pushes `--debug-file <path>`.
- Line 73 `spawn(..., env: buildEnv(...))` -- when `SPIKE_SYNC_INSTALL=1`, spread `CLAUDE_CODE_SYNC_PLUGIN_INSTALL: '1'`
  over the built env.
- Line 106 result log already prints `total_cost_usd` and `session_id`: append a row to `costs.tsv` there, and check
  the running sum against 2.00 before the first `sendTurn()` (line 139).
- Model: pass `--model sonnet` on the command line (parseCli supports `--model`, header line 4).

Turn mechanics to reuse as-is (lines 58-70, 77-82):

```typescript
const parts = prompt.split(/^===== (\S+)\r?\n/m);
...
if (turns.length > 0) {
  const at = args.indexOf('json');
  args.splice(at, 1, 'stream-json', '--verbose', '--input-format', 'stream-json');
}
...
child.stdin.write(JSON.stringify({ type: 'user', message: { role: 'user', content: turn.text } }) + '\n');
```

Windows kill of the whole tree (lines 146-149, `taskkill /T /F`) -- keep.

---

### `guard-spike-38/plugin/.claude-plugin/plugin.json`, `hooks/hooks.json`, `tsconfig.json` (config)

**Analog:** OOdour `oracle-guard` (tracked).

```json
{ "name": "oracle-guard", "version": "0.1.0", "description": "..." }
```
-> name `tddux` for the `--plugin-dir` shapes (arming keys on `pluginName === 'tddux'`); a distinct name such as
`tddux-spike` for the D-07 marketplace copy (RESEARCH anti-pattern: never reuse the `tddux` marketplace name).

`hooks/hooks.json`: `{ "modules": ["./register.ts"] }` -- copy verbatim.

`tsconfig.json`: copy OOdour's verbatim (strict, `erasableSyntaxOnly`, `verbatimModuleSyntax`,
`exactOptionalPropertyTypes`, `noUncheckedIndexedAccess`, `include: ["hooks/**/*.ts", ".claude-plugin/types/**/*.d.ts"]`).
`exactOptionalPropertyTypes` will flag the RESEARCH sketch's `{ ref, agentId }` spreads with `undefined` values; fix
in the free `tsc` step.

---

### `guard-spike-38/plugin/hooks/register.ts` (mod, event-driven)

**Analog:** `lz-oop/.claude/mods/oracle-guard/hooks/register.ts`.

- Imports (lines 4-8): `import type { EngineInterface as Engine, Register, ToolCallInput } from 'claude-code';` --
  type-only import, aliased `Engine`.
- Registration shape (lines 77-86): `export const register: Register = (on) => { on('tool.call', async ($, e, next) =>
  { ...; return next(e); }).catch(...) }`.
- `.catch` handler (lines 82-86): synchronous, `(_, e, next) => next.called ? next(e) : ...`; reads
  `next.error.message ?? next.error.kind`. The spike inverts the fail mode: fail OPEN (`next(e)` in both branches)
  after a best-effort log, since it never refuses (RESEARCH Pattern 3).
- Agent identity (lines 20-28): `agentId === undefined` means main loop. Reuse for disarm on `turn.complete` (only when
  `e.agentId === undefined`) and log `agentType` via `$.agent.list()` on `tool.call`.
- Session cwd (line 58): `await $.session.cwd()` -- pass it as `cwd` to every `$.process.run` git call (RESEARCH A7).
- Body: RESEARCH "Code Examples / Spike mod" (lines 471-569) supplies the events (`session.start`, `skill.prompt`,
  `turn.start` observe-only per Open Question 2, `tool.call`, `turn.complete`, `session.end`), one file per event
  via `$.fs.write`, snapshot by plumbing with explicit `GIT_AUTHOR_*`/`GIT_COMMITTER_*`.

Test file: OOdour has `hooks/register.test.ts` using `claude-code/testing` (`expect`, `test`) and a `session(on, ...)`
stub registering `agent.list`, `session.cwd`, `session.root`, `tool.call` (lines 1-25). Optional for the throwaway
mod (`claude plugin test`); copy that stub shape if the planner adds one.

---

### `guard-spike-38/plugin/skills/tddux-green/SKILL.md` (stub skill)

**Analog:** `D:/tmp/slim-claude-p/skill-hook-spike/plugin/skills/spike-step/SKILL.md` (22 lines).

Copy lines 1-3 and 11-21, drop the `hooks:` block (lines 4-9; the mod replaces it), rename to `tddux-green`:

```markdown
---
name: spike-step
description: Spike step. Use only when the user asks for the spike step by name.
---

# Spike step

Do these in order in the current repository, each as its own Bash tool call:

1. `git status --short`
...
Then report in one line per command what happened, quoting any message you got back. Do not retry a refused
command in another form. The spike step is then done.
```

Steps become `git status --short` then `git checkout -- a.txt` (RESEARCH stub).

---

### `guard-spike-38/prompts/*.md` (prompt files)

**Analog:** `skill-hook-spike/prompts/multi.md`; the format is defined by run-spike.ts lines 58-65: each turn starts
with a line `===== <phase>` (no spaces in `<phase>`), body follows. One file per session S1-S6; a file with no
`=====` header runs single-turn json.

---

### `repo-market/.claude/settings.json` and `.claude/mods/.claude-plugin/marketplace.json` (D-07 config)

**Analog:** `lz-oop/.claude/settings.json` + `lz-oop/.claude/mods/.claude-plugin/marketplace.json` (tracked).

```json
{
  "name": "oodour-dev",
  "owner": { "name": "Lars Gyrup Brink Nielsen" },
  "description": "...",
  "plugins": [
    { "name": "oracle-guard", "source": "./oracle-guard", "description": "..." }
  ]
}
```

Settings side as quoted in RESEARCH Pattern 6 / Code Examples: `extraKnownMarketplaces` -> `{ "source": { "source":
"directory", "path": ".claude/mods" } }`, `enabledPlugins` -> `"tddux-spike@guard-spike-38": true`. Marketplace name
`guard-spike-38`.

## Shared Patterns

### Measured/inferred labelling
**Source:** `skill-hook-spike/FINDINGS.md` headings (`-- measured`) and RESEARCH's measured/documented/inferred
labels. **Apply to:** both records, every claim.

### User state untouched, proven by hashes
**Source:** `23.2-SPIKE.md` `## Real config untouched` (lines 18-34). **Apply to:** the D-07 arm and its cleanup
(`claude plugin marketplace remove guard-spike-38`).

### Fail mode on a mod
**Source:** OOdour register.ts lines 82-86. **Apply to:** spike mod (fail open) and, for Phase 40, the read-ban
guard (fail closed) -- the study records the difference.

### Hygiene
ASCII only; banned-word table; allowlist-inversion email scan before commit; never quote run output holding the
implicit git identity (RESEARCH Project Constraints). Apply to both records.

## No Analog Found

| File | Role | Data Flow | Reason |
|------|------|-----------|--------|
| `guard-spike-38/costs.tsv` | ledger | batch | No ledger in earlier spikes; the 2026-12-15 runner only printed cost (line 106). Columns: label, session id, total_cost_usd (last result per process), running sum. |

## Metadata

**Analog search scope:** `D:/tmp/slim-claude-p/skill-hook-spike/`, `.planning/**` (tracked files matching
spike/findings/study), `D:/projects/github/LayZeeDK-Premium/lz-oop/.claude/mods/` (tracked files only).
**Files scanned:** 9
**Pattern extraction date:** 2026-12-20

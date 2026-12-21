# Phase 40: Git-undo guard and oracle read ban - Pattern Map

**Mapped:** 2026-12-21
**Files analyzed:** 22 (17 in the repository, 5 in the probe run folder outside it)
**Analogs found:** 20 / 22

Analogs outside the repository (`D:/tmp/slim-claude-p/...`) are spike files, not tracked source; the tracked-source
gate does not apply to them, and none of them is a mirror of a tracked file. Every in-repo analog named below is
tracked (`tools/evals/*`, `.github/workflows/*`, `.claude-plugin/marketplace.json`, `plugins/tddux/*`).

## File Classification

| New/Modified File | Role | Data Flow | Closest Analog | Match Quality |
|-------------------|------|-----------|----------------|---------------|
| `plugins/tddux/hooks/hooks.json` | config | -- | `D:/tmp/slim-claude-p/guard-spike-38/plugin/hooks/hooks.json` | exact |
| `plugins/tddux/hooks/register.ts` | middleware (mod hooks module) | event-driven | `D:/tmp/slim-claude-p/guard-spike-38/plugin/hooks/register.ts` | exact (role), rewrite under D-06/D-08 |
| `plugins/tddux/hooks/undo-forms.ts` | utility (pure decision) | transform | `D:/tmp/slim-claude-p/skill-hook-spike/plugin/scripts/guard.ts` (`findUndo`) | role-match, rewrite |
| `plugins/tddux/hooks/undo-forms.test.ts` | test | -- | `D:/tmp/slim-claude-p/skill-hook-spike/plugin/scripts/guard.test.ts` rows + `tools/evals/is-main.test.ts` shape | role-match |
| `plugins/tddux/hooks/step-window.ts` | utility (pure reducer) | event-driven | RESEARCH Pattern 2 sketch; arm/disarm logic in spike `register.ts` lines 20, 78-122 | partial |
| `plugins/tddux/hooks/step-window.test.ts` | test | -- | `tools/evals/is-main.test.ts` | role-match |
| `plugins/tddux/.claude-plugin/plugin.json` | config | -- | itself (no change expected: no `engines`, hooks auto-discovered) | n/a |
| `.claude/mods/.claude-plugin/marketplace.json` | config | -- | `.claude-plugin/marketplace.json` | exact |
| `.claude/mods/oracle-firewall/.claude-plugin/plugin.json` | config | -- | `plugins/tddux/.claude-plugin/plugin.json` | exact |
| `.claude/mods/oracle-firewall/hooks/hooks.json` | config | -- | spike `hooks.json` | exact |
| `.claude/mods/oracle-firewall/hooks/register.ts` | middleware | request-response (guard) + transform (scrub) | spike `register.ts` (`tool.call` + `.catch`) | role-match |
| `.claude/mods/oracle-firewall/hooks/store-path.ts` (+ test) | utility | transform | `tools/evals/is-main.ts` (tiny pure module) | role-match |
| `.claude/mods/oracle-firewall/hooks/read-ban.ts` (+ test) | utility (pure decision) | request-response | none in repo; RESEARCH Pattern 4 | no analog |
| `.claude/mods/oracle-firewall/hooks/scrub.ts` (+ test) | utility | transform | RESEARCH "Scrub of a Glob result" | no analog |
| `.claude/settings.json` (new, committed) | config | -- | `D:/tmp/slim-claude-p/guard-spike-38/repo-market/.claude/settings.json` | exact |
| `tools/evals/tsconfig.guards.json` (Wave 0) | config | -- | `tools/evals/tsconfig.json` + spike `tsconfig.json` | exact |
| `.github/workflows/evals-check.yml` | config (CI) | batch | itself | modify |
| `.github/workflows/evals-mutation.yml` + a guard Stryker config | config (CI) | batch | `tools/evals/stryker.config.ts`, `stryker.base.ts`, matrix rows at `evals-mutation.yml:75-101` | exact |
| `README.md` (line 114-115) | docs | -- | itself | modify |
| `AGENTS.md` (new read-ban section) | docs | -- | its own `## ...` sections (lines 48, 56, 75) | modify |
| `D:/tmp/slim-claude-p/guard-40/` (`run-spike.ts`, `readout.ts`, `user-state.ts`, `slot-guard.ps1`, probe plugin) | harness | batch | `D:/tmp/slim-claude-p/guard-spike-38/` same files | exact (copy) |

## Pattern Assignments

### `plugins/tddux/hooks/hooks.json` and `.claude/mods/oracle-firewall/hooks/hooks.json`

**Analog:** `D:/tmp/slim-claude-p/guard-spike-38/plugin/hooks/hooks.json` (whole file):
```json
{ "modules": ["./register.ts"] }
```

---

### `plugins/tddux/hooks/register.ts` (mod, event-driven)

**Analog:** `D:/tmp/slim-claude-p/guard-spike-38/plugin/hooks/register.ts` (123 lines). Keep its shape; drop the
snapshot (`git`, `snapshot`, `gitIdentity`, `$.process.run`, lines 12-18, 35-63, 94) under D-08, drop the hard-coded
`runDir`/`phaseFile` (lines 7-9, 25-28), and replace the module-level `let armed` with the step-window reducer.

**Imports** (line 5):
```typescript
import type { EngineInterface as Engine, Register } from 'claude-code';
```
Add `import { findUndo } from './undo-forms.ts';` and `import { idle, isChecked, stepAfter } from './step-window.ts';`
plus `import type { StepEvent, StepState } from './step-window.ts';` (RESEARCH lines 759-762). Hooks modules run with no
Node.js: no `node:*` import in `register.ts`, `undo-forms.ts`, `step-window.ts` (RESEARCH lines 400-404).

**Log pattern** (lines 23-33) -- one file per event, no append API:
```typescript
async function log($: Engine, event: string, data: Record<string, unknown>): Promise<void> {
  seq += 1;
  ...
  const fields = Object.fromEntries(Object.entries(data).filter(([, value]) => value !== undefined));
  const record = { ts: new Date().toISOString(), seq, event, armed, phase, session: await $.session.id(), ...fields };

  await $.fs.write(`${logDir}/${Date.now()}-${String(seq).padStart(4, '0')}-${event}.json`, JSON.stringify(record));
}
```
Change for D-11: `const logDir = await $.env.get('TDDUX_GUARD_LOG_DIR');` (string literal, so validate lists it);
return early when unset. Log event, loop, armed, verdict, tool -- never file content.

**Disarm pattern** (lines 106-122):
```typescript
  on('turn.complete', async ($, e, next) => {
    // A subagent's turn end must not disarm the main loop's step.
    if (e.agentId === undefined) {
      armed = false;
    }
    ...
    return next(e);
  });

  on('session.end', async ($, e, next) => {
    armed = false;
    ...
    return next(e);
  });
```
Replace each body with `steps = stepAfter(steps, { kind: 'turnComplete', agentId: e.agentId })` /
`{ kind: 'sessionEnd' }`. The `skill.prompt` hook (lines 78-86) is NOT copied: it never reaches a user-tier mod
(measured, Phase 38). The arm hook (`turn.start` text, `prompt.submit`, or Skill `tool.call`) is picked by plan 40-01.

**tool.call + .catch pattern** (lines 88-104):
```typescript
  on('tool.call', async ($, e, next) => {
    if (e.tool !== 'Bash' && e.tool !== 'PowerShell') {
      return next(e);
    }
    ...
    return next(e);
  }).catch(async ($, e, next) => {
    ...
    return next(e);
  });
```
Change: use the matcher form `on('tool.call', { tool: ['Bash', 'PowerShell', 'Skill'] }, ...)` (Pitfall 1), deny
with `{ deny: text }` before `next`, and for Skill `const ran = await next(e); ...; return ran;` -- never a copy
(Pitfall 3). Full target sketch: RESEARCH lines 757-822. The spike's `.catch` fails open (line 100); the guard's
`.catch` follows RESEARCH line 811-821 (deny only a git-looking command inside a step, `next.called` passes).

---

### `plugins/tddux/hooks/undo-forms.ts` (pure decision, transform)

**Analog:** `D:/tmp/slim-claude-p/skill-hook-spike/plugin/scripts/guard.ts` lines 16-55 (`findUndo`). Take the
value-option set and the subcommand idea; rewrite everything else per RESEARCH Pattern 3 (lines 569-603) and D-10.

**Copy as-is** (line 16):
```typescript
const valueOptions = new Set(['-C', '-c', '--git-dir', '--work-tree', '--namespace', '--super-prefix', '--config-env']);
```

**Do NOT copy (breaks Lars's rules or D-10):**
- line 20 `command.replace(/["'\\]/g, '')` strips every quote, which reads quoted data as commands (the
  `git commit -m "do not git reset"` false catch). D-10 wants quote-aware words and descent only into `bash -c`,
  `sh -c`, `pwsh -c`/`-Command`, `node -e`, `$(...)`.
- line 24 `for (let i ...) tokens[i]` indexing is unsafe under `noUncheckedIndexedAccess`; use `entries()` or
  `findIndex` with an `undefined` check.
- line 19 returns `string | null`; RESEARCH line 437 says `UndoForm | undefined` with a `dialect` parameter.
- lines 57-91 (stdin entry, `JSON.parse(raw) as {...}`): the `as` cast is banned, and the entry is not needed (mod, not
  command hook).
- `reset` and `restore` are undo for every form there; R2 narrows them (`reset --hard|--merge`, `restore` unless
  staged-only). Rule table: RESEARCH lines 586-595.

**Small pure-module shape** to follow -- `tools/evals/is-main.ts` (whole file):
```typescript
// Below Node.js 22.18.0 import.meta.main is undefined, which would skip a command-line entry and exit 0.
export function isMain(main: unknown, file: string): boolean {
  if (typeof main !== 'boolean') {
    throw new Error(`${file} needs Node.js >= 22.18.0 (import.meta.main)`);
  }

  return main;
}
```
(one-line why comment, braces, blank line before `return`).

---

### `plugins/tddux/hooks/undo-forms.test.ts` and every other guard `.test.ts`

**Shape analog:** `tools/evals/is-main.test.ts` lines 1-16:
```typescript
import assert from 'node:assert/strict';
import { test } from 'node:test';

import { isMain } from './is-main.ts';

test('isMain passes import.meta.main through', () => {
  assert.equal(isMain(true, 'cli.ts'), true);
});
```

**Row seed:** `D:/tmp/slim-claude-p/skill-hook-spike/plugin/scripts/guard.test.ts` lines 5-30 (`undo` and `pass`
arrays). Re-sort under R2: `git restore --staged a.txt`, `git stash pop`, `git reset HEAD~1` are undo there but must
pass now. Full row inventory: RESEARCH lines 959-1075 (U, P, S, K, W, B, C, F).

**Table-test form:** the repo uses `muirTestEach` from `@muirjs/madrox-node-test` (`tools/evals/check-names.test.ts`
lines 286-297):
```typescript
muirTestEach([
  ['trigger-lz-red', 'trigger-tddux-red'],
  ...
])('currentName maps %s to %s and oldName maps it back; ...', (old, current) => {
  assert.deepEqual([...], [...]);
});
```
Caveat: a test in `plugins/tddux/hooks/` or `.claude/mods/...` resolves packages from its own folder upward, and only
`tools/evals/node_modules` has the Muir package (inferred; not checked -- node_modules is off limits). Two choices for
the planner: (a) plain `for (const row of rows) { test(\`...${row.command}\`, () => {...}); }` with only `node:*`
imports, or (b) run the tests with `tools/evals` as the resolution root. (a) needs nothing new. Tests may import
`node:*`; the modules under test may not.

---

### `plugins/tddux/hooks/step-window.ts` (+ test)

**Analog:** RESEARCH Pattern 2, lines 529-567 (types, `idle`, `isDoingSkill`, `isChecked`, `stepAfter` rules). The spike's
module-level `let armed` (register.ts line 20) is the behaviour it replaces. Discriminated union, no `enum` (erasable).
Rows W: RESEARCH line 1032.

---

### `.claude/mods/.claude-plugin/marketplace.json`

**Analog:** `.claude-plugin/marketplace.json`:
```json
{
  "$schema": "https://anthropic.com/claude-code/marketplace.schema.json",
  "name": "tddux",
  "description": "...",
  "owner": {
    "name": "Lars Gyrup Brink Nielsen",
    "email": "larsbrinknielsen@gmail.com"
  },
  "plugins": [
    { "name": "tddux", "displayName": "TDDux", "source": "./plugins/tddux", "description": "...", "category": "development" }
  ],
  ...
}
```
Change: `"name": "tddux-dev"` (never `tddux`, Phase 38 Pitfall 5), one entry
`{ "name": "oracle-firewall", "source": "./oracle-firewall", "description": "..." }`, no `renames`, no `version`.

### `.claude/mods/oracle-firewall/.claude-plugin/plugin.json`

**Analog:** `plugins/tddux/.claude-plugin/plugin.json` -- keep `name`, `version`, `description`, `author` (gmail only),
`license`; drop `keywords`, `homepage`, `displayName`. No `engines` field (RESEARCH lines 423-427).

---

### `.claude/mods/oracle-firewall/hooks/register.ts`

**Analog:** spike `register.ts` lines 88-104 (`tool.call` with `.catch`). Two registrations, guard first, scrub second
(RESEARCH lines 636-651). Guard `.catch` (RESEARCH lines 832-844):
```typescript
// on('tool.call', guardHook).catch(($, e, next) => {
//   if (next.called) {
//     return next(e);
//   }
//
//   return namesStore(JSON.stringify(e)) ? { deny: guardFailedText } : next(e);
// });
```
Caller lookup: `$.agent.list()` by `e.agentId`; absent id, unlisted id, empty or thrown list -> non-oracle (D-13).
Log switch: `$.env.get('ORACLE_FIREWALL_LOG_DIR')`; log tool, loop, caller type, verdict, a `namesStore` boolean --
never command text (Pitfall 7).

### `store-path.ts`, `read-ban.ts`, `scrub.ts` (+ tests)

No repo analog. Follow the `is-main.ts` pure-module shape above. Content from RESEARCH: store pattern
`/(?<![A-Za-z0-9_-])\.oracle(?![A-Za-z0-9_-])/i` and judged fields (lines 607-622); scrub rules (lines 624-637) and
the Glob excerpt (lines 848-861). Test rows B, C, F (lines 1044-1075). Test fixtures must use a made-up canary, never
store content.

---

### `.claude/settings.json` (new)

**Analog:** `D:/tmp/slim-claude-p/guard-spike-38/repo-market/.claude/settings.json` (whole file):
```json
{
  "extraKnownMarketplaces": {
    "guard-spike-38": { "source": { "source": "directory", "path": ".claude/mods" } }
  },
  "enabledPlugins": { "tddux-spike@guard-spike-38": true }
}
```
Rename to `tddux-dev` and `oracle-firewall@tddux-dev` (D-16; target at RESEARCH lines 462-469).

---

### `tools/evals/tsconfig.guards.json` (Wave 0)

**Analog:** `tools/evals/tsconfig.json` -- copy `compilerOptions` whole (strict, `erasableSyntaxOnly`,
`verbatimModuleSyntax`, `exactOptionalPropertyTypes`, `noUncheckedIndexedAccess`, `allowImportingTsExtensions`,
`noEmit`, `types: ["node"]`). Change only `include` to the five pure modules and their tests under
`../../plugins/tddux/hooks/` and `../../.claude/mods/oracle-firewall/hooks/`, and exclude both `register.ts` (they
import `claude-code`, which no committed file declares; RESEARCH lines 1152-1155). Type-check `register.ts` locally
against `D:/tmp/slim-claude-p/guard-spike-38/types/claude-code.d.ts` with the spike's `tsconfig.json`
(`"include": ["plugin/hooks/**/*.ts", "types/**/*.d.ts"]`, `"types": []`, `"lib": ["es2023"]` -- no DOM, no Node).
Note: if the guard tests are listed in `tools/evals/package.json` `scripts.check`, `stryker.base.ts` lines 8-10 pick
them up as test files automatically (it parses `\S+\.test\.ts` from that script).

---

### `.github/workflows/evals-check.yml`

**Analog:** itself, `check` job steps:
```yaml
      - run: npm ci --ignore-scripts --prefix tools/evals
      - run: npm --prefix tools/evals run check
```
Add the guard step after these (or fold the guard tests into `scripts.check`, which needs no workflow step). Add
`.claude/mods/**` and `.claude/settings.json` to `on.push.paths`. `tools/evals/identity.test.ts` lines 34-60 check
every workflow: top-level `permissions:\n  contents: read`, pinned `uses` SHAs, `persist-credentials: false`,
`--ignore-scripts` on every npm install. A new `run:` line that installs nothing passes as is.

### `.github/workflows/evals-mutation.yml` + guard Stryker config

**Analog:** `tools/evals/stryker.config.ts` (whole file):
```typescript
import { muirProteusJsMutators } from '@muirjs/proteus-js';
import { muirProteusNodeMutators } from '@muirjs/proteus-node';
import { base } from './stryker.base.ts';

await muirProteusNodeMutators({ extended: true, experimental: true });
await muirProteusJsMutators({ extended: true, experimental: true });

export default {
  ...base,
  mutate: ['*.ts', '!*.test.ts', '!*.fixtures.ts', '!stubs.ts', '!stryker*.ts'],
  incrementalFile: 'reports/stryker-incremental/src.json',
  htmlReporter: { fileName: 'reports/mutation/src.html' },
  jsonReporter: { fileName: 'reports/mutation/src.json' },
};
```
`base` (`stryker.base.ts`) pins `testRunner: 'muir-siryn-node-test'`, `thresholds` 100/100/100, `tempDirName:
'../../.stryker-tmp'`. A guard config sets `mutate` to the five pure modules (paths relative to `tools/evals`), its own
report names, and `tsconfigFile: 'tsconfig.guards.json'`. Matrix row form (`evals-mutation.yml:75`):
```yaml
          - { config: src, shard: a, mutate: run-set.ts, seen: ':(exclude)tools/evals/run-set.ts' }
```
`tools/evals/mutation-rows.test.ts` lines 22-75 read each config's `mutate:` line as text and require every mutated
file to sit in exactly one matrix row -- a new config needs its rows, and that test may need the new config name added.
`stryker-base.test.ts` and `copies.test.ts` guard drift of `stryker.base.ts` against two workspace copies: do not edit
`stryker.base.ts` itself.

---

### `README.md` and `AGENTS.md`

- `README.md` lines 114-115: "These undos reverse edits by hand, never through git; that is an instruction the skills
  follow, not a guard the plugin enforces." R11 replaces the second clause; add the known-miss list (D-09, Pitfall 9,
  Q5 `stash drop`/`clear`) and the "mod engine off" note (D-05).
- `AGENTS.md`: new `## ...` section after line 75's milestone section, matching its style (short paragraphs, Lars
  quotes with dates). Content per D-17 and D-20; mention `git commit -F <file>` for messages naming the store
  (Pitfall 4).

---

### Probe harness `D:/tmp/slim-claude-p/guard-40/`

**Analog:** `D:/tmp/slim-claude-p/guard-spike-38/` -- copy `run-spike.ts`, `readout.ts`, `user-state.ts`,
`slot-guard.ps1`, `tsconfig.json`; changes listed at RESEARCH lines 882-899 (`runDir`, `hardStopUsd`,
`sessionReserveUsd`, `--max-budget-usd`, log-dir env var). Probe plugin: copy the spike `plugin/` layout with
`hooks/` taken byte-for-byte from `plugins/tddux/hooks/` at the commit under test.

## Shared Patterns

### Thin register, pure decisions
**Source:** RESEARCH Pattern 1; spike `register.ts`. **Apply to:** both `register.ts` files. Every branch that matters
lives in a module with no `$` and no `node:*`; `register.ts` only maps events to calls and returns `{ deny }`,
`next(e)` or the exact `ran`.

### Hook return discipline
Every hook ends `return next(e);` with a blank line before it (spike lines 69, 75, 85, 103, 114, 121). Gating hooks get
`.catch` with an `if (next.called) { return next(e); }` first.

### Event log
**Source:** spike `register.ts` lines 23-33. **Apply to:** both mods, behind an env var read with a string literal.

### TypeScript rules check
Spike files break Lars's rules in places: `skill-hook-spike/plugin/scripts/guard.ts` line 59 (`as` cast) and
unchecked `tokens[i]` indexing; `guard-spike-38/undo-forms.ts` uses `node:*` and `process` (fine for a harness, never
for a hooks module). Copy shapes, not those lines.

## No Analog Found

| File | Role | Data Flow | Reason |
|------|------|-----------|--------|
| `.claude/mods/oracle-firewall/hooks/read-ban.ts` | utility | request-response | No caller-identity rule exists in this repo; use RESEARCH Pattern 4 |
| `.claude/mods/oracle-firewall/hooks/scrub.ts` | utility | transform | No result-rewriting code exists; use RESEARCH Pattern 5 and the Glob excerpt |

## Metadata

**Analog search scope:** `tools/evals/`, `.github/workflows/`, `.claude-plugin/`, `plugins/tddux/.claude-plugin/`,
`README.md`, `AGENTS.md`, `D:/tmp/slim-claude-p/guard-spike-38/`, `D:/tmp/slim-claude-p/skill-hook-spike/plugin/scripts/`
**Files scanned:** about 20
**Pattern extraction date:** 2026-12-21

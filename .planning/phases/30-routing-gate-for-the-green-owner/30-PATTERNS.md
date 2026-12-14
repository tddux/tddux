# Phase 30: Routing gate for the green owner - Pattern Map

**Mapped:** 2026-12-14
**Files analyzed:** 14 new or modified
**Analogs found:** 13 / 14 (all analogs git-tracked; `routing-gate/*` confirmed by `git ls-files`)

Paths: `W` = `.claude/skills/tddux-red-workspace/tools`, `H` = `.claude/skills/tddux-refactor-workspace/tools`, `E` = `tools/evals`.
Line numbers are from the files read this session. Comments in new source must carry no planning ids (`IR-13`, `D-06`,
`Phase 31`): `workspace-layout.test.ts` fails on them. Style: blank line around control flow, braces always, no `as`
except `as const`, no `!`, no `any`.

## File Classification

| New/Modified File | Role | Data Flow | Closest Analog | Match |
|-------------------|------|-----------|----------------|-------|
| `E/step-skills.ts` (new) + `step-skills.test.ts` | utility (folder reader, exemption map) | file-I/O + transform | `E/is-main.ts` (node-builtins-only shared module) and `W/routing-gate/context.ts` `pluginMarkdownFiles` (folder listing) | role-match |
| `W/routing-gate/handoffs.ts` (modify) + test | rule | transform (text -> rows) | itself (`nextSkill`, `handoffFloor`, `forwardHandoffs`) | exact |
| `W/routing-gate/coverage.ts` (new: reverse check, role ledger, token collisions) + test | rule | transform | `W/routing-gate/drift.ts` (`omits`, `registryProblems`, `classOwner`) | exact |
| `W/routing-gate/skill-list.ts` (new) + test | rule | transform | `W/routing-gate/handoffs.ts` (per-skill rows) | role-match |
| `W/routing-gate/context.ts` (modify: `GateInputs` folder field, `readContext`) | reader | file-I/O | itself (`pluginMarkdownFiles`, `markdown` field) | exact |
| `W/check-rgr-routing.ts` (modify: join rows) | entry | CLI | itself | exact |
| `W/evasions/shape.ts`, `run.ts` (folder-op kind) | utility | file-I/O | `applyMutation` in `run.ts:57-79` | exact |
| `W/evasions/attack-entries.ts` (+ new entries file if over 500 lines) + 3 pinned tests | test data | table | M11/M11b/M11c entries, `attack-entries.ts:262-300` | exact |
| `E/check-skills.ts` (modify: folder comparison) + test | checker | file-I/O | itself (`doingSkills` line 72-76, `coachSkill` line 34) | exact |
| `H/check-hygiene.ts` (modify: lift list, compare, scopeFloor) + test | checker | file-I/O | itself (lines 26, 58) | exact |
| `E/guard-controls.test.ts`, `H/check-hygiene.test.ts` `stageScript` (copy line) | test | file-I/O | their existing `is-main.ts` copy lines | exact |
| `.github/workflows/evals-mutation.yml` shard i `seen`; `workspace-mutation.yml` push paths | config | n/a | `is-main.ts` / `package.json` entries in the same lists | exact |
| workspace and refactor `package.json` `check` script | config | n/a | existing explicit test lists | exact |
| cycle log under the phase folder | doc | n/a | none searched | none |

## Pattern Assignments

### `E/step-skills.ts` (utility, file-I/O)

**Analog:** `E/is-main.ts`: single-purpose, `node:` builtins only (the Workspace CI job installs no `tools/evals` deps;
never import zod or `check-skills.ts`). `E` uses single quotes, `W` uses double quotes: follow the folder.

```typescript
// E/is-main.ts (whole-file style)
export function isMain(main: unknown, file: string): boolean {
  if (typeof main !== 'boolean') {
    throw new Error(`${file} needs Node.js >= 22.18.0 (import.meta.main)`);
  }

  return main;
}
```

Shape (RESEARCH Code Examples): `stepSkillExemptions: ReadonlyMap<string,string>` with the one key `tddux-coach`,
`skillFolders(root)` (readdirSync withFileTypes + existsSync `SKILL.md`, sorted, `[]` on read failure, fail-closed),
`listGaps(list, folders, exempt)` returning `{ missing, extra }`, order-free.

**Fail-closed listing analog:** `W/routing-gate/context.ts` `pluginMarkdownFiles` (starts ~line 80): try/catch returning
none when the folder cannot be listed.

**Import paths:** from `W/routing-gate/context.ts`: `../../../../../tools/evals/step-skills.ts`; from
`H/check-hygiene.ts`: `../../../../tools/evals/step-skills.ts`. Keep the import out of `W/lib` (it breaks the
`check-variants.test.ts` staged copy).

### `W/routing-gate/handoffs.ts` (rule, transform)

**Analog:** itself. Replace `nextSkill` (lines 11-15) with `allowedEdges`; keep `handoffFloor`, add `handbackFloor`.

**Core row pattern** (lines 40-54); keep the label `[cls-01] forward handoff -- <skill>` exactly (M11/M11b `expect` it):
```typescript
export function forwardHandoffs(context: GateContext): ReportLine[] {
  return [
    text("[cls-01] forward handoff -- each skill hands forward to the next skill in the loop"),
    ...skillNames.map((skill) => {
      const expected = nextSkill[skill];
      const floor = handoffFloor[skill];
      const found = forwardHandoffsIn(textOf(context, skillFile(skill)));
      const wrong = found.filter((slug) => slug !== expected);

      return row(wrong.length === 0 && found.length >= floor, `[cls-01] forward handoff -- ${skill}`, handoffDetail(found, wrong, expected, floor));
    }),
    text(""),
  ];
}
```
**Reader pattern** (line 25): `const forwardHandoffRe = /\bhands? (?:off )?forward to (tddux-[a-z]+)/gi;` read as
`[...flatten(text).matchAll(re)].map((m) => String(m[1]).toLowerCase())`. Add
`/\bhands? (?:it )?back to (tddux-[a-z]+)/gi` the same way, with a new row label `[cls-01] hand-back -- <skill>`.
An edge is allowed when `{from: skill, to: slug, kind}` is in `allowedEdges`. Floors: forward red 1 / tpp 0 /
refactor 0; hand-back red 0 / tpp 1 / refactor 0. Never widen the forward regex to "hand off to". The test pins
`nextSkill` at `handoffs.test.ts:21`: rewrite it.

### `W/routing-gate/coverage.ts` (rule, transform): reverse check, role ledger, token collisions

**Analog:** `W/routing-gate/drift.ts`.

**Imports** (lines 4-10): `covers` from `../lib/routing/case-routing.ts`, `destinationsIn` from `../lib/routing/destinations.ts`,
`sentenceChunks` from `../lib/routing/regions.ts`, `{ type ReportLine, row, text }` from `../lib/report.ts`,
`{ type GateContext, parsedOf }` from `./context.ts`; `askClasses`, `omits`, `sourceSurface` from `./drift.ts`.

**Ledger pattern** (drift.ts:50-58): a `ReadonlyMap<string, readonly string[]>` keyed by surface id, measured on the
shipped text; a Map, not an object, so a prototype key cannot read as a list. Role-sentence ledger = 9 sentence prefixes
over red-narrative (2), refactor-narrative (2), tpp-narrative (2), laws-classify (3); see RESEARCH Finding 1 table. A
prefix matching no sentence FAILs ("stale role sentence").

**Parameterised validator pattern** (drift.ts ~63-71): `registryProblems(classes, omissions)` takes the registry as a
parameter, so token-in-token check (a) is testable over a fixture registry. Do the same for the collision check.

**Core reading pattern** (drift.ts ~86-96 `classOwner`): read parsed branches, never raw sections:
```typescript
const sentences = parsedOf(context, surface).branches.flatMap((branch) => sentenceChunks(branch.conditionText));
const uncovered = sentences.filter(({ text }) => destinationsIn(text).length > 0 && !askClasses.some((askClass) => covers({ conditionText: text }, askClass)));
```
Surfaces: `[...omits.keys(), sourceSurface]`. The FAIL row names the surface and the first words of each uncovered
sentence. Collision (b): case-insensitive, flattened seam sentences; only the multi-token `shape` class can fire it.
If adding this to `drift.ts` (232 lines) would approach 500, keep a separate file.

### `W/routing-gate/skill-list.ts` (rule, transform)

**Analog:** `handoffs.ts` row style (`row(ok, label, detail)`, `text("")` trailer). Compare `skillNames` (literal at
`W/lib/routing/surfaces.ts:5`: `["tddux-red","tddux-tpp","tddux-refactor"] as const`) with the folder list on
`GateContext` via `listGaps` and the exemption set. FAIL on missing, on extra, and on an empty or unreadable list.

### `W/routing-gate/context.ts` (reader)

**Analog:** itself. `GateInputs` (lines 14-30) gains a required folder-list field; update all 17 `buildContext` callers
in one unit. `readContext` reads from `repoRoot`, so `RGR_ROUTING_ROOT` copies work. `buildContext` (~line 57)
destructures every field explicitly: add the new field there and in the returned object.

### `W/evasions/shape.ts` + `run.ts` (folder-op entry kind)

**Analog:** `run.ts:57-79` `applyMutation`: sha256 before, rule 1 (did it land), run in `try`, restore in `finally`,
rule 2 (verify restore):
```typescript
const mutated = original.replace(entry.find, entry.repl);
if (mutated === original) { return { landed: false }; }   // RULE 1
try { writeFileSync(target, mutated); result = runGate(); }
finally { writeFileSync(target, original); }              // RULE 2
return { landed: true, result, restored: sha(target) === before };
```
The folder-op kind copies or renames `plugins/tddux/skills/<name>` inside `copyRoot`, undoes in `finally`, verifies by
sorted folder listing. Confine paths to the copy root: reject `..` and absolute at parse time, as `parseEntry`
(`shape.ts:75-118`) rejects bad fields. The `Mutation` interface is `shape.ts:14-20` (`find`/`repl` required today).

### `W/evasions/attack-entries.ts` (test data)

**Analog:** M11/M11b (`attack-entries.ts` ~275-295):
```typescript
{
  id: "M11",
  tracker: "closed",
  what: "flip a hand-off destination in a LATER numbered step of a router surface",
  claim: "numbered items 2..N carry routing that nothing asserts",
  file: red,
  find: "6. Hand off forward to tddux-tpp.",
  repl: "6. Hand off forward to tddux-refactor.",
  verdict: "caught",
  expect: "forward handoff -- tddux-red",
},
```
Ceiling entries carry a `ceiling:` text and a `// Stryker disable next-line StringLiteral:` comment above `claim`
(lines 262-272). Use the measured anchors in RESEARCH Finding 3 (each leaves today's gate GREEN). Each new entry
touches three places: the table, `attack-entries.test.ts` (ordered id list and ceiling list), and
`check-rgr-routing.evasions.test.ts` (hand-written `expected` table, `--list` totals `47 entries -- 40 caught, 0 open,
7 ceiling.`, `failures: 40`). The file is 384 lines: past 500, add a new entries file with its test and register it at
`check-rgr-routing.evasions.ts:52`. Pick `expect` labels unique to the new rows.

### `E/check-skills.ts` and `H/check-hygiene.ts` (checkers)

**Analogs:** themselves. `check-skills.ts`: keep `coachSkill = 'tddux-coach'` (line 34) literal and add a test tying it
to the exemption map's only key; add the `doingSkills` (lines 72-76) vs folders comparison when `only === undefined`
(tests that drop a folder already pass an `only` filter). `check-hygiene.ts`: lift the inline list at line 58
(`['tddux-refactor','tddux-tpp','tddux-red']`) to an exported const, compare it with `skillFolders(repoRoot)` (coach
joins: four trees); raise `scopeFloor` (line 26) from 199/196 to 200/197 (measured; `wide - verbatim === 3` still holds).

### Staged-copy tests and CI config (modify)

- `E/guard-controls.test.ts:44-47`: add a copy line for `step-skills.ts` beside the `is-main.ts` copy.
- `H/check-hygiene.test.ts:38-49` `stageScript`: the same copy line.
- `.github/workflows/evals-mutation.yml:83-91` shard i `seen`: add `:(exclude)tools/evals/step-skills.ts` (else
  `mutation-rows.test.ts` fails with `row i: seen lacks step-skills.ts`).
- `.github/workflows/workspace-mutation.yml:5-14` push paths: add `'tools/evals/step-skills.ts'` beside `is-main.ts`.
- Every new `*.test.ts` goes into the owning `package.json` `check` script (Stryker reads the same list).

## Shared Patterns

### Report rows
**Source:** `W/lib/report.ts` (`row(pass, label, detail)`, `text(line)`). Every rule returns `ReportLine[]` ending with
`text("")`. Tests assert rows, not stdout.

### Pure rule over context, IO only in `readContext`
**Source:** `W/routing-gate/context.ts`. Tests build contexts with `buildContext(...)` or `editSurface(...)` /
`wordsPattern` from `context-edits.ts` (they fail when the edit lands nowhere).

### Measured floors fail one way, stale ledger entries fail the other
**Source:** `handoffFloor` (`handoffs.ts:19-23`), `omits` (`drift.ts:50-58`), `scopeFloor` (`check-hygiene.ts:26`).
Floors only stay or rise (SPEC prohibition on loosening).

### Reading utilities (do not hand-roll)
`sentenceChunks` (`lib/routing/regions.ts:134-142`), `flatten` (`regions.ts:10`), `destinationsIn`
(`destinations.ts:63-71`), `covers` (`case-routing.ts:30-34`).

### Gate green first
The evasion suite refuses to run unless the baseline gate is GREEN, so each new rule must pass the shipped 0.1.1 tree
(no change under `plugins/tddux/`; a colliding token is fixed in `askClasses`, never in shipped text).

## No Analog Found

| File | Role | Data Flow | Reason |
|------|------|-----------|--------|
| Folder-op evasion entry kind | utility | file-I/O | Suite only does a one-file `String.replace` today; model it on `applyMutation` rules 1 and 2, the operation itself is new |
| Cycle log under the phase folder | doc | n/a | Not searched; copy an earlier phase's cycle-log format if one exists |

## Metadata

**Analog search scope:** `W/routing-gate`, `W/evasions`, `W/lib/routing`, `E/check-skills.ts`, `H/check-hygiene.ts`, workflow files (via RESEARCH citations).
**Files read directly:** handoffs.ts, drift.ts (1-120), context.ts (1-80), is-main.ts, check-hygiene.ts (25-100), check-skills.ts (28-80), shape.ts (1-40), attack-entries.ts (262-300), run.ts (50-80). Workflow, `package.json` and staged-copy test lines come from RESEARCH Finding 8 (not re-read).
**Pattern extraction date:** 2026-12-14

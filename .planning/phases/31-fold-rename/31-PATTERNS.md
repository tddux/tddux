# Phase 31: Fold rename - Pattern Map

**Mapped:** 2026-12-14
**Files analyzed:** 8 new or changed-code files (the mechanical slug swap of ~600 live files is covered by 31-RESEARCH.md Finding 1 and "Do not respell")
**Analogs found:** 8 / 8

All analog paths below were checked as git-tracked (`git ls-files` for names.ts, apply-suites.test.ts, CHANGELOG.md, v2-smoke-28/run-set.json; the rest sit in tracked `tools/evals/`).

## File Classification

| New/Modified File | Role | Data Flow | Closest Analog | Match Quality |
|-------------------|------|-----------|----------------|---------------|
| `tools/evals/names.ts` (generation list, D-17) | utility | transform | itself (today's table, lines 1-28) | exact (rewrite in place) |
| `tools/evals/run-set.ts` (`isOld`, `recordedOld`, `planRuns` spell, lines 200-223) | service | transform | itself | exact |
| `tools/evals/check-names.test.ts` (round-trip legs, line 280 table assert) | test | transform | its own `muirTestEach` legs, lines 280-315 | exact |
| `tools/evals/run-set.test.ts`, `aggregate-old-runs.test.ts` (old-era legs) | test | request-response | `aggregate-old-runs.test.ts` lines 1-60 (temp repo + `oldSkill`) | exact |
| `tools/evals/<parity>.ts` (name it `parity-0-1-1.ts`) | utility, CLI | file-I/O + git read | `tools/evals/check-skills.ts` (CLI tail 541-562) + `stage.ts` `git` | role-match |
| `tools/evals/<parity>.test.ts` | test | file-I/O, temp git repo | `tools/evals/port-cases.test.ts` lines 1-45 | exact |
| `tools/evals/apply-suites.test.ts` (re-pin, D-21) | test | file-I/O (hash) | itself, lines 14-43, 62-90 | exact |
| `evals/results/<run set>/run-set.json` (EVAL-03, D-22) | config (data) | batch | `evals/results/leaf-read-23.1.2/run-set.json`, `v2-smoke-28/run-set.json` | exact |
| `CHANGELOG.md` Unreleased entry | doc | n/a | `[tddux@0.1.1]` and `[tddux@0.1.0]` entries, lines 8-60 | exact |

## Pattern Assignments

### `tools/evals/names.ts` (utility, transform) - generation list (D-17)

**Analog:** itself. Today (lines 3-28): one table, one `replaceAll` pass, `toOld` inverted from the same table.

```typescript
export const renamedSkills: Readonly<Record<string, string>> = {
  'lz-red': 'tddux-red',
  'lz-tpp': 'tddux-tpp',
  'lz-refactor': 'tddux-refactor',
  'lz-tdd-coach': 'tddux-coach',
};

function respell(name: string, table: ReadonlyMap<string, string>): string {
  const tokens = new RegExp(`(?<=^|-)(?:${[...table.keys()].join('|')})(?=-|$)`, 'g');

  return name.replaceAll(tokens, (token) => table.get(token) ?? token);
}
const toCurrent = new Map(Object.entries(renamedSkills));
const toOld = new Map(Object.entries(renamedSkills).map(([old, current]) => [current, old]));
export function currentName(name: string): string { return respell(name, toCurrent); }
export function oldName(name: string): string { return respell(name, toOld); }
```

Change: keep `respell` unchanged; replace the single table by the generation list from 31-RESEARCH.md Finding 4 (`renames[0]` = lz -> tddux-*, `renames[1]` = `{ 'tddux-tpp': 'tddux-green' }`). `currentName` applies each generation forward in order. `oldName` stays exported with the same signature but needs the generation argument or a sibling (`spelledAt(name, g)`) because `recordedOld` in run-set.ts must pick one generation per run set (the minimum over suite, case and run-folder names). Keep the repo-only header comment and keep `renamedSkills` exported (callers `oldSkill()` in `aggregate-old-runs.test.ts:21-23`, `run-set.test.ts:179` read it with `find`) or move those three readers to the new export in the same commit.

### `tools/evals/run-set.ts` (service, transform) - generation of a run set

**Analog:** itself, lines 200-223 (copied above in the research; the current shape):

```typescript
function isOld(name: string): boolean { return currentName(name) !== name; }
function recordedOld(runSet: RunSet): boolean { /* suite/case names + run-folder names under dir/arm/model */ }
// planRuns:
const spell = recordedOld(runSet) ? oldName : (name: string): string => name;
const suite = findSuite(roots, currentName(select.suite));
const all = listCases(suite).map((caseInfo) => ({ caseInfo, recorded: { suite: select.suite, case: spell(caseInfo.name) } }));
const unknown = (select.cases ?? []).filter((name) => !all.some(({ recorded }) => recorded.case === name));
if (unknown.length > 0) { throw new Error(`${runSet.name}: suite ${select.suite} has no case ${unknown.join(', ')}`); }
```

Change: `recordedOld` (yes/no) becomes `recordedGeneration(runSet): number` using the same three name sources (listed suites/cases and `readdirSync` of run folders); `spell` becomes `(n) => spelledAt(n, generation)`. Keep `findSuite(roots, currentName(...))` so `assertName` still runs on the mapped name (Security Domain row V5). Keep the loud `unknown` throw.

### `tools/evals/check-names.test.ts` and old-run tests (test)

**Analog:** its own legs, lines 280-315. Pattern to copy: `muirTestEach` table + `assert.deepEqual`.

```typescript
test('the alias table maps the three step skills and the coach to their tddux names', () => {
  assert.deepEqual(renamedSkills, { 'lz-red': 'tddux-red', 'lz-tpp': 'tddux-tpp', 'lz-refactor': 'tddux-refactor', 'lz-tdd-coach': 'tddux-coach' });
});
muirTestEach([
  ['trigger-lz-tpp-14', 'trigger-tddux-tpp-14'],
  ['advice-only-lz-tpp', 'advice-only-tddux-tpp'],
  ['lz-red-lz-tpp-lz-refactor', 'tddux-red-tddux-tpp-tddux-refactor'],
])('currentName maps %s to %s and oldName maps it back; each leaves the other spelling alone', (old, current) => {
  assert.deepEqual([currentName(old), oldName(current), currentName(current), oldName(old)], [current, old, current, old]);
});
```

Change: line 280 assert becomes the exact generation list; the round-trip table gets one row per era, and `currentName` now yields `tddux-green` (e.g. `['trigger-lz-tpp-14', 'trigger-tddux-green-14']`). Add legs from D-17: a name recorded in `rename-23.2` / `v2-smoke-28` (generation 1: `trigger-tddux-tpp-01` -> `trigger-tddux-green-01` and back at generation 1 only) and an lz-era name (`doing-lz-tpp-01`), plus "leaves X as it is" rows like `tddux-greenx`, `xtddux-tpp`. `eval.test.ts:490-491` already spells old names on purpose via `oldName('advice-only-tddux-tpp')`; update its expected strings, do not respell its inputs.

For a planned-run leg, copy the temp-repo setup of `aggregate-old-runs.test.ts` lines 1-60 (the `mkdtempSync(join(tmpdir(), 'tddux-evals-...-'))`, `oldSkill()` reading the alias table so no test spells an old name, `writePlannedResult`) and add a second old-era case planned through `planRuns`.

### `tools/evals/<parity>.test.ts` (test, temp git repo fixtures)

**Analog:** `tools/evals/port-cases.test.ts` lines 1-45 (verified).

```typescript
const root = mkdtempSync(join(tmpdir(), 'tddux-evals-port-')).replaceAll('\\', '/');
after(() => rmSync(root, { recursive: true, force: true }));

function put(path: string, text: string): void { mkdirSync(join(path, '..'), { recursive: true }); writeFileSync(path, text); }
function git(repo: string, args: readonly string[]): string {
  const result = spawnSync('git', ['-C', repo, ...args], { encoding: 'utf8', windowsHide: true });
  if (result.status !== 0) { throw new Error(result.stderr); }
  return result.stdout.trim();
}
function commitAll(repo: string): string {
  git(repo, ['add', '-A']);
  git(repo, ['-c', 'user.name=tddux-eval', '-c', 'user.email=larsbrinknielsen@gmail.com', 'commit', '-q', '--allow-empty', '-m', 'x']);
  return git(repo, ['rev-parse', '--short=7', 'HEAD']);
}
```

Copy this fixture block as is (gmail is the only email, per hygiene). In the repo fixture, `git tag tddux@0.1.1` after the first commit, then write a `plugins/tddux/skills/tddux-green/...` tree in the working directory. Cases to cover (D-10): identical after the `tddux-tpp` -> `tddux-green` token map; difference inside the allowed `SKILL.md` description region (lines 3-16 old) passes; difference on any other line fails with `<file>:<line>: 0.1.1 "<old>", now "<new>"`; missing file and extra file each fail by name; CRLF old text normalized. Tests run on fixtures only, so they stay green after 31.1.

### `tools/evals/<parity>.ts` (utility, CLI, git read)

**Analog:** `tools/evals/check-skills.ts` CLI tail (lines 541-562) for the shape, and `stage.ts` `git`/`gitIn` (lines 11-37) for reads.

```typescript
import { evalRepo } from './cases.ts';
import { isMain } from './is-main.ts';
import { git } from './stage.ts';

if (isMain(import.meta.main, import.meta.filename)) {
  const report = lint(evalRepo(process.env));
  if (report.problems.length > 0) {
    for (const problem of report.problems) { console.log(problem); }
    process.exitCode = 1;
  } else {
    console.log(`check-skills: OK - ${String(report.skills)} skills, ...`);
  }
}
```

Reads: `git(repo, ['ls-tree', '-r', '--name-only', 'tddux@0.1.1', '--', 'plugins/tddux/skills/tddux-tpp'])` and `git(repo, ['show', 'tddux@0.1.1:<path>'])`. Caveat: `git()` returns trimmed stdout, so a trailing-newline difference is invisible; use `gitIn(...).stdout` for file bytes. Export a pure `compareTrees(oldFiles, newFiles, normalization)` returning `problems: string[]` (the unit-tested part), keep the normalization table (`{ from: 'tddux-tpp', to: 'tddux-green' }` plus the allowed old-line range `SKILL.md 3-16`) as an exported constant, and exit 2 on usage like check-skills. Do NOT append to the `check` chain (D-10). Placement: add the `.test.ts` to the `check` test list in `tools/evals/package.json`, and add the script to a row's `seen` list in `.github/workflows/evals-mutation.yml` (e.g. lines 75-81 show the row shape `{ config: src, shard: x, mutate: a.ts, seen: ':(exclude)tools/evals/a.ts' }`); `mutation-rows.test.ts` fails if a `tools/evals/*.ts` is in no row.

### `tools/evals/apply-suites.test.ts` (test, re-pin D-21)

**Analog:** itself, lines 25-27 (pins), 37-39 (versions), 63-73 (`folderHash`).

```typescript
['apply-tddux-tpp', '18983f68...728c'],
['apply-tddux-tpp-invoke', '05ea64d6...4810'],
['apply-tddux-tpp-prior-red', '2d15c324...fabbf'],
...
['apply-tddux-tpp-v2', 'apply-tddux-tpp', `Edit(app/gilded-rose.ts) ${runnerRules}`],

function folderHash(suite: string): string {
  const hash = createHash('sha256');
  treeFiles(applyRoot, suite).forEach((path) => {
    hash.update(`${path.slice(suite.length + 1)}\0`);
    hash.update(readFileSync(`${applyRoot}/${path}`));
    hash.update('\0');
  });
  return hash.digest('hex');
}
```

Change: pin names become `apply-tddux-green`, `-invoke`, `-prior-red` with the NEW hashes (compute after the rename), and the `versions` rows use the new names. New test (the D-21 guard so the re-pin cannot hide a content change): a `folderHash` variant that maps `tddux-green` back to `tddux-tpp` in both the path and the bytes (`replaceAll`, bytes via `readFileSync(...).toString('utf8')`; the tree is LF per the `eol=lf` test at lines 55-60), then `assert.equal(mappedBackHash(suite), <the OLD pin sha above>)` through `muirTestEach` over the three old pins. Keep old hashes quoted as literals in the test. Note the hash path prefix is `path.slice(suite.length + 1)`, so the suite folder name itself is not hashed, but case-folder names inside are (they change, hence the map).

### `evals/results/<run set>/run-set.json` (EVAL-03, data, batch) - prepared only, never run

**Analog:** `evals/results/leaf-read-23.1.2/run-set.json` (cell shape, verified) and `v2-smoke-28/run-set.json` (v2 suite names, `ref` as 40 hex).

```json
{
  "cells": [
    {
      "arm": "fix-apply-lz-tpp",
      "ref": "1276444a7587151775f0c0f6c08196afcb743634",
      "models": { "claude-sonnet-5-5": 8, "claude-opus-5-5": 5 },
      "suites": [{ "suite": "apply-lz-tpp", "cases": ["apply-lz-tpp-conjured"] }]
    }
  ]
}
```

Change per D-22 / Finding 6: four cells (doing, doing-invoke, apply-v2, apply-v2-invoke) with `ref` = the Phase 31 commit (fill after the commit exists; the run set lands in its own commit afterward, so `ref` is the commit before it), `models` as above, suite and case names `doing-tddux-green` / `doing-tddux-green-01` etc. (copy exact ids from the renamed folders, A4 in research), and a `record` field carrying the 23.1.2 numbers (shape at `run-set.ts:39-49`; read it before writing). For Lars's baseline option, a second cell group with `ref` = `d8d0def58ac82b597258be25ebe037fc38acc7ab` (tddux@0.1.1) on the natural suites only. Commit command form (from research): `node tools/evals/eval.ts run evals/results/<set> --concurrency 3 --heavy-lock ... --lock-minutes 30 --lock-note "<part>"` then `aggregate`; list it, the 52 (or 52 + 26) run count and the 15 (or 20) USD stop maximum under Blocked on Lars. Add a unit leg that `planRuns` over the committed set yields the exact count (unmetered).

### `CHANGELOG.md` Unreleased entry (doc)

**Analog:** the `[tddux@0.1.1]` entry (lines 8-34) and the breaking-change wording of `[tddux@0.1.0]` (lines 36-40: "which changes every install and command, so this release raises the minor version"). No `## [Unreleased]` heading exists yet; insert it above line 8.

```markdown
## [tddux@0.1.1] - 2026-12-13

Pays down the debt tddux@0.1.0 left. ... Nothing is renamed and no command changes.

### Changed

- **Three more red-step asks route to `tddux-red`**: how to structure ... `tddux-tpp`, `tddux-refactor` and the shared cycle reference send these asks to `tddux-red` ...
```

Shape for the new entry: `## [Unreleased]`, a short lead stating the breaking change plainly (`/tddux:tddux-tpp` is removed; `/tddux:tddux-green` replaces it; the TPP procedure is unchanged; plugin manifest version stays until the release), then `### Changed` bullets with bold lead phrases (skill and command rename; the three step-skill descriptions; routing text naming `tddux-green`), no `### Added` unless something is added. Constraints from D-18: this is the only file allowed to name both `/tddux:tddux-tpp` and `/tddux:tddux-green`; run `node --test tools/evals/identity.test.ts` immediately, since it reads the CHANGELOG (released sections may name old skills; check whether the Unreleased section is treated as released, and if a guard rejects the old slug there, stop and record it rather than loosening the guard). Banned-words table and ASCII-only apply; released entries are untouched (D-01).

## Shared Patterns

### Test style in `tools/evals`
**Source:** `apply-suites.test.ts` lines 1-12, `check-names.test.ts` lines 280-315.
`node:test` + `node:assert/strict`, `muirTestEach` from `@muirjs/madrox-node-test` for tables (`%s` titles), blank lines around control flow, braces always, `import ... from './x.ts'` with explicit extension, ASCII only, LF files.

### Old names are read from the table, never spelled in tests
**Source:** `aggregate-old-runs.test.ts` lines 21-23 (`oldSkill(current)` reads `renamedSkills`). Exception: legs that spell old names on purpose (`check-names.test.ts`, `eval.test.ts:490-491`, `run-set.test.ts` old-run fixtures) keep their old inputs (31-RESEARCH.md "Do not respell").

### Git access
**Source:** `tools/evals/stage.ts` lines 11-37 (`gitIn`, `git`), and in tests the local `git`/`commitAll` pair from `port-cases.test.ts` lines 26-41. Commit identity in fixtures: `user.email=larsbrinknielsen@gmail.com` only.

### CLI entry
**Source:** `check-skills.ts` lines 541-562: `isMain(import.meta.main, import.meta.filename)`, exit 1 with one problem per line, exit 2 on usage, one `OK - ...` line on success.

### Generated suites are regenerated, never hand-edited
**Source:** `port-cases.test.ts:535` and `green-asks.test.ts:382` byte-compare the generator output with the committed folders; change `port-cases.ts` (`skills` line 16, tpp branch line 60) and `green-asks.ts` data, then `node tools/evals/port-cases.ts` / `node tools/evals/green-asks.ts`.

## No Analog Found

| File | Role | Data Flow | Reason |
|------|------|-----------|--------|
| Generation-list logic in `names.ts` (`generationOf`, `spelledAt`) | utility | transform | No multi-generation alias exists; the sketch is in 31-RESEARCH.md Finding 4 (probe `p31-names-gen-probe.ts` in the session scratchpad measured it) |
| Parity normalization table with allowed old-line ranges | utility | transform | Nothing in the repo diffs a release tag against the tree; build from Finding 5 |
| Scoped README exception (only if the planner takes Pitfall 1 (a); D-18 chose "READMEs name only current skills", so likely not needed) | test | n/a | Analog would be `check-names.ts` `isReadmeMigration`; skip under D-18 |

## Metadata

**Analog search scope:** `tools/evals/`, `evals/results/`, `CHANGELOG.md`, `.github/workflows/evals-mutation.yml`
**Files read:** names.ts, apply-suites.test.ts, run-set.ts (195-229), check-names.test.ts (270-315), aggregate-old-runs.test.ts (1-60), port-cases.test.ts (17-45), stage.ts (1-40), check-skills.ts (536-562), two run-set.json heads, CHANGELOG.md (1-80)
**Pattern extraction date:** 2026-12-14

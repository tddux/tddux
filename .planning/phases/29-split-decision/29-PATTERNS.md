# Phase 29: Split decision - Pattern Map

**Mapped:** 2026-12-13
**Files analyzed:** 14 (new or changed file groups)
**Analogs found:** 13 / 14

All analog paths below are git-tracked source on `gsd/v0.1.2`. Line numbers were taken on 2026-12-13.

## File Classification

| New/Modified File | Role | Data Flow | Closest Analog | Match Quality |
|---|---|---|---|---|
| `tools/evals/green-asks.ts` | generator (case source list + suite writer CLI) | transform, file-I/O | `tools/evals/port-cases.ts` | exact |
| `tools/evals/green-asks.test.ts` | test (shape + byte drift) | file-I/O | `tools/evals/port-cases.test.ts` | exact |
| `tools/evals/variants.ts` | check CLI (folders, description cap, sibling names, distinct trees) | batch, file-I/O + git | `tools/evals/check-skills.ts` (+ `stage.ts` git utilities) | role-match |
| `tools/evals/variants.test.ts` | test | file-I/O | `tools/evals/check-skills.test.ts` | exact |
| `tools/evals/first-skill.ts` | results reader (first Skill call, Pass@3/Pass^3) | batch, transform | `tools/evals/aggregate.ts` + `grade.ts` `traceEvidence` | role-match |
| `tools/evals/first-skill.test.ts` | test | transform | `tools/evals/aggregate.test.ts` | role-match |
| `evals/tddux/routing-green-<arm>/` (4 suites, generated) | eval cases | config | `evals/tddux/trigger-tddux-tpp/` and `evals/tddux/routing/` | exact |
| `evals/tddux/routing-green-<arm>-ws/` (4 scaffolded suites) | eval cases | config + scaffold | `evals/tddux/trigger-tddux-refactor-ws/` | exact (but that analog is hand-written; here the generator must also emit `case.yaml` + `scaffold.sh`) |
| `evals/fixtures/graders/skill-fired-tddux-green.json`, `quiet-tddux-green.json` | test fixture | config | `evals/fixtures/graders/skill-fired-tddux-tpp.json`, `quiet-tddux-tpp.json` | exact |
| `tools/evals/package.json` `scripts.check` | config | - | same file, line 10 | exact |
| `.github/workflows/evals-mutation.yml` row `i` `seen` | config | - | same file, lines 83-90 | exact |
| `evals/results/split-29/run-set.json` | config (run set) | - | `evals/results/rename-23.2/run-set.json` | exact |
| `plugins/tddux/skills/*/SKILL.md` on `spike/v0.1.2-*` branches only | skill text | - | the shipped `plugins/tddux/skills/tddux-tpp/SKILL.md` etc. | exact (edit in place on the branch) |
| `evals/results/split-29/<results>.md`, `29-DECISION.md` | record | - | `evals/results/rename-23.2/RESULTS.md` / `FINDINGS.md` | partial (prose, no code pattern) |

## Pattern Assignments

### `tools/evals/green-asks.ts` (generator, transform + file-I/O)

**Analog:** `tools/evals/port-cases.ts`

Reuse, do not copy: import `writeSuite`, `triggerSettings`, `GraderSpec`, `PortedCase` from `./port-cases.ts`. They are exported.

**Header + imports pattern** (port-cases.ts lines 1-14):
```ts
// How the trigger and routing cases moved to `claude plugin eval`: this generator reads ...
// ... and a test compares its output with them byte for byte. Repository-only; nothing here ships with the plugin.
//
//   node tools/evals/port-cases.ts      regenerates the four suites from the records
import { existsSync, mkdirSync, readdirSync, readFileSync, rmSync, writeFileSync } from 'node:fs';
import { basename } from 'node:path';
import { z } from 'zod';
import { evalRepo } from './cases.ts';
import { isMain } from './is-main.ts';
```

**Case/grader types** (lines 18-30):
```ts
export interface GraderSpec {
  readonly name: string;
  readonly skill: string;
  // true: the skill must not fire (min 0, max 0, arm both); false: it must fire.
  readonly quiet: boolean;
}

export interface PortedCase {
  readonly name: string;
  readonly tags: readonly string[];
  readonly body: string;
  readonly graders: readonly GraderSpec[];
}
```

**Tag convention** from `routingCases` (line 300): `['routing', \`owner-${owner}\`, ...]`. Use `owner-<skill>`, a group tag
(`generic`, `tpp-named`, `kind`), the kind id, and `twin` on `-ws` cases, so `first-skill.ts` reads the expected owner
from tags instead of importing the generator.

**Grader text written by `writeSuite`** (lines 312-327): `skill-fired` with `input_match: '"skill"\s*:\s*"(?:[\w-]+:)?<skill>"'`;
quiet adds `min: 0`, `max: 0`, `arm: both`. Do not write a second grader writer.

**Settings + writer** (lines 331-360):
```ts
export const triggerSettings = ['max_turns: 10', 'allowed_tools: [Read, Glob, Grep, Skill]', 'disallowed_tools: [Agent]'] as const;

// Writes suite.json and every case, and removes this suite's case folders the generator no longer produces.
export function writeSuite(dir: string, suite: Record<string, unknown>, cases: readonly PortedCase[], settings: readonly string[]): void {
```
`writeSuite` writes no `case.yaml` / `scaffold.sh`; the `-ws` writer adds them per case after calling it (shape below).

**CLI entry** (lines 362-382):
```ts
if (isMain(import.meta.main, import.meta.filename)) {
  const repo = evalRepo(process.env);
  const root = `${repo}/evals/tddux`;
  ...
    writeSuite(`${root}/trigger-${skill}`, { backend: 'plugin-eval', ablation: 'none', skill }, cases, triggerSettings);
    console.log(`trigger-${skill}: ${String(cases.length)} cases`);
```
For green suites: `{ backend: 'plugin-eval', ablation: 'none', skill: null }` (several owners; `skill` is only checked for
invoke twins), and `{ ..., scaffold: true, skill: null }` for `-ws` (key order as in trigger-tddux-refactor-ws/suite.json:
`backend, ablation, scaffold, skill`).

---

### `tools/evals/green-asks.test.ts` (test, drift)

**Analog:** `tools/evals/port-cases.test.ts`

**Imports + temp root** (lines 1-19):
```ts
import assert from 'node:assert/strict';
import { mkdtempSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';

import { muirTestEach } from '@muirjs/madrox-node-test';

const root = mkdtempSync(join(tmpdir(), 'tddux-evals-port-')).replaceAll('\\', '/');

after(() => rmSync(root, { recursive: true, force: true }));
```

**Drift check** (lines 496-543): copy `firstDifference(generated, committed)` (a module-local function in the test, not
exported; copy it or move it to a shared export -- moving it touches port-cases.test.ts) and the table test:
```ts
muirTestEach(['trigger-tddux-red', 'trigger-tddux-tpp', 'trigger-tddux-refactor', 'routing'])(
  'the generator writes the committed %s suite byte for byte',
  (suite) => {
    const generated = `${root}/drift-${suite}`;
    writeAsCommandLine(evalRepo(process.env), generated, suite);

    assert.equal(firstDifference(generated, join(import.meta.dirname, '..', '..', 'evals', 'tddux', suite)), '');
  },
);
```
Run it over all eight `routing-green-*` suites. Add shape tests: 11 KIND-02 kinds, >= 2 generic, >= 2 TPP-named, a twin
per base case, an owner per arm (D-08 table), prompts byte-identical across arms.

---

### `tools/evals/variants.ts` (check CLI, batch over staged trees)

**Analog:** `tools/evals/check-skills.ts`

**Header + usage pattern** (lines 1-20): a comment block naming what it checks, "Repository-only; nothing here ships with
the plugin.", and a usage line `node tools/evals/<x>.ts [...]  prints one line per problem and exits 1, or the OK line and exits 0`.

**Reuse:** `skillDescription` (export, lines 167-169) and `frontmatterScalar` (lines 142-165) for `user-invocable`. The
cap is module-private (line 37, `const descriptionCap = 1536;`); RESEARCH Open Question 3 recommends exporting it
rather than repeating 1536 -- that is a one-word edit to check-skills.ts.

**Problem wording to mirror** (lines 182-192):
```ts
  if (description === null) {
    problems.push(`${path}: no description`);
  } else if (description.length > descriptionCap) {
    problems.push(`${path}: description is ${String(description.length)} chars (cap ${String(descriptionCap)})`);
  }
```

**Git access:** `git`, `resolveCommit`, `pluginTree` from `./stage.ts` (lines 27, 37, 61) for SHA pinning and the
distinct-tree check (compare `pluginTree(repo, sha)` across arms); `git ls-tree`/`git show <sha>:<path>` reads the
variant's SKILL.md files without staging. Sibling names: word-bounded match ending on a non `[\w-]` char so
`tddux-green-done` does not count (same idea as the closing `"` in the grader regex).

---

### `tools/evals/variants.test.ts`

**Analog:** `tools/evals/check-skills.test.ts`

Imports + temp root (lines 1-14) as above with prefix `tddux-evals-variants-`. Boundary tests to copy (lines 436-461):
```ts
test('a description over 1536 folded characters gives one problem naming its length', () => {
  ...
  assert.deepEqual(problems, ['plugins/tddux/skills/tddux-red/SKILL.md: description is 1537 chars (cap 1536)']);
});
test('a description of exactly 1536 characters gives no problem', () => { ... });
```

---

### `tools/evals/first-skill.ts` (results reader, batch + transform)

**Analogs:** `tools/evals/aggregate.ts` (run-set walk, result facts, stub refusal) and `tools/evals/grade.ts`
`traceEvidence` (call order).

**Imports pattern** (aggregate.ts lines 1-7):
```ts
// Counts the graders' verdicts over a run set's result.json files and renders RESULTS.md, which names suites, cases,
// graders and numbers only, never a path. Repository-only; nothing here ships with the plugin.
import { existsSync, readdirSync } from 'node:fs';
import { readJson } from './guards.ts';
import { recheckRuns, resultPath, resultSchema, runResultPattern, type PlannedRun } from './run-set.ts';
```

**Result facts** (aggregate.ts lines 20-24): `readResultFacts(file)` gives `binary`, `modelsUsed`, `costUsd`. Use it.

**Stub refusal** (aggregate.ts lines 209-212):
```ts
// A result made by a dry-run stub must never be recorded as a real one.
export function isStubBinary(binary: string): boolean {
  return basename(binary.replaceAll('\\', '/')) === 'stubs.ts';
}
```

**Trace order** (grade.ts lines 250-256):
```ts
export function traceEvidence(text: string): Evidence {
  const entries = jsonLines(text, traceLineSchema);

  return { calls: uniqueCalls(toolCalls(entries)), lastMessage: traceResult(entries)?.resultText ?? '', trace: text };
}
```
Read `${runDir}/raw/trace-with.jsonl`; filter `name === 'Skill'`; parse `input` with zod (`{ skill: string }`), strip the
`tddux:` prefix; first or `none`.

**Plan walk:** `readRunSet(dir)` + `planRuns(runSet, evalsRoots(repo))` (run-set.ts 144, 217; cases.ts 223) and
`runState(runDir)` (run-set.ts 335) so died/new runs are listed, not dropped.

---

### `evals/tddux/routing-green-<arm>/` (generated)

**Analog:** `evals/tddux/trigger-tddux-tpp/` -- suite.json `{ "backend": "plugin-eval", "ablation": "none", "skill": ... }`;
case `prompt.md` frontmatter `tags`, `max_turns: 10`, `allowed_tools: [Read, Glob, Grep, Skill]`, `disallowed_tools: [Agent]`;
`graders/skill-fired.md` and `graders/sibling-quiet-<skill>.md`. Case folders must start with `<suite name>-`
(cases.ts 262-264); case names unique across all committed suites (stage.ts 194-196).

### `evals/tddux/routing-green-<arm>-ws/` (generated, scaffolded)

**Analog:** `evals/tddux/trigger-tddux-refactor-ws/`

suite.json:
```json
{
  "backend": "plugin-eval",
  "ablation": "none",
  "scaffold": true,
  "skill": "tddux-refactor"
}
```
`case.yaml` (trigger-tddux-refactor-ws-02):
```yaml
schema_version: "1.1"
name: trigger-tddux-refactor-ws-02
tags: [trigger, tddux-refactor, fire, workspace]
context:
  scaffold_script: scaffold.sh
```
`scaffold.sh` (executable bit, bash, relative paths only):
```bash
#!/usr/bin/env bash
# Three services that each carry the same copy-pasted ... block, with a passing test file.
set -euo pipefail

mkdir -p src/services

cat > package.json <<'EOF'
...
EOF
```
The generator writes these files (string content inside the generator is fine; the no-heredoc rule is about Claude's
own file writes). Set mode 0o755 on `scaffold.sh` so the committed bit matches the analog.

### `evals/fixtures/graders/{skill-fired,quiet}-tddux-green.json`

**Analog:** `evals/fixtures/graders/quiet-tddux-tpp.json`:
```json
{
  "grader": {
    "type": "tool_used",
    "tool": "Skill",
    "inputMatch": "\"skill\"\\s*:\\s*\"(?:[\\w-]+:)?tddux-tpp\"",
    "min": 0,
    "max": 0,
    "arm": "both"
  },
  "pass": { "toolCalls": [{ "name": "Skill", "input": { "skill": "tddux:tddux-red" } }], "lastMessage": "" },
  "fail": { "toolCalls": [{ "name": "Skill", "input": { "skill": "tddux:tddux-tpp" } }], "lastMessage": "" }
}
```
Swap `tddux-tpp` for `tddux-green`; the fired fixture drops min/max/arm and swaps pass/fail (see `skill-fired-tddux-tpp.json`).

### `tools/evals/package.json` and `.github/workflows/evals-mutation.yml`

- package.json line 10 `scripts.check`: append `green-asks.test.ts variants.test.ts first-skill.test.ts` to the
  `node --test` list (Stryker reads its test list from this script). Optionally add `node variants.ts` only if it can
  run without variant SHAs; otherwise keep it out of `check`.
- evals-mutation.yml lines 87-90, row `i` `seen`: add `:(exclude)tools/evals/green-asks.ts :(exclude)tools/evals/variants.ts
  :(exclude)tools/evals/first-skill.ts` in the same backslash-continued string (alphabetical order as existing).
  `mutation-rows.test.ts` fails until this is done.
- Both edits in one plan, or serialize the plans that touch them.

### `evals/results/split-29/run-set.json`

**Analog:** `evals/results/rename-23.2/run-set.json`:
```json
{
  "cells": [
    {
      "arm": "base-refactor",
      "ref": "acc5b6ba52becda4d7c5fdb5623d6ee93fb150b3",
      "models": { "claude-sonnet-5-5": 5, "claude-opus-5-5": 3 },
      "suites": [{ "suite": "routing" }]
    },
```
Here: four cells (`baseline`, `green-consults-tpp`, `tpp-consult-only`, `full-fold`), `ref` = full 40-hex SHA per
branch tip, `models: { "claude-opus-5-5": 3, "claude-sonnet-5-5": 3 }`, suites `routing-green-<arm>` and
`routing-green-<arm>-ws`. Cell order = part order.

### Variant `SKILL.md` edits (branches `spike/v0.1.2-*` only)

Edit the shipped files under `plugins/tddux/skills/` in a worktree per RESEARCH Pattern 1. New `tddux-green/SKILL.md`
copies the frontmatter shape of `plugins/tddux/skills/tddux-tpp/SKILL.md` (`name`, folded `description: >-`).
`full-fold`: `git mv` the folder, set `name: tddux-green`, fix the 4 `skills/tddux-tpp` path references.

## Shared Patterns

### Module header and CLI
**Source:** `port-cases.ts` 1-14, 362-382; `check-skills.ts` 1-20. **Apply to:** all three new modules.
Header comment ending "Repository-only; nothing here ships with the plugin.", usage line, `isMain(import.meta.main,
import.meta.filename)` guard, `evalRepo(process.env)` for the repo root.

### Validation at boundaries
**Source:** zod schemas in `run-set.ts` / `trace.ts`; `readJson(file, schema)` from `guards.ts`. **Apply to:**
`first-skill.ts` (result.json, Skill input), `variants.ts` (run-set refs). No casts.

### Tests
**Source:** `port-cases.test.ts` 1-19. **Apply to:** all new tests: `node:test`, `assert/strict`, `muirTestEach` tables,
`mkdtempSync` root removed in `after`.

### Case hygiene
`node tools/evals/check-cases.ts` covers ASCII, email allowlist, frontmatter keys and grader fixtures for every new
suite and fixture.

## No Analog Found

| File | Role | Data Flow | Reason |
|---|---|---|---|
| first-call ordering logic in `first-skill.ts` | reader | transform | No existing code grades call order; graders count only (grade.ts 170-182). Use RESEARCH Pattern 3. |

## Metadata

**Analog search scope:** `tools/evals/`, `evals/tddux/`, `evals/fixtures/graders/`, `evals/results/rename-23.2/`,
`.github/workflows/evals-mutation.yml`
**Files scanned:** about 15
**Pattern extraction date:** 2026-12-13

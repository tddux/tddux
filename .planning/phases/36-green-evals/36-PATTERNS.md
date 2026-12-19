# Phase 36: Green evals - Pattern Map

**Mapped:** 2026-12-18
**Files analyzed:** 14 (harness modules, tests, suites, fixtures)
**Analogs found:** 13 / 14

All paths are git-tracked repo source (no mirrors). Harness modules are TypeScript in erasable syntax under
`tools/evals/`, tested with `node:test` + `@muirjs/madrox-node-test` (`muirTestEach`).

## File Classification

| New/Modified File | Role | Data Flow | Closest Analog | Match Quality |
|---|---|---|---|---|
| `tools/evals/grade.ts` (modify: 3 grader types, `Evidence.post`, `Evidence.attempts`, `substance`) | service | transform | itself (`passes`, `graderFieldsSchema`, `keysOf`) | exact |
| `tools/evals/slim.ts` (modify: pre step in `startSlimRun`, post step in `graded()`, `--deny`, `--settings`) | service | file-I/O + process | itself (`runScaffold` call, `started.json` write) | exact |
| `tools/evals/post-session.ts` (NEW: hashing, post record schema, count parse) | utility | file-I/O / transform | `tools/evals/slim.ts` `slimStartedSchema` + `readStarted` (lines 89-95); `tools/evals/green-kinds.ts` parse style | role-match |
| `tools/evals/post-session.test.ts` (NEW) | test | file-I/O | `tools/evals/grade.test.ts` (mkdtemp root, lines 1-30) | exact |
| `tools/evals/green-kinds.ts` (modify: `kindSlug(row)`) | utility | transform | itself (`parseKindRows`, `namedMoves`, lines 49-79) | exact |
| `tools/evals/green-kinds.test.ts` (modify: row -> doing/routing case map) | test | transform | itself (lines 1-30) | exact |
| `tools/evals/aggregate.ts` (modify: Pass@k / Pass^k per suite/arm/model, substance headline) | service | batch | `tools/evals/first-skill.ts` lines 181-182, 270-271 | exact (move) |
| `tools/evals/check-cases.ts` (modify: new types slim-only, fixture schema post/attempts, template-less slim with scaffold) | validator | batch | itself (lines 180-181, 280-310, 374-388) | exact |
| `evals/tddux/doing-tddux-green-kinds/**` | config (suite) | n/a | `evals/tddux/doing-tddux-green/` | exact |
| `evals/tddux/routing-tddux-green-kinds/**` | config (suite) | n/a | `evals/tddux/routing-tddux-green/` | exact |
| `evals/tddux/doing-tddux-green-held-out/**` (D-27) | config (suite) | n/a | `evals/tddux/doing-tddux-green/` | exact |
| `evals/tddux-apply/apply-tddux-green-v3{,-invoke}`, `apply-tddux-green-prior-red-v3` | config (suite) | n/a | the `-v2` twins (copy, D-05) | exact |
| `evals/tddux-apply/<R3 suites>` + `overlays/<new>` | config (suite) | n/a | `apply-tddux-green-v2`, `apply-tddux-red-srvx-v2`, `apply-loop-v2`, `overlays/conjured-red/` | role-match |
| `evals/fixtures/graders/<new>.json` | test fixture | n/a | `evals/fixtures/graders/edited-production-price.json` | exact |
| `evals/fixtures/integrity/<seeded run folders>` | test fixture | file-I/O | none (see No Analog) | none |

## Pattern Assignments

### `tools/evals/grade.ts` (service, transform)

**GraderDef / keys** (lines 14-34): extend the `type` union, `keysOf` record and `graderTypes` tuple together.
```typescript
export interface GraderDef {
  readonly name: string;
  readonly type: 'regex' | 'tool_used';
  ...
const keysOf: Record<GraderDef['type'], ReadonlySet<string>> = {
  regex: new Set(['type', 'pattern', 'flags', 'arm', 'target']),
  tool_used: new Set(['type', 'tool', 'input_match', 'min', 'max', 'arm']),
};
const graderTypes = ['regex', 'tool_used'] as const;
```
**Schema with defaults + superRefine rules** (lines 57-79): add `substance` (`z.boolean().default(...)`) and any
attempts key here; per-type required-field checks follow the existing `ctx.addIssue({ code: 'custom', path, message })`.

**Evidence + passes** (lines 182-201): add optional `post?` and `attempts?` like `trace?`, then one branch per new
type in `passes()` before the `tool_used` fallthrough:
```typescript
function passes(def: GraderDef, evidence: Evidence): boolean {
  if (def.type === 'regex') {
    return new RegExp(def.pattern ?? '', def.flags).test(def.target === 'trace' ? (evidence.trace ?? '') : evidence.lastMessage);
  }
  ...
```
**Attempts source:** `runEvidence` (line ~236 on) filters with `tookEffect(call)` (`!call.denied && ...`) and
`uniqueCalls`; `attempts` is the same `uniqueCalls` list without the `tookEffect` filter.
Missing `raw/post.json` must fail the grader (mirror "a session whose transcript is gone cannot be graded, so it
fails", slim.ts graded()).

### `tools/evals/slim.ts` (service, file-I/O + process)

**Pre step slot** (`startSlimRun`, lines ~419-454): after the `runScaffold` try/catch, before
`writeFileSync(prompt.txt)`. Copy the failure shape:
```typescript
  if (scaffold !== null) {
    try {
      runScaffold(scaffold, input.cwd, input.rawDir, process.env);
    } catch (error) {
      return settleRun(run.runDir, { outcome: 'failed', reason: errorMessage(error) }, null);
    }
  }
```
Write `raw/pre.json` with the same `${JSON.stringify(x, null, 2)}\n` form used for `started.json`.
`resumeSlimRun` must not repeat the pre step (it reuses `readStarted(run.runDir)?.cwd`).

**Post step slot** (`graded()`, lines 223-235): inside the existing try, before `gradeRun`, using
`readStarted(run.runDir).cwd`; errors flow to the existing `catch -> { outcome: 'failed', reason }`.

### `tools/evals/post-session.ts` (utility, NEW)

Pure functions + zod schema, like `slim.ts:89-95`:
```typescript
export const slimStartedSchema = z.object({ startedAt: z.string(), cwd: z.string() });
```
Read JSON through `readJson(file, schema)` / `parseJson` from `./guards.ts`, strict objects through `exactObject`
(grade.ts line 9 import). Hash with `node:crypto` `createHash('sha256')`.

### `tools/evals/*.test.ts` (test)

Header from `tools/evals/grade.test.ts` lines 1-30:
```typescript
import assert from 'node:assert/strict';
import { mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';
import { muirTestEach } from '@muirjs/madrox-node-test';

const root = mkdtempSync(join(tmpdir(), 'tddux-evals-grade-')).replaceAll('\\', '/');
after(() => rmSync(root, { recursive: true, force: true }));
```
Test names are plain sentences (`test('a kinds.md move cell in no known spelling is refused, ...')`).
Built test-first via tddux cycles (D-11).

### `tools/evals/green-kinds.ts` (`kindSlug`)

Add beside `namedMoves(rows)` (line 79); `KindRow` / `KindMove` at lines 11-17; `kindRows()` line 70 reads the
shipped kinds.md. Test via `parseKindRows(`${indexHead}...`)` as in green-kinds.test.ts.

### `tools/evals/aggregate.ts` (Pass@k / Pass^k)

Move from `tools/evals/first-skill.ts`:
```typescript
    passAtK: cases.filter((one) => one.rows.some(passed)).length,
    passHatK: cases.filter((one) => one.rows.every(passed)).length,
```
Hook into `caseRates(rows, passes)` (line 135) / `graderCounts` (line 235); `wilson` (line 106) stays the interval.

### `tools/evals/check-cases.ts`

- Template gate to relax for scaffold-only slim suites (D-26), line 180:
  `if (suite.backend === 'slim' && (suite.target === null || !templates.has(suite.target)))`
- Backend-restriction pattern to copy for the new types being slim-only, lines 374-377:
  `if (lintCase.suite.backend !== 'plugin-eval' && def.target === 'trace') { problems.push(... ) }`
- Fixture schema to extend with `post` / `attempts` (line 281):
  `exactObject({ grader: fixtureGraderSchema, pass: fixtureEvidenceSchema, fail: fixtureEvidenceSchema })`
- Every grader needs a fixture (line 388 message); the new ones included.

### Suites

**Plugin-eval doing suite** (`evals/tddux/doing-tddux-green/suite.json`):
```json
{ "backend": "plugin-eval", "ablation": "with-without", "allowTools": ["Write", "Edit"],
  "scaffold": true, "skill": "tddux-green", "invokeTwin": "doing-tddux-green-invoke" }
```
Case folder = `case.yaml` + `prompt.md` + `scaffold.sh` + `graders/*.md`. `case.yaml`:
```yaml
schema_version: "1.1"
name: doing-tddux-green-00
tags: [doing, tddux-green, green-step]
context:
  scaffold_script: scaffold.sh
```
Grader file form (`graders/test-untouched-edit.md`):
```markdown
---
type: tool_used
tool: Edit
input_match: 'fibonacci\.test\.ts'
min: 0
max: 0
arm: both
---

The step did not edit the test file.
```
GREEN-line grader: `graders/green-line.md` regex; D-04 varies it per `KindMove`.
`scaffold.sh` starts `#!/usr/bin/env bash` + one-line comment + `set -euo pipefail`, heredoc file writes.

**Routing suite** (`evals/tddux/routing-tddux-green/suite.json`): `{"backend": "plugin-eval", "ablation": "none", "skill": null}`; case names `routing-tddux-green-kind-<slug>`.

**Slim apply suite** (`evals/tddux-apply/apply-tddux-green-v2/suite.json`):
```json
{ "backend": "slim", "heavy": true, "target": "gilded-rose-ts-conjured-red-green",
  "allow": "Edit(app/gilded-rose.ts) Read({plugin}/**) Bash(npx vitest *) Bash(npx tsc *)",
  "timeoutMinutes": 20, "skill": "tddux-green", "invokeTwin": "apply-tddux-green-v2-invoke" }
```
New fields (`testCommand`, `deny`, `substance`) are added to this shape. srvx (R3 b): copy
`apply-tddux-red-srvx-v2/suite.json` (`"target": "srvx"`). Loop case (R3 d): copy `apply-loop-v2/`.
Overlays: copy `evals/tddux-apply/overlays/conjured-red/` layout (mirrors project paths, e.g. `test/`).

**Grader fixture** (`evals/fixtures/graders/edited-production-price.json`): `{ grader, pass, fail }`, each evidence
`{ toolCalls, lastMessage, trace }`; new fixtures add `post` / `attempts`.

## Shared Patterns

- **Errors:** `errorMessage(error)` from `./guards.ts`; failures become `{ outcome: 'failed', reason }`, never throws out of a run.
- **Validation:** zod via `exactObject` + `superRefine` with `code: 'custom'`; unknown types rejected through `notModelled`.
- **JSON writes:** `${JSON.stringify(value, null, 2)}\n`.
- **Style:** blank lines around control flow and returns, braces always, lowerCamelCase consts, one-line why-comments above functions.
- **Hygiene:** fixtures and seeded folders are ASCII, only the approved gmail, absolute paths only under `D:/tmp/` (check-cases scan).

## No Analog Found

| File | Role | Reason |
|---|---|---|
| `evals/fixtures/integrity/<run folders>` | seeded run-folder fixtures | No hand-built run folders exist; build from the real layout described in RESEARCH Q1 (`raw/started.json`, `raw/result.json` out file, transcript, `raw/post.json`) and read them through `runEvidence` in tests. |

## Metadata

**Search scope:** `tools/evals/`, `evals/tddux/`, `evals/tddux-apply/`, `evals/fixtures/`
**Files scanned:** ~20

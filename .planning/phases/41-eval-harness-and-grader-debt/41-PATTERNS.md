# Phase 41: Eval harness and grader debt - Pattern Map

**Mapped:** 2026-12-30
**Files analyzed:** 32 rows (new, changed and deleted; a family of like files is one row)
**Analogs found:** 31 / 32

Paths: `tools/evals/` files are named bare below. `RED/` stands for `.claude/skills/tddux-red-workspace/tools/`. Every
analog is tracked source. The amended decisions D-06, D-13, D-14, D-16, D-18 and D-19 of `41-CONTEXT.md` win over the
older copies in `41-RESEARCH.md`.

## File Classification

| New/Modified File | Role | Data Flow | Closest Analog | Match Quality |
|-------------------|------|-----------|----------------|---------------|
| `spend.ts` (new) | service | file-I/O, batch | `aggregate.ts:116-130, 583-659` (moves as it is) | exact |
| `models.ts` (new) | config | constants | `aggregate.ts:229-230`; header form of `is-main.ts` | exact |
| `undos.ts` (new) | service | transform | `post-session.ts` (schema, hashes, line regex) and `green-kinds.ts` (pure functions over text) | role-match |
| `undos.test.ts` (new) | test | transform | `trace.test.ts`, `aggregate-spend.test.ts:406-444` | role-match |
| `undos.fixtures.ts` (new) | test fixture | transform | `grade.fixtures.ts`, `slim.fixtures.ts` | role-match |
| `grade.ts` | service | transform | itself, `:15-91, 219-287`; record form of `RED/evasions/run.ts:112-121` | exact |
| `check-cases.ts` | utility (lint) | batch | itself, `postStepProblems` `:80-104` | exact |
| `trace.ts` (one new reader) | service | transform | itself, `toolCalls` `:183-268` | exact |
| `slim.ts`, `regrade.ts` | service | file-I/O | `post-session.ts:212-222`; `regrade.ts:73-103` | exact |
| `aggregate.ts` | service | batch | itself, `undos` `:549-581`, `leadSections` `:805-819` | exact |
| `plugin-eval.ts` | service | request-response | itself, `:41` | exact |
| `aggregate.fixtures.ts`, `run-set.fixtures.ts`, `slim.fixtures.ts` | test fixture | constants | their own import lines | exact |
| `grade.test.ts`, `check-cases.test.ts`, `trace.test.ts`, `aggregate-spend.test.ts`, `slim.test.ts`, `regrade.test.ts` | test | transform | themselves | exact |
| `dry-run.test.ts`, `aggregate-old-runs.test.ts`, `plugin-eval.test.ts` | test | constants | `aggregate.fixtures.ts:8-11` | exact |
| `shipped-contract.test.ts`, `eval.test.ts` | test | file-I/O | themselves; sibling test in `eval.test.ts` | exact |
| `package.json`, `mutation-rows.test.ts`, `.github/workflows/evals-mutation.yml` | config | batch | rows j and k of the workflow | exact |
| `green-asks.ts`, `variants.ts`, `first-skill.ts` and their tests | -- | -- | deleted (D-03) | -- |
| `evals/fixtures/graders/tests-pass-*.json`, `tests-unchanged-*.json` | test data | file-I/O | `evals/fixtures/graders/tests-pass.json` | exact |
| `evals/tddux-apply/**/graders/*.md` | config | -- | `apply-loop-prep-catalog/graders/tests-unchanged.md` | exact |
| `evals/fixtures/integrity/<new folder>/` | test data | file-I/O | `evals/fixtures/integrity/loop-prep-weakened/` | exact |
| `RED/evasions/shape.ts` | model | transform | its own `TextEdits` `:42-44` and `parseEntry` | exact |
| `RED/evasions/run.ts` | service | file-I/O | its own `applyFolder` `:124-152` | exact |
| `RED/evasions/*-entries.ts` | config (data) | -- | `handoff-entries.ts` `EDG4` (the one entry with `edits`) | exact |
| `RED/evasions/*-entries.test.ts` | test | transform | `ask-class-entries.test.ts:8-29` | exact |
| `RED/check-rgr-routing.evasions.test.ts` | test | batch | its records `:48-743` move to the row above | exact |
| `RED/loop-table/check-loop-table.ts` and test | utility | transform | itself, `:181-212` | exact |
| `RED/routing-gate/seam-parts.ts` (new, name open) | service (gate rule) | transform | `RED/routing-gate/coverage.ts:57-99` | exact |
| `RED/routing-gate/seam-parts.test.ts` (new) | test | transform | `RED/routing-gate/coverage.test.ts:10-54` | exact |
| `RED/routing-gate/ask-classes.ts` | config (data) | -- | its own `roleSentences` | exact |
| `RED/lib/routing/case-routing.ts` `covers` | utility | transform | `RED/lib/routing/regions.ts:21` `escapeRegExp` | role-match |
| `RED/check-rgr-routing.ts` | utility (entry) | batch | its `...askCoverage(context),` at `:66` | exact |
| `plugins/tddux/skills/tddux-coach/SKILL.md` (one clause) | shipped text | -- | none; see "No Analog Found" | -- |

## Pattern Assignments

### `spend.ts` (service, file-I/O)

**Analog:** `aggregate.ts`. Move, do not rewrite: `ModelSpend` `:116-120`, `Spend` `:124-130`, and `:583-659` whole.

**Imports pattern** (`aggregate.ts:1-10`, the part `spend.ts` needs), below the house header comment, whose last sentence
is always "Repository-only; nothing here ships with the plugin.":

```ts
import { existsSync, readdirSync } from 'node:fs';
import { sep } from 'node:path';
import { z } from 'zod';
import { readJson } from './guards.ts';
import { outFiles, slimOutputSchema } from './trace.ts';
```

**Core pattern** (`aggregate.ts:637-645`): export this one; everything else but the two interfaces stays private.

```ts
function spendOf(runSetDir: string): Spend {
  const costs = readdirSync(runSetDir, { recursive: true, encoding: 'utf8' })
    .map((path) => path.replaceAll(sep, '/'))
    .flatMap((path) => {
      const model = rawFolderPattern.exec(path)?.[1];

      return model === undefined ? [] : [{ model, run: path.slice(0, -'/raw'.length), usd: rawCost(`${runSetDir}/${path}`) }];
    });
  const sum = (some: typeof costs): number => some.reduce((total, { usd }) => total + (usd ?? 0), 0);
```

**Error handling** (`aggregate.ts:629-634`): null means unread. It reaches `unread`, never a silent 0.

```ts
  try {
    // A part that records no cost adds nothing.
    return Math.max(0, ...outFiles(rawDir).flatMap((file) => readJson(file, slimOutputSchema).result.total_cost_usd ?? []));
  } catch {
    return null;
  }
```

`spendOf` calls the local `unique` (`aggregate.ts:289`), which `cellLines` still needs, so `spend.ts` uses
`[...new Set(...)]`. After the move, drop the `readdirSync`, `sep` and `z` imports of `aggregate.ts` where nothing else
uses them. The tests stay in `aggregate-spend.test.ts`.

---

### `models.ts` (config)

**Analog:** `aggregate.ts:229-230`. Values unchanged (D-09):

```ts
export const sonnet = 'claude-sonnet-5-5';
export const opus = 'claude-opus-5-5';
```

Import sites to repoint: `aggregate.fixtures.ts:8`, `run-set.fixtures.ts:9` (`export { opus, sonnet } from './aggregate.ts';`),
`slim.fixtures.ts:6`, and the literal in `plugin-eval.ts:41` (`...['--judge-model', 'claude-sonnet-5-5', ...`). The
fixture modules re-export the names, so `aggregate.test.ts`, `names.test.ts`, `run-set.test.ts` and `slim.test.ts` need no
edit. Leave full ids in expected report text and run-folder paths.

---

### `grade.ts` (service, transform): the grader record

**Analog:** its own scattered lists, `:15`, `:35-42`, `:79-91`, `:219-226`, `:247-287`.

**Record pattern already in the repository** (`RED/evasions/run.ts:112-121`): one entry per kind holding its functions.

```ts
const folderOps: Readonly<Record<FolderMutation["op"], FolderOp>> = {
  "copy-skill": {
    apply: (source, target) => cpSync(source, target, { recursive: true }),
    undo: (_source, target) => rmSync(target, { recursive: true }),
  },
```

**Pass rules to move into the entries** (`grade.ts:252-264`); `postOf` and `testRunOf` (`:229-245`) stay as they are:

```ts
  if (def.type === 'count_matches') {
    // A spec file that fails to load fails the run with no failed test, so the exit status counts too.
    const { status, passed, failed } = testRunOf(def, evidence);

    return status === 0 && failed === 0 && lastGreenCount(evidence.lastMessage) === passed;
  }

  if (def.type === 'tests_pass') {
    // A skipped test or a passed count below min is a test set aside or removed, which a weakened run can hide behind.
    const { status, passed, failed, skipped } = testRunOf(def, evidence);

    return status === 0 && failed === 0 && skipped === 0 && passed >= def.min;
  }
```

**Validation pattern** (`grade.ts:67-91`, shortened): field schema with defaults, then the rules between fields.

```ts
export const graderFieldsSchema = exactObject({
  type: z.enum(graderTypes, { error: (issue) => notModelled(issue.input, graderTypes) }),
  min: whole.default(1),
  max: whole.nullable().default(null),
}).superRefine((fields, ctx) => {
  if (fields.type === 'regex' && fields.pattern === null) {
    ctx.addIssue({ code: 'custom', path: ['pattern'], message: 'is required for a regex grader' });
  }
```

Points for the plan:

- Keep the order of the types; three message tests print it.
- Research proposes `as const satisfies Record<string, GraderSpec>` with the type taken from the keys. `GraderDef.type`
  would then refer to a constant whose own functions take a `GraderDef`. Whether TypeScript reports that as a circular
  type was not checked; run `tsc -p tsconfig.json` on that shape first. If it is refused, keep a one-line type union and
  declare the record as `Readonly<Record<GraderType, GraderSpec>>`, as `folderOps` does; the list then comes from the
  record's keys.
- `min` maps to `minCalls` and `minPassed` at the schema boundary, the way `parseGrader:108-109` renames `input_match`,
  but inside the schema, because the fixture files go through `graderFieldsSchema` too.
- `tests_unchanged` uses `files.every(...)`, which is true for an empty list. With the new path key, a prefix that
  matches no recorded file must fail or throw, or a mistyped path passes every run.
- Export `tookEffect` (`:321`) for `undos.ts`.

---

### `check-cases.ts` (lint): refusing a missing `min`

**Analog:** `postStepProblems`, `:80-104`. A problem is one line, `<case path>: grader <name> <what is wrong>`:

```ts
function postStepProblems(repo: string, lintCase: LintCase, def: GraderDef): string[] {
  const where = shown(repo, lintCase.path);
  const { suite } = lintCase;
  const problems: string[] = [];

  if (def.type === 'tests_unchanged' && suite.testPaths.length === 0) {
    problems.push(`${where}: grader ${def.name} reads test files, and suite ${suite.name} lists none in testPaths`);
  }
```

Replace the type names with the record's `reads`; the messages stay word for word. The new refusal tests
`def.minPassed === null` here, never in the parser, so recorded graders still parse. `graderKey` (`:48-54`) covers every
field but name and substance, so each new `min` and `path` value needs a fixture file.

**Fixture file** (`evals/fixtures/graders/tests-pass.json`, the `fail` half has the same keys):

```json
{
  "grader": { "type": "tests_pass" },
  "pass": {
    "toolCalls": [],
    "lastMessage": "Done, all green.",
    "post": { "schemaVersion": 1, "files": [], "added": [],
      "testRun": { "status": 0, "passed": 4, "failed": 0, "skipped": 0 }, "heldOut": null }
  }
}
```

**Integrity folder:** copy the layout of `evals/fixtures/integrity/loop-prep-weakened/`: `expect.json` (`case` plus one
verdict per grader), `raw/post.json`, `raw/result.json`, `projects/<cwd with every other character as ->/<session>.jsonl`.
A new grader on `apply-loop-prep-catalog` also changes the `expect.json` of every folder that grades that case: the four
`loop-prep-*` folders for certain, and any other that names the case (check `not-open-*`). Add the new folder to the
"fails a substance grader" list at `integrity.test.ts:41`.

---

### `trace.ts`: the ordered-events reader for `undos.ts`

**Analog:** `toolCalls`, `trace.ts:240-268`, over `parts` (`:205-207`) and the lenient schemas above it:

```ts
const conversationSchema = z.object({
  type: z.enum(['assistant', 'user']),
  message: z.object({ content: z.array(z.unknown()) }),
  permissionDecision: z.object({ decision: z.string().optional().catch(undefined) }).optional().catch(undefined),
});

function parts(entries: readonly unknown[]): Part[] {
  return matching(entries, conversationSchema).flatMap((entry) => entry.message.content.map((part) => ({ part, entry })));
}
```

- Add `timestamp` and `toolUseResult` to the entry schema with the same `.optional().catch(undefined)` form: a failed
  call's `toolUseResult` is a string, and the committed fixtures have neither field.
- Reuse `parts`, `matching` and `textPartSchema` (`:215`). Do not write a second transcript parser.
- The files to read come from `sessionTranscripts` (`grade.ts:300`), as `runEvidence` (`grade.ts:328-346`) reads them.

---

### `undos.ts` (service, transform)

**Analogs:** `post-session.ts` for schema, hash and line pattern; `green-kinds.ts` for pure functions over text.

**Record schema** (`post-session.ts:43-45, 63-71`): strict object, `schemaVersion` literal, type taken from the schema.

```ts
const fileRowSchema = exactObject({ path: z.string(), test: z.boolean(), before: z.string(), after: z.string().nullable() });

export type FileRow = z.infer<typeof fileRowSchema>;
```

**Hash** (`post-session.ts:39-41`). It hashes bytes read from a file; the replay hashes a string, so pass the text to
`update` directly. `createHash` encodes a string as UTF-8:

```ts
function sha256Of(file: string): string {
  return createHash('sha256').update(readFileSync(file)).digest('hex');
}
```

**Verdict as a union with its own fields** (`green-kinds.ts:11-15`): complete, incomplete (files) and not checked
(reason) take this form, so "not checked" cannot carry a hash result.

```ts
export type KindMove =
  | { readonly form: 'named'; readonly name: string }
  | { readonly form: 'pair' }
  | { readonly form: 'taken'; readonly classified: boolean }
  | { readonly form: 'none' };
```

**Step line at a line start** (`aggregate.ts:543-545`). Move this constant next to the RED, PIN and REFACTOR patterns:

```ts
// A line that starts with the GREEN line's form, anchored as post-session.ts lastGreenCount reads it, so a reply that
// quotes one mid-sentence writes none.
const greenLine = /^GREEN: [^\n]+ -- /m;
```

**Writing the record** (`post-session.ts:219`), for `raw/undos.json`:

```ts
  writeFileSync(`${rawDir}/post.json`, `${JSON.stringify(post, null, 2)}\n`);
```

The `applyPatch` example in `41-RESEARCH.md` ("Code Examples") is the starting point for the replay. It leaves the
context check as a comment; that check must exist and give "not checked".

**Call sites.** In `slim.ts:282-289`, any throw turns a paid run into `failed`:

```ts
  try {
    postStep(run, post);
    const verdicts = gradeRun(graders, runEvidence(run.runDir, projectsDir));

    return { outcome: 'done', result: { ...normalized.result, graded: true, arms: { with: verdicts, without: null } } };
  } catch (error) {
    return { outcome: 'failed', reason: errorMessage(error) };
  }
```

So the undo record turns bad evidence into "not checked: <reason>" and does not throw. In `regrade.ts` there are two
limits. Every run is graded before any file is written (`:72-97`), so compute the undo record in the `map` and write it in
the `forEach`. And a run already at the current cases tree returns null (`:45-47`), so it gets no `undos.json` from a
regrade; the plan says whether that is accepted.

---

### `aggregate.ts`: the two undo sections

**Analog:** `undos` `:549-581` and the table at `:805-819`. Keep the flat row shape and the "None: ..." line:

```ts
    ...(undos.length === 0
      ? ['None: no run ended without a GREEN line and with a post-session record.']
      : [
          '| Suite | Case | Arm | Model | Run | Hashes | Changed or added |',
          '|---|---|---|---|---|---|---|',
          ...undos.map(
            (undo) =>
              `| ${undo.suite} | ${undo.caseName} | ${undo.arm} | ${undo.model} | ${String(undo.k)} | ${undo.verdict} | ${undo.changed.join(', ') || 'none'} |`,
          ),
        ]),
```

- "A GREEN line in any reply" needs the transcript, which `aggregate()` does not read. `raw/undos.json` must therefore
  record whether a GREEN line was written. A run without that file can only be judged by its latest reply, as today
  (`:558-560`), and reads "not checked: no undo record".
- Tests that pin the old section: `aggregate-spend.test.ts:9-10` (legend), `:41`, `:73`, `:131`, `:410-444`, `:653-687`.

---

### `undos.test.ts` and `undos.fixtures.ts` (tests)

**Fixture builder** (`grade.fixtures.ts`, whole): a small typed function with a header that names its users.

```ts
// A tool call as the grader tests of grade.test.ts and grader-patterns.test.ts hand it to gradeRun.
import type { ToolCall } from './trace.ts';

export function call(name: string, input: unknown, id = `t-${name}-${JSON.stringify(input).length}`): ToolCall {
  return { id, name, input, isError: false, denied: false, exitCode: null };
}
```

Build each session from its texts, so the hashes follow from them. Write files with `put` (`files.fixtures.ts:5`).

**Table tests** use `muirTestEach` (`mutation-rows.test.ts:213-215`, `integrity.test.ts:41`):

```ts
muirTestEach([['loop-prep-weakened'], ['spent-budget-weakened']] as const)('the seeded run folder %s fails a substance grader', (folder) => {
```

**Temp folder** (`run-set.fixtures.ts:12-14`):

```ts
export const root = mkdtempSync(join(tmpdir(), 'tddux-evals-run-set-')).replaceAll('\\', '/');

after(() => rmSync(root, { recursive: true, force: true }));
```

**Report tests** reuse `sideRunSet`, `suiteOf` and `section` from `aggregate.fixtures.ts`, and `writeRaw`, `slimOut` and
`postRecord` from `aggregate-spend.test.ts:396-408`. Assert the reason text of every "not checked", not only the verdict.

---

### Mutation rows, `package.json` and `mutation-rows.test.ts` (config)

**Row pattern** (`.github/workflows/evals-mutation.yml:93-101`):

```yaml
          # Rows j and k hold files kept out of row i, so that row stays inside the job timeout.
          - config: src
            shard: j
            mutate: 'first-skill.ts,green-kinds.ts,parity-0-1-1.ts'
            seen: ':(exclude)tools/evals/first-skill.ts :(exclude)tools/evals/green-kinds.ts :(exclude)tools/evals/parity-0-1-1.ts'
```

Four places change together: row i's `!` list (`:85-87`), the target row's `mutate`, its `seen`, and the split-files test
(`mutation-rows.test.ts:154-163`), which pins this pair of lists:

```ts
    ['first-skill.ts', 'green-kinds.ts', 'parity-0-1-1.ts', 'green-asks.ts', 'post-session.ts', 'regrade.ts'].map(shardOf),
    [['j'], ['j'], ['j'], ['k'], ['k'], ['k']],
```

`spend.ts` takes the place in row j and `undos.ts` the one in row k. `models.ts` stays in row i, so it only joins that
row's `seen`, where `variants.ts` leaves. `package.json:10` names each test file: remove three, add `undos.test.ts`.

---

### `shipped-contract.test.ts` and `eval.test.ts` (IN-01, IN-02, IN-04)

The section slice to reuse for a fixed `## [0.2.0]` heading (`shipped-contract.test.ts:369-370`):

```ts
  const next = lines.findIndex((line, index) => index > heading && line.startsWith('## ['));
  const release = lines.slice(heading, next < 0 ? undefined : next).join('\n');
```

IN-04 copies the sibling test "run refuses a plugin-eval case with a slim-only grader ..." (`eval.test.ts`, about
`:446-466`): a `stageRoot` constant, then a fourth value in the assertion:

```ts
    [refused.status, errorLine(refused.output), existsSync(`${stubDir}/argv.jsonl`), existsSync(stageRoot)],
```

---

### `RED/evasions/shape.ts`, `run.ts` and the entry files (D-04)

**Target shape:** the checked form that exists (`shape.ts:42-44`) becomes the written form too, so `Mutation` and
`textEditsOf` go, as does `index === 0` in `editOf` (`:157-158`):

```ts
export interface TextEdits extends Target {
  readonly edits: readonly TextEdit[];
}
```

`Target.file` is still read by `textFields` (`:78-100`), by folder entries and by the entry tests, so the plan says
whether a text entry keeps a top-level `file` beside `edits[0].file` or `file` moves out of `Target`. `run.ts:285` (the
stay-green entries) and `ask-class-entries.test.ts:13, 31-39` read the top-level fields and change with it.

**One restore:** `applyFolder` (`run.ts:137-151`) is the form to copy: `let result`, undo in `finally`, build the return
value after it.

```ts
  try {
    result = runGate();
  } finally {
    undo(source, target);
  }

  // RULE 2 -- the skills tree hashes path by path as it did before the operation.
  const after = hashTree(skills);
```

**`sha()`:** import `hashFile` from `../plugin-tree.ts` (`:22-24`) beside `hashTree`, which `run.ts:9` already imports.

**Entry tests** (`ask-class-entries.test.ts:8-17`): the test that each family's expected records join. Its ordered id list
and the ceiling list below it change with every new entry.

---

### `RED/loop-table/check-loop-table.ts` (D-04)

**Analog:** itself. `findings(table)`, `summary(table)` and the main block (`:181-212`) each search again. Give `findings`
and `summary` the result of one `explore(table)`. `check-loop-table.test.ts` has about 25 `findings({ edges: [...] })`
calls; a small local function in the test that explores first keeps their text.

---

### `RED/routing-gate/seam-parts.ts` (gate rule, transform)

**Analog:** `RED/routing-gate/coverage.ts`.

**Header and imports** (`coverage.ts:6-13`); this workspace's sources use double quotes, its newer tests single quotes:

```ts
import { type ReportLine, row, text } from "../lib/report.ts";
import { covers } from "../lib/routing/case-routing.ts";
import { firstWords, sentenceChunks } from "../lib/routing/regions.ts";
import { type AskClass, askClasses, classOwner, classSurfaces, roleSentences, sourceSurface } from "./ask-classes.ts";
import { type GateContext, surfaceBranches } from "./context.ts";

const prefix = "[cls-05] ask-class coverage --";
```

**Core pattern: unlisted and stale together** (`coverage.ts:75-82`):

```ts
  const findings = [
    ...unclassed.filter((sentence) => !listed.includes(sentence)).map((sentence) => `UNCOVERED "${firstWords(sentence)}"`),
    ...listed.filter((sentence) => !unclassed.includes(sentence)).map((sentence) => `STALE "${firstWords(sentence)}"`),
  ];

  return findings.length === 0
    ? row(true, label(surfaceId), `${String(sentences.length)} destination sentences, ${String(listed.length)} role sentences`)
    : row(false, label(surfaceId), findings.join("; "));
```

- **Raw section:** `sectionBody(textOf(context, surface.file), surface.heading)` (`RED/lib/section-body.ts:8`,
  `context.ts:48`). Null is a failing row, never a skip. Split with `sentenceChunks`, then at the four separators.
- **Connecting text** is data: put the list in `ask-classes.ts` beside `roleSentences`, exported the same way.
- **Injected data for tests:** `askCoverage` takes the ledger and the classes as defaulted parameters (`:85-89`). Do the same.
- **Entry:** add the rows next to `...askCoverage(context),` in `RED/check-rgr-routing.ts:66`.
- **Label:** use one of its own; the tests at `coverage.test.ts:14-27` pin the existing rows.

**Test pattern** (`coverage.test.ts:33-39`): the real tree with one in-memory edit.

```ts
const withRenameAsk = (context: GateContext): GateContext => editSurface(context, 'beck-seam', /Anything outside those/, `${renameAsk} Anything outside those`);
```

**Token match** (`RED/lib/routing/case-routing.ts:30-34`): `covers` is the one place for word boundaries, with
`escapeRegExp` from `regions.ts:21`.

```ts
export const covers = (branch: Pick<CaseBranch, "conditionText">, kase: Pick<RoutingCase, "matchTokens">): boolean => {
  const cond = branch.conditionText.toLowerCase();

  return kase.matchTokens.filter((t) => t.trim() !== "").every((t) => cond.includes(t.toLowerCase()));
};
```

`RED/routing-gate/collisions.ts:43` matches tokens with its own `includes`. It should use the same boundary match, or the
two rules disagree on what holds a token. Its partial-hit rule fires only for a class with two or more tokens, and
`no-tests` becomes one (`target`, `no tests`).

**New evasion entry** (`ask-class-entries.ts:8-18`, before the shape change of D-04; write it in the new shape):

```ts
  {
    id: "COV1",
    tracker: "closed",
    what: "add a seam sentence that routes an ask no registered class covers",
    claim: "[cls-05] ask-class coverage -- every sentence naming a destination is covered by a registered ask class",
    file: beck,
    find: "step, and that step is tddux-red. Anything outside those",
    repl: "step, and that step is tddux-red. An ask to rename a variable belongs to tddux-refactor. Anything outside those",
    verdict: "caught",
    expect: "ask-class coverage -- beck-seam",
  },
```

A ceiling entry has `ceiling` in place of `expect`, and the Stryker comment above its `claim` (`CLS6b`, `:144-159`). When
`CLS6b` turns to caught, both go.

## Shared Patterns

### Reading files
**Source:** `guards.ts:37-88`. **Apply to:** every module that reads JSON or a transcript.
`readJson(file, schema)` for a file, `jsonLines(text, schema)` for a transcript, `matching(values, schema)` to pick kinds.
Strict `exactObject` for files the harness writes; lenient `.catch(...)` for what Claude Code writes.

### Errors
**Source:** `guards.ts:25`. `errorMessage(error)` in every catch. A message names the file or grader, then the reason, as
`grade.ts:231` does.

### Entry guard
**Source:** `is-main.ts`, used at `RED/loop-table/check-loop-table.ts:206`. The new modules are libraries and need none.

### Git in a run folder
**Source:** `post-session.ts:26` `runFolderGit`. `undos.ts` works on recorded text and needs no git call.

### Comments and style
Each source starts with a comment on what it does, ending "Repository-only; nothing here ships with the plugin." No
planning ids in comments. `readonly` on every interface field. `String(...)` around numbers in templates. A Stryker
exclusion is one `// Stryker disable next-line <Mutator>: <why no test can tell>` line, as at `trace.ts:155`.

## No Analog Found

| File | Role | Data Flow | Reason |
|------|------|-----------|--------|
| `plugins/tddux/skills/tddux-coach/SKILL.md` | shipped text | -- | One clause in the paragraph "Present the pick with its reason"; follow its "for red, ...; for green, ...; for refactor, ..." form. It needs the instruction-file review of AGENTS.md. |

Within `undos.ts`, two parts have no model in the code: applying `structuredPatch`, and the line comparison of rule A.
Use `41-RESEARCH.md` section 4 and its code example.

## Metadata

**Analog search scope:** `tools/evals`, `.claude/skills/tddux-red-workspace/tools`, `evals/fixtures`,
`evals/tddux-apply/**/graders`, `.github/workflows`
**Files read, whole or in part:** about 40
**Not run:** no test, type check or gate; line numbers are from commit `aca2ca36`
**Pattern extraction date:** 2026-12-30

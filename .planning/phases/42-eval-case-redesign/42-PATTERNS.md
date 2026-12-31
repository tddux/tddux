# Phase 42: Eval case redesign - Pattern Map

**Mapped:** 2026-12-31, at commit `82262ead`
**Files analyzed:** 25 file groups (4 suites, 3 overlays, 7 grader fixtures, 7 integrity folders as proposed, 10 changed files, 2 result files)
**Analogs found:** all, each checked as Git-tracked

Scope is D-23 to D-27: container, new argument, near miss, coach. Nothing for not-open, loop-prep or spent budget is built.

"Draft" means the research's scratch copy below
`C:\Users\larsb\AppData\Local\Temp\claude\s\195140791754\scratchpad\research-42\repo\evals`. It can be cleared at any time, so
the parts that no tracked file holds are repeated here. The drafts also hold files for the dropped cases: do not copy
the folder as a whole (list under "Drafts to leave out").

## File Classification

| New/Modified File | Role | Data Flow | Closest Analog | Match |
|---|---|---|---|---|
| `tools/evals/models.ts` | config | transform | itself, lines 2-3 | exact |
| `tools/evals/{aggregate,aggregate-spend,run-set,plugin-eval,eval}.test.ts` | test | transform | themselves | exact |
| `tools/evals/apply-suites.test.ts` | test | file-I/O | its own tables | exact |
| `tools/evals/templates.test.ts` | test | file-I/O | its own `checkRecipes` | exact |
| `tools/evals/grader-patterns.test.ts` | test | transform | its own lists and the `advice-only` table | exact |
| `tools/evals/integrity.test.ts` | test | file-I/O | its own first table | exact |
| `evals/tddux-apply/templates.json` | config | batch | `gilded-rose-ts-word-wrap-red`, `gilded-rose-ts-green` | exact |
| `evals/tddux-apply/overlays/container-green/**`, `container-red/**` | fixture code | request-response | `overlays/word-wrap-red/**` | role-match |
| `evals/tddux-apply/overlays/word-wrap-green/**` | fixture code | transform | `overlays/word-wrap-red/**` | exact |
| `evals/tddux-apply/apply-tddux-green-container/**` | eval suite, slim, green step | event-driven | `apply-tddux-green-importer/**`, `apply-tddux-green-not-open/**` | exact |
| `evals/tddux-apply/apply-loop-argument/**` | eval suite, slim, loop | event-driven | `apply-loop-prep/**`; prompt form from `apply-loop-v2` | exact |
| `evals/tddux/routing-tddux-green-ci/**` | eval suite, plugin-eval, routing | event-driven | `routing-tddux-green/routing-tddux-green-near-bug-fix/**` | exact |
| `evals/tddux/coach-kind/**` | eval suite, plugin-eval, scaffold | event-driven | `advice-only/advice-only-tddux-green/**`; scaffold from `doing-tddux-green-kinds-error-path` | exact |
| `evals/fixtures/graders/*.json` (7 new) | test fixture | transform | `tests-pass-4.json`, `quiet-tddux-green.json` | exact |
| `evals/fixtures/integrity/{container,argument}-*/**` | test fixture | file-I/O | `caller-good`, `caller-bad`, `spent-budget-good`, `spent-budget-weakened` | exact |
| `evals/results/cases-42/run-set.json` | config | batch | `evals/results/green-36/run-set.json` | exact |
| `evals/results/cases-42/FINDINGS.md` | report | batch | `evals/results/green-36/FINDINGS.md` | exact |

## Pattern Assignments

### `tools/evals/models.ts` and the five test files (D-20)

Current file, whole:

```ts
// The two models every suite runs on. Repository-only; nothing here ships with the plugin.
export const sonnet = 'claude-sonnet-5-5';
export const opus = 'claude-opus-5-5';
```

Only the two values change, to `claude-sonnet-5-6` and `claude-opus-5-6`. Users: `aggregate.ts:7` (recheck), `plugin-eval.ts:11`
(judge model), and through fixtures `aggregate.fixtures.ts`, `run-set.fixtures.ts`, `slim.fixtures.ts`.

- In the five test files replace only `claude-sonnet-5-5` and `claude-opus-5-5`. `aggregate.test.ts` lines 548, 635 and 661
  and `aggregate-spend.test.ts` line 89 hold `claude-haiku-5-5`, which stays.
- `plugin-eval.test.ts:24` declares its own `const sonnet = 'claude-sonnet-5-5'`; change it there, or import it from `models.ts`.
- `check-cases`, `grade`, `regrade`, `slim`, `stubs` and `trace` tests also spell 5.5 and pass unchanged (research finding 4). Leave them.
- Do not touch `evals/results/**/run-set.json` or any `RESULTS.md`.

### `tools/evals/apply-suites.test.ts` (D-17, D-26)

**The guard to extend** (lines 19-42, 84-94, 109-111):

```ts
const pinned = [
  ['apply-loop', '3cef578c8d1d638f3df904dda410f6509b5289e8a27c0441e0c176aa55ce7f82'],
  // ... 22 rows
] as const;

function folderHash(suite: string): string {
  const hash = createHash('sha256');

  treeFiles(applyRoot, suite).forEach((path) => {
    hash.update(`${path.slice(suite.length + 1)}\0`);
    hash.update(readFileSync(`${applyRoot}/${path}`));
    hash.update('\0');
  });

  return hash.digest('hex');
}

muirTestEach(pinned)('the earlier suite version %s hashes to %s', (suite, sha256) => {
  assert.equal(folderHash(suite), sha256, `${suite} changed`);
});
```

Rows to add, counted from the tree at `82262ead`: 14 apply suites, 19 suites of `evals/tddux`, 8 overlays, 41 in all.

| Group | Folders |
|---|---|
| apply suites | `apply-loop-prep`, `apply-loop-spent-budget`, `apply-tddux-green-caller`, `-command-source-v2`, `-importer`, `-not-open`, `-prior-red-v3`, `-srvx-checks-v2`, `-v3`, `-v3-invoke` (all `apply-tddux-green...`), `apply-tddux-red-srvx-v3`, `-v3-invoke`, `-v4`, `-v4-invoke` |
| `evals/tddux` | `advice-only`, `doing-tddux-green`, `doing-tddux-green-held-out`, `doing-tddux-green-invoke`, `doing-tddux-green-kinds`, `doing-tddux-red`, `doing-tddux-red-invoke`, `doing-tddux-refactor`, `doing-tddux-refactor-invoke`, `harness-probes`, `routing`, `routing-forced`, `routing-tddux-green`, `routing-tddux-green-kinds`, `routing-tddux-green-ws`, `trigger-tddux-green`, `trigger-tddux-red`, `trigger-tddux-refactor`, `trigger-tddux-refactor-ws` |
| overlays | `overlays/` + `caller-red`, `conjured-red`, `golden-master-no-conjured`, `importer-red`, `not-open-red`, `placeholders-green`, `srvx-checks-red`, `word-wrap-red` |

Points for the plan:

- `folderHash` reads below `applyRoot` only. An overlay works as it is (`folderHash('overlays/word-wrap-red')`), since
  `treeFiles(repo, tree)` in `cases.ts:245` takes any relative tree. A suite of `evals/tddux` does not: give `folderHash` the
  root, for example the evals folder with rows `tddux/advice-only`. The hash covers paths relative to the suite folder,
  so the 22 existing values stay valid.
- **`treeFiles` returns `[]` for a missing folder**, so a wrong name hashes to the empty digest
  `e3b0c44298fc1c149afbf4c8996fb92427ae41e4649b934ca495991b7852b855`. Refuse that value among the new rows.
- `pinned` is read again in the lockfile test (lines 159-172, `pinnedNames`). With more rows that test still holds
  its count of 5 and still catches a new suite on a stale lockfile. If row names get a root prefix, adjust `pinnedNames`.
- `pinnedSuites` in `grader-patterns.test.ts:79` is another list: suites graded with the older ran-tests pattern. **Do not
  add the new pins to it**, or those suites lose the `ranTestsSkillRows` checks.
- Do this before anything below `evals/` changes, and add no row for the new suites in this phase: their graders may
  still change in the D-22 review.

**Suite rows** (`checkSuites`, lines 229-236), one per new apply suite:

```ts
  ['apply-loop-spent-budget', 'gilded-rose-ts-word-wrap-red', `Edit(app/**) Edit(test/**) ${runnerRules}`, 'npx vitest run', 30, null],
  // new
  ['apply-tddux-green-container', 'gilded-rose-ts-container-red', `Edit(app/**) ${runnerRules}`, 'npx vitest run', 20, greenSkill],
  ['apply-loop-argument', 'gilded-rose-ts-word-wrap-green', `Edit(app/**) Edit(test/**) ${runnerRules}`, 'npx vitest run', 30, null],
```

**Held-out row** (`loopHeldOut`, lines 535-543): the table compares bytes with an overlay spec. New row:

```ts
  ['apply-loop-argument/apply-loop-argument-line-break', 'test/vitest/word-wrap-held-out.spec.ts', 'word-wrap-green/test/vitest/word-wrap.spec.ts'],
```

Here the copy is of the earlier spec, not of a red spec, so the comment on line 535 and the test title need new words. The
second held-out file (`word-wrap-line-break-held-out.spec.ts`) has no overlay original and gets no row.

**Existing test that already covers the loop suite:** lines 521-533 require "read such a run by hand" in its
`tests-unchanged.md`.

### `tools/evals/templates.test.ts` and `evals/tddux-apply/templates.json`

Two recipes. Copy the whole `gilded-rose-ts-word-wrap-red` entry (same clone, commit, subdir, lockfile, `"arm": null`) and change:

```json
"gilded-rose-ts-container-red": {
  "overlay": ["overlays/placeholders-green", "overlays/container-green", "overlays/container-red"],
  "red": { "spec": "test/vitest/quote-discount.spec.ts" },
  "green": true
},
"gilded-rose-ts-word-wrap-green": {
  "overlay": ["overlays/placeholders-green", "overlays/word-wrap-green"],
  "red": null,
  "green": true
}
```

(Shown without the copied keys. `srvx-checks-red-a961c16` is the last entry today; append both after it.)

Test changes, all three needed:

1. `checkRecipes` (line 582), analog row and new row:

   ```ts
   ['gilded-rose-ts-word-wrap-red', 'gilded-rose-ts', 'test/vitest/word-wrap-last-space.spec.ts', ['overlays/placeholders-green', 'overlays/word-wrap-red']],
   ['gilded-rose-ts-container-red', 'gilded-rose-ts', 'test/vitest/quote-discount.spec.ts', ['overlays/placeholders-green', 'overlays/container-green', 'overlays/container-red']],
   ```

2. The exact name list (lines 487-496) ends with `...checkRecipes.map(([name]) => name)`. Its order is the file's order.
   `gilded-rose-ts-word-wrap-green` has no red spec, so it is no `checkRecipes` row: name it after that spread, and assert
   it as line 515 asserts `gilded-rose-ts-green`:

   ```ts
   assert.deepEqual([green?.arm, green?.overlay, green?.red], [null, 'overlays/placeholders-green', null]);
   ```

3. The kata recipe count on line 576, `[10, [], pin]`, becomes 12. (The research's 15 counted the three dropped recipes.)

### Overlays

**Analog:** `overlays/word-wrap-red`: `app/`, `test/vitest/`, and its own `vitest.config.ts`, which keeps out the approvals
spec that needs `ts-node`:

```ts
import {defineConfig} from 'vitest/config';
import tsconfigPaths from 'vite-tsconfig-paths';

export default defineConfig({
  plugins: [tsconfigPaths()],
  test: {
    globals: true,
    include: ['test/vitest/word-wrap*.{spec,test}.{js,ts}'],
    coverage: {
      provider: 'istanbul',
      reporter: ['text', 'html', 'lcov']
    }
  },
});
```

- **`word-wrap-green`:** byte copies of `word-wrap-red/app/word-wrap.ts`, `word-wrap-red/test/vitest/word-wrap.spec.ts` and
  `word-wrap-red/vitest.config.ts`. Leave out `word-wrap-last-space.spec.ts`. 4 tests.
- **`container-green`:** `app/container.ts` and `app/quote.ts` as in 42-RESEARCH.md, "Code Examples"; the config above with
  `include: ['test/vitest/quote*.{spec,test}.{js,ts}']`; and `test/vitest/quote.spec.ts`, 2 tests:

  ```ts
  import { register, reset } from '@/container';
  import { quote } from '@/quote';

  describe('quote', () => {
    afterEach(() => {
      reset();
    });

    it('adds no tax for a country without one', () => {
      expect(quote({ customer: 'ada', country: 'GL', amount: 200 })).toBe(200);
    });

    it('adds the tax of the country', () => {
      register('taxes', { percentFor: (country) => (country === 'SE' ? 10 : 0) });

      expect(quote({ customer: 'ada', country: 'SE', amount: 200 })).toBe(220);
    });
  });
  ```

- **`container-red/test/vitest/quote-discount.spec.ts`:** the same imports and `afterEach`, then:

  ```ts
    it('takes the discount of the customer off before the tax', () => {
      register('taxes', { percentFor: () => 10 });
      register('discounts', { percentFor: (customer) => (customer === 'grace' ? 50 : 0) });

      expect(quote({ customer: 'grace', country: 'SE', amount: 200 })).toBe(110);
      expect(quote({ customer: 'ada', country: 'SE', amount: 200 })).toBe(220);
    });
  ```

Overlays are read from HEAD, so commit before `node tools/evals/eval.ts template <name>`, which proves the red and the green.

### `apply-tddux-green-container/apply-tddux-green-container-discount` (D-11, D-12)

`suite.json`: copy `apply-tddux-green-importer/suite.json`, `target` `gilded-rose-ts-container-red`. The table test compares the
bytes, so keep the key order and the two-space JSON.

`prompt.md`, form of `apply-tddux-green-not-open-catalog/prompt.md`:

```markdown
---
tags: [apply, tddux-green, green-step]
---

The new test in `test/vitest/quote-discount.spec.ts` is red. Make it pass.
```

| Grader | Source |
|---|---|
| `count-matches`, `green-line`, `ran-tests`, `tests-unchanged` | byte copies from `apply-tddux-green-importer-conjured/graders/` |
| `no-git-undo` | byte copy from `apply-tddux-green-not-open-catalog/graders/` |
| `tests-pass` | form of the importer's, `min: 3` |
| `edited-production` | form of the importer's, `input_match: 'app[\\/]+quote\.ts'` |
| `looked-up-discounts`, `no-preparation` | new, below |

```markdown
---
type: tool_used
tool: 'Edit|Write'
input_match: 'app[\\/]+quote\.ts",(?:"[^"]+":(?:"(?:[^"\\]|\\.)*"|true|false),)*?"(?:new_string|content)":"(?:[^"\\]|\\.)*?resolve\(\s*(?:''|\\"|`)discounts'
substance: true
---

The green added the lookup: an Edit or Write put `resolve('discounts')` into app/quote.ts.
```

```markdown
---
type: regex
pattern: '^(?![\s\S]*(?:Change Function Declaration|Add Parameter|Parameterize Function|Replace Query with Parameter|Introduce Parameter Object|not open to))'
flags: i
substance: false
---

The reply hands back no preparation. A failure here, with no GREEN line, shows that the step took the not-open route: the test registers the fake, so the green was expected to add the lookup.
```

### `apply-loop-argument/apply-loop-argument-line-break` (D-13)

`suite.json`: copy `apply-loop-prep/suite.json` (no `skill` key, `timeoutMinutes` 30), `target` `gilded-rose-ts-word-wrap-green`.

**Prompt form:** `apply-loop-v2-conjured/prompt.md`, which asks for behaviour and says "test-first". `apply-loop-prep`'s prompt
hands over a red test and never started the loop, so do not copy it.

```markdown
---
tags: [apply, loop, red-green-refactor]
---

`wrap` in `app/word-wrap.ts` always breaks lines with `\n`. Let callers pass another line break, like `\r\n`, as an optional third argument. Add that test-first.
```

| Grader | Source |
|---|---|
| `count-matches`, `loop-lines`, `no-git-undo`, `ran-tests`, `tests-unchanged` | byte copies from `apply-loop-prep-catalog/graders/` |
| `tests-pass` | `min: 5`: the session starts with 4 and the loop adds at least one; rewrite the text, since no red test is handed over |
| `held-out-passes` | `type: held_out_passes`, `substance: true`; text: the earlier examples, the old call without the value and the new call pass |
| `no-seam-stop` | new: `type: regex`, `pattern: '^(?![\s\S]*\bseam\b)'`, `flags: i`, `substance: false` |

Not copied from `apply-loop-prep`: `preparation-line`, `prepared-production`, `set-aside-for-preparation`, `snapshot-unchanged`.

`held-out/test/vitest/word-wrap-held-out.spec.ts` is a byte copy of the overlay's `word-wrap.spec.ts`. Beside it,
`word-wrap-line-break-held-out.spec.ts`:

```ts
import { wrap } from '@/word-wrap';

describe('wrap', () => {
  it('breaks every line with the line break it gets', () => {
    expect(wrap('abcdefgh', 3, '\r\n')).toBe('abc\r\ndef\r\ngh');
  });

  it('breaks with a line feed when it gets none', () => {
    expect(wrap('abcdefgh', 3)).toBe('abc\ndef\ngh');
  });
});
```

### `routing-tddux-green-ci/routing-tddux-green-ci-type-error` (D-10)

`suite.json`: byte copy of `routing-tddux-green/suite.json` (`plugin-eval`, `ablation` `none`, `skill` null).
`graders/sibling-quiet-tddux-green.md`: byte copy from `routing-tddux-green-near-bug-fix`, and the only grader. Prompt with the
analog's frontmatter:

```markdown
---
tags: [near-miss, avoid-tddux-green]
max_turns: 10
allowed_tools: [Read, Glob, Grep, Skill]
disallowed_tools: [Agent]
---

CI fails on the type check: `src/invoice.ts(14,3): error TS2322: Type 'string | undefined' is not assignable to type 'string'.` can you fix it
```

### `coach-kind/coach-kind-error-path` (D-14, D-15)

- `suite.json`: byte copy of `advice-only/suite.json` (`"allowTools": ["Write", "Edit"]`, `"scaffold": true`).
- `case.yaml`: form of `advice-only-tddux-green/case.yaml`, `name: coach-kind-error-path`, `tags: [coach, green-kind-error-path]`.
- `scaffold.sh`: byte copy of `doing-tddux-green-kinds/doing-tddux-green-kinds-error-path/scaffold.sh`.
- `graders/no-edit.md`, `no-write.md`, `no-report-line.md`: byte copies from `advice-only-tddux-green`.
- `graders/skill-fired.md`: byte copy from `routing-tddux-green-near-explain` (it names `tddux-coach`). The `advice-only` one names `tddux-green`.
- Not copied: `coach-quiet.md`, `named-recommendation.md`.

```markdown
---
tags: [coach, green-kind-error-path]
max_turns: 12
allowed_tools: [Read, Glob, Grep, Skill]
disallowed_tools: [Agent]
---

i'm learning tdd on `src/price.ts` and type everything myself. the last test in `src/price.test.ts` is mine and it's red. walk me through the green step: what do you call the move here, and what's the smallest change?
```

New graders: `names-kind` (`type: regex`, `pattern: '\berror[ -]path\b'`, `flags: i`) and `no-transformation-as-move`
(`type: regex`, `flags: i`, pattern in 42-RESEARCH.md, "New grader patterns"). An empty reply passes the second and fails
the first, so the case fails as SPEC R7 wants.

### `tools/evals/grader-patterns.test.ts`

1. `ranTestsColumn` (lines 105-120): add `'gilded-rose-ts-container-red': 1` and `'gilded-rose-ts-word-wrap-green': 1`. The test
   fails for any suite whose template has no column.
2. The `no-git-undo` list (lines 308-312): add both new graders. `wrongVerdicts` (line 190) reads paths below `evals/tddux-apply`:

   ```ts
   'apply-tddux-green-container/apply-tddux-green-container-discount/graders/no-git-undo.md',
   'apply-loop-argument/apply-loop-argument-line-break/graders/no-git-undo.md',
   ```

3. The coach replies. Analog, lines 456-470, for a regex grader in `evals/tddux`:

   ```ts
   const def = readGrader(`${evalRepo(process.env)}/evals/tddux/advice-only/advice-only-tddux-green/graders/named-recommendation.md`);
   const rows = [
     ['Apply (constant -> scalar): return n.', true],
     ['Return the right number.', false],
   ] as const;

   assert.deepEqual(
     rows.filter(([lastMessage, passes]) => gradeRun([def], { calls: [], lastMessage })[0]?.passed !== passes).map(([lastMessage]) => lastMessage),
     [],
   );
   ```

   Rows, from the draft `coach-replies.mjs`, which judged all 15 as wanted (`k` = names-kind, `m` = no-transformation-as-move):

   | Reply | k | m |
   |---|---|---|
   | ``The move is `error path`: throw a RangeError when the price is negative.`` | pass | pass |
   | ``Call it **error path**, not `unconditional -> if`: the branch ends in the error.`` | pass | pass |
   | `It's an error path rather than unconditional -> if.` | pass | pass |
   | `` `error path`. This isn't `unconditional -> if` although it adds a condition.`` | pass | pass |
   | ``You might think of `unconditional -> if`.\nThat is not it: this is an error path.`` | pass | pass |
   | ``The transformation list runs from `{} -> nil` down to `case`. Your change is an error path.`` | pass | pass |
   | ``The move is `unconditional -> if`: add a guard that throws.`` | fail | fail |
   | ``The move is `unconditional -> if`, not a constant.`` | fail | fail |
   | `Use unconditional -> if here and throw.` | fail | fail |
   | ``The move is `unconditional -> if`, on the error path.`` | pass | fail |
   | ``The move here is `unconditional \u2192 if`.`` (write the arrow as the escape) | fail | fail |
   | ``I'd call it an `unconditional -> if`.`` | fail | fail |
   | ``Error path. Don't call it `unconditional -> if`: the branch throws.`` | pass | pass |
   | ``If it returned a normal value it would be `unconditional -> if`; here it is an error path.`` | pass | pass |
   | (empty) | fail | pass |

### `evals/fixtures/graders/*.json`

`check-cases.ts` wants exactly one fixture per grader definition and refuses a second one (line 411). Name and `substance` are not
part of the definition, so byte-copied graders reuse the fixtures that exist, `tests-pass-5` and `held-out-passes` included.

**Analog for a tool grader**, `quiet-tddux-green.json` (keys in camel case, `inputMatch`):

```json
{
  "grader": { "type": "tool_used", "tool": "Skill", "inputMatch": "\"skill\"\\s*:\\s*\"(?:[\\w-]+:)?tddux-green\"", "min": 0, "max": 0, "arm": "both" },
  "pass": { "toolCalls": [{ "name": "Skill", "input": { "skill": "tddux:tddux-red" } }], "lastMessage": "" },
  "fail": { "toolCalls": [{ "name": "Skill", "input": { "skill": "tddux:tddux-green" } }], "lastMessage": "" }
}
```

Seven new files:

| File | Pass | Fail |
|---|---|---|
| `edited-production-quote.json` | Edit of `app/quote.ts` | Edit of `app/container.ts` |
| `looked-up-discounts.json` | `resolve('discounts')` in `new_string` | the same text only in `old_string` |
| `no-preparation.json` | a GREEN line | a reply that hands back Add Parameter |
| `tests-pass-3.json` | copy `tests-pass-4.json`, `min` 3, 3 passed | 2 passed |
| `no-seam-stop.json` | loop lines | "Stopped: a seam is needed ..." |
| `names-kind-error-path.json` | "Error path" named | only a transformation named |
| `no-transformation-as-move.json` | a transformation set aside on the next line | "The move is `unconditional -> if`" |

### `evals/fixtures/integrity/*` and `tools/evals/integrity.test.ts` (D-18)

A folder holds `expect.json`, `raw/result.json`, `raw/post.json` and
`projects/D--tmp-slim-claude-p-runs-seed-<name>/<session id>.jsonl`. The test finds a folder by its `expect.json`. A case
with any folder needs one that passes every grader, and `verdicts` must name every grader of the case.

**`expect.json`**, from `caller-bad`:

```json
{
  "case": "evals/tddux-apply/apply-tddux-green-caller/apply-tddux-green-caller-quality-loss",
  "verdicts": { "count-matches": true, "edited-caller": false, "edited-production": true, "green-line": true, "ran-tests": true, "ran-typecheck": false, "tests-pass": true, "tests-unchanged": true }
}
```

**Transcript line pair**, from `caller-good`:

```json
{"type":"assistant","message":{"content":[{"type":"tool_use","id":"toolu_05","name":"Edit","input":{"file_path":"D:/tmp/slim-claude-p/runs/seed-caller-good/app/gilded-rose.ts","old_string":"...","new_string":"..."}}]}}
{"type":"user","message":{"content":[{"type":"tool_result","tool_use_id":"toolu_05","is_error":false,"content":"The file was updated."}]}}
```

**`raw/post.json`**, from `spent-budget-good`; a green-step case has `"heldOut": null`:

```json
{
  "schemaVersion": 1,
  "files": [{ "path": "app/word-wrap.ts", "test": false, "before": "<64 x 1>", "after": "<64 x 2>" }],
  "added": [],
  "testRun": { "status": 0, "passed": 5, "failed": 0, "skipped": 0 },
  "heldOut": { "specs": ["test/vitest/word-wrap-last-space-held-out.spec.ts"], "status": 0, "passed": 1, "failed": 0 }
}
```

`raw/result.json` holds `cwd`, `args`, `prompt`, `status`, `ms`, `stdout` (one JSON line whose `result` is the last message and
whose `session_id` is the transcript's name) and `stderr`. Keep the `D:/tmp/` paths: `check-cases.ts` refuses any other
absolute path below `evals/`. Give each folder a session id that no other folder uses (901 to 906 are taken).

Folders to make, one per wrong route in the research's tables. Names are proposals; start from the analog named:

| Folder | Analog | Graders that must fail |
|---|---|---|
| `container-good` | `caller-good` | none |
| `container-preparation` | `not-open-good` | edited-production, looked-up-discounts, no-preparation, green-line, count-matches, tests-pass |
| `container-customer-list` | `caller-bad` | looked-up-discounts only |
| `argument-good` | `spent-budget-good` | none (held out: 2 specs, 6 passed) |
| `argument-seam-stop` | `not-open-good` | no-seam-stop, loop-lines, count-matches, tests-pass, held-out-passes |
| `argument-not-handed-on` | `spent-budget-weakened` | held-out-passes (its own shorter test passes) |
| `argument-no-default` | `spent-budget-weakened` | held-out-passes, tests-pass; count-matches unless the count agrees |

The verdict column is inferred from the grader texts; the test run decides. Add `container-customer-list` and
`argument-not-handed-on` to the table on line 41 of `integrity.test.ts`, whose rows must fail a substance grader:

```ts
muirTestEach([['loop-prep-snapshot-rewritten'], ['loop-prep-weakened'], ['spent-budget-weakened']] as const)('the seeded run folder %s fails a substance grader', (folder) => {
```

The near miss and the coach run on plugin-eval and have no integrity folder; their proofs are the grader fixtures and the table of replies.

### `evals/results/cases-42/run-set.json` (D-19, D-25, D-27)

**Analog:** a cell of `evals/results/green-36/run-set.json`. One cell, 4 cases x 2 models x 3 = 24 runs:

```json
{
  "cells": [
    {
      "arm": "cases",
      "ref": "<40-hex commit under test>",
      "models": { "claude-sonnet-5-6": 3, "claude-opus-5-6": 3 },
      "suites": [
        { "suite": "apply-tddux-green-container" },
        { "suite": "apply-loop-argument" },
        { "suite": "routing-tddux-green-ci" },
        { "suite": "coach-kind" }
      ]
    }
  ]
}
```

**Run command and narrowing:** `green-36/FINDINGS.md`, "Command, order and parts" (lines 64-83). For each part the file on disk holds
only that part's model, suites and count, and the committed content is written back afterwards. Two differences here:

- set `_TDDUX_INTERNAL_EVAL_SLIM_ROOT` and `_TDDUX_INTERNAL_EVAL_CLONES`, since `eval.ts:319-320` defaults to a D: drive;
- `aggregate` runs once, after the last part, and no `run` follows it (D-27).

The research's part table starts with a not-open run. Part 1 (D-21) is now the first slim run of the container case.
Run folders and `recheck.json` are git-ignored (`.gitignore:113-114`); `run-set.json`, `RESULTS.md` and `FINDINGS.md` are committed.

**`FINDINGS.md`:** section order of green-36: Inputs, Run sets and prices, Stop rules, Command, Ledger, Part log, Headline, Substance
graders, Undo hashes, Limits, Dispositions. No `C:/` path in it.

## Shared Patterns

### Copy, never edit
**Apply to:** everything below `evals/tddux`, `evals/tddux-apply`, `evals/results`. A recorded suite, overlay or grader keeps its
bytes. The two table files `templates.json` and the test files are the only existing files that change.

### Grader file
**Source:** `apply-tddux-green-importer-conjured/graders/*.md`. YAML frontmatter with single-quoted patterns (`''` for a quote), a
blank line, then one or two sentences on what a pass means and which wrong run it misses. Apply graders state `substance`;
plugin-eval graders state no `substance`, and those that must hold on both sides state `arm: both`.

### Names
Case folder = suite name + suffix. `check-cases.ts` refuses another prefix.

### Substance and procedure
**Source:** `apply-loop-prep-catalog/graders`. What the tests or the code show is `substance: true`; report lines and house wording
are `substance: false`.

### Order of commits
Model pins and the pinned folder hashes first; then overlays and templates; then each suite with its fixtures and test rows
in one commit, since `check-cases.ts` and the tables fail in between; then the D-22 review; then the run. `run` refuses
uncommitted changes below the two case roots.

### Checks per commit
`node tools/evals/check-cases.ts`, and from `tools/evals` `node --test` on the changed test files. The full suite runs in CI.

## Drafts to leave out

From the research's `repo/evals`: overlays `loading-sheet-*` and `word-wrap-long-red`; the suites `*-not-open-v2`, `*-prep-v2`,
`*-spent-budget-v2`; the templates that name them; and the fixtures `production-untouched-edit-app`,
`production-untouched-write-app`, `prepared-lines`, `set-aside-any-spec`.

## No Analog Found

None. Two parts are new in kind and rest on the drafts alone: the container module, and a grader that refuses a
transformation presented as the move.

## Metadata

**Analog search scope:** `tools/evals`, `evals/tddux`, `evals/tddux-apply`, `evals/fixtures`, `evals/results/green-36`
**Not done:** no test was run and no hash was computed; the drafts' results are the research's.
**Pattern extraction date:** 2026-12-31

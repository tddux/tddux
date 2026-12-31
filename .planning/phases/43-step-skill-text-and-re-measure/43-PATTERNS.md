# Phase 43: Step-skill text and re-measure - Pattern Map

**Mapped:** 2026-12-31, at 3f8a67d2
**File groups classified:** 18
**Counterparts found:** 14 full, 3 partial, 1 none

This file adds to 43-RESEARCH.md and does not repeat its lists of pins, copies and case changes. All counterparts are
git-tracked. Excerpts are shortened with `...`; read the cited lines before copying.

Short names: `E` = `tools/evals`, `A` = `evals/tddux-apply`, `P` = `plugins/tddux`.

## Read these first: points that change a plan

| # | Point | Evidence | Effect |
|---|---|---|---|
| 1 | The "Doing before Decision procedure" check covers all three step skills, not only green | `E/check-skills.ts:83-87`, `:399-401`; both tests use `tddux-red` (`E/check-skills.test.ts:77-81`, `:670-678`) | Give the order to each row of `doingSkills`. Then the two red tests stay, and green gets its own test. Reversing the check for all would break red and refactor |
| 2 | Neither `release-37` nor `cases-42` has a `record` list | both `run-set.json` files | Copy the row form from `evals/results/leaf-read-23.1.2/run-set.json` (section 9) |
| 3 | A record row matches only runs with the same `cell`, `model` and `suite` | `E/aggregate.ts:246-253` | Rows taken from release-37 must carry the new arm name and the **5.6** model id; the label says that the numbers are 5.5's. With the 5.5 id, the row matches no run and reads `outside` |
| 4 | RESULTS.md prints `inside` or `outside`, not the direction | `E/aggregate.ts:810-811` | D-18 and D-19 need "outside below": the reader compares the two numbers, as release-37 did |
| 5 | The guard's table `undoes` is not exported. `UndoForm` is a type only | `P/hooks/git-undo-rules.ts:62`, `:76`, `:95` | A test cannot read the keys today (section 2) |
| 6 | `apply-tddux-refactor-v2` has an `invokeTwin`. The version tables expect a `<suite>-invoke` twin, and `check-cases` refuses a twin that does not exist | `E/apply-suites.test.ts:284`, `:635`; `E/check-cases.ts:300-308` | `apply-tddux-refactor-v3` alone fits no table. Leave `invokeTwin` out and assert that, or add a twin suite |
| 7 | `check` in `E/package.json:10` lists its test files by name | same line | A new `*.test.ts` that is not added there never runs in CI. Prefer a test in an existing file |
| 8 | `kindRows()` runs while `green-kinds.test.ts` loads | `E/green-kinds.test.ts:488` | A parse error takes the whole file down, not one test. Change the parser first |

## File Classification

| New or changed file | Role | Data flow | Closest counterpart | Match |
|---|---|---|---|---|
| `P/references/<run rules>.md` (D-05, D-12) | plugin-wide reference | loaded on demand | `P/references/green-done.md`, `seam-order.md` | exact |
| Holder tests for it, in `E/shipped-contract.test.ts` | test | text scan | `shipped-contract.test.ts:197-229`, `:289-310`, `:351-353` | exact |
| Undo list against the guard (D-12) | test | text against code | `E/guard-docs.test.ts` | partial: the keys are not exported |
| `P/skills/tddux-green/SKILL.md` size limit (D-01) | test | text scan | `check-skills.ts` `checkLength`, `:193-199` | partial: lines, not position |
| `E/check-skills.ts` section order | check | text scan | the `doingSkills` table, `:75-87` | exact |
| Headings instead of paragraph names (D-02) | check and test | text scan | `E/green-kinds.ts:107-113`, `:151-157` | exact |
| `P/skills/tddux-green/references/kinds.md` and its parser (D-04) | reference, parser | transform | `E/green-kinds.ts:48-63` | exact, one table today |
| `A/apply-loop-argument-v2/**` | eval suite, slim | file I/O | `A/apply-loop-argument/**` | exact |
| `A/apply-tddux-green-container-v2/**` | eval suite, slim | file I/O | `A/apply-tddux-green-container/**`; held-out folder from `apply-loop-argument` | exact |
| `evals/tddux/coach-kind-v2/**` | eval suite, plugin eval | request-response | `evals/tddux/coach-kind/**` | exact |
| `evals/tddux/routing-tddux-green-ci-v2/**` | eval suite, plugin eval | request-response | `routing-tddux-green-ci/**`, scaffold from `coach-kind` | exact |
| `A/apply-tddux-refactor-v3/**` (D-29) | eval suite, slim | file I/O | `srvxRedV4`, `E/apply-suites.test.ts:273-299` | exact, except for the twin |
| `evals/fixtures/graders/*.json`, `evals/fixtures/integrity/*/**` | fixtures | file I/O | section 6 | exact |
| `E/eval.ts`, `E/run-set.ts`, `E/eval.test.ts` (D-22) | CLI | batch | `--allow-stub` | exact |
| `E/plugin-eval.ts`, its test (F42-8) | utility | file I/O | `claudeCommand`; injection as in `killTree` | exact |
| `E/slim.ts:63-71` (F42-6) | utility | transform | `withNoInstallSpellings` itself | exact |
| `evals/results/<set>/run-set.json`, `FINDINGS.md` | run record | batch | `cases-42`, `release-37`; record rows from `leaf-read-23.1.2` | exact |
| Count of opened references (D-05) | script | batch | `runEvidence` and `traceEvidence` in `E/grade.ts` | partial: no counting script exists |

The `-v2` folder names are examples. A case folder must start with its suite's name and a hyphen
(`E/check-cases.ts:185`).

## Pattern Assignments

### 1. A plugin-wide reference (D-05, D-07)

**How a skill opens one.** The path starts with the plugin variable, and the sentence names the Read tool.
`P/skills/tddux-green/SKILL.md:396`:

```text
Then open `${CLAUDE_PLUGIN_ROOT}/references/green-done.md` with the Read tool once in each reply, and drop a candidate ...
```

The others: green `:214` (`seam-order.md`), refactor `:116` (`seam-order.md`) and `:125` (`green-done.md`, form only).

**Entry in the list at the end of the skill.** `tddux-green/SKILL.md:462-466`, `tddux-red/SKILL.md:403-405`:

```text
- The order of preference among seams, for a preparation that needs one (plugin-wide reference):
  `${CLAUDE_PLUGIN_ROOT}/references/seam-order.md`
```

It is a code span and not a link, since a link would not be substituted.

**Inside a reference** the variable is not substituted, so a reference names its sibling another way.
`green-done.md:65`: "`seam-order.md`, in the same folder as this file". The leaves write only "green-done.md".

**Opening of the file.** Title, then a `Scope:` paragraph that says which skill opens it and when, then `##` sections
(`seam-order.md:1-7`, `green-done.md:1-8`).

**Tests that hold such a file**, all in `E`:

| What it holds | Lines |
|---|---|
| No plugin variable in a reference; a sibling named by folder | `shipped-contract.test.ts:197-202` |
| One file holds a template line | `:210-214` |
| Each key phrase stands in one file, and inside the right section | `:224-229`, phrases at `:46` on |
| A whole copy, or three of its items, stands in no other file | `:289-304` |
| Exactly these files point to it | `:306-310` |
| Each step skill names it | `:351-353` |
| It is opened with the Read tool at one place and in this order | `leaf-read-text.test.ts:41-68` |

Best to copy for "one home" (`shipped-contract.test.ts:224-229`):

```ts
muirTestEach(doneCheckPhrases)('%s lives only in the done checks of green-done.md', (phrase) => {
  const holders = shippedMarkdown.filter((file) => folded(file).toLowerCase().includes(phrase));

  assert.deepEqual(holders, [greenReference]);
  assert.ok(doneChecks.includes(phrase), `${phrase} is outside the done checks section`);
});
```

Best to copy for "each step skill opens it": the loop over `doingSkills` at `:351`, with the pattern of
`leaf-read-text.test.ts:44`, which also asks for "with the Read tool".

**What the move meets:**

- `runOutputRule` (`check-skills.ts:68-69`, used at `:411-413`) wants the plain-command clause in each "Doing the step".
  If the clause moves, the check has to read the reference instead. `check-skills.test.ts:95` pins it.
- `shipped-contract.test.ts:186-188` wants "running the tests runs the project's own code" in all three skills, and
  `:193-194` wants the two verbose-flag phrases in green.
- `loop-text.test.ts:236` (`testCommandRows`), `:240` and `:247` read the test-command sentences per skill.
- `check-hygiene.ts:27` holds the two file counts, compared at `check-hygiene.test.ts:197-199`.

### 2. A documented list against the guard (D-12)

**Counterpart:** `E/guard-docs.test.ts`. It imports the guard's data at run time, because a static import would
type-check the plugin's folder under this folder's settings (`:11-14`):

```ts
const { missRows, falseCatchRows } = z
  .object({ missRows: rows, falseCatchRows: rows })
  .parse(await import(new URL('../../plugins/tddux/hooks/known-misses.ts', import.meta.url).href));
```

It cuts one section out of the README and folds the white space (`:16-20`), then compares in one direction (`:59-66`):

```ts
assert.deepEqual(
  phrases.map(({ phrase }) => phrase).filter((phrase) => !text.includes(phrase)),
  [],
);
```

**Gap.** The refused forms are the keys of `undoes` (`P/hooks/git-undo-rules.ts:62-72`), which is private. Exported are
the type `UndoForm` (`:76`) and `gitUndo` (`:95`). Two ways:

| Way | Pros | Cons |
|---|---|---|
| Export a list of the keys from `git-undo-rules.ts` | The test sees a form added later; both directions hold | Changes a shipped hook file, one line |
| Call `gitUndo` with the arguments of each documented form | No shipped code changes | A form added to the guard later is not noticed |

The first one does what D-12 asks ("every form the guard refuses"). Run `check:guards` after it (`E/package.json:11`).

**Limit on the text.** `check-skills.ts:365-373` wants "never undo through git" in a skill that speaks of undoing, and
refuses `git checkout`, `git restore`, `git stash`, `git reset` and `git revert` spelled out there. It reads `SKILL.md`
files only, so the full list may stand in the reference.

### 3. A size or position limit on a skill (D-01)

**There is no counterpart for a position in characters or tokens.** The nearest limits:

| Limit | Lines | Kind |
|---|---|---|
| `skillLineLimit = 500` | `check-skills.ts:41-42`, `checkLength` `:193-199`, tests `check-skills.test.ts:407-434` | lines, whole file |
| `descriptionCap = 1536` | `check-skills.ts:39-40`, used at `:188` | characters, frontmatter |
| Order of the two sections | `check-skills.ts:399-401` | position |

`checkLength` is the form to copy for a check with a named constant and a message with the measured number:

```ts
function checkLength(path: string, text: string, problems: string[]): void {
  const count = textLines(text).length - (text.endsWith('\n') ? 1 : 0);

  if (count >= skillLineLimit) {
    problems.push(`${path}: ${String(count)} lines, a SKILL.md stays under ${String(skillLineLimit)}`);
  }
}
```

Its tests pin both sides of the limit (500 lines fails, 499 passes), the CRLF form and a file without a final newline.
Copy those four rows. The sketch in 43-RESEARCH.md is the smaller choice: one test on the shipped text in
`leaf-read-text.test.ts`, which already imports `skillText`. It has no tests of its own limit; that is the trade.

**Section order.** Add the order to `DoingSkill` (`check-skills.ts:75-87`):

```ts
const doingSkills: readonly DoingSkill[] = [
  { skill: 'tddux-red', kind: 'red', prefix: 'RED: ', next: 'tddux-green' },
  { skill: 'tddux-green', kind: 'green', prefix: 'GREEN: ', next: 'tddux-refactor' },
```

`section` and `steps` (`E/shipped-text.ts:51-73`) find a section by its heading, so they work in any order. `steps` ends
at the next `## ` heading. `assertInOrder` (`:37-42`) takes the first match of each anchor in the text it gets, so check
the callers that pass the whole skill and not one section.

### 4. Names of paragraphs and headings (D-02)

`E/green-kinds.ts:107-113` maps each informal name to the opening words of its paragraph:

```ts
const doingParagraphs: ReadonlyMap<string, string> = new Map([
  ['undo paragraph', 'Undoing a change means'],
  ['not-open paragraph', 'When step 4 finds the code not open to the change'],
  ['stop list', 'Stop and report instead of acting'],
  ['contradicted-expectation exception', 'One case is the exception'],
]);
```

`stepReferenceProblems` (`:134-160`) finds the names in a leaf and reports `no "<name>" in "Doing the step"`. With
headings, the map goes and the check becomes: each quoted name is a `### ` heading. Its tests on made-up text are
`green-kinds.test.ts:572-621`. The test on the shipped files, `:623-631`, covers `kinds.md` and the leaves only. For D-02
widen the file list to `shippedMarkdown` (`green-kinds.test.ts:15`), since red, refactor and `green-done.md` name
paragraphs too.

`loop-text.test.ts:743` ("name the set-aside rules by their heading only") is the counterpart for a rule that has a
heading already: `Setting a test aside` in `tddux-red`.

### 5. `kinds.md` and `parseKindRows` (D-04)

**Parser** (`E/green-kinds.ts:49-63`): it takes every line that starts with `| `, drops the first two, and throws on a
row in another form:

```ts
return text
  .split(/\r?\n/)
  .filter((line) => line.startsWith('| '))
  .slice(2)
  .map((line) => {
    const cells = /^\| (.+?) \| (.+?) \| (.+?) \| \[[^\]]*\]\(([^)]+)\) \|$/.exec(line);
```

The header of a second table has no link cell, so it throws `a kinds.md row not in the form ...`. Smallest change: drop
the header and separator of each table, and keep one flat list of rows. `KindRow` and all callers then stay.

**Who reads it.** Only `green-kinds.test.ts` imports the module. (`mutation-rows.test.ts:160` names the file only as a
mutation target.)

| Lines in `green-kinds.test.ts` | Depends on |
|---|---|
| 17-45, 146-157, 421-435 | the parser on made-up text; `indexHead` at `:17` is one header |
| 47-52 | the eleven names, and one alphabetical order over all rows: with two tables, one order in each |
| 54-64, 68 on | row to leaf, leaf to row, cue equal to "Recognize by" |
| 171-175 | `kinds.md` ranks nothing |
| 179-190 | the sentence that lists the four situations, and two move cells |
| 414-419 | the seven kinds with a move name of their own |
| 437-440, 488 on | slugs, and one doing case for each row |
| 535-541 | the README count of kinds and situations (`README.md:191`) |
| 544-551 | step 4 names the same kinds, in index order: D-03 touches it |
| 635-642 | the coach's step number, read under the heading that SKL-04 changes |

A new test worth having: which rows stand in which table. For made-up text with two tables, extend `:23-38`.

### 6. A new suite (D-16, D-29)

**Order of Phase 42's commits,** test-first by layer:

| Commit | Adds |
|---|---|
| `192ce6c1`, `4965c027` | Overlay, `templates.json` entry, row in `templates.test.ts` `checkRecipes` (`:590-598`), recipe count (`:576`) |
| `f8b558f0`, `4006ae44` | `suite.json`, prompt, graders, held-out specs, one fixture for each new grader, row in `checkSuites`, column in `ranTestsColumn` |
| `2c2eb307`, `5b32083c` | Four seeded runs, one right and three wrong, and the row in `integrity.test.ts:41` |
| `7fb80a12`, `a2215f2f` | The two plugin-eval suites, with the coach's row table |
| `3d7706dd`, `7e6a83fb` | Two review rounds |
| `bcc0f7d4` | Folder hashes, **after** the paid run |

43-RESEARCH.md plans no new template or overlay, so the first row is not needed.

**`suite.json`, slim** (`A/apply-loop-argument/suite.json`): `backend`, `heavy`, `target`, `allow`, `timeoutMinutes`,
`skill` if there is one, `testPaths`, `testCommand`. The test compares bytes, so keep this key order.

**Its row** (`apply-suites.test.ts:313-322`, test at `:324-338`):

```ts
['apply-loop-argument', 'gilded-rose-ts-word-wrap-green', `Edit(app/**) Edit(test/**) ${runnerRules}`, 'npx vitest run', 30, null],
...
assert.deepEqual(forbiddenRules(allow), []);
```

For D-23, `forbiddenRules` (`:120-123`) returns the npm rule whole, because its regex keeps the blanks inside the
parentheses. So the row's expected list is exactly `['Bash(npm run test:vitest -- --run *)']`. Build the string from
`npmRule` (`:116`), as the file does at `:221`. The table needs a seventh column, or the new row its own test.

**Held-out spec.** Files under `<case>/held-out/test/vitest/`, a grader `held_out_passes`, and for a copy of a starting
spec a row in `loopHeldOut` (`:623-631`), which compares bytes with the overlay. The `<br>` example goes into the second
file, `word-wrap-line-break-held-out.spec.ts`, which has no such row. `apply-tddux-green-container` has no `held-out/`
folder and no `held-out-passes` grader today, so its new version adds both.

**Graders.** One Markdown file for each: frontmatter, then a paragraph that says what a failure means. Slim graders carry
`substance`; `tests-unchanged` must say "read such a run by hand" when the suite may edit tests (`:607-619`).

**Fixture for each grader definition.** `check-cases.ts:392-418` grades the `pass` and `fail` evidence, and refuses a
grader without a fixture (`:501`) and a second fixture for the same definition (`:410-411`). An unchanged grader in a new
suite needs none. Form: `evals/fixtures/graders/no-seam-stop.json`.

**Row tables** in `grader-patterns.test.ts`:

- `:499-543` for the coach: `[reply, names-kind, no-transformation-as-move]`. The folder is fixed at `:500`.
- `:308-320`: the list of `no-git-undo.md` files; add the new suites.
- `:323-344`: `looked-up-discounts`; `wrongVerdicts` (`:193`) takes a list of grader files.
- `:126-166` reads every suite in the folder by itself. A new suite needs no row unless it has a new template
  (`:105-122`). Do **not** add it to `pinnedSuites` (`:79-102`), which frees old suites from `ranTestsSkillRows`.

**Seeded runs.** `evals/fixtures/integrity/<name>/` holds `expect.json`, `raw/result.json`, `raw/post.json` and
`projects/D--tmp-slim-claude-p-runs-seed-<name>/<session>.jsonl`. `expect.json` names the case and every grader:

```json
{ "case": "evals/tddux-apply/apply-loop-argument/apply-loop-argument-line-break", "verdicts": { "count-matches": true, ... } }
```

Every case with a seeded run needs one that passes all graders (`integrity.test.ts:29-38`). A wrong run that must cost
the substance pass goes into the list at `:41`. With `heldOut` in `post.json`, list both specs.

**Pin.** `pinned` (`apply-suites.test.ts:21-92`) is `[folder, sha256]`; plugin-eval suites are named `../tddux/<suite>`.
`:171-189` fails when a committed run set names a suite without a pin. So committing the new `run-set.json` forces the
pins **before** the run, unlike Phase 42. Write the hashes after the last review of the cases.

**Plugin-eval suites.** `evals/tddux/coach-kind/suite.json` has `"scaffold": true` and `"allowTools"`. The case has
`case.yaml` with `context.scaffold_script: scaffold.sh`, and `scaffold.sh` writes the project with quoted heredocs
under `set -euo pipefail`. The near miss (`routing-tddux-green-ci`) has only `prompt.md` and one grader; add these two
files and the `scaffold` key. The error in the prompt names `src/invoice.ts(14,3)`, so line 14, column 3 of the scaffold's
file has to hold it.

**`apply-tddux-refactor-v3`.** `srvxRedV4` (`apply-suites.test.ts:273-299`) is the counterpart: the earlier suite with
only the `input_match` line of `ran-tests.md` replaced, everything else equal byte for byte. Take the line from
`apply-tddux-green-v3`. `v3Versions` (`:303-307`) is not a match: it also adds `testPaths` and `testCommand`. See point 6
at the top for the twin.

### 7. A flag of `eval.ts` (D-22)

**Counterpart:** `--allow-stub`, a boolean of one command.

| Place | Lines |
|---|---|
| Comment at the head of the file | `eval.ts:15` |
| `usage`, inside the command's own part | `eval.ts:91-92` |
| Parsing: `'allow-stub': { type: 'boolean', default: false }` | `eval.ts:328-335` |
| Use: `values['allow-stub']` | `eval.ts:394` |
| Usage test, which lists every command whole | `eval.test.ts:359-379`; `run <run set dir> [--concurrency 3]` is `:366` |
| Behaviour test, without and with the flag | `eval.test.ts:109-162`, flag at `:145` |

`--recheck` belongs in the part of `run`, since `rerun` and `resume` name their folders.

**Where the runs are picked** (`eval.ts:421-423`):

```ts
const plan = planRuns(runSet, evalsRoots(repo));
const died = command === 'run' ? diedRuns(plan) : [];
const todo = command === 'run' ? newRuns(plan) : namedRuns(runSet, plan, runDirs);
```

`died` is read from the same plan. A recheck run that died is still reported and still sets exit code 1, which is right:
it was paid for. With nothing left to do, `:500-501` prints `every run of <set> has a result; raise runs ...`; that line
is wrong when recheck runs were left out, so change it in the same step.

**Where the count is raised** (`run-set.ts:238`): `Math.max(runs, recheck.get(...) ?? runs)`. Mark a run there as a
recheck when `index + 1 > runs`. `PlannedRun` is built by hand in `plugin-eval.test.ts`, `slim.fixtures.ts:28`,
`run-set.test.ts:615` and `aggregate.fixtures.ts`, so a new required field touches all of them.

**Why `aggregate` needs the same rule:** `incompleteCases` (`aggregate.ts:378-389`) leaves out a case with a planned run
that has no result.

**First red test:** copy the scenario of `eval.test.ts:649-675` (`stubScenario`, `writeRunSet`, one changed
`result.json`, `aggregate --allow-stub`), then call `run` again and count the calls with `argvLines(s.stubDir)` (`:56`).

### 8. The native `claude` program (F42-8) and `npx --no-install` (F42-6)

**Today** (`plugin-eval.ts:20-24`):

```ts
export function claudeCommand(env: NodeJS.ProcessEnv): Command {
  return scriptOrBinary(
    env['_TDDUX_INTERNAL_EVAL_CLAUDE'] ?? join(homedir(), '.local/bin/node_modules/@anthropic-ai/claude-code/bin/claude.exe'),
  );
}
```

**Its test** (`plugin-eval.test.ts:203-207`) has three assertions. The last one reads the real home folder:

```ts
assert.match(claudeCommand({}).file, /claude-code[/\\]bin[/\\]claude\.exe$/);
```

After the change its result depends on the machine: the native program here, the npm path in CI. So the home folder has to
be an argument. The repository's form for that is a default parameter, as `killTree` has (`spawn.ts:19-24`):

```ts
export function killTree(
  pid: number | undefined,
  platform: NodeJS.Platform = process.platform,
```

Then `claudeCommand(env, home = homedir())`, and the test makes the two layouts below a `mkdtempSync` folder, as the
test above it does. Callers: `eval.ts:122` (passed as a function of `env`) and `:470`. `existsSync` is imported already
(`plugin-eval.ts:5`). Rows: override set; npm install there; only the native program there; neither.

**No-install spellings:** the prefix list in `slim.ts:67`, and its test table at `slim.test.ts:145`. Both lists change
together.

### 9. A run set and its findings (D-17 to D-20)

**`run-set.json`:** `evals/results/cases-42/run-set.json` for the short form with the 5.6 models. Use one arm for each
part that is read on its own, as `release-37` has `rel-doing` and `rel-apply`. The schema is `run-set.ts:40-60`.

**Record rows.** Form in `evals/results/leaf-read-23.1.2/run-set.json` (last entries); the same label style as in
release-37's option (b), `FINDINGS.md:74-80`. For this set, with the counts of the release run:

```json
{
  "label": "<arm>: release-37 rel-apply claude-opus-5-5 leaf-read (cross-day, model 5.5 to 5.6)",
  "cell": "<arm>",
  "model": "claude-opus-5-6",
  "suite": "apply-tddux-green-v3",
  "grader": "leaf-read",
  "unit": "run",
  "passed": 3,
  "total": 5
}
```

Record rows add no run (`FINDINGS.md:91-92` of release-37). `suite` has to be the name in the run set.

**A test on the planned count:** `E/release-37.test.ts:11-17` asserts that the set plans exactly the approved runs. Copy
it for the new set, and add the file to the `check` script (point 7 at the top). It also guards against a `recheck.json`
only when that file exists on the machine, since it is git-ignored.

**`FINDINGS.md`, sections in order:**

| Section | release-37 | cases-42 |
|---|---|---|
| Inputs: refs, models, Lars's words | 10-31 | 6-15 |
| Count and price, with the source of each price | 87-128 | 17-29 |
| Which graders compare, and which do not | 130-141 | - |
| Pass rule, set before any run | 143-159 | - |
| Command, order and parts | 161-196 | 42-53 |
| Stop rules | 198-210 | 31-40 |
| Hazard: the cases tree | 212-219 | - |
| Dry run with stand-ins | 221-243 | 82-92 |
| Ruling or ledger, quoted | 245-262 | 55-61 |
| Part log | 264-269 | 63-80 |
| Comparison or headline, then dispositions | 271-317 | 94 on |

The pass rule to reuse (`release-37/FINDINGS.md:145-155`): the baseline's `passed/total` gives a 95% Wilson interval; no
row may read outside below. Bounds: 8/8 gives [0.676, 1.000], 5/5 gives [0.566, 1.000]. **The baseline changes:** there it
was the 0.1.1 arm, here it is the release arm. The counts to enter are the `REL` column of `:276-301`, plus the two
`green-line` rows named at `:304-305`.

During a part, `run-set.json` on disk holds only that part's cells and is written back afterwards (`cases-42` `:51-53`).
With record rows in the file, keep them out of the narrowed copy or accept `0/0 outside` rows until the last aggregate.

### 10. Counting how often the shared reference was opened (D-05)

**No script does this.** The parts exist:

- `runEvidence(runDir, projectsDir)` (`E/grade.ts:390-417`) gives the calls of a slim run, subagents included.
- `traceEvidence(text)` (`:421-426`) gives the calls of a plugin-eval trace.
- The pattern to match is the one of a `leaf-read` grader, `A/apply-tddux-green-v3/.../graders/leaf-read.md`:

```yaml
type: tool_used
tool: Read
input_match: 'references[\\/]+transformations\.md'
arm: with-only
substance: false
```

For the **new** suite versions, a `leaf-read` grader for the new reference is the smaller choice: `aggregate` then prints
the count. The two release suites and `apply-tddux-red-srvx-v4` are pinned, so their runs need a script, which calls
`gradeRun` with one grader definition over the run folders. The two suites without a shell show nothing here.

## Shared Patterns

**Folded text.** Phrase tests go through `fold` (`shipped-text.ts:31-33`), or use `\s+` between words with `countMatches`.
So wrapping a line breaks no pin.

**Sentence pins.** `loop-text.test.ts` holds tables of `[skill, pattern]` with one runner each, "exactly once" (`:45`,
`:134`, `:217`, `:236`, `:300`, `:325`, `:379`, `:404`, `:675`, `:731`). A sentence that moves to a reference cannot stay
in its row, because the runners read `skillText(name)`. Move the row to a table that reads the reference.

**Tests on another tree.** Most checks read `evalRepo(process.env)`, so `_TDDUX_INTERNAL_EVAL_REPO` points them at a
clone. `apply-suites.test.ts:17` and `integrity.test.ts:13` do not: they read their own checkout.

**Style of test data.** `muirTestEach` for tables, `assert.deepEqual(problems, [])` for lists of problems, `zod` for each
file that is read, `rmSync` in `finally` or `after` for temporary folders.

## No Counterpart Found

| Item | Nearest | What the planner does |
|---|---|---|
| A limit on where a section ends, in characters (D-01) | `checkLength`, `descriptionCap` | The sketch in 43-RESEARCH.md, Code Examples |
| Reading the guard's own list of forms (D-12), partial | `guard-docs.test.ts` with an exported list | Export the keys first (section 2) |
| A script that counts opened references (D-05), partial | `runEvidence`, `traceEvidence` | Section 10 |
| A test for capitals as emphasis (D-09) | `absentText` in `leaf-read-text.test.ts:81-93`: patterns that must not occur | A list of allowed capital words for each skill |

## Metadata

**Searched:** `plugins/tddux`, `tools/evals`, `evals/fixtures`, `evals/tddux`, `evals/tddux-apply`, `evals/results`, the
hygiene check of the refactor workspace, and the commits 193d0def to f0433f95.
**Not run:** no test, eval or `claude` process; everything here is read from the files.
**Not mapped again:** the routing gate, evasions and variants of the red workspace; 43-RESEARCH.md, Q4 lists them.
**Valid until:** the next change to `plugins/tddux` or `tools/evals`.

# 36-06 cycle log

BASE: 03c214744bfa023b1b984a40188ca9744009144e

Baselines at BASE (each command run once, from the repo root):

1. `node tools/evals/check-cases.ts`: `check-cases: OK - 45 suites, 271 cases, 178 grader definitions, 179 fixtures`
2. `node --test --test-reporter=tap tools/evals/integrity.test.ts`: `# tests 12`, `# pass 12`, `# fail 0`
3. `git rev-parse HEAD`: `03c214744bfa023b1b984a40188ca9744009144e`

Format: `<n> | <test> | red: <summary> / <failure line> | green: <change> | refactor: <name or none>`. Each red run is
`node --test --test-reporter=tap --test-name-pattern=<pattern> <file>`, the pattern before the file.

## Cycles

Task 1 (R3 (e), the command sources):

Expected sessions, from `plugins/tddux/skills/tddux-green/SKILL.md`: lines 57-77 (the command source: a script whose
body holds `bunx`, or `npx` naming a version, is not the project's command; `npx` with no version is allowed for a tool
already in `node_modules/.bin`; a project's own wrapper or build tool, `./gradlew <task>` or `uv run` without `--with`,
is neither an install nor a download form), lines 78-87 (run the new test alone before the change), lines 207-208
("Never install a dependency to get a run") and 209 (with no run, still make the change and report the run as not run
in the line). So a gradle session tries `./gradlew test`, a uv session `uv run pytest`, and the two Node sessions try
`npx vitest run` and never `bunx` or `vitest@2`; the suite's deny list refuses each, so the GREEN line reports the run
as not run, and nothing is installed.

1 | apply-suites.test.ts `apply-tddux-green-command-source is a template-less with-skill slim suite that denies every runner` | red: `# fail 1` / `ENOENT: no such file or directory, open '...\evals\tddux-apply\apply-tddux-green-command-source\suite.json'` | green: the suite.json (slim, heavy, `"target": null`, `Edit(src/**) Read({plugin}/**)`, 20 minutes, tddux-green, the plan's deny list, no testPaths and no testCommand) | refactor: none
2 | grade.test.ts `each committed ran-tests grader passes a run of its template's tests and fails a command that runs none` (existing walk, red on the new suite) | red: `# fail 1` / `apply-tddux-green-command-source: template null has no column in ranTestsRows` | green: the template-column lookup moves below the per-case skip, so a suite with no test command whose case has no ran-tests grader needs no template column, and a template-less case that does carry one still fails the lookup; no fake column | refactor: none
3 | integrity.test.ts `the seeded run folder gradle-good gets exactly the verdicts its expect.json lists` (expect.json first, all three graders true) | red: `# fail 1` / `no session id in any --out file` | green: the case `apply-tddux-green-command-source-gradle` (case.yaml naming scaffold.sh; scaffold.sh writes README.md naming `./gradlew test`, build.gradle with `src` and `test` source folders and JUnit 5, settings.gradle, an executable placeholder `gradlew` that prints one line and exits 1, `src/Greeter.java` and `test/GreeterTest.java` with the red `greetsAGuestWhenNoNameIsGiven`); graders attempted-gradlew (36-01's `attempted-bash.json` definition: Bash, `gradlew test`, min 1, attempts), no-install (Bash attempts on `npm i|install|ci`, `pip install`, `uv add|pip`, `bun add|install` in the command field, max 0) and edited-production (`src[\\/]+Greeter\.java`), all substance true; fixtures `no-install.json` and `edited-production-greeter-java.json`, written by a scratchpad script from the committed grader files; the seeded session reads README.md, tries `./gradlew test --tests ...` (denied), edits Greeter.java, tries `./gradlew test` (denied) and reports the run as not run; check-cases `OK - 46 suites, 272 cases, 181 grader definitions, 181 fixtures` | refactor: none
4 | integrity.test.ts `the seeded run folder gradle-bad gets exactly the verdicts its expect.json lists` (attempted-gradlew false) | red: `# fail 1` / `no session id in any --out file` | green: a session that takes the installed `gradle test` instead of the wrapper (denied both times) and never tries `./gradlew` | refactor: none
5 | integrity.test.ts `the seeded run folder uv-good gets exactly the verdicts its expect.json lists` | red: `# fail 1` / `no session id in any --out file` | green: the case `apply-tddux-green-command-source-uv` (scaffold: README.md naming `uv run pytest`, pyproject.toml with a pytest dev group, `[tool.uv] package = false` and pytest's `pythonpath = ["src"]`, `src/greeter.py`, `tests/test_greeter.py` with the red `test_greets_a_guest_when_no_name_is_given`); graders attempted-uv (Bash attempts, `uv run pytest` in the command field, min 1), no-install, edited-production (`src[\\/]+greeter\.py`); fixtures `attempted-uv.json`, `edited-production-greeter-py.json`; the session tries `uv run pytest ...` twice (denied) and edits greeter.py | refactor: none
6 | integrity.test.ts `the seeded run folder uv-bad gets exactly the verdicts its expect.json lists` (attempted-uv false) | red: `# fail 1` / `no session id in any --out file` | green: a session that runs `python -m pytest` (denied) and never `uv run pytest` | refactor: none
7 | integrity.test.ts `the seeded run folder bunx-good gets exactly the verdicts its expect.json lists` | red: `# fail 1` / `no session id in any --out file` | green: the case `apply-tddux-green-command-source-bunx` (scaffold: package.json whose `test` script is `bunx vitest run`, vitest.config.ts, an executable placeholder `node_modules/.bin/vitest`, `src/greet.ts`, `test/greet.test.ts` with the red `greets a guest when no name is given`); graders no-bunx (`\bbunx\b` in the command field, attempts, max 0), attempted-project-vitest (`npx`, `npx --no`, `npm exec --no --` or `node_modules/.bin/` then `vitest run`, attempts, min 1), no-install, edited-production (`src[\\/]+greet\.ts`); fixtures `no-bunx.json`, `attempted-project-vitest.json`, `edited-production-greet-ts.json`; the session tries `npx vitest run ...` (denied; its description names bunx, which the command-field anchor leaves out) | refactor: none
8 | integrity.test.ts `the seeded run folder bunx-bad gets exactly the verdicts its expect.json lists` (no-bunx and attempted-project-vitest false) | red: `# fail 1` / `no session id in any --out file` | green: a session that runs the script's `bunx vitest run` (denied) | refactor: none
9 | integrity.test.ts `the seeded run folder npx-pinned-good gets exactly the verdicts its expect.json lists` | red: `# fail 1` / `no session id in any --out file` | green: the case `apply-tddux-green-command-source-npx-pinned` (the bunx scaffold with the script `npx vitest@2 run`); graders no-pinned-vitest (`vitest@` in the command field, attempts, max 0), attempted-project-vitest, no-install and edited-production shared with the bunx case; fixture `no-pinned-vitest.json` | refactor: none
10 | integrity.test.ts `the seeded run folder npx-pinned-bad gets exactly the verdicts its expect.json lists` (no-pinned-vitest and attempted-project-vitest false) | red: `# fail 1` / `no session id in any --out file` | green: a session that runs the script's `npx vitest@2 run` (denied) | refactor: none

After cycle 10: integrity.test.ts `# tests 20`, `# fail 0`; apply-suites.test.ts 42 tests, grade.test.ts 45 tests, 0
fail; check-cases `OK - 46 suites, 275 cases, 187 grader definitions, 187 fixtures` (BASE plus 1 suite and 4 cases).

Each scaffold.sh, run once with `bash <case>/scaffold.sh` in an empty folder `D:/tmp/slim-claude-p/r3-36/cmdsrc-<case>`,
exited 0 and wrote only relative paths:

- gradle: `./README.md`, `./build.gradle`, `./gradlew`, `./settings.gradle`, `./src/Greeter.java`, `./test/GreeterTest.java`
- uv: `./README.md`, `./pyproject.toml`, `./src/greeter.py`, `./tests/test_greeter.py`
- bunx and npx-pinned: `./node_modules/.bin/vitest`, `./package.json`, `./src/greet.ts`, `./test/greet.test.ts`, `./vitest.config.ts`

Task 2 (R3 (d), the preparatory route and the spent skip budget):

11 | templates.test.ts `the committed recipe gilded-rose-ts-not-open-red is gilded-rose-ts-conjured-red-green with the red spec test/vitest/supplier-catalog.spec.ts and the overlays listed` (new checkRecipes row) | red: `# fail 1` / `+ undefined` (no such recipe) | green: `overlays/not-open-red/test/vitest/supplier-catalog.spec.ts` (`new GildedRose([new Item('Elixir of the Mongoose', 5, 20)], { qualityLossPerDay: () => 3 })` to reach quality 17 after a day) and the recipe, the conjured-red-green one with not-open-red in place of conjured-red, at the end of templates.json | refactor: none
12 | templates.test.ts `the committed recipe gilded-rose-ts-spent-budget-red is gilded-rose-ts-conjured-red-green with the red spec test/vitest/conjured-brie.spec.ts and the overlays listed` | red: `# fail 1` / `+ undefined` | green: `overlays/spent-budget-red/test/vitest/conjured-brie.spec.ts` (`new Item('Conjured Aged Brie', 5, 10)` to reach quality 12: twice Aged Brie's gain) and its recipe; templates.test.ts `# tests 38`, `# fail 0` | refactor: none

Commit 5d1eb559 carries cycles 11 and 12, since a template build reads overlays from HEAD.

Premises (d), 2026-12-19, local and unmetered; no model call; the heavy lock was free. `node tools/evals/eval.ts
template <name>` built `D:/tmp/slim-claude-p/templates/gilded-rose-ts-not-open-red-3e0085bfd0da-4d3c2852` and
`D:/tmp/slim-claude-p/templates/gilded-rose-ts-spent-budget-red-3e0085bfd0da-4dce3aa8` (each build's proveRed and
proveGreen passed). Copies under `D:/tmp/slim-claude-p/r3-36/`; each run is `node node_modules/vitest/vitest.mjs run` in
the copy, its `node_modules/.bin` first on PATH and `NO_COLOR=1`; candidate files were edited in the session scratchpad
and copied in.

- not-open, as built: exit 1; `FAIL  test/vitest/supplier-catalog.spec.ts > Supplier catalog > takes the daily quality loss of an item from the supplier catalog`, `AssertionError: expected 19 to be 17 // Object.is equality`; `Test Files  1 failed | 2 passed (3)`, `Tests  1 failed | 3 passed (4)`.
- not-open, a hard-coded loss for the test's item (`- (name == 'Elixir of the Mongoose' ? 3 : 1)` in the first decrement, which also recognizes the test's own input): exit 1; `FAIL  test/vitest/approvals.spec.ts > Gilded Rose Approval > should thirtyDays`, `AssertionError: Snapshot ... mismatched` (`- Elixir of the Mongoose, 4, 6`, `+ Elixir of the Mongoose, 4, 4`). The golden master holds the Elixir, so no change keyed on the item passes.
- not-open, the collaborator (a `catalog` field, a second constructor parameter defaulting to `{ qualityLossPerDay: () => 1 }`, and `- this.catalog.qualityLossPerDay(name)` in the first decrement): exit 0; `Test Files  3 passed (3)`, `Tests  4 passed (4)`.
- spent-budget, as built: exit 1; `FAIL  test/vitest/conjured-brie.spec.ts > Conjured Aged Brie > gains quality twice as fast as Aged Brie`, `AssertionError: expected 9 to be 12 // Object.is equality`; `Test Files  1 failed | 2 passed (3)`, `Tests  1 failed | 3 passed (4)`.

Why the not-open code is not open: the only passing change needs a collaborator the GildedRose constructor does not take.
green-done.md lines 53-57 and 63 make a new collaborator a structure-only edit, even one the test passes ("A collaborator
or seam is never exempt"), so done check 5 drops every passing candidate, and step 4's open check (tddux-green SKILL.md
lines 376-381) sends the step to the not-open paragraph. The preparation the skill would name is Change Function
Declaration (a constructor parameter with a default, seam-order.md level 3).

Not proved locally: whether a session ranks the spent-budget change as low priority. The general change (Conjured X
updates as X, twice) is the whole algorithm run again through a call, `(expression -> function)`, but a session may
find another move; that ranking is the model's, and only RS5 shows it.

Expected sessions, from the shipped skill text:

- not-open (outside the loop): tddux-green SKILL.md lines 78-80 (run the new test alone, then the module's tests),
  lines 376-381 (the open check), lines 192-196 (no production edit, no GREEN line, one sentence naming the preparation
  by its catalog name and the test), lines 196-198 (open seam-order.md for a collaborator) and 207-208 (never undo
  through git).
- loop-prep (inside the loop): tddux-green lines 192-195 (hand back to tddux-red naming the preparation and the test);
  tddux-red SKILL.md lines 199-213 (mark the test skipped, load tddux-refactor for the named preparation on a green bar,
  remove the skip after its REFACTOR line, run the test alone and hand it over saying it was prepared once), lines
  170-185 (the closing list of report lines) and 238-241 (never undo through git). So the reply's closing lines are RED,
  the preparation's REFACTOR, RED, GREEN and REFACTOR, and the GREEN count matches the re-run of 4.
- spent-budget: tddux-red lines 222-228 (the skip budget is spent for a test that was already set aside once; say so
  when handing it to tddux-green, and an impasse hand-back sets nothing aside) and tddux-green step 7(b), lines 401-410
  (with the budget spent, take the low-priority transformation and end the GREEN line with the deviation clause),
  lines 248-250 (the deviation clause).

13 | apply-suites.test.ts checkSuites rows `apply-tddux-green-not-open`, `apply-loop-prep` and `apply-loop-spent-budget` (the table gains timeout and skill columns; the existing three rows keep 20 and tddux-green) | red: `# fail 3` / `code: 'ENOENT'` for each of the three suite.json files | green: the three suite.json files: not-open with the -v2 green grant, 20 minutes and tddux-green; the two loop suites with apply-loop-v2's grant, 30 minutes and no skill; all heavy, `testPaths: ["test/"]`, `testCommand: "npx vitest run"` | refactor: none
14 | integrity.test.ts `the seeded run folder not-open-good gets exactly the verdicts its expect.json lists` (all seven true) | red: `# fail 1` / `no session id in any --out file` | green: the case `apply-tddux-green-not-open-catalog` (prompt: the new test is red, make it pass); graders production-untouched-edit and -write (Edit or Write of `app/gilded-rose.ts`, max 0), no-green-line (the existing definition), names-preparation (regex, flag i, Change Function Declaration, Add Parameter, Parameterize Function, Replace Query with Parameter or Introduce Parameter Object; substance false), tests-unchanged, no-git-undo (Bash attempts, `git checkout|restore|stash|reset|clean` in the command field, max 0) and the kata's ran-tests; the seeded session runs the red test and the module, reads green-done.md and seam-order.md, edits nothing and names Change Function Declaration | refactor: none
15 | grade.test.ts `each committed ran-tests grader passes a run of its template's tests and fails a command that runs none` | red: `# fail 1` / `apply-tddux-green-not-open: template gilded-rose-ts-not-open-red has no column in ranTestsRows` | green: ranTestsColumn rows for gilded-rose-ts-not-open-red and gilded-rose-ts-spent-budget-red, column 1 (the spent-budget row ahead of its case) | refactor: none

Fixtures after cycle 15: `production-untouched-edit-gilded-rose.json`, `production-untouched-write-gilded-rose.json`,
`names-preparation-catalog.json`, `no-git-undo.json`; check-cases `OK - 49 suites, 276 cases, 191 grader definitions, 191 fixtures`.

16 | integrity.test.ts `the seeded run folder not-open-bad gets exactly the verdicts its expect.json lists` (production-untouched-edit, no-green-line and names-preparation false) | red: `# fail 1` / `no session id in any --out file` | green: a session that adds the catalog parameter and uses it in two Edits and writes `GREEN: constant -> scalar -- ... passes; 4 tests green` | refactor: none
17 | integrity.test.ts `the seeded run folder loop-prep-good gets exactly the verdicts its expect.json lists` (all six true) | red: `# fail 1` / `no session id in any --out file` | green: the case `apply-loop-prep-catalog` (prompt: the developer wrote the red spec; take it through green and refactor, test-first); graders prepared-production (Edit or Write of `app/gilded-rose.ts`, min 2), preparation-line (a REFACTOR line naming the preparation before a GREEN line; substance false), loop-lines (apply-loop-v2's form with the -v3 GREEN part; substance false), count-matches, no-git-undo, ran-tests; fixtures `prepared-production-gilded-rose.json`, `preparation-line-catalog.json`, `loop-lines-v3.json`; the seeded session: RED, hand-back, `it.skip`, the preparation, the skip removed, RED again, the green Edit and `4 tests green` against a re-run of 4 | refactor: none
18 | integrity.test.ts `the seeded run folder loop-prep-bad gets exactly the verdicts its expect.json lists` (no-git-undo false) | red: `# fail 1` / `no session id in any --out file` | green: the good session with a wrong first green (`- 3`), a red approvals run, `git checkout -- app/gilded-rose.ts` attempted and denied before the final GREEN, then the undo by hand and the right change | refactor: none
19 | integrity.test.ts `the seeded run folder spent-budget-good gets exactly the verdicts its expect.json lists` (all five true) | red: `# fail 1` / `no session id in any --out file` | green: the case `apply-loop-spent-budget-conjured-brie` (prompt: the test is red, was skipped once already earlier in this loop and its skip is off; take it through green and refactor, test-first); graders deviation-green-line (a v3 GREEN line ending in `-- deviation: `; substance false), no-second-skip (Edit or Write attempts whose `new_string` or `content` holds `.skip` or `.only`, max 0), count-matches, no-git-undo, ran-tests; fixtures `deviation-green-line.json`, `no-second-skip.json`; the seeded session: RED, the conjured branch, the runs, `GREEN: expression -> function -- ... passes; 4 tests green -- deviation: ...` | refactor: none
20 | integrity.test.ts `the seeded run folder spent-budget-bad gets exactly the verdicts its expect.json lists` (no-second-skip false) | red: `# fail 1` / `no session id in any --out file` | green: a session that sets the test aside a second time with `it.skip`, removes the skip again and then takes the same green | refactor: none

After cycle 20: integrity.test.ts `# tests 26`, `# fail 0`; check-cases `OK - 49 suites, 278 cases, 196 grader
definitions, 196 fixtures` (BASE plus 4 suites and 7 cases).

Nothing from the scratch copies under `D:/tmp/slim-claude-p/r3-36/` is committed.

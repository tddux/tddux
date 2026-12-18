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

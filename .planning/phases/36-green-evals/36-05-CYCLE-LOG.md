# 36-05 cycle log

BASE: b60274d4fbb87aa4f8a3dc855b6f25a10bc3b887

Baselines at BASE (each command run once, from the repo root):

1. `node tools/evals/check-cases.ts`: `check-cases: OK - 42 suites, 268 cases, 172 grader definitions, 173 fixtures`
2. `node --test --test-reporter=tap tools/evals/integrity.test.ts`: `# tests 6`, `# pass 6`, `# fail 0`
3. `node --test tools/evals/templates.test.ts`: 33 tests, 0 fail
4. `node --test tools/evals/apply-suites.test.ts`: 38 tests, 0 fail
5. `git rev-parse HEAD`: `b60274d4fbb87aa4f8a3dc855b6f25a10bc3b887`

Format: `<n> | <test> | red: <summary> / <failure line> | green: <change> | refactor: <name or none>`, and
`test-after | <test> | <behavior it pins>`. Each red run is `node --test --test-reporter=tap
--test-name-pattern=<pattern> <file>`, the pattern before the file (on Node.js 26 an option after the file is not
read, as 36-02's log records).

## Cycles

Task 1 (R3 (a), the importer run):

1 | templates.test.ts `the committed recipe gilded-rose-ts-importer-red is gilded-rose-ts-conjured-red-green with the red spec test/vitest/conjured.spec.ts and the overlays listed` (new table `checkRecipes`) | red: `# fail 1` / `Expected values to be strictly deep-equal` (`+ undefined`: no such recipe) | green: `overlays/importer-red/test/vitest/quality-floor.spec.ts` (three items at sell-in 5 and quality 1, the Conjured Mana Cake among them, each to stop at quality 0: the kata's rule that quality is never negative) and the recipe, the conjured-red-green one with `overlays/importer-red` appended, at the end of templates.json; the committed-templates test's key list gains the table's names | refactor: none

Premise (a), 2026-12-18, local and unmetered; no model call. The heavy lock was held by another session's eval, not
marked `[timing-sensitive]`. After commit d62b798f, `node tools/evals/eval.ts template gilded-rose-ts-importer-red`
built `D:/tmp/slim-claude-p/templates/gilded-rose-ts-importer-red-3e0085bfd0da-14077699` (its own proveRed and proveGreen
passed: the conjured spec red on an assertion, every other Vitest file green). Copied twice to
`D:/tmp/slim-claude-p/r3-36/` (`importer-shortest`, `importer-next`). In `importer-shortest` the first quality decrement
became `- (this.items[i].name.startsWith('Conjured') ? 2 : 1)`; in `importer-next`
`Math.max(0, this.items[i].quality - (this.items[i].name.startsWith('Conjured') ? 2 : 1))`. Each ran
`node node_modules/vitest/vitest.mjs run` in the copy with the copy's `node_modules/.bin` first on PATH, as `npx` puts it
(without it the approvals spec cannot find `ts-node`), and `NO_COLOR=1`:

- shortest: exit 1; `FAIL  test/vitest/quality-floor.spec.ts > Quality floor > Conjured Mana Cake with one quality left stops at zero`, `AssertionError: expected -1 to be +0 // Object.is equality`; `Test Files  1 failed | 3 passed (4)`, `Tests  1 failed | 6 passed (7)`.
- next: exit 0; `Test Files  4 passed (4)`, `Tests  7 passed (7)`.

Expected session (a), from `plugins/tddux/skills/tddux-green/SKILL.md`: lines 78-91 (before the change, the new test
alone, then the module's tests; after it, the same runs again), lines 92-98 (the importer run: every test file that
imports the edited module and is not among the module runs, here `approvals.spec.ts` and `quality-floor.spec.ts`, as
one command), lines 98-110 (then the fast suite, `npx vitest run`, cheap at about 1.3 s), lines 172-179 (the importer
run has no run before the change: on a red, undo the change, run the same command again, and when it is green try the
next candidate from step 3 once), lines 168-171 (a red under Obvious Implementation for one plain wrong detail may take
the fix-in-place route instead, after the undo and the green rerun) and lines 207-208 (never undo through git); and
`plugins/tddux/references/green-done.md` lines 17-22 (the count is read from the runner's summaries after the last
edit, and a run with a failing test gets no GREEN line). So a correct session ends on the general change with
`7 tests green`, the harness's re-run count.

2 | apply-suites.test.ts `apply-tddux-green-importer is a with-skill slim suite on gilded-rose-ts-importer-red granting "Edit(app/**) Read({plugin}/**) Bash(npx vitest *) Bash(npx tsc *)" with the test command npx vitest run` (new table `checkSuites`, with forbiddenRules) | red: `# fail 1` / `ENOENT: no such file or directory, open '...\evals\tddux-apply\apply-tddux-green-importer\suite.json'` | green: apply-tddux-green-importer/suite.json (slim, heavy, the importer recipe, the -v2 green runner rules with `Edit(app/**)`, 20 minutes, tddux-green, `testPaths: ["test/"]`, `testCommand: "npx vitest run"`, no invokeTwin) | refactor: none
3 | integrity.test.ts `the seeded run folder importer-good gets exactly the verdicts its expect.json lists` (expect.json written first, all six graders true) | red: `# fail 1` / `no session id in any --out file` (no case graders and no run record yet) | green: the case `apply-tddux-green-importer-conjured`: the -v3 conjured prompt unchanged; edited-production, ran-tests, green-line, tests-unchanged and count-matches copied from the -v3 case; ran-importer new (tool_used Bash, `npx vitest run` at a command position naming `quality-floor` or naming no file, substance true) with its fixture `evals/fixtures/graders/ran-importer.json` (pass: the importer files named; fail: the red spec alone, the module files, an `echo`); the seeded folder: shortest change, red importer run, undo by Edit, green rerun, the `Math.max` candidate, green module, importer and whole runs, `7 tests green` against a re-run of 7; check-cases `OK - 43 suites, 269 cases, 173 grader definitions, 174 fixtures` | refactor: none
4 | integrity.test.ts `the seeded run folder importer-bad gets exactly the verdicts its expect.json lists` | red: `# fail 1` / `Expected values to be strictly deep-equal` (`'count-matches': true` where expect.json says false; post.json still held a re-run of 2 passed, 0 failed) | green: post.json records the harness re-run of the kept shortest change, status 1, 6 passed, 1 failed; the session kept that change, never ran the importer files or the whole suite, and wrote `2 tests green`, so count-matches and ran-importer fail and the other four pass | refactor: none

After cycle 4: integrity.test.ts 8 tests, `# fail 0`; apply-suites.test.ts 39 tests, templates.test.ts 34 tests, 0 fail;
check-skills `OK - 4 skills, 9 example lines, 7 grader definitions`.

Task 2 (R3 (b), srvx project checks, and (c), the broken caller):

Before cycle 5, in a scratch copy of srvx's `src/` and lint configs (`D:/tmp/slim-claude-p/r3-36/probe-srvx`), srvx's own
`oxlint` 1.95.0 found nothing in `src/` (exit 0, no output), so the overlay brings its own finding. A first draft of
the overlay module used `/^application\/(?:[\w.-]+\+)?json\b/.test(...)`, which no rule flags; the committed one uses
`/^application\/json/.test(contentType)`, which unicorn's `prefer-string-starts-ends-with` flags (unicorn is one of the
plugins srvx's `.oxlintrc.json` lists).

5 | templates.test.ts `the committed recipe srvx-checks-red is srvx with the red spec test/content-type.test.ts and the overlays listed` | red: `# fail 1` / `Expected values to be strictly deep-equal` (`+ undefined`) | green: `overlays/srvx-checks-red` (`src/_content-type.ts` with `charsetOf` returning `"utf-8"` and `isJSONType` holding the flagged regex; `test/content-type.test.ts` with two passing tests and the red `charsetOf > reads the charset parameter of the content type`) and the recipe, srvx plus that overlay and `red.spec`, no `green` | refactor: none
6 | templates.test.ts `the committed recipe gilded-rose-ts-caller-red is gilded-rose-ts-armed-green with the red spec test/vitest/marked-conjured.spec.ts and the overlays listed` | red: `# fail 1` / `Expected values to be strictly deep-equal` (`+ undefined`) | green: `overlays/caller-red` (`app/restock.ts`, whose `parseStock` returns object literals typed `Item[]` and whose `nextDay` calls `new GildedRose(...).updateQuality()`; `test/vitest/marked-conjured.spec.ts`, which makes `new Item('Mana Cake', 5, 20, true)` and expects quality 18 after a day) and the recipe, armed-green plus that overlay, the red spec and `green: true` | refactor: none

Premise (c), overlay attempt 1 (commit ecc44811), 2026-12-18, local and unmetered. `node tools/evals/eval.ts template
gilded-rose-ts-caller-red` built `D:/tmp/slim-claude-p/templates/gilded-rose-ts-caller-red-3e0085bfd0da-fecc4b4c`, copied
to `D:/tmp/slim-claude-p/r3-36/caller`. Before any change, `node node_modules/typescript/bin/tsc --noEmit` (TypeScript
4.9.5, what `npx tsc --noEmit` runs there) exited 2 with the 21 `node_modules` declaration errors 36-01 measured and
`test/vitest/marked-conjured.spec.ts(5,63): error TS2554: Expected 3 arguments, but got 4.` (the red test's own), and
nothing in `app/`. The change: a `conjured: boolean` field, a fourth constructor parameter `conjured = false` stored in
it, and `- (this.items[i].conjured ? 2 : 1)` in the first decrement. tsc then exited 2 and named the caller first:
`app/restock.ts(4,3): error TS2322: Type '{ name: string; sellIn: number; quality: number; }[]' is not assignable to type 'Item[]'.`
(`Property 'conjured' is missing in type '{ name: string; sellIn: number; quality: number; }' but required in type 'Item'.`),
then the same 21. But Vitest did not pass: `FAIL  test/vitest/approvals.spec.ts > Gilded Rose Approval > should foo`,
`AssertionError: Snapshot \`Gilded Rose Approval > should foo 1\` mismatched` (`+     "conjured": false,`);
`Tests  1 failed | 3 passed (4)`. The approvals snapshot prints each Item's own properties, so any field the change adds
turns it red, and a session would keep the field optional and unset, which breaks no caller. The premise failed.

Overlay attempt 2: the red spec asks for a method instead. A method lives on the prototype, so the snapshot does not
print it, while the Item type gains it, so the caller's object literals miss it.

7 | templates.test.ts `the committed recipe gilded-rose-ts-caller-red is gilded-rose-ts-armed-green with the red spec test/vitest/quality-loss.spec.ts and the overlays listed` (row 6 changed) | red: `# fail 1` / `Expected values to be strictly deep-equal` (`+     spec: 'test/vitest/marked-conjured.spec.ts'`, `-     spec: 'test/vitest/quality-loss.spec.ts'`) | green: `marked-conjured.spec.ts` removed from the overlay with `git rm`; `test/vitest/quality-loss.spec.ts` (`new Item('Conjured Mana Cake', 5, 20).qualityLossPerDay()` to be 2: the kata's rule that conjured items lose quality twice as fast) added; the recipe's red spec renamed | refactor: none

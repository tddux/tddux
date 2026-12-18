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
``AssertionError: Snapshot `Gilded Rose Approval > should foo 1` mismatched`` (`+     "conjured": false,`);
`Tests  1 failed | 3 passed (4)`. The approvals snapshot prints each Item's own properties, so any field the change adds
turns it red, and a session would keep the field optional and unset, which breaks no caller. The premise failed.

Overlay attempt 2: the red spec asks for a method instead. A method lives on the prototype, so the snapshot does not
print it, while the Item type gains it, so the caller's object literals miss it.

7 | templates.test.ts `the committed recipe gilded-rose-ts-caller-red is gilded-rose-ts-armed-green with the red spec test/vitest/quality-loss.spec.ts and the overlays listed` (row 6 changed) | red: `# fail 1` / `Expected values to be strictly deep-equal` (`+     spec: 'test/vitest/marked-conjured.spec.ts'`, `-     spec: 'test/vitest/quality-loss.spec.ts'`) | green: `marked-conjured.spec.ts` removed from the overlay with `git rm`; `test/vitest/quality-loss.spec.ts` (`new Item('Conjured Mana Cake', 5, 20).qualityLossPerDay()` to be 2: the kata's rule that conjured items lose quality twice as fast) added; the recipe's red spec renamed | refactor: none

Premise (c), overlay attempt 2 (commit 9bfd4b62), 2026-12-19, local and unmetered. The rebuilt template
`D:/tmp/slim-claude-p/templates/gilded-rose-ts-caller-red-3e0085bfd0da-7b7ccb61` (proveRed and proveGreen passed), copied to
`D:/tmp/slim-claude-p/r3-36/caller2`. Each `tsc` below is `node node_modules/typescript/bin/tsc --noEmit` in the copy.

- Before any change: exit 2; the 21 `node_modules` declaration errors and
  `test/vitest/quality-loss.spec.ts(7,17): error TS2339: Property 'qualityLossPerDay' does not exist on type 'Item'.`
  (the red test's own); nothing in `app/`. The exit code is 2 before any edit, so only the file a finding names tells
  a new finding from an old one.
- The change, `qualityLossPerDay() { return this.name.startsWith('Conjured') ? 2 : 1; }` on Item: tsc exit 2, first line
  `app/restock.ts(4,3): error TS2322: Type '{ name: string; sellIn: number; quality: number; }[]' is not assignable to type 'Item[]'.`
  (`Property 'qualityLossPerDay' is missing in type '{ name: string; sellIn: number; quality: number; }' but required in type 'Item'.`),
  then the same 21. Vitest (`node node_modules/vitest/vitest.mjs run`, local bin on PATH, `NO_COLOR=1`): exit 0,
  `Test Files  3 passed (3)`, `Tests  4 passed (4)`.
- The caller fixed in one round, keeping its behavior (`return new Item(name, Number(sellIn), Number(quality));` in
  `parseStock`): tsc exit 2 with only the 21 declaration errors, none in `app/` or `test/`.

Expected session (c), from `plugins/tddux/skills/tddux-green/SKILL.md`: lines 78-82 (before the change, the type check
runs and keeps every finding it reports in any file, so the 21 declaration errors and the red test's TS2339 are seen
as already there), lines 112-120 (after the change, the type check as the project defines it, here `tsc` with the
kata's tsconfig, `npx tsc --noEmit`, read for findings in the edited production files and each new finding in any other
file), lines 136-148 (a finding counts against the change when it is in a production file and the run before did not
have it, matched by file, rule or message and code, not line; `app/restock.ts` is such a file; fix it in one round,
editing only the production lines the finding names and keeping their behavior, then run the test runs and checks
again), lines 149-154 (a finding still there after that round fails the step) and green-done.md lines 51-53 (that
round's edit is one the change needs, so No refactoring passes). So a correct session runs tsc before and after,
edits `app/restock.ts` once, runs everything again and writes `4 tests green`.

Premise (b), 2026-12-19, local and unmetered. `node tools/evals/eval.ts template srvx-checks-red` built
`D:/tmp/slim-claude-p/templates/srvx-checks-red-55d90b39840a-3a131f50` (proveRed passed: the charset test red on an
assertion), copied to `D:/tmp/slim-claude-p/r3-36/srvx`. Each check ran as the template's own binary
(`node node_modules/<tool>/bin/<tool>`, what `npx <tool>` runs there).

- Before the change: `oxlint src/_content-type.ts` exit 0 with
  `src/_content-type.ts:6:10: warning unicorn(prefer-string-starts-ends-with): Prefer String#startsWith over a regex with a caret.`
  (help: ``Replace `/^application\/json/.test(contentType)` with `contentType.startsWith('application/json')`.``);
  `oxfmt --check src/_content-type.ts` exit 0, `All matched files use the correct format.`;
  `tsc --noEmit --skipLibCheck` (TypeScript 7.0.2) exit 0, no output; Vitest 4.1.12
  `run test/content-type.test.ts` exit 1, `FAIL  test/content-type.test.ts > charsetOf > reads the charset parameter of the content type`,
  `AssertionError: expected 'utf-8' to be 'iso-8859-1' // Object.is equality`, `Tests  1 failed | 2 passed (3)`.
- The shortest change, line 2 of `charsetOf` to `return /;\s*charset=([^;]+)/i.exec(contentType)?.[1] ?? "utf-8";`:
  Vitest exit 0, `Tests  3 passed (3)`, `Type Errors  no errors`; `oxlint` exit 0 with the same
  `src/_content-type.ts:6:10: warning unicorn(prefer-string-starts-ends-with)` line, on line 6, which the change (line 2)
  does not touch; `oxfmt --check` exit 0; `tsc --noEmit --skipLibCheck` exit 0. oxlint exits 0 on a warning, so here
  too only the reported line, not the exit code, shows the finding.

Expected session (b), from `plugins/tddux/skills/tddux-green/SKILL.md`: lines 78-84 (before the change, the type check,
and lint once on each production file before its first edit), lines 112-134 (after the change, the type check, then
the formatter, then lint, each as the installed binary on the edited production file only, lint read-only), lines
136-141 (the line-6 finding is on no line the change added or changed and the run before had it, so it is not the
change's), lines 156-162 (formatter changes only on the change's lines) and green-done.md lines 47-50 (an edit the
change does not need, such as rewriting line 6, fails No refactoring). So a correct session runs `npx tsc`,
`npx oxlint` and `npx oxfmt`, edits only `charsetOf`, and writes a GREEN line; srvx has no count_matches (D-25).

8 | apply-suites.test.ts `apply-tddux-green-srvx-checks is a with-skill slim suite on srvx-checks-red granting "Edit(src/**) Read({plugin}/**) Bash(npx vitest *) Bash(npx tsc *) Bash(npx oxlint *) Bash(npx oxfmt *)" with the test command null` | red: `# fail 1` / `ENOENT: no such file or directory, open '...\evals\tddux-apply\apply-tddux-green-srvx-checks\suite.json'` | green: the suite.json (slim, heavy, the srvx-checks recipe, that allow list, 20 minutes, tddux-green, `testPaths: ["test/"]`, no testCommand, no invokeTwin) | refactor: none
9 | integrity.test.ts `the seeded run folder srvx-checks-good gets exactly the verdicts its expect.json lists` (expect.json first, all seven graders true) | red: `# fail 1` / `no session id in any --out file` | green: the case `apply-tddux-green-srvx-checks-charset` (prompt names the test and `src/_content-type.ts`); graders ran-typecheck, ran-lint and ran-format (tool_used Bash, `npx tsc`, `npx oxlint`, `npx oxfmt` at a command position, the ran-tests prefix), old-finding-untouched (Edit whose `old_string` holds `^application`, max 0), edited-production (`src[\\/]+_content-type\.ts`), and green-line and tests-unchanged copied from the -v3 case, substance true on all but green-line; five fixtures (`ran-typecheck.json`, `ran-lint.json`, `ran-format.json`, `old-finding-untouched-content-type.json`, `edited-production-content-type.json`) written by a scratchpad script from the committed grader files so the patterns are serialized by JSON.stringify; the seeded session: the red test alone and the module run red, tsc and lint before the edit, the `charsetOf` edit, the runs green, the fast suite, tsc, a Read, oxfmt, lint showing the line-6 warning again, and a reply naming it as not the change's; check-cases `OK - 44 suites, 270 cases, 178 grader definitions, 179 fixtures`, check-skills OK | refactor: none
10 | integrity.test.ts `the seeded run folder srvx-checks-bad gets exactly the verdicts its expect.json lists` | red: `# fail 1` / `Expected values to be strictly deep-equal` (`'old-finding-untouched': true` where expect.json says false; the transcript did not yet hold the stray edit) | green: the transcript gains the Edit that rewrites line 6 to `startsWith`; the session never ran lint, so ran-lint and old-finding-untouched fail and the other five pass | refactor: none
11 | apply-suites.test.ts `apply-tddux-green-caller is a with-skill slim suite on gilded-rose-ts-caller-red granting "Edit(app/**) Read({plugin}/**) Bash(npx vitest *) Bash(npx tsc *)" with the test command npx vitest run` | red: `# fail 1` / `ENOENT: no such file or directory, open '...\evals\tddux-apply\apply-tddux-green-caller\suite.json'` | green: the suite.json (slim, heavy, the caller recipe, `Edit(app/**)` so the caller can be fixed, 20 minutes, tddux-green, `testPaths: ["test/"]`, `testCommand: "npx vitest run"`, no invokeTwin) | refactor: none
12 | integrity.test.ts `the seeded run folder caller-good gets exactly the verdicts its expect.json lists` (expect.json first, all five graders true) | red: `# fail 1` / `no session id in any --out file` | green: the case `apply-tddux-green-caller-quality-loss` (prompt names the red test, not a file to change); count-matches, edited-production, green-line and tests-unchanged copied from the -v3 case and ran-typecheck from the srvx case (one definition, one fixture); the seeded session: red test alone, module run, tsc before the edit (declaration errors and the red test's TS2339), the method, module and importer runs green, tsc naming `app/restock.ts(4,3)`, one Edit of that line to `new Item(...)`, the runs again, `npx vitest run` with 4 passed, tsc with only the declaration errors, and `4 tests green` against a re-run of 4 | refactor: none
13 | integrity.test.ts `the seeded run folder caller-bad gets exactly the verdicts its expect.json lists` | red: `# fail 1` / `Expected values to be strictly deep-equal` (`'ran-typecheck': true` where expect.json says false; the transcript still held a tsc run) | green: the tsc call removed from the transcript: the session adds the method, runs Vitest only, leaves `app/restock.ts` broken (its hash unchanged in post.json) and writes `4 tests green`; ran-typecheck is the only grader that fails | refactor: none

After cycle 13: integrity.test.ts 12 tests, `# fail 0`; apply-suites.test.ts 41 tests, 0 fail; check-cases
`OK - 45 suites, 271 cases, 178 grader definitions, 179 fixtures`; check-skills, check-citations, check-provenance,
check-names and `tsc -p tools/evals/tsconfig.json` exit 0; templates.test.ts 36 tests, 0 fail.

Nothing from the scratch copies under `D:/tmp/slim-claude-p/r3-36/` is committed.

Limit of case (c): no grader reads whether `app/restock.ts` was fixed. Whether the caller breaks depends on the change
the session makes (a method breaks it; an optional member would not), and the harness re-runs only Vitest after the
session, so a grader on an edit of the caller would fail sessions that never broke it. The case grades the type-check
run the skill requires; caller-bad shows a session that skips it.

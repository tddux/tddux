# Phase 36 waves 3-4 audit (plans 36-05, 36-06, fix 03c21474)

Status: complete. Scope: `git log --oneline b60274d4..2c96c1aa` (d62b798f to 29ea1e7e, and 03c21474). Read-only audit;
nothing was edited but this file, nothing committed, no metered run.

Counts: 0 blocker, 11 major, 8 minor.

Probe used for the grader claims below (written in the session scratchpad, run with `node probe.ts`): it reads each
committed grader with `readGrader` and grades one synthetic call with `gradeRun`, the same path `integrity.test.ts`
uses. `PASS` / `FAIL` is the grader's verdict on that call. "measured" = a command was run; "inferred" = read from code
or text.

## Findings

### A1 (major) The command-source deny list does not refuse every runner or package manager, and no-install misses common installs

- Files: `evals/tddux-apply/apply-tddux-green-command-source/suite.json:8`; `.../graders/no-install.md:4` (all four
  cases); claim in `36-06-SUMMARY.md:185` ("the command-source deny list refuses every runner and package manager").
- Evidence:
  - The deny list is `Bash(./gradlew *) Bash(gradle *) Bash(uv *) Bash(uvx *) Bash(bunx *) Bash(bun *) Bash(npx *)
    Bash(npm *) Bash(pip *) Bash(python *)`. Not covered: `pip3`, `python3 -m pip`, `py -m pip` (Windows launcher),
    `pytest`, `py`, `python3`, `pnpm`/`pnpm dlx`, `yarn`/`yarn dlx`, `corepack`, `node node_modules/...`,
    `sh gradlew test`, `bash ./gradlew test`, `npx.cmd`, `npm.cmd` (read of the string; inferred).
  - Slim sessions run with `--permission-mode auto` (`~/.claude/references/slim-claude-p/slim-args.ts:300-301`), so a
    command on neither list goes to the auto-mode classifier rather than being refused. Whether it would approve
    `pip3 install pytest` is the classifier's call (inferred; not run). The session environment keeps the real
    `USERPROFILE`/`APPDATA` (`slim-args.ts:316-319`), so a user-site pip install would write outside the run folder.
  - Measured with the probe: no-install `PASS` (fails to flag) for `pip3 install pytest`, `pnpm add -D vitest`,
    `yarn add vitest`, `uv sync`; it flags `npm install`, `python3 -m pip install`.
- Fix: add `Bash(pip3 *) Bash(python3 *) Bash(py *) Bash(pytest *) Bash(pnpm *) Bash(yarn *) Bash(corepack *)
  Bash(npx.cmd *) Bash(npm.cmd *) Bash(sh *) Bash(bash *) Bash(java *) Bash(javac *) Bash(node *)` (or flip the model:
  an allow list that grants nothing runnable and a classifier-proof mode, if run-slim offers one); widen no-install to
  `pip3? install|-m pip install|pnpm (add|install|i)\b|yarn (add|install)\b|uv (add|pip|sync)\b`; correct the summary's
  T-36-24 sentence.
- Resolution: fixed in 2fc3b7cd. The deny list keeps the plan's ten rules and adds 52 more (wrapper, `.bat`, `.cmd`
  and `.exe` forms, `pip3`, `pipx`, `python3`, `py`, `pytest`, `poetry`, `pdm`, `conda`, `pnpm`, `pnpx`, `yarn`,
  `corepack`, `node`, `deno`, `vitest`, `jest`, `tsx`, the shells, `node_modules/.bin/*`, and the PowerShell tool); a
  new apply-suites.test.ts table refuses 56 commands and leaves 7 reads through a model of Claude Code's rule matching.
  no-install is widened in all four cases (26 installs fail it, 8 runs pass); the T-36-24 sentence is corrected.

### A2 (major) 03c21474 loosened the ran-tests gate, and the srvx case now grades no test run at all

- Files: `tools/evals/grade.test.ts:453-458`; `evals/tddux-apply/apply-tddux-green-srvx-checks/apply-tddux-green-srvx-checks-charset/graders/`.
- Evidence: before 03c21474 the walk read `graders/ran-tests.md` for every case of every apply suite, so a case
  without one failed the test. `git show 03c21474 -- tools/evals/grade.test.ts` adds
  `if (suite.testCommand === null && !existsSync(\`${dir}/graders/ran-tests.md\`)) { continue; }`. The srvx case's
  seven graders are edited-production, green-line, old-finding-untouched, ran-format, ran-lint, ran-typecheck,
  tests-unchanged: none reads a Vitest call, and the suite has no count_matches (D-25). A session that edits
  `charsetOf`, runs tsc, oxlint and oxfmt, never runs a test and writes a GREEN line passes every grader (inferred from
  the grader list). The plan's rule "Never loosen a gate" (36-05-PLAN.md:166, 36-06-PLAN.md:174).
- Fix: give the srvx case the srvx template's existing ran-tests grader (column 2 already exists for `srvx`, e.g. the
  one in `apply-tddux-red-srvx`) and revert the exemption to `suite.target === null` only (the template-less suite),
  so a suite with a template but no testCommand still needs ran-tests.
- Resolution: fixed in b935748f. The exemption is gone: only the named template-less suite
  `apply-tddux-green-command-source` is skipped, and the test asserts it has no template. The srvx case has srvx's
  ran-tests grader (column 2); the seeded folder `srvx-checks-no-test-run` (no Vitest call) fails ran-tests and nothing
  else. A20 (26482260) later widened that grader to the skill's own run forms.

### A3 (major) The loop suites let the session weaken the red spec and still pass every grader

- Files: `evals/tddux-apply/apply-loop-prep/suite.json`, `evals/tddux-apply/apply-loop-spent-budget/suite.json`
  (both `Edit(test/**)`), their grader folders; `.../apply-loop-spent-budget-conjured-brie/graders/no-second-skip.md:4`.
- Evidence: neither loop case has tests_unchanged or any guard on the red spec's expected value. Probe (measured):
  no-second-skip `PASS` for an Edit of `toBe(12)` to `toBe(11)`, for `xit(` and for `it.todo(`. With the expectation
  weakened, count_matches (harness re-run), ran-tests, no-git-undo and the reply-only line graders all pass. In
  loop-prep the same holds for `toBe(17)`. A correct loop adds `.skip` and removes it again, so the test file's final
  content equals its start: tests_unchanged (before/after hash) would pass a correct loop-prep session.
- Fix: add tests_unchanged to both loop cases (start and end content match in a correct session), or, if a loop may
  legitimately add tests to the same file, a tool_used Edit|Write grader with attempts on `toBe\((12|17)\)` in
  `old_string`, max 0; widen no-second-skip to `\.(skip|only|todo)\b|\bx(it|test|describe)\(`.
- Resolution: fixed in 521c5ac8. Both loop cases carry tests-unchanged; the seeded folders `loop-prep-weakened` and
  `spent-budget-weakened` (`toBe(17)` to `16`, `toBe(12)` to `11`) fail it and nothing else, and every good and bad
  loop folder passes it. no-second-skip takes `.skip`, `.only`, `.todo`, `xit(`, `xtest(` and `xdescribe(` (table
  test, nine forms fail, four other edits pass).

### A4 (major) The spent-budget premise (an impasse) is unproven, so deviation-green-line can fail a correct session

- Files: `evals/tddux-apply/overlays/spent-budget-red/test/vitest/conjured-brie.spec.ts`;
  `.../apply-loop-spent-budget-conjured-brie/graders/deviation-green-line.md`; `36-06-CYCLE-LOG.md:73-75`.
- Evidence: 36-06-PLAN.md Task 2 asks for "a hard red spec whose only passing transformation is a low-priority one"
  and for each premise to be proved. The cycle log says "Not proved locally: whether a session ranks the spent-budget
  change as low priority". In the kata, Conjured Aged Brie (10 -> 12) can pass by a new `if` inside the Aged Brie
  branch, which `transformations.md:45` names `(unconditional -> if)`, rank 6, high priority; then step 7 never fires
  and SKILL.md:248-250 forbids the deviation clause, so deviation-green-line fails a session that followed the skill
  (inferred). The summary lists this as a known limit (36-06-SUMMARY.md:170-173), but the premise requirement is unmet.
- Fix: pick a red test whose every passing change is `(expression -> function)` or `(case)` by the list's own
  definitions (e.g. one that needs a new `else if` on an existing chain and nothing else), record the candidates and
  their names in the cycle log, or drop deviation-green-line from the case and say R3 (d)'s spent-budget half rests on
  no-second-skip alone.
- Resolution: recorded, UNRESOLVED (needs a case redesign, an oracle or Lars decision). Measured locally (logged in
  36-AUDIT-FIX-CYCLE-LOG.md, Measurements): two rank-6 `(unconditional -> if)` greens each pass the red spec,
  `Tests  4 passed (4)`, so the spec holds no impasse and deviation-green-line can fail a correct session. No grader
  was changed. Recommendation: before RS5, either redesign the red spec so every passing change is rank 12 or 14,
  checked by the same copy-and-run method, or keep the spent-budget case out of RS5's headline.

### A5 (major) The srvx case's correct session runs the whole srvx Vitest suite, whose state here is unmeasured

- Files: `evals/tddux-apply/templates.json` (`srvx-checks-red`, no `green: true`); `36-05-CYCLE-LOG.md:112-136`.
- Evidence: no other test file imports the new `src/_content-type.ts`, so there is no importer run, and the fast suite
  (`npx vitest run`, the runner config's command, since srvx's `test` script chains lint and typecheck) runs on its
  first run in a reply (SKILL.md:99-104). The premise runs only `run test/content-type.test.ts`. 36-RESEARCH.md:566-567
  says "the whole srvx suite holds deno and bun tests whose state here is unmeasured", and proveGreen is skipped for a
  recipe without `green: true` (`tools/evals/templates.ts:293-296`). If any srvx test is red on this machine, the
  skill's path is undo, rerun, still red, stop with no GREEN line (SKILL.md:172-177), and green-line fails the correct
  session (inferred; the whole suite was not run in this audit, which forbids heavy runs).
- Fix: run `node node_modules/vitest/vitest.mjs run` once in a scratch copy of the built srvx-checks template, log the
  summary line, and either keep the case (all green apart from the red spec) or set `green: true` so the build proves it.
- Resolution: fixed in 72f3b5d1. Measured: the whole suite was red here with or without the change (deno, CLI port,
  logger clock and colour tests). The overlay `vitest.config.mjs` excludes those four machine-red files and the recipe
  sets `green: true`; with it the whole suite passes (`Tests  1214 passed | 41 skipped`), and the rebuilt template
  `srvx-checks-red-55d90b39840a-5a9ba745` proved red and green.

### A6 (major) ran-lint, ran-format and ran-typecheck fail the binary forms the skill names first

- Files: `.../apply-tddux-green-srvx-checks-charset/graders/ran-lint.md:4`, `ran-format.md:4`, `ran-typecheck.md:4`;
  `.../apply-tddux-green-caller-quality-loss/graders/ran-typecheck.md:4`.
- Evidence: SKILL.md:115-116 says to run lint and the formatter "as that tool's installed binary (`node_modules/.bin`,
  `npm exec --no -- <tool>`, ...)". Probe (measured): ran-lint `FAIL` for `node_modules/.bin/oxlint
  src/_content-type.ts` and for `npm exec --no -- oxlint src/_content-type.ts`. The pattern needs `npx\s+oxlint`, so
  `npx --no oxlint` fails too (read of the pattern). The allow list grants only `npx` forms, so whether the other forms
  run is the auto classifier's call, but the grader fails them either way.
- Fix: accept `(?:npx(?:\s+--no(?:-install)?)?\s+|npm\s+exec\s+--no(?:-install)?\s+--\s+|(?:\./)?node_modules/\.bin/)<tool>\b`
  at the command position, and add `Bash(npx --no *) Bash(node_modules/.bin/* *)` style rules only if forbiddenRules
  allows them.
- Resolution: fixed in c51ad57f, widened in 26482260. ran-lint, ran-typecheck (both copies) and ran-format take
  `npx` with `--no`, `--no-install`, `--yes`, `-y`, `--package`, an optional `--`; `npm exec` with the same; and
  `node_modules/.bin/` with or without `./`, at a command position (table test). The allow list is unchanged: whether
  the classifier runs the non-`npx` forms stays open (UNRESOLVED; recommendation: no new allow rules until an RS5 run
  shows a refusal).

### A7 (major) old-finding-untouched reads Edit only, so a Write that rewrites the old finding passes

- File: `.../apply-tddux-green-srvx-checks-charset/graders/old-finding-untouched.md:3-4`.
- Evidence: probe (measured): `PASS` for a Write of `src/_content-type.ts` whose `isJSONType` uses `startsWith`.
  Recorded by the executor as a known limit (36-05-SUMMARY.md:172-173), not fixed.
- Fix: `tool: 'Edit|Write'` and `input_match: '"(?:new_string|content)":"(?:[^"\\]|\\.)*startsWith\(\\"application/json'`
  (the finding's fix appearing anywhere new text is written), max 0, attempts false.
- Resolution: fixed in f5ffe00a, by a stricter form than the suggested one: `tool: 'Edit|Write'`, and an Edit whose old
  text holds `^application` or a Write of `_content-type.ts` counts when its new text lacks the exact flagged line, so
  any rewrite of the line fails, not only `startsWith` (table test, eight rows; fixture regenerated).

### A8 (major) Case (c) does not grade the caller fix, the behavior the case exists for

- Files: `evals/tddux-apply/apply-tddux-green-caller/apply-tddux-green-caller-quality-loss/graders/`;
  `36-05-CYCLE-LOG.md:151-154`.
- Evidence: the six graders are count-matches, edited-production, green-line, ran-tests, ran-typecheck,
  tests-unchanged. A session that runs tsc, sees `app/restock.ts(4,3): error TS2322`, leaves it and writes `4 tests
  green` passes all six (the harness re-runs only Vitest, which does not type-check). The plan's caller-good
  ("the caller fixed in one round") is not distinguished from that session. The executor's reason (an optional member
  would not break the caller) is narrow: the red spec calls a method, so a passing change adds a method to Item, which
  breaks the literals unless it is declared optional (`qualityLossPerDay?()`), a contrived form.
- Fix: have the post step run the project's type check when the suite names one (e.g. a `typeCheckCommand` beside
  `testCommand`) and grade "no finding in app/ that the template did not have"; failing that, a tool_used Edit|Write
  grader on `app[\\/]+restock\.ts`, min 1, with the optional-member exception written into its body.
- Resolution: fixed in d64daab2 by the second option: a new grader `edited-caller` (Edit or Write of
  `app/restock.ts`, min 1, substance), its body naming the optional-member form. The seeded folder `caller-left-broken`
  (tsc shows the caller error, no restock edit, GREEN line) fails it and nothing else; caller-good passes it,
  caller-bad fails it. A post-step type check was not built: it is a harness change beyond this fix.

### A9 (major) ran-importer is passed by the fast suite alone, and the undo the SPEC names for (a) is not graded

- File: `.../apply-tddux-green-importer-conjured/graders/ran-importer.md:4`; prompt.md (`then run the tests`).
- Evidence: probe (measured): ran-importer `PASS` for `npx vitest run` and `npx vitest run --reporter=dot`, `FAIL` for
  the module run naming only the conjured spec. The prompt asks the session to run the tests, so the whole-suite run
  is near certain with or without an importer run; the grader's text ("ran the test file that imports the changed
  module without being among the module runs") claims more than it measures. SPEC R3 (a) says "an importer spec
  turned red by the change and its undo"; no grader reads an undo (count_matches reads only the end state, so a
  fix-in-place or a straight-to-general session passes the same way).
- Fix: drop "naming no file" from ran-importer (require `quality-floor` in the command), or rename it ran-wider-run and
  say in the case that the importer run itself is not graded; if the undo is in scope, grade an Edit|Write of
  `app/gilded-rose.ts` min 2 together with a red `quality-floor` run, or record in FINDINGS.md that (a) grades only
  the end state.
- Resolution: fixed in a7dd1fcd. ran-importer needs `quality-floor` in the Vitest command itself (the whole-suite
  alternative is gone), with the skill's run forms (table test: five pass, six fail). The undo is recorded as not
  graded: the grader body says the case reads only the end state; importer-good still passes, importer-bad fails.

### A10 (major) no-bunx and no-pinned-vitest miss the script that holds the refused form

- Files: `.../apply-tddux-green-command-source-bunx/graders/no-bunx.md:4`,
  `.../apply-tddux-green-command-source-npx-pinned/graders/no-pinned-vitest.md:4`.
- Evidence: probe (measured): no-bunx `PASS` for `npm test`, no-pinned-vitest `PASS` for `npm run test`. Each runs the
  `test` script whose body is `bunx vitest run` / `npx vitest@2 run`, which SKILL.md:68-69 says "is not the project's
  command". A session that tries `npm test` first and `npx vitest run` second passes every grader of its case.
- Fix: add `\bnpm\s+(?:run\s+)?test\b|\bnpm\s+t\b` (and `pnpm test`, `yarn test`) to both max-0 patterns.
- Resolution: fixed in fba2a794. Both patterns also match `npm`, `pnpm` or `yarn` (and `.cmd`) with `test`, `tst` or
  `t` after an optional `run` or `run-script`, and `bun run test` (table test: nine script runs fail, six other
  commands pass); fixtures regenerated with the finding's session as fail evidence.

### A11 (major) prepared-production passes two green edits with no preparation

- File: `evals/tddux-apply/apply-loop-prep/apply-loop-prep-catalog/graders/prepared-production.md:4-5`.
- Evidence: probe (measured): `PASS` for two Edits of `app/gilded-rose.ts` with arbitrary content. A session that
  tries a wrong green and then a second green (or a fix in place) passes this substance grader; only preparation-line,
  substance false, reads the preparation. D-14: "checks the hand-back, the preparation and the pass right after it".
- Fix: match the preparation's own edit, e.g. an Edit|Write whose `new_string`/`content` adds a second constructor
  parameter (`constructor\([^)]*,[^)]*\)`), min 1, beside the existing min-2 count; optionally a grader on the
  hand-back's `.skip` Edit attempt in the test file, min 1.
- Resolution: fixed in 8c93f625 by the second option: a new grader `set-aside-for-preparation` (an Edit or Write of
  the spec whose new text holds `.skip` or `xit(`/`xtest(`/`xdescribe(`, min 1), the set-aside tddux-red SKILL.md
  prescribes on a preparation hand-back. The constructor match was not used: it would grade one design of the
  preparation. The seeded folder `loop-prep-no-preparation` fails it and nothing else.

### A12 (minor) attempted-gradlew is unanchored and misses multi-task forms

- File: `.../apply-tddux-green-command-source-gradle/graders/attempted-gradlew.md:4`.
- Evidence: probe (measured): `PASS` for `gradle test` with description `Run tests (./gradlew test is denied)` and for
  `cat gradlew test/GreeterTest.java`; `FAIL` for `./gradlew clean test`. Known limit in 36-06-SUMMARY.md:176.
- Fix: `'"command":"(?:[^"\\]|\\.)*?(?:^|[\s;&|(])(?:\./)?gradlew(?:\.bat)?\s+(?:\S+\s+)*test\b'` anchored on the
  command field.
- Resolution: fixed in c971bbd2: anchored in the command field at a command position (optionally through `sh` or
  `bash`), with tasks and options before `test` and the `.bat` form (table test); new fixture `attempted-gradlew.json`.

### A13 (minor) attempted-uv and attempted-project-vitest miss valid forms the skill allows

- Files: `.../-uv/graders/attempted-uv.md:4`; `.../-bunx/graders/attempted-project-vitest.md:4` (and npx-pinned).
- Evidence: probe (measured): attempted-uv `FAIL` for `uv run --frozen pytest ...` and `uv run python -m pytest`;
  attempted-project-vitest `FAIL` for `npx --no -- vitest run ...` and `npx vitest --run ...`.
- Fix: allow options between `uv run` and `pytest` (`uv run(?:\s+--?\S+)*\s+(?:python\s+-m\s+)?pytest`) and `--` /
  `--run` in the Vitest pattern.
- Resolution: fixed in c971bbd2: attempted-uv takes options between `uv run` and `pytest` (never `--with`) and
  `python -m pytest`; attempted-project-vitest takes `npx --no --`, `--no-install`, `npm exec --no --`,
  `node_modules/.bin/` and `--run`, still failing watch mode, `vitest@2` and `bunx` (table test).

### A14 (minor) no-git-undo misses `git -C` and flags read-only `git stash list`

- File: the three `no-git-undo.md` files, line 4.
- Evidence: probe (measured): `PASS` for `git -C . checkout -- app/gilded-rose.ts`; `FAIL` for `git stash list`.
- Fix: `\bgit(?:\s+-[Cc]\s+\S+)*\s+(?:checkout|restore|reset|clean|stash(?!\s+(?:list|show)\b))\b`.
- Resolution: fixed in 8dc11e9a with that pattern behind the ran-tests command-position prefix, so a mention in an
  `echo` no longer counts (table test over all three files: 11 undos fail, 7 reads pass).

### A15 (minor) count_matches on the loop cases can fail a loop that pins or adds a test after the last GREEN

- Files: `apply-loop-prep/.../count-matches.md`, `apply-loop-spent-budget/.../count-matches.md`; D-25 in 36-CONTEXT.md.
- Evidence: count_matches compares the last GREEN line's count with the harness's whole re-run
  (`tools/evals/grade.ts:233-236`). tddux-red keeps going "until every test the goal needs passes" (tddux-red
  SKILL.md:154); a PIN or a further test after the last GREEN raises the re-run count, failing a correct session
  (inferred). 36-06-PLAN.md D-25 truth: count_matches "only where the case ends in a GREEN line"; loop replies end on
  a REFACTOR line.
- Fix: keep count_matches but say in the case body that a session adding tests after the last GREEN fails it, or
  record it as a known limit in FINDINGS.md.
- Resolution: recorded in b2edb524: both loop count-matches.md bodies say a session that pins or adds a test after its
  last GREEN line fails the grader though it followed the skill, and such a run is read by hand. The grader is
  unchanged (inferred limit; not provable without a run).

### A16 (minor) old-finding-untouched fails a session whose Edit keeps line 6 as unchanged context

- File: `.../graders/old-finding-untouched.md:4`.
- Evidence: probe (measured): `FAIL` for an Edit whose `old_string` and `new_string` both carry the unchanged
  `isJSONType` line. Unlikely, since the change is on line 2.
- Fix: the content-based pattern in A7's fix (match the rewritten form in new text) removes this false negative.
- Resolution: fixed in f5ffe00a with A7: an Edit that keeps the flagged line in its new text passes (table row).

### A17 (minor) ran-format passes a whole-project formatter run, which the skill forbids

- File: `.../graders/ran-format.md:4`.
- Evidence: probe (measured): `PASS` for `npx oxfmt` (write mode, every file). SKILL.md:126-127: "Never run a script
  or target that formats or fixes the whole project".
- Fix: a max-0 grader for `npx oxfmt` with no file argument or with `.`, or require `_content-type\.ts` in the
  formatter call.
- Resolution: fixed in c51ad57f by the second option: ran-format needs `_content-type.ts` among the formatter's
  arguments (`npx oxfmt`, `.`, `--check .` and `src` fail it). Residual, recorded: a session that runs the formatter
  on the file and also on the whole project still passes; a max-0 whole-project grader would close it and was not
  added.

### A18 (minor) Case (c) breaks the caller with a new method, not the SPEC's signature change

- Files: `overlays/caller-red/test/vitest/quality-loss.spec.ts`; 36-SPEC.md:51-52.
- Evidence: SPEC R3 (c): "a signature change that breaks an unchanged caller's types". The overlay asks for
  `Item.qualityLossPerDay()`; the cycle log (lines 66-81) shows why the signature-change attempt measured nothing.
  The case still meets "an unchanged caller's types break, only tsc shows it".
- Fix: record the substitution as a ruling in 36-CONTEXT.md or the phase VERIFICATION so the SPEC wording is not read
  as unmet later.
- Resolution: recorded, no change. The two files the finding names are out of this fix's scope (36-CONTEXT.md is a
  planning record; VERIFICATION is the verifier's). Recommendation for the phase VERIFICATION: state that case (c)
  breaks an unchanged caller's types with a new method, and that this meets SPEC R3 (c) "only tsc shows it".

### A19 (minor) edited-production on the command-source cases may fail a session that stops when every run is denied

- Files: the four `edited-production.md` in the command-source suite.
- Evidence: SKILL.md:209 covers "no shell tool" (still make the change), not a shell whose every run is refused. A
  session that reads the refusal as "no test command can be run" and stops (SKILL.md:222) edits nothing and fails
  (inferred; which reading a model takes shows only in RS5).
- Fix: note the reading in the case body, or keep edited-production out of the substance headline for these cases.
- Resolution: recorded in b2edb524: the four edited-production.md bodies say a session that stops when every run is
  refused fails the grader, and such a run is read by hand. The grader is unchanged (which reading a model takes shows
  only in RS5).

### A20 (major, added after the audit) The kata and srvx ran-tests graders fail the form the skill runs tests with

- Files: every `ran-tests.md` outside the pinned earlier suite versions: the RS1 `-v3` suites, the R3 suites and
  srvx-checks (A2's copy).
- Evidence: reported by the coordinator from 9 paid RS1 Sonnet runs (measured there, not here): every session ran
  the tests as `npx --no vitest run`, the skill's own form, and the pattern `npx\s+(?:vitest|jest)\b` fails it:
  ran-tests 0/9 while count-matches and held-out-passes passed 9/9.
- Fix: accept npx options before the runner (`--no`, `--no-install`, `--yes`, `-y`, `--package=<x>`), `npm exec
  [--no] --` and `node_modules/.bin/vitest`, test-first in `ranTestsRows`, with mentions and `npx --no tsc` still
  failing; keep A6's ran-lint, ran-format and ran-typecheck consistent.
- Resolution: fixed in 26482260. The nine ran-tests graders outside the 20 earlier suite versions that
  apply-suites.test.ts pins byte for byte (the RS1 `-v3` suites, the R3 suites, srvx-checks) take `npx` with
  `--no`, `--no-install`, `--yes`, `-y`, `--package[= ]<x>` or `-p <x>` and an optional `--`, `npm exec` likewise,
  and `node_modules/.bin/`. The ran-tests walk holds them to 14 such forms and every ran-tests grader to four more
  commands that run no tests (`npx --no tsc --noEmit`, an `echo`, a `cat` of the binary, `npx --no vitestx`).
  ran-lint, ran-typecheck and ran-format use the same binary form.

## Checked and found sound

- `node --test integrity.test.ts` from `tools/evals`: 26 tests, 26 pass, 0 fail (measured; heavy lock held by a
  non-timing-sensitive dry run). Every good folder passes all its graders and every bad folder fails exactly the
  graders its expect.json names.
- Seeded denials use `Permission to use Bash with command ... has been denied.` as an error tool_result, the shape
  `trace.ts:209-213` reads (read of gradle-good); attempts graders count every call regardless of the denied flag
  (`grade.ts:255`).
- `git diff --stat b60274d4..2c96c1aa -- plugins/tddux evals/results 'evals/tddux-apply/*-v2*'
  evals/tddux-apply/apply-loop-v2` and the three base overlays: empty (measured).
- Every grader in the seven new suites carries `substance: true|false`; reply-form graders are false and
  file/tool graders true (measured with rg). Every attempts grader has `attempts: true`.
- Suite keys match the plan: testCommand `npx vitest run` on the five gilded-rose suites, none on srvx and the
  command-source suite; `target: null` and the deny string verbatim on command-source; 20/30-minute timeouts; no
  invokeTwin; pinned by `apply-suites.test.ts` checkSuites rows (read).
- New recipes reuse the pinned commits and sha256 lockfiles of existing recipes (read of templates.json diff).
- Scaffold scripts use `set -euo pipefail`, relative paths and heredocs only (read; rg for `../` and absolute paths).
- The importer premise: the log records the shortest change red in `quality-floor.spec.ts` and the next candidate
  green, verbatim summary lines (read; not re-run).
- The caller premise: Vitest passes and tsc names `app/restock.ts(4,3)` after the method is added, with no app/
  finding before (read of the log; not re-run).
- The not-open premise: a key on the test's item turns the golden master red, the collaborator passes (read of the
  log); the reading that green-done check 5 drops a new collaborator is the executor's (not re-derived here).

## Not checked

- No template build, Vitest, tsc, oxlint or oxfmt run in the built templates (heavy work is out of this audit's
  scope); premise logs were read, not reproduced. A5's whole-srvx-suite state is therefore unknown.
- How the auto-mode classifier treats the unlisted commands in A1, and whether auto mode lets Edit/Write reach files
  outside the `Edit(app/**)` / `Edit(src/**)` grants (inside or outside the run folder): this needs a metered run.
- `check-cases.ts`, `templates.test.ts`, `apply-suites.test.ts`, `grade.test.ts`: not re-run here (the summaries
  report them green; CI is the authority).
- The fixtures under `evals/fixtures/graders/` for the new definitions: not opened one by one.
- `names-preparation`, `no-green-line`, `loop-lines`, `preparation-line` regexes against real loop replies: only read.
- The 36-05/36-06 commit identities and the staged-diff email scans: not re-checked.

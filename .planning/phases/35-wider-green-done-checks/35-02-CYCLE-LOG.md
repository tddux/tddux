# 35-02 cycle log

BASE: 1cc23a2625f632260197dc061065cab587e312da

Baselines at BASE (each command run once from the repo root):

1. `node .claude/skills/tddux-red-workspace/tools/check-rgr-routing.ts`
   - `SUMMARY: RGR-ROUTING GREEN -- 13 corpus cases exhaustive and at-most-one over 3 step-1 procedures, no bare catch-all terminal, no test-state key in any of 11 surfaces, in any intro paragraph, or in any of 3 step-1 lead-ins, citations resolve, descriptions within the 1536-char cap and single-axis`
   - rows: 229
   - `[PASS] [cls-01] hand-back -- tddux-green -- hands back to [tddux-red]`
2. `node .claude/skills/tddux-red-workspace/tools/loop-table/check-loop-table.ts`
   - `SUMMARY: LOOP-TABLE GREEN -- 149 states reachable from one test's red, with no other test set aside or with one, no cycle, no dead end, no second set-aside, every edge used; test-list growth is outside the model`
3. `node tools/evals/check-skills.ts`: `check-skills: OK - 4 skills, 9 example lines, 6 grader definitions`
   `node tools/evals/check-provenance.ts`: `[OK] no planning notes in 210 files`
   `node tools/evals/check-citations.ts`: `[OK] no citations in 210 files`
   `node tools/evals/check-names.ts`: `check-names: OK (3839 files)`
4. `node .claude/skills/tddux-refactor-workspace/tools/check-hygiene.ts`:
   `SUMMARY: hygiene GREEN -- ASCII + work-email (214 files) + no-verbatim (211 files) all clean` (wide 214 / verbatim 211)
5. `rg -c '' plugins/tddux/skills/tddux-green/SKILL.md`: `361`
6. `rg -c -i -U 'hands?\s+(it\s+)?back\s+to\s+[`*_\[]*tddux-' plugins/tddux/skills/tddux-green/SKILL.md`: `3`

Format: `<n> | <test> | red: <summary> / <failure line> | green: <change> | refactor: <name or none>`, and
`test-after | <test> | <behavior it pins>`. Each red run is `node --test --test-reporter=tap <file>
--test-name-pattern=<pattern>`.

## Cycles

Task 1 (loop-text.test.ts `projectCheckSentences`, `testCommandSources` and the order and absence tests;
shipped-contract.test.ts `doneCheckPhrases`):

1 | projectCheckSentences `Run the tests with the project's own test command, found where the project names it: ... run as they give it` (`--test-name-pattern="project-check sentence"`) | red: tests 1, pass 0, `# fail 1` / `0 !== 1` | green: tddux-green's run paragraph's first sentence names the sources | refactor: none
2 | testCommandSources row `tddux-red` (`="finds the test command"`) | red: tests 1, pass 0, `# fail 1` / `0 !== 1` | green: tddux-red's run sentence names the same sources, the rest byte-identical | refactor: none
3 | testCommandSources row `tddux-refactor` (`="tddux-refactor finds the test command"`) | red: tests 1, pass 0, `# fail 1` / `0 !== 1` | green: tddux-refactor's run sentence names the same sources, the rest byte-identical | refactor: none
test-after | 'no doing skill finds the test command only in the package scripts or the runner config' | the old source wording is gone from all three skills; red on a seeded wrong version (the old clause put back in tddux-refactor): tests 1, pass 0, `# fail 1` / `Expected values to be strictly deep-equal` (`[0, 0, 1]`), then the seed removed with the Edit tool and the run green
4 | projectCheckSentences `When the change passes, run the project's own type check, lint and formatter, each found in the places the test command is, or in the tool's own config file` (`="project-check sentence"`) | red: tests 2, pass 1, `# fail 1` / `0 !== 1` | green: the new paragraph after the run paragraph, its first sentence | refactor: none

Scope addition (the coordinator's message, quoting Lars, 2026-12-17: "Commands could also be found in README.md or
CONTRIBUTING.md files"): the three source lists gain README.md and CONTRIBUTING.md; the house-check sentence points
to the test command's places, so it needs no word of its own.

5 | projectCheckSentences R8 row reworded: `... the project's CLAUDE.md, AGENTS.md, rules, ...` -> `... the project's CLAUDE.md, AGENTS.md, README.md, CONTRIBUTING.md, rules, ...` (`="project-check sentence /Run"`) | red: tests 1, pass 0, `# fail 1` / `0 !== 1` | green: tddux-green's list names README.md and CONTRIBUTING.md | refactor: none
6 | testCommandSources pin reworded the same way, row `tddux-red` (`="tddux-red finds the test command"`) | red: tests 1, pass 0, `# fail 1` / `0 !== 1` | green: tddux-red's list names README.md and CONTRIBUTING.md | refactor: none
7 | testCommandSources row `tddux-refactor` (`="finds the test command"`) | red: tests 3, pass 2, `# fail 1` / `0 !== 1` | green: tddux-refactor's list names README.md and CONTRIBUTING.md | refactor: none
8 | projectCheckSentences `Run lint and the formatter on the production files the change edited, naming those files in the command, and never on a test file` (`=never`) | red: tests 5, pass 4, `# fail 1` / `0 !== 1` | green: the production-files sentence | refactor: none
9 | projectCheckSentences `run the type check as the project defines it, and read only its findings in those production files` (`="project-check sentence.*defines"`) | red: tests 1, pass 0, `# fail 1` / `0 !== 1` | green: the type-check clause after a semicolon | refactor: none
10 | projectCheckSentences `A finding counts against the change only when it is on a line the change added or changed` (`=...against`) | red: tests 1, pass 0, `# fail 1` / `0 !== 1` | green: the own-lines sentence | refactor: none
11 | projectCheckSentences `Fix such a finding once, editing only those lines, then run the test runs above again and that check after them` (`=...Fix`) | red: tests 1, pass 0, `# fail 1` / `0 !== 1` | green: the one-fix sentence | refactor: none
12 | projectCheckSentences `A finding still there after that fix, or a test the fix turned red, fails the step: ... naming the check and the finding with its file and line` (`=...still`) | red: tests 1, pass 0, `# fail 1` / `0 !== 1` | green: the failure sentence | refactor: none
13 | projectCheckSentences `The formatter may change only the lines the change added or changed` (`=...may`) | red: tests 1, pass 0, `# fail 1` / `0 !== 1` | green: the formatter sentence's opening | refactor: none
14 | projectCheckSentences `where it has a check or diff mode, run that and make only the changes it reports on those lines, so a change to any other line is not made` (`=...diff`) | red: tests 1, pass 0, `# fail 1` / `0 !== 1` | green: the check-or-diff-mode clause (not made) | refactor: none
15 | projectCheckSentences `where it can only write, reverse by hand each change it made to any other line` (`=...hand`) | red: tests 1, pass 0, `# fail 1` / `0 !== 1` | green: the write-only clause (undone), with its reason pointing to the No refactoring check | refactor: none
16 | projectCheckSentences `When the formatter changed a line, run the test runs above again` (`=...formatter.{3}changed`) | red: tests 1, pass 0, `# fail 1` / `0 !== 1` | green: the tests-again-after-the-formatter sentence | refactor: none
17 | projectCheckSentences `A check the project names nowhere is not run and not mentioned` (`=...nowhere`) | red: tests 1, pass 0, `# fail 1` / `0 !== 1` | green: the silent-skip sentence | refactor: none
18 | projectCheckSentences `A check whose tool is not already in the project or its language's toolchain is not run either, and one sentence before the GREEN line names that check and where the project names it` (`=...toolchain`) | red: tests 1, pass 0, `# fail 1` / `0 !== 1` | green: the missing-tool sentence | refactor: none
19 | projectCheckSentences `Nothing is installed to run a check` (`=...installed`) | red: tests 1, pass 0, `# fail 1` / `0 !== 1` | green: the no-install sentence | refactor: none
20 | projectCheckSentences `with no shell tool, none of these checks runs` (`=...shell`) | red: tests 1, pass 0, `# fail 1` / `0 !== 1` | green: the no-shell clause | refactor: none
21 | projectCheckSentences, the stop-list entry `when a finding of the type check, lint or formatter on the change's lines is still there after one fix, or that fix turned a test red (the paragraph on those checks says what to name);` (`=...paragraph`) | red: tests 1, pass 0, `# fail 1` / `0 !== 1` | green: the stop-list entry before "when a done check fails (step 8)" | refactor: none
22 | projectCheckSentences, step 8 `8. Apply the change, run the tests and then the type check, lint and formatter as "Doing the step" says` (`="project-check sentence /8"`) | red: tests 1, pass 0, `# fail 1` / `0 !== 1` | green: step 8's first sentence | refactor: none
23 | order test 'tddux-green runs the type check, lint and formatter after the test runs pass and before the done checks' (`="before the done checks"`) | red: tests 1, pass 0, `# fail 1` / `missing anchor: Step 8 then runs the done checks` | green: the paragraph's last sentence `Step 8 then runs the done checks.` | refactor: none
24 | 'tddux-green points to step 8 once, after the project checks' (`="points to step 8 once"`) | red: tests 1, pass 0, `# fail 1` / `1 !== 0` | green: the run paragraph's last sentence shortened to "The change passes when every test in these runs passes." | refactor: none
25 | shipped-contract doneCheckPhrases `the project's formatter changing the lines the change added or changed is not such an edit; its change to any other line is` (`="formatter changing"`) | red: tests 1, pass 0, `# fail 1` / `Expected values to be strictly deep-equal` (no holder) | green: done check 5's formatter sentence | refactor: rewrapped the two lines it sits on (no wording change), shipped-contract re-run green
test-after | 'the doing skill tddux-green forbids installing a dependency to get a test run' (shipped-contract) | unchanged, green
test-after | 'tddux-green states the contradiction exception after the two-candidate rule and before the git and install bans' | unchanged, green: the new paragraph holds neither ban phrase
test-after | loopSentences row `when a done check fails (step 8), other than check 5 on an edit a preparation would make;` | unchanged, green
test-after | leaf-read-text 'tddux-green step 8 reads no file between the last run and the GREEN line' | unchanged, green (step 8's Read sentence kept)
test-after | shipped-contract stop condition `a rename, an extraction, a move, a reordering or a reformat of code the change does not otherwise touch` | unchanged, green
test-after | every 35-01 pin (widerRunSentences, the wider-run order tests, the doneCheckPhrases rows) | unchanged, green; the order test's anchor `The change passes when every test in these runs passes` still matches the shortened sentence

Task 1 whole-file runs (dot reporter, exit 0): loop-text.test.ts 215 tests, shipped-contract.test.ts 70, leaf-read-text.test.ts
29, green-kinds.test.ts 139. Old-wording search (`step\s+8\s+then\s+runs`, `Apply\s+the\s+change\s+and\s+run`,
`package\s+scripts\s+or\s+the\s+runner`) over tools/evals, .claude/skills and evals: no holder but the new absence test.

Task 2 (shipped-contract.test.ts, the done-check list test and `doneCheckPhrases`; loop-text.test.ts
`projectCheckSentences`):

26 | 'green-done.md lists the five done checks in order' -> 'green-done.md lists the six done checks in order', expecting `No silencing` last (`="six done checks"`) | red: tests 1, pass 0, `# fail 1` / `Expected values to be strictly deep-equal` (`- 'No silencing'`) | green: done check 6 with its bold name and its opening clause | refactor: none
27 | doneCheckPhrases ``a comment that switches a check off, such as a lint-disable or type-ignore comment, `@ts-expect-error` or `noqa` `` (`=noqa`) | red: tests 1, pass 0, `# fail 1` / `Expected values to be strictly deep-equal` (no holder) | green: the suppression-comment list | refactor: none
28 | doneCheckPhrases `a type assertion that tells the checker to trust a type it cannot prove` (`="cannot prove"`) | red: tests 1, pass 0, `# fail 1` / `Expected values to be strictly deep-equal` (no holder) | green: the type-assertion clause | refactor: none
29 | doneCheckPhrases ``a typescript `as` other than `as const`, a non-null `!`, ... `typing.cast` or a downcast of an object`` (`=downcast`) | red: tests 1, pass 0, `# fail 1` / `Expected values to be strictly deep-equal` (no holder) | green: the assertion list | refactor: none
30 | doneCheckPhrases ``a conversion that computes a new value, such as `number(x)`, `int(x)` or a numeric cast, is not such an assertion`` (`=conversion`) | red: tests 1, pass 0, `# fail 1` / `Expected values to be strictly deep-equal` (no holder) | green: the conversion exception | refactor: none
31 | doneCheckPhrases `with no shell tool this check still runs, on the change as written` (`="still runs"`) | red: tests 1, pass 0, `# fail 1` / `Expected values to be strictly deep-equal` (no holder) | green: the no-shell sentence | refactor: none
32 | projectCheckSentences `That fix adds no comment that switches a check off and no type assertion: the No silencing check in green-done.md fails the step on either` (`="project-check sentence.*silencing"`) | red: tests 1, pass 0, `# fail 1` / `0 !== 1` | green: the pointer sentence after the one-fix sentence | refactor: none
test-after | green-kinds 'green-done.md check 4 exempts the at-bound outcome' | unchanged, green (check 6 sits after check 5)
test-after | 'green-done.md holds the done checks once, above the GREEN line' and 'exactly one file under plugins/tddux holds the GREEN line template' | unchanged, green
test-after | loopSentences stop-list row `when a done check fails (step 8), other than check 5 on an edit a preparation would make;` and every Task 1 pin | unchanged, green

Task 2 whole-file runs (dot reporter, exit 0): shipped-contract.test.ts 75 tests, loop-text.test.ts 216, green-kinds.test.ts
139, leaf-read-text.test.ts 29.

Task 3 (README and CHANGELOG): docs only, no cycle. Whole-file runs (dot reporter, exit 0): shipped-contract.test.ts 75,
green-kinds.test.ts 139, identity.test.ts 53; check-names OK.

## Fix round 1

Base 968ac0cf. Findings from 35-02-INSTRUCTION-REVIEW.md "Fix round 1 scope (35-02)" and the oracle A2 triage line. The
loop-text pins were all written first and run together once before any shipped edit: `node --test --test-reporter=dot
tools/evals/loop-text.test.ts`, exit 1, 25 tests failed, each `0 !== 1` (the 13 new or reworded `projectCheckSentences`
rows and the 12 shared test-command rows below); after the shipped edits the same run passes. Pins whose new text
already existed were proven with a seeded wrong version instead, named in the row.

33 | projectCheckSentences `When the change passes, run the project's own type check, lint and formatter, in that order, each found where the test command is found (the run paragraph above), or in the tool's own config file` (replaces `... each found in the places the test command is, ...`; M1, S-m4) | red: batch run, `0 !== 1` | green: checks paragraph 1, order and source pointer | refactor: none
34 | projectCheckSentences `The script, target or config only tells which tool and settings the project uses` (new; M2) | red: batch run, `0 !== 1` | green: checks paragraph 1 | refactor: none
35 | projectCheckSentences ``Run lint and the formatter as that tool's installed binary (`node_modules/.bin`, `npm exec --no -- <tool>`, the venv or the toolchain, never a form that can download it), with the production files the change edited as its only paths, and never on a test file`` (replaces `Run lint and the formatter on the production files the change edited, naming those files in the command, and never on a test file`; M2, S-M5, B1) | red: batch run, `0 !== 1` | green: checks paragraph 1 | refactor: none
36 | projectCheckSentences `Never run a script or target that lints or formats the whole project, or a write or fix mode on any other file; a read-only check that cannot be narrowed to those files runs as named, and only its findings in those files are read` (new; M2, S-M2, B1) | red: batch run, `0 !== 1` | green: checks paragraph 1 | refactor: none
37 | projectCheckSentences `a finding on a line the change did not touch is not the change's, whichever check reports it` (new; S-m6) | red: batch run, `0 !== 1` | green: checks paragraph 2 | refactor: none
38 | projectCheckSentences `Fix the change's findings in one round, editing or adding only lines of the change, then run the test runs above and all three checks again, in the same order` (replaces `Fix such a finding once, editing only those lines, then run the test runs above again and that check after them`; oracle A2, M1, S-M4) | red: batch run, `0 !== 1` | green: checks paragraph 2 | refactor: none
39 | projectCheckSentences `That fix must pass the No silencing check in green-done.md.` (replaces `That fix adds no comment that switches a check off and no type assertion: ... fails the step on either`; Q4) | red: batch run, `0 !== 1` | green: checks paragraph 2 | refactor: none
40 | projectCheckSentences the stop sentence `A finding on the change's lines after that round, a new one the round added, a test the round turned red, or a test red after the formatter's change fails the step: undo the change, the fixes and the formatter's edits as the undo paragraph says, try no other candidate (a second candidate meets the same project check), write no GREEN line, and stop, naming the check or formatter, the finding or test, and its file and line` (replaces `A finding still there after that fix, ... reverse your own edits, ... naming the check and the finding with its file and line`; M1, L3, S-m5, W5, B3, Q2) | red: batch run, `0 !== 1` | green: checks paragraph 2 | refactor: none
41 | projectCheckSentences `Keep only the formatter changes the No refactoring check in green-done.md allows` (replaces `The formatter may change only the lines the change added or changed`; Q3) | red: batch run, `0 !== 1` | green: checks paragraph 3 | refactor: none
42 | projectCheckSentences ``When the formatter has a diff mode that shows lines, such as `gofmt -d`, `black --diff` or `rustfmt --check`, run that and make only the changes it shows on the change's lines`` (replaces `where it has a check or diff mode, run that and make only the changes it reports on those lines, ...`; S-M3) | red: batch run, `0 !== 1` | green: checks paragraph 3 | refactor: none
43 | projectCheckSentences `Otherwise read each production file the change edited, run the formatter's write mode on those files, then compare each with the copy you read and reverse every change it made to another line` (replaces `where it can only write, reverse by hand each change it made to any other line`; M2, S-M3) | red: batch run, `0 !== 1` | green: checks paragraph 3 | refactor: none
44 | projectCheckSentences stop-list entry `when a finding of the type check, lint or formatter on the change's lines is still there after one round of fixes, that round added a finding or turned a test red, or a test is red after the formatter's change (name the check or formatter, the finding or test, and its file and line);` (replaces the `... after one fix, or that fix turned a test red (the paragraph on those checks says what to name);` row; Q2, B3) | red: batch run, `0 !== 1` | green: the stop list | refactor: none
45 | `testCommandSentences` x `['tddux-red', 'tddux-green', 'tddux-refactor']`, 12 rows, one shared pattern per sentence (replaces the green `projectCheckSentences` source row and the red/refactor `testCommandSources` test, 3 matches, with the source sentence at 3 and three new sentences at 3 each; Q6, M3, Q5, L1, L2, S-m2, W4, B2): `The project names its commands in a package script or Makefile target, ... its CLAUDE.md, AGENTS.md, README.md, CONTRIBUTING.md or `.claude/rules` files, a file one of those names for tests or checks, or the project's own skills.`; `A command those files or skills give wins over one built from a script, target or config.`; ``Take the command with the runner, script, target and options the project gives, as one command that runs the tests or a check, with no install, download or chained command: drop a pipe, redirect or filter, and turn a `cd` into the folder's own script or the runner's own path option; a line that holds more than that is not the project's command.``; `This step's own run rules win over the form the project gives.` | red: batch run, 12 x `0 !== 1` | green: the run sentence of each of the three skills | refactor: none
46 | 'tddux-green points to step 8 once, after the project checks': now `[count of Step 8 then runs the done checks., count of and step 8 then runs the done checks]` deep-equal `[1, 0]` (was the old-wording count at 0 alone; L5, Q7 second part) | red: seeded wrong version (the sentence written twice), `--test-name-pattern="points to step 8 once"`, `# fail 1` / `actual [2, 0]` | green: seed removed | refactor: none
47 | doneCheckPhrases ``anything that switches a check off: a comment, attribute, annotation, pragma or lint-config entry, such as a lint-disable or type-ignore comment, `@ts-expect-error`, `noqa`, `#[allow(...)]`, `@suppresswarnings` or `#pragma warning disable` `` (replaces ``a comment that switches a check off, such as a lint-disable or type-ignore comment, `@ts-expect-error` or `noqa` ``; M4, S-m1, W3) | red: seeded wrong version (`#[allow(...)]` left out of check 6), `--test-name-pattern="anything that switches"`, `# fail 1` / `Expected values to be strictly deep-equal` (no holder) | green: check 6 in full | refactor: none
48 | leaf-read-text 'tddux-green opens green-done.md with the Read tool in step 4, ...': its sentence pattern `... drop a candidate its done checks 2 to 6 would fail` (replaces `2 to 5`, same count 1; W2) | red: seeded old wording (`2 to 5` put back in step 4), `--test-name-pattern="opens green-done.md with the Read tool in step 4"`, `# fail 1` / `actual [1, 0, 1]` | green: `2 to 6` | refactor: none. A duplicate loop-text row for the same sentence, added in the batch, was dropped once this existing pin was found.
test-after | loop-text 'no doing skill finds the test command only in the package scripts or the runner config' | unchanged, green (Q7 first part declined)
test-after | loop-text 'tddux-green runs the type check, lint and formatter after the test runs pass and before the done checks' | unchanged, green; its anchors still come in order across the three paragraphs
test-after | every other projectCheckSentences row (type check, finding attribution, formatter rerun, the four no-tool rows, step 8) | unchanged, green

Fix round 1 whole-file runs (dot reporter, exit 0): loop-text.test.ts 228 tests, shipped-contract.test.ts 75,
leaf-read-text.test.ts 29, green-kinds.test.ts 139, shipped-text.test.ts 21, identity.test.ts 53. Checkers: check-skills
`OK - 4 skills, 9 example lines, 6 grader definitions`; RGR-ROUTING GREEN, 13 cases over 3 step-1 procedures; LOOP-TABLE
GREEN, 149 states; hygiene GREEN, 214 files wide, 211 verbatim; check-provenance and check-citations OK, 210 files;
check-names OK; tsc on tools/evals exit 0; the non-ASCII scan of plugins/tddux, README.md and CHANGELOG.md exit 1
(none). tddux-green SKILL.md: 403 lines.

## Fix round 2

Base 95651ff5. Findings from 35-02-INSTRUCTION-REVIEW.md "Fix round 2 scope (35-02)". All pins below were written
first and run once before any shipped edit: `node --test --test-reporter=dot tools/evals/loop-text.test.ts`, exit 1,
11 tests failed, each `0 !== 1` (cycles 49 to 54); `node --test --test-reporter=tap --test-name-pattern="opens no
reference" tools/evals/leaf-read-text.test.ts`, `# fail 1`, `0 !== 1` (cycle 55). After the shipped edits both files
pass. Every reworded pin keeps its count of 1.

49 | projectCheckSentences `When the change passes, run the project's own type check, formatter and lint, in that order, so lint reads the formatted lines, each found where the test command is found (the run paragraph above), or in the tool's own config file` (replaces `... type check, lint and formatter, in that order, each found ...`; R2-L2) | red: batch run, `0 !== 1` | green: checks paragraph 1, order and reason | refactor: none
50 | projectCheckSentences `Run each check with the project's own config and no option that turns a rule or check off.` (new; R2-L4 second half) | red: batch run, `0 !== 1` | green: checks paragraph 1 | refactor: none
51 | projectCheckSentences `Lint runs read-only, never in its fix or write mode, and its findings are fixed by hand in the round of fixes below; only the formatter runs in a write mode, as its paragraph below says.` (new; R2-M1) | red: batch run, `0 !== 1` | green: checks paragraph 1 | refactor: none
52 | projectCheckSentences `Never run a script or target that formats or fixes the whole project, or a write or fix mode on any other file; a read-only check that cannot be narrowed to those files, lint included, runs as named, and only its findings in those files are read` (replaces `Never run a script or target that lints or formats the whole project, ...; a read-only check that cannot be narrowed to those files runs as named, ...`; R2-L1) | red: batch run, `0 !== 1` | green: checks paragraph 1 | refactor: re-wrapped the paragraph
53 | projectCheckSentences `8. Apply the change, run the tests and then the type check, formatter and lint as "Doing the step" says` (replaces `... type check, lint and formatter ...`; R2-L2, so step 8 names the new order) | red: batch run, `0 !== 1` | green: step 8 | refactor: none
54 | testCommandSentences x `['tddux-red', 'tddux-green', 'tddux-refactor']`, 6 rows: ``A command from the project's CLAUDE.md, AGENTS.md, `.claude/rules` files or skills wins over one from its README.md or CONTRIBUTING.md, and both win over one built from a script, target or config.`` (replaces `A command those files or skills give wins over one built from a script, target or config.`; R2-L3) and the form sentence with ``... with no install, download or chained command and no form that can download a tool (such as `npx` without `--no`, `pnpm dlx` or `uvx`): drop a pipe, ...`` (replaces `... with no install, download or chained command: drop a pipe, ...`; R2-L4) | red: batch run, 6 x `0 !== 1` | green: the run sentence of each of the three skills, word for word the same | refactor: re-wrapped the three run paragraphs the same way
55 | leaf-read-text 'tddux-green step 8 opens no reference between the last run and the GREEN line' (renamed from 'reads no file'): `Open no reference between the last run and the GREEN line: green-done.md is already open from step 4` (replaces `Read no file between ...`; R2-M2) | red: `# fail 1` / `0 !== 1` | green: step 8 | refactor: re-wrapped step 8
test-after | loop-text 'tddux-green runs the type check, lint and formatter after the test runs pass and before the done checks' | unchanged, green; its anchor `When the change passes, run the project's own type check` still leads the paragraph
test-after | projectCheckSentences `Fix the change's findings in one round, ... then run the test runs above and all three checks again, in the same order` | unchanged, green; it already says the rerun after the fix round runs the tests and all three checks (R2-L2 second half)
test-after | projectCheckSentences ``Run lint and the formatter as that tool's installed binary ...`` | unchanged, green

README.md and CHANGELOG.md (R2-L5) carry no pin, before or after: "a new finding the fix added" joins the stop they
describe, and their check order now reads type check, formatter and lint.

Fix round 2 whole-file runs (dot reporter, exit 0): loop-text.test.ts 230 tests (228 plus the two new rows),
shipped-contract.test.ts 75, leaf-read-text.test.ts 29, green-kinds.test.ts 139, shipped-text.test.ts 21,
identity.test.ts 53. Checkers, each equal to its base: check-skills `OK - 4 skills, 9 example lines, 6 grader
definitions`; RGR-ROUTING GREEN, 13 cases over 3 step-1 procedures; LOOP-TABLE GREEN, 149 states; hygiene GREEN, 214
files wide, 211 verbatim; check-provenance and check-citations OK, 210 files; check-names OK (3842 files); tsc on
tools/evals exit 0; the non-ASCII scan of plugins/tddux, README.md and CHANGELOG.md exit 1 (none). tddux-green
SKILL.md: 408 lines.

## Fix round 3

Base 66b3e9bc. Findings from 35-02-INSTRUCTION-REVIEW.md "Fix round 3 scope (35-02)". All pins below were written
first and run once before any shipped edit: `node --test --test-reporter=dot tools/evals/loop-text.test.ts`, exit 1,
15 tests failed: 12 count rows each `0 !== 1`, the two order tests `missing anchor: ...`, and the step-8 count test
`[0, 0]` against `[1, 0]`. After the shipped edits (commit 119b3728) the file passes, 235 tests. Every reworded pin
keeps its count of 1.

56 | projectCheckSentences `When the formatter changed a line, run the test runs above again, then lint.` (replaces `When the formatter changed a line, run the test runs above again`; R3-1) | red: batch run, `0 !== 1` | green: formatter paragraph | refactor: none
57 | 'tddux-green points to step 8 once, after the project checks': `When every check is clean, step 8 runs the done checks.` at 1 (replaces `Step 8 then runs the done checks.` at 1; the zero count of `and step 8 then runs the done checks` stays; R3-1) | red: `[0, 0]` against `[1, 0]` | green: formatter paragraph | refactor: none
58 | 'tddux-green runs the type check, formatter and lint after the test runs pass and before the done checks' (renamed from '... type check, lint and formatter ...'; R3-N1): anchor `When every check is clean, step 8 runs the done checks` (replaces `Step 8 then runs the done checks`; R3-1) | red: `missing anchor: When every check is clean, step 8 runs the done checks` | green: formatter paragraph | refactor: none
59 | 'tddux-green runs lint again after a formatter change, before it points to step 8' (new; R3-1): `When the formatter changed a line, run the test runs above again, then lint.` before `When every check is clean, step 8 runs the done checks.` | red: `missing anchor: When the formatter changed a line, run the test runs above again, then lint.` | green: formatter paragraph | refactor: none
60 | projectCheckSentences `When the project's formatter is its lint tool's fix mode, lint runs read-only and its formatting findings are fixed by hand like any other.` (new; R3-5) | red: batch run, `0 !== 1` | green: checks paragraph 1, after the lint read-only sentence | refactor: re-wrapped the rest of the paragraph
61 | projectCheckSentences stop-list row `when a finding of the type check, formatter or lint on the change's lines ...` (replaces `... type check, lint or formatter ...`; R3-N1) | red: batch run, `0 !== 1` | green: stop list | refactor: none
62 | testCommandSentences x `['tddux-red', 'tddux-green', 'tddux-refactor']`, 3 rows: ``A command from the project's CLAUDE.md, AGENTS.md, `.claude/rules` files or skills, or a file one of them names, wins over one from its README.md or CONTRIBUTING.md or a file one of those names, and both win over one built from a script, target or config.`` (replaces the sentence without the two file clauses; R3-2) | red: batch run, 3 x `0 !== 1` | green: the run paragraph of each of the three skills, word for word the same | refactor: re-wrapped the three run paragraphs the same way
63 | testCommandSentences x 3 skills, 3 rows: the form sentence with ``(such as `npx` without `--no` or `--no-install`, `pnpm dlx` or `uvx`)`` (replaces ``(such as `npx` without `--no`, `pnpm dlx` or `uvx`)``; R3-6) | red: batch run, 3 x `0 !== 1` | green: the run paragraph of each of the three skills | refactor: none
64 | testCommandSentences x 3 skills, 3 rows: `A script or target whose body holds such a form runs only when its tool is already in the project; otherwise it is not the project's command.` (new; R3-3) | red: batch run, 3 x `0 !== 1` | green: the run paragraph of each of the three skills, after the form sentence | refactor: none

CHANGELOG.md (R3-4) carries no pin, before or after: it now states the shipped order, with the files a rule, skill,
README.md or CONTRIBUTING.md names ranked with them. README.md states no source order and is unchanged.

Fix round 3 whole-file runs (dot reporter, exit 0): loop-text.test.ts 235 tests (230 plus the five new rows and
tests), shipped-contract.test.ts 75, leaf-read-text.test.ts 29, green-kinds.test.ts 139, shipped-text.test.ts 21,
identity.test.ts 53. Checkers, each equal to its base: check-skills `OK - 4 skills, 9 example lines, 6 grader
definitions`; RGR-ROUTING GREEN, 13 cases over 3 step-1 procedures; LOOP-TABLE GREEN, 149 states; hygiene GREEN, 214
files wide, 211 verbatim; check-provenance OK (no planning notes in 210 files); check-citations OK (no citations in
210 files); tsc on tools/evals exit 0; the non-ASCII scan of plugins/tddux, README.md and CHANGELOG.md exit 1 (none).
tddux-green SKILL.md: 412 lines.

## Fix round 4

Base 42835938. Findings from 35-02-INSTRUCTION-REVIEW.md "Fix round 4 scope (35-02)": R4-1 (with R4-4), R4-2,
R4-3; R4-5 is no change. All pins below were written first and run once before any shipped edit:
`node --test --test-reporter=dot tools/evals/loop-text.test.ts`, exit 1, 7 tests failed: 4 count rows each
`0 !== 1`, the two order tests `missing anchor: When no check that ran has a finding on the change's lines, step 8
runs the done checks` (one with the closing period), and the step-8 count test `[0, 0]` against `[1, 0]`. After the
shipped edits (commit 77572532) the file passes, 235 tests. Every reworded pin keeps its count of 1; no pin is added or dropped.

65 | testCommandSentences x `['tddux-red', 'tddux-green', 'tddux-refactor']`, 3 rows: ``A script or target whose body installs anything, or holds `pnpm dlx`, `uvx` or `npx` without `--no` or `--no-install` for a tool not already in `node_modules/.bin`, is not the project's command.`` (replaces `A script or target whose body holds such a form runs only when its tool is already in the project; otherwise it is not the project's command.`; R4-1, R4-4) | red: batch run, 3 x `0 !== 1` | green: the run paragraph of each of the three skills, word for word the same | refactor: re-wrapped the three run paragraphs the same way
66 | projectCheckSentences ``When the project's formatter is its lint tool's fix mode, there is no formatter step: lint runs read-only and its formatting findings are fixed by hand like any other.`` (replaces the sentence without `there is no formatter step:`; R4-3) | red: batch run, `0 !== 1` | green: checks paragraph 1 | refactor: re-wrapped the rest of the paragraph
67 | 'tddux-green points to step 8 once, after the project checks': `When no check that ran has a finding on the change's lines, step 8 runs the done checks.` at 1 (replaces `When every check is clean, step 8 runs the done checks.` at 1; the zero count of `and step 8 then runs the done checks` stays; R4-2) | red: `[0, 0]` against `[1, 0]` | green: formatter paragraph | refactor: none
68 | 'tddux-green runs the type check, formatter and lint after the test runs pass and before the done checks': anchor `When no check that ran has a finding on the change's lines, step 8 runs the done checks` (replaces `When every check is clean, step 8 runs the done checks`; R4-2) | red: `missing anchor: When no check that ran has a finding on the change's lines, step 8 runs the done checks` | green: formatter paragraph | refactor: none
69 | 'tddux-green runs lint again after a formatter change, before it points to step 8': second anchor `When no check that ran has a finding on the change's lines, step 8 runs the done checks.` (replaces `When every check is clean, step 8 runs the done checks.`; R4-2) | red: `missing anchor: When no check that ran has a finding on the change's lines, step 8 runs the done checks.` | green: formatter paragraph | refactor: none

CHANGELOG.md and README.md state none of the three changed sentences (no script-body rule, no lint fix-mode case, no
wording for when step 8 starts) and are unchanged.

Fix round 4 whole-file runs (dot reporter, exit 0): loop-text.test.ts 235 tests, shipped-contract.test.ts 75,
leaf-read-text.test.ts 29, green-kinds.test.ts 139, shipped-text.test.ts 21, identity.test.ts 53. Checkers, each equal
to its base: check-skills `OK - 4 skills, 9 example lines, 6 grader definitions`; RGR-ROUTING GREEN, 13 cases over 3
step-1 procedures; LOOP-TABLE GREEN, 149 states; hygiene GREEN, 214 files wide, 211 verbatim; check-provenance OK (no
planning notes in 210 files); check-citations OK (no citations in 210 files); tsc on tools/evals exit 0; the
non-ASCII scan of plugins/tddux, README.md and CHANGELOG.md exit 1 (none). tddux-green SKILL.md: 414 lines.

### Fix round 4 follow-up (orchestrator)

The executor flagged that the R4-1 sentence reads two ways: "for a tool not already in `node_modules/.bin`" can bind to
all three forms, which lets `pnpm dlx` and `uvx` through when the tool is installed. Claude's ruling: bind it to `npx`
only.

70 | testCommandSentences script-body row (3 rows): `A script or target whose body installs anything, holds `pnpm dlx` or `uvx`, or holds `npx` without `--no` or `--no-install` for a tool not in `node_modules/.bin`, is not the project's command.` | red: 3 failures of 235 | green: the run paragraph of tddux-green, tddux-red and tddux-refactor, same words | refactor: none

Whole-file runs after it: loop-text 235, shipped-contract 75, leaf-read-text 29, green-kinds 139, shipped-text 21,
identity 53, all 0 failures; check-skills OK; RGR-ROUTING GREEN; LOOP-TABLE GREEN (149 states); hygiene GREEN; tsc exit
0; non-ASCII scan exit 1.

### Fix round 5 (orchestrator, from the round 5 review of fix round 4)

71 | testCommandSentences script-body row (3 rows): `A script or target whose body installs anything or holds a form that can download a tool, such as `pnpm dlx`, `yarn dlx`, `bunx` or `uvx`, is not the project's command; `npx` without `--no` or `--no-install` is allowed there only for a tool already in a `node_modules/.bin` of the project or its workspace root.` (R5-1, R5-3) | red: 3 of the 4 failures | green: the run paragraph of the three skills, same words | refactor: none
73 (fix round 6) | testCommandSentences script-body row (3 rows): adds "`npx` or `npm exec`" and ", named with no version and no `--package`" (R6-2, R6-3) | red: 3 of 6 failures | green: the three run paragraphs | refactor: none
74 (fix round 6) | new testCommandSentences row (3 rows): `A project's own build tool or wrapper that fetches the dependencies or distribution the project pins, such as `./gradlew`, `./mvnw`, `uv run` or `cargo`, counts as neither.` (R6-1) | red: 3 of 6 failures | green: the three run paragraphs | refactor: none. After it: loop-text 238 (235 + 3), the other five files and every checker as before, tsc exit 0, non-ASCII scan exit 1.
75 (fix round 7) | testCommandSentences npx row (3 rows): adds "or `-p`" (R7-4) | red: 3 of 7 failures | green: the three run paragraphs | refactor: none
76 (fix round 7) | testCommandSentences wrapper row (3 rows): new examples and "counts as neither an install nor a form that can download a tool, as the command itself or in a script or target's body." (R7-2, R7-3) | red: 3 of 7 failures | green: the three run paragraphs | refactor: none
77 (fix round 7) | new projectCheckSentences row: `Nothing is installed to run a check, and a build tool or wrapper that would fetch the check's tool is not run for it;` (R7-1) | red: the 7th failure | green: tddux-green checks paragraph | refactor: none. After it: loop-text 239, the other five files and every checker as before, tsc exit 0, non-ASCII scan exit 1.
78 (fix round 8) | testCommandSentences wrapper row (3 rows): reordered examples and ", unless the goal or task names a plugin the project's build file does not declare." (R8-2, R8-3) | red: 3 of 4 failures | green: the three run paragraphs | refactor: none
79 (fix round 8) | projectCheckSentences check-fetch row: `Nothing is installed to run a check, and a check whose tool only a build tool or wrapper provides, such as a `./gradlew` or `./mvnw` plugin task or a tool `uv run` would sync, is not run;` (R8-1) | red: the 4th failure | green: tddux-green checks paragraph | refactor: none. After it: loop-text 239, the other five files and every checker as before, tsc exit 0, non-ASCII scan exit 1.
80 (fix round 9) | testCommandSentences wrapper row (3 rows): ", unless the goal, task or an option names or applies a plugin the project's build file does not declare." (R9-3) | red: 3 of 4 failures | green: the three run paragraphs | refactor: none
85 (D-A follow-up review, orchestrator) | loop-text: pre-change row and no-run-before row reworded, test-code row and red-test row reworded, one new matching row, fail sentence and stop entry "in test code"; shipped-contract: check 5 phrase widened to any check's new finding (R11-1..R11-6) | red: 7 of 245 and 1 of 76 (a first run failed to parse from a duplicated `/g],` in a pin, fixed before the red run) | green: tddux-green run, findings and stop paragraphs; green-done.md check 5; README and CHANGELOG "test code" and rewraps (R11-9) | refactor: none. After it: loop-text 245, shipped-contract 76, the other four files and every checker as before, tsc exit 0, non-ASCII scan exit 1.
84 (D-A round review, orchestrator) | loop-text: type-check clause reworded, 4 new rows (pre-change type check and lint, no-before-run fallback, test-file finding fails, red test's own file), findings, fix round, fail sentence and stop entry reworded; shipped-contract: done check 5 call-site phrase (R10-1..R10-5, O11-1, O11-2) | red: 9 of 244 and 1 of 76 | green: tddux-green run and project-check paragraphs, stop entry; green-done.md check 5; README and CHANGELOG reworded (R10-6) | refactor: none. After it: loop-text 244, shipped-contract 76, the other four files and every checker as before, tsc exit 0, non-ASCII scan exit 1.
83 (oracle round 10 D-A, Lars's ruling, orchestrator) | projectCheckSentences rows (type check before the first edit; which findings count; fix round; fail sentence; stop entry) and the step-8 pointer count: a new type-check finding in another file counts against the change | red: 7 of 240 | green: tddux-green project-check paragraphs, stop entry; the two order-test anchors on the step-8 sentence updated to the new sentence (same strictness) | refactor: none. After it: loop-text 240, the other five files and every checker as before, tsc exit 0, non-ASCII scan exit 1.
82 (oracle round 10 ambiguity, orchestrator) | widerRunSentences importer row: "...is left to that package's suite, and one sentence before the GREEN line names those files;" | red: 1 of 240 | green: tddux-green importer sentence | refactor: none. After it: loop-text 240, the other five files and every checker as before, non-ASCII scan exit 1.
81 (fix round 9) | projectCheckSentences check-fetch row: "...or a tool `uv run` would sync that the venv does not already hold, is not run, and the same sentence before the GREEN line names it;" (R9-1, R9-2, oracle round 8) | red: the 4th failure | green: tddux-green checks paragraph | refactor: none. After it: loop-text 239, the other five files and every checker as before, tsc exit 0, non-ASCII scan exit 1.
72 | projectCheckSentences fix-round row: `...then run the test runs and the checks above again, in the same order` (replaces `...test runs above and all three checks again...`; R5-2) | red: the 4th failure | green: tddux-green findings paragraph | refactor: none

Whole-file runs after it: loop-text 235, shipped-contract 75, leaf-read-text 29, green-kinds 139, shipped-text 21,
identity 53, all 0 failures; check-skills OK; RGR-ROUTING GREEN; LOOP-TABLE GREEN (149 states); hygiene GREEN; tsc exit
0; non-ASCII scan exit 1.


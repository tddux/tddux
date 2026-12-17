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


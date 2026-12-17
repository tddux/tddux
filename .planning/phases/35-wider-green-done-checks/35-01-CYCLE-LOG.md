# 35-01 cycle log

BASE: 1fdfbd67ce4d1cfd6dd6eb94cc0e4a6b19df8167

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
4. `node .claude/skills/tddux-refactor-workspace/tools/check-hygiene.ts`:
   `SUMMARY: hygiene GREEN -- ASCII + work-email (214 files) + no-verbatim (211 files) all clean` (wide 214 / verbatim 211)
5. `rg -c '' plugins/tddux/skills/tddux-green/SKILL.md`: `337`
6. `rg -c -i -U 'hands?\s+(it\s+)?back\s+to\s+[`*_\[]*tddux-' plugins/tddux/skills/tddux-green/SKILL.md`: `3`

Format: `<n> | <test> | red: <summary> / <failure line> | green: <change> | refactor: <name or none>`, and
`test-after | <test> | <behavior it pins>`. Each red run is `node --test --test-reporter=tap <file>
--test-name-pattern=<pattern>`.

## Cycles

Task 1 (loop-text.test.ts `widerRunSentences`, one row per cycle; shipped-contract.test.ts `doneCheckPhrases`):

1 | widerRunSentences `When every test in those module runs passes, widen the run` (`--test-name-pattern=widen`) | red: tests 1, pass 0, `# fail 1` / `0 !== 1` | green: run paragraph's last sentence opens with the widen sentence | refactor: none
2 | widerRunSentences `First the importer run: search the test files for an import of each production module the change edited` (`=First`) | red: tests 1, pass 0, `# fail 1` / `0 !== 1` | green: the importer-run search clause | refactor: none
3 | widerRunSentences `run every test file that imports one and is not among the module runs together, as one plain command with the project's own runner` (`=among`) | red: tests 2, pass 1, `# fail 1` / `0 !== 1` | green: the importer-run command clause | refactor: none
4 | widerRunSentences `when there is no such file, there is no importer run` (`=such`) | red: tests 2, pass 1, `# fail 1` / `0 !== 1` | green: the empty-importer clause | refactor: none
5 | widerRunSentences `When it passes, run the fast suite when it is cheap` (`=fast`) | red: tests 1, pass 0, `# fail 1` / `0 !== 1` | green: the fast-suite run sentence | refactor: none
6 | widerRunSentences, the slow-test exclusion `The fast suite is the project's test command without the tests the project itself keeps apart as slow, ...` (`=database`) | red: tests 1, pass 0, `# fail 1` / `0 !== 1` | green: the fast-suite definition sentence | refactor: none
7 | widerRunSentences, the one-minute line `It is cheap unless its last run in this reply took one minute or more by the runner's own duration line` (`=minute`) | red: tests 1, pass 0, `# fail 1` / `0 !== 1` | green: the one-minute sentence | refactor: none
8 | widerRunSentences, the no-duration default `so its first run in a reply always happens; with no duration line, it is cheap` (`=always`) | red: tests 1, pass 0, `# fail 1` / `0 !== 1` | green: the first-run and no-duration clause | refactor: none
9 | widerRunSentences, the skip sentence `When it is not cheap, skip it and say so in one sentence before the GREEN line` (`="not.{3}cheap"`) | red: tests 1, pass 0, `# fail 1` / `0 !== 1` | green: the skip sentence | refactor: none
10 | widerRunSentences `The change passes when every test in these runs passes` (`=these`) | red: tests 3, pass 2, `# fail 1` / `0 !== 1` | green: "those module runs" -> "these runs" in the closing sentence | refactor: rewrapped the run paragraph's lines (no wording change); all 10 rows re-run green
11 | loopSentences row reworded: `write the GREEN line as soon as the module runs and the done checks pass` -> `write the GREEN line as soon as the runs after the change and the done checks pass` (`="as.{3}soon"`) | red: tests 1, pass 0, `# fail 1` / `0 !== 1` | green: the loop paragraph's as-soon-as sentence | refactor: none
12 | order test 'tddux-green runs the module runs, then the importer run, then the fast suite, before the undo paragraph' (`="then the importer run"`) | red on a seeded wrong version (the text had already landed: "run the fast suite when it is cheap" put before "First the importer run"): tests 1, pass 0, `# fail 1` / `Expected values to be strictly deep-equal` (positions 4836 before 4799) | green: seeded sentence removed | refactor: none
13 | doneCheckPhrases row reworded: `runs these checks after the module test runs that follow the change` -> `runs these checks after the runs that follow the change and before its green line` (shipped-contract.test.ts, `="runs these checks"`) | red: tests 1, pass 0, `# fail 1` / `+ [] - ['plugins/tddux/references/green-done.md']` | green: green-done.md's done-check intro | refactor: none
test-after | check-skills run-output clause | `node tools/evals/check-skills.ts` OK at its BASE line; the clause stays whole in the run paragraph
test-after | 'the doing skill tddux-green forbids installing a dependency to get a test run' | the no-install sentence stays (shipped-contract.test.ts green)
test-after | 'tddux-green states the contradiction exception after the two-candidate rule and before the git and install bans' | order anchors unmoved (loop-text.test.ts green)
test-after | 'tddux-green runs the open check in step 4, ...' | order anchors unmoved (loop-text.test.ts green)
test-after | every other `loopSentences` row | each still exactly once (loop-text.test.ts 185/185)

Task 1 commit: f4330af9.

Task 2 (the undo paragraph and done check 1):

14 | widerRunSentences `The importer run and the fast suite have no run before the change: when a test in either fails after the change, undo the change and run that test alone again` (`=either`) | red: tests 6, pass 5, `# fail 1` / `0 !== 1` | green: the first wider-run sentence after the undo paragraph's second sentence | refactor: none
15 | widerRunSentences `Still red, it was red before this step: stop as the paragraph on tests that were already red says` (`="Still.{3}red"`) | red: tests 1, pass 0, `# fail 1` / `0 !== 1` | green: the still-red sentence | refactor: none
16 | widerRunSentences `Green, the change broke it.` (`="Green,"`) | red: tests 1, pass 0, `# fail 1` / `0 !== 1` | green: the green sentence | refactor: none
17 | order test 'tddux-green handles a wider-run failure inside the undo paragraph, before its next-candidate rule' (`="wider-run failure inside"`) | red on a seeded wrong version (the text had already landed: the three wider-run sentences moved after "try the next candidate from step 3 once"): tests 1, pass 0, `# fail 1` / `Expected values to be strictly deep-equal` (positions 6461 before 6322) | green: sentences put back after the undo paragraph's second sentence | refactor: none
18 | doneCheckPhrases row added `is read from the runner's own summaries of the runs after the step's last edit, from the widest of them, each test counted once` (`=widest`); old row `the sum of the passed counts the runner's own summary prints for each module run after the change` removed in the same cycle | red: tests 1, pass 0, `# fail 1` / `+ [] - ['plugins/tddux/references/green-done.md']` | green: done check 1's opening clause | refactor: none
19 | doneCheckPhrases row added `the passed count of the fast suite when it ran, else the sum of the passed counts of the module runs and the importer run, with no test file counted twice` (`="else the sum"`) | red: tests 1, pass 0, `# fail 1` / `+ [] - ['plugins/tddux/references/green-done.md']` | green: done check 1's widest-run clause | refactor: none
20 | doneCheckPhrases row added `the check fails when a run it reads shows no summary to read` (`="run it reads"`); old row `the check fails when a module run shows no summary to read` removed in the same cycle | red: tests 1, pass 0, `# fail 1` / `+ [] - ['plugins/tddux/references/green-done.md']` | green: done check 1's no-summary sentence; check 1 rewrapped | refactor: none
test-after | `'never from the run of the new test alone, and never from output a filter cut'` and `'a skipped test is never counted'` | kept in check 1 unchanged (shipped-contract.test.ts green)
test-after | 'every GREEN example line names a listed transformation as its move' and `node tools/evals/check-skills.ts` | GREEN examples untouched; check-skills OK at its BASE line
test-after | 'tddux-green fixes one wrong detail before the next-candidate try' and 'tddux-green states the contradiction exception after the two-candidate rule' | order anchors unmoved (loop-text.test.ts green)
test-after | `'a run with any failing test gets no green line'` stop-condition row | kept in check 1 (shipped-contract.test.ts green)

Task 2 commit: 302334f4.

Process note: the first whole-file run of loop-text.test.ts after Task 1 was piped through `rg` to read the totals, against the plan's no-filter rule; it was re-run plain with the runner's own `dot` reporter, and every later whole-file run used that reporter.

## Fix round (instruction review)

Base: bd09057d. Findings by id from 35-01-INSTRUCTION-REVIEW.md and 35-ORACLE-REVIEW.md.

F1 | Q3: shipped-text.test.ts 'assertInOrder passes anchors found in the order given, a string or a pattern, and fails a missing or misplaced one' (`--test-name-pattern=assertInOrder`) | red: tests 1, pass 0, `# fail 1` / `SyntaxError: The requested module './shipped-text.ts' does not provide an export named 'assertInOrder'` | green: `assertInOrder(text, anchors)` in shipped-text.ts | refactor: Move Function -- the eight order-assertion copies (seven tests in loop-text.test.ts, one in leaf-read-text.test.ts) call it; loop-text.test.ts 189/189 and leaf-read-text.test.ts 29/29 before and after, the same anchors in the same order; only the leaf-read failure message changed (it now names the missing anchor)


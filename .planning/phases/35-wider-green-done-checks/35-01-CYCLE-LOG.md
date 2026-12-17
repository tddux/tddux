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

Checker baselines at ba1719f6 (shipped text as at bd09057d): check-skills `OK - 4 skills, 9 example lines, 6 grader definitions`; check-provenance `[OK] no planning notes in 210 files`; check-citations `[OK] no citations in 210 files`; hygiene `SUMMARY: hygiene GREEN -- ASCII + work-email (214 files) + no-verbatim (211 files) all clean` (wide 214 / verbatim 211); loop-table and routing SUMMARY lines and the tddux-green hand-back row as in the BASE record above. Red runs below put `--test-name-pattern` before the file (after the file, node passes it to the script and runs every test).

F2 | L6 + oracle D1: widerRunSentences row `run every test file that imports one and is not among the module runs together, ...` -> `run together every test file that imports one, leaving out those among the module runs and those the project itself keeps apart as slow, as one plain command with the project's own runner` (`=leaving`) | red: tests 2, pass 1, `# fail 1` / `0 !== 1` | green: the importer-run clause reworded; Q2: the sentence "When every test in those module runs passes, widen the run." now opens its own paragraph | refactor: none
F3 | L2: row `When it passes, run the fast suite when it is cheap` -> `When the importer run passes, or there is none, run the fast suite when it is cheap` (`="none,.s"`) | red: tests 1, pass 0, `# fail 1` / `0 !== 1` | green: the sentence reworded | refactor: none
F4 | F6: slow-test exclusion row reworded to `The fast suite is the test command of the project or package that holds the changed module, without the tests the project itself keeps apart as slow, ... or that whole test command when it keeps none apart`; new row `the importer run still reaches test files in other packages` (`=package`) | red: tests 2, pass 0, `# fail 2` / `0 !== 1` (each) | green: the fast-suite definition reworded and the clause added | refactor: none
F5 | oracle D2 (Lars, 2026-12-17, "3. Oracle directive D2: OK"): the no-duration-default row `so its first run in a reply always happens; with no duration line, it is cheap` -> `so its first run in a reply always happens. When the runner prints no duration line, measure the run yourself: one plain command that prints the time right before the fast suite and one right after it (`date +%s` in Bash, `Get-Date` in PowerShell), the difference being its duration` (`=Get-Date`) | red: tests 1, pass 0, `# fail 1` / `0 !== 1` | green: the timestamp sentence replaces the cheap-by-default clause | refactor: none
F6 | M1 + B2/W4 + corrected Q1: new firstGreenAndFixSentences rows `When any run after a change made under Obvious Implementation is red for one plain wrong detail` and `after such a fix, make every run after the change again, from the module runs on`; the undo-paragraph order test gains the anchor `open references/kind-fix-in-place.md with the Read tool` between `Undoing a change means` and the wider-run sentence (title now '... after the fix-in-place check and before its next-candidate rule') | red: tests 3, pass 0, `# fail 3` / `0 !== 1` (each row) and the order test `Expected values to be strictly deep-equal` (6880 before 6510) | green: the fix-in-place sentence moved ahead of the wider-run sentences, reworded to any run, with the rerun clause | refactor: none
F7 | B1/W1 (replaces L1): row `... undo the change and run that test alone again` -> `... undo the change and run the same command again` | red: (run with F8, F9) tests 3, pass 0, `# fail 3` / `0 !== 1` | green: sentence reworded | refactor: none
F8 | B3: row `Still red, it was red before this step: stop as ...` -> `Still red, compare the code with your edits, reverse any that remain, and run it again; still red, it was red before this step: stop as the paragraph on tests that were already red says` | red: as F7 | green: sentence reworded | refactor: none
F9 | L3: row `Green, the change broke it.` -> `Green, the change broke it and is already undone: go on to the next candidate as the next sentence says, with no second undo.` | red: as F7 | green: sentence reworded | refactor: rewrapped the widen paragraph's lines (no wording change); loop-text.test.ts 192/192
F10 | L4 (and Q5): doneCheckPhrases row `that no test in the module runs takes` -> `that no test in the runs after the change takes` (shipped-contract.test.ts, `="that no test in the"`) | red: tests 1, pass 0, `# fail 1` / `+ [] - ['plugins/tddux/references/green-done.md']` | green: done check 4 reworded | refactor: none
F11 | L5/W3, Q4, F3(b)/W6: doneCheckPhrases rows `... last edit, from the widest of them, each test counted once` -> `... last edit, each test counted once`; `the passed count of the fast suite when it ran, else the sum ..., with no test file counted twice` -> `the passed count of the fast suite when it ran, plus that of each module run or importer run whose test files the fast suite leaves out`; new row `else the sum of the passed counts of the module runs and the importer run, with runs that share a test file made together as one command and its one summary read` (`="each test counted once|leaves out|share a test file"`) | red: tests 3, pass 0, `# fail 3` / `+ [] - ['plugins/tddux/references/green-done.md']` (each) | green: done check 1 rewritten; the no-double-count clause and "the widest of them" dropped | refactor: none
test-after | 'never from the run of the new test alone, and never from output a filter cut', 'the check fails when a run it reads shows no summary to read', 'a skipped test is never counted', 'a run with any failing test gets no green line' | kept in check 1 unchanged (shipped-contract.test.ts 69/69)
test-after | every byte-exact string of 35-01-PLAN.md (`Undoing a change means`, `fix that detail in place once`, `try the next candidate from step 3 once`, `Never install a dependency`, the run-output clause and the rest) | each still once; check-skills OK at its base line; green-kinds.test.ts and leaf-read-text.test.ts green

After: check-skills, check-provenance, check-citations, hygiene, loop-table and routing gate equal the baselines above; tsc on tools/evals exits 0; `LC_ALL=C rg -l "[^\x00-\x7F]" plugins/tddux` exits 1; tddux-green SKILL.md 358 lines, 8 steps, 3 hand-back lines.

Process note: one green run of shipped-text.test.ts was piped through `tail`, against the plan's no-filter rule; every later run was plain.

## Fix round 2

Base: bc0c8731. Findings by id from the "Fix round review (round 2)" table of 35-01-INSTRUCTION-REVIEW.md, and oracle D3 from 35-ORACLE-REVIEW.md. Checker baselines at bc0c8731, before any edit: check-skills `OK - 4 skills, 9 example lines, 6 grader definitions`; routing `SUMMARY: RGR-ROUTING GREEN -- 13 corpus cases ...`, tddux-green hand-back to [tddux-red]; loop-table `SUMMARY: LOOP-TABLE GREEN -- 149 states reachable ...`; hygiene `SUMMARY: hygiene GREEN -- ASCII + work-email (214 files) + no-verbatim (211 files) all clean`. The pins below were written first; the red runs are the two commands `node --test --test-reporter=tap --test-name-pattern=<names> tools/evals/loop-text.test.ts` (tests 6, pass 1, `# fail 5`; the one pass is an unrelated tddux-refactor row the name pattern also matched) and `node --test --test-reporter=dot --test-name-pattern=kind-fix-in-place tools/evals/green-kinds.test.ts` (4 failed of 14).

G1 | oracle D3 (reverts F6): widerRunSentences row `The fast suite is the test command of the project or package that holds the changed module, without the tests ...` -> `The fast suite is the project's test command without the tests the project itself keeps apart as slow, ... or that whole test command when it keeps none apart`; row `the importer run still reaches test files in other packages` -> `The importer run reaches test files in other packages too` | red: `0 !== 1` (each) | green: the fast-suite definition put back to the spec's wording; the importer-run reach is its own sentence after the importer run, without "still" | refactor: none
G2 | R2-F4: new widerRunSentences row `Run the time command, the fast suite and the second time command back to back, with nothing between them` | red: `0 !== 1` | green: the sentence added after the timestamp sentence (Lars's D2 ruling kept as worded) | refactor: none
G3 | R2-F5: row `Green, the change broke it and is already undone: go on to the next candidate as the next sentence says, with no second undo.` -> `Green, the change broke it and is already undone: go on as the next sentences say, with no second undo (after the second candidate, that means stop).` | red: `0 !== 1` | green: the sentence reworded | refactor: none
G4 | R2-F1, SKILL.md side: 'tddux-green leaves the fix-in-place procedure to its leaf' gains `after\s+such\s+a\s+fix` in its zero-count alternation; the firstGreenAndFixSentences row `after such a fix, make every run after the change again, from the module runs on` is dropped (the rule moved to the leaf, pinned in G5) | red: `1 !== 0` | green: the "after such a fix" clause removed from the undo paragraph; the pointer sentence ends at "fix that detail in place once instead." | refactor: none
G5 | R2-F1, leaf side: leafRules rows `in any run after the change: the module runs, the importer run or the fast suite` (When it applies), `Fix that detail in place once, then make every run after the change again, from the module runs on` (The move) and `When the second red is in the importer run or the fast suite, run the same command again once the change is undone, as the undo paragraph says for those runs, and take the next candidate only when that paragraph sends you to it` (The move) | red: `0 !== 1` (each) | green: kind-fix-in-place.md reworded ("a run after it is red"; "in the run that follows the change" and "run the same tests again" gone) | refactor: none
G6 | R2-F2: leafRules row `In the importer run or the fast suite, it applies only when the failure points at a line the change added or changed` (When it applies) | red: `0 !== 1` | green: the sentence added to the leaf | refactor: none
test-after | the existing leaf rows `The step meets it in the undo paragraph of "Doing the step"`, `Fix that detail in place once`, `take the next candidate step 3 names.`, `A second unexpected red, ...`, and every byte-exact string of 35-01-PLAN.md | still once (green-kinds.test.ts and loop-text.test.ts green)
test-after | the order test 'tddux-green handles a wider-run failure inside the undo paragraph, after the fix-in-place check and before its next-candidate rule' | anchors unmoved (loop-text.test.ts green)

Old wordings searched in tools/evals, the workspace tools and plugins/tddux with the Grep tool (`package that holds`, `still reaches`, `next sentence says`, `such a fix`, `run that follows`, `same tests again`, each also in `\s+` form): the only hit is the new zero-count guard of G4.

After: loop-text.test.ts 192/192, green-kinds.test.ts 139/139, leaf-read-text.test.ts 29/29, shipped-contract.test.ts 69/69, shipped-text.test.ts 21/21; check-skills, routing, loop-table and hygiene equal the baselines above; check-provenance `[OK] no planning notes in 210 files` and check-citations `[OK] no citations in 210 files`; tsc on tools/evals exits 0; `LC_ALL=C rg -l "[^\x00-\x7F]" plugins/tddux` exits 1; tddux-green SKILL.md 357 lines.

Process note: the first red run of loop-text.test.ts was piped through `rg`, against the plan's no-filter rule; it was re-run plain, and that plain run is the one recorded above.


# 32-02 cycle log

BASE: `eb410ac2fb68c1ca8a45a07c34f35d941f7d871e` (after 32-01 and its instruction-review fix round).
Precondition: 32-01-INSTRUCTION-REVIEW.md exists, `status: fixed`, no open finding that would block a merge.

## Baselines at BASE (verbatim)

1. `node .claude/skills/tddux-red-workspace/tools/check-rgr-routing.ts` (exit 0; 229 `[PASS]` rows, 0 `[FAIL]`):
   - `SUMMARY: RGR-ROUTING GREEN -- 13 corpus cases exhaustive and at-most-one over 3 step-1 procedures, no bare catch-all terminal, no test-state key in any of 11 surfaces, in any intro paragraph, or in any of 3 step-1 lead-ins, citations resolve, descriptions within the 1536-char cap and single-axis`
   - `  [PASS] [cls-01] forward handoff -- tddux-red -- hands forward to [tddux-green]`
   - `  [PASS] [cls-01] hand-back -- tddux-red -- no hand-back carried today (floor 0), so nothing to hold`
   - `  [PASS] [cls-01] hand-back -- tddux-green -- hands back to [tddux-red]`
   - `  [PASS] [cls-01] hand-back -- tddux-refactor -- no hand-back carried today (floor 0), so nothing to hold`
2. `node .claude/skills/tddux-red-workspace/tools/check-rgr-routing.evasions.ts` (exit 0):
   `SUMMARY: EVASIONS GREEN -- 56 CAUGHT, 0 OPEN, 11 unclosable CEILING, 0 unexplained`
3. `node .claude/skills/tddux-red-workspace/tools/loop-table/check-loop-table.ts` (exit 0):
   `SUMMARY: LOOP-TABLE GREEN -- 55 states reachable from one test's red, no cycle, no dead end, every edge used; test-list growth is outside the model`
4. `node tools/evals/check-skills.ts`: `check-skills: OK - 4 skills, 9 example lines, 6 grader definitions`
   `node tools/evals/check-provenance.ts`: `[OK] no planning notes in 197 files`
   `node tools/evals/check-citations.ts`: `[OK] no citations in 197 files`

Also at BASE: `node tools/evals/check-names.ts`: `check-names: OK (3752 files)`;
`node .claude/skills/tddux-refactor-workspace/tools/check-hygiene.ts`:
`SUMMARY: hygiene GREEN -- ASCII + work-email (201 files) + no-verbatim (198 files) all clean`;
`rg -c -F 'tddux-red' CHANGELOG.md`: 17.

## Cycles

Format: `<n> | <test> | red: <summary> / <failure line> | green: <change> | refactor: <name or none>`, and
`test-after | <test> | <behavior it pins>`.

Every red run is `node --test --test-reporter=tap --test-name-pattern=<pattern> <file>`, output to a scratch file and
read whole; every green run is the whole test file (or files) the cycle touched, exit 0.

### Task 1: tddux-green's side and the hand-back floor

1 | loop-text.test.ts `hand back to tddux-red, naming both tests and their conflicting expected values` exactly once; with it, two earlier tests whose expected values the plan's behavior rows replace: handoffs.test.ts 'the real tree passes: tddux-green hands back to tddux-red' (now `[tddux-red, tddux-red]`) and context-edits.test.ts 'editSurface on a skill SKILL.md ...' (now `[tddux-red, tddux-coach]`) | red: each narrowed run `# fail 1` / loop-text `expected: 1` `actual: 0`; real tree `+ '  [PASS] [cls-01] hand-back -- tddux-green -- hands back to [tddux-red]'`; context-edits `+ '  [FAIL] [cls-01] hand-back -- tddux-green -- hands back to [tddux-coach]; allowed only [tddux-red, tddux-refactor]'` | green: tddux-green undo paragraph gains the contradiction trigger and "inside tddux-red's loop, hand back to tddux-red, naming both tests and their conflicting expected values" (the new phrase sits above step 7, so the edited list reads `[tddux-red, tddux-coach]`, confirmed by the passing run) | refactor: none
test-after | handoffs.test.ts `shippedHandBack` fixture with two hand-backs, and the reference-file, split-phrase, floor-0 and capitals tests listing `[tddux-red, tddux-red]` | the fixtures carry the shipped two hand-backs; each passed on its first run at floor 1 (73 tests across the three files, 0 fail)
2 | handoffs.test.ts 'the hand-back floor holds the hand-backs each skill carries today' expects `'tddux-green': 2`; with it the two below-the-floor tests ('a handoff that sits only in a reference file ...', 'a skill that loses the hand-back ...') expect `floor 2` | red: each narrowed run `# fail 1` / `+   'tddux-green': 1,` `-   'tddux-green': 2,`; `+ ... 0 hand-back(s) found in SKILL.md; floor 1` (both) | green: handoffs.ts `floors.handback` tddux-green 1 -> 2 (the one changed line; `allowedEdges` unchanged) | refactor: none
3 | loop-text `do not try the next candidate` | red: `# fail 1` / `expected: 1` `actual: 0` | green: "undo the change and do not try the next candidate" | refactor: none
4 | loop-text `changes only in the red step, against the request` | red: `# fail 1` / `expected: 1` `actual: 0` | green: the outside-the-loop stop clause naming both tests | refactor: none
5 | loop-text `expectation was handed back once` | red: `# fail 1` / `expected: 1` `actual: 0` | green: "A test that tddux-red hands over saying its expectation was handed back once is not handed back again: a test its change turns red is then a broken test like any other." | refactor: none
6 | loop-text `Never edit either test yourself` | red: `# fail 1` / `expected: 1` `actual: 0` | green: "Never edit either test yourself." | refactor: none
7 | loop-text `both are new tests for this step` | red: `# fail 1` / `expected: 1` `actual: 0` | green: new-test paragraph gains the after-hand-back sentence (both tests are new tests of the step; the GREEN line names the cycle's first new test) | refactor: none
8 | loop-text `an earlier test that the new test contradicts, outside tddux-red's loop` | red: `# fail 1` / `expected: 1` `actual: 0` | green: stop-list clause before "when a done check fails (step 8);" | refactor: rewrap the undo, new-test and stop-list paragraphs to the file's width (text unchanged; 270 tests across loop-text, leaf-read-text, shipped-contract, check-skills, handoffs and context-edits, 0 fail)

After Task 1: routing gate exit 0, 229 `[PASS]`, 0 `[FAIL]`, the same SUMMARY line, tddux-green row
`  [PASS] [cls-01] hand-back -- tddux-green -- hands back to [tddux-red, tddux-red]`, the other three rows above
unchanged; EVASIONS GREEN 56/0/11/0 (EDG1, EDG3, EDG4 CAUGHT); LOOP-TABLE GREEN 55 states; check-skills OK 4/9/6;
provenance and citations 197 files; hygiene GREEN 201/198; red workspace `npm run check` exit 0 (1025 tests, 0 fail).

### Task 2: tddux-red's side, the goal rule and the docs

9 | loop-text `only when a sentence of the request supersedes` (tddux-red) | red: `# fail 1` / `expected: 1` `actual: 0` | green: step 5's expected-value sentence gains the condition | refactor: none
10 | loop-text `quote that sentence in the reply` | red: `# fail 1` / `expected: 1` `actual: 0` | green: "and quote that sentence in the reply" | refactor: none
11 | loop-text `no sentence of the request supersedes it (step 5)` | red: `# fail 1` / `expected: 1` `actual: 0` | green: the Doing stop-list clause, and step 5's stop half ("with no such sentence, change no expected value and stop, naming the earlier test and the new test that contradicts it") | refactor: rewrap step 5 and the stop paragraph (text unchanged)
12 | loop-text `When tddux-green hands back an expectation` | red: `# fail 1` / `expected: 1` `actual: 0` | green: loop paragraph takes the hand-back: apply step 5 to the earlier test, quote, change its expected value, run it alone, report its RED line; with no sentence, stop naming both | refactor: none
13 | loop-text `give both tests to tddux-green` | red: `# fail 1` / `expected: 1` `actual: 0` | green: "then give both tests to tddux-green" | refactor: none
14 | loop-text `expectation was handed back once` (tddux-red) | red: `# fail 1` / `expected: 1` `actual: 0` | green: "saying that the expectation was handed back once" and "A test's expectation is handed back once at most." | refactor: none
15 | loop-text `no hard-coded result still standing` | red: `# fail 1` / `expected: 1` `actual: 0` | green: the goal sentence: no skip and no hard-coded result still standing (green-done.md's No memorizing table check says what one is); while one stands, the next test is a further example that drives it out | refactor: rewrap the loop paragraph's new lines (text unchanged)
16 | shipped-contract.test.ts 'the memorizing-table check allows a hard-coded result for one test and leaves the loop's goal to tddux-red' (replaces the pin on green-done.md's "tddux-red's loop does not reach its goal while one still stands"; now requires the pointer and forbids "reach(es) its goal" in the done checks) | red: `# fail 1` / `+ [ "tddux-red's loop says how long one may stand", 'reach its goal' ]` | green: green-done.md check 3: "It is a legitimate green for that one test, and tddux-red's loop says how long one may stand." | refactor: none

Docs (no test): README "What tddux-red does" and "What tddux-green does" bullets; CHANGELOG Unreleased `### Added`
"Expectation hand-back" after the done-checks bullet and `### Changed` last bullet on the loop goal.
`rg -c -F 'tddux-red' CHANGELOG.md`: 17 at BASE, 20 after.

After Task 2: loop-text, leaf-read-text, shipped-contract, check-skills and identity tests 297 pass, 0 fail; routing
gate 229 `[PASS]`, 0 `[FAIL]`, same SUMMARY, tddux-red rows `no hand-back carried today (floor 0), so nothing to hold`
and `hands forward to [tddux-green]`; EVASIONS GREEN 56/0/11/0; LOOP-TABLE GREEN 55 states; check-skills OK 4/9/6;
provenance and citations 197 files; hygiene GREEN 201/198; check-names OK (3753 files: the untracked cycle log is the
one new file); red workspace `npm run check` exit 0 (1025 tests); refactor workspace `npm run check` exit 0 (479
tests, every SUMMARY GREEN); `node --test tools/check-hygiene.test.ts` 19 pass. tddux-red holds none of undo, undoing,
undone, revert, roll back, and no `hand(s) (it) back to tddux-` phrase (both `rg -c` exit 1).


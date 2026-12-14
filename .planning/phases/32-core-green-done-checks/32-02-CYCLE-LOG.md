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

## Review fix round

Fixes F1-F13 from 32-02-INSTRUCTION-REVIEW.md, in a worktree from `7ee5579c`. Same format and run rules as above.
Red workspace `npm run check` at `7ee5579c`: exit 0.

test-after | loop-text `expectationSentences` table (F12 move) and shipped-contract memorizing-table test with separate
`missing` / `forbidden` assertions (F13) | pure moves on a green suite: the 13 expectation patterns leave
`loopSentences` unchanged into their own table with a one-line comment; loop-text + shipped-contract 95 pass, 0 fail
R1 | handoffs.test.ts 'the report names each hand-back target once, while the floor counts every hand-back phrase'
(F11: two hand-back sentences list `[tddux-red]` and PASS; the two merged into one sentence FAIL at floor 2); with it,
the earlier tests whose expected values the fix's sentence "dedupe the slugs in the gate's report detail" replaces:
five `[tddux-red, tddux-red]` -> `[tddux-red]`, `[tddux-red, tddux-red, tddux-coach]` -> `[tddux-red, tddux-coach]`,
and the forward `[tddux-green, tddux-green]` -> `[tddux-green]` (title "lists that skill once") | red: `# fail 1` /
`+ '... hands back to [tddux-red, tddux-red]'` `- '... hands back to [tddux-red]'` | green: handoffs.ts `detail` lists
`[...new Set(found)]`; the floor comment says a floor counts phrase occurrences, so merging tddux-green's two
hand-backs turns its row red (floor stays 2) | refactor: none. handoffs + context-edits 35 pass; routing gate 229
`[PASS]`, 0 `[FAIL]`, same SUMMARY, tddux-green row `hands back to [tddux-red]`

tddux-green (each red: `# fail 1`, `expected: 1` `actual: 0` unless noted; each green: loop-text whole file exit 0).
A bare pin stays beside the anchor that adds its condition, so no exactly-once count is given up (F12).

G1 | loop-text 'tddux-green states the contradiction exception after the two-candidate rule and before the git and
install bans' (F8) | red: `# fail 1` / `error: 'missing anchor: One case is the exception to trying the next
candidate'` | green: the two-candidate rule joins the undo paragraph; the contradiction case becomes its own paragraph
opening "One case is the exception to trying the next candidate."; the git, install and no-shell sentences follow as
the last paragraph | refactor: none
G2 | expectation pin `hand back to tddux-red, naming the new test and every earlier test that run contradicts, with
their conflicting expected values` (F3, R2; replaces "naming both tests ...") | green: the trigger reads "earlier
tests"; the hand-back names the new test and every earlier test that run contradicts; the outside stop names "the same
tests and values" | refactor: none
G3 | expectation pin `The first run that shows a contradiction ends the try: undo the change and do not try the next
candidate` (R2, F12 anchor; the bare `do not try the next candidate` stays) | green: that sentence replaces "The first
time this happens for a test, undo the change and do not try the next candidate:" | refactor: none
G4 | expectation pin `says that only the red step may change an earlier test's expected value, and only when a
sentence of the request backs the change` (F9; replaces "changes only in the red step, against the request") | green:
the outside stop sentence's clause | refactor: none
G5 | expectation pin `hand-back happens once for the cycle's new test: when tddux-red hands that test over saying its
expectation was handed back once` (F4, R1; the bare `expectation was handed back once` stays, exactly once) | green:
"The hand-back happens once for the cycle's new test: ... an earlier test its change turns red is a broken test like
any other." replaces the per-test sentence | refactor: none
G6 | expectation pin `a broken test like any other. Never edit any of these tests yourself` (F3: several tests;
replaces `Never edit either test yourself`) | green: "Never edit any of these tests yourself." | refactor: none
G7 | expectation pin `hands over each earlier test it changed together with the new test: each is a new test for this
step` (F3; replaces `both are new tests for this step`) | green: the new-test paragraph | refactor: none
G8 | expectation pin `new test for this step: before the change, run each one alone and confirm it is red` (F9) |
green: that clause; the GREEN-line naming becomes its own sentence | refactor: none
G9 | expectation pin `when a change turns red earlier tests that the new test contradicts, outside tddux-red's loop
(the exception paragraph says what to name)` (F3, F8; replaces the "an earlier test ..." anchor) | green: the stop
list clause | refactor: rewrap the exception and new-test paragraphs (text unchanged); loop-text, shipped-contract,
check-skills, leaf-read-text 247 pass, 0 fail. Red workspace `npm run check` exit 0 (1026 tests), routing gate 229
`[PASS]`, EVASIONS 56/0/11/0, LOOP-TABLE 55 states.

tddux-red and green-done.md (same red and green form as above):

R2 | expectation pin `with the expected value each one asserts, and ask the developer which expectation holds` (F6,
F12 pin of the no-sentence ask) | green: step 5's no-sentence half: "With no such sentence for a test, leave its
expected value as it is and stop: name it and the new test that contradicts it, with the expected value each one
asserts, and ask the developer which expectation holds." | refactor: none
R3 | expectation pin `any file it already changed and any earlier test whose expected value it changed` (F6) | green:
the Doing stop sentence names any earlier test whose expected value the step changed | refactor: none
R4 | loop-text 'tddux-red tells the reply to quote a request sentence in step 5 only' (F7: `\bquote\b` once) | red:
`expected: 1` `actual: 2` | green: the loop paragraph drops its copy of the quote rule and points to step 5 | refactor:
none
R5 | expectation pin `When tddux-green hands back an expectation[^.]*apply step 5's expected-value rule to each earlier
test it names` (F9 pointer, F3) | green: that clause | refactor: none
R6 | expectation pin `give the new test and each earlier test whose expected value changed to tddux-green, saying that
the expectation was handed back once` (F3; replaces `give both tests to tddux-green`) | green: "Run each test whose
expected value step 5 changed alone and report its RED line, then give ..." | refactor: none
R7 | expectation pin `saying that it already hit an impasse once, and, when its expectation was handed back, that too`
(F4: the flag rides the impasse return) | green: that clause | refactor: none
R8 | loop-text 'the once-only expectation rule lives in tddux-green, and tddux-red only passes the flag on' (F4, R1:
`hand-back happens once|handed back once at most` counts green 1, red 0) | red: `+ 1` `- 0` (red's count) | green:
"A test's expectation is handed back once at most." removed from tddux-red | refactor: none
R9 | expectation pin `impasse after an expectation hand-back, set aside every test handed over together[^.]*bring them
back together` (F5) | green: that sentence in the loop paragraph | refactor: none
R10 | loop pin `no hard-coded result still standing: a constant that a further example of the requested behavior would
get wrong (the No memorizing table check in green-done.md` (F1; the bare `no hard-coded result still standing` stays) |
green: the goal sentence's inline definition, pointer kept ("says more") | refactor: none
R11 | loop pin `A constant the request itself gives, such as a base case or a behavior that is constant, is not one`
(F1) | green: that sentence | refactor: none
R12 | loop pin `the test list's order stands; before the loop reports its goal met with one still standing, the next
test is a further example that drives it out` (F2) | green: "A hard-coded result may stand while the loop goes on, and
the test list's order stands; before ..." replaces "while one stands, the next test is ..." | refactor: none
R13 | loop-text 'tddux-red step 5 says the green step may still meet an earlier test that contradicts the new one'
(F7: new sentence once, `never meets an old test` zero) | red: `+ 0,` `- 1,` (the new sentence's count) | green: "The
edited tests are part of the red you hand forward. An earlier test you did not edit may still contradict the new test;
the green step then hands it back as an expectation." The pin's first run after the change failed on `an` vs `An`
(the sentence opens with it); the pin was anchored to the sentence start and passed | refactor: rewrap step 5 and its
reference links (the broken wrap F7 names)
R14 | loop pin `its move and its count, and what a hard-coded result is` (F10) | green: the Reference material bullet
for green-done.md gains "and what a hard-coded result is (the No memorizing table check)" | refactor: rewrap the loop
paragraph (text unchanged)
GD1 | shipped-contract 'the memorizing-table check defines a hard-coded result as tddux-red does, and a constant the
requirement gives is not one' (F1 align) | red: `+ [ 'so a further example of the requested behavior would get it
wrong', 'a constant the requirement itself gives, ...' ]` `- []` | green: check 3 gains both clauses | refactor: none
GD2 | shipped-contract "green-done.md's scope says tddux-red's loop reads what a hard-coded result is from the
memorizing-table check" (F10) | red: `# fail 1`, the scope paragraph printed without the sentence | green: the Scope
paragraph's last sentence | refactor: none. loop-text, shipped-contract, check-skills, leaf-read-text 261 pass, 0 fail

Docs (no test): README "What tddux-red does" and "What tddux-green does" bullets; CHANGELOG Added "Expectation
hand-back" and Changed loop-goal bullets follow F1, F2, F3, F5 and F6.

After the fix round: red workspace `npm run check` exit 0 (1026 tests, 0 fail; LOOP-TABLE GREEN 55 states;
RGR-ROUTING GREEN, 229 `[PASS]`, 0 `[FAIL]`, same SUMMARY; EVASIONS GREEN 56/0/11/0; RED-SAMPLES GREEN);
check-skills OK 4/9/6; check-names OK (3755 files); provenance and citations 197 files each; refactor workspace
`npm run check` exit 0 (479 tests; hygiene GREEN 201/198; every SUMMARY GREEN). The loop table was not touched.


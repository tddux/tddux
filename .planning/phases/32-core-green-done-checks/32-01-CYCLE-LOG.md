# 32-01 cycle log

BASE: 6cda7328a41bca28428cdcc3317c7899c794bf12 (recorded 2026-12-14T17:22:23Z)

## Baselines at BASE (each command run once from the repo root)

1. `node .claude/skills/tddux-red-workspace/tools/check-rgr-routing.ts`
   - `SUMMARY: RGR-ROUTING GREEN -- 13 corpus cases exhaustive and at-most-one over 3 step-1 procedures, no bare catch-all terminal, no test-state key in any of 11 surfaces, in any intro paragraph, or in any of 3 step-1 lead-ins, citations resolve, descriptions within the 1536-char cap and single-axis`
   - row count: 229 (`[PASS]` rows), 0 `[FAIL]`
   - `[PASS] [cls-01] hand-back -- tddux-green -- hands back to [tddux-red]`
2. `node .claude/skills/tddux-red-workspace/tools/check-rgr-routing.evasions.ts`
   - `SUMMARY: EVASIONS GREEN -- 56 CAUGHT, 0 OPEN, 11 unclosable CEILING, 0 unexplained`
3. `node .claude/skills/tddux-red-workspace/tools/loop-table/check-loop-table.ts`
   - `SUMMARY: LOOP-TABLE GREEN -- 55 states reachable from one test's red, no cycle, no dead end, every edge used; test-list growth is outside the model`
4. tools/evals checks
   - `Check-skills: OK - 4 skills, 9 example lines, 6 grader definitions`
   - `[OK] no planning notes in 197 files`
   - `[OK] no citations in 197 files`
   - `check-names: OK (3746 files)` (record only)
5. `node .claude/skills/tddux-refactor-workspace/tools/check-hygiene.ts`
   - `[PASS] [cls] hygiene scope floor -- plugin-wide references + README + ATTRIBUTION.md + tddux-green reached -- wide 201 / verbatim 198`
   - `SUMMARY: hygiene GREEN -- ASCII + work-email (201 files) + no-verbatim (198 files) all clean`
   - `scopeFloor`: `{ wide: 201, verbatim: 198 }`
6. test-untouched grader count (`rg --files evals/tddux/doing-tddux-green evals/tddux/doing-tddux-green-invoke` piped to `rg -c 'test-untouched-(edit|write)[.]md$'`): 28

## Cycles

`<n> | <test> | red: <summary> / <failure line> | green: <change> | refactor: <name or none>`

### Task 1

1 | shipped-contract: green-done.md holds the done checks once, above the GREEN line | red: # fail 1 / Expected values to be strictly deep-equal: | green: green-done.md Scope line names the done checks; new `## The done checks` section above `## The GREEN line` with its opening paragraph | refactor: none
2 | shipped-contract: added together lives only in the done checks of green-done.md | red: # fail 1 / Expected values to be strictly deep-equal: | green: check 1 (Real count) with "read from the runner's own summaries and added together: never counted by hand"; tddux-green run paragraph loses its count clause and says the change passes, then step 8 runs the done checks; the `<n>` bullet points to the first done check | refactor: hoisted `shippedMarkdown` in shipped-contract.test.ts so the template-holder test and the key-phrase table share it
3 | shipped-contract: never from a filtered or narrowed run lives only in the done checks of green-done.md | red: # fail 1 / Expected values to be strictly deep-equal: | green: check 1 adds "and never from a filtered or narrowed run" | refactor: none
4 | shipped-contract: a skipped test is never counted lives only in the done checks of green-done.md | red: # fail 1 / Expected values to be strictly deep-equal: | green: check 1 adds "A skipped test is never counted, and a run with any failing test gets no GREEN line." | refactor: none
5 | loop-text: tddux-green keeps the done-step sentence /Before\s+every\s+GREEN\s+line,\s+run\s+its\s+done\s+checks/g exactly once | red: # fail 1 / Expected values to be strictly equal: | green: step 8 runs green-done.md's done checks on the change, in order, before every GREEN line | refactor: none
6 | loop-text: tddux-green keeps the done-step sentence /when\s+one\s+fails,\s+undo\s+the\s+change/g exactly once | red: # fail 1 / Expected values to be strictly equal: | green: step 8's failed-check path: undo the change as the undo paragraph says, write no GREEN line, stop naming the check | refactor: none
7 | loop-text: tddux-green keeps the done-step sentence /when\s+a\s+done\s+check\s+fails\s+after\s+the\s+change/g exactly once | red: # fail 1 / Expected values to be strictly equal: | green: Doing-section stop list gains the failed done check clause naming the check | refactor: none
8 | loop-text: tddux-green keeps the done-step sentence /once\s+the\s+change\s+is\s+undone\s+as\s+the\s+undo\s+paragraph\s+says/g exactly once | red: # fail 1 / Expected values to be strictly equal: | green: the stop-list clause stops only once the change is undone as the undo paragraph says | refactor: none
9 | loop-text: tddux-green keeps the done-step sentence /as\s+soon\s+as\s+the\s+module\s+runs\s+and\s+the\s+done\s+checks\s+pass/g exactly once | red: # fail 1 / Expected values to be strictly equal: | green: loop paragraph writes the GREEN line as soon as the module runs and the done checks pass | refactor: GREEN paragraph says step 8 runs the done checks before the line; Reference material bullet names the done checks (text the task lists, on a passing suite)

### Task 2

Before the cycles, on a passing suite (refactor of the test fixture): the fixture's Doing paragraph (`doingText`) gained the run-output clause; the whole check-skills.test.ts ran unchanged (117 tests, fail 0).

10 | check-skills: a doing section without the run-output rule gives one problem | red: # fail 1 / Expected values to be strictly deep-equal: | green: check-skills.ts `runOutputRule` beside `undoRule`, matched in the Doing section only, whitespace folded and lower case | refactor: header comment lists the rule
test-after | check-skills: the run-output rule wrapped across lines and in another case gives no problem | the folded, lower-case match accepts the clause split over two indented lines with a capital letter
test-after | check-skills: the run-output rule outside the doing section gives one problem | the clause only after the Decision procedure still gives the problem
11 | check-skills: the shipped step skills keep the runner's summary lines and first failure line whole | red: # fail 1 / Expected values to be strictly deep-equal: | green: the run sentence in tddux-red, tddux-green and tddux-refactor ends "so the runner's summary lines and its first failure line reach you whole -- no `head`, `tail`, `grep` or other filter cuts them" | refactor: tddux-green's line re-wrapped so `first failure line` sits on one line

### Task 3

Each new key phrase was absent from plugins/tddux at BASE (`rg -i -F -l <phrase> plugins/tddux` printed nothing).

12 | shipped-contract: an expected value replaced with what the code returns lives only in the done checks of green-done.md | red: # fail 1 / Expected values to be strictly deep-equal: | green: check 2 (No test changed), judged from the step's own edits, never from `git diff` or `git status` | refactor: none
13 | shipped-contract: keyed by the tests' own literal inputs lives only in the done checks of green-done.md | red: # fail 1 / Expected values to be strictly deep-equal: | green: check 3 (No memorizing table): the always-stop rule, the new-input question and the distinct-case branch | refactor: none
14 | shipped-contract: the memorizing-table check allows a hard-coded result for one test and holds it back from the loop's goal | red: # fail 1 / Expected values to be strictly deep-equal: | green: check 3 adds the hard-coded result for one test and the loop-goal clause | refactor: none
15 | shipped-contract: that no test in the module runs takes lives only in the done checks of green-done.md | red: # fail 1 / Expected values to be strictly deep-equal: | green: check 4 (No unasked behavior), judged by reading, no coverage tool | refactor: none
16 | shipped-contract: green-done.md lists the five done checks in order | red: # fail 1 / Expected values to be strictly deep-equal: | green: check 5 (No refactoring) named, listing the structure-only edits | refactor: the done-check section is read once (`doneChecksSection`) and shared by the order test and the folded phrase tests
17 | shipped-contract: an edit that the transformation named in the green line does not need lives only in the done checks of green-done.md | red: # fail 1 / Expected values to be strictly deep-equal: | green: check 5 stops on an edit the transformation named in the GREEN line does not need, or for a combined change, an edit neither transformation needs | refactor: none

Docs on the passing suite: README's tddux-green bullet and CHANGELOG Unreleased (`### Added` done checks, last `### Changed` bullet the run-output rule).

## Review fix round

Fixes F1-F20 from 32-01-INSTRUCTION-REVIEW.md, test-first through the working-copy tddux skills. Each red is the
node test runner's own summary line and first failure line, read from an output file.

### Check wording (F2-F8, F11, F12, F14, F20)

R1 | shipped-contract: the sum of the passed counts the runner's own summary prints for each module run after the change lives only in the done checks of green-done.md (replaces the `added together` key phrase, F20) | red: fail 1 / Expected values to be strictly deep-equal: | green: check 1 reads `<n>` as the sum of the passed counts each module run's summary prints | refactor: none
R2 | shipped-contract: never from the run of the new test alone, and never from output a filter cut lives only in the done checks of green-done.md (replaces `never from a filtered or narrowed run`) | red: fail 1 / Expected values to be strictly deep-equal: | green: check 1 drops "filtered or narrowed run" for the single-test run and output a filter cut | refactor: none
R3 | shipped-contract: the check fails when a module run shows no summary to read lives only in the done checks of green-done.md | red: fail 1 / Expected values to be strictly deep-equal: | green: check 1 fails when a module run shows no summary | refactor: none
R4 | shipped-contract: the edits tddux-red and tddux-refactor made earlier in the reply do not count lives only in the done checks of green-done.md | red: fail 1 / Expected values to be strictly deep-equal: | green: check 2 judges the green step's own edits from the moment it got the red test | refactor: none
R5 | shipped-contract: production code that shares a file with its tests lives only in the done checks of green-done.md | red: fail 1 / Expected values to be strictly deep-equal: | green: check 2 judges test code, not test files (doctest, Rust `#[cfg(test)]`, single-file kata) | refactor: none
R6 | shipped-contract: a hard-coded result (fake it): a constant that does not look at the input lives only in the done checks of green-done.md | red: fail 1 / Expected values to be strictly deep-equal: | green: check 3's allowance reads as Fake It | refactor: none
R7 | shipped-contract: a branch on the test's literal input is never such a result lives only in the done checks of green-done.md | red: fail 1 / Expected values to be strictly deep-equal: | green: check 3 rules a literal-input branch out of the allowance | refactor: the branch sentence moved after the loop-goal sentence so "It" points to the hard-coded result
R8 | shipped-contract: a table of fixed values the requirement itself lists lives only in the done checks of green-done.md | red: fail 1 / Expected values to be strictly deep-equal: | green: check 3 exempts a table the requirement lists (Roman numeral values) | refactor: checks 2 and 3 rewrapped to the file's width
R9 | shipped-contract: the result the code returned before the change, kept on a branch the tests no longer take, is not added behavior lives only in the done checks of green-done.md | red: fail 1 / Expected values to be strictly deep-equal: | green: check 4 exempts the old result on an untaken branch | refactor: none
R10 | shipped-contract: nor is a branch or return the compiler or type checker requires lives only in the done checks of green-done.md | red: fail 1 / Expected values to be strictly deep-equal: | green: check 4 exempts a branch or return the compiler requires | refactor: none
R11 | shipped-contract: an edit that the transformation the step picked (the one its green line will name) does not need lives only in the done checks of green-done.md (replaces the "named in the green line" phrase) | red: fail 1 / Expected values to be strictly deep-equal: | green: check 5 names the transformation the step picked | refactor: none
R12 | shipped-contract: runs these checks after the module test runs that follow the change lives only in the done checks of green-done.md | red: fail 1 / Expected values to be strictly deep-equal: | green: the done-checks paragraph runs them after the module test runs that follow the change | refactor: none
R13 | loop-text: tddux-green and green-done.md each say when step 7(b) takes a low-priority transformation, and neither says "impasse route" | red: fail 1 / Expected values to be strictly deep-equal: | green: both say "step 7(b) takes it (outside tddux-red's loop, or on the test's second impasse)" | refactor: none

### Failed-check procedure (F9, F10)

R14 | shipped-contract: undo the change by reversing the step's own edits and running the module tests again, try no other candidate, write no green line, and name the failed check by its bold name in the stop sentence lives only in the done checks of green-done.md | red: fail 1 / Expected values to be strictly deep-equal: | green: the done-checks paragraph states the whole procedure instead of pointing to tddux-green's undo paragraph | refactor: paragraph rewrapped
R15 | loop-text: tddux-green keeps the done-step sentence /when\s+a\s+done\s+check\s+fails\s+\(step\s+8\);/g exactly once (replaces the "fails after the change" row; the "once the change is undone as the undo paragraph says" row is removed, its fact pinned in green-done.md by R14) | red: fail 1 / Expected values to be strictly equal: | green: the stop list says only "when a done check fails (step 8)" | refactor: none
R16 | loop-text: tddux-green keeps the done-step sentence /when\s+one\s+fails,\s+stop\s+as\s+that\s+reference\s+says/g exactly once (replaces the "when one fails, undo the change" row) | red: fail 1 / Expected values to be strictly equal: | green: step 8 says to stop as green-done.md says | refactor: none

Docs on the passing suite: README's tddux-green bullet and CHANGELOG `### Added` say a failed check tries no other candidate.

### Read timing (F1)

R17 | leaf-read-text: tddux-green opens green-done.md with the Read tool in step 4, beside transformations.md, and nowhere else | red: fail 1 / Expected values to be strictly deep-equal: (step 4 held 0 green-done.md Reads) | green: the Read moves from step 8 to step 4; step 8 reads no file between the last run and the GREEN line; the GREEN paragraph says step 4 opens green-done.md | refactor: the GREEN paragraph names green-done.md instead of "that reference", which read as transformations.md
R18 | leaf-read-text: tddux-green keeps the read sentence (green-done.md Read) ending ", and drop a candidate its done checks 2 to 5 would fail" exactly once (extends the existing row) | red: fail 1 / Expected values to be strictly equal: | green: step 4 drops a candidate its done checks 2 to 5 would fail | refactor: none

### Run sentence (F13)

R19 | check-skills: a doing section whose report lines pass their graders gives no problems (with the fixture's run sentence, its wrapped form and the expected rule moved to the new wording; 62 fixture tests red, one cause) | red: fail 62 / Expected values to be strictly deep-equal: (the fixture lacks the old rule) | green: `runOutputRule` in check-skills.ts now requires "no `head`, `tail`, `grep` or other filter, and never watch mode, which does not exit, so the runner's summary lines and first failure line reach you whole. When the tool output is still cut, run again with the runner's own quieter reporter, never a filter" (the old phrase's facts plus watch mode and the rerun) | refactor: none
R20 | check-skills: the shipped step skills keep the runner's summary lines and first failure line whole | red: fail 1 / Expected values to be strictly deep-equal: (red after R19's green, as the shipped text still held the old sentence) | green: the run sentence in tddux-red, tddux-green and tddux-refactor ends at "reach you whole." and adds the quieter-reporter rerun | refactor: none

Docs on the passing suite: CHANGELOG's run-output bullet names the quieter-reporter rerun.

### Pointer and rewrap (F16, F15)

R21 | loop-text: tddux-red keeps the loop sentence /The\s+done\s+checks\s+and\s+the\s+GREEN\s+line\s+tddux-green\s+ends\s+its\s+step\s+with,\s+its\s+move\s+and\s+its\s+count/g exactly once | red: fail 1 / Expected values to be strictly equal: | green: tddux-red's reference bullet for green-done.md names the done checks | refactor: none

F15, test-after on a green suite (a pure rewrap, no word changed): tddux-green's undo paragraph, stop list, GREEN paragraph, loop paragraph and steps 4 and 8, and tddux-refactor's green-undo paragraph, rewrapped to each file's width. The four evals test files and the red workspace check passed after it.

### Test-file structure (F17-F19)

Test-after on a green suite; no shipped text changed.

- F17: loop-text.test.ts folds `doneStepSentences` into `loopSentences` as tddux-green rows. The row whose second
  alternative ("as soon as the module runs pass") could no longer match becomes the single current pattern "write the
  GREEN line as soon as the module runs and the done checks pass", which also holds the old done-step row's fact, so
  that row is dropped. loop-text.test.ts passed (each row still matches exactly once).
- F18: shipped-contract.test.ts moves every module-level constant (the GREEN reference, transformation names, doing
  skills, GREEN examples, the done-checks section, shipped Markdown and the key phrases) above the first test. A `fold`
  function holds the one whitespace fold; `folded(path)` and the lower-case done-checks text are built from it, and
  `foldedLower` is gone. The install test takes `doingSkills`. shipped-contract.test.ts passed, 43 tests.
- F19: check-skills.ts exports `runOutputRule`; check-skills.test.ts imports it instead of keeping a copy. The fixture
  still spells the rule out, so the rule's wording stays pinned. check-skills.test.ts passed.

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

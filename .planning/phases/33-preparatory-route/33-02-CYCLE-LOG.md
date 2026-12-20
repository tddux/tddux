# 33-02 cycle log

BASE: bc0a4447b6d2c3906cb958248228edc2d4415df3 (worktree branch worktree-agent-a18736579fa75554c, from gsd/v0.1.2
with 33-01 merged)

Precondition: `rg -c -F "'unwritten-preparation'" .claude/skills/tddux-red-workspace/tools/loop-table/loop-table.ts`
prints 4; the loop-table CLI ends on its GREEN line (below).

Baselines at BASE, each command run once from the repo root:

1. `node .claude/skills/tddux-red-workspace/tools/check-rgr-routing.ts`:
   `SUMMARY: RGR-ROUTING GREEN -- 13 corpus cases exhaustive and at-most-one over 3 step-1 procedures, no bare catch-all terminal, no test-state key in any of 11 surfaces, in any intro paragraph, or in any of 3 step-1 lead-ins, citations resolve, descriptions within the 1536-char cap and single-axis`;
   229 rows (`[PASS]` 229, `[FAIL]` 0); the tddux-green hand-back row
   `  [PASS] [cls-01] hand-back -- tddux-green -- hands back to [tddux-red]`
2. `node .claude/skills/tddux-red-workspace/tools/check-rgr-routing.evasions.ts`:
   `SUMMARY: EVASIONS GREEN -- 56 CAUGHT, 0 OPEN, 11 unclosable CEILING, 0 unexplained`
3. `node .claude/skills/tddux-red-workspace/tools/loop-table/check-loop-table.ts`:
   `SUMMARY: LOOP-TABLE GREEN -- 81 states reachable from one test's red, with no other test set aside or with one, no cycle, no dead end, no second set-aside, every edge used; test-list growth is outside the model`
4. `node tools/evals/check-skills.ts`: `check-skills: OK - 4 skills, 9 example lines, 6 grader definitions`;
   `node tools/evals/check-provenance.ts`: `[OK] no planning notes in 197 files`;
   `node tools/evals/check-citations.ts`: `[OK] no citations in 197 files`;
   `node tools/evals/check-names.ts`: `check-names: OK (3769 files)`
5. `node .claude/skills/tddux-refactor-workspace/tools/check-hygiene.ts`:
   `SUMMARY: hygiene GREEN -- ASCII + work-email (201 files) + no-verbatim (198 files) all clean`;
   `27:export const scopeFloor: HygieneCounts = { wide: 201, verbatim: 198 };`
6. `rg -n 'handback: ' .claude/skills/tddux-red-workspace/tools/routing-gate/handoffs.ts`:
   `41:  handback: { "tddux-red": 0, "tddux-green": 2, "tddux-refactor": 0 },`
7. `rg -c '' plugins/tddux/skills/tddux-green/SKILL.md`: `263`

Each red run is `node --test --test-reporter=tap <file> --test-name-pattern=<test>`; the red field quotes its
`# fail 1` line and the first failure line. For a test over shipped text the green field names the text change.

## Cycles

### Task 1

1 | loop-text: tddux-green keeps the not-open sentence `dropped by done check 5 alone` exactly once | red: `# fail 1` / Expected values to be strictly equal: 0 !== 1 | green: step 4 gains "When every candidate that passes the new test is dropped by done check 5 alone, because each needs a structure-only edit first, the code is not open to the change." | refactor: none
2 | loop-text: tddux-green keeps `go to the not-open paragraph of "Doing the step" before any production edit` exactly once | red: `# fail 1` / Expected values to be strictly equal: 0 !== 1 | green: the step 4 sentence ends ": go to the not-open paragraph of "Doing the step" before any production edit." | refactor: none
3 | loop-text: tddux-green runs the open check in step 4, after the pre-change runs and before ranking, and states the not-open paragraph between the contradiction exception and the git ban | red: `# fail 1` / missing anchor: When step 4 finds the code not open to the change | green: a new paragraph after the expectation exception paragraph opens "When step 4 finds the code not open to the change -- every candidate that passes the new test needs an edit that done check 5 counts as structure-only --" | refactor: none
4 | loop-text: tddux-green keeps `make no production edit and write no GREEN line` exactly once | red: `# fail 1` / Expected values to be strictly equal: 0 !== 1 | green: the paragraph's first sentence ends "make no production edit and write no GREEN line." | refactor: none
5 | loop-text: tddux-green keeps `hand back to tddux-red, naming the preparatory refactoring by its catalog name` exactly once | red: `# fail 1` / Expected values to be strictly equal: 0 !== 1 | green: "Inside tddux-red's loop, hand back to tddux-red, naming the preparatory refactoring by its catalog name, such as Parameterize Function, Change Function Declaration or Extract Function, and the test; tddux-red has the code prepared on a green bar, then hands the test over again." (`hand back to tddux-red, naming the preparatory refactoring` on one line) | refactor: none
6 | loop-text: tddux-green keeps `Outside it, stop with one sentence naming the preparation and the test` exactly once | red: `# fail 1` / Expected values to be strictly equal: 0 !== 1 | green: "Outside it, stop with one sentence naming the preparation and the test." | refactor: none
7 | loop-text: tddux-green keeps `Never skip, edit or delete the test to get past it` exactly once | red: `# fail 1` / Expected values to be strictly equal: 0 !== 1 | green: "Never skip, edit or delete the test to get past it." | refactor: none
8 | loop-text: tddux-green keeps `already prepared once` exactly once | red: `# fail 1` / Expected values to be strictly equal: 0 !== 1 | green: "A test is prepared once at most: when tddux-red hands the test over saying it was already prepared once and the code is still not open, stop." | refactor: none
9 | loop-text: tddux-green keeps `naming the refactoring still needed and the test` exactly once | red: `# fail 1` / Expected values to be strictly equal: 0 !== 1 | green: the last sentence ends "stop, naming the refactoring still needed and the test." | refactor: none
10 | loop-text: tddux-green keeps `is still not open after a preparation (the not-open paragraph says what to name);` exactly once | red: `# fail 1` / Expected values to be strictly equal: 0 !== 1 | green: the stop list gains "when the code is not open to the change outside tddux-red's loop, or is still not open after a preparation (the not-open paragraph says what to name);" before "when a done check fails (step 8);" | refactor: none
test-after | loop-text: the once-only expectation rule lives in tddux-green, and tddux-red only passes the flag on | `hand-back happens once` still counts 1 in tddux-green and 0 in tddux-red: the new paragraph says "A test is prepared once at most" instead
test-after | loop-text: tddux-green and green-done.md each say when step 7(b) takes a low-priority transformation, and neither says "impasse route" | the not-open text adds no "impasse route"; 7(b) unchanged
test-after | handoffs.test.ts: `shippedHandBack`'s tddux-green text carries three hand-backs ('At an impasse, ... On a contradicted expectation, ... When the code is not open, hand back to tddux-red.') | passed at floor 2; keeps every test that uses the fixture passing once the floor is 3
test-after | handoffs.test.ts: the split-phrase fixture carries three full phrases before the split one | passed at floor 2; still reads `hands back to [tddux-red]` at floor 3
test-after | handoffs.test.ts: the capitals fixture carries three phrases (`TDDUX-RED`, `Tddux-Red`, `tDDUX-rED`) | passed at floor 2; still reads `hands back to [tddux-red]` at floor 3
11 | handoffs.test.ts: the hand-back floor holds the hand-backs each skill carries today (expects tddux-green 3) | red: `# fail 1` / Expected values to be strictly deep-equal (actual 'tddux-green': 2) | green: handoffs.ts floors table `"tddux-green": 3` and the floors comment names three hand-backs (an impasse, a contradicted expectation, a preparation). The raise turned four earlier pins red (`# fail 4` in the whole-file run), each spelling the old floor or a two-phrase fixture; in the same green each took its floor-3 form: the below-the-floor expectations of 'a handoff that sits only in a reference file ...' and 'a skill that loses the hand-back ...' read `floor 3`; 'the report names each hand-back target once ...' compares three sentences with a merged two-phrase text (`2 hand-back(s) found in SKILL.md; floor 3`); and 'a hand-back outside the allowed edges fails with the label ...' (not named in the plan) gained a second `hand back to tddux-red` so its fixture holds three phrases and still reaches the allowed-edge label instead of the floor row. Whole file then `# fail 0` (35 tests) | refactor: none
test-after | handoffs.test.ts: the real tree passes: tddux-green hands back to tddux-red | one row `hands back to [tddux-red]`, read over the three phrases
test-after | context-edits.test.ts: editSurface on a skill SKILL.md changes what the hand-off rule reads | unchanged: the edited text keeps two `hand back to tddux-red` phrases beside `tddux-coach`, so the row still reads `[tddux-red, tddux-coach]`; not edited
refactor (cycle 10) | the stop-list line that ran past the wrap width rewrapped; every pin and evasion anchor still matches (loop-text, leaf-read-text, shipped-contract `# fail 0`; evasions unchanged)

Task 1 checks: routing gate SUMMARY as BASE, 229 rows, row `[PASS] [cls-01] hand-back -- tddux-green -- hands back to [tddux-red]`; evasions as BASE (56 CAUGHT, 0 OPEN, 11 CEILING, 0 unexplained); loop table as BASE (81 states); check-skills, check-provenance (197), check-citations (197) as BASE; hygiene GREEN (201 / 198); tddux-green 276 lines.

### Task 2

12 | check-hygiene.test.ts: missing anchors fail the scan floor; removing every plugin-wide reference empties their scope-floor folder (the copy also removes seam-order.md; counts `base.wide - 6`, `base.verbatim - 4`) | red: `# fail 1` / ENOENT: no such file or directory, lstat '...\plugins\tddux\references\seam-order.md' | green: new file plugins/tddux/references/seam-order.md with its title and Scope paragraph. The whole-file run then showed three floor-relative tests red (`# fail 3`: 'a missing plugin-root file ...', 'a copy with one reference leaf removed ...', 'a copy with a renamed skill folder ...'), each because the tree grew one file past the floor of 201 / 198; cycle 13's floor raise turns them green with no edit | refactor: none
13 | check-hygiene.test.ts: the checked-out tree holds at least the floor of files in each scan set (expects `{ wide: 202, verbatim: 199 }`) | red: `# fail 1` / Expected values to be strictly deep-equal (actual wide 201, verbatim 198) | green: check-hygiene.ts `scopeFloor` 201 / 198 -> 202 / 199, the counts the CLI prints with seam-order.md (`SUMMARY: hygiene GREEN -- ASCII + work-email (202 files) + no-verbatim (199 files) all clean`); whole file `# fail 0` | refactor: none
14 | shipped-contract: the seam order of preference lives in exactly one shipped file, in order | red: `# fail 1` / Expected values to be strictly deep-equal (actual `[]`) | green: seam-order.md gains `## The order of preference` and the seven numbered levels | refactor: none
15 | shipped-contract: seam-order.md takes the first level the code supports and a module mock last | red: `# fail 1` / Expected values to be strictly deep-equal (both phrases missing) | green: seam-order.md's rule paragraph "Take the first level the code and its test conventions support; a module mock only when no earlier level fits. A level counts as supported when ..." | refactor: none
16 | shipped-contract: `doneCheckPhrases` row `a new parameter, factory, injection point, collaborator or seam that opens the code to the change` (absent at BASE: `rg -i -F` over plugins/tddux exit 1) | red: `# fail 1` / Expected values to be strictly deep-equal (actual `[]`) | green: done check 5 gains "A new parameter, factory, injection point, collaborator or seam that opens the code to the change, and that the new test does not itself call or pass, is a structure-only edit." | refactor: none
17 | shipped-contract: `doneCheckPhrases` row `is a structure-only edit even when the change needs it` (absent at BASE) | red: `# fail 1` / Expected values to be strictly deep-equal (actual `[]`) | green: the sentence reads "... is a structure-only edit even when the change needs it." | refactor: none
18 | shipped-contract: tddux-green and green-done.md, and no other shipped file, point to seam-order.md (in `scannedFiles` order: green-done.md, then tddux-green's SKILL.md) | red: `# fail 1` / Expected values to be strictly deep-equal (actual `[]`) | green: done check 5's sentence goes on ": a preparatory refactoring makes it before the green, in the order `${CLAUDE_PLUGIN_ROOT}/references/seam-order.md` gives."; tddux-green's not-open paragraph gains, after "then hands the test over again.", "When the preparation makes a seam or a collaborator, open `${CLAUDE_PLUGIN_ROOT}/references/seam-order.md` with the Read tool and name the first level of its order that the code and its tests support." | refactor: none
19 | shipped-contract: `doneCheckPhrases` row `code the named transformation writes itself is not such an edit` (absent at BASE) | red: `# fail 1` / Expected values to be strictly deep-equal (actual `[]`) | green: done check 5 gains "Code the named transformation writes itself is not such an edit." | refactor: none
20 | shipped-contract: the worked example's accumulator function stays legal under the No refactoring check (fibonacci-worked-example.md holds `function ofAcc(`, the done checks hold `the accumulator function of a tail recursion`) | red: `# fail 1` / Expected values to be strictly deep-equal (`[true, false]`) | green: the exemption sentence ends ", such as the accumulator function of a tail recursion or the function an `expression -> function` change calls." | refactor: none

Walk of fibonacci-worked-example.md against step 4's open check and done check 5 as they now stand:

walk | Step 1 (`({} -> nil)` then `(nil -> constant)`, `function of(n)` returning 0) | open: yes | check 5: pass | the parameter `n` is one the new test passes (`of(0)`), and no seam, factory or collaborator is made
walk | Step 2 (`(unconditional -> if)` + `(constant -> scalar)`) | open: yes | check 5: pass | a branch and a returned argument; no new parameter, factory, injection point, collaborator or seam
walk | Step 3 (`(statement -> recursion)`, `of(n - 1) + of(n - 2)`) | open: yes | check 5: pass | calls the existing function; nothing structure-only is added
walk | Step 4 (`(statement -> tail-recursion)`, `ofAcc(a, b, n)`) | open: yes | check 5: pass | `ofAcc` and its parameters `a`, `b` are the accumulator function of a tail recursion, code the named transformation writes itself; the dropped outer guard is the refactor step's, not part of the change
walk | Step 5 (`(if -> while)` + `(variable -> assignment)`) | open: yes | check 5: pass | rewrites `ofAcc`'s body and reassigns its parameters; a local `s` is no parameter, factory, injection point, collaborator or seam
walk | Word Wrap (`(expression -> function)`, a whole algorithm at once) | open: yes | check 5: pass | the new function is the function an `expression -> function` change calls, so the only passing candidate needs no structure-only edit: the code is open and step 7's impasse runs as shipped

No step read otherwise; the new sentence needed no change.

Task 2 checks: shipped-contract, loop-text, leaf-read-text `# fail 0`; check-hygiene.test.ts `# fail 0`; hygiene CLI 202 / 199 (BASE + 1 each); check-provenance and check-citations 198 files (BASE + 1); routing gate SUMMARY as BASE with 229 rows; check-skills as BASE; evasions as BASE; `tsc -p tools/evals/tsconfig.json` exit 0, no output; seam-order.md 7 numbered levels, no framework name; tddux-green 278 lines.

### Task 3

21 | handoff-entries.test.ts: the hand-off entries, in order, each well formed and editing a step skill or a skill reference (id list gains `EDG5` after `EDG4`) | red: `# fail 1` / Expected values to be strictly deep-equal (no `EDG5` in the actual list) | green: handoff-entries.ts gains EDG5 after EDG4: closed, "reword tddux-green's preparation hand-back outside the phrase the hand-back rule reads", claim `[cls-01] hand-back -- a skill's SKILL.md keeps the hand-backs it carries today`, file `green`, find `hand back to tddux-red, naming the preparatory refactoring`, repl `return the test to tddux-red, naming the preparatory refactoring`, caught, expect `hand-back -- tddux-green`. The evasion CLI then printed `entries: 68 (57 caught, 0 OPEN work, 11 unclosable ceilings)` and `[CAUGHT  ] EDG5 (closed) -- hand-back -- tddux-green` | refactor: none
22 | check-rgr-routing.evasions.test.ts: the expected records gain EDG5 and every pinned entry and CAUGHT count rises by one | red: `# fail 4` in the whole-file run after cycle 21's entry (the char-count test, the `--list` test, the never-failing-gate test and the real-suite test, each missing EDG5 or reading 67 / 56); these pins enumerate the table, so none could be red alone before the entry existed | green: record `EDG5` (closed, caught, `hand-back -- tddux-green`, removed 58, added 64, the counts the failing run printed), `order` lists it after `EDG4`, header `entries: 68 (57 caught, ...)`, list line `68 entries -- 57 caught, 0 open, 11 ceiling.`, never-failing gate `failures: 57` and `57 problem(s)`, real suite `57 CAUGHT`; no other count or record changed. Both files `# fail 0` | refactor: none

Docs (no cycle: shipped prose the pins above do not read): README "What tddux-green does" gains the not-open sentence in "Does the green step" and the seam sentence at the end of "What it will not do"; CHANGELOG Unreleased Added gains the Preparatory route and Seam order bullets after Expectation hand-back. Neither lists the seven levels (`rg -i -c 'interception at a protocol boundary' README.md CHANGELOG.md` exits 1).

Task 3 checks: evasions `SUMMARY: EVASIONS GREEN -- 57 CAUGHT, 0 OPEN, 11 unclosable CEILING, 0 unexplained` (CAUGHT BASE + 1, OPEN, CEILING, unexplained as BASE); routing gate SUMMARY as BASE, 229 rows, the tddux-green hand-back row as BASE; shipped-contract, loop-text, identity `# fail 0`; hygiene GREEN 202 / 199; `check-names: OK (3771 files)` (BASE 3769: seam-order.md and this log); `tsc -p .claude/skills/tddux-red-workspace/tsconfig.tools.json` exit 0, no output; loop table as BASE and `git diff --quiet BASE -- .claude/skills/tddux-red-workspace/tools/loop-table` exit 0.

## Fix round

From 33-02-INSTRUCTION-REVIEW.md, on worktree branch worktree-agent-a1b2d885b287daffc from 206cd6ef. Baselines at
206cd6ef, each run once: routing gate SUMMARY as Task 3, `[PASS]` 229, `[FAIL]` 0; evasions 57 CAUGHT, 0 OPEN, 11
CEILING, 0 unexplained; check-skills as BASE; check-provenance and check-citations 198 files; hygiene 202 / 199;
`node --test` loop-text 78, shipped-contract 58, leaf-read-text 27, identity 54, handoffs 25, context-edits 10,
evasions suite 8, handoff-entries 2, check-hygiene 19 tests, each `# fail 0`.

F1, F2, F7 and F8 went test-first; the other fixes are wording, pinned in the same run where a pin fits.

fix-1 (F1, F11) | shipped-contract: `doneCheckPhrases` rows `written in the same module and called directly, never passed in, injected, imported from a new module or put behind a new object`, `a collaborator or seam is never exempt` and `` such as the argument a `constant -> scalar` change returns `` | red: `# fail 3` (tests 33, 34, 35, each "Expected values to be strictly deep-equal") | green: done check 5 gains "A parameter the new test passes, such as the argument a `constant -> scalar` change returns, is not one." and the exemption ends ", when it is written in the same module and called directly, never passed in, injected, imported from a new module or put behind a new object. A collaborator or seam is never exempt."; `# fail 0` (61 tests) | refactor: none
test-after (F10) | the same edit makes the seam-order pointer conditional: "For a seam or collaborator, the order is in `.../seam-order.md`."; the pointer test still lists green-done.md and tddux-green
fix-2 (F7) | loop-text: `at least one is dropped by done check 5 alone` and `the code is open even when check 5 dropped a higher-priority one` exactly once | red: `# fail 1` each (tests 42 and 44 of the one run below) | green: step 4 reads "When no candidate that passes the new test is left and at least one is dropped by done check 5 alone, because it needs a structure-only edit first, the code is not open to the change: ... When a candidate is left, the code is open even when check 5 dropped a higher-priority one: rank what is left, and step 7 decides a low-priority pick." | refactor: none
fix-3 (F4) | loop-text: `Outside tddux-red's loop, stop with one sentence naming the preparation and the test` and `` seam-order.md` with the Read tool in either case `` | red: tests 48 and 49 | green: the not-open paragraph puts the outside stop right after the hand-back and the seam lookup after both branches | refactor: none
fix-4 (F2) | loop-text: `stop, inside the loop as well, naming the level and the test`; shipped-contract: seam-order.md holds `only levels 3 and 6 change production code, so a preparatory refactoring makes them` | red: loop-text test 50; shipped-contract test 48 (`# fail 1`, the folded phrase test) | green: the paragraph takes the first level the codebase supports, names one a preparatory refactoring makes, and stops naming the level and the test when it needs no production change; seam-order.md gains "Only levels 3 and 6 change production code, so a preparatory refactoring makes them; the other levels need no production change."; the stop list gains "or needs a seam level that changes only the test" | refactor: the stop list rewrapped to the wrap width
fix-5 (F8) | loop-text: `When step 8's done check 5 fails on an edit a preparation would make, undo the change` | red: test 55 | green: the paragraph ends "When step 8's done check 5 fails on an edit a preparation would make, undo the change as green-done.md says, then take this paragraph's route instead of the done-check stop."; green-done.md's undo rule unchanged | refactor: none
loop-text red run for fix-2..fix-5: one run, `# tests 84`, `# fail 6` (42, 44, 48, 49, 50, 55), each "Expected values to be strictly equal: 0 !== 1"; after the text, `# fail 0`
test-after (F3) | shipped-contract's folded phrase test also holds `the codebase already uses it for this kind of dependency, in production code or its tests` (red in the same run as fix-4); seam-order.md defines supported that way and adds "a preparation may add it to the code under test"
test-after (F6) | the paragraph opens "When step 4 finds the code not open to the change, make no production edit and write no GREEN line."; the order test's anchor `When step 4 finds the code not open to the change` still matches
test-after (F14) | not-open pins re-cut to the obligations: `A test is prepared once at most`, `Never skip, edit or delete the test`, the outside stop, the hand-back, no production edit and no GREEN line; the stop-list pin drops `(the not-open paragraph says what to name);` and keeps `is still not open after a preparation`; 9 not-open pins -> 15
test-after (F12) | seam-order.md's rule paragraph drops "; a module mock only when no earlier level fits" (level 7 keeps it) and Scope says what the file holds and that tddux-green opens it
test-after (F15) | the order test is renamed "a whole copy of the seven-level seam order sits in no shipped file but seam-order.md"; the phrase test drops `a module mock only when no earlier level fits`, which the order test's last level already covers, and holds the rule phrases above
test-after (F9) | Reference material lists `${CLAUDE_PLUGIN_ROOT}/references/seam-order.md`; the pointer test counts files, so it still lists green-done.md and tddux-green
test-after (F13) | handoffs.test.ts builds tddux-green's fixtures with `handBackSentences(greenFloor)` and the under-floor ones from `greenFloor - 1`; the expected rows interpolate the floor; `handbackFloor` keeps its one literal pin; 25 tests `# fail 0`
test-after (F5) | README says it once, in the green-step bullet ("a new parameter, collaborator or seam that the new test does not call or pass"), and drops the What-it-will-not-do sentence; CHANGELOG reads "a seam or collaborator that the new test does not call or pass never enters a green"

Walk of fibonacci-worked-example.md against step 4 and done check 5 as they now stand: Step 1 open, check 5 pass
(`n` is a parameter the new test passes); Step 2 open, pass (the returned argument is the `constant -> scalar`
example); Step 3 open, pass (calls the existing function); Step 4 open, pass (`ofAcc` is written in the same module
and called directly by `of`, never passed in, injected, imported or put behind an object); Step 5 open, pass (rewrites
`ofAcc`'s body; a local is no parameter or seam); Word Wrap open, pass (the `expression -> function` function is
written in place and called directly, so the only passing candidate needs no structure-only edit and step 7's impasse
runs as shipped).

Fix round checks: routing gate SUMMARY as baseline, `[PASS]` 229, `[FAIL]` 0 (no rows added); evasions 57 CAUGHT, 0
OPEN, 11 CEILING, 0 unexplained (unchanged: EDG5's find string is still in the text); hand-back floor 3; check-skills
as baseline; check-provenance and check-citations 198 files; hygiene GREEN 202 / 199; `node --test` loop-text 84
(+6 pins: 9 not-open pins -> 15), shipped-contract 61 (+3 done-check rows; the phrase test folded, not removed),
leaf-read-text 27, identity 54, handoffs 25, context-edits 10, evasions suite 8, handoff-entries 2, check-hygiene 19,
each `# fail 0`; `tsc -p tools/evals/tsconfig.json` and `tsc -p .claude/skills/tddux-red-workspace/tsconfig.tools.json`
exit 0, no output; tddux-green 285 lines.

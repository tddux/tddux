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

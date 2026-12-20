# 33-03 cycle log

BASE: 2f92df08248ba5a5d3bb3f6be238858ae50c8884 (worktree branch worktree-agent-ac4b54a044737d996, from gsd/v0.1.2
with 33-01, 33-02 and 33-02's instruction-review fix round merged)

Precondition: `rg -c -F 'hand back to tddux-red, naming the preparatory refactoring' plugins/tddux/skills/tddux-green/SKILL.md`
prints 1 and `plugins/tddux/references/seam-order.md` exists.

Baselines at BASE, each command run once from the repo root:

1. `node .claude/skills/tddux-red-workspace/tools/check-rgr-routing.ts`:
   `SUMMARY: RGR-ROUTING GREEN -- 13 corpus cases exhaustive and at-most-one over 3 step-1 procedures, no bare catch-all terminal, no test-state key in any of 11 surfaces, in any intro paragraph, or in any of 3 step-1 lead-ins, citations resolve, descriptions within the 1536-char cap and single-axis`;
   229 rows (`[PASS]` 229, `[FAIL]` 0); the `[cls-01]` rows for the three skills:
   `  [PASS] [cls-01] forward handoff -- tddux-red -- hands forward to [tddux-green]`
   `  [PASS] [cls-01] forward handoff -- tddux-green -- no forward handoff carried today (floor 0), so nothing to hold`
   `  [PASS] [cls-01] forward handoff -- tddux-refactor -- no forward handoff carried today (floor 0), so nothing to hold`
   `  [PASS] [cls-01] hand-back -- tddux-red -- no hand-back carried today (floor 0), so nothing to hold`
   `  [PASS] [cls-01] hand-back -- tddux-green -- hands back to [tddux-red]`
   `  [PASS] [cls-01] hand-back -- tddux-refactor -- no hand-back carried today (floor 0), so nothing to hold`
   `  [PASS] [cls-01] refactoring ask stays with tddux-refactor -- refactor-step1` (and `-- red-step1`, `-- green-step1`)
2. `node .claude/skills/tddux-red-workspace/tools/check-rgr-routing.evasions.ts`:
   `SUMMARY: EVASIONS GREEN -- 57 CAUGHT, 0 OPEN, 11 unclosable CEILING, 0 unexplained`
3. `node .claude/skills/tddux-red-workspace/tools/loop-table/check-loop-table.ts`:
   `SUMMARY: LOOP-TABLE GREEN -- 81 states reachable from one test's red, with no other test set aside or with one, no cycle, no dead end, no second set-aside, every edge used; test-list growth is outside the model`
4. `node tools/evals/check-skills.ts`: `check-skills: OK - 4 skills, 9 example lines, 6 grader definitions`;
   `node tools/evals/check-provenance.ts`: `[OK] no planning notes in 198 files`;
   `node tools/evals/check-citations.ts`: `[OK] no citations in 198 files`;
   `node tools/evals/check-names.ts`: `check-names: OK (3773 files)`
5. `node .claude/skills/tddux-refactor-workspace/tools/check-hygiene.ts`:
   `SUMMARY: hygiene GREEN -- ASCII + work-email (202 files) + no-verbatim (199 files) all clean`; 0 FAIL rows
6. `rg -c '' ...`: tddux-red `332`, tddux-refactor `324`, tddux-green `285`

Each red run is `node --test --test-reporter=tap <file> --test-name-pattern=<test>`; the red field quotes its
`# fail 1` line and the first failure line. For a test over shipped text the green field names the text change.

## Cycles

### Task 1

1 | loop-text: tddux-red writes the set-aside paragraph right after the loop paragraph | red: `# fail 1` / Expected values to be strictly equal: false !== true | green: a new paragraph after the loop paragraph, "The loop sets a test aside in two cases, an impasse and a preparation." | refactor: none
test-after | loop-text: tddux-red keeps the set-aside sentence `The loop sets a test aside in two cases, an impasse and a preparation` exactly once | the opening sentence cycle 1 wrote (passed on its first run)
2 | loop-text: tddux-red keeps `the set-aside paragraph below says what to do` exactly once | red: `# fail 1` / Expected values to be strictly equal: 0 !== 1 | green: the loop paragraph gains "When tddux-green hands back a preparation, the set-aside paragraph below says what to do." after the never-skipped-again sentence | refactor: none
3 | loop-text: tddux-red keeps `mark the test skipped with the runner's own skip, keep it on the test list, and load the tddux-refactor skill through the Skill tool` exactly once | red: `# fail 1` / Expected values to be strictly equal: 0 !== 1 | green: the set-aside paragraph's preparation sentence, naming the preparatory refactoring and any seam level the hand-back names (see Deviations: F2) | refactor: none
4 | loop-text: tddux-red keeps `Right after its REFACTOR line, remove the skip and run the test alone` exactly once | red: `# fail 1` / Expected values to be strictly equal: 0 !== 1 | green: "Right after its REFACTOR line, remove the skip and run the test alone, as for a new test: when it fails, report its RED line and hand it to tddux-green." | refactor: none
5 | loop-text: tddux-red keeps `saying that it was already prepared once, and passing on any impasse or expectation hand-back` exactly once | red: `# fail 1` / Expected values to be strictly equal: 0 !== 1 | green: the hand-over clause "saying that it was already prepared once, and passing on any impasse or expectation hand-back it already carries" | refactor: none
6 | loop-text: tddux-red keeps `write no PIN line` exactly once | red: `# fail 1` / Expected values to be strictly equal: 0 !== 1 | green: "; when it passes, write no PIN line" | refactor: none
7 | loop-text: tddux-red keeps `Never undo through git` exactly once | red: `# fail 1` / Expected values to be strictly equal: 0 !== 1 | green: the git ban, written before the first undo word so check-skills never sees an undo word without it | refactor: none
8 | loop-text: tddux-red keeps `undo the preparation by reversing tddux-refactor's edits by hand` exactly once | red: `# fail 1` / Expected values to be strictly equal: 0 !== 1 | green: ": undo the preparation by reversing tddux-refactor's edits by hand, run the test, and stop." | refactor: none
9 | loop-text: tddux-red keeps `saying that the test is red again after the undo` exactly once | red: `# fail 1` / Expected values to be strictly equal: 0 !== 1 | green: the stop names the refactoring and the test, says the test is red again after the undo and that the refactoring changed behavior or the test checks structure, and names any skip still in place | refactor: none
10 | loop-text: tddux-red keeps `The undone REFACTOR line is left out of the closing list, and the stop sentence names it` exactly once | red: `# fail 1` / Expected values to be strictly equal: 0 !== 1 | green: that sentence | refactor: none
11 | loop-text: tddux-red keeps `stop and report instead of reconstructing them` exactly once | red: `# fail 1` / Expected values to be strictly equal: 0 !== 1 | green: "When the edits to reverse are no longer in the conversation, as after a compaction, stop and report instead of reconstructing them." | refactor: none
12 | loop-text: tddux-red keeps `at its REFACTOR line (not a preparation's)` exactly once | red: `# fail 1` / Expected values to be strictly equal: 0 !== 1 | green: the loop paragraph's cycle-end clause reads "at its REFACTOR line (not a preparation's)" | refactor: none
13 | loop-text: tddux-red keeps `when a test passes on its own run right after a preparation` exactly once | red: `# fail 1` / Expected values to be strictly equal: 0 !== 1 | green: the stop list gains "when a test passes on its own run right after a preparation or the edits to reverse are no longer in the conversation (the set-aside paragraph says what to name)," (one "or" joins the two cases so the list keeps one closing "or when") | refactor: none
14 | loop-text: tddux-refactor keeps `That is the preparatory entry` exactly once | red: `# fail 1` / Expected values to be strictly equal: 0 !== 1 | green: a new paragraph in "Doing the step" before the after-GREEN paragraph: "tddux-red also loads this skill inside its loop for a preparation: ... That is the preparatory entry." | refactor: none
15 | loop-text: tddux-refactor keeps `A preparatory refactoring that tddux-red names inside its loop is branch (d) too` exactly once | red: `# fail 1` / Expected values to be strictly equal: 0 !== 1 | green: the step-1 lead-in gains that sentence, ending "done through the preparatory entry in "Doing the step"." (three-space indent kept; branch lines untouched) | refactor: none
16 | loop-text: tddux-refactor keeps `apply only the refactorings tddux-red named, with no other tidying` exactly once | red: `# fail 1` / Expected values to be strictly equal: 0 !== 1 | green: "Open the named refactoring's catalog leaf with the Read tool and apply only the refactorings tddux-red named, with no other tidying" | refactor: none
17 | loop-text: tddux-refactor keeps `step 4's net-cost verdict still applies to a pattern-directed preparation` exactly once | red: `# fail 1` / Expected values to be strictly equal: 0 !== 1 | green: the smell scan of steps 2 and 3 is skipped, step 4's verdict still applies, a decline writes `REFACTOR: none -- <why>` and returns | refactor: none
18 | loop-text: tddux-refactor keeps `In the first run, a test the runner reports as skipped is not a failure` exactly once | red: `# fail 1` / Expected values to be strictly equal: 0 !== 1 | green: that sentence | refactor: none
19 | shipped-contract: tddux-green, green-done.md and tddux-refactor's preparatory entry, and no other shipped file, point to seam-order.md | red: `# fail 1` / Expected values to be strictly deep-equal (missing 'plugins/tddux/skills/tddux-refactor/SKILL.md') | green: the entry's seam sentence: open `${CLAUDE_PLUGIN_ROOT}/references/seam-order.md` and make the level tddux-red named, a level the order says a preparatory refactoring makes (see Deviations: F2) | refactor: none
20 | loop-text: tddux-refactor keeps `The after-GREEN check below does not apply` exactly once | red: `# fail 1` / Expected values to be strictly equal: 0 !== 1 | green: that sentence with its reason, and "A preparation that turns a test red is undone and stops as any refactoring does, and the stop sentence names the skip still in place." | refactor: none
21 | loop-text: tddux-refactor keeps `After the REFACTOR line, return to tddux-red for that test, not for the next test` exactly once | red: `# fail 1` / Expected values to be strictly equal: 0 !== 1 | green: that sentence | refactor: none
22 | loop-text: tddux-refactor keeps `tddux-red's set-aside paragraph` exactly once | red: `# fail 1` / Expected values to be strictly equal: 0 !== 1 | green: the return sentence ends ", as tddux-red's set-aside paragraph says." | refactor: none
23 | loop-text: tddux-refactor keeps `in the preparatory entry only, a skipped test is not a failing one` exactly once | red: `# fail 1` / Expected values to be strictly equal: 0 !== 1 | green: the stop list's before-the-first-refactoring clause gains "(in the preparatory entry only, a skipped test is not a failing one)" | refactor: Rewrap (tddux-red's cycle-end clause, the set-aside paragraph's tail, tddux-refactor's stop list; no word changed; every Task 1 check re-run identical to BASE)
test-after | loop-text: tddux-refactor states the preparatory entry before the after-GREEN check and step 1 makes it branch (d) | the order of the entry, the after-GREEN paragraph and the step-1 sentence cycles 14 and 15 wrote (passed on its first run)
test-after | loop-text: the existing loopSentences rows for tddux-refactor (`before going back to tddux-red`, `tddux-red's loop paragraph`) | pass unchanged, each once (the closing-list pointer stays)
docs | seam-order.md Scope | "and tddux-refactor when it makes that seam as a preparation" added to who opens it (no test: the Scope line names its readers; see Deviations)

Task 1 checks: loop-text + shipped-contract + leaf-read-text `# tests 196`, `# fail 0`; check-skills, check-provenance,
check-citations lines identical to BASE; routing gate, evasions and hygiene output byte-identical to BASE
(`git diff --no-index` exit 0).

### Task 2

24 | loop-text: tddux-red keeps `Right after that simpler test's cycle ends, at its REFACTOR or PIN line, remove the skip and run the hard test alone` exactly once | red: `# fail 1` / Expected values to be strictly equal: 0 !== 1 | green: the impasse sentence's "Once the simpler tests pass" becomes that restore point (still in the loop paragraph) | refactor: none
25 | loop-text: tddux-red keeps `The skip budget allows one set-aside at a time and one per test` exactly once | red: `# fail 1` / Expected values to be strictly equal: 0 !== 1 | green: that clause in the set-aside paragraph, before the git ban | refactor: none
26 | loop-text: tddux-red keeps `a group handed over together counts as one set-aside` exactly once | red: `# fail 1` / Expected values to be strictly equal: 0 !== 1 | green: ": a group handed over together counts as one set-aside" | refactor: none
27 | loop-text: tddux-red keeps `a test set aside once, by an impasse or a preparation, is never set aside again` exactly once | red: `# fail 1` / Expected values to be strictly equal: 0 !== 1 | green: ", and a test set aside once, by an impasse or a preparation, is never set aside again." | refactor: none
28 | loop-text: tddux-red no longer says a skipped test is never skipped again or that the hard test waits for every simpler test | red: `# fail 1` / Expected values to be strictly deep-equal: [1, 0] vs [0, 0] (cycle 24 had already removed "Once the simpler tests pass"; both were 1 at BASE) | green: "A test that has been skipped once is never skipped again." removed | refactor: none
29 | loop-text: the impasse sentences live in the set-aside paragraph, not the loop paragraph | red: `# fail 1` / Expected values to be strictly deep-equal: [[0, 1], [0, 1]] vs [[1, 0], [1, 0]] | green: the two hard-test sentences move after the set-aside paragraph's opening sentence; the group sentence moves after the preparation sentences, widened to "a preparation or an impasse after an expectation hand-back"; both existing expectation-table rows still match once | refactor: none
30 | loop-text: tddux-red keeps `When tddux-green hands back an impasse or a preparation, the set-aside paragraph below says what to do` exactly once | red: `# fail 1` / Expected values to be strictly equal: 0 !== 1 | green: Task 1's pointer becomes the combined pointer | refactor: none
31 | loop-text: tddux-green keeps `or says the skip budget is spent, take the low-priority transformation` exactly once | red: `# fail 1` / Expected values to be strictly equal: 0 !== 1 | green: step 7(b) gains ", or says the skip budget is spent"; only 7(b)'s two last lines rewrapped, the 7(a) line byte for byte | refactor: none
32 | loop-text: tddux-green and green-done.md each say when step 7(b) takes a low-priority transformation, and neither says "impasse route" (`takesIt` widened, expected counts unchanged) | red: `# fail 1` / Expected values to be strictly deep-equal: [0, 0, 0, 0] vs [1, 0, 1, 0] | green: the GREEN paragraph and green-done.md's deviation bullet read "(outside tddux-red's loop, on the test's second impasse, or when tddux-red says the skip budget is spent)" | refactor: none
33 | loop-text: tddux-red, tddux-green and green-done.md use one skip-budget phrase, and only tddux-red says when it is spent | red: `# fail 1` / Expected values to be strictly deep-equal: [[0, 2, 1], [0, 0, 0]] vs [[2, 2, 1], [1, 0, 0]] | green: the definition "The skip budget is spent for a test when this test was already set aside once, or another test is set aside now; whenever you hand such a test to tddux-green, say that the skip budget is spent, and at an impasse tddux-green then takes the low-priority transformation instead of handing back." | refactor: none
34 | loop-text: tddux-red keeps `set nothing aside: undo your own edits of this cycle by reversing them by hand` exactly once | red: `# fail 1` / Expected values to be strictly equal: 0 !== 1 | green: the spent-budget preparation sentence up to "on the green bar that leaves" | refactor: none
35 | loop-text: tddux-red keeps `make those edits again and run the test alone as a new test` exactly once | red: `# fail 1` / Expected values to be strictly equal: 0 !== 1 | green: ", and right after its REFACTOR line make those edits again and run the test alone as a new test, going on as after any preparation." | refactor: Rewrap (the loop paragraph and the set-aside paragraph; no word changed; every Task 2 check re-run)
walk | Word Wrap | consistent: yes | the worked example poses "a different, simpler test (optionally skipping the hard one for now)"; the set-aside paragraph skips the hard test, writes one simpler test and brings the hard test back right after that test's REFACTOR or PIN line; a second impasse then takes 7(b), the low-priority transformation the example describes as the move to avoid on the first impasse only

Task 2 checks: loop-text + shipped-contract + leaf-read-text `# tests 207`, `# fail 0`; check-skills line identical to
BASE; loop-table line identical to BASE; routing gate, evasions and hygiene output byte-identical to BASE. Lines:
tddux-red 360, tddux-refactor 340, tddux-green 285.

### Task 3

test-after | README.md and CHANGELOG.md (no new test) | read by shipped-contract + identity (`# tests 115`, `# fail 0`), `check-names: OK (3774 files)` (BASE 3773; +1 is this cycle log, a new file, not a changed rule) and the hygiene check (output byte-identical to BASE: README and CHANGELOG sit in both scan sets)

## Fix round

From 33-03-INSTRUCTION-REVIEW.md (G1..G19, every ruling "Fix"), on worktree branch worktree-agent-a6ee881401a14c4ec
from 4d79d4c8. Baselines at 4d79d4c8, each run once, output kept in files: routing gate `SUMMARY: RGR-ROUTING GREEN
-- 13 corpus cases ...` as at BASE, `[PASS]` 229, `[FAIL]` 0; evasions `57 CAUGHT, 0 OPEN, 11 unclosable CEILING, 0
unexplained`; loop table `81 states ... GREEN`; check-skills `4 skills, 9 example lines, 6 grader definitions`;
check-provenance and check-citations 198 files; hygiene `wide 202 / verbatim 199` GREEN; lint-frontmatter `0 errors,
0 warnings in 3 files`; `node --test` loop-text 119, shipped-contract 61, leaf-read-text 27, identity 54, handoffs 25,
context-edits 10, each `# fail 0`; lines tddux-red 360, tddux-refactor 340, tddux-green 285.

G1 went first, then G10's restructure with no word of a rule changed, then the behavior fixes (G2-G9, G11, G12, G15,
G16) test-first in one batch with the wording fixes (G13, G14, G17, G18) pinned in the same run, then the docs (G19).

fix-1 (G1) | loop-text: tddux-refactor's stop list holds `a refactoring needs every test passing to prove it kept the behavior (a test the runner reports as skipped is not a failing one);`, the entry holds the pointer `A test set aside stays skipped through the preparation, as the stop list below allows`, and `preparatory entry only` / `reports as skipped is not a failure` count `[0, 0]` | red: `# fail 3` (narrowed run, 12 tests; "Expected values to be strictly equal: 0 !== 1" twice, "strictly deep-equal" once) | green: the stop list's parenthetical holds in every refactor step; the entry's own rule becomes the pointer; `# fail 0` (120 tests) | refactor: rewrap of the entry's tail, no word changed
fix-2 (G10, G18 heading pins) | loop-text: the pointer pins name `"Setting a test aside"` (tddux-red's loop paragraph, tddux-refactor's entry); `set-aside paragraph` counts `[0, 0]` in tddux-red and tddux-refactor; one test finds the section by its heading, checks it follows the loop paragraph (the last paragraph of `## Doing the step`) and precedes `## RED vs`, opens with `The loop sets a test aside`, and holds each impasse sentence once in the whole text and once in the section | red: `# fail 4` (117 tests) | green: `### Setting a test aside` with labelled parts Impasse, Preparation, Tests handed over together, The skip budget, Preparation with the budget spent, Undoing by hand; the pointers name the heading; `# fail 0` | refactor: none. Pins dropped as duplicates (G18): the two impasse rows of the expectation table (the section test counts them in the whole text), the informal-name row, and the two blank-line paragraph tests (merged into the section test)
fix-3 (G2-G9, G11-G17, G18 phrase fold) | loop-text + shipped-contract, one run: 27 new or changed exactly-once rows (tddux-red 19, tddux-refactor 4, tddux-green 4 with the step-8 and stop-list rows; 5 old rows removed: the two replaced wordings, the two rows whose sentence changed, and tddux-green's `already prepared once`), the replaced-wording test (`is red again after the undo`, `edits of this cycle`, `the green bar that leaves`, tddux-green's `needs no production change`, each 0), the cross-skill phrase test (`skip budget is spent` [3, 1, 1], the definition [1, 0, 0], `already prepared once` [1, 1, 0], `already hit an impasse once` [1, 1, 0]; tddux-green's own `already prepared once` row dropped into it), `takesIt` expecting `[0, 0, 1, 0]`, the done-check stop condition `when this check fails on an edit a preparation would make, tddux-green's not-open route takes the case`, and seam-order.md's phrases (`a level the codebase already uses elsewhere`, level 2 needing a preparation when the code does not yet receive the dependency, `level 1 needs no seam, and levels 4, 5 and 7, and level 2 when the code already receives the dependency, change only the test`) | red: `# fail 32` (202 tests over the two files, each new pin red) | green: the text in the review result table; `# fail 0` (loop-text 140, shipped-contract 62) | refactor: rewraps of tddux-red's loop paragraph, tddux-refactor's entry, tddux-green's step 8 and green-done.md's check 5 (sentence moved to the end of the check so "is not one" keeps its antecedent), no word changed
test-after (G19) | README.md and CHANGELOG.md | shipped-contract + identity `# tests 116`, `# fail 0`; hygiene byte-identical to baseline; no line of the edited README bullets over 92 characters (the two long intro lines predate the reviewed range)

walk | Word Wrap | consistent: yes | the impasse part keeps "mark the hard test skipped ... write a simpler test first ... remove the skip and run the hard test alone" right after that test's REFACTOR or PIN line; with fix-1 the simpler test's refactor step now runs with the hard test skipped instead of stopping on it, which is the case G1 found; a second impasse still takes 7(b), and with the skip budget spent tddux-red now hands the test over again saying so (G12) instead of setting it aside

Fix round checks (after the last commit): routing gate, evasions, loop table, check-skills, check-provenance,
check-citations, hygiene and lint-frontmatter output byte-identical to the baseline files (`cmp` exit 0 each);
`node --test` loop-text 140, shipped-contract 62, leaf-read-text 27, identity 54, handoffs 25, context-edits 10, each
`# fail 0`; `tsc -p tools/evals/tsconfig.json` exit 0, no output; lines tddux-red 383, tddux-refactor 341,
tddux-green 287; hand-back and forward phrases in tddux-red exit 1; no non-ASCII byte in the edited shipped files.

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

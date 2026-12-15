# 34-03 cycle log

BASE: d9d194e30439e2543e0fbcb4f005a0d85164ebaf (after 34-01, its oracle review, instruction review and fix round, and
34-02). Precondition held: 34-01-INSTRUCTION-REVIEW.md has a "Fix round result" section, and 34-ORACLE-REVIEW.md
records a pass for kind-error-path.md on clean-code and tdd-by-example (round 2).

## Baselines at BASE

1. `node .claude/skills/tddux-red-workspace/tools/check-rgr-routing.ts`:
   `SUMMARY: RGR-ROUTING GREEN -- 13 corpus cases exhaustive and at-most-one over 3 step-1 procedures, no bare catch-all terminal, no test-state key in any of 11 surfaces, in any intro paragraph, or in any of 3 step-1 lead-ins, citations resolve, descriptions within the 1536-char cap and single-axis`;
   rows: 229 (`[PASS]`/`[FAIL]` lines); tddux-green hand-back row:
   `[PASS] [cls-01] hand-back -- tddux-green -- hands back to [tddux-red]`
2. `node .claude/skills/tddux-red-workspace/tools/loop-table/check-loop-table.ts`:
   `SUMMARY: LOOP-TABLE GREEN -- 149 states reachable from one test's red, with no other test set aside or with one, no cycle, no dead end, no second set-aside, every edge used; test-list growth is outside the model`
3. `node tools/evals/check-skills.ts`: `check-skills: OK - 4 skills, 9 example lines, 6 grader definitions`;
   `node tools/evals/check-provenance.ts`: `[OK] no planning notes in 200 files`;
   `node tools/evals/check-citations.ts`: `[OK] no citations in 200 files`
4. `node .claude/skills/tddux-red-workspace/tools/check-red-references.ts`: `SUMMARY: RED-REFS GREEN -- 10/10 tddux-red surfaces authored (...) book-citation honesty gate holds` (roster 120)
5. `node .claude/skills/tddux-refactor-workspace/tools/check-hygiene.ts`:
   `SUMMARY: hygiene GREEN -- ASCII + work-email (204 files) + no-verbatim (201 files) all clean`;
   `27:export const scopeFloor: HygieneCounts = { wide: 204, verbatim: 201 };`
6. `rg -c '' plugins/tddux/skills/tddux-green/SKILL.md`: `317`
7. `rg -c -i -U 'hands?\s+(it\s+)?back\s+to\s+[`*_\[]*tddux-' plugins/tddux/skills/tddux-green`:
   `plugins/tddux/skills/tddux-green\SKILL.md:3`

## Cycles

Format: `<n> | <test> | red: <summary> / <failure line> | green: <change> | refactor: <name or none>`, and
`test-after | <test> | <behavior it pins>`. Every red run is `node --test --test-reporter=tap <file>` narrowed by
`--test-name-pattern`; its TAP line is `# fail 1`.

### Task 1

1 | shipped-contract 'kinds.md lists exactly these kinds, in alphabetical order' (expects `Fix in place`) | red: `- 'Fix in place'` missing from `['Error path']` / `# fail 1` | green: kinds.md Fix in place row (move cell "the move it completes") and kind-fix-in-place.md in the leaf shape, example `GREEN: variable -> assignment -- sums every item in the cart passes; 4 tests green` | refactor: none
test-after | shipped-contract link, leaf-shape, move-name, GREEN-example, priority and blank-line tests | cover kind-fix-in-place.md unchanged
2 | shipped-contract 'kinds.md lists exactly these kinds, in alphabetical order' (expects `Whole first green`) | red: `- 'Whole first green'` missing / `# fail 1` | green: kinds.md Whole first green row (`whole first green`) and kind-whole-first-green.md, example `GREEN: whole first green -- tokenizes a sum of two numbers passes; 6 tests green` | refactor: none
test-after | shipped-contract link, leaf-shape, move-name, GREEN-example, priority and blank-line tests | cover kind-whole-first-green.md unchanged
3 | loop-text first-green and fix-in-place row `A whole first green, the kind references/kinds.md lists for the first test of a new unit, is exempt from this check` | red: `0 !== 1` / `# fail 1` | green: step 7, after "Word Wrap is the classic illustration of this impasse.", the exemption sentence up to "is exempt from this check." | refactor: none
4 | loop-text row `with no hand-back and no deviation clause` | red: `0 !== 1` / `# fail 1` | green: the sentence continues ": take it as its leaf says, with no hand-back and no deviation clause." | refactor: none
5 | loop-text row `fix that detail in place once` | red: `0 !== 1` / `# fail 1` | green: undo paragraph, before "When the change broke a test", "When a change made under Obvious Implementation is red for one plain, small wrong detail, such as an off-by-one or a wrong sign, fix that detail in place once and run the same tests again." | refactor: none
6 | loop-text row `the fix is the retry of that change, not a new candidate` | red: `0 !== 1` / `# fail 1` | green: the sentence continues ": the fix is the retry of that change, not a new candidate" | refactor: none
7 | loop-text row `the next-candidate try below is still unused` | red: `0 !== 1` / `# fail 1` | green: the sentence continues ", so the next-candidate try below is still unused, and the GREEN line names the move that change makes." | refactor: none
8 | loop-text row `A second unexpected red, or a cause that is not plain, undoes the change` | red: `0 !== 1` / `# fail 1` | green: "A second unexpected red, or a cause that is not plain, undoes the change, and the next candidate is the one step 3 names." (the plan's "is Fake It, as step 3 says" no longer matches step 3 after the 34-01 fix round) | refactor: none
9 | loop-text 'tddux-green fixes one wrong detail before the next-candidate try, and exempts a whole first green at the end of step 7' | red (seeded: the exemption sentence moved in front of "Word Wrap is the classic illustration", then moved back with the Edit tool): positions `[23924, 23738, 23979]` not ascending / `# fail 1` | green: seed removed, text as cycles 3 to 8 left it | refactor: none
test-after | loop-text 'tddux-red, tddux-green and green-done.md share the hand-over phrases ...' | counts unchanged, no hand-over phrase repeated
test-after | loop-text 'green-done.md says when step 7(b) takes ... neither says "impasse route"' | unchanged
10 | check-hygiene.test 'the checked-out tree holds at least the floor of files in each scan set' (pin 206/203) | red: actual `{ wide: 204, verbatim: 201 }` / `# fail 1` | green: `scopeFloor` raised to `{ wide: 206, verbatim: 203 }`, the counts the CLI prints with the two new leaves | refactor: none

Task 1 verify:
- `node --test --test-reporter=dot tools/evals/loop-text.test.ts tools/evals/leaf-read-text.test.ts tools/evals/shipped-contract.test.ts`: exit 0, 268 tests, no failure
- `node --test .claude/skills/tddux-refactor-workspace/tools/check-hygiene.test.ts`: exit 0, 19 tests, no failure
- check-hygiene.ts: `SUMMARY: hygiene GREEN -- ASCII + work-email (206 files) + no-verbatim (203 files) all clean` (BASE+2 each)
- check-provenance.ts: `[OK] no planning notes in 202 files` (BASE+2); check-citations.ts: `[OK] no citations in 202 files` (BASE+2)
- check-red-references.ts (new leaves staged): `SUMMARY: RED-REFS GREEN -- ...` (roster 120, unchanged)
- check-rgr-routing.ts: RGR-ROUTING GREEN, 229 rows (BASE 229), `[PASS] [cls-01] hand-back -- tddux-green -- hands back to [tddux-red]`
- check-loop-table.ts: the BASE line, 149 states
- check-skills.ts: `check-skills: OK - 4 skills, 9 example lines, 6 grader definitions` (BASE)
- tsc tools/evals: exit 0; tsc refactor workspace (tsconfig.tools.json): exit 0
- Acceptance: `fix that detail in place once` 1; `is exempt from this check` 1; hand-back lines in SKILL.md 3; none in references (exit 1); `already hit an impasse once` 1; SKILL.md 324 lines

Commit: dad801a1.

### Task 2

1 | shipped-contract 'kinds.md lists exactly these kinds, in alphabetical order' (expects `Condition edit`) | red: `- 'Condition edit'` missing / `# fail 1` | green: kinds.md Condition edit row (`condition edit`) and kind-condition-edit.md, its move holding the in-place edit and the No unasked behavior pointer only; example `GREEN: condition edit -- gives members free shipping on any order passes; 7 tests green` | refactor: none
2 | shipped-contract 'kinds.md lists exactly these kinds, in alphabetical order' (expects `Reuse`) | red: `- 'Reuse'` missing / `# fail 1` | green: kinds.md Reuse row (`reuse`) and kind-reuse.md without the precedence sentence; example `GREEN: reuse -- formats the invoice date in the customer locale passes; 9 tests green` | refactor: none
test-after | shipped-contract link, leaf-shape, move-name, GREEN-example, priority and blank-line tests | cover both leaves unchanged
3 | shipped-contract 'the reuse leaf puts calling the code that owns the behavior before any transformation' | red: `0 !== 1` / `# fail 1` | green: The move gains "When code that already owns the behavior exists, calling it comes before any transformation, even one whose change would make the code handle more cases: writing the behavior again duplicates the code that owns it." | refactor: none
4 | shipped-contract 'the condition-edit leaf sends a closed design through the open check' | red: `[false, false]` for `[true, true]` / `# fail 1` | green: The move gains "When passing the test would need a new branch beside the existing ones, or a restructure of the conditional, the code is not open to the change: step 4's open check and the not-open paragraph of "Doing the step" take it from there." | refactor: none
5 | check-hygiene.test floor pin 208/205 | red: actual `{ wide: 206, verbatim: 203 }` / `# fail 1` | green: `scopeFloor` raised to `{ wide: 208, verbatim: 205 }` | refactor: none

Task 2 verify:
- `node --test --test-reporter=dot tools/evals/shipped-contract.test.ts tools/evals/loop-text.test.ts`: exit 0, no failure
- `node --test .claude/skills/tddux-refactor-workspace/tools/check-hygiene.test.ts`: exit 0, 19 tests
- check-hygiene.ts: `SUMMARY: hygiene GREEN -- ASCII + work-email (208 files) + no-verbatim (205 files) all clean` (Task 1 + 2)
- check-provenance.ts: `[OK] no planning notes in 204 files`; check-citations.ts: `[OK] no citations in 204 files` (Task 1 + 2)
- check-red-references.ts (leaves staged): RED-REFS GREEN, roster 120
- check-rgr-routing.ts: RGR-ROUTING GREEN, 229 rows, tddux-green hand-back row unchanged
- check-skills.ts: `check-skills: OK - 4 skills, 9 example lines, 6 grader definitions`
- tsc tools/evals: exit 0; tsc refactor workspace: exit 0
- Acceptance: `seam-order.md` in references exit 1; `open check` in condition-edit 1; `before\s+any\s+transformation` in reuse 1; kinds.md table lines 7; no hand-off phrase in references (exit 1)

Commit: 8a8f3c5b.

### Task 3

1 | shipped-contract 'kinds.md lists exactly these kinds, in alphabetical order' (expects `No green to choose`) | red: `- 'No green to choose'` missing / `# fail 1` | green: kinds.md No green to choose row (move cell "none: no GREEN line") and kind-no-green-to-choose.md, its move without the no-GREEN-line and PIN-line sentences | refactor: none
2 | shipped-contract 'kinds.md lists exactly these kinds, in alphabetical order' (expects `Outside ruling`) | red: `- 'Outside ruling'` missing / `# fail 1` | green: kinds.md Outside ruling row (move cell "the move taken") and kind-outside-ruling.md, its move without the never-loosen and departure sentences; example `GREEN: if -> while -- totals every line of a split invoice passes; 12 tests green` | refactor: none
3 | shipped-contract 'kinds.md lists exactly these kinds, in alphabetical order' (expects `Two moves`) | red: `- 'Two moves'` missing / `# fail 1` | green: kinds.md Two moves row (`` `<move> + <move>` ``) and kind-two-moves.md; example `GREEN: condition edit + statement -> statements -- charges the late fee and records it in the ledger passes; 11 tests green` | refactor: none
test-after | shipped-contract link, leaf-shape, move-name, GREEN-example, priority and blank-line tests | cover the three leaves unchanged
4 | loop-text 'green-done.md names a two-moves green with both moves and keeps the combined-change rule' | red: counts `[0, 1, 1]` for `[1, 1, 1]` / `# fail 1` | green: green-done.md bullet after the combined-change bullet: "A green of the two-moves kind makes two edits one at a time with a run between and names both, in the order made, as `<move> + <move>`, each a transformation or a kind's move name. A single change that applies two transformations still names one, as the bullet above says." (rewrapped once so the acceptance grep's fixed string sits on one line) | refactor: none
test-after | the second half of the same test | the combined-change pins count 1 in tddux-green and green-done.md, unchanged
5 | shipped-contract 'the outside-ruling leaf keeps the passing tests and names the ruling before the GREEN line' | red: `[false, false]` for `[true, true]` / `# fail 1` | green: The move gains "Never edit, skip or loosen a test to fit the ruling. Write one sentence before the GREEN line that names the ruling you departed from and the tests that outrank it." (first written "Before the GREEN line, write ...", which the case-sensitive check rejected; reworded, not the test) | refactor: none
6 | shipped-contract 'the no-green-to-choose leaf adds no route: it stops and leaves the PIN line to the red step' | red: `[false, false, 0]` for `[true, true, 0]` / `# fail 1` | green: The move says "Make no production edit and write no GREEN line" and "Say in the stop sentence that the test pins behavior the code already has and that its PIN line is the red step's to write."; When it applies gains "and writes the PIN line itself" | refactor: none
7 | shipped-contract "every GREEN example line in a kind leaf passes the doing green-line grader and names the leaf's move", widened: the two-moves example must join a kind move and a listed transformation | red (seeded: the example's move set to `if -> while + statement -> statements`, then put back with the Edit tool): `kind-two-moves.md: "if -> while + statement -> statements" is not the row's move` / `# fail 1` | green: seed removed, example `condition edit + statement -> statements` | refactor: none
8 | the same test, widened: a row whose move cell starts with "none" shows no GREEN example | red (seeded: a `text` fence with `GREEN: reuse -- seeded line passes; 3 tests green` added to kind-no-green-to-choose.md, then removed with the Edit tool): `kind-no-green-to-choose.md: a GREEN example line for a kind with no GREEN line` / `# fail 1` | green: seed removed | refactor: none
9 | check-hygiene.test floor pin 211/208 | red: actual `{ wide: 208, verbatim: 205 }` / `# fail 1` | green: `scopeFloor` raised to `{ wide: 211, verbatim: 208 }` | refactor: none

Task 3 verify:
- `node --test --test-reporter=dot tools/evals/loop-text.test.ts tools/evals/shipped-contract.test.ts tools/evals/leaf-read-text.test.ts`: exit 0, 273 tests, no failure
- `node --test .claude/skills/tddux-refactor-workspace/tools/check-hygiene.test.ts`: exit 0, 19 tests
- check-hygiene.ts: `SUMMARY: hygiene GREEN -- ASCII + work-email (211 files) + no-verbatim (208 files) all clean` (BASE+7 each)
- check-provenance.ts: `[OK] no planning notes in 207 files` (BASE+7); check-citations.ts: `[OK] no citations in 207 files` (BASE+7)
- check-red-references.ts (leaves staged): RED-REFS GREEN, roster 120
- check-rgr-routing.ts: RGR-ROUTING GREEN, 229 rows (BASE 229), tddux-green hand-back row unchanged
- check-loop-table.ts: the BASE line, 149 states
- check-skills.ts: `check-skills: OK - 4 skills, 9 example lines, 6 grader definitions` (BASE)
- tsc tools/evals: exit 0; tsc refactor workspace: exit 0
- Commit: 020f500c.
- Acceptance: kinds.md table lines 10; `names both, in the order made, as` 1; `When one change applies two transformations` 1; `GREEN: <move> --` in references exit 1; hand-back lines in SKILL.md 3; none in references (exit 1); SKILL.md 324 lines

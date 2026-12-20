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

## Fix round

Fixes from 34-03-INSTRUCTION-REVIEW.md (status triaged), base 8d591038, with D-22 (34-CONTEXT.md) and the oracle
rows S3, B2, T3, F1 and F2 of 34-ORACLE-REVIEW.md. Each new or replaced pin ran red on the old text first; a strategy
or sentence row's red is `0 !== 1` / `# fail 1`, a leaf-rule row's red is `0 !== 1` (absent from its section), a
leaf-absent row's red is a count above 0. "test-after" marks a pin that moved onto leaf text already present. New
leaf pins go to two tables in shipped-contract.test.ts, `leafRules` (leaf, section, pattern, once) and `leafAbsent`
(leaf, pattern, none), not to new per-leaf tests (D2).

### Root cause S (S1-S3), commit 0884734e

F1 | loop-text strategy row `When step 4 takes a change kind, skip steps 5 to 7: ...` (replaces `When step 4 takes a kind, skip ...`) | red: `0 !== 1` | green: step 4's skip applies to change kinds (S1) | refactor: none
F2 | loop-text strategy row `This rule holds for the change kinds there (condition edit, error path, reuse and whole first green); the index's other rows are situations` (new) | red: `0 !== 1` | green: step 4 scopes the cue rule (S1) | refactor: none
F3 | loop-text strategy rows `An outside ruling limits which candidates steps 3 to 7 list and rank` and `It skips no step; write the sentence its leaf gives before the GREEN line, and the deviation clause follows steps 6 and 7(b) as usual` (new) | red: `0 !== 1` each | green: step 4's outside-ruling sentence (S1) | refactor: none
F4 | loop-text strategy row `A change kind from references/kinds.md is a behavior change ...; the index's other rows are situations` (new) | red: `0 !== 1` | green: "Transformations vs refactorings" scope line (S1) | refactor: none
F5 | loop-text first-green row `red for one plain wrong detail, open references/kind-fix-in-place.md with the Read tool` (new; replaces the rows `the fix is the retry of that change, not a new candidate`, `the next-candidate try below is still unused`, `A second unexpected red, or a cause that is not plain, undoes the change`) | red: `0 !== 1` | green: the undo paragraph keeps the trigger and points at the leaf (S2) | refactor: none
F6 | loop-text 'tddux-green leaves the fix-in-place procedure to its leaf' (new) | red: count 3 for 0 / `# fail 1` | green: the retry wording leaves SKILL.md (S2) | refactor: none
F7 | loop-text first-green row `a pin or a false green, which the tddux-red skill owns; references/kind-no-green-to-choose.md says what the stop sentence names` (new) | red: `0 !== 1` | green: the stop list points at the leaf (S2) | refactor: none
F8 | shipped-contract 'kinds.md names the four situations apart from the change kinds, and the inherited move cells share one wording' (new) | red: `[0, 'the move it completes', 'the move taken']` for `[1, 'the move taken', 'the move taken (not classified at step 4)']` / `# fail 1` | green: kinds.md scope sentence and the two move cells (S1) | refactor: none
F9 | shipped-contract leafRules `The step meets it ...` rows for kind-fix-in-place.md, kind-no-green-to-choose.md, kind-outside-ruling.md and kind-two-moves.md (When it applies) | red: `0 !== 1` each | green: each situation leaf says where the step meets it (S1) | refactor: none
F10 | shipped-contract leafRules kind-fix-in-place.md `take the next candidate step 3 names.` and leafAbsent `Fake It's constant` | red: `0 !== 1` and count 1 for 0 | green: the leaf no longer restates part of step 3 (S2) | refactor: none
test-after | leafRules kind-fix-in-place.md The move: `Fix that detail in place once`, `The fix is the retry of that change, not a new candidate`, `A second unexpected red, or a cause you would have to investigate`; When it applies: `an off-by-one, a wrong sign, a misspelled name or a missing return` | the rules the S2 pins moved to, already in the leaf; the one detail list lives there
F11 | shipped-contract 'the outside-ruling leaf keeps the passing tests and names the ruling before the GREEN line' (edited in place: adds `for a person to settle` and `the ruling may come back as a new test`), leafRules `only where step 6 or 7(b) adds it` (The GREEN line), leafAbsent `tests win|stronger evidence` | red: `[true, true, false, false]` for all true / `# fail 1`; `0 !== 1`; count 2 for 0 | green: the conflict goes to a person, the clause follows steps 6 and 7(b), the book claim is gone (S3) | refactor: none

Dropped pins (each replaced above): `When step 4 takes a kind, skip steps 5 to 7 ...`, `the fix is the retry of that
change, not a new candidate`, `the next-candidate try below is still unused`, `A second unexpected red, or a cause that
is not plain, undoes the change` (all SKILL.md; the rules now live in the leaf, F5, F6, test-after rows).

### Root cause B (B1-B4), commit 3569d1f1

F12 | loop-text strategy row `take the transformation when the change makes the code compute a result for a class of input it computed none for before, and take the kind when the change routes the new input to a result the code already computes or raises the error the test expects` (replaces `take the transformation when an input no earlier test covered now gets a computed result, and the kind otherwise`) | red: `0 !== 1` | green: step 4's tie rule (B4) | refactor: none
F13 | shipped-contract leafRules kind-condition-edit.md The move: `step 4 classifies it as the transformation that names it`, `Only a restructure of the conditional, which done check 5 drops as structure-only, goes to step 4's open check` | red: `0 !== 1` each | green: a new branch is a transformation; only a restructure takes the open check (B1) | refactor: none
F14 | leafRules kind-condition-edit.md The move: `generalize instead of adding a clause`, `grows by one specific value per test`, `a judgment on how clear the code stays and how much evidence there is for the rule` | red: `0 !== 1` each | green: the generalize option and its sign, framed as judgment (B2) | refactor: none
F15 | leafRules kind-condition-edit.md Nearest neighbor: `A new branch beside the existing ones is a transformation, such as `unconditional -> if` or `case``, `ends in the error the test expects is an error path, even when it widens an existing guard` | red: `0 !== 1` each | green: B1's neighbor and B3 (error path wins) | refactor: none
F16 | leafAbsent kind-condition-edit.md `(?<!not-)\bopen\b(?!\s+check)|needs\s+its\s+own\s+test` | red: count above 0 | green: the in-place edit is no longer called "open", and "needs its own test" is gone (B1, B2) | refactor: none
test-after | shipped-contract 'the condition-edit leaf sends a closed design through the open check' | `open check` and `not-open paragraph` still in The move

Dropped pin: the old tie-rule row (F12 replaces it).

### Root cause T (T1-T6), commit 2ccd6080

F17 | shipped-contract leafRules kind-two-moves.md When it applies: `two separate edits in different functions or modules`, `Edits inside one function are one change and name one transformation` | red: `0 !== 1` each | green: when two edits are two moves (T2) | refactor: none
F18 | leafRules kind-two-moves.md The move: `When the edits are mechanical and the compiler leads, make them one at a time`, `step 3's retry`, `once that smaller test passes, the set-aside test comes back and is made green` | red: `0 !== 1` each | green: oracle T3 directives (compiler-led stepping only, the set-aside test returns, the surprise red points to step 3's retry) | refactor: none
F19 | leafRules kind-two-moves.md The move: `The red run after the first edit is expected and is not the undo paragraph's red`, `a run that turns an earlier test red undoes both edits` | red: `0 !== 1` each | green: T1 | refactor: none
F20 | leafRules kind-two-moves.md The move: `the hand-back step 7(a) describes, as for an impasse`; leafAbsent `runner leads|step 7(a)'s hand-back` | red: `0 !== 1`; count 2 for 0 | green: T4 wording; runner-led stepping dropped (T3) | refactor: none
F21 | loop-text 'tddux-green and green-done.md each say a combined change names the lower-priority transformation, and green-done.md names a two-moves green once' (the 300-311 test folded into it; adds a ` + ` count of 1 and a count of 0 for `makes two edits one at a time|still names one, as the bullet above says`) | red: `[1, 1, 1, 2, 2]` for `[1, 1, 1, 1, 0]` / `# fail 1` | green: green-done.md's two-moves bullet holds the form only; the move-slot bullet drops its ` + ` clause (T5) | refactor: none
F22 | shipped-contract "every GREEN example line in a kind leaf passes ..." with `pairFits` accepting any two known names | red (seeded: the two-moves example set to `if -> while + statement -> statements` under the old `pairFits`): `kind-two-moves.md: "if -> while + statement -> statements" is not the row's move` / `# fail 1` | green: `pairFits` = two parts, each known; a second seed `guard clause + statement -> statements` still fails (`"guard clause + ..." is not the row's move`), so unknown names stay rejected; seed put back with the Edit tool to `condition edit + statement -> statements` (T6) | refactor: none

Dropped pins: loop-text `the two-moves form joins two names with ` + `` (F21's ` + ` count replaces it); the separate
test 'green-done.md names a two-moves green with both moves and keeps the combined-change rule' (folded into F21).

### Root cause W (W1-W4) and D-22, commit a9eabeb9

F23 | loop-text first-green row `is exempt from this check when taken under Obvious Implementation: open references/kind-whole-first-green.md with the Read tool` (new; drops the row `with no hand-back and no deviation clause`) | red: `0 !== 1` | green: step 7 keeps the exemption with D-22's condition and a pointer (W3) | refactor: none
F24 | shipped-contract leafRules kind-whole-first-green.md: `this is Obvious Implementation applied to a first test` (When it applies), `Taken under that confidence, this green is exempt from step 7's impasse check`, `code that returns a fixed answer for the test's case is Fake It`, `Shrink a first test only when it is too big to get green quickly` (The move) | red: `0 !== 1` each | green: the D-22 rewrite (W1) | refactor: none
test-after | leafRules kind-whole-first-green.md The move `takes no hand-back and no deviation clause` | the consequence the W3 pin moved to
F25 | leafAbsent kind-whole-first-green.md `no hard-coded result passes|no smaller first test|Try Fake It first|counts as having` and kinds.md `no hard-coded result passes|no smaller first test` | red: count above 0 each | green: the cue and move drop the no-constant gate, the smaller-first-test gate, Fake-It-first and D-16's sentence (W1) | refactor: none
F26 | shipped-contract doneCheckPhrases row `code a whole first green writes for the new unit, including a module for each layer the test crosses` and leafRules kind-whole-first-green.md `create a module for each layer the test crosses, as long as nothing is injected or passed in` | red: holders `[]` for `[green-done.md]`; `0 !== 1` | green: done check 5 sentence before "A collaborator or seam is never exempt" and the leaf's matching sentence (W2) | refactor: none
F27 | leafRules kind-whole-first-green.md The GREEN line `passes; 1 tests green` | red: `0 !== 1` | green: the example counts 1 test (W4) | refactor: none
test-after | shipped-contract leaf-shape test | the leaf's Recognize by line equals the new kinds.md cue

Dropped pin: `with no hand-back and no deviation clause` in SKILL.md (moved to the leaf, test-after row above).

### Fix in place and no green (F1, F2), commit 83380a8e

F28 | shipped-contract leafRules kind-fix-in-place.md The move: `The one retry is a judgment call, not a right earned by naming the cause`, `feeling sure of the fix right after a miss is itself a warning sign`, `take smaller steps from the start` | red: `0 !== 1` each | green: oracle F1 directives | refactor: none
F29 | leafRules kind-no-green-to-choose.md The move: `First find out why the test passes`, `When the code already has the behavior the test checks, the test is a pin`, `When the test does not check what it is meant to check, it is a false green`, `a defect put in for a moment, to see the test fail, and taken out before the stop is allowed`; leafAbsent `Never change the code to make the test fail|meant to drive new behavior that passes anyway` | red: `0 !== 1` each; count 2 for 0 | green: oracle F2 directives and Claude's ruling on the temporary defect | refactor: none
test-after | shipped-contract 'the no-green-to-choose leaf adds no route ...' | `no GREEN line`, `PIN line`, no hand-off phrase

### Other fixes (O1-O6), commit df786aa2

F30 | loop-text strategy row `Take Obvious Implementation when you know the code this one test's case needs, not the whole algorithm, and it is quick to type` (replaces `... the code this one test needs and it is quick to type`) | red: `0 !== 1` | green: O1, first half | refactor: none
F31 | loop-text strategy row `When done checks 2 to 4 drop every listed candidate, list the candidates of step 3's next strategy, Fake It's and then Triangulate's, before any stop` (new) | red: `0 !== 1` | green: O1, second half, in step 4 after the done-check drop | refactor: none
F32 | loop-text strategy row `Fake It's constant, named from the list as step 4 would name it, is the next candidate ...` (replaces `Fake It's constant is the next candidate ...`) | red: `0 !== 1` | green: O6 | refactor: none
F33 | loop-text 'tddux-green and green-done.md treat a kind as a move of its own ...' row `or the kind from references/kinds.md (steps 2 to 7; a kind is chosen at step 4)` (replaces `... (steps 2 to 7)`) | red: `# fail 1` (count 0) | green: O5 | refactor: none
F34 | shipped-contract leafRules kind-reuse.md When it applies: `A language operator is never reuse`, `a standard-library or dependency call is reuse only when it owns the whole behavior the test asks for` | red: `0 !== 1` each | green: O3 (Claude's ruling, 2026-12-15) | refactor: none
F35 | leafRules kind-reuse.md The move `a new dependency changes the project beyond the green step, as "Doing the step" says of installs` | red: `0 !== 1` | green: O4 | refactor: none
F36 | shipped-contract 'the worked example applies its transformations in list order' (new) | red: `[1, 2, 6, 4, 9, 10, 13]` for `[1, 2, 4, 6, 9, 10, 13]` / `# fail 1` | green: the Fibonacci example's step 2 takes `return n` (`constant -> scalar` #4), step 3 `of(2)` takes the split (`unconditional -> if` #6), later steps renumbered, the intro says "through step 4" and "steps 5 and 6" (O2) | refactor: none

Dropped pins (each replaced above): the old Obvious Implementation row, the old Fake It's constant row, the old
`(steps 2 to 7)` count.

style | commit 043a7976: SKILL.md rewrap of the lines the round lengthened; no pin changes (every pin matches across
line breaks), tests pass.

### Walks through the fixed text

walk | `add(2, 3) === 5` as a first test (only the stand-in) | step 3: Obvious Implementation (the code this test's case needs is `return a + b`, quick) | listed: `return a + b`; `return 5` is a hard-coded result, not listed | step 4: `constant -> scalar` (replacing the stand-in names the lower-priority transformation the change needs); no change kind: the whole-first-green cue needs several layers or modules at once and its Nearest neighbor names this very case; `+` is a language operator, never reuse (O3) | steps 5-7: `constant -> scalar`, no overlay, no impasse | step 8: done checks pass | `GREEN: constant -> scalar -- ...; 1 tests green` | unsure instead: Fake It lists `return 5`, named `nil -> constant`
walk | Fibonacci `of(0)` | step 3: Obvious Implementation, the code this case needs, not the whole algorithm: `return 0` (a base case the request gives, so the rule, not a hard-coded result) | step 4: `nil -> constant`; no change kind | steps 5-7: no overlay, no impasse | step 8: pass | GREEN `nil -> constant` | had a model listed the loop, done check 4 drops it (a branch no test takes) and step 4 now lists Fake It's candidates before any stop (O1), which gives `return 0` again
walk | Fibonacci `of(1)` | step 3: Obvious Implementation | listed: `return n`, and the split `if (n <= 1) return n; return 1` | step 4: `constant -> scalar` #4 and `unconditional -> if` #6; no change kind (no existing condition to edit) | step 5: #4, which passes `of(0)` and `of(1)` | GREEN `constant -> scalar` | the worked example's step 2 now agrees (O2)
walk | Fibonacci `of(2)` (red: `return n` gives 2) | step 3: Obvious Implementation does not fit: short of the whole algorithm the case's code is a constant on the other branch, which Obvious Implementation may not list; Fake It fits (the rule and the result 1 are known) | listed: the split with `return 1` on the `n > 1` branch, which check 3 allows (the branch keys on the base-case rule, not on the literal 2) | step 4: `unconditional -> if` #6; no change kind | steps 5-7: #6, no overlay, not low priority | step 8: check 3 allows the constant (Fake It), check 4 sees both branches taken | GREEN `unconditional -> if` | matches the example's new step 3; `of(3)` then drives the recursion or the loop as the example's step 4 says
walk | a test that needs a new `else if` beside an existing condition (code `if (age < 13) return 'child'; return 'adult';`, new test a 15-year-old is `'teen'`) | step 3: Obvious Implementation lists the new branch; when the cases are one more value of a clear rule, the generalization instead (the condition-edit leaf's judgment) | step 4: the condition-edit cue excludes a new branch beside the existing one, and its leaf says step 4 classifies it as the transformation that names it: `case` (adding an `else if` to an existing `if`) | step 5: `case` | step 7: `case` is low priority: inside tddux-red's loop, 7(a)'s hand-back for a simpler test; outside it, or on the second impasse or a spent budget, 7(b) takes `case` with the deviation clause | the route now fires; see the open item in the reply on a genuinely distinct case costing one hand-back round
walk | a two-moves green across two functions (late fee: one edit in `total()`, a companion edit in `Ledger.record`) | step 3: the only candidates that pass need both edits, in different functions, neither passing alone: the two-moves situation (its leaf says the step meets it at step 3) | step 4: each edit is classified on its own (`condition edit`, `statement -> statements`); the situation is no change kind, so no step is skipped | sure and quick: make both, then run; compiler-led: one at a time, the red after the first edit expected; an earlier test turning red undoes both; still red after both: step 3's retry | otherwise, inside the loop: the hand-back step 7(a) describes, as an impasse, and the set-aside test comes back once the smaller test passes; outside the loop or under 7(b)'s conditions: one at a time, a sentence naming the smaller test, no deviation clause | GREEN `condition edit + statement -> statements -- ...`

Fix round verify (worktree, after the last change):
- `node --test` loop-text.test.ts: exit 0, 171 pass; shipped-contract.test.ts: exit 0, 129 pass; leaf-read-text.test.ts: exit 0, 29 pass; check-hygiene.test.ts: exit 0, 19 pass
- check-hygiene.ts: `SUMMARY: hygiene GREEN -- ASCII + work-email (211 files) + no-verbatim (208 files) all clean` (no new file; floor unchanged)
- check-provenance.ts: `[OK] no planning notes in 207 files`; check-citations.ts: `[OK] no citations in 207 files`
- check-red-references.ts: RED-REFS GREEN (121 lines); check-rgr-routing.ts: RGR-ROUTING GREEN, 229 rows, `[PASS] [cls-01] hand-back -- tddux-green -- hands back to [tddux-red]`; check-loop-table.ts: the BASE line, 149 states
- check-skills.ts: `check-skills: OK - 4 skills, 9 example lines, 6 grader definitions`
- tsc -p tools/evals/tsconfig.json: exit 0
- Acceptance: `is exempt from this check` 1; `fix that detail in place once` 1; `names both, in the order made, as` 1; `When one change applies two transformations` 1; SKILL.md 332 lines (under 500)

## Oracle round-2 fix batch

Claude's round-2 rulings in 34-ORACLE-REVIEW.md (kind-condition-edit.md and kind-reuse.md on 99-bottles-2e-js,
kind-two-moves.md on tdd-by-example). All eight pins were added to the shipped-contract leafRules table first and
failed together on the base text (`0 !== 1` each; `pass 129`, `fail 8`), then passed after the edits (`pass 137`,
`fail 0`). Leaves and pins in commit a2b18251.

F37 | leafRules kind-condition-edit.md The move `A separate branch is the choice when fitting the new case into the existing condition would make the code less clear and the shared rule is not yet clear` | red: `0 !== 1` | green: ruling (a), added to the judgment sentence, which now also lists the separate branch among the options | refactor: none
F38 | leafRules kind-condition-edit.md The move `That branch, like any new branch beside the existing ones, is not this kind` | red: `0 !== 1` | green: ruling (a), the classifying sentence now points at the chosen branch; the pinned `step 4 classifies it as the transformation that names it` stays, count 1 | refactor: the paragraph reflowed (a stray line break removed)
F39 | leafRules kind-condition-edit.md The move `Prepare the code first when step 4's open check finds it closed to the change` | red: `0 !== 1` | green: ruling (b); worded "closed to the change" so the leafAbsent pin on a bare "open" keeps holding and the in-place edit is never called open | refactor: none
F40 | leafRules kind-two-moves.md When it applies `A test that needs three or more separate edits is too big for one green and takes the too-big branch` | red: `0 !== 1` | green: ruling (1), the kind stays at two edits | refactor: none
F41 | leafRules kind-two-moves.md The move `a smaller test that covers the failing part of the set-aside test` | red: `0 !== 1` | green: directive (2) as written, in the hand-back sentence | refactor: none
F42 | leafRules kind-two-moves.md The move `the smaller test that would have split them and why the larger test was too big` | red: `0 !== 1` | green: the ambiguity ruling, one clause on the naming sentence | refactor: none
F43 | leafRules kind-reuse.md When it applies `For project code as for library and dependency calls, a change that calls existing code for part of the result while new code combines the parts` | red: `0 !== 1` | green: ruling, replaces the library-only `a call that does part of it ... is part of a transformation` clause | refactor: none
F44 | leafRules kind-reuse.md When it applies `is the transformation the new code makes; the call is how that transformation avoids duplicating the code that owns that part` | red: `0 !== 1` | green: same ruling; the pinned `a standard-library or dependency call is reuse only when it owns the whole behavior the test asks for` stays as the reuse side, count 1 | refactor: none

No pin replaced or dropped.

Verify (worktree, after the last change):
- `node --test` shipped-contract.test.ts: exit 0, 137 pass; loop-text.test.ts: exit 0, 171 pass; leaf-read-text.test.ts: exit 0, 29 pass
- check-hygiene.ts: `SUMMARY: hygiene GREEN -- ASCII + work-email (211 files) + no-verbatim (208 files) all clean`
- check-rgr-routing.ts: `SUMMARY: RGR-ROUTING GREEN -- 13 corpus cases exhaustive and at-most-one over 3 step-1 procedures, ...`
- tsc -p tools/evals/tsconfig.json: exit 0

## Orchestrator follow-up: three or more edits outside the loop

The batch left a test that needs three or more edits with no path outside the loop (its too-big branch only knew two
edits). Claude's ruling, 2026-12-15: outside the loop such a test gets no edit and the step stops, naming the smaller
test that would split it and why it is too big; the one-at-a-time path stays for exactly two edits, so the
move-plus-move form is unchanged.

| Pin | Test | Red run | Change | Green run |
| --- | --- | --- | --- | --- |
| F45 | leafRules: kind-two-moves.md The move states "A test that needs three or more edits gets no edit outside the loop: stop, naming the smaller test that would split it and why it is too big" once | shipped-contract.test.ts: pass 137, fail 1 | one sentence after the two-edit outside-loop path | pass 138, fail 0 |

Verify: loop-text 171 pass, leaf-read-text 29 pass, hygiene GREEN (211/208), RGR-ROUTING GREEN, tsc exit 0, ASCII clean.

## Orchestrator follow-up: beck-blog two-moves directives

Claude's ruling, 2026-12-15 (34-ORACLE-REVIEW.md, beck-blog row): apply directives 1 and 2; directive 3 needs no
change, since the leaf states a rule, not a claim about a source.

| Pin | Test | Red run | Change | Green run |
| --- | --- | --- | --- | --- |
| F46 | leafRules: two-moves The move, "When a structure-only change would make the behavior change a single edit, that preparation comes first" once | shipped-contract: pass 138, fail 2 | one sentence opening the too-big branch | pass 140, fail 0 |
| F47 | leafRules: two-moves The move, "tddux-red may instead back up and choose a different order of tests" once | (same run) | one clause after the set-aside test returns | (same run) |

Verify: loop-text 171, leaf-read-text 29, hygiene GREEN, RGR-ROUTING GREEN, provenance and citations OK (207), ASCII clean.

## Round-2 instruction review

Findings and rulings: 34-03-INSTRUCTION-REVIEW.md, "Round 2". One red run for the whole batch, then the leaf edits.

| Pin | Test | Red run | Change | Green run |
| --- | --- | --- | --- | --- |
| F48 | leafRules condition-edit: "take it instead, name it by its transformation, and steps 5 to 7 apply to it" (replaces "step 4 classifies it ...") | shipped-contract: pass 132, fail 11 | That-branch sentence | pass 143, fail 0 |
| F49 | leafRules condition-edit: "Code that step 4's open check finds closed to the change never reaches this leaf" (replaces F39) | (same run) | open-check sentence | (same run) |
| F50 | leafRules two-moves When it applies: "... too big for one step and takes the too-big branch" (replaces F40) | (same run) | one word | (same run) |
| F51 | leafRules two-moves: "Otherwise, and always for a test that needs three or more edits, the test is too big for one step" | (same run) | branch label | (same run) |
| F52 | leafRules two-moves: "the hand-back names the failing part of the test" and "a smaller test that covers that part" (replace F41) | (same run) | hand-back sentence | (same run) |
| F53 | leafRules two-moves: "Backing up ... is the other way out; it is a person's choice, not a route of the loop" (replaces F47) | (same run) | reorder sentence | (same run) |
| F54 | leafRules two-moves: three-or-more stop "outside the loop or when the conditions of step 7(b) hold" (replaces F45) | (same run) | stop sentence | (same run) |
| F55 | leafAbsent: condition-edit no "or prepare the code first" / "step 4 classifies it"; two-moves no "may instead back up" / "too big for one green"; kinds.md no "needs two separate edits to pass" | (same run) | cue in kinds.md and the leaf | (same run) |

Verify: loop-text 171, leaf-read-text 29, check-skills 127, hygiene GREEN, RGR-ROUTING GREEN, LOOP-TABLE GREEN, provenance OK, tsc 0, ASCII clean.

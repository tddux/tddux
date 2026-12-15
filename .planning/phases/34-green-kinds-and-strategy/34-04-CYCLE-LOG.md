# 34-04 cycle log

BASE: 69851bed (after 34-03, its oracle reviews, its instruction review, both fix rounds and round 2). Precondition
held: 34-03-INSTRUCTION-REVIEW.md has a "Fix round result" section, and 34-ORACLE-REVIEW.md records a pass for each
34-03 leaf (condition edit, fix in place, no green to choose, outside ruling by the D-19 route, reuse, two moves, whole
first green).

## Baselines at BASE

1. `node .claude/skills/tddux-red-workspace/tools/check-rgr-routing.ts`:
   `SUMMARY: RGR-ROUTING GREEN -- 13 corpus cases exhaustive and at-most-one over 3 step-1 procedures, no bare catch-all terminal, no test-state key in any of 11 surfaces, in any intro paragraph, or in any of 3 step-1 lead-ins, citations resolve, descriptions within the 1536-char cap and single-axis`;
   rows: 229 (`[PASS]`/`[FAIL]` lines); tddux-green hand-back row:
   `[PASS] [cls-01] hand-back -- tddux-green -- hands back to [tddux-red]`
2. `node .claude/skills/tddux-red-workspace/tools/loop-table/check-loop-table.ts`:
   `SUMMARY: LOOP-TABLE GREEN -- 149 states reachable from one test's red, with no other test set aside or with one, no cycle, no dead end, no second set-aside, every edge used; test-list growth is outside the model`
3. `node tools/evals/check-skills.ts`: `check-skills: OK - 4 skills, 9 example lines, 6 grader definitions`;
   `node tools/evals/check-provenance.ts`: `[OK] no planning notes in 207 files`;
   `node tools/evals/check-citations.ts`: `[OK] no citations in 207 files`
4. `node .claude/skills/tddux-red-workspace/tools/check-red-references.ts`: `SUMMARY: RED-REFS GREEN -- 10/10 tddux-red surfaces authored (...) book-citation honesty gate holds`
5. `node .claude/skills/tddux-refactor-workspace/tools/check-hygiene.ts`:
   `SUMMARY: hygiene GREEN -- ASCII + work-email (211 files) + no-verbatim (208 files) all clean`;
   `27:export const scopeFloor: HygieneCounts = { wide: 211, verbatim: 208 };`
6. `rg -c '' plugins/tddux/skills/tddux-green/SKILL.md`: `332`
7. `rg -c -i -U 'hands?\s+(it\s+)?back\s+to\s+[`*_\[]*tddux-' plugins/tddux/skills/tddux-green`:
   `plugins/tddux/skills/tddux-green\SKILL.md:3`
8. `node tools/evals/check-names.ts`: `check-names: OK (3819 files)`

## Cycles

Format: `<n> | <test> | red: <summary> / <failure line> | green: <change> | refactor: <name or none>`, and
`test-after | <test> | <behavior it pins>`. Every red run is `node --test --test-reporter=tap <file>` narrowed by
`--test-name-pattern`; its TAP line is `# fail 1`.

### Task 1: the mechanism kind

1 | shipped-contract 'kinds.md lists exactly these kinds, in alphabetical order' gains `Mechanism` | red: pass 0, fail 1 / `not ok 1 - kinds.md lists exactly these kinds, in alphabetical order` | green: Mechanism row in kinds.md and kind-mechanism.md | refactor: none
2 | shipped-contract 'exactly the kinds that rest on field use carry the field-use line, once each' (shipped Markdown holding "rests on field use" is exactly kind-mechanism.md; the full line once in the file and once in `## When it applies`) | red: pass 0, fail 1 / `not ok 1 - exactly the kinds that rest on field use carry the field-use line, once each` | green: kind-mechanism.md ends its When section with the field-use line | refactor: none
test-after | shipped-contract "tddux-green's step 4 names as change kinds exactly the kinds with a move name of their own, in index order" | step 4's change-kind list equals the named moves read from kinds.md; passed on BASE text (4 kinds), then went red once the Mechanism row existed: pass 0, fail 1 / `not ok 1 - tddux-green's step 4 names as change kinds exactly the kinds with a move name of their own, in index order`; green: SKILL.md step 4 lists `mechanism`. loop-text's literal pin of the list became `\([^)]*\)` in the same commit, since this test now holds the list
3 | check-hygiene.test 'the floor equals the files the checked-out tree holds in each scan set' (replaces the literal `deepEqual(scopeFloor, {...})` and the `>=` assertion, D4) | red (after the leaf): pass 0, fail 1 / `not ok 1 - the floor equals the files the checked-out tree holds in each scan set` (wide 212 vs 211, verbatim 209 vs 208) | green: `scopeFloor` 212/209 | refactor: none

Verify: shipped-contract pass 145 fail 0; loop-text 171/0; leaf-read-text 29/0; check-hygiene.test 19/0; hygiene GREEN
212/209; provenance and citations 208 files (BASE+1); check-skills OK unchanged; RED-REFS GREEN; RGR-ROUTING GREEN,
229 rows; tsc tools/evals 0 and refactor-workspace tools 0; `rg -l -F 'rests on field use' plugins/tddux` lists
kind-mechanism.md only; the stub-word scan exits 1.

### Task 2: the data and bounded-loop kinds

4 | kinds list gains `Bounded loop` | red: pass 0, fail 1 / `not ok 1 - kinds.md lists exactly these kinds, in alphabetical order` | green: Bounded loop row and kind-bounded-loop.md | refactor: none
5 | field-use set gains kind-bounded-loop.md | red: pass 0, fail 1 / `not ok 1 - exactly the kinds that rest on field use carry the field-use line, once each` | green: the leaf's When section ends with the field-use line | refactor: none
6 | leafRules rows for kind-bounded-loop.md `## The move`: the bound in the same green, and `The No unasked behavior check in green-done.md allows that bound` (D-18, a rule pin, not a label) | red: pass 0, fail 2 (one red run for both rows: the leaf did not exist) / `not ok 1 - kind-bounded-loop.md states in its The move section the rule /Write\\s+the\\s+loop...` | green: the leaf's move paragraph | refactor: none
test-after | change-kind list in step 4 (cycle from Task 1) | red again once the Bounded loop row existed: pass 0, fail 1 / `not ok 1 - tddux-green's step 4 names as change kinds exactly the kinds with a move name of their own, in index order`; green: SKILL.md step 4 lists `bounded loop`, then `data` with the Data row
7 | kinds list gains `Data` | red: pass 0, fail 1 / `not ok 1 - kinds.md lists exactly these kinds, in alphabetical order` | green: Data row and kind-data.md | refactor: none
8 | field-use set gains kind-data.md | red: pass 0, fail 1 / `not ok 1 - exactly the kinds that rest on field use carry the field-use line, once each` | green: the leaf's When section ends with the field-use line | refactor: none
9 | 'kinds.md gives exactly seven kinds a move name of their own' | red: pass 0, fail 1 / `not ok 1 - kinds.md gives exactly seven kinds a move name of their own` | green: the Data row (Bounded loop already in) | refactor: none
10 | leafRules rows for kind-data.md: `the spec gives the value in full` in When, `the No memorizing table check in green-done.md stops it` in The move (T-34-16) | red: pass 0, fail 2 (one run, leaf missing) / `not ok 1 - kind-data.md states in its When it applies section the rule /the\\s+spec\\s+gives\\s+the\\s+value\\s+in\\s+full/g once` | green: the leaf | refactor: none
11 | hygiene floor equals counts | red: pass 0, fail 1 / `not ok 1 - the floor equals the files the checked-out tree holds in each scan set` (214/211 vs 212/209) | green: `scopeFloor` 214/211 | refactor: none
test-after | doneCheckPhrases 'nor is the bound that a loop waiting on i/o or time gets in the same green lives only in the done checks of green-done.md' | the D-18 clause stays in green-done.md alone; passes with the new leaf

Verify: shipped-contract pass 150 fail 0; loop-text 171/0; leaf-read-text 29/0; check-hygiene.test 19/0; hygiene GREEN
214/211 (BASE+3); provenance and citations 210 files (BASE+3); check-skills OK unchanged; RED-REFS GREEN;
RGR-ROUTING GREEN 229 rows; LOOP-TABLE GREEN 149 unchanged; tsc 0; kinds.md table lines 13; field-use holders exactly
the three leaves; `No unasked behavior` in kind-bounded-loop.md 1; the check-4 clause scan over skills exits 1;
SKILL.md 332 lines.

### Task 3: README and CHANGELOG

Documentation, no new test. identity.test pass 54 fail 0; check-names OK (3823 files: BASE 3819 plus the three leaves
and this log); hygiene GREEN 214/211; the planning-id scan over README.md and CHANGELOG.md exits 1;
`references/kinds.md` in README 1 and CHANGELOG 1; `Obvious Implementation` in CHANGELOG 1; the coaching tests in
shipped-contract pass 5 fail 0.

### Deferred items (34-01 N1, 34-03 D1-D5)

12 | shipped-text.test 'fold turns every whitespace run, line breaks included, into one space' and 'a section runs from its heading line to the next level-2 heading, or to the end' (the second moved from identity.test.ts, now exact-heading-line, CRLF and throw cases) | red: pass 0, fail 1 / `# SyntaxError: The requested module './shipped-text.ts' does not provide an export named 'fold'` | green: `fold` and `section` exported from shipped-text.ts; identity.test.ts, check-skills.ts (its `foldSpace` and two inline folds) and shipped-contract.test.ts (its `fold`, `doneChecksSection`, `leafSection`) use them; `matches` folds through `fold` | refactor: none
move | the kinds contract (N1, D5) | behavior unchanged, no new test: the kinds.md row parser, `KindRow`, `kindRows`, `leafText`, `namedMove`, the transformation-name reader and the index reader move to tools/evals/green-kinds.ts; every kinds test, `leafRules` and `leafAbsent` move to tools/evals/green-kinds.test.ts (added to the `check` script); `leafSection` gives way to `section`. Before: shipped-contract pass 150 fail 0. After: shipped-contract pass 66 fail 0, green-kinds pass 84 fail 0 (66 + 84 = 150); tsc 0
13 | green-kinds 'a kinds.md move cell in no known spelling is refused, not read as words' (D1; a seeded row whose move cell is "the move made") | red: pass 0, fail 1 / `not ok 1 - a kinds.md move cell in no known spelling is refused, not read as words` (`Missing expected exception.`) | green: `parseMove` reads the cell once into `KindMove` (named, pair, taken with `classified`, none) and throws on any other spelling; the tests switch on `form`; `namedMoves(rows)` replaces three copies of the name filter; the situations test pins the two taken forms instead of their cell text | refactor: none
test-after | green-kinds 'each known move cell spelling reads as its form, and a row in another shape is refused' | every fixed spelling's form, a whole parsed row, and the row-shape error; green-kinds pass 86 fail 0, tsc 0
test-after | D2: five per-leaf content tests (error path, reuse, condition edit, outside ruling, no green to choose) and the error-path half of the ranking test become 12 `leafRules` rows and 1 `leafAbsent` row, each a whole rule sentence in its section instead of a label such as "open check" or "PIN line"; one new `leafRules` row pins the mechanism leaf's open-check rule | every row passes on the current text; green-kinds pass 94 fail 0 (86 - 5 tests + 13 rows), tsc 0
14 | D3: green-kinds 'a step or "Doing the step" paragraph a leaf names that the skill lacks is a problem' and 'a paragraph the map names but the skill lost is a problem too' (seeded leaf text naming step 4, step 3(b), steps 2 to 9 and "the retry paragraph" against a seeded skill with steps 1 to 3 and the undo paragraph only), with the real-leaf test 'every step and "Doing the step" paragraph a kind leaf names exists in tddux-green's SKILL.md' | red: pass 0, fail 1 / `# SyntaxError: The requested module './green-kinds.ts' does not provide an export named 'stepReferenceProblems'` | green: `stepReferenceProblems` resolves `step N`, `step N(x)`, `steps N to/or/and M` against the numbered items of "## Decision procedure", and `the <name> paragraph/exception` and `the stop list` against four named openings in "## Doing the step" | refactor: none. Green run: green-kinds pass 97 fail 0; tsc 0; all eleven leaves resolve

## Fix round

The fixes of 34-04-INSTRUCTION-REVIEW.md (triaged 2026-12-15). Each row: the pin or rule test changed, its red run
before the text or code change, and the change that turned it green.

### K1, K2, K8: the data leaf

F1 | green-kinds `leafRules`: kind-data.md When `the spec gives the value in full` replaced by `the request gives the value in full`; four new The move rows: the data edit in the data file the test reads with no logic change (K1), a red run follows the undo paragraph and the request, never the output, gives the value (K1), the value in both the data and the test's expected value is intended (K2), a source the code does not read yet makes a two-moves green or the not-open paragraph (K8); `leafAbsent` rows: kind-data.md carries no `\bspec\b` and no `failure output name the next edit`, kinds.md carries no `the spec gives the value` | red: pass 96, fail 7 / `kind-data.md states in its When it applies section the rule /the\s+request\s+gives\s+the\s+value\s+in\s+full/g once` and the six other new rows | green: kind-data.md and the kinds.md Data cue (`the request, or a document it names, gives the value in full`, equal to the leaf's Recognize by line) | pass 103 fail 0

### K4, K5, K9: the mechanism cue, a passed clock or hook, and the second mechanism

F2 | green-kinds `leafRules`, nine new rows: kind-mechanism.md Nearest neighbor (an added call is `statement -> statements`; calling the platform API the test observes is this kind, not reuse), kind-reuse.md Nearest neighbor (a platform API whose use the test observes is a mechanism, not reuse), kind-bounded-loop.md Nearest neighbor (the error raised at the bound is still this kind; a single failing call is an error path) (K4); kind-mechanism.md and kind-bounded-loop.md The move (a clock, delay, scheduler or hook the test passes or calls is part of the move; one it does not pass or call is a preparation, then the not-open paragraph) (K5); kind-mechanism.md The move (try first the mechanism with fewer new calls, the undo paragraph takes the other) (K9); `leafAbsent`: kind-mechanism.md carries no `an order of calls`, `one call comes before another`, `try the simpler one first`, `otherwise take the other` or `a parameter or a collaborator the code does not take yet`, kinds.md no `an order of calls` | red: pass 103, fail 11 / `kind-mechanism.md states in its Nearest neighbor section the rule /An\s+added\s+call\s+among\s+existing\s+calls\s+is\s+`statement\s+->\s+statements`/g once` and the ten others | green: the Mechanism cue in kinds.md and the leaf's Recognize by line (equal), the mechanism leaf's When, move and Nearest neighbor, one sentence in kind-reuse.md, a paragraph and a sentence in kind-bounded-loop.md; the pinned open-check sentence of the mechanism leaf stays (K6) | pass 114 fail 0; shipped-contract pass 66 fail 0

### K7: the outcome at the bound

F3 | shipped-contract `doneCheckPhrases` gains 'nor the outcome the code takes when that bound is reached'; green-kinds `leafRules` gains two kind-bounded-loop.md The move rows: the outcome stays untested until a test of its own, named in a sentence before the GREEN line for tddux-red's test list, and `allows that bound and that outcome` | red: green-kinds pass 114, fail 2 / `kind-bounded-loop.md states in its The move section the rule /That\s+outcome\s+stays\s+untested.../g once`; shipped-contract pass 66, fail 1 / `nor the outcome the code takes when that bound is reached lives only in the done checks of green-done.md` | green: green-done.md check 4 exempts the bound and the outcome at the bound; the bounded-loop leaf names the untested outcome's test | green-kinds pass 116 fail 0; shipped-contract pass 67 fail 0; loop-text 171/0; leaf-read-text 29/0; variants 45/0; check-hygiene.test 19/0

### K3, K6, K13: step 4's tie rule, the open check's name, the reflow

F4 | loop-text `strategySentences` gains two tddux-green rows: after `raises the error the test expects.`, a data, mechanism or bounded-loop candidate whose leaf confirms the match is taken over a passing transformation, and between two kinds the one whose Nearest neighbor does not send the case to the other (K3); `the code is not open to the change (the open check): go to the not-open paragraph` (K6) | red: pass 171, fail 2 / `tddux-green keeps the strategy sentence /raises\s+the\s+error\s+the\s+test\s+expects\.\s+A\s+data,.../g exactly once` and `... /the\s+code\s+is\s+not\s+open\s+to\s+the\s+change\s+\(the\s+open\s+check\).../g exactly once` | green: SKILL.md step 4 gains the sentence and the name, and the step is reflowed so no line is wider than 110 columns (K13; was 140; no pin, a reflow changes no rule) | loop-text pass 173 fail 0; leaf-read-text 29/0; green-kinds 116/0; shipped-contract 67/0; check-skills.test 127/0; copies 44/0; parity-0-1-1 24/0; green-asks 40/0; SKILL.md 335 lines (under 500)

### K14: the README count

F5 | green-kinds 'the root README counts the change kinds and the situations kinds.md lists' (the count words come from `namedMoves(kindRows())` and the other rows) | red: pass 116, fail 1 / `the root README counts the change kinds and the situations kinds.md lists` | green: README.md says "seven change kinds and four situations" and lists the kinds, then the situations | pass 117 fail 0; identity.test 53/0

### C1, C2, C3, C4: one set of text cutters, one root

F6 | shipped-text.test 'findSection gives the section a heading with trailing spaces starts, and undefined where section throws', 'steps maps each numbered step of the Decision procedure to its text, up to the next step or the section end' (with the throw on a text without the section), 'skillText and transformationNames read the checkout repoRoot names' | red: pass 0, fail 1 / `SyntaxError: The requested module './shipped-text.ts' does not provide an export named 'findSection'` | green: shipped-text.ts exports `repoRoot` (from `evalRepo(process.env)`; `skillText` reads under it) (C3), `transformationNames` (moved from green-kinds.ts) (C4), `findSection` with `section` as its throwing wrapper, and `steps` (C1) | pass 18 fail 0
move | C1 callers, behavior unchanged, no new test: `stepReferenceProblems` builds its step map with `steps`; loop-text (steps 3 and 5) and leaf-read-text (steps 4 and 8) take a step from `steps(...).get(n) ?? assert.fail(...)` instead of a split/find with `?? ''`, and every inline `.replace(/\s+/g, ' ')` there becomes `fold`; check-skills.ts' `sectionLines` reads through `findSection` (the heading line and the line break before the next heading dropped, as before; a section that ends the text no longer keeps a trailing empty line); green-kinds.ts builds `greenReferences` from `repoRoot`, and green-kinds.test and shipped-contract import `transformationNames` from shipped-text; loop-text's comment names green-kinds.test.ts (C2) | before and after: green-kinds 117/0, loop-text 173/0, leaf-read-text 29/0, shipped-contract 67/0, check-skills.test 127/0, identity 53/0, mutation-rows 25/0; tsc 0; check-skills CLI OK unchanged

### C6: every step in a range or list, a part only as a sub-step marker

F7 | green-kinds 'a step or "Doing the step" paragraph a leaf names that the skill lacks is a problem' changed: the seeded step 3 now carries "(b)" mid-clause (`see (b) below`), and the seeded leaf adds `steps 1, 2 and 6`; expected problems now name every missing step of `steps 2 to 9` (4 to 9) and the 6 of the list; new test 'a step part counts only as a sub-step marker at a clause start' (markers after the number, a semicolon, a full stop and a colon pass; "(e)" after "not" and "(f)" after "or" fail) | red: pass 116, fail 2 / both tests | green: `namedSteps` expands each list and range after "step"/"steps"; a part counts only as "(x) " after the step's number or a colon, semicolon or full stop | pass 118 fail 0; tsc 0; all eleven leaves still resolve

### C5: the exact counts get their name

F8 | check-hygiene.test imports `scopeCounts` and its exact pin (D-12, unchanged: `checkHygiene(repo).counts` deep-equals the constant) is renamed 'scopeCounts equals the files the checked-out tree holds in each scan set', with a comment that the CLI fails only below the counts while the test pins them, so a new shipped Markdown file, tracked or not, turns it red | red: pass 0, fail 1 / `SyntaxError: The requested module './check-hygiene.ts' does not provide an export named 'scopeCounts'` | green: `scopeFloor` renamed `scopeCounts` in check-hygiene.ts, and its floor comment says the CLI checks a minimum while the test pins the exact count | pass 19 fail 0; refactor-workspace tools tsc 0; hygiene GREEN 214/211

## Round 2

Findings and rulings: 34-04-INSTRUCTION-REVIEW.md, "Round 2". Claude's own cycle, one red run for the batch.

| Pin | Test | Red run | Change | Green run |
| --- | --- | --- | --- | --- |
| R1 | leafRules mechanism and bounded loop: "A platform clock, timer, scheduler or hook the code calls directly is part of this move" and "One passed in or injected as a collaborator that the new test does not pass is a preparation" (replace the passes-or-calls pins) | green-kinds: pass 114, fail 5 | two sentences in each leaf | pass 119, fail 0 |
| R2 | loop-text strategySentences: "That rule does not apply to a data, mechanism or bounded-loop candidate ... stop, naming both kinds" (replaces the tie pin) | loop-text: pass 172, fail 1 | SKILL.md step 4 | pass 173, fail 0 |
| R3 | green-kinds: check 4 exempts the at-bound outcome "when the step names, in a sentence before the GREEN line, the test that reaches the bound" | (green-kinds run above) | green-done.md check 4 | (green-kinds run above) |

Verify: leaf-read-text 29, shipped-contract 67, check-skills 127, hygiene GREEN, RGR-ROUTING GREEN, provenance OK, ASCII clean; SKILL.md 336 lines.

## Round 2, writing

Findings W2-1 to W2-6 in 34-04-INSTRUCTION-REVIEW.md. One red run for the batch (green-kinds pass 115, fail 5;
loop-text pass 173, fail 1), then the edits (green-kinds 120/0, loop-text 174/0). Pins: mechanism open-check
pointer (both leaves, replacing "the code is not open to the change: step 4's open check takes it" and the
bounded-loop not-open pin), mechanism Nearest neighbor "unless it calls the platform API the test observes",
data When it applies "the request, or a document it names", check 4 "Nor is the outcome ... the test still to be
written that will reach the bound", and the SKILL.md stop-list entry for two kinds. Verify: hygiene GREEN, ASCII
clean, leaf-read-text 29, check-skills 127, RGR-ROUTING GREEN. Correction (verifier gap 1): shipped-contract was not
re-run after the check-4 edit and failed 66/1 at f2e6d40b on its doneCheckPhrases entry "nor the outcome the code
takes when that bound is reached"; that entry now reads "nor is the outcome ...", and shipped-contract passes 67/0.

## Fix round (code review)

Findings and triage: 34-REVIEW.md (all eight marked Fix). No shipped Markdown changed. One red run for the tests that
a code change turns green (green-kinds pass 129, fail 2), then the code (green-kinds 131/0). A test that pins code
already present has no code change to wait for, so its red is shown another way: against a hand-made mutant of the
code (each put back with the Edit tool after its run), or against a scratch copy of the shipped tree with the breakage
seeded, read through `_TDDUX_INTERNAL_EVAL_REPO`, where the test as it stood at 9b9b2d15 stays green.

| Finding | Test | Red run | Change | Green run |
| --- | --- | --- | --- | --- |
| WR-02 | new 'a leaf whose row has a GREEN line but no named move still needs a GREEN example' (pair, taken and not-classified rows over a leaf with no example); the example check is now `exampleProblems(rows, read, graders)`, which the leaf test calls | green-kinds pass 129, fail 2 (this and IN-02) | `none` fires for every move form but `none` | green-kinds 131/0 |
| IN-02 | new 'a step list reads "To" and a part letter in any case, as the list itself does' (`steps 2 To 5, step 3(A) and step 3(B)` gives no step 4, 5 and 3(b)) | (run above) | `namedSteps` matches with `i` and lower-cases the part letter | (run above) |
| WR-01 | new 'a step number of two digits is read whole, in a range and at its end' (`steps 10 to 12`); two new throws in the move-cell test (text before and after a code span) | mutants, one run each: list regex first `\d+` to `\d`, its second `\d+` to `\d`, `namedSteps` `\d+` to `\d`: green-kinds 130/1 each; parseMove without `^`, without `$`: 130/1 each. A first try with `steps 9 to 11` let the first mutant live (131/0), so the case starts at 10 | regexes at the old lines 96, 111 and 126 write one literal space where they had `\s+`: the text is folded (the 11 equivalent mutants go) | green-kinds 131/0 |
| WR-01 | new shipped-text 'steps reads a two-digit step whole and splits only at a step number that opens a line' (steps 9 and 10, a "2. " and a "3. " mid-line) | mutants in `steps()`: split `\d+` to `\d`, split without `^`, number `\d+` to `\d`, number without `^`: shipped-text 18/1 each | none (test only) | shipped-text 19/0 |
| IN-03 | the check-4 test cuts green-done.md from `4. **No unasked behavior.**` to `5. **` and sits after the `leafAbsent` rows; the opening test reads Recognize by from `lines[2]` | scratch tree with the check-4 sentence moved into check 5 and kind-reuse.md's Recognize by line pushed down a paragraph: new file 128/3 (these two and IN-04), the 9b9b2d15 file 128/0 | none (test only) | green-kinds 131/0 on the checkout |
| IN-04 | the step-reference test also runs `stepReferenceProblems(kindsIndex(), skill)` | same scratch tree, kinds.md naming "step 99": fails (run above); the 9b9b2d15 file passes | none (test only) | (run above) |
| IN-05 | 'skillText and transformationNames read the checkout repoRoot names' asserts `name: tddux-green` in skillText instead of the two assertions that restate repoRoot | scratch tree whose tddux-green/SKILL.md is tddux-red's: new test 0/1, the 9b9b2d15 test 1/0 | none (test only) | shipped-text 19/0 |
| IN-01 | none: the existing 'a step part counts only as a sub-step marker at a clause start' covers the number case | no red: behaviour unchanged | marker regex `[:;.]\s+\(x\)\s`; the comment names the full stop after the number as a full stop | green-kinds 131/0 |
| IN-06 | none | no red: style and scope | `parseMove` no longer exported (only `parseKindRows` calls it); `const refusal = '...'` | check-skills 127/0; tsc 0 |

Verify, one file per run: green-kinds 131/0, shipped-text 19/0, check-skills 127/0, loop-text 174/0, leaf-read-text
29/0, shipped-contract 67/0, mutation-rows 25/0, identity 53/0; tsc 0. Stryker for green-kinds.ts and shipped-text.ts is
row i in CI.

## Fix round (row i survivors)

Row i (Evals mutation run 49510295260, job 152423157134, at f153340c) scored 99.64 against break 100 with 14 survivors.
BASE: 4a650cb5. Each killable mutant was made by hand with the Edit tool, its test file run once (red), then put back
with the Edit tool and run again (green). An equivalent mutant's expression was removed with behaviour unchanged, the
file's tests passing before and after. No shipped Markdown changed.

1. check-skills.ts:94 `trimEnd` -> `trimStart`: killed by new 'a second doing heading with trailing spaces still counts as a second doing section'; red check-skills 127/1, green 128/0.
2. check-skills.ts:438 `fold(section).trim()` -> `fold(section)`: equivalent, `doing` is only searched with `includes` for phrases that neither open nor close with a space, so trimming changes no result; `.trim()` removed; check-skills 128/0 before and after.
3. green-kinds.ts:55 row regex without `^`: killed by new 'a row is read whole: a cell no cell pattern can cross, or text after the leaf cell, refuses the row' (a carriage return in the first cell); red green-kinds 134/1, green 135/0.
4. green-kinds.ts:55 row regex without `$`: killed by the same test (a fifth cell after the leaf cell); red green-kinds 134/1, green 135/0.
5. green-kinds.ts:85 undo paragraph opening -> `''`: killed by new 'each named "Doing the step" paragraph is looked up by its own opening words'; red green-kinds 134/1, green 135/0.
6. green-kinds.ts:87 stop list opening -> `''`: killed by the same test; red green-kinds 134/1, green 135/0.
7. green-kinds.ts:88 contradicted-expectation exception opening -> `''`: killed by the same test; red green-kinds 134/1, green 135/0.
8-9. green-kinds.ts:94 `let previous = 0` -> `1` / `-1`: equivalent, the list opens with a number, so the first match never has " to " and `previous` is overwritten before any read; `namedSteps` now takes the previous number from the match before it (`found[index - 1]`), so no initial value exists; green-kinds 135/0 before and after.
10. green-kinds.ts:98 `Math.max(..., 0)` -> `1`: killed by new 'a range between neighbouring steps adds no step between them' (`steps 3 to 4`); red green-kinds 134/1, green 135/0; the clamp then went with mutant 11.
11. green-kinds.ts:98 `Math.max(..., 0)` -> `-1`: equivalent, Array.from reads a negative length as 0, so clamping at 0 or -1 gives the same empty range; `Math.max` removed and the length is `number - previous - 1`; green-kinds 135/0 before and after.
12. green-kinds.ts:111 tail part letter `[a-z]` -> `[^a-z]`: killed by new 'a part letter after a later number of a step list is read too' (`steps 1 and 3(b)`); red green-kinds 134/1, green 135/0.
13. shipped-text.ts:21 transformation regex without `^`: killed by new 'transformationNames reads a name only from a numbered line that opens with it, not from one quoted mid-line'; `transformationNames` takes the repository as an optional argument (default `repoRoot`) so the test reads a seeded tree in process, where per-test coverage sees it; red shipped-text 19/1, green 20/0.
14. shipped-text.ts:36 `split(/\r?\n/, 1)[0]` -> `split(/\r?\n/, 2)[0]`: equivalent, the limit only cuts elements after the first and `[0]` reads the first; the limit removed; shipped-text 20/0 before and after.

Verify, one file per run: green-kinds 135/0, shipped-text 20/0, check-skills 128/0, shipped-contract 67/0, loop-text 174/0;
tsc 0. Stryker over tools/evals is left to CI.


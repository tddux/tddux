# 34-01 cycle log

BASE: 048a3c7e5b5747d8b081f52db50d1a86178c319d

## Baselines at BASE

1. `node .claude/skills/tddux-red-workspace/tools/check-rgr-routing.ts`:
   `SUMMARY: RGR-ROUTING GREEN -- 13 corpus cases exhaustive and at-most-one over 3 step-1 procedures, no bare catch-all terminal, no test-state key in any of 11 surfaces, in any intro paragraph, or in any of 3 step-1 lead-ins, citations resolve, descriptions within the 1536-char cap and single-axis`;
   rows: 229 (`[PASS]`/`[FAIL]` lines); tddux-green hand-back row:
   `[PASS] [cls-01] hand-back -- tddux-green -- hands back to [tddux-red]`
2. `node .claude/skills/tddux-red-workspace/tools/loop-table/check-loop-table.ts`:
   `SUMMARY: LOOP-TABLE GREEN -- 149 states reachable from one test's red, with no other test set aside or with one, no cycle, no dead end, no second set-aside, every edge used; test-list growth is outside the model`
3. `node tools/evals/check-skills.ts`: `check-skills: OK - 4 skills, 9 example lines, 6 grader definitions`;
   `node tools/evals/check-provenance.ts`: `[OK] no planning notes in 198 files`;
   `node tools/evals/check-citations.ts`: `[OK] no citations in 198 files`
4. `node .claude/skills/tddux-red-workspace/tools/check-red-references.ts`: `SUMMARY: RED-REFS GREEN -- 10/10 tddux-red surfaces authored (...) book-citation honesty gate holds`
5. `node .claude/skills/tddux-refactor-workspace/tools/check-hygiene.ts`:
   `SUMMARY: hygiene GREEN -- ASCII + work-email (202 files) + no-verbatim (199 files) all clean`;
   `27:export const scopeFloor: HygieneCounts = { wide: 202, verbatim: 199 };`
6. `rg -c '' plugins/tddux/skills/tddux-green/SKILL.md`: `287`
7. `rg -c -i -U 'hands?\s+(it\s+)?back\s+to\s+[`*_\[]*tddux-' plugins/tddux/skills/tddux-green`:
   `plugins/tddux/skills/tddux-green\SKILL.md:3`

Also at BASE: `rg -c '^[0-9]\. ' plugins/tddux/skills/tddux-green/SKILL.md` prints `8`.

## Cycles

Format: `<n> | <test> | red: <summary> / <failure line> | green: <change> | refactor: <name or none>`, and
`test-after | <test> | <behavior it pins>`.

### Task 1

1 | shipped-contract 'kinds.md lists exactly these kinds, in alphabetical order' | red: ENOENT, no kinds.md / `# fail 1` | green: wrote kinds.md (Scope paragraph, the table with the Error path row) | refactor: none
2 | shipped-contract 'each kinds.md row links the leaf named after its kind, the leaf exists, and every kind leaf in references is linked' | red: missing leaf `[ [], ['kind-error-path.md'] ]` / `# fail 1` | green: wrote kind-error-path.md with its title and Recognize by line | refactor: none
3 | shipped-contract 'each kind leaf opens with its title and a Recognize by line equal to its kinds.md cue, then the four headings in order' | red: `kind-error-path.md: headings ` (none) / `# fail 1` | green: added the four headings with the When it applies, The move and Nearest neighbor text | refactor: none
4 | shipped-contract 'a named kind move holds no digit, no " -> " and no " -- ", is no listed transformation, and its leaf shows it in the GREEN line section' | red: `kind-error-path.md: its GREEN line section does not show `error path`` / `# fail 1` | green: "The move name is `error path`:" in The GREEN line | refactor: none
5 | shipped-contract "every GREEN example line in a kind leaf passes the doing green-line grader and names the leaf's move" | red: `kind-error-path.md: no GREEN example line` / `# fail 1` | green: the `text` fence with `GREEN: error path -- rejects a negative amount passes; 5 tests green` | refactor: none
6 | shipped-contract 'no kind leaf says priority outside its Nearest neighbor section, and kinds.md numbers nothing' | red (seeded: "priority" added to When it applies, then removed): `[ ['kind-error-path.md'], [] ]` / `# fail 1` | green: seed removed, leaf as written | refactor: none
7 | leaf-read-text 'tddux-green opens kinds.md with the Read tool in step 4, between the transformation list and green-done.md, and nowhere else' | red: counts `[0, 0]` for `[1, 1]` / `# fail 1` | green: step 4 sentence "In the same step, open references/kinds.md with the Read tool once in each reply: ..." | refactor: none
test-after | leaf-read-text 'tddux-green opens green-done.md with the Read tool in step 4, beside transformations.md, and nowhere else' | tppOpenStep 1, green-done sentence 1, green-done Read 1, unchanged
8 | leaf-read-text readSentences row `(the list step 4 reads), or the kind's move name from references/kinds.md` | red: `0 !== 1` / `# fail 1` | green: GREEN paragraph of "Doing the step" names the kind's move name from references/kinds.md; reference-list bullet for kinds.md added (prose, no pin) | refactor: none
9 | loop-text "green-done.md gives the GREEN line's move slot to a kind's move name and drops the placeholder" | red: counts `[0, 0, 1]` for `[1, 1, 0]` / `# fail 1` | green: green-done.md move-slot bullet replaced | refactor: none
test-after | loop-text 'tddux-green and green-done.md each say a combined change names the lower-priority transformation' | the combined-change bullet stays once in each file
10 | check-hygiene.test 'the checked-out tree holds at least the floor of files in each scan set' (pin raised to 204/201) | red: actual `{ wide: 202, verbatim: 199 }` / `# fail 1` | green: `scopeFloor` raised to `{ wide: 204, verbatim: 201 }` (the CLI prints 204/201 with the two new files) | refactor: none

Task 1 verify:
- `node --test tools/evals/shipped-contract.test.ts tools/evals/leaf-read-text.test.ts tools/evals/loop-text.test.ts`: tests 237, pass 237, fail 0
- `node --test .claude/skills/tddux-refactor-workspace/tools/check-hygiene.test.ts`: tests 19, pass 19, fail 0
- check-hygiene.ts: `SUMMARY: hygiene GREEN -- ASCII + work-email (204 files) + no-verbatim (201 files) all clean` (BASE+2 each)
- check-provenance.ts: `[OK] no planning notes in 200 files` (BASE+2); check-citations.ts: `[OK] no citations in 200 files` (BASE+2)
- check-red-references.ts: `SUMMARY: RED-REFS GREEN -- ...` (roster 120, unchanged)
- check-rgr-routing.ts: RGR-ROUTING GREEN, 229 rows (BASE 229), `[PASS] [cls-01] hand-back -- tddux-green -- hands back to [tddux-red]`
- check-skills.ts: `check-skills: OK - 4 skills, 9 example lines, 6 grader definitions` (BASE)
- tsc tools/evals: exit 0; tsc refactor workspace (tsconfig.tools.json): exit 0
- Acceptance: kinds.md table lines 3; capital-O transformations sentence 1; placeholder sentence exit 1; sources/book phrases exit 1; hand-back lines in SKILL.md 3; none in references (exit 1); SKILL.md 292 lines

### Task 2

Each loop-text strategy row is `'%s keeps the strategy sentence %s exactly once'`; every red is `0 !== 1` / `# fail 1`.

11 | loop-text strategy row `Choose the strategy by your confidence first` | red: `0 !== 1` / `# fail 1` | green: step 3 opens "Choose the strategy by your confidence first. Then enumerate ..." | refactor: none
12 | loop-text strategy row `Take Obvious Implementation when you know the code and it is quick to type` | red: `0 !== 1` / `# fail 1` | green: the Obvious Implementation sentence in step 3 | refactor: none
13 | loop-text strategy row `Otherwise take Fake It, a hard-coded result that the No memorizing table check in green-done.md allows` | red: `0 !== 1` / `# fail 1` | green: the Fake It sentence, naming the check by its bold name only | refactor: none
14 | loop-text strategy row `Take Triangulate when even the general form is unclear` | red: `0 !== 1` / `# fail 1` | green: the Triangulate sentence (pass this one example; the second example is tddux-red's next test inside the loop, named before the GREEN line outside it) | refactor: none
15 | loop-text strategy row `An unexpected red under Obvious Implementation makes Fake It the next candidate` | red: `0 !== 1` / `# fail 1` | green: the drop sentence, pointing to the undo paragraph's one next-candidate try | refactor: none
16 | loop-text strategy row `The priority list ranks a candidate only when its change makes the code handle more cases` | red: `0 !== 1` / `# fail 1` | green: that sentence before "Then enumerate" | refactor: none
17 | loop-text strategy row `Before you take a kind, open its leaf with the Read tool` | red: `0 !== 1` / `# fail 1` | green: step 4 sentence after the kinds.md read, with "name the kind by the move name its row gives" | refactor: none
18 | loop-text strategy row `A kind is never ranked against another kind and never takes a transformation's name` | red: `0 !== 1` / `# fail 1` | green: that sentence in step 4 | refactor: none
19 | loop-text strategy row `steps 5 to 7 rank and check transformations only` | red: `0 !== 1` / `# fail 1` | green: the clause after the never-ranked sentence | refactor: none
20 | loop-text strategy row `When code that already owns the behavior the new test asks for exists, calling it comes before any transformation` | red: `0 !== 1` / `# fail 1` | green: the reuse exception sentence ("that is the reuse kind", named in words, no link) | refactor: none
21 | loop-text strategy row `take the transformation when its change makes the code handle more cases, and the kind otherwise` | red: `0 !== 1` / `# fail 1` | green: the tie rule sentence, opening "Otherwise," after the reuse exception | refactor: none
22 | loop-text strategy row `and it is NOT priority-ranked either` | red: `0 !== 1` / `# fail 1` | green: the kind sentence in "Transformations vs refactorings" | refactor: none
23 | loop-text 'tddux-green chooses the strategy at the head of step 3, in confidence order, before it enumerates candidates' | red (seeded: "Then enumerate the candidate minimal changes." moved before Obvious Implementation, then removed): positions `[107, 193, 287, 56]` / `# fail 1` | green: seed removed, step 3 as written | refactor: none
24 | shipped-contract doneCheckPhrases row `nor is the bound that a loop waiting on i/o or time gets in the same green` (absent at BASE: `rg -i -F -c` over plugins/tddux exit 1) | red: holders `[]` for `['plugins/tddux/references/green-done.md']` / `# fail 1` | green: done check 4 bound clause in green-done.md | refactor: none
test-after | loop-text 'tddux-green states the contradiction exception after the two-candidate rule and before the git and install bans' | `try the next candidate from step 3 once` order unchanged
test-after | loop-text 'tddux-green runs the open check in step 4, ...' | `5. Pick the highest-priority` and `dropped by done check 5 alone` order unchanged
test-after | loop-text 'tddux-green steps 6 and 7(b) each say they end the GREEN line with the deviation clause' | step 7(b) deviation pins unchanged
test-after | loop-text 'the once-only expectation rule lives in tddux-green, and tddux-red only passes the flag on' | `hand-back happens once` count 1
test-after | loop-text 'green-done.md says when step 7(b) takes a low-priority transformation, ...' | "impasse route" 0 in SKILL.md and green-done.md
test-after | leaf-read-text step 4 tests | capital-O transformations sentence once, kinds.md and green-done.md reads once each, in order
test-after | shipped-contract 'every GREEN example line names a listed transformation as its move, and so does its deviation clause' | no kind example in the Doing section

Walk of fibonacci-worked-example.md against the new step 3 and step 4 (no sentence change was needed):

walk | Step 1 (of(0) is 0, no code) | strategy: Obvious Implementation | class: transformation nil -> constant | kind: none | `return 0` is known and quick; the 0 is the base case the test gives, not a hard-coded result; no error is expected and no code owns the behavior yet; of the two transformations applied the line names the lower-priority one
walk | Step 2 (of(1) is 1) | strategy: Fake It | class: transformation unconditional -> if | kind: none | the base branch returns `n` and the other branch keeps the constant 1 while the general form is unclear; the new condition's branch returns a normal value, which the error-path leaf's Nearest neighbor names as `unconditional -> if`
walk | Step 3 (of(3) is 2) | strategy: Obvious Implementation | class: transformation statement -> recursion | kind: none | the recurrence is known and quick to type; the change makes the code handle more cases, so the list ranks it and the example's priority argument stands; `of` does not already own the of(3) behavior, so the reuse exception does not apply
walk | Step 4 (tail recursion) | strategy: Obvious Implementation | class: transformation statement -> tail-recursion | kind: none | no new red drives it (the example says so); as an ordering illustration it is a listed transformation
walk | Step 5 (unwind to a loop) | strategy: Obvious Implementation | class: transformation variable -> assignment | kind: none | `if -> while` plus `variable -> assignment`, the line names the lower-priority one; the loop waits on no I/O or time, so the bound clause and a bounded-loop reading do not apply
walk | Word Wrap (impasse) | strategy: Triangulate | class: transformation expression -> function | kind: none | the general form is unclear and the only passing change is a low-priority transformation that makes the code handle more cases, so it is ranked and step 7 sends it back for a simpler test; no kind cue matches

Task 2 verify:
- `node --test tools/evals/loop-text.test.ts tools/evals/leaf-read-text.test.ts tools/evals/shipped-contract.test.ts`: exit 0, 251 tests, no failure (dot reporter)
- check-rgr-routing.ts: RGR-ROUTING GREEN, 229 rows (BASE 229), tddux-green hand-back row unchanged
- check-loop-table.ts: the BASE LOOP-TABLE GREEN line, 149 states
- check-skills.ts: `check-skills: OK - 4 skills, 9 example lines, 6 grader definitions` (BASE)
- check-provenance.ts / check-citations.ts: 200 files each (Task 1's count)
- check-hygiene.ts: GREEN, 204 / 201, no FAIL row
- tsc tools/evals: exit 0
- Acceptance: strategy sentence 1; reuse exception 1; numbered steps 8 (BASE 8); `try the next candidate from step 3 once` 1; "impasse route" exit 1; check 4 clause 1 in green-done.md, none under skills (exit 1); SKILL.md 306 lines

## Fix round

Fixes from 34-01-INSTRUCTION-REVIEW.md (status triaged), base f35fd192. Each replaced or new pin ran red on the
old text first; reds are `0 !== 1` / `# fail 1` unless the line says otherwise.

### Root cause A (A1-A5): what the strategy controls

F1 | loop-text strategy row `Take Obvious Implementation when you know the code this one test needs and it is quick to type` (replaces `... know the code and it is quick to type`) | red: `0 !== 1` | green: step 3's Obvious Implementation condition scoped to this one test (A1) | refactor: none
F2 | loop-text strategy row `Take Fake It when you can say the general rule and the result this test expects but not yet the code that computes it` (replaces `Otherwise take Fake It, ...`) | red: `0 !== 1` | green: Fake It's own condition, no "otherwise" (A3) | refactor: none
F3 | loop-text strategy row `Take Triangulate when you cannot yet say what the general rule is` (replaces `... even the general form is unclear`) | red: `0 !== 1` | green: Triangulate's condition, exclusive of Fake It's by the general rule (A3) | refactor: none
F4 | loop-text strategy row `outside the loop, a second example the step names in a sentence before the GREEN line` (new) | red: `0 !== 1` | green: the second-example clause names its subject (A5) | refactor: none
F5 | loop-text strategy row `under Obvious Implementation, each way you know to write the code this test needs, with no hard-coded result` (new) | red: `0 !== 1` | green: the strategy decides the listed candidates (A2) | refactor: none
F6 | loop-text strategy row `Steps 4 to 7 rank only the listed candidates, so under Obvious Implementation the list ranks only generalizations` (replaces `The priority list ranks a candidate only when ... handle more cases`) | red: `0 !== 1` | green: the one ranking rule, in step 3 (A2, A4) | refactor: none
F7 | loop-text strategy row `A hard-coded result is still named from the list` (new) | red: `0 !== 1` | green: names `nil -> constant` and `constant -> constant+` (A2) | refactor: none
F8 | loop-text strategy row `Fake It's constant is the next candidate when a constant passes the tests; otherwise the next candidate in rank` (replaces `An unexpected red under Obvious Implementation makes Fake It the next candidate`) | red: `0 !== 1` | green: the retry no longer assumes a passing fake (A5) | refactor: none
F9 | loop-text 'tddux-green states the ranking rule only in step 3, and green-done.md gives Fake It no condition of its own' (new; replaces the row `and it is NOT priority-ranked either`) | red: `[4, 0, 1]` for `[0, 1, 0]` / `# fail 1` | green: "Transformations vs refactorings" keeps definitions only (A4, C7); green-done.md check 3 drops "when the general form is not clear yet" (A3) | refactor: none
caught | shipped-contract 'the memorizing-table check defines a hard-coded result as tddux-red does, ...' | a first wording of check 3 ("which a further example ... would get wrong") failed the shared-phrase pin `so a further example of the requested behavior would get it wrong`; the check now keeps that phrase, and F9's pin reads `input, so a further example` (absent from the base text: rg exit 1)
prose | fibonacci-worked-example.md step 3: `The "obvious" move` becomes `The tempting move` (no pin)

Dropped pins (each replaced above): `Take Obvious Implementation when you know the code and it is quick to type`,
`Otherwise take Fake It, a hard-coded result that the No memorizing table check in green-done.md allows`,
`Take Triangulate when even the general form is unclear`, `An unexpected red under Obvious Implementation makes Fake
It the next candidate`, `The priority list ranks a candidate only when its change makes the code handle more cases`,
`and it is NOT priority-ranked either`.

### Root cause B (B1-B7): how a candidate becomes a kind, and where a kind goes

F10 | leaf-read-text 'tddux-green opens kinds.md with the Read tool in step 4, ...' kinds sentence now `... once in each reply: a candidate whose change matches a row's cue there is that kind, even when the list names part of its change` (replaces `a candidate the list has no transformation for is one kind from that index, never both ...`) | red: counts `[0, 1]` for `[1, 1]` / `# fail 1` | green: step 4 classifies by the row's cue, so a guard ending in the expected throw is the error-path kind (B1) | refactor: none
F11 | loop-text strategy row `Before classifying a candidate as a kind, open its leaf with the Read tool to confirm the match` (replaces `Before you take a kind, open its leaf with the Read tool`) | red: `0 !== 1` | green: the leaf opens before classifying (B3) | refactor: none
F12 | loop-text strategy row `A candidate that matches neither a transformation nor a row is dropped` (new) | red: `0 !== 1` | green: the no-match route (B5) | refactor: none
F13 | loop-text strategy row `naming the change and saying that neither the list nor the index has a move for it` (new) | red: `0 !== 1` | green: the no-move stop sentence (B5) | refactor: none
F14 | loop-text 'tddux-green lists the no-move stop among the stops of "Doing the step"' (new) | red: `0 !== 1` / `# fail 1` | green: "when no candidate matches a transformation or a kind (step 4 says what to name)" in the stop list (B5) | refactor: none
F15 | loop-text strategy row `When step 4 takes a kind, skip steps 5 to 7: make the green as its leaf says, then go to step 8` (replaces `steps 5 to 7 rank and check transformations only`) | red: `0 !== 1` | green: where a kind goes after step 4 (B2) | refactor: none
F16 | loop-text strategy row `When code that already owns the behavior the new test asks for exists, calling it, the reuse kind, comes before any transformation or other kind` (replaces `... calling it comes before any transformation`; drops the row `A kind is never ranked against another kind and never takes a transformation's name`) | red: `0 !== 1` | green: reuse before an error-path or any other kind (B4); the order lives in step 4 only (B6) | refactor: none
F17 | loop-text strategy row `take the transformation when an input no earlier test covered now gets a computed result, and the kind otherwise` (replaces `take the transformation when its change makes the code handle more cases, and the kind otherwise`) | red: `0 !== 1` | green: the tie rule by a computed result for a new input (B order) | refactor: none
F18 | loop-text 'tddux-green step 4 reads green-done.md as the next action, and no sentence ranks by handling more cases' (new) | red: `[2, 1]` for `[1, 0]` / `# fail 1` | green: "Then open `${CLAUDE_PLUGIN_ROOT}/references/green-done.md` ..." (B7); the last "handle more cases" copy is gone (A4) | refactor: none
F19 | shipped-contract 'kinds.md ranks nothing and leaves the one-or-the-other rule to step 4, and the error-path leaf sets a computed value against the error' (new) | red: `[1, 1, 0]` for `[0, 0, 1]` / `# fail 1` | green: kinds.md scope paragraph says only what the file holds (B3, B6); the leaf's Nearest neighbor says "returns a normal computed value" (B1) | refactor: none
test-after | leaf-read-text 'tddux-green opens green-done.md with the Read tool in step 4, ...' | capital-O transformations sentence 1, green-done sentence 1 ("Then open" keeps `open ... once in each reply, and drop a candidate its done checks 2 to 5 would fail`), green-done Read 1
test-after | loop-text 'tddux-green runs the open check in step 4, ...' | `dropped by done check 5 alone` still between the pre-change runs and step 5

Dropped pins (each replaced above): the old kinds sentence of the leaf-read test, `Before you take a kind, open
its leaf with the Read tool`, `A kind is never ranked against another kind and never takes a transformation's name`
(the reuse row now orders kinds), `steps 5 to 7 rank and check transformations only`, `When code that already owns
the behavior ... calling it comes before any transformation`, `take the transformation when its change makes the
code handle more cases, and the kind otherwise`.

### Walks through the new steps 3 and 4

The Fibonacci worked example (tests of(0)=0, of(1)=1, of(2)=1, of(3)=2, ... added one at a time):

walk | of(0)=0, only the stand-in | step 3: Obvious Implementation (the code this one test needs is `return 0`, known and quick; the 0 is the base case the test gives, which done check 3 calls the rule, not a hard-coded result) | listed: `return 0` | step 4: transformations `{} -> nil` then `nil -> constant`; no row's cue matches (no error expected), no code owns the behavior | steps 5-7: `nil -> constant`, the lower-priority one | A1: scoping to this one test keeps the model from writing the whole loop, so done check 4 does not stop the step
walk | of(1)=1 | step 3: Obvious Implementation | listed: `return n` and the example's split `if (n <= 1) return n; return 1` | step 4: `constant -> scalar` #4 and `unconditional -> if` #6, no kind | step 5: `return n`, #4, passes of(0) and of(1) | DIVERGES from the example, whose step 2 takes the split: `return n` is higher on the list and passes both tests. The base text's step 3 lists the same two candidates, so the divergence is not new in this round (see the reply's open item)
walk | of(2)=1 (red under `return n`) | step 3: Obvious Implementation; the recurrence is known, and the split's `return 1` is a hard-coded result (of(3) would get it wrong), so it is not listed | listed: plain recursion, the tail-recursive accumulator, the loop | step 4: `statement -> recursion` #11, `statement -> tail-recursion` #9, `if -> while` #10 with `variable -> assignment` #13; no kind; an input no earlier test covered gets a computed result | step 5: tail recursion #9; step 6: the TS/JS overlay moves the pick to the loop, named `variable -> assignment` with the deviation clause over `statement -> tail-recursion` (SKILL.md's second GREEN example line) | the example's plain recursion ("The tempting move") is listed and outranked, as its step 3 says | A5: had the loop left a test red, no constant passes 0, 1 and 1 together, so the retry takes the next candidate in rank, not Fake It
walk | of(3)=2 onward | already pass after the loop: a false green that tddux-red owns, as the example's note before its step 4 says for steps 4 and 5
walk | Word Wrap | step 3: Triangulate (the general rule cannot yet be said) | listed: the smallest change for the example; when that is only `expression -> function`, step 7 sends it back for a simpler test, unchanged by this round

The `add(2, 3) === 5` case (only the stand-in in place):

walk | Obvious Implementation | step 3: you know the code this one test needs, `return a + b`, and it is quick to type | listed: `return a + b` only; `return 5` is a hard-coded result and is not listed | step 4: the arguments take the constant's place, `constant -> scalar` (replacing the stand-in names the lower-priority transformation the change needs); no row's cue matches; no code owns addition (if one did, calling it, the reuse kind, would come first) | steps 5-7: `constant -> scalar`; no overlay, no impasse | GREEN: constant -> scalar -- ... | A2: under the base text `return 5` (`nil -> constant` #2) was also a candidate and outranked `return a + b`; it now cannot enter the list
walk | Fake It (you can say the rule, not yet the code) | listed: the constant `return 5`, which done check 3 allows | step 4: `nil -> constant`, no kind | GREEN: nil -> constant -- ...; tddux-red's next example drives it out
walk | Triangulate, add(2, 3) (you cannot yet say the rule) | listed: the smallest change for this example, `return 5` | step 4: `nil -> constant` | generalize only when a second example asks (inside the loop, tddux-red's next test; outside it, a second example named before the GREEN line)

### Other fixes (C1-C10)

F20 | shipped-contract 'the error-path leaf raises unless failures are already values, translates only on a named error, and refactors only what no caller sees' (new) | red: `[0, 0, 0]` for `[1, 1, 1]` / `# fail 1` | green: The move says an error result counts only where the code already reports failures as values, otherwise the green raises (C1); a library's error is translated only when the test names a different one, otherwise it passes through (C2); a narrower type or message format comes from a test, and an error class of its own that changes nothing a caller sees may come from the refactor step (C3) | refactor: none
F21 | shipped-contract 'every level-two heading in a kind leaf has a blank line before it' (new) | red: `['kind-error-path.md: ## The move']` for `[]` / `# fail 1` | green: blank line before `## The move` (C8) | refactor: none
F22 | shipped-contract doneCheckPhrases row `an edit that the transformation or kind the step picked (the one its green line will name) does not need` (replaces `... the transformation the step picked ...`) | red: `# fail 1` (the phrase is absent from green-done.md) | green: done check 5 names the kind beside the transformation (C5) | refactor: none
F23 | loop-text 'tddux-green and green-done.md treat a kind as a move of its own, and tddux-refactor names the move it undoes' (new) | red: `# fail 1` (each of the six counts 0 on the old text) | green: "A kind's GREEN line never takes the deviation clause." in SKILL.md and green-done.md (C5); "Doing the step" picks "the transformation from the list in references/transformations.md, or the kind from references/kinds.md (steps 2 to 7)" and advice-only names "the named move" (C5); green-done.md "No single kind's own move name holds ...; the two-moves form joins two names with ` + `" (C4); tddux-refactor "naming the move and the test it broke" (C6) | refactor: none
prose | C7: the "NOT priority-ranked" and "IS ranked" capitals went with root cause A (F9 pins their absence)
prose | C9: rewrap only, no pin: green-done.md check 4's long line, the deviation-clause paragraph; SKILL.md's stop-list paragraph, the GREEN-line paragraph and step 7(b)'s long line. Every pin on those sentences matches across line breaks (`\s+`), and the rewrapped files pass
refactor | C10: shipped-contract `doingGreenLine` read inside the kind-leaf GREEN example test, not at module load; no pin changes; the test passes as before

Fix round verify (worktree, after the last change):
- `node --test` on loop-text.test.ts, shipped-contract.test.ts, leaf-read-text.test.ts, check-skills.test.ts: exit 0 each
- check-skills.ts: `check-skills: OK - 4 skills, 9 example lines, 6 grader definitions`
- check-provenance.ts: `[OK] no planning notes in 200 files`; check-citations.ts: `[OK] no citations in 200 files`
- check-hygiene.ts: `SUMMARY: hygiene GREEN -- ASCII + work-email (204 files) + no-verbatim (201 files) all clean`
- check-rgr-routing.ts: RGR-ROUTING GREEN; check-red-references.ts: RED-REFS GREEN; check-loop-table.ts: LOOP-TABLE GREEN, 149 states
- tsc -p tools/evals/tsconfig.json: exit 0
- Acceptance: capital-O transformations sentence 1; SKILL.md 317 lines (under 500)


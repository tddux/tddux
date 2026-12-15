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


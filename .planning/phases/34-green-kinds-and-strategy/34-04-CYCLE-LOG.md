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


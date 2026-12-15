# 34-02 cycle log

BASE: 048a3c7e5b5747d8b081f52db50d1a86178c319d

Baselines at BASE (run once from the repo root before any edit, copied verbatim):

1. `node tools/evals/check-skills.ts`: `check-skills: OK - 4 skills, 9 example lines, 6 grader definitions`
2. `node .claude/skills/tddux-red-workspace/tools/loop-table/check-loop-table.ts`:
   `SUMMARY: LOOP-TABLE GREEN -- 149 states reachable from one test's red, with no other test set aside or with one, no cycle, no dead end, no second set-aside, every edge used; test-list growth is outside the model`
3. `rg -c '' plugins/tddux/skills/{tddux-red,tddux-green,tddux-refactor,tddux-coach}/SKILL.md`:
   - `plugins/tddux/skills/tddux-refactor/SKILL.md:341`
   - `plugins/tddux/skills/tddux-coach/SKILL.md:150`
   - `plugins/tddux/skills/tddux-green/SKILL.md:287`
   - `plugins/tddux/skills/tddux-red/SKILL.md:383`
4. `rg -c "from: '" .claude/skills/tddux-red-workspace/tools/loop-table/loop-table.ts`: `24`

Each red run is `node --test --test-reporter=tap <file> --test-name-pattern=<test name>`.

## Task 1: the 500-line SKILL.md rule (tools/evals/check-skills.ts)

1 | a doing SKILL.md of exactly 500 lines gives one problem naming its count | red: `# fail 1` / `Expected values to be strictly deep-equal:` (actual `[]`) | green: Obvious Implementation: `skillLineLimit`, a `checkLength` that counts `textLines(text).length - 1` and pushes the problem at the limit, called beside `checkDescription` in `checkDoingSkill`; whole file `# fail 0` | refactor: none
test-after | a doing SKILL.md of 499 lines gives no problem | the limit itself: passed on its first run; on a seeded limit of 499 (`count >= skillLineLimit - 1`) it fails, `# fail 1`, `'plugins/tddux/skills/tddux-red/SKILL.md: 499 lines, a SKILL.md stays under 500'` against `[]`; seed removed
test-after | a CRLF SKILL.md of 500 lines gives the same one problem | CRLF counts as one line break: passed on its first run; on a seeded count that splits on each CR and each LF (`text.split(/\r|\n/)`) it fails, `# fail 1`, `1000 lines` against `500 lines`; seed removed
2 | a SKILL.md of 500 lines with no final newline gives the same one problem | red: `# fail 1` / `Expected values to be strictly deep-equal:` (actual `[]`: the count read 499) | green: subtract one for the final newline only when the text ends with one, `textLines(text).length - (text.endsWith('\n') ? 1 : 0)`; the four line-count tests `# fail 0` | refactor: none
3 | a coach SKILL.md of 500 lines gives one problem naming its count | red: `# fail 1` / `Expected values to be strictly deep-equal:` (actual `[]`) | green: `checkLength` called beside `checkDescription` in `checkCoach`; header comment names "every SKILL.md stays under 500 lines"; whole file `# fail 0` (127 tests) | refactor: none
test-after | the existing tests, the clean-repo count test included | unchanged and green in the whole-file run above

After Task 1: `node tools/evals/check-skills.ts` prints `check-skills: OK - 4 skills, 9 example lines, 6 grader definitions` (the BASE line); `tsc -p tools/evals/tsconfig.json` exits 0 with no output.

## Task 2: the loop table's green edges (loop-table.ts, loop-table.test.ts)

4 | from every state either start reaches, a state at green has refactor among its successors, so a whole first green needs no route | red: `# fail 1` / `Expected values to be strictly deep-equal:` (`[true, true]` against `[true, false]`: `everyGreenReachesRefactor` written first as `return true`, so the seeded copy whose green -> refactor edge carries `once: 'impasse'` was not caught) | green: the function walks breadth-first from `starts` with `successors` and checks every state at green has a successor at refactor; the committed half is the pin, the seeded half is the red; file `# fail 0` | refactor: none (the existing childStart walk collects steps from one start, this one states from both; merging them would rewrite an existing test for little gain)
test-after | the table has no green -> green edge: a fix in place stays inside the green step | passed on its first run; the test holds its own seeded copy (the committed edges plus an unguarded `{ from: 'green', to: 'green' }`), which the same filter finds, so the committed half fails the moment such an edge is added. Probe (scratchpad, not committed): `findings` on that seeded copy includes `cycle: red -> green -> green`, so an unguarded green -> green edge also gives a cycle finding, the way check-loop-table.test.ts already shows for an unguarded edge back to red
change | loop-table.ts | comments only, on the green -> refactor, green -> stopped and green -> impasse-set-aside edges, as the plan's "Text to write" gives them; no edge, once flag, budget, set-aside effect or step changed

After Task 2:
- `node --test loop-table.test.ts check-loop-table.test.ts`: `# fail 0` (45 tests)
- `node .claude/skills/tddux-red-workspace/tools/loop-table/check-loop-table.ts`: the BASE SUMMARY line, byte for byte (`149 states reachable`)
- `node --test .claude/skills/tddux-red-workspace/tools/workspace-layout.test.ts`: `# fail 0` (15 tests)
- `tsc -p .claude/skills/tddux-red-workspace/tsconfig.tools.json`: exit 0, no output
- `rg -c -i 'whole first green' loop-table.ts`: `1`; `rg -c "from: '" loop-table.ts`: `24` (BASE `24`)
- `git diff BASE -- loop-table.ts`: three comment hunks, no code line

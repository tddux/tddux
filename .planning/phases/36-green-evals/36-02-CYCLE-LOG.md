# 36-02 cycle log

BASE: 2c47cf109b3f5a5981be3bbfa940fa1c43468959

Baselines at BASE (each command run once):

1. `node tools/evals/check-cases.ts`: `check-cases: OK - 36 suites, 239 cases, 115 grader definitions, 115 fixtures`
2. `node --test tools/evals/green-kinds.test.ts`: 139 tests, 139 pass, 0 fail
3. `node --test tools/evals/first-skill.test.ts`: 43 tests, 43 pass, 0 fail
4. `git rev-parse HEAD`: `2c47cf109b3f5a5981be3bbfa940fa1c43468959`

Format: `<n> | <test> | red: <summary> / <failure line> | green: <change> | refactor: <name or none>`, and
`test-after | <test> | <behavior it pins>`. Each red run is `node --test --test-reporter=tap
--test-name-pattern=<pattern> <file>`, run from `tools/evals`. The plan writes the pattern after the file; on Node.js
26.13.0 an option after the file is not read and every test runs, so the pattern goes before the file here.

## Cycles

Task 1 (green-kinds.ts `kindSlug`, `kindGreenPattern`; green-kinds.test.ts row tables):

1 | kindSlug gives the leaf file name without kind- and .md (`=kindSlug`) | red: `# fail 1` / `not implemented` (the stand-in) | green: nil -> constant, `return 'error-path'` | refactor: none
2 | kindSlug gives the eleven shipped kinds these distinct slugs (`="eleven shipped"`) | red: `# fail 1` / `Expected values to be strictly deep-equal` (eleven `error-path`, size 1) | green: constant -> scalar, the leaf without `kind-` and `.md` | refactor: none
3 | kindGreenPattern row: a named move matches its line in the no-shell form (`="no-shell form"`) | red: `# fail 1` / `not implemented` (the stand-in) | green: nil -> constant, `'GREEN: error path -- '` | refactor: none
4 | kindGreenPattern row: a named move matches a line naming its own move (`="its own move"`) | red: `# fail 1` / `false !== true` | green: unconditional -> if, the named move's name, null for other forms | refactor: none
5 | kindGreenPattern row: a named move rejects a line whose test does not pass (`="does not pass"`) | red: `# fail 1` / `true !== false` | green: constant -> constant+, ` -- [^\n]+ passes` after the name | refactor: none
6 | kindGreenPattern row: a named move rejects a GREEN line that is not the last line (`="not the last line"`) | red: `# fail 1` / `true !== false` | green: constant -> constant+, `[^\n]*\s*$` after `passes` | refactor: none
7 | kindGreenPattern row: a pair matches two moves joined by " + " (`="a pair matches"`) | red: `# fail 1` / `false !== true` | green: unconditional -> if, a pair branch `GREEN: [^\n]+ \+ [^\n]+ -- ...` | refactor: none
8 | kindGreenPattern row: a pair rejects a numbered move on either side (`="either side"`) | red: `# fail 1` / `true !== false` | green: constant -> constant+, each side is the doing grader's move part `(?![\d(])(?:(?! -- )[^\n\d])+` | refactor: none
9 | kindGreenPattern row: the move taken matches any move without a digit (`="taken matches"`) | red: `# fail 1` / `false !== true` | green: unconditional -> if, a taken branch with the move part | refactor: none
10 | kindGreenPattern row: the move taken rejects a deviation clause that names a numbered move (`="deviation clause"`) | red: `# fail 1` / `true !== false` | green: constant -> constant+, the doing grader's deviation lookahead | refactor: Extract Variable (`passesLast`, the tail four branches repeated); 157 tests green after it
test-after | kindGreenPattern rows: a named move rejects a line naming another move, a numbered move, a line with no " -- " | the name and separator; seen red (`# fail 3`, `true !== false`) on a seeded named pattern `GREEN: [^\n]+ passes[^\n]*\s*$`, put back with Edit
test-after | kindGreenPattern row: a named move matches its line in the shell form | both report forms; seen red (`# fail 1`, `false !== true`) on a seeded `passes:` in place of `passes`, put back with Edit
test-after | kindGreenPattern row: a pair rejects a single move | the " + " is required; seen red (`# fail 1`, `true !== false`) on a seeded optional second move, put back with Edit
test-after | kindGreenPattern row: the move taken rejects a numbered move; kindGreenPattern for the move taken is the doing suite's own green-line pattern; kindGreenPattern gives no pattern for a kind that writes no GREEN line | the taken move part, the equality with doing-tddux-green-00's grader (so the existing `green-line-plugin-eval.json` fixture covers it) and the null for none; seen red (`# fail 3`) on a seeded taken move `[^\n]+` and an empty string for none, put back with Edit

The three row tables (`muirTestEach` over `kindRows()` by `kindSlug`), one cycle per row; each data row turns green when
its case folder lands. Until Task 2 the other ten rows of each table stay red.

11 | error-path has a doing case (`="^error-path has a doing case"`) | red: `# fail 1` / `suite doing-tddux-green-kinds: expected one folder with a suite.json ... found 0` | green: suite.json and the case `doing-tddux-green-kinds-error-path` (parsePrice must throw a RangeError on `'-3'`) | refactor: none
12 | error-path doing case grades the GREEN line its move needs (`="^error-path doing case"`) | red on a seeded wrong grader (the case had landed in cycle 11; its green-line pattern seeded as the generic move part): `# fail 1` / `Expected values to be strictly deep-equal` | green: green-line pattern put back to `kindGreenPattern` of `error path`, with its fixture `kind-green-line-error-path.json` | refactor: none
13 | error-path has at least one routing case, each tagged with its kind and owner (`="^error-path has at least one routing"`) | red: `# fail 1` / `no routing-tddux-green-kinds-error-path case` | green: suite.json and the case `routing-tddux-green-kinds-error-path` (withdraw rejects with InsufficientFunds) | refactor: none

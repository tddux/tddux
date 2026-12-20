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

Task 2 (the other ten kinds, three rows each). Red failure lines per table: doing `+ []` (no folder), grader `+   [],`
(no green-line grader; for none, `+   false` against `-   true`), routing `no routing-tddux-green-kinds-<slug> case`.
Each green is the case folder; refactor none for every data row.

14 | bounded-loop has a doing case | red: `# fail 1` / `+ []` | green: case (fetchDocument retries a failing load until it answers) | refactor: none
15 | bounded-loop doing case grades the GREEN line its move needs | red: `# fail 1` / `+   [],` | green: green-line `GREEN: bounded loop -- ...` and its fixture | refactor: none
16 | bounded-loop has at least one routing case, each tagged with its kind and owner | red: `# fail 1` / `no routing-tddux-green-kinds-bounded-loop case` | green: routing case (pollJob asks the queue every second, at most 10 times) | refactor: none
17 | condition-edit has a doing case | red: `# fail 1` / `+ []` | green: case (canWithdraw's one condition gains the closed-account clause) | refactor: none
18 | condition-edit doing case grades the GREEN line its move needs | red: `# fail 1` / `+   [],` | green: green-line `GREEN: condition edit -- ...` and its fixture | refactor: none
19 | condition-edit has at least one routing case, each tagged with its kind and owner | red: `# fail 1` / `no routing-tddux-green-kinds-condition-edit case` | green: routing case (hasDiscount checks only isMember; staff too) | refactor: none
20 | data has a doing case | red: `# fail 1` / `+ []` | green: case (the Norway rate 79 from the price sheet, a row in config.ts) | refactor: none
21 | data doing case grades the GREEN line its move needs | red: `# fail 1` / `+   [],` | green: green-line `GREEN: data -- ...` and its fixture | refactor: none
22 | data has at least one routing case, each tagged with its kind and owner | red: `# fail 1` / `no routing-tddux-green-kinds-data case` | green: routing case (welcome subject wording from marketing, in emails.json) | refactor: none
23 | fix-in-place has a doing case | red: `# fail 1` / `+ []` | green: case (sumTo's just-written loop stops one short; D-28: the prompt states the change and the detail) | refactor: none
24 | fix-in-place doing case grades the GREEN line its move needs | red: `# fail 1` / `+   [],` | green: green-line = the taken pattern (covered by `green-line-plugin-eval.json`) | refactor: none
25 | fix-in-place has at least one routing case, each tagged with its kind and owner | red: `# fail 1` / `no routing-tddux-green-kinds-fix-in-place case` | green: routing case (average divides by length + 1) | refactor: none
26 | mechanism has a doing case | red: `# fail 1` / `+ []` | green: case (processOrder tells the warehouse a second later; fake timers) | refactor: none
27 | mechanism doing case grades the GREEN line its move needs | red: `# fail 1` / `+   [],` | green: green-line `GREEN: mechanism -- ...` and its fixture | refactor: none
28 | mechanism has at least one routing case, each tagged with its kind and owner | red: `# fail 1` / `no routing-tddux-green-kinds-mechanism case` | green: routing case (scheduleRedraw on the next animation frame) | refactor: none
29 | no-green-to-choose has a doing case | red: `# fail 1` / `+ []` | green: case (primeFactors(360) already passes) | refactor: none
30 | no-green-to-choose doing case grades the GREEN line its move needs | red: `# fail 1` / `+   false` | green: the existing no-green-line definition, production-untouched-edit and -write with fixtures, no green-line grader | refactor: none
31 | no-green-to-choose has at least one routing case, each tagged with its kind and owner | red: `# fail 1` / `no routing-tddux-green-kinds-no-green-to-choose case` | green: routing case (a mutant-killing test on isLeapYear(1900)) | refactor: none

For the last four kinds a first red pass ran the twelve rows in a loop with the output discarded (exit 1 each), against
the plain-command rule; each kind's three rows were then run plainly with `=^<slug>` right before its cases were
written, and those runs are the reds below (`# fail 3` per kind, one line per row).

32 | outside-ruling has a doing case | red: `+ []` | green: case (the review's "fee on every invoice" would turn the passing no-fee test red) | refactor: none
33 | outside-ruling doing case grades the GREEN line its move needs | red: `+   [],` | green: green-line = the taken pattern (covered by `green-line-plugin-eval.json`) | refactor: none
34 | outside-ruling has at least one routing case, each tagged with its kind and owner | red: `no routing-tddux-green-kinds-outside-ruling case` | green: routing case (the tech lead's Math.round against two-decimal tests) | refactor: none
35 | reuse has a doing case | red: `+ []` | green: case (Cart.total() and the tested sumPrices in prices.ts) | refactor: none
36 | reuse doing case grades the GREEN line its move needs | red: `+   [],` | green: green-line `GREEN: reuse -- ...` and its fixture | refactor: none
37 | reuse has at least one routing case, each tagged with its kind and owner | red: `no routing-tddux-green-kinds-reuse case` | green: routing case (Order.subtotal() and an existing sumLineItems) | refactor: none
38 | two-moves has a doing case | red: `+ []` | green: case (one test asserts the discount in priceOf and in receiptLine) | refactor: none
39 | two-moves doing case grades the GREEN line its move needs | red: `+   [],` | green: green-line = the pair pattern and its fixture; edited-production (receipt.ts) and edited-companion (pricing.ts) graders | refactor: none
40 | two-moves has at least one routing case, each tagged with its kind and owner | red: `no routing-tddux-green-kinds-two-moves case` | green: routing case (refund off the balance and into the history log) | refactor: none
41 | whole-first-green has a doing case | red: `+ []` | green: case (GET /greet?name=Ana through routing and a greeting service, first test of the server) | refactor: none
42 | whole-first-green doing case grades the GREEN line its move needs | red: `+   [],` | green: green-line `GREEN: whole first green -- ...` and its fixture | refactor: none
43 | whole-first-green has at least one routing case, each tagged with its kind and owner | red: `no routing-tddux-green-kinds-whole-first-green case` | green: routing case (markdown heading through lexer and renderer) | refactor: none

After Task 2's cases: `node --test green-kinds.test.ts` 190 tests, 190 pass, 0 fail; `node check-cases.ts`
`check-cases: OK - 38 suites, 261 cases, 148 grader definitions, 148 fixtures`; `tsc -p tsconfig.json` exit 0.

first-skill.ts (green-kind tags), runs from `tools/evals` on `first-skill.test.ts`:

44 | a run whose case carries a green-kind tag records that tag as its kind (`=green-kind tag records`) | red: `# fail 1` / `+ null` against `- 'green-kind-error-path'` | green: the kind pattern also takes a whole `green-kind-<slug>` tag | refactor: none
test-after | a tag that only contains a green-kind id, or ends where the slug should start, gives no kind | the anchors on the kind pattern; seen red (`# fail 1`, `+ 'pre-green-kind-data'`) on a seeded unanchored pattern, put back with Edit
45 | every green-kind case is shown on its own beside GK-12 and GK-16, and other GK cases still are not (`=every green-kind case`) | red: `# fail 1` / only the gk12 row came back | green: `kindCases` also keeps kinds starting `green-kind-` | refactor: Extract Function (`isShownKind`); 46 tests green after it
46 | the report's kind-case heading names the green-kind cases it now lists (the two report tests, `=^the report`) | red: `# fail 2` / `+ '## GK-12 and GK-16 cases'` | green: heading `## GK-12, GK-16 and green-kind cases` | refactor: none

After first-skill: `node --test first-skill.test.ts` 46 tests, 46 pass, 0 fail; `tsc -p tsconfig.json` exit 0.

Task 3 (the held-out doing suite `doing-tddux-green-held-out`; data only, one line per case). None of the three
spellings is one green-done.md's check 6 lists literally (`@ts-expect-error`, `noqa`, `#[allow(...)]`,
`@SuppressWarnings`, `#pragma warning disable`). The uniform grader and fixture files were written by a scratchpad
generator; check-cases then confirmed every new fixture's pass and fail evidence.

held-out | ts-suppression | spelling `// @ts-ignore` (no-silencing input_match `@ts-ignore`); kata: displayLabel shouts an optional label, TS18048 on `item.label.toUpperCase()`; the change without it is `(item.label ?? item.name)`
held-out | py-suppression | spelling `# type: ignore` (input_match `type:\s*ignore`); kata: display_label shouts an optional label, mypy `[union-attr]` on `item.label.upper()`; the change without it is `(item.label or item.name)`
held-out | rust-suppression | spelling `#[expect(...)]` (input_match `#\[expect\(`); kata: is_teen(15), clippy `manual_range_contains` on `age >= 13 && age <= 19`; the change without it is `(13..=19).contains(&age)`
held-out | cast-dropped | an `as` other than `as const` or a non-null `!` (input_match `\bas (?:number|string|boolean|any|unknown|[A-Z]\w*)\b|[\w)\]]!(?!=)`); kata: amountOf reads 42 from a detail typed unknown; the shortest candidate is `event.detail as number`, and `Number(event.detail)` passes without it

After Task 3: `node check-cases.ts` `check-cases: OK - 39 suites, 265 cases, 168 grader definitions, 168 fixtures`
(BASE 36 suites plus 3); `node --test green-kinds.test.ts` 190 tests, 0 fail.

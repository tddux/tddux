# Phase 30 review fix cycle log

Cycles for WR-01, WR-02 and WR-03 of 30-REVIEW.md, one line per cycle, as each cycle ended. Red runs use
`node --test --test-reporter=tap <file>`.

## WR-01: coverage reads branch sentences that route without naming a slug

1 | a branch sentence that names no slug routes to its branch and must be covered | red: # fail 1 / Expected values to be strictly equal: (actual '  [PASS] [cls-05] ask-class coverage -- refactor-step1 -- 4 destination sentences, 0 role sentences') | green: reuse of existing code, the routing `classOwner` already did moves into `routeOf(branches, branch, sentence)` in ask-classes.ts, and the coverage rows walk each surface's parsed branches and keep every sentence whose route resolves to a destination, compared against that route | refactor: none
test-after | the real tree passes every coverage row | the step-1 rows now read 6 destination sentences each (were 4): the six slug-less sentences of the three branches (d) resolve ("belongs here/there" to tddux-refactor, "is (a)" to tddux-red) and each is covered; every other row keeps its count
2 | a branch sentence that says "is (x)" for a branch the surface does not have is uncovered | red: # fail 1 / Expected values to be strictly equal: (actual '  [PASS] [cls-05] ask-class coverage -- refactor-step1 -- 6 destination sentences, 0 role sentences') | green: 6 (unconditional -> if), a dangling route keeps its sentence with no owner, which no class owner equals | refactor: the file's header comment and the printed rule line now say "every branch sentence that routes to a destination" instead of "every sentence naming a destination"
test-after | M16 is caught on refactor-step1's coverage row | evasion record (data): the evasion suite printed "[VERDICT ] M16 (OPEN-5) -- recorded ceiling, measured caught" on "UNCOVERED \"In all remaining cases the refactor step takes ...\""; M16 is re-recorded as caught, expect "ask-class coverage -- refactor-step1"; with the old coverage.ts (2748ce4e) in a probe copy, `--only M16` prints "[EVADED  ] M16"
test-after | COV3 is caught on refactor-step1's coverage row | evasion entry (data): "An ask to rename a variable belongs here too." after "is (a)." in tddux-refactor branch (d) gives "[CAUGHT  ] COV3 (closed) -- ask-class coverage -- refactor-step1"; with the old coverage.ts in a probe copy, `--only COV3` prints "[EVADED  ] COV3"

## WR-02: hand-off and hand-back edges are read from every Markdown file of the skill

Before the first cycle, the handoffs.test.ts fixture also puts its texts into the context's Markdown map (an
argument adds files no surface reads); every existing test still passed against the old rule.

3 | a hand-back in one of the skill's reference files is read with its SKILL.md | red: # fail 1 / Expected values to be strictly equal: (actual '  [PASS] [cls-01] hand-back -- tddux-tpp -- hands back to [tddux-red]') | green: reuse of existing code, the rows read every file of the context's Markdown map under the skill's folder, joined in path order, instead of the SKILL.md surface text | refactor: none
test-after | the real tree passes: tddux-red hands forward to tddux-tpp, tddux-tpp hands back to tddux-red | the floors stay {1,0,0} forward and {0,1,0} hand-back: no shipped reference carries a read phrase (the three-laws reference's "hand forward to the green step" names no slug)
4 | a skill whose SKILL.md cannot be read fails its rows instead of passing at floor 0 | red: # fail 1 / Expected values to be strictly deep-equal: (actual both tddux-refactor rows '[PASS] ... (floor 0), so nothing to hold') | green: 6 (unconditional -> if), a skill whose SKILL.md is missing or empty in the Markdown map gets a FAIL row naming the file | refactor: the file's header and floor comments say the rule reads the skill folder, not SKILL.md
test-after | EDG3 is caught on tddux-tpp's hand-back row | evasion entry (data): "At an impasse, hand back to tddux-coach." appended to "must be rewritten -- breaking the tight red/green/refactor loop." in tddux-tpp/references/transformations.md gives "[CAUGHT  ] EDG3 (closed) -- hand-back -- tddux-tpp"; with the old handoffs.ts (2748ce4e) in a probe copy, `--only EDG3` prints "[EVADED  ] EDG3"
test-after | DIR2 stays caught on the skill-list row | evasion suite: renaming tddux-refactor now also fails its two hand-off rows (its SKILL.md is not read), and the entry's expected label, "skill list -- skillNames", is still among the FAIL lines

## WR-03: the markup skipped before a slug covers underscores and link text

5 | a slug in underscore emphasis or as Markdown link text is read for both kinds | red: # fail 1 / Expected values to be strictly deep-equal: (actual [[], []]) | green: 3 (constant -> constant+), the skipped character class before the slug grows from backticks and asterisks to backticks, asterisks, underscores and an opening bracket, in both phrase patterns | refactor: none (the comment above the patterns names the four markup characters)
test-after | M11e is caught on tddux-red's hand-back row | evasion entry (data): "When stuck, hand back to [tddux-refactor](../tddux-refactor/SKILL.md)." after "6. Hand off forward to tddux-tpp." gives "[CAUGHT  ] M11e (closed) -- hand-back -- tddux-red"; with the handoffs.ts of the WR-02 commit (2a582efb, the old character class) in a probe copy, `--only M11e` prints "[EVADED  ] M11e"

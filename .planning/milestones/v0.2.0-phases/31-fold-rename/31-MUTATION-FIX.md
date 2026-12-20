# Phase 31 mutation fix (round 1)

Mutants from Evals mutation run 49290138232 on 0972c204, mapped to today's code (branch base 8e5746c1). Each row
is one mutant location as Stryker printed it at 0972c204: killed (by which test), gone (its code no longer exists), or
equivalent (no caller can observe a difference; reason and proposed fix given). Stryker was not run here (CI runs
it). "Measured" means the mutant was applied by hand and the named test failed while every other test of the file
still passed on the restored code; "reasoned" means the kill was read from the code, not run.

The log holds 176 distinct survived or no-coverage mutants: green-asks.ts 28, run-set.ts 2, names.ts 2,
check-names.ts 1, parity-0-1-1.ts 3, grade.ts 5, aggregate.ts 1, variants.ts 15, first-skill.ts 119.
31-MUTATION.md did not list the three parity-0-1-1.ts survivors of shard i.

Open for Lars or the orchestrator (equivalent or unreachable mutants that need a production change other than a
deletion, or a disable comment): the rows marked **OPEN** below, 15 in all (see Totals).

Commits on this branch: 568003f0 and 932d7afd (green-asks.ts), 6020ef0d (parity-0-1-1.ts), be60bf65 (grade.ts),
0c757b6d and 774a9211 (variants.ts), 9ce89a94 and 79037da7 (first-skill.ts). The refactor commits delete only
equivalent code, and every test file they touch still passes.

## Phase 31 files

### green-asks.ts (28)

Line numbers are unchanged since 0972c204 (only the header comment and the writeArmSuites default changed).

| Location | Mutant | Result |
|----------|--------|--------|
| 327:22 | `consultArm = true` | gone: equivalent, removed by 932d7afd (see below) |
| 329:11 | first clause `true && skill === 'tddux-tpp'` | gone: equivalent, removed by 932d7afd |
| 329:25 | `consultArm && true && ...` | gone: equivalent, removed by 932d7afd |
| 329:109 | `arm === 'tpp-consult-only' && true && skill === 'tddux-green'` | gone: equivalent, removed by 932d7afd |
| 329:79 | `(true && skill === 'tddux-green')` | killed: "under green-consults-tpp a TPP-named case grades tddux-green quiet, ..." (measured) |
| 329:79 | `arm === 'tpp-consult-only' \|\| ...` | killed: same test (reasoned) |
| 329:79 | `(true && owner === 'tddux-tpp' && skill === 'tddux-green')` | killed: same test (reasoned) |
| 362:27 | `body === null \|\| (false)` | killed: "a near-miss ask that carries a twin still gets no twin case" (measured) |
| 393:9 | `false ? [] : [mkdir ...]` | killed: "a scaffold script for files at the top level makes no folder" (measured) |
| 393:32 | `["Stryker was here"]` (no coverage) | killed: same test (reasoned) |
| 393:28 | `folders.length === -1` | killed: same test (reasoned) |
| 407:82 | `writeFileSync(..., {})` (no mode 0o755) | killed on Linux: "every twin scaffold script is executable" (skipped on Windows, which keeps no execute bit; reasoned) |
| 411:5 | `if (false)` | killed: "run as a script, the generator writes the committed pair ... and prints each case count" (reasoned) |
| 411:53 | isMain block removed (no coverage) | killed: same script test (reasoned) |
| 412:16 | `root = ''` (no coverage) | killed: same script test; the run writes under `/evals/tddux`, fails, and the status and output differ (reasoned) |
| 415:7 | `if (true)` (no coverage) | killed: same script test, which expects exit 0 (reasoned) |
| 415:7 | `problems.length >= 0` (no coverage) | killed: same script test (reasoned) |
| 415:7 | `problems.length <= 0` (no coverage) | killed: same script test (reasoned) |
| 415:25 | `problems.length > -1` (no coverage) | killed: same script test (reasoned) |
| 415:7 | `if (false)` (no coverage) | **OPEN**, unreachable: the guard fires only when greenAsks fails setProblems, and greenAsks is a constant the test "the case source list passes the set check ..." already holds to `[]` |
| 415:25 | `problems.length > 1` (no coverage) | **OPEN**, unreachable, same reason |
| 415:28 | throw block removed (no coverage) | **OPEN**, unreachable, same reason |
| 416:21 | empty error message (no coverage) | **OPEN**, unreachable, same reason |
| 416:78 | `problems.join("")` (no coverage) | **OPEN**, unreachable, same reason |
| 420:15 | `console.log('')` (no coverage) | killed: script test asserts stdout (reasoned) |
| 420:73 | base count with `twin = true` (no coverage) | killed: script test, 19 vs 15 cases (reasoned) |
| 421:15 | `console.log('')` (no coverage) | killed: script test (reasoned) |
| 421:76 | twin count with `twin = false` (no coverage) | killed: script test (reasoned) |

consulted() (932d7afd): a sibling is never the case's owner, and only the consult arms hold both tddux-green and
tddux-tpp, so tddux-tpp as a sibling always meant a consult arm with a tddux-green owner, and tddux-green as a sibling
always meant a tddux-tpp owner. The function is now `skill === 'tddux-tpp' || (arm === 'tpp-consult-only' && skill
=== 'tddux-green')`; every case written is unchanged (the byte-for-byte drift test passes), and each mutant of the new
form is killed by the consult tests (reasoned: `false ||` by "under %s a tddux-green case leaves tddux-tpp
ungraded", the second clause by the new green-consults-tpp test and the tpp-consult-only grader-name tests).

The five unreachable guard mutants (415-416): proposed fix, Claude's recommendation: delete the guard in the isMain
block, since the set-check test already fails the build on a bad list and the generator is only run from a checkout
whose tests pass; the alternative is a `// Stryker disable next-line` block with that reason. Either is a production
change beyond what this brief allowed without a ruling, and deleting a guard loosens a gate, so it is left for Lars.

### run-set.ts (2)

Line numbers unchanged since 0972c204.

| Location | Mutant | Result |
|----------|--------|--------|
| 203:113 | `cases ?? ["Stryker was here"]` | **OPEN**, equivalent: an extra name holding no skill token has generation `renames.length`, which never lowers the `Math.min` |
| 205:84 | `existsSync(dir) ? readdirSync(dir) : ["Stryker was here"]` | **OPEN**, equivalent, same reason |

Proposed fix for 205: `modelDirs.filter((dir) => existsSync(dir)).flatMap((dir) => readdirSync(dir))` has no array
literal (a small rewrite, not a deletion, so not made). 203 has no deletion that removes it; proposed:
`// Stryker disable next-line ArrayDeclaration: a name with no skill token cannot lower the generation`.

### names.ts (2)

| Location | Mutant | Result |
|----------|--------|--------|
| 35:28 | cache hit block removed | gone: the WeakMap cache (mapsOf) was removed after 0972c204 |
| 43:3 | `mapsByTable.set(...)` removed | gone: same |

### check-names.ts (1)

| Location | Mutant | Result |
|----------|--------|--------|
| 138:43 | binary file `["Stryker was here"]` in place of `[]` | **OPEN**, equivalent: the inserted line holds no old name, so it adds no hit |

Proposed fix: fold the ternary into the hit list, `const lineHits = text.includes('\0') ? [] : lines.flatMap(...)`,
so the literal mutant would add a string where a hit belongs and fail the scan; or a `// Stryker disable next-line
ArrayDeclaration` with the reason above. Not made: a rewrite, not a deletion.

### parity-0-1-1.ts (3)

The file changed after 0972c204 (descriptionProblems, releaseText); old lines 54 and 96 are now 55 and 125.

| Location (at 0972c204) | Mutant | Result |
|------------------------|--------|--------|
| 25:35 | `token.to = ""` | killed: "the token map reads the 0.1.1 slug tddux-tpp as tddux-green" (measured); the other fixtures took both slugs from parityRules, so they moved with the mutant |
| 54:35 (now 55) | `head = rules.free.first - 0` | killed by a test added after 0972c204: "a frontmatter key inserted before the description is a difference" (measured) |
| 96:27 (now 125) | `problems.length > 1` | killed: "the CLI prints a single difference and exits 1" (measured) |

## Older files (Phase 29 debt)

### grade.ts (5)

Line numbers unchanged since 0972c204.

| Location | Mutant | Result |
|----------|--------|--------|
| 142:59 | `recordedRoot(..., "")` | killed: "recordedCaseVersion refuses a case path it cannot place and a case its recorded tree does not hold" (reasoned: the message names "the case") |
| 144:7 | `if (false)` | killed: same test; git rev-parse in a folder that is no repository throws another message (reasoned) |
| 144:16 | `tree === ""` | killed: same test (reasoned) |
| 144:24 | throw block removed (no coverage) | killed: same test (reasoned) |
| 145:21 | empty error message (no coverage) | killed: same test (reasoned) |

### aggregate.ts (1)

| Location | Mutant | Result |
|----------|--------|--------|
| 432:32 | `'working tree'` to `""` (no coverage) | **OPEN**, equivalent: the label is only compared for being distinct from a recorded version (two object ids joined by `:`), and the error names only the count of versions |

Proposed fix: `// Stryker disable next-line StringLiteral: the label only has to differ from a recorded version`, or
use `row.casesTree` itself (null) as the working-tree version, which has no literal to mutate. Not made: not a
deletion.

### variants.ts (15)

Line numbers unchanged since 0972c204 until 774a9211, which removed line 172.

| Location | Mutant | Result |
|----------|--------|--------|
| 82:17 | `at >= 0` | killed: "a tddux-tpp that holds the line above its frontmatter or right after its closing marker gives one pairing problem" (measured) |
| 82:22 | `at > -1` | killed: same test (reasoned, same as `>= 0`) |
| 82:22 | `at > 1` | killed: "a tddux-tpp that holds the line as its first frontmatter line gives no pairing problem" (measured) |
| 82:27 | `at <= lines.indexOf('---', 1)` | **OPEN**, equivalent: `at` indexes the user-invocable line and the right side a `---` line, so they are never equal, and with `at > 0` the right side is never -1 |
| 82:46 | `indexOf("", 1)` | killed: the above/after test and "after an empty frontmatter the line is in the body, even above a later --- rule" (measured) |
| 82:53 | `indexOf('---', 2)` | killed: "after an empty frontmatter the line is in the body, ..." (measured) |
| 101:78 | `["Stryker was here"]` when a pairing branch is missing (no coverage) | killed: "without the tpp-consult-only branch the pairing is not checked" (reasoned) |
| 141:25 | `trees.slice(index + 2)` | killed: "two arms next to each other in the arm order with the same plugin tree give one problem naming both" (measured) |
| 148:19 | `.filter(...)` removed on the diff names | killed: "tpp-consult-only on the same tree as green-consults-tpp gives the pairing problem once, beside the shared tree" (measured) |
| 148:123 | `.filter((path) => true)` | killed: same test (measured) |
| 148:132 | `path !== "Stryker was here!"` | killed: same test (reasoned, same as removal) |
| 170:5 | ls-tree `.filter(...)` removed | gone: equivalent, the filter was deleted in 774a9211 |
| 172:25 | `.filter((name) => true)` | gone: equivalent (measured: the mutant passed every test), deleted in 774a9211 |
| 172:34 | `name !== "Stryker was here!"` | gone: equivalent, deleted in 774a9211 |
| 176:16 | `true ? [[path, stdout]] : []` | killed: "a skill folder without a SKILL.md counts as missing" (measured) |

774a9211: the empty name `git ls-tree` lists for a skills folder with no subfolder makes `git show
<sha>:.../skills//SKILL.md` exit non-zero (measured locally), which the status check already drops; the new test "a
skills folder that holds no skill folder, only a file, gives every skill of the arm as missing" pins that reliance.
Proposed for 82:27: `lines.slice(1, lines.indexOf('---', 1)).includes(...)`-style rewrite, or a disable comment; not
made.

### first-skill.ts (119)

Line numbers unchanged since 0972c204 (the file did not change before this branch). Locations that share a result
are listed together; the count in brackets is the number of mutants at those locations. Tests are in
first-skill.test.ts, added in 9ce89a94.

| Locations | Mutants | Result |
|-----------|---------|--------|
| 25:15 | usage `""` [1] | killed: "the command refuses no run set and two, with the usage line" (reasoned) |
| 29:10, 30:29 | Skill filter removed or `true` [2] | killed: "only Skill calls count, not another tool whose input names a skill" (reasoned) |
| 34:58 | prefix regex without `^` [1] | **OPEN**, equivalent for every plugin name: unanchored, the first `[\w-]+:` still starts at 0 for a name of word characters, dashes and colons; it differs only for a prefix such as `a.b:` or `:x:`. Proposed: `// Stryker disable next-line Regex` with that reason |
| 53:79 | `first === 'tddux-green'` to `true` [1] | killed: "under tpp-consult-only a TPP-named run that loads another skill first and then tddux-tpp fails" (measured) |
| 100:7 | `state === 'died'` to `true` [1] | gone: equivalent, deleted in 79037da7 (a refusal lives in raw/, which makes runState say died, and unfinishedStatus only sees runs with no result) |
| 100:101 | exit-prefix regex without `^` [1] | **OPEN**, equivalent: without `^` a match can only lie inside the text, and then the text does not start with the limit wording either way. Proposed: `// Stryker disable next-line Regex` with that reason |
| 100:101 | `[^:]*` to `[^:]` [1] | killed: "a refusal behind an exit code of several digits that names a usage limit is a limit stop" (reasoned) |
| 112:48, 114:16 | case key `""`, run count not kept [2] | killed: "each row counts its case's planned runs and its cell's runs per model, and reads only a whole tag as a group or kind" (112 measured, 114 reasoned) |
| 120:65, 127:28, 127:38 (x3), 129:32 (x2) | no-group `""`, cell lookup mutants, kind regex without `^` or `$` [7] | killed: same test (127 `true` measured, rest reasoned) |
| 140:84, 140:120, 140:133 (x2), 140:143 | unfinished row fields stub, modelsUsed, costUsd +-1, calls [5] | killed: "an unfinished run is not a stub and has no model, cost, call or outcome" (reasoned) |
| 224:23 | `rows[1]?.kind` [1] | killed: "a GK-12 case of one run is shown on its own" (reasoned) |
| 284:57, 314:22, 314:55, 329:39 | near-miss avoid rate `true`, pair filter removed or `true`, avoid pass `false` [4] | killed: "each arm x model is summed over its own cases, avoid passes included, and the near-miss avoid rate counts only avoid passes" (reasoned) |
| 298:23, 298:46, 300:82 | A1 model filter removed or `true`, `!== 'via-green'` [3] | killed: "A1 counts each model over its own runs, a via-green run as reached and a failed one not" (reasoned) |
| 317:73 | `run.status === 'done'` to `true` [1] | **OPEN**, equivalent: an unfinished row always has outcome and avoid null (readRuns builds it so), so counting it changes no count. Proposed: delete `run.status === 'done' &&`, which makes summarize trust that row shape |
| 321:28, 322:32 | pair fallback literals, no coverage [2] | **OPEN**, unreachable: every pair comes from a case, so `first` is never undefined. Proposed: derive each pair from its first case so no fallback literal exists, or a disable comment |
| 349:20, 349:43 | base-run filter removed or `true` [2] | killed: "a Sonnet case is expanded on its base runs alone, so an unfinished fourth run does not hold it back" (reasoned) |
| 362:10, 362:27, 362:31, 362:32, 370:5, 371:29 (x2), 372:5, 373:5, 374:5, 376:5, 377:5, 377:31, 377:35, 377:127, 378:5, 384:20, 384:83 (x3), 385:22, 385:51, 386:20, 386:49, 390:5, 392:5, 393:5 to 400:5 (8), 402:5, 403:5, 404:64, 405:5 to 409:5 (5), 410:26, 410:35, 411:5, 412:5, 413:5, 415:5, 416:5, 417:5, 418:122, 419:5 to 423:5 (5), 426:96, 426:105, 426:126 (x2), 426:130, 426:180, 428:5 | listOrNone, armModelSection and renderReport literals, sums and filters [63] | killed: the two whole-report tests, "the report of a run set with nothing expanded, unfinished or in A1 says None. in each list" and "the report lists every A1 model, GK case, expanded case, unfinished and stale run and finished run, each on its own line", which compare the full text (384 `>=` measured, rest reasoned) |
| 440:102, 455:50, 459:7, 468:8 | `--write` default true, `["Stryker was here"]` without --expand, `if (true)` write, `trimStart` [4] | killed: "without --write or --expand the command writes nothing and ends on the last line of the report" (reasoned) |
| 445:28, 445:49 | second positional allowed [2] | killed: "the command refuses no run set and two, with the usage line" (reasoned) |
| 480:7 (x2), 480:36 (x2) | recheck.json write condition [4] | killed: "--expand writes recheck.json with a single new key, and none when no case expands and none was there" (`> 1` measured, rest reasoned) |
| 487:5, 487:53, 488:7, 489:35, 489:54 (x2), 489:94, 490:7, 492:19, 493:5, 494:24 | isMain block, most no coverage [11] | killed: "run as a script, the command prints its lines and exits 0, or prints the error and exits 1" (reasoned) |

Tally: 113 killed, 1 gone, 5 OPEN (34:58, 100:101 `^`, 317:73, 321:28, 322:32).

## Totals

| File | Mutants | Killed | Gone | OPEN |
|------|--------:|-------:|-----:|-----:|
| green-asks.ts | 28 | 19 | 4 | 5 (unreachable guard) |
| run-set.ts | 2 | 0 | 0 | 2 (equivalent) |
| names.ts | 2 | 0 | 2 | 0 |
| check-names.ts | 1 | 0 | 0 | 1 (equivalent) |
| parity-0-1-1.ts | 3 | 3 | 0 | 0 |
| grade.ts | 5 | 5 | 0 | 0 |
| aggregate.ts | 1 | 0 | 0 | 1 (equivalent) |
| variants.ts | 15 | 11 | 3 | 1 (equivalent) |
| first-skill.ts | 119 | 113 | 1 | 5 (3 equivalent, 2 unreachable) |
| all | 176 | 151 | 10 | 15 |

The 15 OPEN mutants keep the run below 100 until each gets the proposed production change or a `// Stryker disable`
comment with its reason; that choice is Lars's (or the orchestrator's, if Lars's rules already cover disable
comments for equivalent mutants). Every claim above that says "reasoned" was not run under Stryker; the next CI
mutation run is the check.

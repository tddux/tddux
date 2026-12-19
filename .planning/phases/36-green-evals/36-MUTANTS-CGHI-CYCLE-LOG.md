# Phase 36: surviving mutants of Evals mutation rows c, g, h and i -- cycle log

Mutants from CI run 50517471417 (commit 98eaa907). One cycle per mutant, run from `tools/evals` with
`node --test <file>.test.ts`. The red step for a mutant-killing test: the new or extended example passes on the real
code, the mutant is applied by hand with the Edit tool (checked with `git diff`), the test file is run and the example
is seen failing, then the line is restored with the Edit tool. After the last mutant of a source file, `git diff
--stat <source>` showed no change left and the whole test file passed. The production code already had every
behaviour unless a cycle says otherwise, so each example pins existing behaviour.

Each entry: mutant (place, change) -- killing test -- failure seen on the mutant -- passing seen on the real code.

## post-session.ts (killing tests in post-session.test.ts)

1. 21:70 `entry.endsWith('/')` -> `endsWith("")` -- "hashRunFolder reads a testPaths entry without a trailing / as
   one file, not as a folder" -- fails: `test/a.spec.ts` read as a test file under the entry `test` -- passes (15/15).
2. 75:36 GREEN regex without `^` -- "lastGreenCount reads the count of the last GREEN line ..." (new item: a GREEN
   line quoted mid-line) -- fails: actual 5, expected null -- passes.
3. 75:36 `(\d+)` -> `(\d)` -- same test (new item: `12 tests green`) -- fails: actual null, expected 12 -- passes.
4. 41:27 `z.int().min(0)` -> `min(-1)` -- "postRecordSchema refuses a negative test count" -- fails: the record with
   `passed: -1` parses -- passes.
5. 120:7 `specs.some` -> `specs.every` -- "runPostStep records a held-out run that did not run when the run folder
   already holds a held-out path ..." (new step: two held-out files, one present) -- fails: `Error: no canned run for
   vitest run test/new.spec.ts test/a.spec.ts ...` (the held-out run started) -- passes.
6. 131:11 `if (!existsSync(folder))` -> `if (true)` -- "runPostStep removes a held-out file it wrote into a folder the
   run folder has, and leaves that folder and its files" -- fails: `test/a.spec.ts` gone (actual false, expected true),
   since the existing `test/` was recorded as made and removed -- passes.
7. 132:36 `mkdirSync(folder, { recursive: true })` -> `mkdirSync(folder, {})` -- "runPostStep makes every missing
   folder above a held-out file and removes the topmost one it made" -- fails: `ENOENT ... mkdir ...\test\deep\held-out`
   -- passes.
8. 132:49 `recursive: true` -> `recursive: false` -- same test -- fails: same ENOENT -- passes.
9. 143:31 held-out file removal loop emptied -- "runPostStep removes a held-out file it wrote into a folder the run
   folder has ..." -- fails: `test/held-out.spec.ts` left (actual true, expected false) -- passes.
10. 144:14 the removed path `${cwd}/${path}` -> an empty template string -- same test -- fails: same (file left) -- passes.
11. 144:32 `{ force: true }` -> `{}` -- "runPostStep records a held-out run whose tests removed their own files and
    folder" -- fails: `ENOENT ... lstat ...\test\held-out\x.spec.ts` -- passes.
12. 144:41 `force: true` -> `force: false` -- same test -- fails: same ENOENT -- passes.
13. 148:48 folder `force: true` -> `force: false` -- same test -- fails: `ENOENT ... lstat ...\test\held-out` -- passes.

## regrade.ts (killing tests in regrade.test.ts)

14. 42:24 `changed.length > 0` -> `> 1` -- "regradeRuns refuses a run whose case changed in a single path beyond the
    graders" -- fails: `Missing expected exception` (the run was regraded) -- passes (10/10).
15. 76:78 `refused.join('\n')` -> `join("")` -- "regradeRuns names each refused run on a line of its own" -- fails: the
    two refusal lines run together -- passes.
16. 79:47 `'refused' in entry` -> `"" in entry` -- EQUIVALENT. Every refused entry already threw at line 76, so no
    entry reaching line 79 has a `refused` key, and both forms keep every entry; the check is there to narrow the
    union type. Measured: the mutant applied, `regrade.test.ts` passed 10/10. Recorded with a
    `// Stryker disable next-line StringLiteral` comment that gives this reason; no test written.

## grade.ts (killing tests in grade.test.ts, and check-cases.test.ts for 218)

17. 75:32 `attempts` error `'must be true or false'` -> `""` -- "a tool_used grader with attempts: true counts the
    attempts ..." (new assertion: `attempts: 'yes'` refused with `attempts must be true or false`) -- fails: message
    ends `attempts ` -- passes (57/57).
18. 75:23 `{ error: ... }` -> `{}` -- same assertion -- fails: message ends `attempts Invalid input: expected boolean,
    received string` -- passes.
19. 166:46 `recordedRoot(caseDir, from, 'the case')` label -> `""` -- "changedBeyondGraders refuses a cases tree it
    cannot read, before or after, naming the case and the tree" -- fails: `cannot read  from the cases tree one-tree`
    -- passes.
20. 167:43 same label for `to` -> `""` -- same test (second assertion) -- fails: same message -- passes.
21. 249:28 count_matches `failed === 0` -> `true` -- "count_matches passes only when ..." (new item: status 0, passed
    4, failed 1) -- fails: actual true, expected false -- passes.
22. 259:59 held_out_passes `heldOut.failed === 0` -> `true` -- "held_out_passes passes a held-out run ..." (new item:
    status 0, passed 1, failed 1) -- fails: actual true, expected false -- passes.
23. 218:92 `slimOnlyGrader` `def.type === 'held_out_passes'` -> `false` -- check-cases.test.ts "count_matches needs a
    suite testCommand, ... neither grades on plugin-eval" (new step: a held_out_passes grader in the plugin-eval case)
    -- fails: the problem `grader held is held_out_passes, which only a slim suite can grade` missing -- passes (66/66).

## check-cases.ts (killing tests in check-cases.test.ts)

24. 86:40 `def.type === 'held_out_passes'` -> `false` -- "count_matches needs a suite testCommand, ..." (new
    assertion: held_out_passes with no testPaths) -- fails: `expected a problem matching .../grader held reads
    raw\/post\.json, and suite apply-x lists no testPaths.../` -- passes (66/66).
25. 250:27 substance names filter removed -- "a plugin-eval substance list naming a grader that no case of the suite
    has is a problem" (new step: `said-red`, a grader of a case of another suite) -- fails: actual `[]` -- passes.
26. 250:54 filter predicate -> `true` -- same test -- fails: actual `[]` -- passes.
27. 443:11 `lintCase.suite.backend === 'slim'` -> `true` -- "count_matches needs a suite testCommand, ..." (new
    assertion: the plugin-eval case gets only the two slim-only problems) -- fails: four post-step problems added
    for doing-x-01 -- passes.
28. 215:11 `suite.backend === 'slim' && ...` -> `true && ...` -- DEAD CODE, source fix. `readSuite` (cases.ts 215)
    refuses a target on any backend but slim, pinned by cases.test.ts (`pe-target`), so every suite reaching the
    check with a target is slim. Measured: the mutant applied, check-cases.test.ts 66/66 and cases.test.ts 21/21
    passed. Fix: the condition is removed (`if (suite.target !== null && !templates.has(suite.target))`) and the
    comment says readSuite refuses a target on any other backend. After the fix check-cases.test.ts passes 66/66.

## aggregate.ts (killing tests in aggregate.test.ts)

29. 522:41 `outFiles(rawDir).at(-1)` -> `at(-0)` -- "the Undo hashes section reads the reply of the latest --out file,
    so a resumed run that ends on a GREEN line is no undo" -- fails: an undo row for apply-r-01 (the first part's
    reply has no GREEN line) -- passes (64/64).
30. 523:42 `latest === undefined ? ''` -> `"Stryker was here!"` -- EQUIVALENT. `reply` is only tested against the GREEN
    line pattern, which neither `''` nor any stand-in text without `GREEN: ` matches.
31. 523:100 `result.result ?? ''` -> `?? "Stryker was here!"` (NoCoverage) -- EQUIVALENT for the same reason.
    Measured for 30 and 31: both mutants applied together, aggregate.test.ts passed 64/64. Recorded with one
    `// Stryker disable next-line StringLiteral` comment giving the reason; no test written.
32. 547:26 raw folder pattern without `^` -- "the Spend section counts a run folder below a set-aside folder or with a
    run number of any length, and no folder deeper in the run set" -- fails: actual `[3, 1.75]`, expected
    `[2, 0.75]` (the `copies/...` folder counted) -- passes.
33. 547:26 `set-aside-[0-9]+` -> `set-aside-[0-9]` -- same test -- fails: actual `[1, 0.5]` (set-aside-12 left out)
    -- passes.
34. 547:26 `run-[0-9]+` -> `run-[0-9]` -- same test -- fails: actual `[1, 0.25]` (run-12 left out) -- passes.
35. 549:61 side `costUsd` `.catch(0)` -> `.catch(1)` -- "the Spend section reads a plugin-eval side cost that is not a
    number as 0" -- fails: usd 1.75, expected 0.75 -- passes.
36. 549:61 `.catch(0)` -> `.catch(-1)` -- same test -- fails: usd -0.25 -- passes.
37. 549:96 `judgeCostUsd` `.catch(0)` -> `.catch(1)` -- same test -- fails: usd 1.75 -- passes.
38. 549:96 `.catch(0)` -> `.catch(-1)` -- same test -- fails: actual -0.25, expected 0.75 -- passes.
39. 574:19 `Math.max(0, ...)` -> `Math.max(-1, ...)` -- "the Spend section counts a slim run with no --out file, or with
    no cost in it, at no cost" -- fails: usd -1, expected 0 -- passes.
40. 574:114 `total_cost_usd ?? 0` -> `?? 1` -- same test -- fails: usd 1, expected 0 -- passes.
41. 574:114 `total_cost_usd ?? 0` -> `?? -1` -- EQUIVALENT as written: the `Math.max(0, ...)` floor hides any negative
    stand-in. Measured: the mutant applied, aggregate.test.ts passed 64/64. Source change, behaviour kept: the line
    now reads `Math.max(0, ...outFiles(rawDir).flatMap((file) => ... total_cost_usd ?? []))`, so a part with no cost
    is left out instead of read as 0, which gives the same maximum and leaves no literal whose change is hidden. The
    new line's array mutant (`?? ["Stryker was here"]`) was applied and killed by the test of 39 and 40 (usd NaN),
    and so was `Math.max(-1, ...)` on the new line (the 39 mutant again); the `?? 0` literal of 40 and 41 no longer
    exists. The rewritten line passes 64/64.
42. 717:54 `'No run has a verdict.'` -> `""` -- "the All graders section says so when no run has a verdict" -- fails:
    section `'\n## All graders\n\n\n'` -- passes.
43. 741:97 `spend.unread.join(', ')` -> `join("")` -- "the Spend section lists several unread run folders on one line,
    comma-separated, and a blank line after it" -- fails: `.../run-1head/...` -- passes.
44. 741:107 the blank line `''` after the unread line -> `"Stryker was here!"` -- same test -- fails: the section holds
    `Stryker was here!` where the blank line was -- passes.

## slim.ts (killing tests in slim.test.ts)

45. 234:21 the no-started.json message -> an empty template string (NoCoverage) -- "settleSlim fails a finished run
    whose raw/pre.json has no raw/started.json naming its working folder" -- fails: refused.txt reads `exit 0: ` with
    no reason -- passes (70/70).
46. 318:17 `.sort()` of the held-out paths removed -- "readCaseInputs keeps the held-out files as bytes read before any
    spawn, ..." (new step: `z.spec.ts` at the top and `a/a.spec.ts` below a folder) -- fails: `z.spec.ts` first, since
    recursive readdir lists a folder's own entries before its subfolders' -- passes.
47. 320:74 `.replaceAll('\\', '/')` -> `.replaceAll('\\', "")` -- EQUIVALENT ON LINUX, where the mutation run is: a
    Linux `parentPath` holds no backslash. On Windows the existing example kills it (measured: `ENOENT ... open
    ...\held-out\ec.ts`). Source change, behaviour kept: the path is now `relative(folder, join(entry.parentPath,
    entry.name)).replaceAll(sep, '/')`, the form aggregate.ts already uses, so the replaced separator is the one each
    platform writes. Measured on Windows: the rewritten line passes 70/70, and its mutant `.replaceAll(sep, "")` fails
    the same test. On Linux `sep` is `/`, so that mutant turns `test/b.spec.ts` into `testb.spec.ts` (inferred, not
    run on Linux).

## first-skill.ts (killing test in first-skill.test.ts)

48. 132:32 green-kind tag regex `(?:-[a-z]+)*` -> `(?:-[a-z]+)` -- "a green-kind tag of one word, or of three, records
    that tag as its kind" -- fails: actual `[null, null]`, expected `['green-kind-data', 'green-kind-no-green-to']`
    -- passes (47/47).

## green-kinds.ts (killing test in green-kinds.test.ts)

49. 85:27 `/^kind-/` -> `/kind-/` -- "kindSlug takes kind- off the start only and .md off the end only" -- fails:
    `old-error-path`, expected `old-kind-error-path` -- passes (194/194).
50. 85:49 `/\.md$/` -> `/\.md/` -- same test -- fails: `data-notes.md`, expected `data.md-notes` -- passes. The two
    leaves are rows `parseKindRows` accepts; every shipped leaf starts `kind-` and holds one `.md`, so the example pins
    the documented "without `kind-` and `.md`" contract for leaves the parser lets through.

## eval.ts (killing tests in eval.test.ts; every eval.ts run there uses the stubs.ts stand-ins, no model call)

51. 381:16 regrade `process.on('exit', ...)` -> `process.on("", ...)` -- "regrade refuses run folders the plan does not
    have, naming each, before it reads any run" (new item: `.lock` gone after the refusal) -- fails: `.lock` left
    (actual true); "regrade grades a recorded slim run ..." failed too -- passes (33/33).
52. 381:16 `'exit'` -> `"beforeExit"` -- same test -- fails: `.lock` left after the uncaught refusal, since
    `beforeExit` does not fire on one -- passes.
53. 388:42 the loop over `report.current` emptied (NoCoverage) -- "regrade grades a recorded slim run with the
    committed graders, ..." (new step: a second regrade of the same run) -- fails: the line `already at the current
    cases tree: head/claude-sonnet-5-5/sl-01/run-1` missing -- passes.
54. 389:19 that line's text -> an empty template string (NoCoverage) -- same test -- fails: an empty line in its place
    -- passes.
55. 432:34 `todo.filter((run) => run.suite.backend === 'plugin-eval')` removed -- "run takes a slim case with a
    slim-only grader past the slim-only refusal" (a heavy slim suite, so the next refusal, the heavy lock, comes before
    any spawn) -- fails: `Error: a plugin-eval run cannot grade these slim-only graders: sl-01 (count)` -- passes.
56. 432:55 the filter predicate -> `true` -- same test -- fails: same message -- passes.
57. 437:137 grader names `join(', ')` -> `join("")` -- "run refuses a plugin-eval case with a slim-only grader ..."
    (extended: demo-01 has count and held, demo-02 has count) -- fails: `demo-01 (countheld), demo-02 (count)` --
    passes.
58. 437:152 cases `join(', ')` -> `join("")` -- same test -- fails: `demo-01 (count, held)demo-02 (count)` -- passes.

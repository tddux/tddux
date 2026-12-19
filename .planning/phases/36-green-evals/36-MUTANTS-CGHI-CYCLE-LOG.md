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

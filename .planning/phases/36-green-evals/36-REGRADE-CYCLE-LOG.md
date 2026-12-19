# Phase 36: `eval.ts regrade` -- test-first cycle log

One test per cycle, run with `node --test regrade.test.ts` (or `eval.test.ts`) from `tools/evals`. Each cycle follows
the working-copy skill files `plugins/tddux/skills/tddux-red`, `tddux-green` and `tddux-refactor`, read as files.

## Test list

1. A recorded slim run is graded with the graders of the current cases tree; the old result.json stays beside it.
2. A run with no result.json is refused, and no run of the call is written.
3. A plugin-eval run is refused.
4. A run whose case changed beyond its graders between the recorded and the current tree is refused, naming the paths.
5. A run already at the current cases tree is left alone and reported as current.
6. A second regrade keeps the first kept result and writes the next numbered one.
7. A result that records no cases tree is refused.
8. A grader the harness does not model (an `llm` judge) refuses the run.
9. The CLI: `eval.ts regrade <run set> <run dir>...` regrades, refuses runs the plan does not have, and the usage
   line names it.

## Cycles

### Cycle 1 -- the starter case

RED: regradeRuns grades a recorded slim run with the graders of the current cases tree and keeps the old result beside it -- fails: Error: not implemented (the stand-in in regrade.ts)
GREEN: whole first green under Obvious Implementation -- read result.json as a loose record, read the graders at
`casesTree(repo)` with `readRecordedGraders`, grade `runEvidence`, copy the old file to result.prev-1.json, write the
new one through a .tmp rename; 1 test green
REFACTOR: none -- one loop body of six lines, no duplication yet

The test list was reordered after cycle 3: the no-tree refusal (item 7) went before the changed-case refusal (item
4), since comparing trees needs the recorded tree to be a string first.

### Cycle 2 -- a missing result.json

RED: regradeRuns refuses a run with no result.json, naming it, and writes no run of the call -- fails: AssertionError, expected message "cannot regrade, so nothing was written: ...: no result.json", received ENOENT from readFileSync
GREEN: grade every run first, then write; a missing file is a refusal line, and any refusal throws before the first
write; 2 tests green
REFACTOR: Extract Function (regradedResult, which throws the reason, so every later refusal and any grader or
transcript error lands in the same list) -- tests green

### Cycle 3 -- a plugin-eval run

RED: regradeRuns refuses a plugin-eval run, which has no slim transcript, and writes nothing -- fails: AssertionError, missing expected exception
GREEN: constant -> constant+ style guard -- parse the record with resultSchema and refuse any backend but slim; 3
tests green
REFACTOR: Extract Function (assertRefused in the test file, shared by the refusal tests) -- tests green

### Cycle 4 -- a result with no cases tree (list item 7)

RED: regradeRuns refuses a result that records no cases tree, since the case it ran is unknown -- fails: AssertionError, missing expected exception
GREEN: a guard on the recorded casesTree being null; 4 tests green
REFACTOR: none -- the guard reads as the reason it gives

### Cycle 5 -- the case changed beyond its graders (list item 4)

RED: regradeRuns refuses a run whose case or suite.json changed beyond the graders since it ran, naming each path -- fails: AssertionError, missing expected exception
GREEN: `changedBeyondGraders` in grade.ts, beside recordedCaseVersion and reusing its recordedRoot: `git diff-tree
-r -z --name-only <recorded root tree> <current root tree> -- <suite>/<case> <suite>/suite.json`, the case's
graders/ left out; any path refuses the run; 5 tests green
REFACTOR: none -- one function, one call

### Cycle 6 -- a run already at the current tree (list item 5)

RED: regradeRuns leaves a run recorded at the current cases tree as it is and reports it as current -- fails: AssertionError, expected current [run], received regraded [run]
GREEN: regradedResult gives null for a run whose recorded tree is the current one; the report splits regraded from
current; 6 tests green
REFACTOR: Extract Variable (accepted: the entries left once refusals are out, so regraded and current read from one
list) -- tests green

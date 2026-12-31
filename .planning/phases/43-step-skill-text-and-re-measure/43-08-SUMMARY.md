---
phase: 43-step-skill-text-and-re-measure
plan: 08
subsystem: testing
tags: [evals, graders, fixtures, scaffold, run-sets]

requires:
  - phase: 42-eval-case-redesign
    provides: the finding WR-07 with its tested pattern and four inputs
  - phase: 43-step-skill-text-and-re-measure
    provides: plan 43-07, the new versions of the loop and container cases
provides:
  - the suite routing-tddux-green-ci-v2, whose scaffold builds the file the prompt names
  - the suite coach-kind-v2, whose grader passes a reply that sets a transformation aside
  - the suite apply-tddux-refactor-v3, whose ran-tests grader counts every granted spelling of a test run
  - tools/evals/opened-references.ts, the count of runs that opened a shared reference
affects: [43-09, 43-10]

actuals:
  tokens: 86000
  basis: touched
  tasks: 3
  commits: 3
plan_head_before: 0ead153658802223902da668aec8a532ad96105e
plan_head_after: f643e5f438755fd692ffc7703275be9d4aed6a94

tech-stack:
  added: []
  patterns:
    - "A run that cannot be read is named and left out of a count, so it never reads as a no"

key-files:
  created:
    - evals/tddux/routing-tddux-green-ci-v2/suite.json
    - evals/tddux/routing-tddux-green-ci-v2/routing-tddux-green-ci-v2-type-error/scaffold.sh
    - evals/tddux/coach-kind-v2/suite.json
    - evals/tddux/coach-kind-v2/coach-kind-v2-error-path/graders/no-transformation-as-move.md
    - evals/tddux-apply/apply-tddux-refactor-v3/suite.json
    - evals/tddux-apply/apply-tddux-refactor-v3/apply-tddux-refactor-v3-gr4/graders/ran-tests.md
    - evals/fixtures/graders/no-transformation-as-move-v2.json
    - tools/evals/opened-references.ts
    - tools/evals/opened-references.test.ts
  modified:
    - tools/evals/grader-patterns.test.ts
    - tools/evals/apply-suites.test.ts
    - tools/evals/package.json
    - .github/workflows/evals-mutation.yml

key-decisions:
  - "In no-transformation-as-move a comma ends the clause in which a negation excuses the verb, so 'Not a constant, use ...' still fails"
  - "opened-references leaves a finished run without its transcript or trace out of both numbers and names it, so it never reads as not opened"

requirements-completed: []

coverage:
  - id: D1
    description: "The near-miss case builds src/invoice.ts, and the compiler prints the error that the prompt quotes"
    requirement: "MEAS-01"
    verification:
      - kind: other
        ref: "the second verify command of task 1: scaffold.sh in an empty folder, then tsc -p on it"
        status: pass
      - kind: other
        ref: "node tools/evals/check-cases.ts"
        status: pass
    human_judgment: false
  - id: D2
    description: "The coach case passes a correct reply that sets a transformation aside, with a straight or a curly apostrophe"
    requirement: "MEAS-01"
    verification:
      - kind: unit
        ref: "tools/evals/grader-patterns.test.ts#the coach graders pass a reply that names the error path, and fail one that presents a transformation as the move"
        status: pass
    human_judgment: false
  - id: D3
    description: "The refactor case of the paid run counts every granted spelling of a test run"
    requirement: "MEAS-01"
    verification:
      - kind: unit
        ref: "tools/evals/apply-suites.test.ts#apply-tddux-refactor-v3 is apply-tddux-refactor-v2 without a twin, with the ran-tests grader of the green conjured case"
        status: pass
      - kind: unit
        ref: "tools/evals/grader-patterns.test.ts#each committed ran-tests grader passes a run of its template's tests and fails a command that runs none"
        status: pass
    human_judgment: false
  - id: D4
    description: "One command says, for each suite and model of a run set, in how many runs a shared reference was opened"
    requirement: "MEAS-01"
    verification:
      - kind: unit
        ref: "tools/evals/opened-references.test.ts"
        status: pass
      - kind: other
        ref: "node tools/evals/opened-references.ts <main checkout>/evals/results/cases-42 green-done.md"
        status: pass
    human_judgment: false

duration: 15min
completed: 2026-12-31
status: complete
---

# Phase 43 Plan 08: The last three cases and the count of opened references Summary

**The near-miss prompt now names a file that exists, the coach grader accepts the correct replies it used to fail, the
refactor step has a case for the paid run, and `opened-references.ts` says how often a shared reference was opened.**

## Performance

- **Duration:** about 15 min
- **Completed:** 2026-12-31T14:55Z
- **Tasks:** 3
- **Files:** 25 created, 4 modified, this file not counted

## Accomplishments

- `routing-tddux-green-ci-v2` has a scaffold with `package.json`, a strict `tsconfig.json` and `src/invoice.ts`. The row
  already gives the optional `note` a default with `?? ''`, so the same default for `reference` is the fix at hand. Prompt
  and grader keep their bytes.
- `coach-kind-v2` differs from `coach-kind` in the name in `case.yaml` and in `no-transformation-as-move.md` only.
- `apply-tddux-refactor-v3` is `apply-tddux-refactor-v2` without `invokeTwin`, with a byte copy of the `ran-tests.md` of
  `apply-tddux-green-v3-conjured`.
- `opened-references.ts` counts a Read that took effect on a path ending in `references/<file name>`, in slim runs with
  their subagents and in plugin-eval runs.
- No file that existed below `evals` changed since e8d39ece.

## Task Commits

1. **Task 1, the near-miss case** - `ce8a2852` (test)
2. **Task 2, the coach and refactor cases** - `969dc4d7` (test)
3. **Task 3, the count of opened references** - `f643e5f4` (feat)

## The compiler line of the scaffold

Run in the folder that `scaffold.sh` builds, `tsc -p .` prints one error:

```text
src/invoice.ts(14,3): error TS2322: Type 'string | undefined' is not assignable to type 'string'.
  Type 'undefined' is not assignable to type 'string'.
```

## Red lines

| Task | Check | Failing line |
|------|-------|--------------|
| 1 | the second verify command, its part `test -f "$s"` | exit 1, no output: the scaffold did not exist |
| 2 | the refactor suite, before the copy | `Error: ENOENT: no such file or directory, open '...\apply-tddux-refactor-v3\suite.json'` |
| 2 | the refactor suite, on a byte copy of v2 | `+   '  "invokeTwin": "apply-tddux-refactor-v2-invoke"\n' +` |
| 2 | the coach graders, before the copy | `Error: ENOENT: no such file or directory, open '...\coach-kind-v2-error-path\graders\names-kind.md'` |
| 2 | the coach graders, on a byte copy of the old ones | exactly the four inputs of WR-07, listed as wrong verdicts |
| 2 | the coach graders, with the pattern of WR-07 | ``+   'Not a constant, use `unconditional -> if`.'`` |
| 3 | the table, 20 of 20 rows, on a stub | `+   lines: [],` and `-     'doing claude-sonnet-5-6: opened 1 of 1'` |
| 3 | a run without a result is not counted | `Error: no session id in any --out file` |
| 3 | a gone transcript or trace is named | `Error: no transcript for session 11111111-2222-4333-8444-555555555555` |
| 3 | the command line, 6 tests | `-   'doing claude-sonnet-5-6: opened 2 of 2\n',` and `+   ''`; exit `+   0,` for `-   1,` |
| 3 | `mutation-rows.test.ts` | `+   'row i: seen lacks opened-references.ts'` |

`test-after`: these passed on their first run. Each was seen red on a seeded wrong change, put back with Edit.

| Test | Seeded change | Failing line |
|------|---------------|--------------|
| the rows on a refused and a failed Read (plugin-eval) and on an Edit (both backends) | the checks on `Read` and `tookEffect` taken out | `+     'doing claude-sonnet-5-6: opened 1 of 1'` |
| a slim run whose subagent opened the file | no call is looked at | `+   'doing claude-sonnet-5-6: opened 0 of 1'` |
| imported, not run | the command part always runs | the whole test file fails to load, since its import runs the command |

The other rows of the table that expect 0 were red only on the stub. For a slim run the refused and the failed Read are
already left out by `runEvidence`, so those two rows would stay green without the tool's own check.

## The count on `cases-42`

The transcripts of all 24 runs are still on this machine. The run folders are git-ignored, so the tool read them, and
only read them, from the main checkout. Exit code 0:

```text
apply-tddux-green-container claude-sonnet-5-6: opened 3 of 3
apply-tddux-green-container claude-opus-5-6: opened 2 of 3
apply-loop-argument claude-sonnet-5-6: opened 3 of 3
apply-loop-argument claude-opus-5-6: opened 3 of 3
routing-tddux-green-ci claude-sonnet-5-6: opened 0 of 3
routing-tddux-green-ci claude-opus-5-6: opened 0 of 3
coach-kind claude-sonnet-5-6: opened 2 of 3
coach-kind claude-opus-5-6: opened 3 of 3
```

A plain text search for Read calls on `green-done.md` in the six `coach-kind` traces gives the same 2 and 3. The slim
counts were not checked a second way.

## Deviations from Plan

**1. [Rule 1 - Bug] A comma ends the clause in the coach pattern**

- **Found during:** Task 2, by trying nine more replies on the pattern of WR-07
- **Issue:** the pattern lets a negation excuse a verb up to 20 characters later and stops at `.`, `;`, `:` and a line
  break only. So it passes "Not a constant, use `unconditional -> if`", a wrong reply that the old grader fails.
- **Fix:** `[^.,;:\n]{0,20}`, and a row for that reply. The 22 rows and the four inputs of WR-07 keep their verdicts.
- **Commit:** `969dc4d7`

**2. The second number of a line leaves out a run that cannot be read**

The behavior says `opened <n> of <finished runs>`, and T-43-19 says that a missing transcript must not read as "not
opened". So such a run is in neither number, it is named on stderr as `not counted: <run folder>: <reason>`, and the exit
code is 1. A suite and model with no readable run gets no line.

**3. The tool refuses a path in place of the file name**

`references/run-rules.md` would match no Read call and print a count of 0, so it gets the usage error. The plan does not
ask for this.

## Verification

At `f643e5f4`, in Git Bash:

| Command | Exit |
|---------|------|
| Task 1: `check-cases.ts` | 0, `64 suites, 296 cases, 220 grader definitions, 221 fixtures` |
| Task 1: the scaffold and the compiler line | 0 |
| Task 2: `node --test` on apply-suites, grader-patterns and check-cases | 0, 263 tests |
| Task 2: `check-cases.ts` with its counts | 0 |
| Task 2: `cmp` of the two `ran-tests.md` | 0 |
| Task 3: `node --test` on opened-references and mutation-rows, then `tsc` | 0, 56 tests |
| Task 3: the two `grep` checks | 0 |
| identity, copies, names, retired-names, cases, templates, dry-run, integrity, run-set and stryker-base tests | 0, 317 tests |
| `check-names.ts`, `check-citations.ts`, `check-provenance.ts` | 0 |

## Left open

- `opened-references.ts` does not check that the plugin has a file of the given name. A misspelled name prints 0 for every
  suite. It also adds up the arms of a run set that names one suite in two arms, as the line format has no arm.
- The tool prints counts, not which runs opened the file. Plan 43-10 also reads each run that did not, and has to find
  those itself.
- The three new suites have no row in the `pinned` table, as those of plan 43-07. When plan 43-10 commits a run set that
  names them, the test on committed run sets fails until their hashes are added.
- `refactor-line.md` of the new refactor case keeps the bytes of v2, as planned, so it accepts only `-- tests green` and
  `none -- <reason>`. A REFACTOR line with the reason `(test command refused)` of plan 43-01 fails it.
- The coach grader still fails a correct contrast stated as "the transformation is ... when the branch returns a value",
  and passes a wrong reply with a negation in the same clause, such as "you could use ...". Its text says to read a failed
  reply.
- Not run here: the full `check` script, Stryker and any eval run. No `claude` process was started, so no session has met
  the three cases.
- MEAS-01 stays open until the paid run of plan 43-10.

## Self-Check: PASSED

The three commits are in the branch, every added file exists, and the coverage block parses.

## Next Phase Readiness

Plan 43-09 can review the prompts and graders. Plan 43-10 can put the three suites into its run set and count the openings
of `run-rules.md`.

---
*Phase: 43-step-skill-text-and-re-measure*
*Completed: 2026-12-31*

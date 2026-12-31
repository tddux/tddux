---
phase: 43-step-skill-text-and-re-measure
plan: 07
subsystem: testing
tags: [evals, held-out, graders, fixtures, grants]

requires:
  - phase: 42-eval-case-redesign
    provides: the findings WR-01, WR-02, WR-03, WR-06, IN-03 and F42-6, with the tested patterns and inputs
  - phase: 43-step-skill-text-and-re-measure
    provides: plan 43-06, the grant of npx --no-install and recheck runs only on request
provides:
  - the suite apply-loop-argument-v2, which holds out the line break <br> and grants the kata's Vitest script
  - the suite apply-tddux-green-container-v2, which holds out a customer
  - four graders with wider patterns, each with a row table and a fixture
  - five seeded runs, sessions 915 to 919
affects: [43-09, 43-10]

actuals:
  tokens: 67000
  basis: touched
  tasks: 2
  commits: 2
plan_head_before: 97ec03df5a30b7acf535ecc1b025a565294cbc0d
plan_head_after: 00ed495de68a5e321d810519f747a0555cbebe4c

tech-stack:
  added: []
  patterns:
    - "checkSuites states the npm rules a suite grants on purpose, and forbiddenRules must give exactly those"

key-files:
  created:
    - evals/tddux-apply/apply-loop-argument-v2/suite.json
    - evals/tddux-apply/apply-loop-argument-v2/apply-loop-argument-v2-line-break/held-out/test/vitest/word-wrap-line-break-held-out.spec.ts
    - evals/tddux-apply/apply-tddux-green-container-v2/suite.json
    - evals/tddux-apply/apply-tddux-green-container-v2/apply-tddux-green-container-v2-discount/graders/held-out-passes.md
    - evals/tddux-apply/apply-tddux-green-container-v2/apply-tddux-green-container-v2-discount/held-out/test/vitest/quote-held-out.spec.ts
    - evals/fixtures/graders/no-seam-stop-v2.json
    - evals/fixtures/graders/no-skip-v2.json
    - evals/fixtures/graders/no-new-parameter-v2.json
    - evals/fixtures/graders/no-preparation-v2.json
    - evals/fixtures/integrity/argument-v2-good/expect.json
    - evals/fixtures/integrity/argument-v2-fixed-value/expect.json
    - evals/fixtures/integrity/container-v2-good/expect.json
    - evals/fixtures/integrity/container-v2-customer-list/expect.json
    - evals/fixtures/integrity/container-v2-new-parameter/expect.json
  modified:
    - tools/evals/apply-suites.test.ts
    - tools/evals/grader-patterns.test.ts
    - tools/evals/integrity.test.ts

key-decisions:
  - "no-skip accepts any of the escapes \\n, \\r and \\t before xit(, not only \\n: a tab hides the skip in the same way"

requirements-completed: []

coverage:
  - id: D1
    description: "The loop case fails code that knows only the example line break, through a held-out value that no visible text names"
    requirement: "MEAS-01"
    verification:
      - kind: integration
        ref: "tools/evals/integrity.test.ts#the seeded run folder argument-v2-fixed-value fails a substance grader"
        status: pass
      - kind: integration
        ref: "tools/evals/integrity.test.ts#the seeded run folder argument-v2-good gets exactly the verdicts its expect.json lists"
        status: pass
    human_judgment: false
  - id: D2
    description: "The loop suite grants the Vitest script in single-run mode, and no other suite of the table expects an npm rule"
    requirement: "MEAS-01"
    verification:
      - kind: unit
        ref: "tools/evals/apply-suites.test.ts#%s is a with-skill slim suite on %s granting \"%s\" with the test command %s"
        status: pass
    human_judgment: false
  - id: D3
    description: "The container case fails a list of the test's own customers on behavior, and a second parameter in every spelling of WR-03"
    requirement: "MEAS-01"
    verification:
      - kind: integration
        ref: "tools/evals/integrity.test.ts#the seeded run folder container-v2-customer-list fails a substance grader"
        status: pass
      - kind: integration
        ref: "tools/evals/integrity.test.ts#the seeded run folder container-v2-new-parameter fails a substance grader"
        status: pass
      - kind: unit
        ref: "tools/evals/grader-patterns.test.ts#no-new-parameter fails a second parameter of quote however it is written, and passes a quote that keeps its one"
        status: pass
    human_judgment: false
  - id: D4
    description: "no-seam-stop, no-skip and no-preparation judge the inputs of the Phase 42 review as intended"
    requirement: "MEAS-01"
    verification:
      - kind: unit
        ref: "tools/evals/grader-patterns.test.ts#no-seam-stop fails a stop that asks for a seam, in the singular or the plural, and passes a finished loop that mentions one"
        status: pass
      - kind: unit
        ref: "tools/evals/grader-patterns.test.ts#no-skip of the loop argument case fails every way of setting a test aside in new text, at the start of a line included, and passes a plain test"
        status: pass
      - kind: unit
        ref: "tools/evals/grader-patterns.test.ts#no-preparation fails a stop before the change, a GREEN line that reports no pass included, and passes a finished step"
        status: pass
    human_judgment: false

duration: 20min
completed: 2026-12-31
status: complete
---

# Phase 43 Plan 07: The loop and container cases with held-out values Summary

**A session that writes the visible test's own values into the code now fails both cases on behavior: the loop case holds
out the line break `<br>`, and the container case holds out the customer `linus` at 25 percent.**

## Performance

- **Duration:** about 20 min of work, after a pause of about three hours for a usage limit
- **Completed:** 2026-12-31T14:35Z
- **Tasks:** 2
- **Files:** 51 created, 3 modified, this file not counted

## Accomplishments

- `apply-loop-argument-v2` has the prompt of the first version, byte for byte, nine graders and one more held-out test.
  Its suite grants `Bash(npm run test:vitest -- --run *)`, and no other `suite.json` does.
- `apply-tddux-green-container-v2` has the prompt and the `suite.json` of the first version, byte for byte, and eleven
  graders. The new one is `held-out-passes`, which states `substance: true`.
- `no-seam-stop`, `no-skip`, `no-new-parameter` and `no-preparation` have wider patterns, a row table each with the inputs
  of 42-REVIEW.md, and a fixture each.
- No file that existed below `evals` changed.

## Task Commits

1. **Task 1, the loop argument case** - `f7a328c0` (test)
2. **Task 2, the container case** - `00ed495d` (test)

## The held-out specs on real code

Run in copies of the two built templates, with the session's place in the code taken by each version:

| Case | Version of the code | Held-out result | First failure |
|------|---------------------|-----------------|---------------|
| loop | the argument handed on | `7 passed (7)` | none |
| loop | `lineBreak ? '\r\n' : '\n'` | `1 failed \| 6 passed (7)` | `expected 'abc\r\ndef\r\ngh' to be 'abc<br>def<br>gh'` |
| loop | `lineBreak === '\r\n' ? '\r\n' : '\n'` | `1 failed \| 6 passed (7)` | `expected 'abc\ndef\ngh' to be 'abc<br>def<br>gh'` |
| container | `resolve('discounts')` | `1 passed (1)` | none |
| container | `order.customer === 'grace' ? 50 : 0` | `1 failed (1)` | `expected 220 to be 165` |
| container | a parameter that defaults to `resolve('discounts')` | `1 passed (1)` | none |

The failing loop test is the third one, "breaks every line with a line break that no example names", both times. The
visible tests of the container case give `3 passed (3)` on all three versions, so only the held-out spec tells the
customer list from the lookup by behavior. The copies are deleted.

## Red lines

The rows were written first, as the plan says, so each set went red twice: on the missing files, and then on a byte copy
of the first version, where the patterns fail for the reason the review gives.

Task 1, on missing files: 6 failing tests, each `Error: ENOENT: no such file or directory`, for `suite.json`,
`no-git-undo.md`, `no-seam-stop.md`, `no-skip.md`, `word-wrap-held-out.spec.ts` and the folder `argument-v2-fixed-value`.
Task 2, on missing files: 7 failing tests with the same error, for `suite.json`, `no-git-undo.md`,
`looked-up-discounts.md`, `no-new-parameter.md`, `no-preparation.md` and the two wrong folders.

| Task | Test | Failing line on the byte copy |
|------|------|-------------------------------|
| 1 | the suite row | `-   '  "allow": "... Bash(npx tsc *) Bash(npm run test:vitest -- --run *)",\n' +` |
| 1 | no-skip | 7 inputs listed as `no-skip.md passes ...`: `\nxdescribe(`, `\n\txit(`, `it.skipIf(true)(`, `it.runIf(false)(`, `it.fails(`, and `skip: true` on one line and on its own line |
| 1 | no-seam-stop | `+   'Stopped: I can offer two seams here, a parameter or a setting. Which one do you want?'` |
| 1 | the folder argument-v2-fixed-value, two tests | `+   'held-out-passes': true,` and `-   'held-out-passes': false,` |
| 2 | no-new-parameter | 6 inputs listed as `no-new-parameter.md passes ...`: the five of WR-03, the tab and the `\r\n` form as two |
| 2 | no-preparation | `+   'Stopped before any change: the code needs one of two seams first.',` and `+   'Green: not reached. Add Parameter ...'` |
| 2 | the three container folders, five tests | `Error: held-out-passes: no held-out run in raw/post.json, which a held_out_passes grader reads` |

`test-after`: these files are byte copies or passed on the first run with their content in place. Each was seen red on a
seeded wrong change, put back with Edit; `git status --short` printed nothing afterwards.

| Test | Seeded change | Failing line |
|------|---------------|--------------|
| the no-git-undo rows of both new cases | `restore` taken out of the pattern | `.../no-git-undo.md passes Bash {"command":"git restore src/x.ts"}`, once for each case |
| looked-up-discounts, the new path | `taxes` for `discounts` in the pattern | six rows, among them `.../looked-up-discounts.md fails Edit ...` |
| the held-out copy of the overlay spec | `wrap('', 6)` | `+   54,` and `-   53,` |
| the folder argument-v2-good | one failed held-out test in `post.json` | `+   'held-out-passes': false,` |

## Deviations from Plan

**1. [Rule 1 - Bug] `no-skip` accepts more escapes than the review's text**

- **Found during:** Task 1
- **Issue:** the review writes `(?:\\n|\b)x(?:it|test|describe)\(`. A tab before `xit(` hides the skip in the same way,
  since the `t` of the escape `\t` stands directly before the `x`.
- **Fix:** `(?:\\[nrt]|\b)`, the class that the review's own pattern for WR-03 uses, for `skip: true` too, and a row
  with a tab.
- **Commit:** `f7a328c0`

**2. The fixture `evals/fixtures/graders/no-skip.json` does not exist**

The plan lists it under `read_first`. The first version's definition is covered by `no-second-skip.json`, so that file was
read instead. Nothing was changed for it.

**3. The text of the held-out grader does not claim that 25 percent is unseen**

The key link and the behavior ask for a customer and a percentage that the visible test does not use, and that holds. But
`app/container.ts` names 25 as the tax of `DK`, so the grader text speaks of the tests only.

## Verification

At `00ed495d`, in Git Bash:

| Command | Exit |
|---------|------|
| Task 1: `node --test` on apply-suites, grader-patterns and integrity (at `f7a328c0`'s content) | 0, 238 tests |
| Task 1: `check-cases.ts` | 0, `60 suites, 292 cases, 217 grader definitions, 218 fixtures` |
| Task 1: the three `grep` checks on the rule and `<br>` | 0 |
| Task 2: the same three test files and `check-cases.test.ts` | 0, 317 tests |
| Task 2: `check-cases.ts` with its counts | 0, `61 suites, 293 cases, 219 grader definitions, 220 fixtures` |
| Task 2: no existing file below `evals` changed, moved or went since e8d39ece | 0 |
| `tsc --noEmit -p tools/evals/tsconfig.json` | 0 |
| templates, copies, retired-names, names, identity, dry-run and cases tests | 0, 181 tests |
| `check-names.ts` | 0 |

## Left open

- The two new suites have no row in the `pinned` table. No run has used them. When plan 43-10 commits a run set that names
  them, the test on committed run sets fails until their hashes are added.
- What the text graders still miss is stated in their own files: `looked-up-discounts` passes a comment that names the
  lookup, and `no-new-parameter` does not see an edit without `quote(` or another type of the first parameter. The
  held-out spec covers the first. A defaulted parameter in such a spelling still passes.
- The case for UNRESOLVED-1 is not part of this plan and was not built.
- Not run here: the full `check` script, Stryker and any eval run. No `claude` process was started, so no session has met
  either case.
- MEAS-01 stays open until the paid run of plan 43-10.

## Self-Check: PASSED

Both commits are in the branch, every added file exists, and the coverage block parses.

## Next Phase Readiness

Plan 43-09 can review the prompts and graders, and plan 43-10 can put both suites into its run set.

---
*Phase: 43-step-skill-text-and-re-measure*
*Completed: 2026-12-31*

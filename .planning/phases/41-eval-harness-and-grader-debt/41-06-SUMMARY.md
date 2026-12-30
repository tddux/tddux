---
phase: 41-eval-harness-and-grader-debt
plan: 06
subsystem: testing
tags: [evals, undo, transcripts, results-report, slim]

requires:
  - phase: 41-eval-harness-and-grader-debt
    provides: mutation rows i and k as plan 41-01 left them, and the grader record of plan 41-02 in grade.ts
provides:
  - tools/evals/undos.ts, which replays a file from the session's own edits and judges each undo of a green step by hash
  - sessionEvents in tools/evals/trace.ts, a session's replies and edit results in order
  - raw/undos.json for each graded or regraded slim run with a post-session record
  - the sections "Undo hashes" and "Runs without a GREEN line" in RESULTS.md
affects: [42, 43]

actuals:
  tokens: 139000
  basis: touched
  tasks: 3
  commits: 3
plan_head_before: 89a6c61f25e71d286782e3aa635e84be1dbeb86e
plan_head_after: 31af0a6309c680b9f2eb153ae18b5b579fa81b2c

tech-stack:
  added: []
  patterns:
    - "A verdict needs both recorded hashes; every other end is \"not checked\" with one fixed reason"
    - "Bad evidence of a paid run becomes a reason in its record, never a throw"

key-files:
  created:
    - tools/evals/undos.ts
    - tools/evals/undos.test.ts
    - tools/evals/undos.fixtures.ts
  modified:
    - tools/evals/trace.ts
    - tools/evals/trace.test.ts
    - tools/evals/grade.ts
    - tools/evals/slim.ts
    - tools/evals/slim.test.ts
    - tools/evals/regrade.ts
    - tools/evals/regrade.test.ts
    - tools/evals/aggregate.ts
    - tools/evals/aggregate-spend.test.ts
    - tools/evals/mutation-rows.test.ts
    - tools/evals/package.json
    - .github/workflows/evals-mutation.yml

key-decisions:
  - "A file that an earlier step of the session created never reads complete, since no hash of it is recorded"
  - "An effective Edit or Write whose result the transcript lacks makes every undo of the run not checked"
  - "undoRecord gives no record for a run without raw/post.json, so slim.ts and regrade.ts write nothing for one"

patterns-established:
  - "Session tests are built from texts in undos.fixtures.ts, whose patches never come from the code under test"

requirements-completed: [UNDO-01, UNDO-02]

coverage:
  - id: D1
    description: "A file's texts are rebuilt between its two recorded hashes, or refused with a fixed reason"
    requirement: "UNDO-01"
    verification:
      - kind: unit
        ref: "tools/evals/undos.test.ts#a file edited twice by Edit and once by Write replays from its hash before the session to its hash after it"
        status: pass
    human_judgment: false
  - id: D2
    description: "Each undo of a green step, a mid-session one included, is complete, incomplete with its files, or not checked with a reason"
    requirement: "UNDO-01"
    verification:
      - kind: unit
        ref: "tools/evals/undos.test.ts#an undo, a new try and a GREEN line, then an edit after that line, is one complete undo"
        status: pass
      - kind: unit
        ref: "tools/evals/undos.test.ts#an undo in which one of the files could not be replayed is not checked, with that file and its reason"
        status: pass
    human_judgment: false
  - id: D3
    description: "A settled slim run and a regraded run carry raw/undos.json, also when the undo evidence is bad"
    requirement: "UNDO-01"
    verification:
      - kind: integration
        ref: "tools/evals/slim.test.ts#a settled run with a post-session record gets its undo record, also when its undo evidence is bad"
        status: pass
      - kind: integration
        ref: "tools/evals/regrade.test.ts#regradeRuns writes the undo record of a run with a post-session record, and none for a run without one"
        status: pass
    human_judgment: false
  - id: D4
    description: "A run that kept its change is not in the undo list, and its files are still reported"
    requirement: "UNDO-02"
    verification:
      - kind: integration
        ref: "tools/evals/aggregate-spend.test.ts#the section of runs without a GREEN line lists every other run with a post-session record, with its changed files and its undos"
        status: pass
    human_judgment: false
  - id: D5
    description: "The undo rule agrees with a real slim run"
    requirement: "UNDO-01"
    verification: []
    human_judgment: true
    rationale: "No slim run is recorded on this machine; the first slim run of Phase 42 or 43 is read by hand against its record"

duration: 87min
completed: 2026-12-30
status: complete
---

# Phase 41 Plan 06: Undo hashes from the session's own edits Summary

**Each undo a green step makes is judged by hash, also one in the middle of a session, by replaying the edits the
transcript records between the two hashes of `raw/post.json`; runs that kept their change left the undo list.**

## Performance

- **Duration:** 87 min by the clock, of which about 48 min were one wait for a tool call
- **Started:** 2026-12-30T10:39:12Z
- **Completed:** 2026-12-30T12:06:00Z
- **Tasks:** 3
- **Files modified:** 15

## Accomplishments

- `undos.ts` rebuilds every edited file from the recorded patches and checks both ends against the recorded hashes.
- It walks each green step, tells an undo from a fix in place, and judges the undo over all files the step touched.
- `slim.ts` and `regrade.ts` write `raw/undos.json`; `aggregate.ts` reports it in two sections and escapes file names.

How the report shows each verdict (the last two cells of a row under "Undo hashes"):

| Verdict | Files or reason |
|---------|-----------------|
| complete | none |
| incomplete | app/a.ts (its text is not the one from before the step) |
| not checked | app/b.ts (changed outside Edit and Write) |

## Task Commits

1. **Task 1: Replay a file from the session's own edits, between its two recorded hashes** - `7b4adefd` (feat)
2. **Task 2: Tell an undo from a fix in place, step by step** - `5a04ec2c` (feat)
3. **Task 3: Write the record with each graded run, and report it in two sections** - `31af0a63` (feat)

## The reasons, as they stand

"Not checked":

- the transcript leaves out the start text of a large file
- the start text does not match the recorded hash
- changed outside Edit and Write
- the recorded patch does not fit the replayed text
- the replayed text does not match the hash after the session
- no hash from before the session
- removed outside Edit and Write
- the transcript gives no time for an edit
- the session's transcript cannot be read
- no undo record (the report's own, for a run without `raw/undos.json`)

"Incomplete":

- its text is not the one from before the step
- a file the step created is still there

## Red lines

Every line is from the first run of the new test, before its code. Unless another error is named, the error was
`AssertionError [ERR_ASSERTION]: Expected values to be strictly deep-equal:` or `strictly equal:`.

| Test | Failing line |
|------|--------------|
| `sessionEvents` gives replies and edit results in order | `SyntaxError: The requested module './trace.ts' does not provide an export named 'sessionEvents'` |
| `sessionEvents`: no reply from a user entry; no edit for a string, an error or a refusal | the assertion line, one failure each |
| three edits replay | `Error [ERR_MODULE_NOT_FOUND]: Cannot find module '...undos.ts'` |
| start text without the recorded hash | red beside six failures of a seeded change left in by mistake (see Issues) |
| CRLF through an Edit | `+ 'the start text does not match the recorded hash'` |
| end without the recorded hash | `- 'the replayed text does not match the hash after the session'` |
| a Write gives a CRLF file LF | `+ 'the replayed text does not match the hash after the session'` |
| start text left out | `- 'the transcript leaves out the start text of a large file'` |
| changed between two edits | `- 'changed outside Edit and Write'` |
| a patch line that does not fit (two rows) | `- 'the recorded patch does not fit the replayed text'` |
| an edit without a time | `- 'the transcript gives no time for an edit'` |
| neither recorded nor created | `- 'no hash from before the session'` |
| created by a Write; created by an Edit | `+ 'no hash from before the session'` |
| created and gone | `- 'removed outside Edit and Write'` |
| created again (two rows) | `- 'changed outside Edit and Write'` |
| changed or added without an edit | `+ {}` |
| order over two transcripts; an entry without a time; a path with either slash | the wrong order, or `+ 'src\\a.ts'` |
| mutation rows | `'row i: seen lacks undos.ts'` |
| a kept change without a GREEN line | `SyntaxError: ... does not provide an export named 'undoRecord'` |
| a loop that ends on REFACTOR counts as GREEN | `+   greenLine: false,` |
| the replay does not reach the after-hash | `+   notChecked: [],` |
| a complete undo, then a stop | `+   undos: []` |
| a file left behind | `+     verdict: 'complete'` |
| one line of the file left behind | failed beside the test of the after-hash, which the first form of the walk had broken |
| one file taken back in two edits | `+         reason: 'its text is not the one from before the step'` |
| a file that could not be replayed | `+       verdict: 'complete'` |
| a created file still there | `+       verdict: 'complete'` |
| an undo, a new try, GREEN, a later edit | a second `+       verdict: 'complete'` |
| a file an earlier step created | `+           reason: 'a file the step created is still there'` |
| no transcript | `Error: ENOENT: no such file or directory, open '...jsonl'` |
| no session id, or an empty transcript | `+   notChecked: [],` |
| an edit without its result | `+       reason: 'no hash from before the session'` |
| `slim.ts` writes the record; `regrade.ts` writes the record | `Error: ENOENT: no such file or directory, open '...raw\undos.json'` |
| both report sections, the escaped cells and the old pinned texts | `-   '## Runs without a GREEN line\n' +` and `TypeError [Error]: Cannot read properties of undefined (reading 'join')` |

`test-after`, each red on a seeded wrong change that was put back with Edit: the five patch forms (`replace_all`, a
deleted line, three about the final line break), the lenient time in `trace.test.ts`, no record from a refused regrade,
and in `undos.test.ts` the CRLF undo, the call of another tool with the empty subagent transcript, and these rows of the
session table: a fix in place in its two forms, the two smaller fixes, the moved line, the swap, step lines in
mid-sentence, the failed edit, a step that RED, PIN or REFACTOR closes, a return to an earlier try, an undo in a later
step.

After the third commit the last eight followed, with a rule that sees no undo, a wrong reason and no check for
`raw/post.json` as the seeds: the rows for two files, a `replace_all`, two undos, a missing start text, a change between
calls, a file only another step touched and the loop that ends on REFACTOR, and "a run without raw/post.json has no
record". `undos.ts` is back at its committed text.

## Decisions Made

- The replay follows the marker `\ No newline at end of file` in a patch. The patch example in 41-RESEARCH.md ignores it.
  A count over this project's own transcripts on this machine found such markers.
- A file that an earlier step created is "not checked: no hash from before the session" when a later step undoes an edit
  of it. The replay could give an answer, but no recorded hash proves it (T-41-18).

## Deviations from Plan

1. **Worktree and install.** The plan ran in a git worktree with one `npm ci --ignore-scripts --prefix tools/evals`, as
   the orchestrator's brief says, in place of the plan's line about the main checkout.
2. **[Rule 2] Two more ways to "not checked".** A file that changed or was added with no Edit or Write is listed, and an
   effective edit whose result is missing makes every undo of the run "not checked". Without them a record could say
   "complete" over evidence it does not have.
3. **`sessionsOf` in `grade.ts`.** The session list that `runEvidence` built is now a function that `undos.ts` shares.
4. **Two criteria of task 3 disagree.** One says every run the old list showed is in one of the two sections. The
   behaviour list says a run with a GREEN line in any reply, no undo and nothing unchecked has no row. Such a run, for
   example a loop whose last reply ends on REFACTOR, was in the old list and now has no row. The behaviour list and D-15
   were followed.

## Issues Encountered

- In task 1 a seeded wrong change was not put back at once, since the edit that should have done it did not match. Two
  runs were red for that reason too, so the first red of "a file whose start text does not have the recorded hash" is
  not clean evidence. The seed was removed, and the later tests ran against the right code.
- The first form of the walk in task 2 broke the test of the after-hash for one step; the next change repaired it.
- A hook refused one shell command that would have appended to a test file. The change was made with Edit.

## Verification

- The commands of the three tasks: 148 tests in `undos`, `regrade`, `aggregate-spend` and `aggregate`, 105 in `slim`,
  `aggregate-old-runs` and `post-session`; `trace`, `grade`, `integrity` and `mutation-rows` too. 0 failed.
- TypeScript clean; one definition of `greenLine`; three callers of `undos.ts`; `evals/results` unchanged.
- The replay of task 1 over this project's own transcripts, counts only: all 1,246 effective Edit and Write calls had an
  edit result, and no patch failed to fit. Those files have no recorded hashes, so this proves the reading, no verdict.

## Left open

- **Owed by hand:** the first slim run of Phase 42 or 43 is read by hand against its record, `raw/undos.json` beside its
  transcript.
- The full `check` script and the mutation rows g, h, i and k at 100 run in CI after the orchestrator's push.
- The rule's two limits stand in the report: a fix in place that only removes a stray line reads as an incomplete undo,
  and an undo in the same edit as the next try is not seen.
- A file the session created that git ignores reads "removed outside Edit and Write", since `raw/post.json` does not
  list it.
- The line comparison grows with the product of two texts' line counts; a comment in `undos.ts` names the limit
  (T-41-21, accepted).

## Next Phase Readiness

Phases 42 and 43 get the record with no further change: every slim suite with `testPaths` writes `raw/post.json`.

## Self-Check: PASSED

The created files exist, the three commits are ancestors of HEAD, and the coverage block parses with no errors.

---
*Phase: 41-eval-harness-and-grader-debt*
*Completed: 2026-12-30*

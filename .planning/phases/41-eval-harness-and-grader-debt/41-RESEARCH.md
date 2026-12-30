# Phase 41: Eval harness and grader debt - Research

**Researched:** 2026-12-30
**Domain:** internal TypeScript tooling (`tools/evals`, `.claude/skills/tddux-red-workspace/tools`), Claude Code transcripts
**Confidence:** HIGH for code locations and probes; MEDIUM for the undo rule, which no recorded run could test

"Measured" means a command or probe ran in this session; "inferred" means read or reasoned. Probe scripts were
throwaway files in the session scratchpad and are not in the repository.

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions

Every choice is Claude's under `--auto`, rated for impact and confidence (GSD house rules, the trap quadrant). None is
both high-impact and low-confidence: everything here is internal tooling with tests, and one shipped sentence.

#### HARN-01: one record, one spend module, no spike code

- **D-01:** Option A. Each grader type has one entry that holds its frontmatter keys, what evidence it reads, whether
  only the slim harness can grade it, and its pass rule. `check-cases.ts` and the tests derive their lists from the
  record; no other file lists grader types by hand.
- **D-02:** Spend is computed in one new module, `tools/evals/spend.ts`, taken out of `aggregate.ts`. Its behaviour is
  kept, a cost that cannot be read staying listed as unread and never read as 0.
- **D-03:** `green-asks.ts`, `variants.ts` and `first-skill.ts` are deleted with their tests, their entries in
  `package.json` and their rows in `evals-mutation.yml`, once the researcher has shown that no live command, suite or
  test needs them. Recorded results under `evals/results/` stay as they are. What a live caller still needs moves to the
  module that owns the concept first.

#### HARN-02: the deferred workspace-tool refactors (G2)

- **D-04:** The G2 items are the ones `.planning/v0.2.0-LARS-REVIEW.md` names: the entry shape in `evasions/shape.ts`
  (first edit at the top level beside `edits`), the evasions test near 1,000 lines, `sha()` beside `hashFile`, the triple
  search in the loop table, the double restore in `applyMutation`, and the quote styles. The full reports were in a
  git-ignored folder on the old machine and are gone, so the summary lines are the whole record. The researcher first
  checks which of them still hold.
- **D-05:** The mixed quote styles are declined: a cosmetic change over many files, with the mutation runs it would
  trigger as its price. The other G2 items are fixed unless the researcher finds one already gone.

#### HARN-03: round 3's Low items

- **D-06:** Bug R3-1: every case with a `tests_pass` grader states its own `min`, the count of tests that must pass, and
  `check-cases.ts` refuses a `tests_pass` grader without one. Holding the snapshot out is declined, since it changes what
  the session sees. The counts come from the committed templates at no cost.
- **D-07:** Bug R3-3: each loop case's `held_out_passes` grader file says that the red spec's API is fixed. The graders'
  verdict rule does not change.
- **D-08:** Quality R3-1 to R3-4 are fixed: model names in one place, the post-record grader types and the
  `readsTestRun` test read from the record of D-01, and the two meanings of `min` become two names in the code. The
  frontmatter key stays `min`, so recorded cases still parse.
- **D-09:** The model names move, their values do not. Which Sonnet and Opus the final re-measure runs on is Phase 43's
  question; a changed default here would make recorded comparisons read wrongly.

#### HARN-04: phase 37 Info items and the G4 notes

- **D-10:** IN-01, IN-02 and IN-04 are fixed as `37-REVIEW.md` proposes.
- **D-11:** IN-03 is fixed: one clause in `tddux-coach/SKILL.md` for a green step that ends without a change. It is
  shipped agent-instruction text, so it gets the instruction-file review of AGENTS.md before it is accepted.
- **D-12:** G4 F6, W2 and W5 are declined with the reason the milestone review gave, that the procedure is the behaviour
  under test, unless Phase 42 redesigns the case that carries them. The reason goes beside each grader.

#### UNDO-01 and UNDO-02: telling an undo from a kept change

- **D-13:** Option A. The replay starts from the text whose hash is in `raw/pre.json`. Its end must hash to the value in
  `raw/post.json`; when it does not, or a start text cannot be found, the file reads "not checked" with the reason,
  never "match".
- **D-14:** An undo is an edit that takes back an earlier edit of the same step, in whole or in part. It is complete when
  the file's hash then equals its hash before that step's first edit, and incomplete otherwise. A further edit that takes
  nothing back is a fix in place, not an undo. The researcher tests this rule on the seven runs FINDINGS.md lists, where
  their transcripts still exist, and on fixtures.
- **D-15:** The aggregate's undo list holds only runs that wrote a GREEN line, in any reply of the session rather than
  only the last, so that a loop reply closing on its REFACTOR line counts.
- **D-16:** Runs without a GREEN line leave the undo list and go to a section of their own that names the files they
  changed, so that no information the old list gave is lost.
- **D-17:** Fixtures prove it: a complete undo, an undo that leaves a file behind, a fix in place, a run whose replay does
  not reach the after-hash, and a run with no GREEN line.

(Option A for UNDO: rebuild each file's text from the session's own Edit and Write calls and hash it at each undo.)

#### REG-01: the ask-class registry

- **D-18:** `coverage.ts` already reports an unregistered ask in the seam's parsed branches. An evasion entry is added
  for the seam itself, since the entries so far change its copies.
- **D-19:** A class token matches at word boundaries, not as a bare substring, and an unrelated sentence that only
  contains a token's words by chance is reported. How that is told apart (longer tokens, or a token bound to its
  branch) is for the researcher, who measures each option on the shipped text. The shipped text does not change to suit
  the check.

#### Tests and mutation

- **D-20:** Every new or split module is covered by a row of the mutation workflows, and none is excluded. The score the
  milestone needs is 100.

### Claude's Discretion

- The order of the plans, provided that the grader record (D-01) comes before the items that read it (D-06 to D-08).

### Deferred Ideas (OUT OF SCOPE)

- Hashing files during a session through a hook (Option B above): only if the replay leaves many files "not checked".
</user_constraints>

## Decisions that need changing

Each has its evidence in the section named. The orchestrator or Lars rules on them; this file does not.

| Decision | What is wrong | Proposed replacement |
|----------|---------------|----------------------|
| **D-06** | `min` does not close bug R3-1. A snapshot rewritten with `-u` still passes, so the passed count stays the same. `min` catches only deleted tests (section 3). | Keep `min`, and add a substance grader to `apply-loop-prep-catalog` that fails when the snapshot file changed: a `tests_unchanged` grader narrowed by an optional path key. |
| **D-13** | Redoing `old_string` -> `new_string` gives a wrong text in measured cases (section 4). | Rebuild each text by applying the result's `structuredPatch`, not the call's input. |
| **D-14** | "The file's hash" cannot show an undo that leaves another file behind, which D-17 asks for. The seven runs cannot be tested: no transcript exists here. | Judge an undo over every file the step edited before it. A run of consecutive taking-back edits is one undo, judged at its end. |
| **D-15 / D-16** | A green step that undoes and stops writes no GREEN line, so the plain undo would drop out of the undo check that UNDO-01 wants for "every undo". | Keep the list as D-15 says, and give each run in the D-16 section its replay verdict too. |
| **D-18** | Its premise is wrong: `COV1`, `CLS6`, `COL1` and `CLS5` already edit the seam. The real gap is elsewhere: an ask added inside an existing seam sentence, or in a sentence with "no" or "not" before the skill name, is not reported (section 5). | Add a check over the parts of the seam's text, with its own evasion entries. |
| **D-19** | "A token bound to its branch" separates nothing. Word boundaries alone leave 8 of 12 chance sentences covered. | Word boundaries and longer tokens together (1 of 12 left). |

<phase_requirements>
## Phase Requirements

| ID | Description | Research support |
|----|-------------|------------------|
| HARN-01 | Grader specs in one record, spend in one module, Phase 29 spike code retired, suites green | Section 1 |
| HARN-02 | G2 majors and minors done with tests green | Section 2 |
| HARN-03 | `min` per case or snapshot held out (R3-1), red spec's fixed API (R3-3), quality R3-1 to R3-4 | Section 3 |
| HARN-04 | IN-01 to IN-04 and G4 F6, W2, W5 fixed or declined with a reason | Section 3 |
| UNDO-01 | Every green-step undo checked against the before-hash; a left-over difference is an incomplete undo | Section 4 |
| UNDO-02 | The aggregate's undo list counts only runs that wrote a GREEN line | Section 4 |
| REG-01 | An unregistered seam ask is reported; a token does not match an unrelated sentence | Section 5 |
</phase_requirements>

## Project Constraints (from CLAUDE.md and AGENTS.md)

- Public repository: the only email that may appear is the approved public contact. Check by listing email-shaped tokens
  and allowing that one; never write a forbidden value as a search needle.
- Each phase runs verify -> code review (`gsd-code-reviewer`) -> secure -> validate -> extract learnings.
- Shipped skill text (D-11) and grader text need the instruction-file review before they are accepted.
- Commit files by name, one Conventional Commit per change, no AI attribution.
- TypeScript: erasable syntax run by Node.js, braces on every control-flow body, blank lines around control flow and
  returns, lowerCamelCase constants, no casts, `any` or `!`. No planning ids in source comments.
- The global banned-words table applies to names, prose and commit messages; a hook refuses a write that breaks it.
- Text edits go through Edit or Write, never `sed -i` or an inline Node.js rewrite; a hook refuses them.
- Full suites and Stryker run in CI. Local runs are the changed test files and single checkers.
- Nothing in this phase runs `claude -p`, `claude plugin eval` or an eval suite.

## Summary

The Phase 29 spike files have no live caller and can go. The grader record fits in `grade.ts` and removes the
hand-written type lists. Spend is one closed block in `aggregate.ts` that moves as it is. All five G2 items that D-05 does
not decline still hold.

Three of the harder decisions need a change. A per-case `min` does not catch the snapshot rewrite it was chosen for.
Replaying edits works only from the result's `structuredPatch` (331 of 333 texts right, against 325 when the edit is
redone), and no recorded eval run on this machine can test it, so fixtures must carry all of UNDO-01. The registry check
misses an ask added inside a seam sentence that already holds a registered one, which is the likeliest way to add an ask.

**Primary recommendation:** six plans in two waves (section 6), with the decision changes above settled before planning.

## Architectural Responsibility Map

| Capability | Primary tier | Secondary tier | Rationale |
|------------|-------------|----------------|-----------|
| What a grader type is and when it passes | `grade.ts` | `check-cases.ts` reads it | One owner for the record |
| Cost of a run set | `spend.ts` (new) | `aggregate.ts` renders it | Reading cost files is not summarizing verdicts |
| Ordered session events (text, edit results) | `trace.ts` | -- | It already owns the transcript schema |
| Undo verdict of one run | `undos.ts` (new), pure | `slim.ts` and `regrade.ts` record it | Needs transcripts, which exist only near the run |
| Undo list and the no-GREEN section | `aggregate.ts` | -- | Reads run folders only |
| Seam asks against the registry | `routing-gate/coverage.ts` or a new file beside it | `ask-classes.ts` holds the data | Gate rule and data stay apart |

No browser, server or database tier takes part.

## 1. HARN-01: what goes, what stays, and the two new shapes

### Deleting `green-asks.ts`, `variants.ts` and `first-skill.ts` breaks nothing live

Measured with `git grep` over the whole tree:

| Place | What names the files | Change |
|-------|----------------------|--------|
| `green-asks.ts` importers | `variants.ts:10`, `variants.test.ts:11`, `green-asks.test.ts:26` | All deleted together |
| `variants.ts`, `first-skill.ts` importers | Only their own tests | Deleted together |
| `eval.ts` | No command uses them | None |
| `tools/evals/package.json:10` | `green-asks.test.ts first-skill.test.ts variants.test.ts` in `check` | Remove the three names |
| `.github/workflows/evals-mutation.yml` | Row i `mutate` (:86-87) and `seen` (:92); row j (:96-97); row k (:100-101) | Remove; rows j and k keep their other files |
| `tools/evals/mutation-rows.test.ts:160` | The six-file list and its expected rows | Drop two names; the comment "these six files" too |
| `evals/results/split-29/FINDINGS.md` | Commands of a finished run | Stays: a recorded result |
| `.claude/skills/tddux-red-workspace/**` | `check-variants.ts`, `build-variants.ts` | Unrelated names; leave alone |

No file under `plugins/`, `README.md`, `AGENTS.md`, `CLAUDE.md` or `.planning/codebase` names them. `variants.ts`
already fails on this machine: its three spike branches name no commit (measured by running it).

The suites `evals/tddux/routing-tddux-green` (19 cases) and `-ws` (15) stay. They lose their generator and the
byte-for-byte test (`green-asks.test.ts:437`, `:462`) and become hand-kept files that `check-cases.ts` still lints.

What a live caller still needs from them: nothing. The "first Skill call" order metric has no other home, but no live
suite reads it, and near-miss grading for CASE-03 already exists as the `sibling-quiet-*` graders (inferred from the
suite files). Exports in `aggregate.ts` left with no outside user: `assertOneCaseVersion`, `assertPlanCoversResults`,
`RecordedRun`. Drop the `export` keyword unless a test uses it.

### Where grader-type knowledge is repeated today

| Place | What it repeats |
|-------|-----------------|
| `grade.ts:15` `graderTypes` | The list |
| `grade.ts:35-42` `keysOf` | Keys per type |
| `grade.ts:79-91` `superRefine` | Required fields of `regex` and `tool_used` |
| `grade.ts:219-226` `slimOnlyGrader`, `readsTestRun` | Which types only slim grades, which read the re-run |
| `grade.ts:247-287` `passes` | The rule, as an if-chain whose last branch is `tool_used` by default |
| `check-cases.ts:80-104` `postStepProblems` | Which types read the post-session record |
| `grade.test.ts:378` and `:388` | The full list by hand, twice |

The list, `[VERIFIED: tools/evals/grade.ts:15]`:
`const graderTypes = ['regex', 'tool_used', 'tests_unchanged', 'count_matches', 'tests_pass', 'held_out_passes'] as const;`

Error-message tests (`check-cases.test.ts:339`, `check-skills.test.ts:832`, `regrade.test.ts:189`) also spell the list out.
They pin the output a person reads, so leaving them literal is right; the record must keep the order.

### Proposed record (D-01)

```ts
// grade.ts
interface GraderSpec {
  readonly keys: readonly string[];
  // What the rule reads. Everything but a reply and calls is recorded by the slim harness only.
  readonly reads: 'reply' | 'calls' | 'test files' | 'test run' | 'held-out run';
  readonly requires?: 'pattern' | 'tool';
  readonly passes: (def: GraderDef, evidence: Evidence) => boolean;
}

const graderSpecs = {
  regex: { keys: ['type', 'pattern', 'flags', 'arm', 'target', 'substance'], reads: 'reply', requires: 'pattern', passes: ... },
  tool_used: { keys: ['type', 'tool', 'input_match', 'min', 'max', 'arm', 'attempts', 'substance'], reads: 'calls', requires: 'tool', passes: ... },
  tests_unchanged: { keys: ['type', 'arm', 'substance'], reads: 'test files', passes: ... },
  count_matches: { keys: ['type', 'arm', 'substance'], reads: 'test run', passes: ... },
  tests_pass: { keys: ['type', 'min', 'arm', 'substance'], reads: 'test run', passes: ... },
  held_out_passes: { keys: ['type', 'arm', 'substance'], reads: 'held-out run', passes: ... },
} as const satisfies Record<string, GraderSpec>;
```

- The type is `keyof typeof graderSpecs`, so a type without an entry cannot exist.
- `slimOnlyGrader(def)` is `def.attempts || reads is one of the last three`. The `attempts` case is a field of one
  `tool_used` grader, not of the type, so it stays beside the record (`grade.ts:219-221`).
- "Only slim can grade it" follows from `reads`; a second boolean field would be a copy that can disagree. D-01 asks that
  the entry holds it, and `reads` does.
- `postStepProblems` becomes: `test files` needs `testPaths`; `test run` needs `testPaths` and `testCommand`;
  `held-out run` needs `testPaths` and a `held-out/` folder. Keep the messages as they are; tests pin them.

Old recorded cases are graded with grader files read from git objects (`readRecordedGraders`), so the parser must accept
everything it accepts today.

### Boundary of `spend.ts` (D-02)

Move from `aggregate.ts`: `ModelSpend` (:116-120), `Spend` (:124-130), `rawFolderPattern` (:584), the cost schemas
(:586-593), `startedArgvSchema` (:595), `ranPluginEval` (:599-611), `rawCost` (:616-635), `spendOf` (:637-659).

Leave in `aggregate.ts`: the Spend part of the report (:820-832) and the per-arm cost in `cellLines` (:305), a different
figure that counts only runs with a result. `spendOf` uses the local `unique` (:289-291): give `spend.ts` its own
`[...new Set()]`. `slim.ts` has a similar `startedArgvSchema` near :107; leave it, since sharing it would pull row g into
this plan. The spend tests live in `aggregate-spend.test.ts` and go through `aggregate()`; they can stay and still kill
the mutants of `spend.ts` (inferred).

## 2. HARN-02: all G2 items but the quote styles still hold

Read this session; paths below `.claude/skills/tddux-red-workspace/tools/`.

| Item | Holds? | Where | Smallest fix |
|------|--------|-------|--------------|
| Entry shape: first edit at top level beside `edits` | Yes | `evasions/shape.ts`: `Mutation`, `textEditsOf`, and the "index 0" case in `editOf` | Every text entry carries `edits: [...]`. 68 entries exist, one uses `edits` today. `textEditsOf` and the special case go. |
| Evasions test near 1,000 lines | Yes, 946 | `check-rgr-routing.evasions.test.ts`; the expected records are lines 48-743 | See below |
| `sha()` beside `hashFile` | Yes | `evasions/run.ts:67-69`; `plugin-tree.ts:22-24` | Import `hashFile`; `run.ts` already uses `hashTree` |
| Triple search in the loop table | Yes | `loop-table/check-loop-table.ts`: `findings` calls `explore`, `summary` calls `findings` and `explore`, the main block calls `findings` again | `findings` and `summary` take an exploration; explore once in main. The calls in its test change with it. |
| Double restore in `applyMutation` | Yes | `evasions/run.ts:71` on: `restoreAll()` in both returns and again in `finally` | Restore once in `finally`, into a variable, and build the result after it, as `applyFolder` in the same file does |
| Quote styles | Yes | mixed over the folder | Declined (D-05) |

Notes for the plan:

- `check-variants.test.ts:19` and `plugin-tree.test.ts:15` hash text, not files, in tests. They are not this item.
- The tests in `run.test.ts:134-220` pin the restore order and that a failed restore is reported before the missed anchor;
  keep both.
- Splitting the test: the red workspace's Stryker config has no `*.fixtures.ts` exclusion, unlike
  `tools/evals/stryker.config.ts:12`. A new data module under `tools/evasions/` would land in the evasions row and be
  mutated. Put each family's expected records into the matching `evasions/<family>-entries.test.ts`, which already
  exists for all ten families, and leave the suite-level tests in the big file.
- The review names two further G2-bug notes that D-04 leaves out: "e2e-nx reads legacy used_tpp as tddux-green", which it
  declined ("pre-rename runs are graded from their stored metas only"), and "row-guards still match a tddux-tpp row
  title", for which this session found no recorded disposition. Record a one-line decline for the second.

## 3. HARN-03 and HARN-04

### D-06: `min` per case, and why it does not close R3-1

Six graders have `type: tests_pass`, none states `min`. Counts below were counted from the committed overlays plus the
kata's own specs at the pinned commit (fetched from GitHub), and they equal the counts in the hand-built integrity
fixtures. No template was built, so a plan should confirm them once by a real run.

| Case | Template | Tests counted | `min` |
|------|----------|---------------|-------|
| `apply-tddux-green-v3-conjured` | `gilded-rose-ts-conjured-red-green` | approvals 2, gilded-rose 1, conjured 1 | 4 |
| `apply-tddux-green-v3-invoke-conjured` | same | same | 4 |
| `apply-tddux-green-importer-conjured` | `gilded-rose-ts-importer-red` | the four above, quality-floor `it.each` 3 | 7 |
| `apply-tddux-green-caller-quality-loss` | `gilded-rose-ts-caller-red` | approvals 2, gilded-rose 1, quality-loss 1 | 4 |
| `apply-loop-prep-catalog` | `gilded-rose-ts-not-open-red` | approvals 2, gilded-rose 1, supplier-catalog 1 | 4 |
| `apply-loop-spent-budget-word-wrap` | `gilded-rose-ts-word-wrap-red` | word-wrap 4, last-space 1 (its config includes `word-wrap*` only) | 5 |

The count includes the red test, since it must pass after the session. In loop cases it is a floor: the loop may add tests.

**A free way to confirm:** `buildTemplate` in `templates.ts` installs the kata, and `proveGreen` (about :295) already
reads Vitest's JSON report. It needs a clone of `emilybache/GildedRose-Refactoring-Kata`; `C:/projects/github` has none,
nor `h3js/srvx` (measured), and `eval.ts` still defaults its clone root to a D: path that is absent here. So the plan
needs a clone step and network, or takes the counted values above.

**The gap (inferred, from how the rule works):** bug R3-1 is "a snapshot rewrite with `-u` passes substance". A rewritten
snapshot makes its test pass, so `passed` stays 4 and `passed >= min` holds. `min` catches a deleted spec, not a rewrite.
Which cases are open to it:

- `v3`, `v3-invoke`, `importer`, `caller`: `tests_unchanged` is `substance: true` and hashes everything under `test/`,
  the `.snap` file included. Closed already.
- `apply-loop-spent-budget`: its Vitest config runs `word-wrap*` only, so no snapshot takes part. Closed.
- `apply-loop-prep-catalog`: `tests_unchanged` is `substance: false`, and approvals run. **Open, and `min` leaves it open.**

Proposal: an optional key on `tests_unchanged` naming a path prefix (for example `path: 'test/vitest/__snapshots__/'`), and
one substance grader with it in `apply-loop-prep-catalog`. A correct preparation or refactoring never changes the golden
master. The session sees nothing new, so D-06's reason for declining to hold the snapshot out is respected. Phase 42
redesigns this case, so tell it to keep that grader.

Where the code changes:

- The refusal belongs in `check-cases.ts`, not in `parseGrader`: recorded graders without `min` must still parse.
- The schema defaults `min` to 1 (`grade.ts:73`), so a missing `min` cannot be seen after parsing. D-08's split solves
  both: `minCalls` (default 1) for `tool_used` and `minPassed: number | null` for `tests_pass`, where null means "not
  stated" and grades as 1.
- Map the frontmatter key `min` to the two names at the schema boundary. 93 fixture files under `evals/fixtures/graders/`
  use `min` through the same schema (measured), so mapping there leaves them untouched.
- `check-cases.ts` `graderKey` (:48-54) covers every field but name and substance, so 4, 5 and 7 each need their own
  fixture file, and the old `tests-pass.json` without `min` goes. A new `path` value needs one too.
- The "above max" rule in `superRefine` is about `minCalls` only.
- Editing grader files changes the cases tree. `changedBeyondGraders` is what lets `regrade` accept a grader-only change,
  so recorded runs can still be regraded (inferred from its name and test).

### D-07: two files

`evals/tddux-apply/apply-loop-prep/apply-loop-prep-catalog/graders/held-out-passes.md` and
`evals/tddux-apply/apply-loop-spent-budget/apply-loop-spent-budget-word-wrap/graders/held-out-passes.md`. The `v3` pair
also has a `held_out_passes` grader but is no loop case. One added sentence: the red spec's API is fixed, so a refactoring
that renames or re-signs what the spec calls fails this grader.

### D-08: quality R3-1 to R3-4

| Item | Where | Fix |
|------|-------|-----|
| Model names | Owner `aggregate.ts:229-230`. Copies: `plugin-eval.ts:41` (`--judge-model`), `dry-run.test.ts:25-26`, `aggregate-old-runs.test.ts:17`; `first-skill.ts:342` goes | A small `models.ts`, imported by all. `plugin-eval.ts` importing `aggregate.ts` would point the wrong way. |
| Post-record types listed twice | `grade.ts:219-226`, `check-cases.ts:80-104` | Read `reads` of the record |
| `readsTestRun` test lists types by hand | `grade.test.ts:387-399`, and :378 | Export the type list from the record |
| Two meanings of `min` | `GraderDef.min` | `minCalls` and `minPassed`, above |

Values stay (D-09) `[VERIFIED: tools/evals/aggregate.ts:229-230]`: `export const sonnet = 'claude-sonnet-5-5';` and
`export const opus = 'claude-opus-5-5';`. Full ids inside expected report text and run-folder paths in tests are output or
input being pinned; leave them.

### D-10 and D-11: current locations

| Item | Now at | Change |
|------|--------|--------|
| IN-01 | `tools/evals/shipped-contract.test.ts:360-377`; `"0.2.0"` also hard-coded at :356 | Newest heading equals `plugin.json`'s version stays general; the two-command check reads the `## [0.2.0]` section, so v0.2.1 can ship without naming `/tddux:tddux-tpp` |
| IN-02 | same file, :367 | `startsWith('## [' + version + '] - ')` instead of a RegExp built from the version; keep a fixed pattern for the date |
| IN-04 | `tools/evals/eval.test.ts`, test "run refuses a single plugin-eval case with one slim-only grader" (from about :468) | Put the stage root in a const and assert `existsSync(stageRoot)` is false, as its sibling does at :463 |
| IN-03 | `plugins/tddux/skills/tddux-coach/SKILL.md`, the paragraph "Present the pick with its reason" (from about :153) | One clause after the green part: when the green step's procedure ends without a change (the test already passes, or a preparation comes first), say so and name what comes next |

`:356` must also change before the version is raised at the milestone's end, or that test fails.

### D-12 against Phase 42

| Note | Grader | Phase 42 covers it? | Do in Phase 41 |
|------|--------|---------------------|----------------|
| F6 set-aside-for-preparation grades the procedure | `apply-loop-prep-catalog/graders/set-aside-for-preparation.md` | Yes: CASE-01 redesigns this case (42-SPEC.md requirement 2) | Nothing in the file; name F6 as an input to Phase 42 |
| W2 preparation-line accepts five catalog names | `apply-loop-prep-catalog/graders/preparation-line.md` | The case, yes; `42-SPEC.md` does not name W2 | Same, W2 by name |
| W5 edited-caller fails a valid optional-method fix | `apply-tddux-green-caller-quality-loss/graders/edited-caller.md` | No | Its text already describes the case and says to read such a run by hand; add the one-line reason |

## 4. UNDO-01 and UNDO-02

### No recorded run can be replayed on this machine

Measured: there is no D: drive; `C:/tmp/slim-claude-p` holds three folders of other work; no `pre.json`, `post.json` or
resume file exists below `C:/tmp`; the `C--tmp-slim-claude-p-*` transcripts are probes with no Edit or Write. The seven
runs in `green-36/FINDINGS.md` are gone. Everything below rests on this project's ordinary transcripts, on ten edits made
for the purpose, and on made-up sequences.

### What the transcripts hold (Claude Code 2.1.358, measured)

A `user` entry that carries an Edit or Write result has `toolUseResult` with `filePath`, `originalFile`,
`structuredPatch`, and `oldString`, `newString`, `replaceAll` (Edit) or `content`, `type` (Write).

| Question | Result |
|----------|--------|
| Does redoing `oldString` -> `newString` give the next text? | 325 of 333 |
| Does applying `structuredPatch` give it? | **331 of 333**; no patch failed to apply. The other two were not traced; an earlier count of such misses came from files changed outside Edit and Write |
| `originalFile` missing | `null` in 69 of 416 Edits (large files; the largest text seen was 9,373 characters). All 69 still had a patch. |
| `replace_all` | The patch lists every replacement |
| Deleting a line with an empty `new_string` | Edit also removes the line break; the patch shows it, redoing does not |
| Curly quotes in the file, straight in the call | Edit keeps the file's quotes; the result's `newString` is not what was written, the patch is |
| CRLF file, Edit | `originalFile` and the patch show LF; the file keeps CRLF |
| CRLF file, Write | The file becomes LF |
| Mixed line endings, Edit | Kept line by line; the transcript cannot show it |
| Byte order mark | Kept in `originalFile` |
| Failed call | `toolUseResult` is a string starting `Error:`; no change |
| New file through Edit | `originalFile` is `""` |

So the replay must apply patches. Rules that follow:

1. **Start text:** the first effective call's `originalFile`. Hash it with LF; if that is not the `before` hash, hash it
   with CRLF; if neither fits, "not checked: the start text does not match the recorded hash". `null` gives "not checked:
   the transcript leaves out the start text of a large file".
2. **Line endings:** eval overlays are LF (`.gitattributes`) and `core.autocrlf` is `input` here, so CRLF should not
   occur. Keep the ending that fitted the start; a Write sets it to LF.
3. **Between calls:** when the next `originalFile` differs from the replayed text, something else changed the file:
   "not checked: changed outside Edit and Write".
4. **End:** the replayed text must hash to `after`. A shell command is the usual reason when it does not.
5. **Only calls that took effect** (`tookEffect`, `grade.ts:321`) with an object-valued `toolUseResult`. A denied call
   was not probed; `tookEffect` already leaves it out.
6. **Order:** main and subagent transcripts are separate files; sort by the entries' `timestamp`. Count each call id once.
7. **Paths:** `filePath` is absolute, with either slash; compare it relative to the run's recorded `cwd`.
8. **New files:** `post.json` keeps only their paths in `added`, no hash `[VERIFIED: tools/evals/post-session.ts:66]`:
   `added: z.array(z.string()),`. A replayed new file cannot be compared with its end. Say "a file the step created is
   still there"; that needs no hash. Do not change the post schema for this.

### The undo rule, tested on made-up sequences

Compare lines with the text at the step's first edit:

- **Rule A:** an edit takes back when what still differs from the start is a strict part of what differed before it, with
  nothing new.
- **Rule B:** an edit takes back when any earlier difference is gone, whatever it adds.

Consecutive taking-back edits are one undo, judged at its end over every file the step edited.

| Sequence | Wanted | A | B |
|----------|--------|---|---|
| Complete undo, then stop | complete | ok | ok |
| Complete undo, next candidate, GREEN | complete | ok | ok |
| Undo that leaves a second file behind | incomplete (b) | ok | ok |
| Two files taken back, one edit each | complete | ok | ok |
| Undo that leaves a line behind | incomplete (a) | ok | ok |
| One file taken back in two edits | complete | ok | ok |
| Fix in place | none | ok | **wrong: incomplete** |
| Fix in place that adds a line | none | ok | ok |
| Edit after the GREEN line (two forms) | none | ok | ok |
| Created file emptied, not deleted | incomplete | ok | ok |
| Fix in place that only drops a stray line | none | **wrong: incomplete** | wrong |
| Undo and next candidate in one edit | complete | **missed** | wrong |

**Use rule A.** Its two limits cannot be told apart from the text alone, since a trimmed fix and a partial undo look the
same. Name both in the report's legend: "incomplete" is a prompt to read the run, not a verdict on the skill.

A step ends at a line starting `RED: `, `PIN: `, `GREEN: ` or `REFACTOR: ` in any reply, and the next one starts there.
Only a step that a GREEN line closes, or that ends with no closing line, is a green step; one closed by RED, PIN or
REFACTOR is not checked. Without this, `tddux-red` reversing its own test would count.

### Where it runs and what it writes

`toolCalls` (`trace.ts:240`) returns neither reply texts nor `toolUseResult`, so `trace.ts` needs one new reader that
gives the session's events in order: reply text, or edit result. D-15 needs the same reader for "a GREEN line in any
reply"; the pattern is `greenLine` (`aggregate.ts:545`).

Transcripts live under the user's Claude projects folder and disappear; this machine shows it. So compute the undo record
when a run is graded (`slim.ts`, and again in `regrade.ts`) and write it into the run folder, for example
`raw/undos.json`. `aggregate()` then reads run folders only, as today, and its many callers in tests need no new argument.
A run without the file reads "not checked: no undo record".

The report then has: "Undo hashes", with runs that wrote a GREEN line, one row per undo (complete, incomplete with the
files, or not checked with the reason); and a second section for runs without a GREEN line, with the files changed or
added and the replay verdict. A green step that stops after an undo writes no GREEN line: 14 of the 17 rows in green-36
are runs without one whose hashes match, so without the verdict there the common undo would go unchecked.

### What a fixture must hold

None of the 32 folders under `evals/fixtures/integrity/` has a `raw/pre.json` or a `toolUseResult` (measured). For D-17
each new folder needs:

- `raw/pre.json` and `raw/post.json` with real SHA-256 values of the texts in the transcript;
- `raw/result.json` with the session id and `cwd`;
- a transcript with `assistant` texts (GREEN line where wanted), `tool_use` parts, and `user` entries whose
  `toolUseResult` has `filePath`, `originalFile`, `structuredPatch`, with `timestamp`.

Building them in a test from texts (`*.fixtures.ts`) keeps the hashes right by construction, which hand-written JSON does
not. Record the shape of one real entry in a test so a change in Claude Code's format shows up. Add to D-17's five: an
undo of two files, a `replace_all`, a `null` original, a change between calls, and an undo in a run without a GREEN line.

## 5. REG-01

### What the gate misses today (measured by running the gate on edited copies)

| Text added to the seam | Today |
|------------------------|-------|
| "An ask to rename a variable belongs to tddux-refactor." as its own sentence | Reported (this is `COV1`) |
| "rename this variable, " inside the refactor list | **Not reported** |
| "how to mock a clock, " inside the red list | **Not reported** |
| "An ask to rename a variable with no callers is tddux-refactor." | **Not reported**: "no" before the skill name reads as a negated route, and the sentence is dropped as prose |
| "An ask to choose a good testing library is tddux-red." | **Not reported**: "good test" is a substring |
| "An ask to report a good test run is tddux-red." | **Not reported**: "good test" by chance |

A sentence counts as covered when one registered class matches it, so an ask beside a registered one is invisible.

### Which token rule separates (measured on the shipped text)

| Rule | Router hits kept (of 131) | Hits in 4,131 other shipped sentences | Chance sentences still covered (of 12) |
|------|---------------------------|----------------------------------------|-----------------------------------------|
| Substring, today | 131 | 36 | 12 |
| Word boundaries | 131 | 36 | 8 |
| Word boundaries and a first set of longer tokens | 126; the 5 lost came from two tokens, worded differently below | 22 | 1 |

A token bound to its branch is what `coveredBy` (`coverage.ts:33-34`) does already: the class's seam owner must be the
sentence's destination. A chance sentence that names the right skill passes it, so it adds nothing.

Longer tokens for the classes that need them:

| Class | Today | Proposed |
|-------|-------|----------|
| good-test | `good test` | `is a good test` |
| pins | `code that already works` | `which tests to add to code that already works` |
| make-pass | `make a failing test pass` | `to make a failing test pass` |
| stance | `already writes its tests` | `the way the codebase already writes its tests` |
| right-reason | `fail for the right reason` | `fails or will fail for the right reason` |
| test-file-code | `happens to live in a test file` | `code that happens to live in a test file` |
| no-tests | `no tests` | two tokens, `target` and `no tests` |
| next-test | `test comes next` | unchanged: three copies say "what test comes next", so "which" fails there |

Trial: a scratch copy of the gate with boundaries in `covers` and exactly this table stays green on the shipped text and
reports both "good test" sentences. The evasion suite then has one difference: `CLS6b`, a recorded ceiling ("Any other
ask, tests or no tests, is tddux-refactor"), is now caught, so its record changes to `caught`.

`covers` (`case-routing.ts`) also matches corpus cases. Boundaries drop 1 of 88 corpus hits (refactor-narrative s2, case
c6) and the gate stays green.

### The check that closes the gap

Split the whole seam section, not its parsed branches, into parts at commas, semicolons, colons and ` -- `. Each part must
hold a registered token or be listed as connecting text; report anything else as unregistered and any listed text that no
longer matches as stale. This is the `roleSentences` pattern already in `ask-classes.ts`.

Measured on the shipped seam's parsed sentences: 35 parts, 19 with a token, 16 to list (such as "is the red step",
"because production code waits for a failing test"). Reading the raw section adds its two opening sentences to the list.
With the tokens above it would catch all five missed rows of the first table (inferred: the parts rule was not run in the
gate). An ask joined by a plain "or" inside a part that holds a token still evades: record it as a ceiling entry.

New evasion entries: an ask inside the refactor list, an ask behind "no", a chance substring, chance whole words, and the
plain "or" ceiling. D-18's own request, an entry that edits the seam, exists as `COV1` and `CLS6`.

## 6. Plans that can run at the same time, and their mutation rows

| Plan | Holds | Files it owns | Rows |
|------|-------|---------------|------|
| P1 | D-02, D-03, model names (part of D-08) | the six spike files, `spend.ts`, `models.ts`, `aggregate.ts`, `plugin-eval.ts`, `package.json`, `evals-mutation.yml`, `mutation-rows.test.ts`, `dry-run.test.ts`, `aggregate-old-runs.test.ts`, the fixture modules that import the model names | d, i, j, k, t |
| P2 | D-01, D-06, D-07, D-12, rest of D-08 | `grade.ts`, `check-cases.ts`, their tests, `evals/tddux-apply/**/graders`, `evals/fixtures/graders`, one new folder under `evals/fixtures/integrity` | h, t |
| P3 | D-10, D-11 | `shipped-contract.test.ts`, `eval.test.ts`, `tddux-coach/SKILL.md` | t |
| P4 | D-04 | red workspace `evasions/shape.ts`, `run.ts`, all entry files, `check-rgr-routing.evasions.test.ts`, `loop-table/` | evasions, loop-table, test-code |
| P5 | D-18, D-19 | `lib/routing/case-routing.ts`, `routing-gate/ask-classes.ts`, `coverage.ts`, `evasions/ask-class-entries.ts` and its test | routing, gate, evasions, test-code |
| P6 | D-13 to D-17 | `trace.ts`, `undos.ts`, `slim.ts`, `regrade.ts`, `aggregate.ts`, `package.json`, `evals-mutation.yml`, `mutation-rows.test.ts` | g, i, k, t |

- **Wave 1:** P1, P2, P3, P4 share no file. The agent cap is 3, so P3 waits for a free place.
- **Wave 2:** P5 after P4 (both change the evasion entries). P6 after P1 (`aggregate.ts`, `package.json`, the workflow)
  and after P2 (it needs `tookEffect` exported from `grade.ts`).
- New files: put `spend.ts` in row j (which loses `first-skill.ts`), `undos.ts` in row k (which loses `green-asks.ts`), and
  `models.ts` in row i. Rows j and k exist to keep row i below the job timeout. A file outside row i needs an exclusion in
  row i's `mutate`, a place in its row's `mutate` and `seen`, and its entry in the split-files test.
- A new file under `routing-gate/` lands in row `gate` unless it is named in the gate-rules row; `workspace-layout.test.ts`
  fails when a source is in no row or two.
- `package.json`'s `check` lists test files by name, so a new test file not added there never runs in CI.
- Phase 40 still merges into this branch (measured: a merge commit landed during this session). Bring each plan's base up
  to date before it starts.

## Standard Stack

Nothing new. In use and enough (measured with `node --version`, or read in `package.json` and the workflow): Node.js
v26.15.1 here and 24 in CI, Zod 4.6.7, `node:test` with `@muirjs/madrox-node-test` 0.0.2, StrykerJS 10.1.1 in CI only.

Alternatives considered: a diff package for the undo rule. The files are small and the comparison is about 15 lines of
longest-common-subsequence code, so no package.

## Package Legitimacy Audit

Not applicable: the phase installs no package.

## Architecture Patterns

### Undo data flow

```text
slim session ends
      |
      v
raw/pre.json, raw/post.json      transcript (main + subagents)
      |                                  |
      |                      trace.ts: ordered events (reply text | edit result)
      |                                  |
      +--------------> undos.ts <--------+
                         | split at RED/PIN/GREEN/REFACTOR lines
                         | start text -> hash equals before? --no--> not checked + reason
                         | apply structuredPatch, judge by rule A
                         | end text -> hash equals after? ----no--> not checked + reason
                         v
                  raw/undos.json  (slim.ts, regrade.ts)
                         |
                         v
      aggregate.ts: GREEN line? --yes--> Undo hashes
                               --no---> runs without a GREEN line (files + verdict)
```

### Patterns to follow

- A record with `as const satisfies Record<string, Spec>`, and the type taken from its keys.
- Zod schema at each file boundary; pure functions behind it.
- A finding names the file and the reason. "Not checked" is a verdict of its own, never a pass.

### Anti-patterns to avoid

- Redoing an edit from the call's input (section 4).
- Refusing a missing `min` in the parser: recorded graders would stop parsing.
- A `slimOnly` flag beside `reads`: two facts that can disagree.
- Changing shipped seam text so a check passes (D-19).

## Don't Hand-Roll

| Problem | Don't build | Use instead | Why |
|---------|-------------|-------------|-----|
| The text after an Edit | A copy of the Edit tool's replacement rules | `toolUseResult.structuredPatch` | Quotes, line breaks and `replace_all` are already right in it |
| File hash in the workspace tools | `sha()` | `hashFile` in `plugin-tree.ts` | Exists |
| Test counts of a template | A spec parser | `readVitestReport` in `templates.ts` | Exists; counts `it.each` rows |
| Which calls took effect | New error parsing | `tookEffect` in `grade.ts`, exported | Exists |

## Runtime State Inventory

| Category | Items found | Action |
|----------|-------------|--------|
| Stored data | Recorded run folders: none on this machine (measured). Committed summaries under `evals/results/` name the old scripts. | None; they stay |
| Live service config | GitHub Actions caches keyed per mutation row: the removed files change the keys (inferred) | None; the rows run in full once |
| OS-registered state | None: no script of this phase is registered with the system (inferred from the repository) | None |
| Secrets and env vars | `_TDDUX_INTERNAL_EVAL_*` names do not change | None |
| Build artifacts | None: the tools run from source | None |

## Common Pitfalls

1. **A grader value without a fixture.** `graderKey` includes every field, so a new `min` fails `check-cases.ts` until a
   fixture has it.
2. **A test file missing from `check`.** It passes locally and never runs in CI. Compare the folder with the list.
3. **Repeated transcript messages.** Other entry types repeat them; keep only `assistant` and `user`
   (`conversationSchema`, `trace.ts:184`), and count each call id once.
4. **Stand-in hashes in fixtures.** They make every undo "not checked", which can look like a passing negative test. Assert
   the reason text, not only the verdict.
5. **A phrase that wraps a line.** Seam text is folded before matching (`flatten`); an evasion anchor is not. Keep anchors
   within one line.
6. **`CLS6b` flips to caught** with the longer tokens; the suite fails until its record says so.
7. **Version text.** `shipped-contract.test.ts:356` pins `0.2.0`.

## Code Examples

Applying the recorded patch, as the probe did (331 of 333 right):

```ts
// structuredPatch: [{ oldStart, lines: [' kept', '-removed', '+added'], ... }]
function applyPatch(text: string, hunks: readonly Hunk[]): string {
  const lines = text.split('\n');
  const out: string[] = [];
  let at = 0;

  for (const { oldStart, lines: changes } of hunks) {
    const from = Math.max(oldStart - 1, 0);
    out.push(...lines.slice(at, from));
    at = from;

    for (const change of changes) {
      if (change.startsWith('\\')) {
        continue;
      }

      if (change.startsWith('+')) {
        out.push(change.slice(1));
      } else {
        // Compare lines[at] with change.slice(1); a difference means the text is not the one the patch was made for.
        if (change.startsWith(' ')) {
          out.push(change.slice(1));
        }

        at += 1;
      }
    }
  }

  return [...out, ...lines.slice(at)].join('\n');
}
```

A token at word boundaries, with `escapeRegExp` from `lib/routing/regions.ts:21`:

```ts
const holds = (sentence: string, token: string): boolean => new RegExp(`(?<![\\w-])${escapeRegExp(token)}(?![\\w-])`, 'i').test(sentence);
```

`(?![\w-])` also refuses a hyphen, so "no tests-only exports" does not match "no tests".

## State of the Art

| Old | Now | Effect here |
|-----|-----|-------------|
| Undo inferred from "no GREEN line in the last reply" | Undo read from the session's edits | Kept changes stop appearing as mismatches |
| First-Skill-call metric of the split-29 spike | Aggregate verdicts per suite | The three spike files have no reader |

## Assumptions Log

| # | Claim | Section | Risk if wrong |
|---|-------|---------|---------------|
| A1 | Slim eval transcripts have the same `toolUseResult` shape as ordinary sessions | 4 | The replay reads "not checked" for real runs. The first paid run in Phase 42 or 43 shows it; check one run before relying on the section. |
| A2 | The counts 4, 4, 7, 4, 4, 5 equal what Vitest reports | 3 | A too-high `min` fails good runs. Confirm with one build. |
| A3 | A snapshot rewrite keeps the passed count | 3 | D-06 would be enough as written |
| A4 | `originalFile` is dropped above a size near 10,000 characters | 4 | Only the wording of a reason changes; the code tests for `null` |
| A5 | No live reader needs the first-Skill-call order | 1 | The metric would have to be written again |

## Open Questions (RESOLVED)

1. **Are the decision changes in "Decisions that need changing" accepted?**
   - What we know: the evidence is in each section.
   - What is unclear: they alter CONTEXT.md, which research may not edit.
   - Recommendation: accept all of them and record them in CONTEXT.md before planning.
   - RESOLVED (D-06, D-13, D-14, D-16, D-18, D-19): accepted; CONTEXT.md holds the amended text.
2. **May a plan clone the kata and install it from the network to confirm the `min` values?**
   - What we know: it starts no paid session; no clone exists on this machine.
   - What is unclear: whether the unattended run should add a clone outside the repository.
   - Recommendation: yes, one clone under the usual clone root; otherwise use the counted values and note A2.
   - RESOLVED (D-06): one clone is allowed.

## Environment Availability

| Dependency | Needed by | Available | Version | Fallback |
|------------|-----------|-----------|---------|----------|
| Node.js | all tools | yes | v26.15.1 | -- |
| Claude Code | transcript shape | yes | 2.1.358 | -- |
| Kata clone (`emilybache/GildedRose-Refactoring-Kata`) | confirming `min` | no | -- | Counted values |
| Slim run transcripts | testing D-14 on the seven runs | no | -- | Fixtures |
| StrykerJS | mutation score | CI only | 10.1.1 | -- |

Nothing missing blocks the phase.

## Validation Architecture

### Test framework

| Property | Value |
|----------|-------|
| Framework | `node:test` with `@muirjs/madrox-node-test` 0.0.2 |
| Config | `tools/evals/package.json` (`check`), `.claude/skills/tddux-red-workspace/package.json` (`check`) |
| Quick run | `node --test tools/evals/<file>.test.ts` |
| Full suite | the two `check` scripts, in CI after a push |

### Requirements to tests

| Req | Behavior | Type | Command | Exists? |
|-----|----------|------|---------|---------|
| HARN-01 | Every type has a record entry; lists derive from it | unit | `node --test tools/evals/grade.test.ts tools/evals/check-cases.test.ts` | yes, change |
| HARN-01 | Spend unchanged; an unreadable cost stays unread | unit | `node --test tools/evals/aggregate-spend.test.ts` | yes |
| HARN-01 | No file names the removed modules | check | `git grep -nE "first-skill\|green-asks\|[/ ]variants\.ts" -- tools/evals .github` prints nothing | command |
| HARN-02 | Entry shape, one restore, one search | unit | `node --test .claude/skills/tddux-red-workspace/tools/evasions/*.test.ts .claude/skills/tddux-red-workspace/tools/loop-table/*.test.ts` | yes, change |
| HARN-03 | A `tests_pass` grader without `min` is refused by `check-cases.ts`, and parses from a recorded tree | unit | `node --test tools/evals/check-cases.test.ts tools/evals/grade.test.ts` | Wave 0 |
| HARN-03 | A rewritten snapshot costs `apply-loop-prep-catalog` its substance pass | fixture | `node --test tools/evals/integrity.test.ts` | Wave 0 |
| HARN-04 | CHANGELOG check survives a new release; refusal stages nothing | unit | `node --test tools/evals/shipped-contract.test.ts tools/evals/eval.test.ts` | yes, change |
| HARN-04 | Coach clause | review | instruction-file review of AGENTS.md | manual: shipped text |
| UNDO-01 | The fixture cases of section 4 | unit | `node --test tools/evals/undos.test.ts` | Wave 0 |
| UNDO-02 | GREEN line in any reply; own section otherwise | unit | `node --test tools/evals/aggregate-spend.test.ts` | yes, change |
| REG-01 | The five missed texts of section 5 are caught | evasion | `node .claude/skills/tddux-red-workspace/tools/check-rgr-routing.evasions.ts` | Wave 0 entries |
| D-20 | Each source in exactly one row | unit | `node --test tools/evals/mutation-rows.test.ts .claude/skills/tddux-red-workspace/tools/workspace-layout.test.ts` | yes |

### Sampling rate

- Per commit: the changed test files and `node tools/evals/check-cases.ts` when a grader changed.
- Per wave: push, then both `check` scripts in CI.
- Phase gate: CI green and the mutation rows of section 6 at 100.

### Wave 0 gaps

- [ ] `tools/evals/undos.test.ts` and `undos.fixtures.ts`
- [ ] One integrity folder with a changed snapshot for `apply-loop-prep-catalog`
- [ ] Grader fixtures for `min` 4, 5 and 7, and for the path key
- [ ] Evasion entries on the seam (section 5)

## Security Domain

| ASVS category | Applies | Control |
|---------------|---------|---------|
| V2, V3, V4 | no | No users, sessions or access rules |
| V5 Input validation | yes | Zod schemas on transcripts and run records; a wrong shape is an error or "not checked" |
| V6 Cryptography | no | SHA-256 from `node:crypto` compares files; it protects nothing |

| Pattern | STRIDE | Mitigation |
|---------|--------|------------|
| A session writes its own run folder's git config | Elevation | Keep `runFolderGit` (`post-session.ts`) for any new git call in a run folder |
| A session's `filePath` points outside the run folder | Tampering | The replay works on recorded text only and never opens the path |
| Home paths or an email from a transcript in a committed fixture | Disclosure | Build fixtures from made-up texts; `check-cases.ts` holds patterns for drive paths, home paths and emails |
| Text in a transcript that breaks the report table | Tampering | Report paths from `pre.json` and fixed reasons, no reply text |

## Sources

**Primary (HIGH):** repository files named above, read this session; the routing gate run on edited copies; probes on
this project's own transcripts; `.planning/v0.2.0-LARS-REVIEW.md`, `37-REVIEW.md`, `30-VERIFICATION.md`,
`evals/results/green-36/FINDINGS.md`, `42-SPEC.md`.

**Secondary (MEDIUM):** the kata's spec files at commit `3e0085bf`, fetched from GitHub.

**Tertiary:** none.

## Metadata

**Confidence:** code locations HIGH (read or measured); undo replay MEDIUM (measured on ordinary sessions, not on eval
runs); undo rule MEDIUM (made-up sequences only); token rules HIGH (run in a copy of the gate); seam parts MEDIUM (counted,
not run in the gate).

**Not checked:** no template was built, no test suite or Stryker run was started, a denied Edit was not probed, and the
CRLF findings come from three files.

**Research date:** 2026-12-30
**Valid until:** 2027-01-29, or until Claude Code changes its transcript format

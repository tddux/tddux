---
phase: 34-green-kinds-and-strategy
plan: 04
subsystem: tddux-green references, eval contract tests, docs
status: complete
tags: [tddux-green, green-kinds, field-use, hygiene-floor, readme, changelog, evals]
requires: [34-03]
provides:
  - the mechanism, data and bounded-loop kinds (leaves and kinds.md rows); the index is complete at eleven kinds
  - README and CHANGELOG text for the strategy by confidence and the green kinds
  - tools/evals/green-kinds.ts and green-kinds.test.ts (the kinds contract module)
affects: [tddux-green SKILL.md step 4, check-hygiene scopeFloor, tools/evals check script]
tech-stack:
  added: []
  patterns: [typed parse of a Markdown table cell with a throw on unknown spellings, step-reference resolver over SKILL.md]
key-files:
  created:
    - plugins/tddux/skills/tddux-green/references/kind-mechanism.md
    - plugins/tddux/skills/tddux-green/references/kind-data.md
    - plugins/tddux/skills/tddux-green/references/kind-bounded-loop.md
    - tools/evals/green-kinds.ts
    - tools/evals/green-kinds.test.ts
    - .planning/phases/34-green-kinds-and-strategy/34-04-CYCLE-LOG.md
  modified:
    - plugins/tddux/skills/tddux-green/references/kinds.md
    - plugins/tddux/skills/tddux-green/SKILL.md
    - tools/evals/shipped-contract.test.ts
    - tools/evals/shipped-text.ts
    - tools/evals/shipped-text.test.ts
    - tools/evals/identity.test.ts
    - tools/evals/check-skills.ts
    - tools/evals/loop-text.test.ts
    - tools/evals/package.json
    - .claude/skills/tddux-refactor-workspace/tools/check-hygiene.ts
    - .claude/skills/tddux-refactor-workspace/tools/check-hygiene.test.ts
    - README.md
    - CHANGELOG.md
decisions:
  - "Step 4's change-kind list in tddux-green SKILL.md grows with each new kind (mechanism, data, bounded loop); a contract test ties that list to the named moves read from kinds.md, and loop-text's literal pin of the list became a shape pin"
  - "The hygiene floor test asserts the floor equals the measured counts (D-12), replacing the literal deepEqual and the >= check (D4)"
  - "README and CHANGELOG describe the whole first green by D-22 (sure of a thin path and quick), not by the plan's older no-hard-coded-result wording"
metrics:
  duration: about 50 minutes
  completed: 2026-12-15
estimate:
  tokens: 75000
actuals:
  tokens: 33000
  tasks: 3
  commits: 8
plan_head_before: 69851bede1894dcdced9ab2aa5510b5cc8a1f6c5
plan_head_after: a2111d2867668e4a775005eec29e3365d94faec9
---

# Phase 34 Plan 04: the last three green kinds and the reader docs Summary

The mechanism, data and bounded-loop kinds ship as own-words leaves that each say they rest on field use, completing
kinds.md at eleven kinds with seven named moves; README and CHANGELOG describe the strategy by confidence and the
kinds; and the kinds contract now lives in its own tested module with a typed move-cell parser and a step-reference
resolver.

`commits: 8` counts the commits from BASE to `plan_head_after`; this SUMMARY's own commit follows them.

## BASE and counts

BASE `69851bed`. Precondition held (34-03's "Fix round result" section exists; every 34-03 leaf passes its oracle
route in 34-ORACLE-REVIEW.md).

| Check | BASE | After Task 1 | After Task 2 / end |
| --- | --- | --- | --- |
| hygiene wide / verbatim | 211 / 208 | 212 / 209 | 214 / 211 (BASE+3) |
| `scopeFloor` | 211 / 208 | 212 / 209 | 214 / 211 |
| check-provenance files | 207 | 208 | 210 (BASE+3) |
| check-citations files | 207 | 208 | 210 (BASE+3) |
| check-skills | OK - 4 skills, 9 example lines, 6 grader definitions | same | same |
| RGR-ROUTING | GREEN, 229 rows | GREEN, 229 | GREEN, 229 |
| LOOP-TABLE | GREEN, 149 states | not touched | GREEN, 149 states |
| RED-REFS | GREEN | GREEN | GREEN |
| tddux-green SKILL.md lines | 332 | 332 | 332 |
| hand-back phrase lines in tddux-green | SKILL.md:3 | | SKILL.md:3 |
| check-names files | 3819 | | 3825 (three leaves, the cycle log, green-kinds.ts and its test) |

Final targeted runs: shipped-contract pass 66 fail 0; green-kinds 97/0; shipped-text 15/0; identity 53/0;
check-skills.test 127/0; loop-text 171/0; leaf-read-text 29/0; check-hygiene.test 19/0; tsc tools/evals 0;
tsc refactor-workspace tools 0; ASCII scan of the touched shipped, doc and module files clean.

## Commits

| Commit | Subject |
| --- | --- |
| 523451b5 | feat(tddux-green): add the mechanism kind |
| 9d4325e5 | feat(tddux-green): add the data and bounded-loop kinds |
| 70564b98 | docs: describe the green strategy and the green kinds |
| bec02179 | refactor(evals): define fold and section once in shipped-text.ts |
| 058591cc | refactor(evals): move the green kinds contract into its own module |
| 1bad4366 | test(evals): parse each kinds.md move cell once and refuse unknown ones |
| 22fd6a4e | test(evals): pin kind-leaf rules as rows of the leaf tables |
| a2111d28 | test(evals): resolve the steps and paragraphs each kind leaf names |

The deferred review items (N1, D1-D5) went in as their own five commits after the plan's three, so each diff reads
in one pass.

## Readings taken

- The field-use line is "This kind rests on field use, not on a published description of the practice.", byte for
  byte in each of the three leaves, at the end of `## When it applies`. The pin scans every shipped Markdown file for
  "rests on field use", so the line cannot appear anywhere else.
- Bounded loop is a kind only when the loop waits on I/O or time; data only when the spec gives the value in full; a
  mechanism the code cannot reach yet goes to step 4's open check. The leaves name done checks 3 and 4 by their bold
  names and restate none of their pinned phrases.
- The bounded-loop leaf says "The No unasked behavior check in green-done.md allows that bound." rather than the
  plan's "allows the bound even when no test reaches it", which would come close to restating check 4's clause.

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 2 - Missing critical functionality] Step 4's change-kind list in SKILL.md**
- **Found during:** Task 1
- **Issue:** tddux-green step 4 says the classification rule "holds for the change kinds there (condition edit, error
  path, reuse and whole first green); the index's other rows are situations". A new kind left off that list reads as
  a situation, so step 4 would not skip steps 5 to 7 for it.
- **Fix:** the list gains mechanism (Task 1), then bounded loop and data (Task 2), alphabetical. A new contract test
  ties the list to the named moves read from kinds.md; loop-text.test.ts's literal pin of the list became
  `\([^)]*\)` in the same commit, since the new test now holds the list.
- **Files:** plugins/tddux/skills/tddux-green/SKILL.md, tools/evals/shipped-contract.test.ts (later green-kinds.test.ts),
  tools/evals/loop-text.test.ts
- **Commits:** 523451b5, 9d4325e5
- SKILL.md is not in the plan's `files_modified`; the instruction review should cover this hunk (below).

**2. [D4 applied as an equality] The hygiene floor test**
- The brief said to drop the duplicated literal and its `deepEqual` line. The test now asserts
  `deepEqual(checkHygiene(repo).counts, scopeFloor)`, so the floor must equal the counts (D-12) and a lagging floor
  fails, instead of only `>=`. Commit 523451b5.

### Departures from the quoted text

- README and CHANGELOG: the plan's text says the first test of a new unit "that no hard-coded result passes" takes a
  whole first slice. D-22 replaced that criterion, so both files say instead that it does so when sure of a thin
  working path through every layer and able to make it pass quickly.
- README: "For a change that makes the code handle more cases, it picks the highest-priority transformation" carries
  the plan's "the priority applies to changes that make the code handle more cases".
- The plan's last commit was `docs(34-04): cycle log and summary`; the cycle log was committed with each task instead,
  and the last commit carries this SUMMARY.
- Leaf example lines: `GREEN: mechanism -- flushes the log buffer on the next tick passes; 6 tests green`,
  `GREEN: data -- lists the public holidays of 2027 passes; 8 tests green`,
  `GREEN: bounded loop -- retries the upload until the server accepts it passes; 7 tests green`.

### Deferred review items

- **N1 and D5 (done, bec02179 and 058591cc):** `fold` and `section` are defined once in shipped-text.ts with tests;
  check-skills.ts (its `foldSpace` and two inline folds), identity.test.ts (its `section`) and shipped-contract.test.ts
  use them. `section` now matches the exact heading line and throws when it is missing (identity's semantics; the
  former `leafSection` returned an empty string). The kinds contract moved to tools/evals/green-kinds.ts and
  green-kinds.test.ts; the `check` script in tools/evals/package.json runs the new file. 150 tests before and after
  the move. `countMatches` was already defined once in shipped-text.ts.
- **D1 (done, 1bad4366):** `parseMove` reads each move cell once into `KindMove` (named, pair, taken with
  `classified`, none) and throws on any other spelling; a seeded "the move made" cell failed the test first.
- **D2 (done, 22fd6a4e):** five per-leaf tests and half of the ranking test became 13 rule rows; one more row pins the
  mechanism leaf's open-check rule.
- **D3 (done, a2111d28):** `stepReferenceProblems` resolves step numbers, step parts such as 7(a), step ranges, and
  four named "Doing the step" paragraphs. Seeded wrong references failed first; all eleven leaves resolve. Limit: it
  checks references written as "step N", "the <name> paragraph", "the <name> exception" or "the stop list"; a
  paragraph named in any other wording is not checked.
- **D4 (done, 523451b5):** see deviation 2.

## Left to CI and the orchestrator

- Not run locally (Lars, 2026-12-14: "You should delegate heavy work to CI while keeping targeted runs local"): the
  `Evals check` and `Names check` workflows on the pushed merge, Stryker (`Evals mutation`, `Workspace mutation`), and
  check-rgr-routing.evasions.test.ts. green-kinds.ts is new production code under the evals Stryker config
  (`mutate: ['*.ts', ...]`, break 100); its seeded tests target each branch, but its mutation score is unmeasured.
- Orchestrator gates from the plan: the D-19 `oracle` non-contradiction question for kind-mechanism.md, kind-data.md
  and kind-bounded-loop.md against tdd-by-example; the D-13 instruction review of the BASE..HEAD diffs of kinds.md,
  the three new leaves and the step 4 hunk of tddux-green SKILL.md; the fix round.

## Known Stubs

None.

## Threat Flags

None. No network, auth or file-access surface; the new module reads repository files only.

## Self-Check: PASSED

The three leaves, green-kinds.ts and green-kinds.test.ts exist; all eight commits are on HEAD
(`git log --format=%h 69851bed..HEAD`); the SUMMARY and cycle log are ASCII.

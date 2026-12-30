---
phase: 41
phase_name: "Eval harness and grader debt"
project: "tddux"
generated: "2026-12-31"
counts:
  decisions: 6
  lessons: 6
  patterns: 5
  surprises: 4
missing_artifacts:
  - "41-UAT.md"
---

# Phase 41 Learnings: Eval harness and grader debt

## Decisions

### Undos are found by replaying a session's own edits, not by a hook
`tools/evals/undos.ts` rebuilds each edited file from the patches the transcript records and checks both ends against the
hashes of `raw/post.json`. The record is written to `raw/undos.json` after the session has been graded.

**Rationale:** a hook would change what the measured session sees. Lars signed off that nothing a session sees changed.
**Source:** 41-CONTEXT.md (D-13), 41-06-SUMMARY.md, 41-VERIFICATION.md

### The undo rule has six accepted limits
Among them: going back to an earlier try that replaced a line is no undo, and a try that only changed spacing is seen as
put back only when its lines are put back exactly. The full list stands above `takesBack` and in the report legend.

**Rationale:** the report only points to runs worth reading by hand, and it lists the limits. Lars, 2026-12-30: "1: OK".
**Source:** 41-CONTEXT.md (D-14), 41-07-SUMMARY.md, 41-VERIFICATION.md

### An undo without proof is "not checked", never "complete"
A missing hash, an edit without its result, a change outside Edit and Write, or a patch that does not fit gives "not
checked" with its reason.

**Rationale:** a record must not say "complete" over evidence it does not have (T-41-18).
**Source:** 41-06-SUMMARY.md

### One record per grader type, and a stated count for every tests_pass grader
`graderSpecs` in `grade.ts` holds the keys, the evidence, the required field and the pass rule of each type.
`check-cases.ts` refuses a `tests_pass` grader without `min`, or with `min: 0`.

**Rationale:** the lint, the parser and the grading read one place, and a deleted test no longer passes unseen.
**Source:** 41-02-SUMMARY.md, 41-07-SUMMARY.md

### An unregistered part of the routing seam fails the gate
The gate splits the seam at commas, semicolons, colons, slashes and spaced double hyphens, and each part is a registered
ask or one of the listed connecting texts. An ask joined by a word or put in parentheses stays a recorded ceiling
(SEAM3).

**Rationale:** a list of what is allowed catches an ask nobody registered; a list of known asks cannot.
**Source:** 41-05-SUMMARY.md, 41-07-SUMMARY.md

### Shared dependency pins change in all three packages at once
The `overrides` block of the eval tools and both skill workspaces is one block with a test that keeps the copies equal.
minimatch went from 11.0.12 to 11.0.28 in all three for GHSA-p9q2-3w37-w9wr.

**Rationale:** the pins are exact, so a lockfile update alone cannot move a package past its override.
**Source:** RUN-GATE.md (2026-12-12 entry), AFK-LOG-v0.2.1.md

---

## Lessons

### Tests built by the rule's author missed the ordinary inexact revert
All fixtures of plan 41-06 put a file back exactly or left whole lines behind. The verifier's own probe dropped a final
newline, a blank line, indentation or a semicolon, and none of those undos was reported.

**Context:** the first verification failed on it, and a gap plan with six fixtures closed it.
**Source:** 41-VERIFICATION.md, 41-07-SUMMARY.md

### Passing unit tests and red-first cycles still left 12 surviving mutants
CI's mutation run found 12 survivors in plan 41-06's new code after 148 green tests. Five of them ended by removing the
code rather than by adding a test.

**Context:** `filter`, `map`, `toSpliced` and destructuring left fewer places for a mutant than the first form.
**Source:** 41-07-SUMMARY.md

### A token matched as a substring passes sentences it should not
"a good testing library" counted as the good-test ask. Whole-word matching, with a hyphen joining words, fixed it.

**Context:** one function, `holdsToken`, now serves coverage and collisions; mode-gate admission still has a boundary on
the left only.
**Source:** 41-05-SUMMARY.md

### A pass count does not see a rewritten golden master
A run that regenerates the snapshot keeps every test passing. Only a hash of the snapshot file fails it.

**Context:** `snapshot-unchanged.md` is the one substance grader of the loop-prep case that sees it.
**Source:** 41-02-SUMMARY.md

### The kata's approvals test needs `npx` in the project folder
Started through `node <vitest.mjs> --root`, four templates showed two failed tests instead of one, because the approvals
test starts `ts-node` from PATH.

**Context:** count tests the way the suite's `testCommand` runs them.
**Source:** 41-02-SUMMARY.md

### A seeded fault left in place spoils the next red
One Edit that should have removed a seeded fault did not match, and two later runs were red for that reason too.

**Context:** check that the seed is gone before the next cycle.
**Source:** 41-06-SUMMARY.md

---

## Patterns

### Prove a wide rewrite by comparing converted old data with new data
A script converted all 68 evasion entries at the plan's base to the new form and compared them with the new tables, and
the printed output kept its sha256.

**When to use:** a change of form over many table rows that must not change meaning.
**Source:** 41-04-SUMMARY.md

### Pin the literal totals of a table suite
The evasion suite pins the number of entries, of caught ones and of ceilings, so an added or lost row fails a test.

**When to use:** a table-driven check whose empty or shorter table would still pass.
**Source:** 41-04-SUMMARY.md, 41-05-SUMMARY.md

### See a test-after test red on a seeded fault
Each test that passed on its first run was shown failing on a small wrong change, which was then put back with Edit.

**When to use:** a characterization or contract test that has no natural red.
**Source:** 41-03-SUMMARY.md, 41-06-SUMMARY.md

### Name a rule's limits where its reader sees them
The undo rule's limits stand in the code comment and in the legend of the report, not only in the plan.

**When to use:** a heuristic whose output a person acts on.
**Source:** 41-07-SUMMARY.md

### Write a contract test against the newest release, and one per past release
The CHANGELOG test checks the newest heading against `plugin.json`, and a separate test holds what 0.2.0 must name.

**When to use:** a test that would otherwise break at every version bump.
**Source:** 41-03-SUMMARY.md

---

## Surprises

### Two criteria of one plan disagreed
Plan 41-06 asked both that every run of the old undo list appear in a section, and that a GREEN run without an undo have
no row. The second was built, since the first kept the false mismatch the plan removes.

**Impact:** one logged decision; a plan check that compares criteria with each other would have caught it.
**Source:** 41-06-SUMMARY.md

### The evasion mutation row passed CI's 90-minute limit
The new entries made one Workspace mutation row too long, and the job was cancelled.

**Impact:** the row was split in two (dac77bb5).
**Source:** AFK-LOG-v0.2.1.md, 41-VERIFICATION.md

### Phase 29's spike code was still 2,789 lines
Three modules and their tests had no importer outside the spike.

**Impact:** deleted, with their mutation rows.
**Source:** 41-01-SUMMARY.md

### Verification needed three rounds, the last for a sign-off
The first found the inexact reverts. The second waited for Lars on the limits. The third had every truth met and still
waited for one judgment-tier prohibition.

**Impact:** ask for every human item of a verification in one message, not one after the other.
**Source:** 41-VERIFICATION.md

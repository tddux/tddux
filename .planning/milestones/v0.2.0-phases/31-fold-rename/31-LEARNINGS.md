---
phase: 31
phase_name: "Fold rename"
project: "tddux"
generated: "2026-12-14"
counts:
  decisions: 4
  lessons: 6
  patterns: 4
  surprises: 4
missing_artifacts:
  - "31-UAT.md"
---

# Phase 31 Learnings: Fold rename

## Decisions

### Rename by a second generation in the names table, not a new map
`tddux-tpp` -> `tddux-green` became the second rename in `names.ts`, and a run set is spelled at the oldest generation
any of its names holds (`recordedGeneration`), so runs recorded under every era still aggregate.

**Rationale:** one table owns every rename; old results stay readable without a per-era special case.
**Source:** 31-01-SUMMARY.md, 31-SECURITY.md (T-31-02)

### Parity against 0.1.1 frees only the description
The one-time parity check (D-10) compares the renamed skill with `tddux@0.1.1` byte for byte except the description
scalar; review WR-01 then held the free region to the description's own lines.

**Rationale:** the fold promised the same procedure under a new name; only the trigger text may change.
**Source:** 31-04-SUMMARY.md, 31-REVIEW.md (WR-01)

### EVAL-03 option (a): a same-day 0.1.1 baseline, pass rule fixed before the runs
78 runs, 11.58 USD, compared by Wilson interval against the baseline arm; Lars approved the spend ("1-3: OK").

**Rationale:** a same-day baseline removes model drift from the comparison; a pre-registered rule keeps the verdict honest.
**Source:** 31-06-SUMMARY.md, evals/results/fold-31/FINDINGS.md

### Equivalent mutants get named Stryker disable comments; guards stay
151 of 176 survivors were killed with behaviour tests; 15 equivalent or unreachable ones got a disable comment naming
the mutator and the reason, and the green-asks set-check guard was kept rather than deleted.

**Rationale:** a contrived test for an unobservable mutant tests internals; deleting a guard loosens a gate.
**Source:** 31-MUTATION-FIX.md

---

## Lessons

### A codemod over a slug misses tokens next to escapes and data derived from the text
The rename codemod skipped `\ntddux-tpp` (the `n` of the escape read as a word character) and left pinned lengths,
offsets, sorted lists and removed/added counts that follow the slug's length.

**Context:** mutation test 9c and eight provenance tests failed; all were fixed by hand with no gate rule changed.
**Source:** 31-03-SUMMARY.md, 31-05-SUMMARY.md

### A rename can be "done" while nothing stops the old name returning
Verification passed with no check that fails if `tddux-tpp` comes back; validation proved it with a temporary break
that every existing check let through, and added `retired-names.test.ts`.

**Context:** D-09 finding 6 had been deferred to the milestone review.
**Source:** 31-VALIDATION.md, 31-VERIFICATION.md

### Half-renamed suites: config renamed, grading rubrics not
The e2e suites' `trackSkills` named `tddux-green` while `targets.json` and `evals.json`, which the harness grades
against, still named `tddux-tpp`, because the plan filed them as records.

**Context:** review WR-03; fixed slug-only.
**Source:** 31-REVIEW.md

### A changed description is a behaviour change for the CHANGELOG
The Unreleased entry first said only the name changed; the new description changes when the skill loads.

**Context:** review WR-02, fixed after 31.1-03 merged.
**Source:** 31-REVIEW.md

### Adding a plugin file needs the refactor workspace check, which holds the hygiene scope floor
A plugin file added in Phase 31.1 broke four hygiene tests; CI's Evals check caught it because no local run of the
refactor workspace check followed the new file. (Corrected 2026-12-14: an earlier version said that check does not
run check-hygiene.test.ts; it has since 6fe522cb.)

**Context:** fixed by raising the scope floor to 201/198 (f49395a8); a plan that adds a shipped file runs the
refactor workspace check.
**Source:** CI run on 01ee1e05; 31-VALIDATION.md (allowed checks list)

### A new test file can trip the repo's own old-name check
`retired-names.test.ts` held the first-generation token in a comment and failed the Names check in CI.

**Context:** fixed in b3c18e48; run `check-names.ts` on every new file before pushing.
**Source:** CI Names check on 8e469830

---

## Patterns

### Prove a coverage gap with a temporary break
Break the shipped text the way the requirement forbids, run every check, and add a test only when all stay green.

**When to use:** validating that a requirement has a check that fails on breakage.
**Source:** 31-VALIDATION.md

### Line-multiset proof for a mechanical rename
Map the old slug onto the removed lines and compare removed and added line multisets; zero residual outside the listed
hand edits proves the commit is the rename and nothing else.

**When to use:** auditing a large rename or codemod commit.
**Source:** 31-SECURITY.md (T-31-06)

### Pin eval cells to a SHA so later phases stay out
The run set pinned the arms to 645dc7d7 and the baseline to d8d0def5, so Phase 31.1 merges during the run could not
change what was measured.

**When to use:** any metered run that spans other work on the branch.
**Source:** 31-06-SUMMARY.md, 31-SECURITY.md (T-31-14)

### Mutation fixes verified by CI instead of the local queue
A worker writes killing tests and applies each mutant by hand where it can; the pushed branch's CI mutation run is the
real check.

**When to use:** survivors spread over many files while the heavy lock is busy.
**Source:** 31-MUTATION-FIX.md

---

## Surprises

### The renamed skill outscored 0.1.1 on the apply kata
Sonnet wrote the GREEN line and read transformations.md in 8 of 8 apply runs against 1 of 8 on 0.1.1.

**Impact:** the new make-pass description likely triggers more often (inferred; transcripts not kept).
**Source:** 31-06-SUMMARY.md

### Opus seldom reads the transformation list on the apply kata, on both versions
1/5 and 0/5 (invoke twin 1/5).

**Impact:** an existing gap, carried to Phase 36.
**Source:** evals/results/fold-31/FINDINGS.md

### Mutation survivors were mostly older debt
About 140 of 176 survivors sat in Phase 29 files (first-skill.ts alone 119), not in Phase 31's changes.

**Impact:** the milestone-end 100 rule pulls old debt into the current milestone.
**Source:** 31-MUTATION.md

### A pathless rg hung a background researcher for five hours
`rg -l <pattern>` with no path read stdin in a subagent shell and never returned.

**Impact:** briefs now say to always pass a path.
**Source:** STATE.md session notes; memory rg-no-path-hangs-background-shell

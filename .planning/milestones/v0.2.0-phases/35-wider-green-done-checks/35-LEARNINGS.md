---
phase: 35
phase_name: "Wider green-done checks"
project: "tddux"
generated: "2026-12-18"
counts:
  decisions: 6
  lessons: 5
  patterns: 4
  surprises: 3
missing_artifacts:
  - "35-UAT.md"
  - "35-CONTEXT.md"
---

# Phase 35 Learnings: Wider green-done checks

## Decisions

### After the module runs, the green runs the importer specs, then the fast suite when it is cheap
Every other test file that imports a production module the change edited runs as one command; then the project's
test command without its slow tests runs unless its last run in this reply took a minute or more. A runner with no
duration line is timed with a time command around it.

**Rationale:** a change can break a caller's tests that the module runs never reach, and a full suite every cycle
costs too much; the one-minute line keeps a slow suite to one run per reply (Lars, "1: OK", "2: OK", and
"3. Oracle directive D2: OK", 2026-12-17).
**Source:** 35-01-SUMMARY.md, 35-SPEC.md "Resolved by Lars", 35-ORACLE-REVIEW.md

### A wider-run failure is undone and the same command run again inside the undo paragraph
A test red in the importer run or the fast suite is never skipped; the change is undone and the run repeated, so a
test that was already red is told apart from one the change broke.

**Rationale:** the already-red rule ("never delete, comment out, skip or edit that test") must reach the wider runs,
or a green could pass by ignoring them (T-35-02).
**Source:** 35-01-SUMMARY.md, 35-SECURITY.md

### The project's own type check, lint and formatter run after the tests, and only the change's findings count
Lint and the formatter run on the production files the change edited, never on test code; the type check runs as
the project defines it, in a mode that writes no files. A finding counts against the change only on a line the
change added or changed, or in a production file where the run before the change did not have it. One round of
fixes, then every test run and check again; a finding left fails the step.

**Rationale:** the green step must not leave warnings behind, and must not grow into a cleanup of findings that were
already there (spec R4, R5).
**Source:** 35-02-SUMMARY.md, 35-02-INSTRUCTION-REVIEW.md

### A new type error in an unchanged caller fails the green (Lars reversed his own spec ruling)
The type check and lint on each file run once before the first edit; a finding in another production file that the
before-run did not have counts against the change. Lars, 2026-12-18: "By "5-6: OK", the "6" was "6. A new type
error in an unchanged caller fails the green (oracle round 10, D-A)"", reversing "3: OK" from the spec. Claude
extended the same rule to lint (O11-2, Claude's ruling).

**Rationale:** the oracle (beck-blog, round 10, directive D-A) held that a finding the change causes on untouched
lines must fail the step; the spec's reading left it to the test runs, which do not see a type error.
**Source:** 35-SPEC.md, 35-ORACLE-REVIEW.md rounds 10-13, commits a2df8997, 5891666b, d0970d1e

### A sixth done check, No silencing
A green that adds a suppression comment or a type assertion to pass a check fails done check 6.

**Rationale:** without it, the project-check rule invites the cheapest way past a finding (T-35-07).
**Source:** 35-02-SUMMARY.md, 35-SECURITY.md

### All three step skills find the test command where the project names it
Scripts, Makefile and Nx targets, the runner's config, and commands the project's CLAUDE.md, AGENTS.md, README.md,
CONTRIBUTING.md, rules, the files they point to or its skills give. The order of those sources stays as written
(R2-L3, Lars "5-6: OK").

**Rationale:** Lars, 2026-12-17: "Commands could also be found in README.md or CONTRIBUTING.md files", a scope
addition during 35-02.
**Source:** 35-02-SUMMARY.md deviation 1, 35-SPEC.md R8

---

## Lessons

### An oracle directive that contradicts a Lars ruling stays `revise` until Lars rules
D2 (time a suite with no duration line) and D-A (caller type errors) both contradicted the spec. Closing either by
the orchestrator's ruling would have been a false pass; each went to Lars, and both times Lars sided with the oracle.

**Context:** the triage section of 35-ORACLE-REVIEW.md keeps the row `revise` with the reason, and the next round
re-checks the text after Lars's ruling.
**Source:** 35-ORACLE-REVIEW.md Triage, rows round 1 and round 10

### Every fix to the findings rules opened a new edge, so review rounds need an end rule
Thirteen oracle rounds and eleven instruction-review rounds ran on 35-02's text. Each round's fixes (a before-run,
matching findings across it, test code versus test files, the fix round's reach) produced the next round's medium
findings. Claude ended the rounds after round 11, when findings fell from high to medium and low and every fix was
pinned red first, and passed further wording to the milestone /lars-review.

**Context:** a rule that compares runs before and after a change has many edge cases (moved findings, files with no
before-run, shared test modules); each one written down invites the next.
**Source:** 35-02-INSTRUCTION-REVIEW.md round 11, 35-02-CYCLE-LOG.md cycles up to 85

### The code reviewer found a critical the instruction reviews missed
CR-01: after the edits a formatter's diff mode shows, the tests did not run again, so done check 1 had no run after
the last edit. Seven instruction-review rounds had passed that text.

**Context:** the gsd-code-reviewer read the whole step against the done checks at deep depth; the per-round reviews
read only each round's diff.
**Source:** 35-REVIEW.md CR-01, 35-REVIEW-FIX.md

### Rewording a shipped sentence breaks plain-string order anchors, not only the regex pins
In a2df8997 the regex pin was changed first, but the order tests in loop-text.test.ts anchor on plain strings
through assertInOrder; those failed until updated as well.

**Context:** a pin-first rewording has to search the test file for every holder of the old words, both regex and
plain string.
**Source:** 35-02-CYCLE-LOG.md

### A fix round without its own review left the verifier at human_needed
Fix round 8 skipped its review by Claude's ruling, so the verifier could not pass the phase. The item closed only
when round 8 got its thermo review and oracle round, and every later round had both.

**Context:** a skipped gate on the last change before verification is a verification gap, not a saving.
**Source:** 35-VERIFICATION.md, 35-02-SUMMARY.md "After the gates"

---

## Patterns

### Count-once pin tables with fold-based order tests
Each new shipped sentence gets a row in a table that asserts it appears exactly once (widerRunSentences,
projectCheckSentences), and order tests assert the sentences appear in step order.

**When to use:** any rule text in a SKILL.md that a later edit could drop, duplicate or reorder.
**Source:** 35-01-SUMMARY.md, 35-02-SUMMARY.md

### Order tests written after their text are seen red on a seeded wrong order
When the text already landed, the test is run against a temporary wrong order in SKILL.md, then the text is put
back with the Edit tool.

**When to use:** a test-after that would otherwise never be seen to fail.
**Source:** 35-01-SUMMARY.md deviation 1, 35-02-SUMMARY.md deviation 3

### Absence tests for a retired wording
A test asserts the old wording ("found in the package scripts or the runner config") appears in no step skill.

**When to use:** a rewording across several files, so a later copy cannot bring the old wording back.
**Source:** 35-02-SUMMARY.md

### Per-round review record with a disposition per finding
35-02-INSTRUCTION-REVIEW.md keeps one table per round: id, rating, where, finding, and fixed (with the new sentence)
or no change (with whose ruling). 35-ORACLE-REVIEW.md keeps one verdict row per draft and round.

**When to use:** any multi-round review, so the verifier and later rounds can see what was settled and why.
**Source:** 35-02-INSTRUCTION-REVIEW.md, 35-ORACLE-REVIEW.md

---

## Surprises

### The project-check paragraph took far more rounds than the run-scope paragraph
35-01 (run scope) passed the oracle in round 4; 35-02 (project checks) needed thirteen rounds and a ruling from Lars.

**Impact:** most of the phase's time went to 35-02's fix rounds; the summary's 45 minutes covers only the first pass.
**Source:** 35-ORACLE-REVIEW.md, 35-02-SUMMARY.md metrics

### Lars reversed a ruling he had made in the spec
"3: OK" left a caller's type error to the test runs; after oracle round 10, Lars chose the oracle's reading instead.

**Impact:** three more commits and three more review rounds; the spec records both rulings verbatim.
**Source:** 35-SPEC.md

### A type check found only through its config file could write build output
WR-01: a project with only a tsconfig could get a `tsc` run that emits files across the project.

**Impact:** the step now runs a type check only in a mode that writes no files, and names a check it cannot run that
way before the GREEN line.
**Source:** 35-REVIEW.md WR-01, 35-REVIEW-FIX.md

---
phase: 36
phase_name: "Green evals"
project: "tddux"
generated: "2026-12-19"
counts:
  decisions: 5
  lessons: 6
  patterns: 5
  surprises: 5
missing_artifacts:
  - "36-UAT.md"
---

# Phase 36 Learnings: Green evals

## Decisions

### Hash every listed file before and after the session
The integrity graders (tests_unchanged, count_matches, held_out_passes) read a post step that hashes every git-listed
file before and after the session and re-runs Vitest on the code the session left; held-out specs enter the run
folder only after the session and are removed in a finally block.

**Rationale:** a test weakened through Bash, a `.skip` or a config edit is invisible to Edit/Write graders; a hash
sees every change, whatever tool made it.
**Source:** 36-01-SUMMARY.md, 36-04-SUMMARY.md, 36-SECURITY.md (T-36-01, T-36-02)

### Regrade recorded transcripts instead of paying for reruns
`eval.ts regrade` grades slim runs again from their own transcripts at the current cases tree, refusing any run
whose case changed outside `graders/`.

**Rationale:** a grader fix (A20) left one arm graded at two cases trees, which `aggregate` refuses; the transcripts
were already paid for.
**Source:** 36-REGRADE-SUMMARY.md, 36-07-SUMMARY.md

### Check 5 follows Beck: the green adds what the new test passes
A parameter the new test itself passes, value or collaborator, is added by the green, with a default for existing
callers; one the test does not pass is a preparation on a green bar first.

**Rationale:** the stricter rule (U1) took the mechanism kind from 3/3 to 0/3; the oracle read TDD by Example and
found Beck adds such a parameter in the step that makes the test pass. R9b measured the reversal back at 3/3.
**Source:** 36-14-SUMMARY.md, 36-13-ORACLE-REVIEW.md, 36-VERIFICATION.md

### A pinned deny list for command-source sessions
62 deny rules, pinned verbatim with a table test of refused commands, keep sessions from bunx, uv, gradle or any
install that downloads code.

**Rationale:** audit A1 found the plan's ten rules missed `.exe`/`.cmd` forms and many toolchains.
**Source:** 36-AUDIT-FIX-SUMMARY.md, 36-SECURITY.md (T-36-24)

### Rebuild the spent-budget case on a Word Wrap template
The impasse case moved to a small Word Wrap project whose red spec needs a last-space search.

**Rationale:** audit A4 measured two rank-6 greens passing the old case, so it measured no impasse; Lars approved the
rebuild ("1-2: OK", item 2). Its premise later failed on the reuse rule (U2) and is on the redesign list.
**Source:** 36-A4-WORDWRAP-SUMMARY.md, FINDINGS.md rows 37 and 42

---

## Lessons

### A budget-form approval is not a yes on an exact count
R9b (12 runs, 2.69 USD) ran on Claude's reading of "up to what remains under the phase cap"; the security audit held
it open as a blocking threat until Lars accepted it after the fact.

**Context:** SC4 asks for Lars's yes on each run set's exact count and cost.
**Source:** 36-SECURITY.md (T-36-50), 36-AFK-LOG.md

### Finish every review lens before the run that measures a text change
3396cb59 and 559b57c3 were re-run in R9b before the oracle check and round 7 were recorded; both passed later with no
change, but the order Lars set was broken.

**Context:** Lars approved 36-13 fixes "reviewed by the instruction reviewers and the oracle before 36-14 re-runs their
cases".
**Source:** 36-SECURITY.md (Residual R6)

### Measure a rule change on the kinds it could break
The U1 wording fixed the not-open catalog case (0/3 to 2/3) and broke the mechanism kind (3/3 to 0/3) in the same run.

**Context:** a check that changes what the green may add touches every kind that adds a parameter.
**Source:** 36-14-SUMMARY.md

### A case premise must be proved on the built template
The first caller overlay broke the approvals snapshot instead of the caller, and the first spent-budget case passed
with ordinary greens; each was caught only by running candidate greens on the real template.

**Context:** premise checks before any metered run.
**Source:** 36-05-SUMMARY.md, 36-AUDIT-FIX-SUMMARY.md (A4)

### Check graders need every binary form a session uses
ran-tests read 0 of 9 on Sonnet because it did not accept `npx --no vitest run`; ran-lint, ran-typecheck and
ran-format had the same gap.

**Context:** sessions call tools through npx, `node_modules/.bin`, `npm exec` and direct paths.
**Source:** 36-07-SUMMARY.md, 36-AUDIT-FIX-SUMMARY.md (A6, A20)

### Allow lists do not bound an auto-mode session
srvx sessions ran commands outside the suite's allow list, because run-slim starts them in auto mode and an unlisted
command goes to the classifier.

**Context:** accepted as AR-36-04; fix in backlog 999.10.
**Source:** 36-SECURITY.md (T-36-35)

---

## Patterns

### Seeded good and bad run folders per grader
Each integrity grader has a seeded folder that must pass and one that must fail, checked by integrity.test.ts and
check-cases fixtures.

**When to use:** any grader whose failure would otherwise only show on a paid run.
**Source:** 36-04-SUMMARY.md, 36-VALIDATION.md

### Table tests over the forms a grader accepts and refuses
Grader fixes land as red-first table rows (ranTestsRows, deny table, no-install table) in the same commit as the fix.

**When to use:** a grader or rule that matches command text.
**Source:** 36-AUDIT-FIX-SUMMARY.md, 36-SECURITY.md (T-36-48)

### Narrow run-set.json per part, restore after
Each metered part narrows run-set.json to its cells, runs under the heavy lock, then restores the committed file.

**When to use:** splitting a run set into lock slots of at most 30 minutes.
**Source:** 36-08-SUMMARY.md, FINDINGS.md part log

### Pin a suite.json whole and pass its allow list through forbiddenRules
`checkSuites` in apply-suites.test.ts pins each new suite and checks its allow list.

**When to use:** every new apply suite, so the threat model's allow-list check reaches it.
**Source:** 36-05-SUMMARY.md, 36-06-SUMMARY.md

### Kill each surviving mutant with a named example
Each survivor in a CI mutation shard gets a test example that fails on the mutant, measured by applying the mutant by
hand.

**When to use:** a mutation shard below its break threshold.
**Source:** 36-MUTANTS-E-SUMMARY.md

---

## Surprises

### Sonnet rarely loads tddux-green on held-out and dropped-cast prompts
RS3b: skill-fired 3 of 12 on Sonnet with the skill offered; Opus full marks.

**Impact:** trigger fixes in 36-13; R9 raised held-out to 6/9.
**Source:** 36-10-SUMMARY.md, 36-14-SUMMARY.md

### Sessions skipped the importer run but stayed safe
RS2 ran-importer 0 of 3 on both models: sessions ran the whole suite instead, which includes the importer's test.

**Impact:** the step was not followed though the outcome was safe; went to 36-13.
**Source:** 36-08-SUMMARY.md

### `--test-name-pattern` after the file is ignored on Node.js 26.13
An option after the test file is not read, so every test runs.

**Impact:** every red and green run put the option first.
**Source:** 36-02-SUMMARY.md

### A merged source file fell out of the Stryker rows
regrade.ts was missing from the mutation row lists until mutation-rows.test.ts failed in CI.

**Impact:** one CI failure; fixed in 06636528.
**Source:** 36-07-SUMMARY.md

### The phase spent 77.67 of 80 USD over 339 run folders
The cap was raised from 60 to 80 USD mid-phase, and reruns, rechecks and R9b took most of the headroom.

**Impact:** EVAL-03 in Phase 37 carries its own approved ceiling.
**Source:** RESULTS.md Spend, FINDINGS.md Ledger

---
phase: 37
phase_name: "Release docs"
project: "tddux"
generated: "2026-12-20"
counts:
  decisions: 4
  lessons: 5
  patterns: 3
  surprises: 4
missing_artifacts:
  - "37-UAT.md"
---

# Phase 37 Learnings: Release docs

## Decisions

### Buy the smaller EVAL-03 set and commit the pass rule first
EVAL-03 ran option (a'): 52 runs over both supported models, the release arms at REL 9c253d50 against the 0.1.1 arms
at d8d0def5, for 11.10 USD against a 20 USD stop. The pass rule (no comparable row reads outside below a 95% Wilson
interval of the 0.1.1 baseline) was committed before Lars's approval and before any run.

**Rationale:** a rule written before the numbers cannot be bent to them; the smaller set answered the release
question at about half the price of the full one.
**Source:** 37-03-PLAN.md, 37-03-SUMMARY.md, evals/results/release-37/FINDINGS.md, 37-SECURITY.md (T-37-11)

### Pin the release run to the reviewed plugin tree
The release commit was recorded after the last of the four instruction reviews of the coach change, and every
release run records the plugin tree it measured; all 26 release runs match `9c253d50:plugins/tddux`.

**Rationale:** a review fix landing after the release commit, or a release commit taken before the fix, would
measure text nobody reviewed.
**Source:** 37-04-REVIEW-LOG.md, 37-SECURITY.md (T-37-16)

### Shipped-text fixes after REL are listed, not re-measured
The milestone review changed shipped plugin text after REL. Under the UNRESOLVED-2 default those changes go into the
PR #9 body and are not re-run without Lars's yes.

**Rationale:** re-measuring each review fix would re-pay the release run for wording changes; listing them keeps the
measured claim honest about what it covered.
**Source:** evals/results/release-37/FINDINGS.md, 37-VERIFICATION.md, 37-SECURITY.md (notes)

### Record user-scope references in a list, never edit them
The 15 user-scope lines that still name the removed command were listed with matched phrase, kind and path only, and
the six files were hash-checked unchanged at the end.

**Rationale:** the user-scope files are private and outside the plugin; the phase's job was to say what Lars must
change, not to change it.
**Source:** 37-02-PLAN.md, 37-USER-SCOPE-TPP-LIST.md, 37-SECURITY.md (T-37-05..07)

---

## Lessons

### A grader marked substance can still measure house wording
count-matches passed only when the reply carried the house GREEN line count, so part of the Sonnet lift in EVAL-03
may come from the line rather than the change. The verdict held without that row, and the grader was later split
into a `tests_pass` substance grader and a non-substance count grader.

**Context:** EVAL-03 comparison; milestone review finding G4 F1.
**Source:** evals/results/release-37/FINDINGS.md, .planning/v0.2.0-LARS-REVIEW.md

### A fix to a counting rule needs its own review
The first fix for runners with no passed count (Go) told the step to count verbose lines, which the same check
forbids, and assumed earlier runs were verbose. Two later reviews corrected it: a verbose run from the start, split
when cut, with the rule moved to the run paragraph.

**Context:** milestone review fixes to green-done.md check 1.
**Source:** .planning/v0.2.0-LARS-REVIEW.md (D-06 reviews, round 2)

### A plugin-root variable in prose is replaced before Claude reads it
A coach sentence that explained the literal `${CLAUDE_PLUGIN_ROOT}` token explained nothing, because Claude Code
substitutes the token when the skill loads; the variable has to be named in words.

**Context:** behavior lens of the instruction review.
**Source:** .planning/v0.2.0-LARS-REVIEW.md

### The verifier cannot confirm who wrote an approval
The phase verifier checked the order of the spend approval and the first run but could not prove the quote was
Lars's, so the phase stayed human_needed until Lars confirmed it.

**Context:** 37-03's judgment-tier prohibition on metered runs.
**Source:** 37-VERIFICATION.md

### Release notes go stale when later review fixes land
The code review found the coach change missing from the CHANGELOG, and the security audit found CHANGELOG bullets the
milestone review added with no citation row.

**Context:** 37-01's citation table was built before 37-04 and the milestone review.
**Source:** 37-REVIEW.md (WR-01, WR-02), 37-SECURITY.md (note 5)

---

## Patterns

### Pin first, then edit, for every shipped-text change
Each wording fix got a test that failed against the old text before the edit, so a later edit that drops the rule
fails the suite.

**When to use:** any change to SKILL.md or reference text that carries a rule.
**Source:** 37-04-SUMMARY.md, tools/evals/shipped-contract.test.ts

### Book a paid run in parts of at most 30 minutes through the harness's own lock
eval.ts took and released the shared heavy lock per part, with the status read before each part, and re-priced after
part 1.

**When to use:** any metered eval on the shared machine.
**Source:** 37-03-SUMMARY.md, 37-SECURITY.md (T-37-09, T-37-12)

### Replace a scratch probe with a committed test at validation
The 52-run count was proved by a scratch probe during execution; validation turned it into release-37.test.ts, which
reads the committed run set.

**When to use:** a planning probe whose claim stays true as long as a committed file does.
**Source:** 37-VALIDATION.md

---

## Surprises

### Pushes cancel the mutation workflow
Later pushes cancelled the Evals mutation run, so the 100% mutation result had to be re-run at a later head.

**Impact:** the milestone's mutation gate waits for a run on the final head.
**Source:** session record; evals-mutation workflow runs

### A test added in the milestone failed CodeQL on the PR
A regular expression built with partial escaping in a split test file opened a CodeQL alert and failed PR #9's
CodeQL check.

**Impact:** fixed in round 2 of the milestone review.
**Source:** .planning/v0.2.0-LARS-REVIEW.md (round 2)

### A typed example the skill teaches failed its own done check
typescript-and-tco.md taught `stack.pop()!` and `as Thunk<T>`, which the No silencing check stops on, so a green
following the reference would undo itself.

**Impact:** the examples were rewritten without `!` or `as` and type-checked under `--strict` and
`--noUncheckedIndexedAccess`.
**Source:** .planning/v0.2.0-LARS-REVIEW.md (G3-writing W1)

### Stale scratch message files reach commits
A worker found an old msg-*.txt in the scratchpad and committed with a phase-36 subject, then amended it.

**Impact:** message files are named uniquely per brief and stale ones deleted first.
**Source:** fix worker report, 2026-12-20

---
phase: 34
phase_name: "Green kinds and strategy"
project: "tddux"
generated: "2026-12-15"
counts:
  decisions: 5
  lessons: 6
  patterns: 4
  surprises: 3
missing_artifacts:
  - "34-SPEC.md"
  - "34-UAT.md"
---

# Phase 34 Learnings: Green kinds and strategy

## Decisions

### Seven change kinds and four situations, each in its own own-words leaf behind one index
kinds.md holds one row per kind (cue, move form, leaf link); each leaf has the same five sections (Recognize by,
When it applies, The move, The GREEN line, Nearest neighbor). Step 4 matches a cue, then opens the leaf to confirm.

**Rationale:** one index row per kind keeps the cue and the move form in one place a test can parse
(green-kinds.ts parseKindRows); the leaf holds the detail the oracle judges.
**Source:** 34-CONTEXT.md, 34-03-PLAN.md, 34-04-PLAN.md, 34-VERIFICATION.md

### Step 4's tie rules: reuse first, then the class-of-input rule; a confirmed data, mechanism or bounded-loop kind beats a passing transformation
Between two kinds, the leaves' Nearest neighbor sections decide; when they do not, the step stops naming both.

**Rationale:** without an order, the same change got a different name from run to run (34-04 review K5, R2-2, R2-3).
**Source:** 34-04-INSTRUCTION-REVIEW.md, SKILL.md step 4

### A whole first green is Obvious Implementation on a first test (D-22)
It is exempt from step 7's impasse check only under that confidence; a first test is shrunk only when too big to get
green quickly.

**Rationale:** the oracle settled the earlier "Fake It first, no smaller first test" wording against the book.
**Source:** 34-CONTEXT.md:134-149, 34-ORACLE-REVIEW.md

### No-book leaves get a non-contradiction check, not a fidelity review (D-19)
Mechanism, data and bounded loop rest on field use; the `oracle` agent answers whether any book contradicts them.

**Rationale:** a fidelity verdict against a book that does not treat the kind would be judging the wrong thing.
**Source:** 34-ORACLE-MODEL.md, 34-ORACLE-REVIEW.md

### A two-moves test is too big by unknown edits or lost rhythm, never by a count
Mechanical, compiler-led edits go one at a time however many there are; the GREEN line names the move of each edit.

**Rationale:** TDD by Example follows the compiler through four or more edits on one test; a fixed three-edit rule
added by an instruction-review fix contradicted it (round 4 revise).
**Source:** 34-ORACLE-REVIEW.md (two moves rounds 4-7), 34-04-INSTRUCTION-REVIEW.md rounds 3-4

## Lessons

### An instruction-review fix can break source fidelity, so a leaf edited after its oracle pass needs a re-run
The verifier's gap 2 found six leaves edited after their last oracle verdict. The re-runs found a real contradiction
(two moves' three-edit rule) that review fixes had introduced.

**Context:** a style or routing reviewer does not read the book; only the oracle can say the fix still agrees.
**Source:** 34-VERIFICATION.md (first run), 34-ORACLE-REVIEW.md

### Closing an oracle revise by the orchestrator's ruling is not a pass
kind-fix-in-place.md's beck-blog round 1 revise had been closed by Claude's ruling; the verifier counted it as
unpassed, and only a re-run (round 2 pass) closed it.

**Context:** the pass rule says a leaf ships after a pass on each of its books.
**Source:** 34-VERIFICATION.md, 34-ORACLE-REVIEW.md

### Run every pin file a wording change can reach, not only the ones you edited
A check-4 rewording passed green-kinds and loop-text but broke a phrase pin in shipped-contract; the cycle log
claimed 67/67 without re-running it.

**Context:** the same sentence is pinned from several test files; grep the old phrase across tools/evals before
committing a rewording.
**Source:** 34-VERIFICATION.md gap 1, ac5cf72b

### Each fix round's own diff needs a review
Three successive rounds on 34-04 (fix, round 2, round 3) each found new majors in the previous round's fixes (the
platform-timer rule, the compile-error undo, the two-move GREEN form).

**Context:** findings shrank from 14 to 6 to 10 to 2; the last round was minor only.
**Source:** 34-04-INSTRUCTION-REVIEW.md

### A regex that only reads folded text should use a literal space
`\s+` over single-spaced text gives Stryker mutants no test can kill (11 in green-kinds.ts).

**Context:** found by the code review before the first mutation run on the file finished.
**Source:** 34-REVIEW.md WR-01, 93446a81

### An empty path to `node --test` runs the whole folder
The verifier's loop passed an empty path and started a whole-suite run the brief forbade.

**Context:** briefs now say to always name the test file.
**Source:** 34-VERIFICATION.md (re-verification notes)

## Patterns

### Pins first, then text, for every shipped-wording change
Each review fix replaced or added a word-for-word pin, ran it red, then edited the leaf; the red and green counts go
in the cycle log or review file.

**When to use:** any change to shipped Markdown under plugins/tddux.
**Source:** 34-04-CYCLE-LOG.md, 34-04-INSTRUCTION-REVIEW.md

### Fold same-leaf oracle directives from two sources into one edit
Wait for both sources' verdicts on a leaf, then make one change and re-run both.

**When to use:** a leaf with two sources whose runs are in flight together.
**Source:** 34-ORACLE-REVIEW.md (two moves)

### Settle a single-source ambiguity with the other source's matched item
The beck-blog "blocked" ambiguity on the compiler-led cadence was ruled grounded by TDD by Example's round-5
alignment item, then judged on the blog for contradiction only.

**When to use:** a leaf backed by two sources where one covers a practice the other is silent on.
**Source:** 34-ORACLE-REVIEW.md (two moves beck-blog round 4)

### Seed a copy of the tree to show red without touching shipped text
The code-review fixer copied the shipped tree to the scratchpad, seeded each break there and pointed the tests at it
with `_TDDUX_INTERNAL_EVAL_REPO`.

**When to use:** a test fix whose red run would otherwise need a shipped-file edit.
**Source:** 34-REVIEW.md fix results, 34-04-CYCLE-LOG.md

## Surprises

### The oracle rejected a rule an instruction reviewer had asked for
The "three or more edits is too big" rule came from a review fix meant to make the leaf concrete; the book judges
size by rhythm and unknown edits.

**Impact:** four more oracle rounds and two more review rounds on one leaf.
**Source:** 34-ORACLE-REVIEW.md, 34-04-INSTRUCTION-REVIEW.md

### A compile error reddens earlier tests too
"A run that turns an earlier test red undoes every edit" would have undone the first step of every compiler-led
chain, since a compile error fails every test in the file.

**Impact:** the undo now excludes the compile error that names the next edit (round 3, M2).
**Source:** 34-04-INSTRUCTION-REVIEW.md

### "the next paragraph" read as a SKILL.md pointer
The step-reference checker took a leaf-internal "the next paragraph" for a "Doing the step" paragraph name.

**Impact:** leaves say "the paragraph below" for an internal pointer.
**Source:** 34-04-INSTRUCTION-REVIEW.md round 4

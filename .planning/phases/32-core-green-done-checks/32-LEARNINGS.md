---
phase: 32
phase_name: "Core green-done checks"
project: "tddux"
generated: "2026-12-14"
counts:
  decisions: 5
  lessons: 5
  patterns: 3
  surprises: 3
missing_artifacts:
  - "32-UAT.md"
---

# Phase 32 Learnings: Core green-done checks

## Decisions

### A failed done check undoes the change, then stops
The step reverses its own edits, reruns the module tests, tries no other candidate, writes no GREEN line and names the
check by its bold name. The procedure lives only in green-done.md.

**Rationale:** a stop that leaves an unchecked change in place hands the developer a broken tree.
**Source:** 32-01-PLAN.md Readings, 32-01-INSTRUCTION-REVIEW.md (F9, F10)

### tddux-green reads green-done.md at step 4, beside the transformation list
The checks then shape which candidate is picked instead of only judging it afterwards, and no Read sits between the
last run and the GREEN line.

**Rationale:** checks that limit the candidates belong before the ranking.
**Source:** 32-01-INSTRUCTION-REVIEW.md (F1)

### The once-only expectation hand-back counts against the cycle's new test
Stated once in tddux-green; tddux-red passes the flag on in every hand-over, the impasse return included.

**Rationale:** the loop table already counts the route once per cycle; two subjects for one counter let a second
hand-back through.
**Source:** 32-02-INSTRUCTION-REVIEW.md (R1)

### "Stops at the first contradiction" names every contradicted test from that run
**Rationale:** naming one pair left the others to end in a stop that blamed the transformations.
**Source:** 32-02-INSTRUCTION-REVIEW.md (R2)

### The hand-back floor stays at 2 although it counts phrases
A reviewer proposed reverting it to 1; the floor stayed and its report was deduplicated instead.

**Rationale:** a gate floor is never lowered to save fixture edits.
**Source:** 32-02-INSTRUCTION-REVIEW.md

## Lessons

### Three reviewers on instruction text find different things
The behaviour reviewer found reachability bugs (check 2 firing on the red step's own test, a constant base case
blocking the goal), the skill reviewer found load timing and stop conditions, the quality reviewer found duplicated
rules and dead regex alternatives. Overlap between two of them marked the most serious findings.

**Context:** two review rounds, 20 and 13 fixes.
**Source:** 32-01- and 32-02-INSTRUCTION-REVIEW.md

### A new check must be run against the shipped worked examples
Check 4 would have stopped the Fibonacci worked example's Step 2; only the behaviour reviewer read the example.

**Context:** fixed by exempting compiler-required returns.
**Source:** 32-01-INSTRUCTION-REVIEW.md (F6, F7)

### A drift test must read both copies it claims to compare
"defines a hard-coded result as tddux-red does" read only green-done.md, and the copies had already drifted.

**Context:** WR-02.
**Source:** 32-REVIEW.md, 32-REVIEW-FIX.md

### A rule check that starts mid-sentence misses the sentence's start
`runOutputRule` began at "no `head`", so the no-pipe clause could be deleted unnoticed.

**Context:** WR-01.
**Source:** 32-REVIEW.md

### Plans written before a review round go stale on wording
32-02 was written before 32-01's fix round changed the terms; the executor had to choose the current terms and list
each deviation.

**Context:** brief the executor with what moved since the plan.
**Source:** 32-02-SUMMARY.md deviations

## Patterns

### Fix round as a recorded table
Each instruction review is written as accepted fixes F1..Fn with finding ids, rulings and "Not fixed here", then one
executor applies them test-first and adds a "Fix round result" section.

**When to use:** any review of shipped instruction text.
**Source:** 32-01- and 32-02-INSTRUCTION-REVIEW.md

### Ownership pins: a phrase lives only in one section
shipped-contract tests that each key phrase occurs in the done-checks section and nowhere else guard against restated
rules.

**When to use:** a rule with one owner file.
**Source:** shipped-contract.test.ts

### Scratch copy with the clause removed proves a pin can fail
When the text already holds the clause, a scratch copy without it shows the new pin red.

**When to use:** pinning existing text test-first.
**Source:** 32-VALIDATION.md, 32-REVIEW-FIX.md

## Surprises

### Stale message files in the shared scratchpad were committed three times in one day
Agents reused short names like msg-wr01.txt left by earlier plans.

**Impact:** amends before push; 250+ stale files deleted, briefs now ask for plan-id and time in the name.
**Source:** 32-REVIEW-FIX.md, 31.1-VALIDATION.md

### An executor stopped at the usage limit mid fix round and resumed cleanly
SendMessage continued it from its worktree with nothing redone.

**Impact:** none; the worktree kept the partial work.
**Source:** 32-02-INSTRUCTION-REVIEW.md fix round

### The worked example passes check 4 through the compiler exemption, not the old-result one
The reviewer's diagnosis was half right: the untaken `return 1` is TypeScript's required fall-through.

**Impact:** both exemptions shipped.
**Source:** 32-01-INSTRUCTION-REVIEW.md fix round result

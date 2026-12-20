---
phase: 30
phase_name: "Routing gate for the green owner"
project: "tddux"
generated: "2026-12-14"
counts:
  decisions: 6
  lessons: 7
  patterns: 5
  surprises: 5
missing_artifacts:
  - "30-UAT.md"
---

# Phase 30 Learnings: Routing gate for the green owner

## Decisions

### Skill lists come from the folders, held both ways
The step-skill set is read from the folders under plugins/tddux/skills that hold a SKILL.md, with tddux-coach the one
recorded exemption; each closed list (routing, doing, hygiene) is compared to the folders in both directions, and an
unreadable folder yields no folders so every list entry is reported.

**Rationale:** a new, renamed or removed skill folder must fail the gate instead of passing unseen.
**Source:** 30-CONTEXT.md (D-01..D-03), 30-01-SUMMARY.md

### Role-sentence ledger instead of rewording shipped text
The reverse coverage check as first scoped failed nine shipped role sentences; they sit on a measured ledger matched
as whole sentences, and the shipped text stays unchanged.

**Rationale:** the phase changes the gate, not the plugin; plugins/tddux had to stay byte-identical.
**Source:** 30-RESEARCH.md, 30-CONTEXT.md (D-13), 30-04-SUMMARY.md

### One edge list with a kind, floors counted on SKILL.md only
Hand-offs are a readonly list of edges with kind forward or handback; edges are read in every Markdown file of a skill
folder, but the floors count SKILL.md only, as 0.1.1 did.

**Rationale:** counting floors over every file loosened them (T-30-10); restored and caught by entry EDG4.
**Source:** 30-CONTEXT.md (D-08..D-10), 30-SECURITY.md (T-30-10)

### Coverage requires the covering class's owner to match the destination
A routing sentence counts as covered only when a class it holds routes, through the seam, to the skill the sentence
affirms; a lettered reference other than "is (x)" leaves the sentence unresolved, except sentences matching the
parser's residual marker.

**Rationale:** the deep reviewer showed any-token coverage passed a sentence routing to the wrong skill; a general
"(x) through (y)" exemption would let "goes to (a) through (b)" pass.
**Source:** 30-REVIEW-W3-FIXES.md, 30-REVIEW-W5-FIXES.md

### Phase code at 100 mutation, earlier phases' survivors owed by the milestone
AC 9 was read as Phase 30's own code at 100; the Phase 29 eval tools' survivors (129 survived, 39 no coverage) stay
owed by the milestone gate.

**Rationale:** the milestone rule allows phases to close below 100 but not the milestone; the survivors are in files
Phase 30 did not touch.
**Source:** 30-VALIDATION.md, 30-MUTATION-FIXES.md

### Equivalent mutants get a disable comment with the reason
Mutants no test can tell from the code (the step-skills sort, collisions `<=`, the one-entry exempt join, a check-hygiene
filler list) carry the repository's Stryker disable comment stating why.

**Rationale:** the repo's style for equivalent mutants; a reason makes the comment reviewable.
**Source:** 30-MUTATION-FIXES.md

---

## Lessons

### A pair review after every wave fix finds real gaps
Each thermos-claude round on fixes found something the previous round missed: any-token coverage, the M16 overclaim,
slug-less branch sentences, hand-offs in reference files, a floor loosening, lettered references other than "is (x)".

**Context:** fixes made after a review were themselves unreviewed until the next round.
**Source:** 30-REVIEW-W2-FIXES.md, 30-REVIEW-W3-FIXES.md, 30-REVIEW-W5-FIXES.md, 30-SECURITY.md

### A review fix can loosen a gate
The WR-02 fix made floors count every Markdown file, which the security audit caught as a repudiation threat.

**Context:** restored to SKILL.md-only counting, with evasion entry EDG4 showing it depends on the fix.
**Source:** 30-SECURITY.md (T-30-10), 30-REVIEW-FIX.md

### Mutation survivors pointed at a real defect
Two survivors were not test gaps but behaviour gaps: removing "is (x)" with an empty string could join "(" and "b)"
into a phantom reference, and joining a skill's files let a hand-off phrase span two files.

**Context:** both fixed test-first; the replacement is a space, and phrases are read per file.
**Source:** 30-MUTATION-FIXES.md

### Gate growth can push a CI shard past its timeout
The gate shard grew to 2161 mutants and timed out at 90 minutes at 97%, hiding its survivors; split into two rows it
ran in 41 and 51 minutes.

**Context:** pushes also cancel running mutation runs (cancel-in-progress), so several earlier runs never finished.
**Source:** 30-MUTATION-FIXES.md, AFK-LOG-v0.2.0.md

### A test-first plan with a full action text still lands in partial commits
A task whose action described the full rule produced a commit that always passed, because its tests only asked for
part of it; the next task's tests drove the rest.

**Context:** the commit type follows what the commit adds, not the plan's label.
**Source:** 30-03-SUMMARY.md

### Plan counts drift from the measured base
Evasion totals in plans were computed from an assumed base; each wave's fixes moved the base, so executors were told
the measured counts.

**Context:** 30-05 counted from 53/43/10 measured, not the planned 47/40/7.
**Source:** 30-05-SUMMARY.md

### Shared scratchpad message files go stale between agents
Two agents committed with a stale message file left by another; amended before any push.

**Context:** agents now write uniquely named message files in their own scratchpad subfolders.
**Source:** 30-03-SUMMARY.md, AFK-LOG-v0.2.0.md

---

## Patterns

### Evasion entry per closed gap, shown to depend on its fix
Every gap a review finds becomes an evasion entry that is CAUGHT on the new code and EVADED on the old code in a probe
copy; limits that cannot be closed are recorded as ceilings.

**When to use:** any gate or checker change made in response to a review finding.
**Source:** 30-05-SUMMARY.md, 30-REVIEW-W5-FIXES.md

### Folder operations as evasion entries
The suite gained copy-skill and rename-skill operations on a temporary copy, undone in a finally block and checked by
hashing the skills tree.

**When to use:** gate rules that read the file tree, not just file text.
**Source:** 30-05-SUMMARY.md, 30-SECURITY.md (T-30-18, T-30-19)

### Read text per source file, never joined
Readers that look for phrases read each file on its own and join the results, so no phrase can span two files.

**When to use:** any check that scans several files of one unit for a phrase.
**Source:** 30-MUTATION-FIXES.md

### Line-limit pressure splits entry modules by rule family
When an entry file neared the 500-line limit, entries moved into modules named by the rule family they test.

**When to use:** a data table file that grows with every closed gap.
**Source:** 30-05-SUMMARY.md, 30-REVIEW-W5-FIXES.md

### Orchestrator owns the CI mutation loop
Executors finish locally; the orchestrator pushes, dispatches both mutation workflows, reads every row by name and
runs at most three survivor rounds.

**When to use:** phases whose code is held to 100 mutation in CI.
**Source:** 30-05-PLAN.md, 30-MUTATION-FIXES.md

---

## Surprises

### M16 moved from ceiling to caught, then back
The new coverage row first caught ceiling entry M16; review showed the closure claim covered more than the fixture,
so M16 returned to ceiling with M16b caught and M16c, M16d recorded as ceilings.

**Impact:** ceiling claims need the same review as caught ones.
**Source:** 30-04-SUMMARY.md, 30-REVIEW-W3-FIXES.md

### The shipped residual sentences broke the first B1 fix
"None of (a) through (d)" residual sentences failed the briefed rule, so the fixer stopped and Claude narrowed the
exemption to the existing residual-marker pattern.

**Impact:** a shipped-text measurement belongs before a rule is briefed.
**Source:** 30-REVIEW-W5-FIXES.md

### Thirty-one buildContext call sites, not seventeen
The plan estimated about seventeen callers; the type gate reported 31 in 15 test files.

**Impact:** a required field on a shared input type reaches every test fixture.
**Source:** 30-01-SUMMARY.md

### A collision rule changed an existing expectation
Replacing the structure ask on every surface now also fails the seam row, because a shape token stays in a seam
sentence other classes cover.

**Impact:** the new rule did its job; the expected FAIL list grew by one line.
**Source:** 30-04-SUMMARY.md

### Hand-typed log times were wrong three times
Decision-log rows stamped by hand disagreed with `date -u`.

**Impact:** rows are now stamped from `date -u` first.
**Source:** AFK-LOG-v0.2.0.md

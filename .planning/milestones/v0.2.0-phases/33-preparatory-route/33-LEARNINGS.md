---
phase: 33
phase_name: "Preparatory route"
project: "tddux"
generated: "2026-12-15"
counts:
  decisions: 5
  lessons: 5
  patterns: 3
  surprises: 3
missing_artifacts:
  - "33-UAT.md"
---

# Phase 33 Learnings: Preparatory route

## Decisions

### The open check sits at the end of tddux-green's step 4, before any production edit
The code is not open when no candidate is left and at least one was dropped by done check 5 alone. The step then
makes no edit, writes no GREEN line, hands back a preparation naming the catalog refactoring and the test, and stops.

**Rationale:** a hand-back after an edit would leave a half-done change behind; checking before the edit keeps the
tree clean.
**Source:** 33-CONTEXT.md, 33-02-PLAN.md, 33-VERIFICATION.md

### One skip budget across the impasse and preparation routes
At most one test is set aside at a time and each test at most once. With the budget spent, tddux-red undoes its own
writing of the test, whichever cycle made it, instead of a second skip, and "the skip budget is spent" goes to
tddux-green 7(b).

**Rationale:** two routes with separate budgets let a nested set-aside through; one budget is what the loop table can
prove ends.
**Source:** 33-SPEC.md (PREP-02), 33-03-INSTRUCTION-REVIEW.md (G12), 33-01-PLAN.md

### The preparatory entry skips only the named refactorings, the smell scan and the loop audit
tddux-refactor's step 4 cost check still applies, a skipped test is never counted as failing, and the step returns
to tddux-red for the same test.

**Rationale:** the entry must not add tidying beyond the named preparation (SPEC prohibition); counting the skipped
test as failing broke the impasse route (G1).
**Source:** 33-03-INSTRUCTION-REVIEW.md (G1, G5), 33-VERIFICATION.md

### The spent-budget impasse round trip stays, modelled once per test
Instruction review fix G12 added a second hand-over for a test whose budget is spent, which D-08 had rejected. Claude
kept it and gave the loop table a `refused-impasse` once flag, so the table stays free of cycles (81 to 149 states).

**Rationale:** dropping the sentence would leave tddux-red with no move on a spent-budget impasse; the once flag keeps
the proof.
**Source:** 33-REVIEW.md (WR-01), 33-REVIEW-FIX.md, 33-CONTEXT.md D-08 note

### The git-undo guard is deferred to backlog 999.8
Lars: "1: Defer to a later milestone". The rule stays an instruction; the README says the plugin does not enforce it.

**Rationale:** a skill-frontmatter hook stays on for the whole session after the first tddux skill loads (measured);
a mod could scope it to the step, but it would be the plugin's first executable component.
**Source:** AFK-LOG-v0.2.0.md (2026-12-15), 33-SECURITY.md AR-33-02, ROADMAP.md 999.8

## Lessons

### An instruction-review fix can open a gap the model does not cover
G12 added a route the loop table had no edge for; only the code review caught that the table no longer proved it
ends.

**Context:** fix rounds edit shipped text after the plan; the table is pinned to the plan's routes.
**Source:** 33-REVIEW.md (WR-01)

### A checker that counts states cannot see a missing restore
Removing a committed restore moved only the pinned state count; no finding named it until State tracked this test's
own set-aside.

**Context:** a count pin catches change, not which invariant broke.
**Source:** 33-REVIEW.md (WR-02), 33-REVIEW-FIX.md

### A subagent may be barred from writing its own report
The security auditor's definition and the spike agent's harness both refused file writes, so the orchestrator wrote
33-SECURITY.md and the spike's FINDINGS.md from their replies.

**Context:** briefs that name a deliverable file must allow for an agent that can only return text.
**Source:** 33-SECURITY.md, AFK-LOG-v0.2.0.md (spike row)

### A push cancels the mutation runs of the earlier commit
Pushes were held while the 2b4aaed4 mutation runs finished; both then passed and confirmed the 11 survivor fixes.

**Context:** CI runs whole suites under Lars's 2026-12-14 ruling; cancelled runs prove nothing.
**Source:** 33-02-SUMMARY.md, CI runs 49416742045 and 49416742173

### Five reviewers on one plan found what three missed
The behavior and writing reviewers of lars-review-agent-instructions found the skipped-test-as-failing break (G1) and
the done-check-5 contradictions beside the thermos pair and the skill reviewer.

**Context:** Lars, 2026-12-14: use lars-review-agent-instructions for every instruction file the milestone touches.
**Source:** 33-03-INSTRUCTION-REVIEW.md

## Patterns

### Seed the broken table, not the broken code
Each loop-table guarantee has a test that drops one guard or once flag from a copy of the table and expects the
named finding (a cycle, a second set-aside, a missing restore).

**When to use:** proving a state-machine checker catches each invariant it claims.
**Source:** check-loop-table.test.ts, 33-REVIEW-FIX.md

### Pin a list once and build the order pin from it
The seven seam-order levels are one list in shipped-contract.test.ts; the in-order pin and the "no other file names
three of them" pin are both built from it.

**When to use:** a reference that must stay the only copy of an ordered list.
**Source:** 33-REVIEW-FIX.md (IN-04)

### Rebase a worker's own unpushed commits onto the moved branch, then fast-forward
Two workers based on an older HEAD (33-03 executor, the code fixer); rebasing only their own commits kept the merge a
fast-forward and the history linear.

**When to use:** the orchestrator committed records while a worktree worker ran.
**Source:** 33-REVIEW-FIX.md, 33-03-SUMMARY.md

## Surprises

### Skill-frontmatter hooks outlive the skill
Measured: once loaded, the hook checked every Bash call for the rest of the session and vanished on `--resume`; a
resumed session lost a change to `git checkout --`.

**Impact:** a skill-scoped guard cannot be "only while the skill runs"; the guard went to backlog.
**Source:** D:/tmp/slim-claude-p/skill-hook-spike/FINDINGS.md, AFK-LOG-v0.2.0.md

### Headless "ask" acts as deny
Under `claude -p` in auto mode a hook's ask was recorded as a permission denial even with a `Bash(git *)` allow rule.

**Impact:** an ask-only guard still stops headless runs; evals would see it as a refusal.
**Source:** skill-hook spike FINDINGS.md (Q4)

### The WR-02 field changed no state count
Adding `own` to State left the table at 149 states: the other fields already decide it in every reachable state.

**Impact:** none; the new findings fire only on seeded tables.
**Source:** 33-REVIEW-FIX.md

# 37-04 review log: tddux-coach change kinds (D-06, D-13)

Scope: `plugins/tddux/skills/tddux-coach/SKILL.md` and `tools/evals/loop-text.test.ts`, from BASE 7ca0d746 to the
final plugin commit below. Every brief was neutral: it named the files, the intent and the ground truth
(`skills/tddux-green/SKILL.md`, `skills/tddux-green/references/kinds.md`, `references/green-done.md`) and carried no
earlier finding. At most two review agents ran at once. Each fix went pin first (seen red), then the coach edit, then
the Task 1 verify set, and the reviewer who raised the finding re-read it.

Final plugin commit: 9c253d50f097e836fbdf89112f8123ed83bc7dd7

## Review 1: thermos-experimental claude-thermo-nuclear-reviewer (bugs, correctness)

First pass on 7ca0d746..96b05b49: no Critical, High or Medium findings; three Low.

- B1 (Low): the walk-through clause left out that a kind applies when the list has no transformation for the change
  "as a whole". Fixed in cc72f4f5 (the classify section carries "as a whole"; the walk-through names "the named
  move, a transformation or a change kind"), pinned in `loop-text.test.ts`.
- B2 (Low): the situation rows (No green to choose, Fix in place, Outside ruling, Two moves) have no named kind.
  Not changed: the coach follows tddux-green's decision procedure to its pick, and that procedure handles the
  situations; the reviewer agreed on re-read.
- B3 (Low): the classify section split changes into transformations and refactorings only. Fixed in cc72f4f5.
- Re-read of cc72f4f5: B1 and B3 fixed; one cosmetic Low (a 146-character line), fixed in 98e49fc4.

Verdict: pass

## Review 2: thermos-experimental claude-thermo-nuclear-code-quality-reviewer (maintainability)

First pass on 7ca0d746..96b05b49: no Critical, High or Medium findings; three Low.

- Q1 (Low): the walk-through clause was hard to parse. Fixed in cc72f4f5.
- Q2 (Low): a hand-written literal count instead of the file's `countMatches`. Fixed in cc72f4f5.
- Q3 (Low): a standalone single-sentence test. Fixed in cc72f4f5 (a small `muirTestEach` table).
- Re-read of cc72f4f5: all three fixed; two new Low (the long line; each pinned path written twice), both fixed in
  98e49fc4.

Verdict: pass

## Review 3: /lars-review-agent-instructions, behavior and writing lenses (7ca0d746..98e49fc4)

Mechanical checks: lint-frontmatter 0 errors, 0 warnings; `claude plugin validate --strict plugins/tddux` passed.
0 major findings; security: no findings.

- F1 (behavior, minor): "does not rank it" without saying where the rule for a transformation against a kind lives.
  Fixed in 9c253d50 (a pointer to step 4 of tddux-green's decision procedure), pinned; the behavior reviewer re-read
  it: 0 major, 0 minor.
- F2 (behavior, minor): no eval covers the coach explaining or presenting a change kind. Deferred to backlog
  999.10: an eval run is metered and needs Lars's words on its count.
- W1 (writing, minor): the coach's description names no kind question. Deferred to backlog 999.10: a description
  change moves triggering between the coach and the step skills and needs a trigger eval (metered); a definition
  question about a kind already matches the description's clause for a named idea asked as a definition.

Verdict: pass

## Review 4: plugin-dev:skill-reviewer (7ca0d746..9c253d50)

No Critical, High or Medium findings; three Low; accuracy against the ground truth confirmed line by line.

- S1 (Low): "the named move, a transformation or a change kind" could read as a list of four. Not changed: the
  code-quality reviewer accepted this form as the fix for its parse finding, and the classify section defines both
  terms before the walk-through uses them.
- S2 (Low): two-moves and situation greens have no wording in the coach. Not changed, for the reason under B2; the
  kinds.md pointer covers them.
- S3 (Low): the heading "Transformations are a heuristic" now also holds the classification. Not changed: a
  heading rename is outside the finding's scope (D-06 keeps the coach change minimal); recorded for the backlog.
- Not a finding: the description has no kind trigger example; same as W1.

Verdict: pass

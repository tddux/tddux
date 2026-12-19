# 36-13 oracle review

Agent `oracle` (isolated, read-only; its answer in its own words). Recorded by the orchestrator, 2026-12-19.

## U1: a collaborator parameter the new test passes (refactoring-2e)

Question: is adding a collaborator parameter the new test passes a preparatory refactoring made first, or part of
the green? Answer: the book leans to preparing first (Ch.2 preparatory refactoring and the two hats; Ch.6 Change
Function Declaration adds a parameter the body does not use yet). It is silent on a red test that already exists.
Confidence 82/100. Applied in green-done.md check 5.

## U2: a branch that calls a library search (martin-blog, The Transformation Priority Premise)

Question: is the Word Wrap last-space break `(expression -> function)` or `(unconditional -> if)`? Answer: the
article names that step `(expression -> function)`, labels every library string call that way, and names each
transformation of a compound change. Confidence 85/100. Not applied: it contradicts the skill's reuse kind, and
widening the rule is left for Lars (FINDINGS rows 37 and 42; 36-13-INSTRUCTION-REVIEW.md T1).

## Fidelity check of check 5 as committed (8382960e, refactoring-2e)

- A collaborator, factory or seam added on a green bar before the green: consistent (Ch.2, Ch.6, Ch.11; Ch.11 adds
  a constructor parameter with Change Function Declaration and lists Replace Constructor with Factory Function).
- A plain value treated differently from a collaborator: the book is silent; it has no such categories, and its
  Ch.2 example of a preparatory refactoring (Parameterize Function) adds a plain-value parameter. Tension, not a
  contradiction.

Disposition: no text change. The plain-value exemption rests on the Transformation Priority Premise, not on the
book: a `constant -> scalar` change that turns the test's constant into an argument is a transformation (a
behavior change), and check 5 names it so. The check claims no book source for the split. Confidence 80/100.

## Files covered

- plugins/tddux/references/green-done.md: check 5, checked above against refactoring-2e.
- plugins/tddux/skills/tddux-green/references/kind-bounded-loop.md, kind-data.md and kind-mechanism.md
  (plugins/tddux/skills/tddux-green/references/kind-bounded-loop.md,
  plugins/tddux/skills/tddux-green/references/kind-data.md,
  plugins/tddux/skills/tddux-green/references/kind-mechanism.md): they now point to check 5's rule without restating
  it, so the check above covers them.
- plugins/tddux/skills/tddux-green/SKILL.md: the description clause and the outside-ruling sentence are routing
  text, not book content; the outside ruling follows the skill's own kind leaf, which no book defines. No book
  question.

Verdict: pass. No book contradicts the committed text; the plain-value exemption rests on TPP, not on the book.

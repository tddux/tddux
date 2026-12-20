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

## U1 revisited: TDD by Example (after R9)

R9 showed the U1 rule broke the mechanism kind on Sonnet (3/3 to 0/3), so the question went to the book about the
green step itself, TDD by Example (Beck), through the `oracle` agent. Its answer, in its own words, by chapter
number:

- A parameter the new test passes is added when the test needs it to run, and the green fakes or uses it; real
  use waits for refactoring (Ch.12, 14, 18, 23). Leans: shown by example, never stated as a rule.
- A parameter only the code needs internally is added on a green bar as a refactoring (Ch.9, 13, 14). Settled by
  example.
- The book draws no line between a plain value and a collaborator: both appear on both paths (a name string, a
  Bank, a collecting parameter in the red step; a currency, a Bank, an array on green). Silent.
- One to Many changes a signature on green before the next test (Ch.28): a stated route, for a parameter the
  existing tests do not pass yet.
- Confidence 80; the other Money and xUnit chapters were not read.

Ruling (Claude's, on Lars's behalf, recorded as reversible): TDD by Example is the source on the green step, and
it backs the measured mechanism behaviour, so it outranks Refactoring 2e's lean. Check 5 now adds a parameter the
new test passes with the green, with a default for existing callers, and keeps every other new parameter,
collaborator or seam a preparation (42645065, e6db98bd). The not-open catalog case (rows 41, 45) expects the
opposite and goes to the case-redesign list.

Verdict: pass. The reverted text follows the book's examples; the default for existing callers is the skill's
own rule (the book is silent on it), matching seam-order.md level 3.

## Fidelity check of the shipped text (559b57c3)

The security audit (T-36-46, T-36-52) found that no oracle review named 3396cb59 or 559b57c3. The `oracle` agent read
green-done.md checks 4 and 5 and the seam-order.md paragraph before the levels at 559b57c3, against TDD by Example
(Ch.9, 13, 14, 27, 31 re-read; Ch.12, 18, 23 from the earlier answer), in its own words:

- A parameter the new test passes is added by the green, value or collaborator: agrees, firmly (Ch.12, 18, 23; the
  Ch.23 results object is a collaborator; Ch.31 treats Add Parameter as an extension step).
- The default for existing callers, and the preparation when no default fits: the book is silent on defaults (Java,
  callers are fixed through compiler errors, Ch.9, 14, 31); the default is the skill's own rule and does not conflict.
- A parameter or seam the test does not pass is a refactoring on a green bar: agrees that it is a refactoring on
  green; the book allows it before or after the green, and its Ch.14 example adds it after an ugly green. The skill's
  before-the-green order is the preparatory refactoring idea, which the book does not forbid.
- A function or library API called by name is not a collaborator: the book is silent; skill policy, no conflict.
- Copyright: no sentence follows Beck's wording or structure. Firm.
- Confidence 80.

Verdict: pass. No claim contradicts the book; two are the skill's own rules, labelled as such here.

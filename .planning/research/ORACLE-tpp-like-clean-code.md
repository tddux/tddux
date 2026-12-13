# Oracle answer: TPP-like step guidance in Clean Code

Source: the `oracle` agent over `.oracle/clean-code/` (own words, DST-04), 2026-12-13, for milestone v0.1.2. Lars
2026-12-13: "Consult the oracle on other sources looking for guidance on something like the TPP
transformations/steps". Clean Code is by TPP's author. Read in full: Ch.3, 9, 12, 14, 16, 17. Not opened: front
matter, Ch.1-2, 4-8, 10-11, 13, 15, appendices, epilogue. Self-rated 85/100.

## Short answer

No TPP: no ordered green-step transformation list and no specific-to-general ranking. It gives a test-first discipline
that caps how much production code is written, Beck's four simple-design rules in a stated order of importance, and
one long worked example of tiny behaviour-preserving steps, placed in refactoring. Green is governed only by "write the
minimum code that passes".

## 1. Recipes

- Ch.9, the three TDD laws: the third limits production code to just enough to pass the currently failing test; the
  laws make a cycle of about thirty seconds. A size limit on green, silent on the kind or order of change. Oracle's
  reading: the premise TPP later refines -- TPP answers "which minimal change?", which the third law leaves open.
- Ch.14, worked refactoring of an argument parser: feature work stops and the structure is generalized in very small
  steps, tests after each (a new structure beside the old, one store switched at a time, one argument type migrated
  then the others, a type switch replaced by polymorphism). Only criterion: the smallest change that breaks the least.
- Ch.14's draft history grows one argument type at a time (specific to general), shown as how the mess built up, not
  as a model.
- Ch.3 and Ch.16: write clumsy code first, refine under tests; make it work, then make it right.
- Foreshadowing (oracle's inference): the third law's minimality, the tiny-step discipline and Ch.14's growth are TPP's
  ancestors; no named transformations, priorities, or simpler-is-preferred idea.

## 2. Which step

- Ch.12 (emergent design, by Jeff Langr): rule 1 (runs all the tests) is met by passing tests; rules 2-4 (no
  duplication, expresses intent, fewest classes and methods) are applied in refactoring, a pause after every few
  lines. Ch.14 and 16 put the small structural steps in refactoring with tests kept passing. Green gets only the third
  law's minimality, with no guidance on its form. Reason: tests remove fear of change; small increments keep the
  system working.
- Oracle's inference: supports generalizing restructurings in refactor; silent on a green-step transformation order.

## 3. Ranking

- Ranks design properties, not transformations: the four simple-design rules in order of importance, the last lowest
  (Ch.12). Duplication is among the most important rules, Jeffries ranking it second (Ch.17). Argument counts zero
  best; polymorphism over switches (Ch.3).
- Comparison (oracle's reading): simple design ranks the resulting code, TPP ranks the change; different axes, no
  conflict. Minimizing classes and methods resembles TPP's preference for less machinery but is a refactor-time
  tie-breaker.

## 4. Step size and next test

- Step size: about half a minute per cycle (Ch.9); very small steps, fix a broken test at once, putting something in to
  take it out is normal (Ch.14); refactor after every few lines (Ch.12); clean a mess minutes after making it (Ch.17).
- Choosing the next test to keep the change small: not covered. One concept per test (Ch.9); Ch.17's test heuristics
  are about coverage and diagnosis. In Ch.14 new behaviour is driven one focused test at a time after the generalizing
  refactor made each addition small (oracle's reading: refactor first so the next green is trivial).

## 5. Contradicts or complements TPP

- Complements: the third law is the constraint TPP builds on; simple design is the refactor target after a TPP-driven
  green; polymorphism-over-switch and duplication heuristics say when green's specific branches get generalized in
  refactor; code that merely passes by piling up conditionals and flags is not finished (guards against TPP's
  branch-adding transformations piling up -- oracle's inference).
- Mild tension: a messy first draft cleaned later versus TPP shaping even the green step; the book is silent on green
  code's shape. No direct contradiction.

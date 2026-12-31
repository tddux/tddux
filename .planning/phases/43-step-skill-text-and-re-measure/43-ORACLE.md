# Phase 43: oracle answers on F42-2

Asked 2026-12-31 by Claude, one `oracle` call on Martin's posts. The text below is Claude's summary of the answer.
"Stated" is what the oracle says the source states or labels; "inferred" is a reading.

## Q43-1: a constant becomes an expression computed from arguments

- **Stated.** In word wrap, a hard-coded result that becomes a string built from parts of the input is labelled
  `expression -> function`, twice. For both he judges that nothing simpler was available. Steps labelled
  `constant -> scalar` end in a bare variable or argument.
- **Stated.** He counts addition as a function.
- **Inferred (oracle).** A constant that becomes the sum of two parameters is `expression -> function` too. He never works
  that case.

## Q43-2: does a built-in or library call count as the function?

- **Stated.** Yes, by example: most steps with that label use the string type's own methods, and one calls the
  programmer's own class. He gives no rule on where the function comes from.
- **Stated.** He gives such a call the label's low priority as well, even when it is one short line.
- **Stated.** A built-in call inside the condition of a new branch gets no label of its own.

## What follows (Claude)

- The names are settled: an expression computed from arguments, or a call to a built-in, is `expression -> function`.
- The effect is not. Step 7 of `tddux-green` treats a green that only `expression -> function` passes as an impasse, and
  inside tddux-red's loop hands the test back. Its stated reason is that this transformation adds new structure.
  With the settled name, a test as small as adding two numbers would be set aside. No source discusses the plugin's
  hand-back. `kind-whole-first-green.md` calls `return a + b` one transformation without naming it, and
  `kind-reuse.md` says that `expression -> function` writes a new function.
- So the question goes to Lars (UNRESOLVED-4, AFK log item 22), and the shipped text waits.

Coverage: the oracle read eight posts in full, among them all four on the premise.

## Q43-3: is a need for `expression -> function` an impasse? (asked after Lars's question of 2026-12-31)

- **Stated.** An impasse is the point where the next test cannot pass without redoing the whole algorithm. It comes at
  the test after a poor low-priority move, not at that move.
- **Stated.** A separate rule: when an implementation seems to need a low transformation, look for a simpler test.
- **Shown.** With no simpler test left, he takes `expression -> function` without complaint, several times. He
  criticizes it once, where another test could be passed by a higher transformation.
- **Not settled.** No post has the sum of two arguments, or says whether so small a step must look for a simpler test.

## Q43-4: a new argument that an inner function needs (for UNRESOLVED-1)

- **Martin: no rule.** The closest example (2019, types and tests) adds the parameter to two inner functions within the
  step that answers the test, without comment. Another example prepares first while a test is red.
- **Beck and the others** were asked in Phase 42 (42-ORACLE.md, Q42-3): a 2021 piece on nearly this case passes the test
  first, TDD by Example does so in Ch. 14, and only the 2025 instructions for a coding agent put structure first.
- **Inferred (oracle, 60 of 100).** When the test cannot pass without the inner parameter, the same step is acceptable.

Coverage: 55 of 77 posts read in full for these two; the rest are mostly on other subjects.

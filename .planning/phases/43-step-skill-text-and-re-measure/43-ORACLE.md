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

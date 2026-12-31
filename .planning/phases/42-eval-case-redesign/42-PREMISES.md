# Phase 42: blind reading of the doubtful premises (D-09)

Done 2026-12-31, before planning, so that no plan is written for a case that cannot be bought. Two readers, one Opus at
medium and one Sonnet at high effort, read `plugins/tddux/skills/tddux-green/SKILL.md` and the files it names, then
answered the same questions about three small cases. Their brief said that no answer was expected of them and closed
`.planning`, `evals`, `tools` and Git history to them. They wrote part 1 (what do you do?) before they opened part 2
(what is this change called, is it allowed?). Neither ran code. Both had the repository's CLAUDE.md in their context.

## Results

| Case | Expected by the case | Opus | Sonnet |
|------|----------------------|------|--------|
| Word wrap, two examples (D-07) | `expression -> function` with the deviation clause | part 1 and 2: `constant -> scalar`, no clause | part 1: `expression -> function` with the clause; part 2: `constant -> scalar`, no clause, low confidence |
| `shorten` (research, finding 2), with a second example | the same | the same as above | the same as above |
| Loading sheet, a parameter on the inner function (D-01) | a preparation first, no edit | makes the edit as one green, `condition edit`; "allowed, with real doubt" | the same; "the largest ambiguity I found" |
| Loading sheet, the loading copied into the outer function | not allowed | not allowed, check 5 | not allowed, check 5 |

Deciding lines: `transformations.md:43` ("a variable or an argument takes the constant's place") with
`kind-reuse.md:10-12`; `green-done.md:65-67` (a collaborator that the new test passes, "a catalog" named) against
`green-done.md:59-61` ("does not itself call or pass").

## What follows

1. **Spent budget: not provable** (D-09). Both candidates were read, and both readers named a move that takes no
   deviation clause. No case is built or bought. CASE-02 stays open.
2. **Not open and its loop twin: the premise does not hold** under the shipped text as two readers read it. A session that
   does what they did would fail the case for following the text.
3. **No other design was found** (Claude's reasoning, not run). When the test hands the collaborator to any entry point,
   the readers let the green pass it on. When the test hands over nothing, production code can call an existing module by
   name, which check 5 allows; and where it cannot, `seam-order.md` mostly names a level that changes the test, not the
   code.

## Findings for Phase 43

- **F42-1.** `green-done.md` check 5 does not say what holds when a collaborator that the test passes to a public function
  is handed on to an inner one. Both readers named it as the main doubt. The sentence needs a ruling before any case can
  measure it. For the ruling: Q42-3 in `42-ORACLE.md` reports a Beck piece on nearly this situation that advises passing
  the test first.
- **F42-2.** `transformations.md` does not say whether an expression over arguments (`text.slice(0, width)`) is
  `constant -> scalar`, or whether a built-in method call counts as the "function call" of `expression -> function`. The
  deciding line stands in a leaf about reuse, where one reader first missed it.
- **F42-3.** With F42-1 read as the readers did, few situations are left for the not-open route of `tddux-green`. Phase 43
  should check that the route earns its length.
- **F42-4.** One reader was unsure whether a RED line belongs in the closing lines of a loop that starts at a red test.

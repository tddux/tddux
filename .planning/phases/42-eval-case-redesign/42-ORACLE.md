# Phase 42: oracle answers to Q42-1, Q42-2 and Q42-3

Asked 2026-12-31 by Claude, one `oracle` call per source: Clean Code, TDD by Example, Beck's posts, Martin's posts. The
text below is Claude's summary of the answers. "Stated" is what the oracle says a source states; "inferred" is the
oracle's own reading.

## Q42-1: a behaviour that only a low-priority transformation passes

- **Martin's posts, stated.** Only word wrap (and, weakly, the flash-card exercise) reaches a point where nothing above
  `expression -> function` passes. The clean points come after a hard-coded result stands in a branch: a second long
  word with another text and width, or a second two-word text with the space elsewhere, has to be computed. For both
  he says that no simpler test and no simpler transformation is left. For two short words that exceed the width a
  simpler test is available.
- **Martin's posts, stated.** No worked problem has a test that only `variable -> assignment` passes.
- **Martin's posts, no rule.** A new branch that calls a library function: he labels the branch and its content
  separately in some places and names only the condition in others. The oracle: a grader should not treat "condition
  only" as clearly wrong by this source. This is why the Phase 36 case failed.
- **How he decides** (stated): by inspection. Does a higher transformation pass this test; if not, is there another test
  that a higher one passes; if neither, take the low one.
- **TDD by Example and Beck's posts:** neither names a behaviour that a constant or one more condition cannot pass, and
  both show recursion or a loop arriving by generalizing on green. Inferred from Beck: a finite set of examples can
  always be met by another branch, so "cannot" is a judgement (the branch would only echo the test's values).
- **Clean Code:** has no order of transformations in the parts read.

## Q42-2: a fake that the test registers in a container

- No source covers it. All three asked infer the same: the test supplies the fake, and the container is only the route.
- Closest support, stated: TDD by Example Ch. 14 (the test registers data on a collaborator before the call, and the
  code is then made to use it), Clean Code Ch. 10 (a stub handed over in the setup, not in the tested call), and a Beck
  piece in which the test object registers itself in a framework's lookup table.
- Inferred from Clean Code: if the code already receives the dependency, the opening exists; if it asks the container
  itself, production code still needs the lookup; if it builds its own collaborator, registering a fake does nothing
  until an opening is added.

## Q42-3: is a collaborator that the test does not pass always prepared first?

- **No source says always, except** Beck's 2025 instructions for a coding agent (structure first when both are needed).
- **Sometimes:** TDD by Example Ch. 31 isolates the part that must change; Ch. 28 adds the collection parameter first.
  Clean Code Ch. 14 prepares once the mess would have grown.
- **Green first is also legitimate:** TDD by Example Ch. 14 passes the test and then hands the collaborator down on a
  green bar. A 2021 Beck piece covers nearly this case, a new parameter handed down several levels, and advises passing
  the test first.
- **Clear across Beck's pieces:** never mix the two kinds of change, and (later pieces) restructure only on green. A 2010
  piece allows a preparation after the failing test is written.
- **No source** describes setting a red test aside only to restructure; it is a derived combination.

## What follows

The books do not settle that a preparation is required. The preparation-first order is the plugin's own rule (done check
5 in `plugins/tddux/references/green-done.md`), so the two catalog cases measure that rule, not a claim of the books.

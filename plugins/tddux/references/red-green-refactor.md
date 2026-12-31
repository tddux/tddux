# The red-green-refactor loop

Scope: the core of the test-first loop in which tddux's three step skills (tddux-red, tddux-green, tddux-refactor)
work; tddux-coach explains the loop but edits nothing. This is a plugin-wide reference; it names the skill that
owns each of the three steps.
The red step is tddux-red's concern, the green step is tddux-green's, and the refactor step begins where
tddux-refactor takes over. The two-hats framing of the same boundary, seen from the refactoring side,
lives in tddux-refactor's principles.md reference.

## The red-green-refactor cycle

The loop runs in three short beats, repeated once per small behavior:

- Red: write a small test for the next slice of behavior and watch it fail. A test that fails for the
  expected reason proves the test can detect the behavior before the code exists.
- Green: do the least work that turns the bar green, even if that work is embarrassingly crude. Speed
  to green matters more than elegance here; correctness of design is deferred to the third beat.
- Refactor: with the bar green and a safety net in place, improve the internal structure and remove
  the duplication the quick green step introduced, holding observable behavior fixed.

The rule that structure only ever changes while the bar is green comes from the definition of
refactoring itself, which runs every step under a green bar. Treat it as this loop's default, not as
a rule every account of TDD shares. One five-step variant of the cycle refactors BEFORE green, to
prepare: after the step that adds production stand-ins so the test compiles and fails, and before the
step that changes logic to pass it. Two limits come with that variant. It applies only once a red
test exists, because neither logic nor structure changes start until a test is failing. And other
accounts of the cycle disagree with it: one allows only making the red test pass and opens
refactoring once every test passes, another has no preparation step at all, and whether to tidy
before a change or refactor after it is a conflict they leave to judgment. Present the
refactor-before-green variant as one position among these, never as the settled rule.

## The two rules

The practice comes down to two rules:

- Add production code only in response to a test that is currently failing. Let the failing test pull
  each new piece of behavior into existence.
- Once the bar is green, drive out duplication (including duplication between the test and the code
  it exercises) before writing the next test.

The second rule is where tddux-refactor lives: removing that duplication is a refactoring, and the
refactor step is tddux-refactor's.

## Green-bar strategies

There are three named ways to get from red to green. They belong to the green step, and tddux-green is
the skill that owns that step; tddux-red and tddux-refactor meet them here only to locate the seam.
tddux-green's decision procedure, step 3, says when each one applies:

- Fake It: return a hard-coded constant that satisfies the failing test.
- Triangulate: keep the smallest change that passes this example, and generalize only when a second
  example asks for it.
- Obvious Implementation: write the code the test needs directly.

## The seam across the three steps

Each of the three steps has its own skill: the red step is tddux-red, the green step is tddux-green,
and the refactor step is tddux-refactor. A request belongs to the step it asks for, never to the step
the suite is in. Step 1 of each skill's decision procedure says which asks belong to which step; to
look it up without doing a step, read step 1 in `skills/tddux-red/SKILL.md` under the plugin root.

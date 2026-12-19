# Changelog

All notable changes to this project are documented in this file.

The format is based on [Keep a Changelog](https://keepachangelog.com/en/1.1.0/),
and this project adheres to [Semantic Versioning](https://semver.org/spec/v2.0.0.html).

## [0.2.0] - 2026-12-19

Renames the green-step skill to `tddux-green`, changes its GREEN line, and has it check its own green before it
reports one. This is a breaking change: the old green-step command is removed.

### Migrating from 0.1.x

- **The command**: `/tddux:tddux-tpp` is removed and `/tddux:tddux-green` replaces it. No alias command is kept. The
  skill's name, its command, the routing text that names it and its description change, and the new description
  changes when it loads.
- **The GREEN line**: it now names the move with no rank number; Changed gives its form.
- **What to change**: saved prompts, instructions or settings that name `tddux-tpp` need `tddux-green` instead, and
  anything that reads the numbered GREEN line needs its new forms, both given under Changed.
- **Where the test command comes from**: a command the project's README.md or CONTRIBUTING.md names now wins over
  one built from a package script, target or runner config; a command from CLAUDE.md, AGENTS.md, `.claude/rules` or
  the project's skills wins over both.
- **Release tags**: from 0.2.0 on, releases are tagged `vX.Y.Z`; earlier ones are tagged `tddux@X.Y.Z`.
- **An installed copy**: it keeps the old skill until it is updated. Run `/plugin marketplace update tddux`, then
  `/plugin update tddux@tddux`, then `/reload-plugins`.

### Added

- **Done checks before every GREEN line**: `tddux-green` runs six checks from the plugin's shared
  `references/green-done.md` after its test runs and before its GREEN line: the count comes from the runner's own
  summaries of the widest run, no test was changed, no table memorizes the tests' own inputs, no behavior goes beyond
  what the tests take, no refactoring is mixed into the green, and no comment, attribute, pragma, lint-config entry
  or type assertion switches a check off.
  The first check that fails stops the step: it undoes the change, tries no other candidate, writes no GREEN line
  and names the check. One case is different: when the No refactoring check fails on an edit a preparation would
  make, the step undoes the change and takes the preparatory route below instead of the stop.
- **Expectation hand-back**: when the change that passes the new test turns earlier tests red because they expect
  different results than the new test for the same case, `tddux-green` undoes it and, inside `tddux-red`'s loop, hands
  the new test and every earlier test that run contradicts back to `tddux-red`, once per cycle; outside the loop it
  stops and names them all. `tddux-red` changes an earlier expected value only when it quotes the request sentence that
  replaces the old behavior; otherwise it stops, names the tests and their expected values, and asks which one holds.
  Tests handed back together that then reach an impasse are set aside together and come back together.
- **Preparatory route**: when no change can pass the failing test without first changing the code's structure (an
  extraction, a move, or a new parameter, factory, injection point, collaborator or seam that the new test does not
  pass), `tddux-green` makes no edit. Inside `tddux-red`'s loop it hands the test back to `tddux-red` naming the
  preparatory refactoring, once per test; outside the loop it stops and names the refactoring and the test. The No
  refactoring done check names these edits, so a seam or collaborator that the new test does not pass never enters
  a green. `tddux-red` sets the test aside, has `tddux-refactor` make the preparation, and runs the test again right
  after; a test that passes right after a preparation stops the loop with the preparation undone.
- **Collaborators and parameters**: a collaborator is an object or function the code receives through a parameter,
  field, factory or injection point, or imports from a module the change creates, and calls for part of its work. A
  parameter the new test itself passes, a plain value or a collaborator such as a callback, a catalog or a clock, is
  added by the green, with the production dependency or the old behavior as its default, so existing callers and
  earlier tests stay unchanged; when no default can keep them unchanged, adding it is a preparation. For a seam, the
  step takes the first level of the seam order the codebase supports, skipping level 3 when the new test passes
  nothing through that parameter or factory; a level that changes only the test stops the step, inside the loop as
  well.
- **Preparatory entry**: `tddux-refactor` takes a preparation `tddux-red` names inside its loop: it applies only the
  named refactoring, with no smell scan or loop audit, and returns to `tddux-red` for that test.
- **Seam order**: the plugin's new shared `references/seam-order.md` gives the order of preference a preparatory
  refactoring follows when it makes a seam, from the real dependency first to a module mock last. A level-3
  parameter or factory argument that the new test itself passes is added by the green, not prepared, unless no
  default can keep existing callers and earlier tests unchanged.
- **Strategy by confidence**: `tddux-green` chooses the size of its step first: Obvious Implementation when it knows
  the code and it is quick to type, Fake It when unsure, Triangulate when even the general form is unclear. The
  transformation priority ranks only changes that make the code handle more cases.
- **Green kinds**: `tddux-green`'s new `references/kinds.md` index lists seven change kinds and four situations, each
  with its own reference. A green the transformation list has no transformation for is one of the kinds: an error
  path, a condition edit, a call to code that already does the job, a mechanism or timing, a data or config change,
  a whole first green, or a loop that waits on I/O or time. The situations are not candidate changes: two moves at
  once, a fix in place of one wrong detail, an outside instruction that conflicts with passing tests, and a test that
  already passes and leaves no green to choose. The GREEN line names the kind's move, such as `error path`; two moves
  read `<move> + <move>`, and a test with no green to choose writes no GREEN line.
- **Whole first green and fix in place**: the first test of a new unit takes a thin working path through every layer
  in one green, without the impasse hand-back, when `tddux-green` is sure of that code and can make it pass quickly.
  A confident change that is red for one plain wrong detail gets that detail fixed in place once, which does not use
  up the next-candidate try.
- **Bounded waits keep their bound**: the No unasked behavior done check allows the bound that a loop waiting on I/O
  or time gets in the same green.
- **Wider runs and the project's own checks**: after the tests of the modules it ran, `tddux-green` runs every other
  test file that imports a module the change edited, then the project's fast suite, without the tests the project
  keeps apart as slow, unless its last run in the reply took a minute or more; a failure there is undone and run again
  to tell a test the change broke from one that was already red. It runs the project's own type check before the
  change too, and lints each production file before its first edit. After the change it runs the type check as the
  project defines it, in a mode that writes no files, and reads its findings in the production files the change
  edited plus any new finding in another file; a type check that cannot run without writing files is not run, and
  one sentence names it. It runs the formatter and lint on the production files it changed, never on test files,
  fixes once a finding on its own lines or a new one it caused in another production file, keeps the formatter's
  changes to its own lines, and runs the tests again after any such change. Such a finding still there after that
  one fix, a new finding the fix added, a new type error in test code, or a test that fix or the formatter turned
  red, stops the step with the change undone. A check the project names whose tool is not installed is skipped with
  one sentence, a check nothing names is not run, and nothing is installed. The formatter runs in a mode that shows
  or prints its changes when it has one, so only the change's own lines are touched.
- **Counts and reloads**: the count in the GREEN line comes from the runner's summary, or, for a runner such as
  `go test` whose summary has no passed count, from its own verbose or JSON output. After a compaction, a step
  skill loads a sibling skill or `green-done.md` again when its text is no longer in view.
- **Where the test command comes from**: `tddux-red`, `tddux-green` and `tddux-refactor` find the test command
  where the project names it: a package script or Makefile target, an Nx
  target, the runner's own config, the project's CLAUDE.md, AGENTS.md, README.md, CONTRIBUTING.md or
  `.claude/rules` files, a file one of those names, or the project's own skills. A command from CLAUDE.md,
  AGENTS.md, `.claude/rules` files or skills, or a file one of them names, wins over one from README.md or
  CONTRIBUTING.md or a file one of those names, and both win over one built from a script, target or config. A
  command form that can download a tool is not the project's command: `pnpm dlx`, `yarn dlx`, `bunx`, `uvx`, and
  `npx` or `npm exec` without `--no` or `--no-install` unless the tool is already in a `node_modules/.bin` of the
  project or its workspace root and is named with no version and no `--package` or `-p`. A project's own wrapper that
  fetches what the project pins, such as `./gradlew`, `./mvnw`, `cargo test` or `uv run` without `--with`, is
  allowed unless the goal, task or an option names or applies a plugin the project's build file does not declare.

### Changed

- **`tddux-tpp` is now `tddux-green`** (`/tddux:tddux-green`): the skill that makes the one failing test pass, picking
  the transformation by the Transformation Priority Premise, under a name for the step it does. `tddux-red`,
  `tddux-refactor` and `tddux-coach` hand the green step to it.
- **`tddux-coach` explains green kinds**: it classifies a change kind beside a transformation and a refactoring, and
  when a transformation and a change kind both pass it points to step 4 of `tddux-green`'s decision procedure, which
  decides between them. In a guided green it names the move, a transformation or a change kind, and its green
  reading list adds `tddux-green`'s `references/kinds.md` and the shared `references/green-done.md`.
- **`tddux-green` loads on a plain make-it-pass request**: asking to make a failing test pass now loads it even
  without TDD or Transformation Priority Premise wording, and also when the ask adds that a type check or CI must
  stay clean; a general coding request with no failing test no longer has its own exclusion line, and a test that
  broke after an unrelated change, or several failing tests at once, is excluded as a regression to diagnose.
- **The GREEN line names the move without a rank number**: `GREEN: <move> -- <test name> passes; <n> tests green`,
  where the move is the transformation's name as the list writes it. With no shell tool the line reads
  `GREEN: <move> -- <test name> passes: not run (no shell tool)`. The deviation clause reads
  `-- deviation: chose <move> over <move> because <reason>` in plain words. The line is defined once, in the
  plugin's shared `references/green-done.md`, which `tddux-red` and `tddux-refactor` also point to.
- **Test runs keep the runner's output whole**: `tddux-red`, `tddux-green` and `tddux-refactor` each run tests so that
  the runner's summary lines and first failure line reach them whole, with no `head`, `tail`, `grep` or other filter.
  When the tool output is still cut, they run again with the runner's own quieter reporter.
- **`tddux-red`'s loop ends only without a hard-coded result**: the loop does not reach its goal while a hard-coded
  result still stands: a constant that a further example of the requested behavior would get wrong. A constant the
  request itself gives, such as a base case, does not count. The test list keeps its order; before the goal is
  reported met, a further example drives out any hard-coded result still standing.
- **Skip budget**: `tddux-red` sets at most one test aside at a time and each test once, across impasses and
  preparations; with the budget spent it reverses its own test edits instead of skipping, and at an impasse
  `tddux-green` takes the low-priority transformation.
- **A test set aside at an impasse comes back after one simpler test**: right after that test's REFACTOR or PIN line.
- **`tddux-refactor` never counts a skipped test as failing**: a test the runner reports as skipped does not stop a
  refactor step before its first refactoring, inside or outside `tddux-red`'s loop.

### Removed

- **`/tddux:tddux-tpp`**: use `/tddux:tddux-green`.

## [tddux@0.1.1] - 2026-12-13

Pays down the debt tddux@0.1.0 left. The shipped change is in the step skills' text: three more kinds of
question about a test now route to `tddux-red`, and its right-reason check has its own rules. The plugin manifest
moves to version 0.1.1. Nothing is renamed and no command changes.

### Changed

- **Three more red-step asks route to `tddux-red`**: how to structure the test being written (arrange-act-assert or
  given-when-then), whether a test fails or will fail for the right reason, and how to fit a new test to the way
  the codebase already writes its tests. `tddux-tpp`, `tddux-refactor` and the shared cycle reference send these
  asks to `tddux-red` instead of answering them.
- **Right-reason verdicts**: asked whether a test fails for the right reason, `tddux-red` runs the test and reports
  the verdict from its last run. A test that passes on code without the behavior (a false green) or fails for
  another reason is a defect that `tddux-red` fixes and runs again; a test that passes on code that already has
  the behavior is a pin. The false green is defined once, at step 5 of the decision procedure.
- **Good-test verdicts lead to a fix**: when `tddux-red` judges a test and finds a fault, it fixes the test and runs
  it, unless the ask was for advice only.

### Added

- **Install section in the plugin README**: the two commands that add the marketplace and install the plugin.

## [tddux@0.1.0] - 2026-12-09

Adds the `tddux-red` skill (`/tddux:tddux-red`) to the `tddux` plugin for the red step of
red-green-refactor TDD, and changes `tddux-tpp` and `tddux-refactor` so that all three step skills
do their step: each one edits the code, runs the tests, and ends with one report line. Asked for a behavior,
`tddux-red`, `tddux-tpp` and `tddux-refactor` hand off to each other -- red, green, refactor, then
the next test -- until the request is done. Explaining the ideas and guiding a person
through the cycle move to the new `tddux-coach` skill (`/tddux:tddux-coach`). The
plugin manifest moves to version 0.1.0. The plugin, its skills and the marketplace are renamed
to TDDux, which changes every install and command, so this release raises the minor version; see
"Moving an existing install" in the README.

### Added

- **`tddux-red` skill** (`/tddux:tddux-red`): does the red step. It picks the next failing unit
  test, writes it, runs it alone with the project's own test command, and confirms it
  fails for the right reason; when the test calls code that does not exist yet, it adds a
  stand-in that throws a not-implemented error. It ends with
  `RED: <test name> -- fails: <reason>`, or with
  `PIN: <test name> -- passes: pins existing behavior` for a test that pins what the code
  already does. Asked for a behavior, it hands each red test to `tddux-tpp` and keeps the
  cycle going until every test the goal needs passes.
- **`tddux-coach` skill** (`/tddux:tddux-coach`): explains test-driven development
  ideas -- the transformations and their ordering, refactorings, code smells, design
  patterns, choosing and shaping a test, and the cycle as a whole -- and walks a person
  through the cycle one step at a time while they make the changes. It never edits a file
  or runs a test.
- **RED decision procedure on the Three Laws of TDD spine**: a step-by-step routine that
  classifies the request against the `tddux-tpp` and `tddux-refactor` seams, chooses the next
  test (running test list, one small step, degenerate starter case, triangulation),
  structures it, and confirms it fails for the right reason.
- **Adaptive testing-stance router**: matches the codebase's existing test idiom and
  routes by structural control and seam availability to a functional-core, message-matrix,
  or seams-and-legacy leaf, with a natural-language override and "listen to the tests" as
  the meta-rule.
- **TypeScript and Vitest RED mechanics**: red-step guidance for Vitest with TypeScript --
  the test list, triangulation, type-level assertions, and confirming an assertion failure
  rather than a compile or setup error -- with `tsc --strict`-clean examples.
- **`tddux-tpp` seam**: the red step hands off to `tddux-tpp` at the green step (Law 3), and
  `tddux-tpp` gained a reverse pointer back to `tddux-red` so each skill classifies the step
  before acting.
- **Anti-pattern and Test Desiderata references**: the over-mocking and test-per-class
  anti-pattern and a Test Desiderata tradeoff lens, each bundled as a reference file and
  linked, not inlined.
- **Manifest and docs**: `tddux` manifest bumped to 0.1.0 with a description of the four
  skills and RED-phase keywords; `README.md` documents `tddux-red` and `tddux-coach`
  alongside `tddux-tpp` and `tddux-refactor`.

### Changed

- **Renamed to TDDux**: the plugin, its skills and the marketplace are now named TDDux
  (`tddux`), with the tagline "If it quacks like a bug...". Install with
  `/plugin marketplace add tddux/tddux` and `/plugin install tddux@tddux`; the skills are
  `/tddux:tddux-red`, `/tddux:tddux-tpp`, `/tddux:tddux-refactor` and `/tddux:tddux-coach`.
  To move an existing install, follow the "Moving an existing install" section of
  `README.md`.
- **`tddux-tpp` does the green step**: it applies the highest-priority transformation that
  makes the failing test pass, runs the new test and then the tests of every module the
  test and the change touch, and ends with
  `GREEN: <number> (<transformation>) -- <test name> passes; <n> tests green`, adding a
  deviation clause when it picks a lower-priority transformation on purpose. It no longer
  stops at recommending the transformation.
- **`tddux-refactor` does the refactor step**: it confirms the tests pass, applies the named
  refactoring in behavior-preserving steps with a test run after each one, undoes a step
  that turns a test red and stops, and ends with
  `REFACTOR: <refactoring names> -- tests green` or `REFACTOR: none -- <why>`. It no
  longer stops at recommending the refactoring. On code with no tests it pins the current
  behavior with characterization tests first and reports each one with a `PIN:` line.
- **Behavior changes to tested code start at the red step**: a request to change what
  working code does goes to `tddux-red` whether or not tests already cover that code, and
  the red step updates the expected results of the existing tests that assert the old
  behavior. Sprout and Wrap, which add behavior to untested code, are red-step moves.
- **Advice only on request**: a request that limits a step skill to advice ("just
  suggest", "don't change the code") gets the recommendation with no edits.
- **Explaining moves to `tddux-coach`**: `tddux-red`, `tddux-tpp` and `tddux-refactor` no longer
  answer on-demand explanation requests themselves; a question about an idea, or a request
  to be walked through the cycle while making the changes yourself, goes to `tddux-coach`.
- **One shared cycle reference**: `tddux-refactor`'s `beck-tdd-by-example.md` reference is now
  `references/red-green-refactor.md` at the plugin root, read by every skill, and the new
  `ATTRIBUTION.md` lists the books and talks the skills draw on.
- **More refactorings reachable from smells**: Mutable Data, Duplicated Code, Message
  Chains, Loops and Shotgun Surgery now point to Encapsulate Collection, Return Modified
  Value, Parameterize Function, Functor and Monad, Lens and Optics, Transducers and
  Normalized Store.

## [lz-tdd@0.0.2] - 2026-07-09

Adds the `lz-refactor` skill (`/lz-tdd:lz-refactor`) to the `lz-tdd` plugin: a
dual-mode refactoring coach and reference for the refactor step of red-green-refactor
TDD, covering Martin Fowler's mechanical refactorings and Joshua Kerievsky's
pattern-directed refactorings. The plugin manifest moves to version 0.0.2.

### Added

- **`lz-refactor` skill** (`/lz-tdd:lz-refactor`): dual-mode refactoring coach and
  reference. Auto-triggers at the refactor step to route a detected code smell to a
  candidate named refactoring, and answers refactoring, smell, pattern, and principle
  questions on demand. It coaches only -- it never edits code or runs tests.
- **Five reference catalogs**: 62 Fowler mechanical refactorings, 27 Kerievsky
  pattern-directed refactorings, 23 Gang-of-Four patterns, 5 extra target patterns,
  and 19 functional de-patterning idioms, each bundled as its own reference file and
  linked (not inlined).
- **Unified smell taxonomy**: a single recognize-by-cue index mapping 28 code smells
  to their candidate named refactorings, used as the coach's routing table.
- **Coach decision procedure**: a step-by-step routine that classifies the request
  against the `lz-tpp` green-step seam, recognizes the smell, routes it to a named
  refactoring, preserves behavior in small tested steps, and weighs over- versus
  under-engineering, citing Fowler's refactoring principles.
- **Principle-backing references** (core-only): the high-confidence core of Beck's
  *Test-Driven Development by Example* and *Tidy First?* and Feathers's *Working
  Effectively with Legacy Code* -- distilled principles only, not a complete Beck or
  Feathers catalog.
- **Manifest and docs**: `lz-tdd` manifest bumped to 0.0.2 with a two-skill
  description and refactoring keywords; `README.md` documents `lz-refactor` alongside
  `lz-tpp`.

## [lz-tdd@0.0.1] - 2026-07-04

First public release of the `lz-engineering-claude-plugins` marketplace: the `lz-tdd`
plugin and its dual-mode `lz-tpp` skill (`/lz-tdd:lz-tpp`).

### Added

- **Marketplace**: public Claude Code marketplace `lz-engineering-claude-plugins`
  hosting the `lz-tdd` plugin via a relative `./plugins/lz-tdd` source; passes
  `claude plugin validate .` (plain and `--strict`).
- **`lz-tdd` plugin**: manifest at version 0.0.1, MIT-licensed, with an additive
  auto-discovery layout (adding a skill or plugin needs new directories only).
- **`lz-tpp` skill** (`/lz-tdd:lz-tpp`): dual-mode Transformation Priority Premise
  coach and reference. Auto-triggers as a TDD coach (7-step decision procedure with
  impasse/backtrack) and answers on demand as a reference.
- **Canonical TPP reference** (`references/transformations.md`): the verbatim, cited
  14-item FibTPP transformation-priority list, the 12-vs-14 resolution with
  provenance, the transformations-vs-refactorings distinction, and the NDC 2011 talk
  transcript reconciliation.
- **TypeScript guidance**: paired functional and imperative examples, a Fibonacci
  worked example applied test-by-test in monotonic priority order, and JS/TS
  TCO-safe recursion patterns (trampoline, generator-as-state-machine, CPS).
- **Distribution**: root `README.md` (install and usage) and an MIT `LICENSE`.

[0.2.0]: https://github.com/tddux/tddux/releases/tag/v0.2.0
[tddux@0.1.1]: https://github.com/tddux/tddux/releases/tag/tddux%400.1.1
[tddux@0.1.0]: https://github.com/tddux/tddux/releases/tag/tddux%400.1.0
[lz-tdd@0.0.2]: https://github.com/tddux/tddux/releases/tag/lz-tdd%400.0.2
[lz-tdd@0.0.1]: https://github.com/tddux/tddux/releases/tag/lz-tdd%400.0.1

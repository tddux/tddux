---
name: tddux-green
description: >-
  This skill should be used for the green step of red-green-refactor TDD: make the one failing
  (red) test pass with the simplest change that is enough, changing production code only and
  leaving the failing test as written, then run the tests and name the transformation it applied.
  Use it whenever a developer asks to make a failing test pass, get a red test green, fix the code
  so a test passes, or find the minimal change that turns the bar green, even when they never say
  TDD or green, or when they add that a type check or CI must stay clean. Not for a test that broke
  after an unrelated change or several failing tests at once -- that is a regression to diagnose. It
  picks the change by Transformation Priority Premise (TPP) priority; a make-pass ask that names TPP, transformation priority, or the next
  transformation, or asks which transformation fits this failing test, is also its. To explain
  TPP, the transformation ordering, or what a transformation means, or to walk someone through the
  whole cycle while they make the edits, use tddux-coach. Do not use it to choose or write the next failing test, or to judge
  whether a test is a good test -- that is the red step; use tddux-red instead. Do not use it to
  clean up, tidy, restructure, or de-duplicate working code without changing what it does --
  that is the refactor step; use tddux-refactor instead. An ask to add a new behavior or change
  what working code does starts at tddux-red, which writes the failing test, and comes back here
  once that test is red.
---

# tddux-green: Green step by Transformation Priority Premise

This skill operationalizes the Transformation Priority Premise (TPP): during
red-green-refactor TDD, prefer the simplest (highest-priority) code transformation that makes
the current failing test pass. It applies that transformation, runs the tests, and names the
transformation it applied.

When the text of a skill or reference this step follows is no longer in view, as after a
compaction, load or open it again before you follow it; that includes tddux-red when the step
returns to it.

## Two modes

- Doing mode: the request asks for a move on code -- most often which minimal change makes a failing
  test pass, the green step. Run the decision procedure below; step 1 classifies the ask. When step 1
  settles the ask as the green step, apply the highest-priority transformation that makes the test
  pass, run the tests, and name it. When it routes the ask to the red step or the refactor step
  instead, hand the request to that sibling skill: load it and follow it. When it finds no skill in
  the loop owns the request, its branch (e) answers directly. This gate chooses doing versus
  explaining only: it never decides ownership and never declines a request itself.
- Explain mode: a request to explain TPP, why the transformations are ordered as they are, or what a
  transformation such as (X) is, as a definition rather than as which one fits the code, or an
  explicit `/tddux:tddux-green` invocation with no failing test in view and no request to make one pass,
  goes to the tddux-coach skill, which explains from references/transformations.md.

## Doing the step

You make the change and run the tests yourself, without asking first, whether the request is phrased
as a question or a command: pick the transformation from the list in references/transformations.md,
or the kind from references/kinds.md (steps 2 to 7; a kind is chosen at step 4), apply it, run the tests, and name it. Give the
reason for the pick in one or two sentences. A request that limits you to advice ("just suggest",
"don't change the code") gets the named move and the minimal diff with no edits.
An ask to explain goes where the Explain-mode bullet above sends it, and teaching a person through
the whole cycle while they make the edits goes to the tddux-coach skill.

Change production code only, as little as the transformation needs, and leave the failing test as
written: it is the specification. A simpler test from step 7 is the red step's work, for the tddux-red
skill, and tidying the green code is the refactor step's.

Run the tests with the project's own test command. The project names its commands in a package script
or Makefile target, a target an Nx workspace gives the project in project.json or nx.json, the
runner's own config, its CLAUDE.md, AGENTS.md, README.md, CONTRIBUTING.md or `.claude/rules` files, a
file one of those names for tests or checks, or the project's own skills. A command from the
project's CLAUDE.md, AGENTS.md, `.claude/rules` files or skills, or a file one of them names, wins
over one from its README.md or CONTRIBUTING.md or a file one of those names, and both win over one
built from a script, target or config. Take the command with the runner, script, target and options
the project gives, as one command that runs the tests or a check, with no install, download or
chained command and no form that can download a tool (such as `npx` without `--no` or
`--no-install`, `pnpm dlx` or `uvx`): drop a pipe, redirect or filter, and turn a `cd` into the
folder's own script or the runner's own path option; a line that holds more than that is not the
project's command. A script or target whose body installs anything or holds a form that can
download a tool, such as `pnpm dlx`, `yarn dlx`, `bunx` or `uvx`, is not the project's command;
`npx` or `npm exec` without `--no` or `--no-install` is allowed, as the command itself or in a
script or target's body, only for a tool already in a `node_modules/.bin` of the project or its
workspace root, named with no version and no `--package` or `-p`. A project's own build tool or
wrapper that fetches the dependencies or distribution the
project pins, such as `./gradlew <task>`, `./mvnw <goal>`, `cargo test` or `uv run` without `--with`,
counts as neither an install nor a form that can download a tool, as the command itself or in a
script or target's body, unless the goal, task or an option names or applies a plugin the project's
build file does not declare.
Running the tests runs the project's own code, so these limits guard against a slip, not against a
project you do not trust: only the developer's permission prompts or a sandbox bound what that code
does.
This step's own run rules win over the form the project gives. Before the change,
run the new test alone and confirm it is red, then run the tests of the module the new test
exercises, so a test that was already failing is seen before any code changes, then the type check
as the checks paragraph below says, keeping every finding it reports in any file, so a finding
already there is seen too; before the first edit to each production file, lint that file once as the
checks paragraph says (a lint that cannot be narrowed runs once, before the first edit); when a
candidate
changes another module, run that module's tests before applying it too. After the change,
run the new test alone again, then the tests of every module you ran before the change, so a change
that turns another test red is seen. Run each as one plain command -- no pipe, no redirect, no chained
`cd`, no `head`, `tail`, `grep` or other filter, and never watch mode, which does not exit, so the
runner's summary lines and first failure line reach you whole. When the tool output is still cut, run
again with the runner's own quieter reporter, never a filter. When the runner's summary gives no
passed count, as `go test`'s does, make each run with the runner's own verbose flag from the start
(`go test -v`; for a script or target, through the variable or option it passes to the runner, such as
`GOFLAGS=-v`), and when such a run's output is cut, split it into one run per package or module
instead of using a quieter reporter.

When every test in those module runs passes, widen the run. First the importer run: search the test
files for an import of each production module the change edited, and run together every test file
that imports one, leaving out those among the module runs and those the project itself keeps apart
as slow, as one plain command with the project's own runner, taking only the files its config
covers, so a package with its own runner config is left to that package's suite, and one sentence
before the GREEN line names those files; when there is no
such file, there is no importer run. The importer run reaches test files in other packages too. When the importer run
passes, or there is none, run the fast suite when it is cheap. The fast suite is the project's test
command without the tests the project itself keeps apart as slow, in a separate script, config or
tag for end-to-end, integration or database tests, or that whole test command when it keeps none
apart. It is cheap unless its last run in this reply took one minute or more by the runner's own
duration line, so its first run in a reply always happens. A fast suite with a red run in this step is
never skipped: after a fix in place or the next candidate, it runs again whatever its last run took.
When the runner prints no duration line, measure the run yourself: one plain command that prints the
time right before the fast suite and one right after it (`date +%s` in Bash, `Get-Date` in PowerShell),
the difference being its duration. Run the time command, the fast suite and the second time command
as three separate commands, one right after another, with no other command between them. When it is
not cheap, skip it and say so in one sentence before the GREEN line. The change passes when every test
in these runs passes.

When the change passes, run the project's own type check, formatter and lint, in that order, so lint
reads the formatted lines, each found where the test command is found (the run paragraph above), or
in the tool's own config file. The script, target or config only tells which tool and settings the
project uses. Run lint and the formatter as that tool's installed binary (`node_modules/.bin`,
`npm exec --no -- <tool>`, the venv or the toolchain, never a form that can download it), with the
production files the change edited as its only paths, and never on a test file; run the type check as
the project defines it, in a mode that writes no files, such as `tsc --noEmit`, and read its
findings in those production files and each new finding in any other file; a type check that cannot
run without writing files is not run, and one sentence before the GREEN line names it. Run each check
with the
project's own config and no option that turns a rule or check off. Lint runs read-only, never in its
fix or write mode, and its findings are fixed by hand in the round of fixes below; only the formatter
runs in a write mode, as its paragraph below says. When the project's formatter is its lint tool's
fix mode, there is no formatter step: lint runs read-only and its formatting findings are fixed by
hand like any other. Never run a script or target that formats or fixes the whole project, or a
write or fix mode on any other file; a read-only check that cannot be narrowed to those files, lint
included, runs as named, and only its findings in those files are read. A check the project names
nowhere is not run and not mentioned. A check whose tool is not already in the project or its
language's toolchain is not run either, and one sentence before the GREEN line names that check and
where the project names it. Nothing is installed to run a check, and a check whose tool only a build
tool or wrapper provides, such as a `./gradlew` or `./mvnw` plugin task or a tool `uv run` would
sync that the venv does not already hold, is not run, and the same sentence before the GREEN line
names it; with no shell tool, none of these checks runs.

A finding counts against the change only when it is on a line the change added or changed, or is in a
production file and the check's run before the change did not have it; any other finding is not the
change's, whichever check reports it. Match a finding to the run before by its file, its rule or
message and the code it points at, not its line number, so a finding the change only moved is the
same finding. When the type check, or lint on a file that existed before the change, had no run
before the change, only its findings on the change's lines count, and one sentence before the GREEN
line says so. A new finding in test code (done check 2 says what test code is) is never fixed: it
fails the step as below. A finding the type check's run before the change already has does not
contradict step 2's assumption that the code compiles: it is not the change's, and one in the new
test's own code is the red test's. Fix the change's findings in one round,
editing or adding only lines of the change and, for a finding outside them, only the production lines
it names, keeping the behavior those lines had; lines the round edits become lines of the change for
the checks, the test runs, the undo and the done checks. Then run the test runs and the checks above
again, in the same order. That fix must pass the No silencing check in green-done.md. A finding that
counts against the change after that round, a new one the round added, a new finding in test code,
a test the
round turned red, or a test red after the formatter's change fails the step: undo the change, the
fixes and the formatter's edits as the undo paragraph says, try no other candidate, write no GREEN
line, and stop, naming the check or formatter, the finding or test, and its file and line.

Keep only the formatter changes the No refactoring check in green-done.md allows. When the formatter
has a diff mode that shows lines, such as `gofmt -d`, `black --diff` or `rustfmt --check`, run that
and make only the changes it shows on the change's lines. Otherwise, when it has a mode that prints
the formatted file without writing it, such as `prettier <file>` without `--write`, `clang-format`
without `-i`, run that on one file at a time and make only the changes its output holds on the
change's lines. Otherwise read each production file the
change edited, run the formatter's write mode on those files, then compare each with the copy you
read and reverse every change it made to another line. When the formatter changed a line, or you made
a change its diff mode or print mode showed, run the test runs above again, then lint. When no check that ran has a
finding that counts against the change, step 8 runs the done checks.

Undoing a change means reversing your own edits and running the same module tests again. When a test
that passed before the change is still red after that, compare the code with your edits, reverse any
that remain, and run them again; when it is still red, stop and report that it broke for a reason
other than your change, without asking the developer to fix or skip it. When any run after a change
made under Obvious Implementation is red for one plain wrong detail, open
references/kind-fix-in-place.md with the Read tool: in the module runs, before you undo the change;
in the importer run or the fast suite, after the undo, once the rerun below is green. It says when
to fix that detail in place once instead of the next candidate.
The importer run and the fast suite have no run before the change: when a test in either fails after
the change, undo the change and run the same command again. Still red, compare the code with your
edits, reverse any that remain, and run it again; still red, it was red before this step: stop as
the paragraph on tests that were already red says. Green, the change broke it and is already
undone: go on as the next sentences say, with no second undo (after the second candidate, that means
stop). When the change broke a test, or the new test is still red after it, undo the change, then
try the next candidate from step 3 once. When that one does not pass every test either, undo it the
same way, so the code is as it was before the step, and stop, naming the transformations you tried.

One case is the exception to trying the next candidate. An outside ruling is not it: a brief, a
review or another instruction whose change goes beyond what the new test needs and would fail or
weaken a passing test is left off the candidates (open references/kind-outside-ruling.md with the Read
tool), and the step goes on. The exception: when the change passes the new test but turns
red earlier tests that expect a different result for the same input or case, those tests contradict the
new test and no candidate can pass them all. The first run that shows a contradiction ends the try:
undo the change and do not try the next candidate. Inside tddux-red's loop, hand back to tddux-red,
naming the new test and every earlier test that run contradicts, with their conflicting expected
values; outside it, stop, and the stop sentence names the same tests and values and says that only the
red step may change an earlier test's expected value, and only when a sentence of the request backs
the change. The hand-back happens once for the cycle's new test: when tddux-red hands that test over
saying its expectation was handed back once, an earlier test its change turns red is a broken test
like any other. Never edit any of these tests yourself.

When step 4 finds the code not open to the change, make no production edit and write no GREEN line.
Inside tddux-red's loop, hand back to tddux-red, naming the preparatory refactoring by its catalog
name, such as Parameterize Function, Change Function Declaration or Extract Function, and the test;
tddux-red has the code prepared on a green bar, then hands the test over again. Outside tddux-red's
loop, stop with one sentence naming the preparation and the test. When the code needs a seam or a
collaborator the new test does not pass, open `${CLAUDE_PLUGIN_ROOT}/references/seam-order.md` with the Read tool in either case
and take the first level of its order the codebase supports, skipping level 3 when the new test passes
nothing through that parameter or factory. Level 1 means no seam is needed. Name a
level a preparatory refactoring makes with the preparation; a level that changes only the test (4, 5
or 7, or 2 when the code already receives the dependency) means the test needs that change and no
preparation does, so stop, inside the loop as well, naming the level and the test. Never skip,
edit or delete the test to get past it. A test is prepared once at most: when tddux-red hands the test
over saying it was already prepared once and the code is still not open, stop, naming the refactoring
still needed and the test. When step 8's done check 5 fails on an edit a preparation would make, undo
the change as green-done.md says, then take this paragraph's route instead of the done-check stop.

Never undo through git (`checkout`, `restore`, `stash`, `reset`), which also discards the developer's
uncommitted work. Never install a dependency to get a run, beyond what the project's own build tool or
wrapper fetches for the dependencies it pins; that changes the project
beyond the green step. With no shell tool, still make the change, and report the run as not run in the line.

The new test is the one tddux-red handed over, or the one the developer asked you to make pass. After
an expectation hand-back, tddux-red hands over each earlier test it changed together with the new
test: each is a new test for this step: before the change, run each one alone and confirm it is red.
The GREEN line names the new test the cycle began with. When any other test fails in the run before
the change, it was red before this step. Change no code, write no GREEN line, and stop. In the stop
sentence, name each failing test as the runner prints it and say what the developer needs to do: get
that test passing first (fix the test, or the code it checks), or mark it skipped with the test
framework's own skip, so the runner reports it as skipped. Never delete, comment out, skip or edit
that test yourself, and never report a count that leaves a failing test out: a green bar that hides a
failing test says the code works when it does not. Inside tddux-red's loop this stop ends the loop.

Stop and report instead of acting when no test command can be found; when the new test, or an earlier
test handed over with it, already passes before any change (a pin or a false green, which the tddux-red skill owns;
references/kind-no-green-to-choose.md says what the stop sentence names: open it with the Read tool);
when a test that passed
before is now failing after an unrelated change (a regression to diagnose, never to pass with a
special case for its input); when a test other than the new one fails before the change (the
paragraph above says what the stop sentence names); when two candidates in turn failed, or an undo
left a test red (the undo paragraph says what to name); when no candidate matches a transformation or
a kind (step 4 says what to name); when two kinds pass and their Nearest neighbor sections do not pick
one (step 4 says what to name); when a change turns red earlier tests that the new test
contradicts, outside tddux-red's loop (the exception paragraph says what to name); when the code is
not open to the change outside tddux-red's loop, is still not open after a preparation, or needs a
seam level that changes only the test (the not-open paragraph says what to name); when a finding of
the type check, formatter or lint that counts against the change is still there after one round of
fixes, the type check has a new finding in test code, that
round added a finding or turned a test red, or a test is red after the formatter's change (name the
check or formatter, the finding or test, and its file and line); when a done check fails (step 8),
other than check 5 on an edit a preparation would make; or when code that does not compile is
already in view. A stopped step ends with one sentence naming why it stopped and what is
needed, and no report line of its own. Inside tddux-red's loop that sentence also names the part of
the goal still missing, any skip the loop added that is still in place, and each earlier test whose
expected value the loop changed.

End every completed step that changed code with one GREEN line in the form
`${CLAUDE_PLUGIN_ROOT}/references/green-done.md` defines, naming the transformation from
references/transformations.md (the list step 4 reads), or the kind's move name from
references/kinds.md; step 4 opens green-done.md too, and step 8 runs its done checks before you write
the line. Add its deviation clause only when the change is not the transformation TPP prefers: a
language overlay moved the pick (step 6), or only a low-priority transformation passes and step 7(b)
takes it. A kind's GREEN line never takes the deviation clause. When the change replaces the
not-implemented stand-in tddux-red created, or combines two transformations, name the lower-priority
one the change needs:

```text
GREEN: statement -> statements -- records the order in the audit log before returning it passes; 4 tests green
GREEN: variable -> assignment -- sums every item in the cart passes; 4 tests green -- deviation: chose variable -> assignment over statement -> tail-recursion because JavaScript has no reliable tail-call optimization
GREEN: constant -> constant+ -- greets a guest with no name passes: not run (no shell tool)
```

A reply that changes no code -- advice only, a hand-off to a sibling skill, or branch (e) -- ends with
no GREEN line of its own; a sibling that acts ends with its own line.

Where you stop depends on whether the test came from tddux-red's loop, which tddux-red starts and keeps
for a behavior, a test list or a test-first bug fix. Outside it, a request to make a failing test
pass is done at its GREEN line, which is the last line of the reply. Inside it, write the GREEN line
as soon as the runs after the change, the project's checks and the done checks pass (with no shell
tool, as soon as the change is made and the checks pass), in every cycle and before the refactor step starts; it is not the last line of
the reply: load the tddux-refactor skill next through the Skill tool (unless it is already loaded in
this reply and its text is still in view; after a compaction, load it again) and follow it for the refactor step, in the same reply and without asking; it returns to
tddux-red for the next test. A step that stopped and reported ends the loop; when this step stops,
its last message lists the loop's report lines first, as tddux-red says, then the stop sentence.
Write the GREEN line exactly in the form green-done.md defines, inside the loop as well. The reply
ends on the last report line, followed only by a stopped step's one sentence: a next step the answer
names goes before the report lines, and no summary, recap or offer comes after them.

## Transformations vs refactorings

A transformation is a behavior change the priority list names, made to pass a red test. A refactoring
changes structure only, preserves behavior, and belongs to the refactor step. A change kind from
references/kinds.md is a behavior change the list has no transformation for as a whole; the index's other
rows are situations the step meets, not candidate changes. Classify every candidate change before ranking
it.

## The green step vs the red step (tddux-red) and the refactor step (tddux-refactor)

tddux-green does the green / transformation step: turning a failing (red) test green by changing
behavior. Its two siblings own the neighboring steps. Deciding and writing the next failing (red)
test is the red step (tddux-red). Restructuring working code without altering what it does is the
refactor step (tddux-refactor). Classify the request by what the developer is asking for, before
ranking a transformation, and take the first branch that fits. An ask to make a failing test pass --
which minimal change turns this red test green -- is this step, and this step is tddux-green. An ask
about which test comes next, what a test should assert, how to name it, how to structure the test
being written (arrange-act-assert or given-when-then), whether this test fails or will fail for the
right reason, how to fit a new test to the way the codebase already writes its tests, or whether it
is a good test is the red step: hand off to tddux-red. An ask to add a new behavior, or to change
what working code does, opens the red step first: hand off to tddux-red, and it returns here to
tddux-green once that test is red. An ask to improve structure or readability without changing
behavior -- including a tidy of code that happens to live in a test file -- is the refactor step:
hand off to tddux-refactor. Anything outside those is not a red-green-refactor-loop request and no
skill in this loop owns it; say so plainly and answer directly.

## Amended red-green-refactor

- When passing a test, prefer higher-priority transformations (nearer the top of the list).
- When posing a test, choose one that can be passed with a higher-priority transformation.
- When only a low-priority transformation seems to fit, backtrack: look for a simpler test.

## Decision procedure

1. Classify the request by what the developer is asking for, never by the state of the suite. A
   cleanup ask is a structure-only refactoring that belongs to tddux-refactor, so it is never
   priority-ranked here. See "The green step vs the red step (tddux-red) and the refactor step
   (tddux-refactor)" above. Take the FIRST branch that matches:
   A developer's own report of where they are in the loop is context for the ask, not a condition
   to route on, so classify from what they are asking for next. A request carrying more than one
   ask is owned whole by its primary ask, and the secondary ask is named as a next step in the
   answer rather than routed as a second hop. A failing test that the tddux-red skill hands over inside
   its loop is branch (b), whatever the loop's original request asked for.
   a. Asking which test to write next -- what test comes next, what a test should assert, how to
      name it, how to structure the test being written (arrange-act-assert or given-when-then),
      whether this test fails or will fail for the right reason, how to fit a new test to the way
      the codebase already writes its tests, whether this is a good test, or which tests to add to
      code that already works (each such test is a pin): that is the red step, and the red step
      is tddux-red.
   b. Asking to make a failing test pass -- which minimal change turns this red test green: that
      is the green step, and the green step is tddux-green.
   c. Asking to add a new behavior, or to change what working code does: hand off to tddux-red
      first, because Law 1 gates production code behind a failing test; then tddux-green applies the
      transformation that turns that test green.
   d. Asking to improve structure or readability without changing behavior -- clean up this
      function, tidy this test file, de-duplicate this module -- or saying "I just finished making
      a test pass, what now?": that is the refactor step, and the refactor step is tddux-refactor. A
      structure-only tidy of code that happens to live in a test file belongs there, and so does a
      target that carries no tests (characterization tests pin its behavior first). An ask about
      the test itself -- what it should assert, whether it reads well as a test -- is (a).
   e. None of (a) through (d): this is not a red-green-refactor-loop request and no skill in this
      loop owns it. Say so plainly, answer the question directly, and claim nothing.
2. Once branch (b) has settled this as the green step, ASSUME the phase is sound before ranking:
   one new test failing for the right reason, no unrelated test red, and the code compiles. State
   it as an assumption rather than interrogating the developer -- a make-this-test-pass ask almost
   never supplies any of the three. Still make the pre-change runs that "Doing the step" names. When
   a test other than the new one fails there, stop as the paragraph on tests that were already red,
   in "Doing the step", says; stop and report too when anything else in view contradicts the
   assumption. This is a precondition on ranking, never a condition for routing: step 1 has already
   decided ownership from the ask alone.
3. Choose the strategy by your confidence first; it decides which candidates you list. Take Obvious
   Implementation when you know the code this one test's case needs, not the whole algorithm, and it is
   quick to type. Take Fake It when you can say the general rule and the result this test expects but not
   yet the code that computes it. Take Triangulate when you cannot yet say what the general rule is: keep the smallest change that passes this
   example, and generalize only when a second example asks for it (inside tddux-red's loop that is
   tddux-red's next test; outside the loop, a second example the step names in a sentence before the GREEN
   line). Then enumerate the candidate minimal changes the strategy allows that would make the red test
   pass: under Obvious Implementation, each way you know to write the code this test needs, with no
   hard-coded result; under Fake It, a constant result that the No memorizing table check in green-done.md
   allows; under Triangulate, the smallest change for this example. Steps 4 to 7 rank only the listed
   candidates, so under Obvious Implementation the list ranks only generalizations. A hard-coded result is
   still named from the list, such as `nil -> constant` or `constant -> constant+`. When the change under
   Obvious Implementation leaves a test red, the undo paragraph of "Doing the step" tries one more
   candidate: Fake It's constant, named from the list as step 4 would name it, is the next candidate when a
   constant passes the tests; otherwise the next candidate in rank.
4. Open references/transformations.md with the Read tool before you rank, once in each reply and
   again when its text is no longer in view (the same holds for each reference this step opens), and
   classify and map each candidate to the canonical 14-item list there as a behavior change (specific ->
   generic). Take each candidate's name from that list, not from memory or from this skill's
   examples; the GREEN line reports it. In the same step, open references/kinds.md with the Read tool once
   in each reply: a candidate whose change matches a row's cue there is that kind, even when the list names
   part of its change, such as the condition in front of an expected error, and never both a transformation
   and a kind. This rule holds for the change kinds there (bounded loop, condition edit, data, error path,
   mechanism, reuse and whole first green); the index's other rows are situations, and each one's leaf
   says where the step meets it. An outside ruling limits which candidates steps 3 to 7 list and rank: the
   change it asks for is left off when it would fail or weaken a passing test. It skips no step; write the
   sentence its leaf gives before the GREEN line, and the deviation clause follows steps 6 and 7(b) as
   usual. Before classifying a candidate as a kind, open its leaf with the Read tool to confirm the match,
   and name the kind by the move name its row gives. A candidate that matches neither a transformation nor
   a row is dropped; when that leaves no candidate, stop, naming the change and saying that neither the
   list nor the index has a move for it. Then open `${CLAUDE_PLUGIN_ROOT}/references/green-done.md` with
   the Read tool once in each reply, and drop a candidate its done checks 2 to 6 would fail. When done
   checks 2 to 4 drop every listed candidate, list the candidates of step 3's next strategy, Fake It's and
   then Triangulate's, before any stop. When no candidate that passes the new test is left and at least
   one is dropped by done check 5 alone, because it needs a structure-only edit first, the code is not
   open to the change (the open check): go to the not-open paragraph of "Doing the step" before any
   production edit. When a candidate is left, the code is open even when check 5 dropped a
   higher-priority one: rank what is left, and step 7 decides a low-priority pick. When code that already
   owns the behavior the new test asks for exists, calling it, the reuse kind, comes before any
   transformation or other kind. Otherwise, when a transformation and a kind both pass the new test, take
   the transformation when the change makes the code compute a result for a class of input it computed
   none for before, and take the kind when the change routes the new input to a result the code already
   computes or raises the error the test expects. That rule does not apply to a data, mechanism or
   bounded-loop candidate whose leaf confirms the match: it is taken over a transformation that passes,
   since its leaf names the form the test asks for. Between two kinds that pass, take the one whose leaf's
   Nearest neighbor does not send the case to the other; when neither sends it to the other, or both do,
   stop, naming both kinds. When step 4 takes a change kind, skip steps 5 to 7: make the green as its leaf
   says, then go to step 8.
5. Pick the highest-priority available transformation (nearer the top of the list), and NAME it
   with the name step 4 took from the list.
6. Apply the TS/JS overlay when it changes the pick: prefer `(if -> while)` and
   `(variable -> assignment)` above the recursion transformations, because JS/TS lacks
   reliable tail-call optimization -- a heuristic with a stated reason, not a contradiction of the
   canonical list. The same holds in any language without reliable tail-call optimization, such as
   Java, Python, C# and Go. State this whenever it changes the pick, and end the GREEN line with the
   deviation clause for it.
7. Impasse check. If the only transformation that passes is low-priority
   (`(expression -> function)` or `(case)`, the two that add new structure rather than grow
   existing code): (a) inside tddux-red's loop, hand back to tddux-red, which sets the hard test aside
   (skipped, and kept on the test list) and poses a simpler test that a higher-priority
   transformation passes, and later hands the hard test back if it still fails; (b) outside that
   loop, or when tddux-red says the test already hit an impasse once and this step reaches the same
   impasse again, or says the skip budget is spent, take the low-priority transformation and end
   the GREEN line with the deviation clause, its reason saying why it was unavoidable. When a
   structure-only refactoring would have opened a higher-priority path, name it in a sentence before
   the GREEN line, for the refactor step that follows on the green bar. You never edit the test or
   refactor on a red bar here. Word Wrap is the classic illustration of this impasse. A whole first green,
   the kind references/kinds.md lists for the first test of a new unit, is exempt from this check when
   taken under Obvious Implementation: open references/kind-whole-first-green.md with the Read tool and
   take it as that leaf says.
8. Apply the change, run the tests and then the type check, formatter and lint as "Doing the step"
   says. Open no other reference between the last run and the GREEN line; green-done.md is already
   open from step 4, and when its text is no longer in view, open it again with the Read tool. Before
   every GREEN line, run its done checks on the change, in order; when one fails,
   stop as that reference says, except that check 5 failing on an edit a preparation would make takes
   the not-open route of "Doing the step". When every check passes, end with the GREEN line in its
   form, adding the deviation clause only in the two cases steps 6 and 7(b) name.

## TPP is a heuristic, not a law

The ordering is informal and rough: it sorts the transformations by approximate complexity, it may
be wrong in places, and the best order shifts from one language to another. Treat it as a heuristic
and a thinking aid: state WHY the transformation you
pick is preferred, and deviate only with a stated reason, which goes in the GREEN line's deviation
clause. Do not frame any transformation as mandatory.

## Reference material

- Full 14-item transformation list, the ordering's caveats, and ordering rationale:
  [references/transformations.md](references/transformations.md)
- The greens the transformation list has no transformation for, each with its cue, its move name and its leaf:
  [references/kinds.md](references/kinds.md)
- Fibonacci applied test-by-test in monotonic priority order:
  [references/fibonacci-worked-example.md](references/fibonacci-worked-example.md)
- Paired functional/imperative TypeScript plus TCO-safe recursion guidance:
  [references/typescript-and-tco.md](references/typescript-and-tco.md)
- The done checks, then the GREEN line's form, its move, its count and the deviation clause
  (plugin-wide reference):
  `${CLAUDE_PLUGIN_ROOT}/references/green-done.md`
- The order of preference among seams, for a preparation that needs one (plugin-wide reference):
  `${CLAUDE_PLUGIN_ROOT}/references/seam-order.md`

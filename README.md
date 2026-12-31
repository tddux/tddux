# TDDux

If it quacks like a bug...

TDDux is a test-driven-development plugin for Claude Code. The plugin, `tddux`, bundles four
test-driven-development skills. Three of them do the steps of the red-green-refactor loop
themselves: `tddux-red` writes the next failing unit test and runs it; `tddux-green` makes it
pass with the simplest change that is enough and runs the tests, with Robert C. Martin's
Transformation Priority Premise (TPP) ranking the changes that make the code handle more
cases; and `tddux-refactor` applies named refactorings from Martin Fowler's and Joshua
Kerievsky's catalogs and runs the tests after each one. Asked for a
behavior, they hand off to each other and keep going -- red, green, refactor, then the next
test -- until the request is done. The fourth, `tddux-coach`, explains the ideas behind
each step and guides a person through the cycle without editing anything.

## What this is

This repository is a Claude Code plugin marketplace that holds one plugin, `tddux`:

- **Marketplace:** `tddux` (this repo)
- **Plugin:** `tddux` -- a plugin for test-driven-development skills
- **Skill:** `tddux-red` -- invoked as `/tddux:tddux-red`
- **Skill:** `tddux-green` -- invoked as `/tddux:tddux-green`
- **Skill:** `tddux-refactor` -- invoked as `/tddux:tddux-refactor`
- **Skill:** `tddux-coach` -- invoked as `/tddux:tddux-coach`

The books, talks and articles the skills drew on are credited in
[`plugins/tddux/ATTRIBUTION.md`](plugins/tddux/ATTRIBUTION.md).

A new skill under `tddux` is auto-discovered from its `skills/` directory with no
manifest changes.

## Installation

In Claude Code, add the marketplace and install the plugin:

```
/plugin marketplace add tddux/tddux
/plugin install tddux@tddux
```

While it installs, Claude Code warns that a hook of the plugin may approve or rewrite every tool
call before you are asked. The hook is [the git-undo guard](#the-git-undo-guard). It can refuse a
call, but it never approves or rewrites one.

Then invoke the skills by name, or let Claude pick them up while you work:

```
/tddux:tddux-red
/tddux:tddux-green
/tddux:tddux-refactor
/tddux:tddux-coach
```

## Moving an existing install

The plugin, its skills and this marketplace were renamed. If you installed the plugin
under its old name, `lz-tdd` from the `lz-engineering-claude-plugins` marketplace, remove
the old marketplace and add the new one:

```
/plugin marketplace remove lz-engineering-claude-plugins
/plugin marketplace add tddux/tddux
/plugin install tddux@tddux
/reload-plugins
```

Removing the old marketplace also uninstalls `lz-tdd@lz-engineering-claude-plugins` and
deletes the plugin's saved options and data. `lz-tdd` keeps none, so nothing is lost.
Updating the old marketplace in place instead leaves you with no plugin installed, so use
the steps above. The marketplace's `renames` entry (`lz-tdd` to `tddux`) only carries the
enabled state over for someone who updated before reading this; the remove step clears it.

If a project enabled the old plugin in its committed `.claude/settings.json`, change its
`enabledPlugins` entry to `tddux@tddux`, and rename its `extraKnownMarketplaces` key to
`tddux` with the source `tddux/tddux`, so teammates get the new plugin too.

The skill commands change with the names:

| Old command | New command |
| --- | --- |
| `/lz-tdd:lz-tpp` | `/tddux:tddux-green` |
| `/lz-tdd:lz-refactor` | `/tddux:tddux-refactor` |

`/tddux:tddux-red` and `/tddux:tddux-coach` are new skills with no old command.

## Upgrading from 0.1.x

In 0.2.0 the green-step skill has a new name, `tddux-green`, and a new command,
`/tddux:tddux-green`, and its GREEN line names the move with no rank number. The 0.2.0
migration note in the [CHANGELOG](CHANGELOG.md) lists what to change in saved prompts,
instructions and settings, and how to update an installed copy.

## What tddux-red does

`tddux-red` chooses and writes the next failing (red) unit test during red-green-refactor
TDD -- which test to write next and how to shape it -- and runs it to confirm it fails for
the right reason.

- **Does the red step:** when you ask which failing test comes next, or ask to add or
  change a behavior, it picks the next test, matches the testing stance already in use in
  your codebase, writes the test, and runs it alone with the project's own test command.
  When the test calls code that does not exist yet, it adds the smallest stand-in that
  throws a not-implemented error, so the test fails inside the code under test. It ends
  with one line, `RED: <test name> -- fails: <reason>`. Asked for a behavior rather than a
  single test, it hands the red test to `tddux-green` and keeps the cycle going until every
  test the goal needs passes. It changes an earlier test's expected value only when it can
  quote the request sentence that replaces the old behavior; otherwise it stops, names both
  tests and their expected values, and asks you which one holds. The cycle is not done
  while a hard-coded result still stands: a constant that a further example of the
  behavior would get wrong. A constant the request itself gives, such as a base case, does
  not count. When `tddux-green` finds the code not open to the change a test needs,
  `tddux-red` sets that test aside with the runner's own skip, has `tddux-refactor` make
  the named preparatory refactoring on a green bar, and runs the test again right after.
  `tddux-red` sets at most one test aside at a time, and each test once; with that budget
  spent it takes the test out by reversing its own edits instead of skipping it, and
  writes it again after the preparation. A test that passes right after a preparation
  stops the cycle with the preparation undone. These undos reverse edits by hand, never
  through git; a guard in the plugin refuses the common git undos during a step, as
  [The git-undo guard](#the-git-undo-guard) describes.
- **What it will not do:** edit production code itself beyond that stand-in (in the cycle,
  `tddux-green` makes the production change), or install a dependency to get a test run. A
  request that limits it to advice ("just suggest") gets the recommendation with no edits.
- **Explaining:** to have test selection, triangulation, test structure, naming, the
  testing stance, or a red-step anti-pattern explained, use `tddux-coach`.

## The red step

The red step is where you write a new failing unit test before the production code that
makes it pass. A good red test pins one behavior: start from the simplest or degenerate
case, grow the test list one small step at a time, and triangulate with a second
concrete example when you need to drive out the general case. Shape the test
arrange-act-assert (or given-when-then), assert the observable behavior rather than how
the code produces it, name it for the behavior it pins, and confirm it fails for the
right reason -- ideally an assertion failure on that behavior; a not-implemented error from
a stand-in also counts, but a compile, import or setup error does not.
`tddux-red` also matches the testing stance already present in your codebase instead of
imposing a single style.

Authoritative sources:

- Kent Beck, *Test-Driven Development by Example* (Addison-Wesley, 2002) --
  https://en.wikipedia.org/wiki/Test-driven_development
- Robert C. Martin, The Three Laws of TDD --
  https://blog.cleancoder.com/uncle-bob/2014/12/17/TheCyclesOfTDD.html
- Sandi Metz, The Magic Tricks of Testing -- https://sandimetz.com
- Michael Feathers, characterization tests for legacy code (*Working Effectively with
  Legacy Code*) -- https://en.wikipedia.org/wiki/Characterization_test

The reference material is bundled as files, not inlined here. See
`plugins/tddux/skills/tddux-red/references/` for test-selection, test-structure and
assertion, naming, anti-pattern, and Vitest/TypeScript mechanics references, plus an
adaptive testing-stance router with three leaves (functional core / message matrix /
seams and legacy).

## What tddux-green does

`tddux-green` makes the current failing test pass with the simplest change that is enough
during red-green-refactor TDD, keeping the implementation from taking bigger steps than
the test asks for.

- **Does the green step:** with a failing test in view, it first chooses how big a step to
  take by its confidence: the obvious code when it knows it and it is quick to type
  (Obvious Implementation), a hard-coded result when it is unsure (Fake It), and one
  example at a time when even the general form is unclear (Triangulate). A confident change
  that is red for one small wrong detail gets that detail fixed once before it falls back to
  a hard-coded result. For a change that makes the code handle more cases, it picks the
  highest-priority transformation by TPP that makes the test pass, applies it to the
  production code, and runs the new test and then the tests of every module the test and
  the change touch, then every other test file that imports a module the change edited, and
  then the project's fast suite, without the tests the project keeps apart as slow, unless
  its last run in the same reply took a minute or more, all with the project's own test
  command. It runs the project's own type check before the change too, and lints each
  production file before its first edit. After the change it runs the type check as the
  project defines it, in a mode that writes no files, and reads its findings in the
  production files the change edited plus any new finding in another file; a type check
  that cannot run without writing files is not run, and one sentence names it. It runs the
  formatter and lint on the production files it changed, never on test files, fixes once a
  finding on its own lines or a new one it caused in another production file, keeps the
  formatter's changes to its own lines, and runs the tests again after any such change.
  Such a finding still there after that one fix, a new finding the fix added, a new type
  error in test code, or a test that fix or the formatter turned red, stops the step with
  the change undone. A check the project names whose tool is not installed is skipped with
  one sentence, a check nothing names is not run, and nothing is installed. It ends with
  one line, `GREEN: <move> -- <test name> passes; <n> tests green`, or
  `GREEN: <move> -- <test name> passes: not run (no shell tool)` when it has no shell
  tool, or `GREEN: <move> -- <test name> passes: not run (test command refused)` when the
  session refused every form of the test command it may use, where the move is the
  transformation's name or, for a green the transformation list has no transformation for,
  the move name of its kind from its `references/kinds.md`, adding
  `-- deviation: chose <move> over <move> because <reason>` when it picked a lower-priority
  transformation on purpose. That index lists seven change kinds and four situations, each
  with its own reference. The kinds are an error path, a condition edit, a call to code that
  already does the job, a mechanism or timing, a data or config change, a whole first green,
  and a loop that waits on I/O or time with its bound; the situations are two moves at once,
  a fix in place of one wrong detail, an outside instruction that conflicts with passing
  tests, and a test that already passes and leaves no green to choose. The first test of a
  new unit, when it is sure of a thin working path through every layer and can make it pass quickly, may take that whole first slice
  without the hand-back a low-priority transformation gets. When only a low-priority
  transformation fits, it says why it was unavoidable, or, inside the cycle, hands back to
  `tddux-red` for a simpler test. When no change can pass the test without first changing
  the code's structure, such as an extracted function, or a new parameter, collaborator or
  seam that the new test does not pass, it makes no edit: inside the cycle it hands the test
  back to `tddux-red` with the preparatory refactoring named, once per test, and outside it
  stops and names the refactoring and the test. A parameter or collaborator the new test
  itself passes, such as a plain value, a callback or a clock, is added by the green with a
  default (the production dependency or the old behavior), so existing callers and earlier
  tests keep working; when no default can keep them unchanged, adding it is a preparation.
  A seam follows the order in the plugin's shared `references/seam-order.md`. Before that
  line it runs six done checks
  from the plugin's shared `references/green-done.md`: the count comes from the runner's
  own summaries of the widest run, no test was changed, no table memorizes the tests' own
  inputs, the change adds no behavior the tests do not take, no refactoring is mixed in,
  and no comment, attribute, pragma, lint-config entry or type assertion switches a check
  off. A check that fails stops the step: it undoes the change, tries no other candidate,
  writes no GREEN line and names the check. When the No refactoring check fails on an edit
  a preparation would make, it undoes the change and takes the preparatory route above
  instead of the stop.
- **What it will not do:** edit the failing test, which is the specification, or install
  a dependency to get a test run. When its change turns another test red and the next
  candidate does not fix that, it undoes the change and stops. When other tests expect a
  different result than the new test for the same case, it undoes the change without trying
  another; inside the cycle it hands the new test and every earlier test that run
  contradicts back to `tddux-red`, once per cycle, and outside it stops and names them all.
  It never edits any of these tests.
- **Explaining:** to have the transformations and their priority ordering explained, use
  `tddux-coach`.

## Transformation Priority Premise

The Transformation Priority Premise (TPP), described by Robert C. Martin, is an
ordered list of small "transformations" -- for example `({} -> nil)`,
`(constant -> scalar)`, `(statement -> statements)` -- applied simplest-first as
you make each failing test pass. Preferring higher-priority (simpler)
transformations keeps the code from taking premature complexity leaps and helps
escape local maxima where a test would otherwise force a large jump. TPP is a
provisional heuristic, not a rigid law.

Authoritative sources:

- The Transformation Priority Premise --
  https://blog.cleancoder.com/uncle-bob/2013/05/27/TheTransformationPriorityPremise.html
- Fib. The T-P Premise. --
  https://blog.cleancoder.com/uncle-bob/2013/05/27/FibTPP.html
- Robert C Martin -- The Transformation Priority Premise, NDC 2011 --
  https://youtu.be/B93QezwTQpI

For the canonical transformation list and ordering rationale, see
`plugins/tddux/skills/tddux-green/references/transformations.md`.

## What tddux-refactor does

`tddux-refactor` applies the next named refactoring for a code smell once the tests are
green, drawing on Martin Fowler's mechanical refactorings and Joshua Kerievsky's
pattern-directed refactorings.

- **Does the refactor step:** it runs the tests and confirms they pass, names the smell,
  routes it to a named refactoring, and applies it in small behavior-preserving steps,
  running the tests after each one. A pattern-directed refactoring first gets a one-line
  verdict on whether the pattern removes more than it adds; when it does not, the simpler
  form stays. Code with no tests gets characterization tests first. It ends with one line,
  `REFACTOR: <refactoring names> -- tests green`, or `REFACTOR: none -- <why>` when no
  refactoring earns its keep. In the cycle, `tddux-red` can also call it for a preparatory
  refactoring that opens the code to the next change: it applies only the refactoring
  named and returns to `tddux-red` for that test. A test the runner reports as skipped
  never counts as failing.
- **What it will not do:** change behavior, edit a test to make it pass, commit unless
  asked, or install a dependency to get a test run. A refactoring that turns a test red is
  undone by reversing its own edits, never through git, and the step stops. It also stops
  before changing an exported symbol whose consumers the local tests do not cover.
- **Explaining:** to have a refactoring, a code smell, a design pattern, or a refactoring
  principle explained, use `tddux-coach`.

## Refactoring

Refactoring is changing the internal structure of code without changing its
observable behavior, applied in small steps that keep the tests green. In the
refactor step you name the smell first, then apply the smallest refactoring that
removes it -- extracting a function, replacing a conditional with polymorphism, or
moving behavior toward or away from a design pattern -- rerunning the tests after
each step. `tddux-refactor` covers both Fowler's mechanical refactorings and
Kerievsky's pattern-directed refactorings, and it will refactor a pattern AWAY once
it stops earning its keep.

Authoritative sources:

- Martin Fowler, *Refactoring: Improving the Design of Existing Code*, 2nd edition
  (Addison-Wesley, 2018) -- https://martinfowler.com/books/refactoring.html
- Joshua Kerievsky, *Refactoring to Patterns* (Addison-Wesley, 2004) --
  https://industriallogic.com/xp/refactoring/
- Erich Gamma, Richard Helm, Ralph Johnson, John Vlissides, *Design Patterns:
  Elements of Reusable Object-Oriented Software* (Addison-Wesley, 1994) --
  https://en.wikipedia.org/wiki/Design_Patterns

The catalogs are bundled as reference files, not inlined here. See
`plugins/tddux/skills/tddux-refactor/references/` for 62 Fowler refactorings, 27
Kerievsky pattern-directed refactorings, 23 Gang-of-Four patterns plus 5 extra
patterns, 19 functional de-patterning idioms, and a unified taxonomy of 28 code
smells.

## What tddux-coach does

`tddux-coach` (`/tddux:tddux-coach`) explains the ideas behind each step and walks a
person through the cycle while they write the code themselves.

- **Explaining:** it answers from the same bundled references the other three skills use:
  the transformations and their ordering, refactorings, code smells, design patterns,
  choosing and shaping a test, the testing stance, and how the red-green-refactor cycle
  works as a whole.
- **Guiding:** it takes the cycle one step at a time. For each step it gives the pick and
  its reason, the test command to run, and the result to expect, then waits for your
  result before the next step.
- **What it will not do:** edit a file or run a test; you make every change. For advice on
  a single step without edits ("just suggest the next test"), ask that step's skill.

## The git-undo guard

While `tddux-red`, `tddux-green` or `tddux-refactor` runs, the plugin refuses the common git
commands that undo uncommitted work. It stops the whole command before any of it runs, so
your files stay as they are. It tells the agent to put its own edits back by editing the
files, or to go on without the command. The skills themselves also tell the agent never to
undo through git. The guard is there for when the agent does it anyway.

**What it refuses:**

- `git checkout` when it overwrites files: with `-- <path>`, with a revision and a path, with
  two or more paths, with `.`, with `-f`, `-p` or `--pathspec-from-file`, or with `--ours`,
  `--theirs`, `-m` or `--conflict` and a path
- `git restore`, unless it only unstages (`--staged`)
- `git stash`, on its own or with `push` or `save`. A stash keeps your work, but it takes the
  work out of your files in the middle of a step.
- `git reset --hard` and `git reset --merge`
- `git clean` without a dry run
- `git switch --discard-changes` or `-f`
- `git checkout-index -f` or `-a`
- `git read-tree -u`

It checks the Bash tool and the PowerShell tool. It also finds these commands in a chain of
commands and inside `bash -c`, `pwsh -Command`, `node -e` and `$(...)`.

**If you want the command to run:** run it yourself in your own terminal, or wait until
Claude has finished its reply and then ask for it.

**When it is on:** from the moment a step skill loads until Claude finishes that reply. All
subagents are checked too, also one that was already running in the background.

**When it is off:** in every later reply, until a step skill loads again. When a step stops
to ask you something, your answer starts a new reply, and that reply has no guard unless a
step skill loads again. The guard is also off:

- before the first step, and while `tddux-coach` explains something
- after `/clear`, and in a resumed or continued session
- after you reload the plugin during a step

If you type a step command and another plugin or hook stops it, the guard is on for the next
reply, although no step runs.

**What it misses.** The guard reads the text of a command and does not run it, so some undos
get through. The most likely one is `git checkout a.txt`. Without `--`, the path looks like
the name of a branch. This list is not complete:

- **The same, for a folder:** `git checkout ./` and `git checkout :/`
- **Git under another name:** a variable that holds git (`G=git; $G restore a.txt`), a git
  alias, a Bash function written on one line, or a script file that runs git
- **Git started by another command:** a wrapper such as `xargs`, `timeout` or `nohup`,
  `find -exec`, or `trap`
- **Git inside a script:** a script fed to a shell on standard input, a script for an
  interpreter other than a shell or Node.js, a `node -e` script that passes git's arguments
  as a list, a command put together from pieces of text, or an encoded PowerShell command
- **Text the guard reads wrongly:** a `$(...)` in a here-document, a Bash `$'...'` string in
  front of the undo, an apostrophe in a PowerShell `<# #>` comment in front of it, a shortened
  option (`git reset --har`), an option in front of the git command that the guard does not
  know (`git --attr-source HEAD reset --hard`), a `git clean -e` pattern that looks like a
  dry run (`git clean -f -e "-n"`), a `cmd` script with no blank between it and its flag
  (`cmd /c"git stash"`), or a Bash command that goes on after `&>`
  (`git reset &>/dev/null --hard`)
- **Other ways to lose work with git:** `git rm -f`, `git apply -R`, `git show` sent to a
  file, `git stash drop`, `git stash clear`, `git submodule update --force`,
  `git submodule foreach`, `git worktree remove --force`, and the `--abort` of a merge,
  rebase, cherry-pick or `git am`
- **Another tool:** any tool other than Bash and PowerShell, such as Monitor
- **Some subagents:** one that still runs after Claude has finished the reply, one whose
  settings load a step skill before it starts, and one started by a subagent that runs a
  step of its own

**What it refuses by mistake.** During a step it also stops a few commands that do your
uncommitted work no harm: a `node -e` script that only holds the text of an undo,
the text of an undo after a `-c` option of a script file (`bash run.sh -c "git stash"`),
`git checkout` with `-m` or `--conflict` and a branch, `git checkout-index -a` with a
`--prefix`, and an undo in another repository.

**If the guard itself fails** while it checks a command during a step, it refuses the command
when its text has "git" in it, and tells the agent so. Every other command runs.

**When it cannot run at all:** with a Claude Code version without plugin mods, or in a session
with hooks disabled. With a project-scope install, you must also trust the folder.

**To see what it does,** set the environment variable `TDDUX_GUARD_LOG_DIR` to a folder. The
guard then writes a small file there for most events it handles, without the command's text.

## License

MIT -- see [LICENSE](LICENSE). Contact: larsbrinknielsen@gmail.com

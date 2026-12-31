# Run rules

Scope: how tddux-red, tddux-green and tddux-refactor find, limit and run the project's test command and its checks,
what they never install, and how they undo an edit. A step skill opens it before the first run of a test or a check in
the reply, and again when its text is out of view. Which runs a step makes, and when, stands in the step's own skill.

## Finding the command

The project names its commands in a package script or Makefile target, a target an Nx workspace gives the project in
project.json or nx.json, the runner's own config, its CLAUDE.md, AGENTS.md, README.md, CONTRIBUTING.md or
`.claude/rules` files, a file one of those names for tests or checks, or the project's own skills. A command from the
project's CLAUDE.md, AGENTS.md, `.claude/rules` files or skills, or a file one of them names, wins over one from its
README.md or CONTRIBUTING.md or a file one of those names, and both win over one built from a script, target or
config.

Take the command with the runner, script, target and options the project gives, as one command that runs the tests or
a check, with no install, download or chained command and no form that can download a tool (such as `npx` without
`--no` or `--no-install`, `pnpm dlx` or `uvx`): drop a pipe, redirect or filter, and turn a `cd` into the folder's own
script or the runner's own path option; a line that holds more than that is not the project's command. `npx` or
`npm exec` without `--no` or `--no-install` is allowed, as the command itself or in a script or target's body, only for
a tool already in a `node_modules/.bin` of the project or its workspace root, named with no version and no `--package`
or `-p`. A script or target whose body installs anything or holds a form that can download a tool, such as `pnpm dlx`,
`yarn dlx`, `bunx` or `uvx`, is not the project's command. A project's own build tool or wrapper that fetches
the dependencies or distribution the project pins, such as `./gradlew <task>`, `./mvnw <goal>`, `cargo test` or
`uv run` without `--with`, counts as neither an install nor a form that can download a tool, as the command itself or
in a script or target's body, unless the goal, task or an option names or applies a plugin the project's build file
does not declare.

Running the tests runs the project's own code, so these limits guard against a slip, not against a project you do not
trust: only the developer's permission prompts or a sandbox bound what that code does.

## Running it

The rules of this file and of the step's skill win over the form the project gives. Make each run as one plain
command -- no pipe, no redirect, no chained `cd`, no `head`, `tail`, `grep` or other filter, and never watch mode,
which does not exit, so the runner's summary lines and first failure line reach you whole. When the tool output is
still cut, run again with the runner's own quieter reporter, never a filter. When the runner's summary gives no passed
count, as `go test`'s does, make each run with the runner's own verbose flag from the start (`go test -v`; for a
script or target, through the variable or option it passes to the runner, such as `GOFLAGS=-v`), and when such a run's
output is cut, split it into one run per package or module instead of using a quieter reporter.

When the refusal message says that a command was refused only because of its form (it was chained or piped, or no rule
allows that form yet), you may run the same tests or the same check once more, with the same tool, in a form this file
allows. In every other case, as when a person, a deny rule or a hook refused the run itself or the reason is unclear,
and when the second form is refused too, the refusal covers the run in every form: try no other, and never look for a
way around it. A refusal holds for the rest of the reply, in the next steps too. When a person refused a test run for
any reason but its form, ask for no other test run; after any other refusal, a run of other tests that the step makes,
such as the module run, is a run of its own, also when it includes the refused test. A refused check is not run, and
one sentence before the report line names it; refused tests do not stop the checks.

The tests did not run when there is no shell tool, or when a refusal left the new test, or in a refactor step the
tests of the changed code, without a run after the step's last edit. The step still makes its edit, or keeps the one it
made, and its report line takes the not-run form for the reason: `green-done.md`, in the same folder as this file,
gives it for the green step; tddux-red and tddux-refactor each give theirs in "Doing the step". When only some of the
step's test runs were refused, report from the runs made after the last edit, and name each refused run in one sentence
before the report line.

## Installs and downloads

Never install a dependency or download a tool to get a run, beyond what the project's own build tool or wrapper
fetches for the dependencies it pins; that changes the project beyond the step.

## Undoing an edit

Undo by reversing the step's own edits with the editing tools, and never undo through git, which also discards the
developer's uncommitted work. Each of these forms is an undo through git, and so is any other git command that puts a
file back or discards a change:

- `git checkout` when it overwrites files
- `git restore`, unless it only unstages
- `git stash` when it puts changes away
- `git reset --hard` or `--merge`
- `git clean` without a dry run
- `git switch --discard-changes` or `-f`
- `git checkout-index -f` or `-a`
- `git read-tree -u`

When the edits to reverse are no longer in the conversation, as after a compaction, stop and report, naming the
edits not reversed, instead of reconstructing them.

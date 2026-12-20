# Phase 35: Wider green-done checks -- Specification

**Created:** 2026-12-17
**Ambiguity score:** 0.16 (gate: <= 0.20)
**Requirements:** 7 locked

## Goal

A green counts as done only after the specs around the change pass, the project's fast suite passes when it is
cheap, and the project's own type check, lint and formatter accept the lines the green changed in production files,
with no suppression comment or type assertion added by the green.

## Background

- `tddux-green` ("Doing the step", SKILL.md lines 57-66) runs the new test alone and the tests of every module it ran
  before the change, then step 8 runs the five done checks of `plugins/tddux/references/green-done.md`. No spec
  outside those modules runs, and no type check, lint or formatter runs at all.
- Done check 1 (**Real count**) sums the passed counts of the module runs. Done check 5 (**No refactoring**) forbids a
  reformat of code the change does not otherwise touch.
- The undo paragraph already tells a test the change broke from one that was red for another reason: undo, run
  again, and a test still red stops the step.
- SKILL.md forbids installing a dependency. The research (STACK.md) rules out a bundled script, hook or
  `allowed-tools` grant for GD-8: the commands are found the way the test command is found today.
- The field record (FEATURES.md GD-2, GD-8): regressions showed up only in neighbouring specs (`[F:K8]` `[F:J1]`);
  lint rejected a green only at the end (`[F:H5]`); a formatter changed what a test reads (`[F:O81]` `[F:S75]`).
- Oracle, 2026-12-17 (34 -> 35 resume):
  - beck-blog: every test but the long-running ones runs on every cycle (his published agent prompt); one minute is
    a context switch that makes people run tests less often, ten seconds is a glance away; a commit waits until
    every compiler and linter warning is resolved; disabling a test to pass is cheating. Silent on formatters,
    suppression comments, casts and import-based selection.
  - xunit-testing-patterns: run a fast subset after every small change; slow tests are the ones that stop people
    running the suite after each change; keep tests that need a database, network or file system in their own suite;
    every test still runs regularly (before a commit or in CI). No numeric limit of its own; no import-based selection.

## Requirements

1. **Importer specs (DONE-04)**: after the module runs pass, the step runs every spec file that imports a module the
   change edited, with the project's own runner, in one plain command.
   - Current: only the new test and the module runs.
   - Target: a spec file that imports a changed production module, and is not already among the module runs, runs
     after them.
   - Acceptance: SKILL.md "Doing the step" names the importer run after the module runs; a pin reads it.

2. **Fast suite by cost (DONE-04)**: after the importer specs pass, the step runs the project's fast suite when it is
   cheap. The fast suite is the project's test command without the tests the project itself keeps apart as slow (a
   separate script, config or tag for end-to-end, integration or database tests). It is cheap unless its last run in
   the same reply took one minute or more by the runner's own duration line. When the runner prints no duration
   line, the step measures the run itself: one plain command that prints the time right before the fast suite and
   one right after it (`date +%s` in Bash, `Get-Date` in PowerShell), the difference being the run's duration (Lars,
   2026-12-17, "3. Oracle directive D2: OK", option c, closing the oracle's directive D2). When it is not cheap, the
   step skips it and says so in one sentence before the GREEN line.
   - Current: no fast-suite run.
   - Target: the rule above, with "one minute" written as the line (Beck's context-switch figure).
   - Acceptance: the text names the slow-test exclusion, the one-minute line, the timestamp measurement when there
     is no duration line, and the skip sentence; pins read each.

3. **Wider failures (DONE-04)**: a test in the importer or fast-suite run that fails after the change is handled as
   the undo paragraph handles a module test today: undo, run that test again; still red means it was red for another
   reason and the step stops naming it; green means the change broke it and the next candidate is tried once.
   - Current: the undo paragraph covers module runs only.
   - Target: the same paragraph covers the wider runs; no run of the wider scope before the change is required.
   - Acceptance: a pin reads the wider runs inside the undo paragraph's rule.

4. **House checks (DONE-05)**: after the tests pass, the step runs the project's own type check, lint and formatter,
   lint and formatter on the changed production files only and never on test files; the type check runs as the
   project defines it and only findings in changed production files count. A finding counts against the green only
   when it is on a line the green added or changed. The step fixes such a finding once, in its own lines, then runs
   the tests again; a finding it cannot fix that way fails the step.
   - **Which checks the project has:** a check runs when the project names it -- a script entry (package scripts, a
     Makefile target, a `pyproject.toml` tool section), in an Nx workspace a target in `project.json` or one
     `nx.json` gives the project (target defaults, a plugin's inferred targets), the tool's own config file, or a
     command that a project-scope
     rule, reference or skill gives for it (CLAUDE.md, AGENTS.md, `.claude/rules`, a file those point to, a project
     skill, or the project's README.md or CONTRIBUTING.md) -- and it runs with nothing installed: the tool is already in the project (`node_modules/.bin`, the venv)
     or comes with the language toolchain (`cargo fmt`, `go vet`). A command a project-scope rule, reference or skill
     gives is used as written in place of one the step would build.
   - **Nothing names the check:** it is not run and not mentioned.
   - **Named but its tool is not installed:** it is not run, nothing is installed, and one sentence before the GREEN
     line says so, naming the check and where the project names it.
   - Current: none of these run.
   - Target: the rule above, in "Doing the step" and step 8.
   - Acceptance: pins read: production files only, never test files; own-lines-only attribution; one fix then the
     tests again; no install; the sources that name a check, project-scope rules, references and skills among them;
     a check nothing names is not run or mentioned; a named check whose tool is missing gets the one sentence.

5. **Formatter scope**: the formatter's changes stay inside the lines the green added or changed. Formatting other
   lines stays a reformat that done check 5 forbids and is the refactor step's.
   - Current: done check 5 forbids reformatting untouched code; nothing runs a formatter.
   - Target: done check 5 and the formatter rule agree in the shipped text.
   - Acceptance: a pin reads that formatter changes outside the green's lines are undone or not made.

6. **No silenced check (DONE-05)**: a done check fails when the change adds a comment that switches off a check (a
   lint-disable, a type-ignore, `@ts-expect-error`, `noqa` or the like) or a type assertion that tells the checker
   to trust a type it cannot prove (TypeScript `as` other than `as const`, a non-null `!`, an angle-bracket
   assertion, an `any` the change introduces, `typing.cast`, an object downcast). A conversion that computes a new
   value (`Number(x)`, `int(x)`, a numeric cast) is not such an assertion. With no shell tool this check still runs,
   on the change as written.
   - Current: no such check.
   - Target: a sixth done check in green-done.md, run in order with the others.
   - Acceptance: green-done.md has a sixth bold-named check holding these terms; pins read the check, the
     conversion exception and the no-shell sentence; the done-check count pins move from five to six.

7. **Count from the widest run**: `<n>` is read from the runs after the last edit, the widest run counted once: the
   fast suite's passed count when it ran, else the sum of the module and importer runs with no test file counted
   twice.
   - Current: the sum of the module runs.
   - Target: the rule above in done check 1.
   - Acceptance: a pin reads the widest-run rule; check-skills' graders still pass every GREEN example.

8. **Finding the test command** (Lars, 2026-12-17: "I want the test command found in rules, skills and Nx targets
   too"): the step finds the test command where R4 finds a house check -- a package script or Makefile target, a
   target an Nx workspace gives the project in `project.json` or `nx.json`, the runner's own config, or a command a
   project-scope rule, reference or skill gives (CLAUDE.md, AGENTS.md, `.claude/rules`, a file those point to, a
   project skill, or the project's README.md or CONTRIBUTING.md; Lars, 2026-12-17: "Commands could also be found in
   README.md or CONTRIBUTING.md files"), the last used as written. The fast suite (R2) and its slow-test split are read from the same
   sources. When none names a test command, the step stops as it does today. tddux-red and tddux-refactor find
   their test command the same way (Lars, 2026-12-17, "1: OK" on carrying R8 to both).
   - Current: "found in the package scripts or the runner config" in all three doing skills.
   - Target: the sources above, in tddux-green's run paragraph, tddux-red's run sentence and tddux-refactor's run
     sentence, in the same words; R4's house-check sentence points to the list instead of repeating it.
   - Acceptance: a pin reads the same sources list once in each of the three skills; the stop on no test command is
     unchanged in each.

## Boundaries

**In scope:**
- `tddux-green` SKILL.md ("Doing the step", step 8, the stop list where a new stop needs naming) and
  `plugins/tddux/references/green-done.md` (done checks 1, 5 and a new check 6).
- Pins in `tools/evals` tests for every new rule, and the existing pins that count the done checks.
- An oracle-reviewer pass on the new run-scope and house-check text against beck-blog, and the instruction review
  set on every changed shipped file.

**Out of scope:**
- `tddux-refactor` and `tddux-red` running house checks or a wider scope -- each step's own runs are its own; a later
  milestone can carry it.
- The GREEN line's form and the deviation clause -- every grader that parses `GREEN:` stays as it is.
- Apply evals and fixtures (srvx, an overlay with ESLint and Prettier) -- Phase 36 (EVAL-01).
- Fixture search for a tightened parser or precondition (GD-9) -- deferred by FEATURES.md.
- Running the full suite including slow tests -- before commit or in CI, the developer's (xunit-testing-patterns).

## Constraints

- No bundled script, hook or `allowed-tools` grant; never install a dependency (shipped-contract no-install pin).
- Every run is one plain command: no pipe, redirect, filter or watch mode (DONE-03 holds).
- `tddux-green` SKILL.md stays under the 500-line limit `check-skills.ts` enforces.
- Shipped text is ASCII, own words, no planning ids; the loop table and the routing-gate floor are unchanged.

## Acceptance Criteria

- [ ] "Doing the step" runs importer specs after the module runs, then the fast suite when cheap (R1, R2)
- [ ] The fast-suite text names the slow-test exclusion, the one-minute line, the no-duration default and the skip
      sentence (R2)
- [ ] The undo paragraph's rule covers failures in the importer and fast-suite runs (R3)
- [ ] House checks run on changed production files only, never test files; only findings on the green's lines count;
      one fix, then the tests again; no install; a check runs only when a script, an Nx target, its config, or a project-scope
      rule, reference or skill names it and its tool is present; one nothing names is not run or mentioned; a named
      one whose tool is missing gets one sentence before the GREEN line (R4)
- [ ] Formatter changes outside the green's lines are not kept (R5)
- [ ] green-done.md has six done checks; the sixth fails an added suppression comment or type assertion, exempts a
      value conversion, and runs with no shell tool (R6)
- [ ] Done check 1 reads the count from the widest run, each test once (R7)
- [ ] The test command is found in scripts, Nx targets, the runner config and project-scope rules, references and
      skills, in the same words in tddux-green, tddux-red and tddux-refactor; no test command still stops each (R8)
- [ ] The GREEN line's form, the loop table (24 edges) and the hand-back floor are unchanged (prohibitions)
- [ ] Every changed shipped file passes the instruction review set; the new text passes oracle-reviewer on beck-blog
- [ ] `node --test` on each changed test file passes; tsc on tools/evals exits 0; CI's Evals check and mutation pass

## Edge Coverage

**Coverage:** 15/15 applicable edges resolved, 0 unresolved

| Category | Requirement | Status | Resolution / Reason |
|----------|-------------|--------|---------------------|
| empty | R1 | resolved (explicit) | AC 1: no importer outside the module runs means no extra run |
| ordering | R1 | resolved (explicit) | AC 1: module runs, then importers, then the fast suite |
| empty | R2 | resolved (Lars, D2: OK) | AC 2: no duration line means the step times the run with a timestamp command before and after |
| boundary | R2 | resolved (explicit) | AC 2: one minute or more is not cheap; under is cheap |
| adjacency | R2 | resolved (explicit) | AC 2: the project's own slow-test split decides the fast suite; none means the whole test command |
| ordering | R3 | resolved (explicit) | AC 3: undo, then run the failing wider test again |
| empty | R4 | resolved (explicit) | AC 4: a check nothing names is not run or mentioned |
| empty | R4 | resolved (explicit) | AC 4: a named check whose tool is not installed is not run; one sentence says so |
| adjacency | R4 | resolved (explicit) | AC 4: a finding on a line the green did not touch is not the green's |
| idempotency | R4 | resolved (explicit) | AC 4: one fix, then the tests again; a second failure fails the step |
| boundary | R5 | resolved (explicit) | AC 5: formatter edits stay inside the green's lines |
| precision | R6 | resolved (explicit) | AC 6: assertion versus value conversion |
| encoding | R6 | resolved (backstop) | held-out edge test: suppression comments in TS, Python and Rust spellings each fail the check |
| empty | R7 | resolved (explicit) | AC 7: no fast-suite run means module plus importer runs |
| unclassified | R4 | resolved (Lars, 2026-12-18, reversing 3: OK) | a type error the change causes in an unchanged production file (a caller) counts against the change: the type check runs once before the first edit, and a finding in another file that run did not have is fixed in the one round or fails the step |

## Prohibitions (must-NOT)

**Coverage:** 6/6 applicable prohibitions resolved, 0 unresolved

| Prohibition (must-NOT statement) | Requirement | Status | Verification / Reason |
|----------------------------------|-------------|--------|------------------------|
| tddux-green MUST NOT run lint or the formatter on test files, or fix a finding in test code | R4 | resolved | test (pin) |
| tddux-green MUST NOT install a tool or dependency to run a house check | R4 | resolved | test (shipped-contract no-install pin) |
| tddux-green MUST NOT reformat or fix lines the green did not add or change | R4, R5 | resolved | test (pin on done check 5 and the formatter rule) |
| tddux-green MUST NOT add a suppression comment or type assertion to pass a check | R6 | resolved | test (pin on done check 6) |
| The GREEN line form MUST NOT change | R7 | resolved | test (check-skills graders, loop-text pins) |
| The change MUST NOT add a script, hook, `allowed-tools` grant, loop-table edge or hand-back | all | resolved | test (shipped-contract, loop-table, routing gate) |

## Ambiguity Report

| Dimension          | Score | Min  | Status | Notes |
|--------------------|-------|------|--------|-------|
| Goal Clarity       | 0.88  | 0.75 | met    | DONE-04 and DONE-05 plus the roadmap criteria |
| Boundary Clarity   | 0.85  | 0.70 | met    | other steps, evals and GD-9 excluded |
| Constraint Clarity | 0.80  | 0.65 | met    | no script, no install, plain runs, line limit |
| Acceptance Criteria| 0.80  | 0.70 | met    | each rule pinned; every edge resolved |
| **Ambiguity**      | 0.16  | <=0.20 | met  | |

## Resolved by Lars (2026-12-17)

Lars: "1-3: OK", then "4: OK and include project-scope rules/references and skills covering a command", then
"...and project.json/nx.json for an Nx workspace".

- The one-minute line is Claude's choice from Beck's context-switch figure (beck-blog); neither book gives a rule
  for skipping a suite. Ten seconds was the other candidate; one minute keeps the fast suite running in most
  projects. (1: OK)
- Importer specs as the first wider scope rest on DONE-04 and the field record, not on a book: xunit-testing-patterns
  finds tests by naming and location, and an importer search also catches tests that use the module only for setup.
  (2: OK)
- A type error the change causes in an unchanged caller (edge table) is left to the test runs. (3: OK) Reversed by
  Lars on 2026-12-18 after oracle round 10 (directive D-A): "5-6: OK", then "By "5-6: OK", the "6" was "6. A new type
  error in an unchanged caller fails the green (oracle round 10, D-A)"". The type check now runs once before the
  change's first edit, and a finding in another file that run did not have counts against the change.
- Which checks a project has (R4): named by a script, an Nx target (`project.json`, `nx.json`), the tool's config,
  or a project-scope rule, reference or skill, and runnable with nothing installed; a check nothing names is skipped
  silently, a named one whose tool is missing gets one sentence. (4: OK, with project-scope rules, references and
  skills and the Nx files added by Lars)

## Interview Log

| Round | Perspective     | Question summary | Decision locked |
|-------|-----------------|------------------|-----------------|
| 1 | Researcher | What runs after a green today? | New test, module runs, five done checks; no house checks [auto] |
| 2 | Researcher | What do the books say on scope and speed? | Oracle: all but long-running tests each cycle; one minute is a context switch; slow tests in their own suite [auto, oracle] |
| 2 | Simplifier | Run the wider scope before the change too? | No: the undo paragraph's re-run tells a broken test from one red before [auto] |
| 3 | Boundary Keeper | Other steps, evals, GD-9? | Out: green only; evals are Phase 36; GD-9 deferred [auto] |
| 4 | Failure Analyst | Formatter versus done check 5? | Formatter changes stay inside the green's lines; the rest is the refactor step's [auto] |
| 4 | Failure Analyst | Cast versus conversion? | A type assertion fails; a value conversion does not [auto] |
| 5 | Seed Closer | What is "cheap"? | Under one minute by the runner's duration line; no line counts as cheap [auto, oracle] |

---

*Phase: 35-wider-green-done-checks*
*Spec created: 2026-12-17*
*Next step: /gsd-plan-phase 35 -- the roadmap records spec only for this phase*

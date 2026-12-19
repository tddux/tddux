# 35-02 instruction review

## Fix round 6 review (round 7): thermos-experimental:claude-thermo-nuclear-reviewer on b735eb24..870777aa

No blocker or high; no pin weaker. 1 medium, 3 low. All fixed by Claude in fix round 7 (cycles 75 to 77).

| Id | Rating | Where | Finding | Disposition |
|----|--------|-------|---------|-------------|
| R7-1 | medium | tddux-green checks paragraph vs the wrapper sentence | The wrapper exemption reaches the project's checks through "found where the test command is found", against spec R4 "runs with nothing installed" (`./gradlew checkstyleMain` fetches Checkstyle) | fixed, keeping R4 as approved: "Nothing is installed to run a check, and a build tool or wrapper that would fetch the check's tool is not run for it;" (cycle 77) |
| R7-2 | low | the three wrapper sentences | Bare `cargo` and `uv run` examples cover `cargo install` and `uv run --with` | fixed: "`./gradlew <task>`, `./mvnw <goal>`, `uv run` without `--with` or `cargo test`" (cycle 76) |
| R7-3 | low | same | "counts as neither" is unclear and may not reach a direct command | fixed: "counts as neither an install nor a form that can download a tool, as the command itself or in a script or target's body" (cycle 76) |
| R7-4 | low | the three npx sentences | `-p` is the same as `--package` | fixed: "no `--package` or `-p`" (cycle 75) |

## Fix round 7 review (round 8): thermos-experimental:claude-thermo-nuclear-reviewer on 870777aa..5ff3fad1

No blocker or high; no pin weaker; oracle round 7 passed. 1 medium (unconfirmed), 2 low. All fixed by Claude in fix
round 8 (cycles 78 and 79).

| Id | Rating | Where | Finding | Disposition |
|----|--------|-------|---------|-------------|
| R8-1 | medium, unconfirmed | tddux-green checks paragraph | "would fetch the check's tool" depends on the cache, which the model cannot see before the run | fixed: "a check whose tool only a build tool or wrapper provides, such as a `./gradlew` or `./mvnw` plugin task or a tool `uv run` would sync, is not run;" (cycle 79) |
| R8-2 | low | the three wrapper sentences | "`uv run` without `--with` or `cargo test`" can lose the fourth example | fixed: reordered to "`cargo test` or `uv run` without `--with`" (cycle 78) |
| R8-3 | low | same | A goal or task naming an undeclared plugin downloads it | fixed: "...unless the goal or task names a plugin the project's build file does not declare." (cycle 78) |

Review rounds on 35-02's text end with this round, Claude's ruling: rounds 5 to 8 each found wording around the one
script-body sentence or the check-fetch clause, every fix was pinned red first, and the open questions (which wrapper
runs a model accepts, cold caches) are behaviour questions for the Phase 36 fixtures already noted in ROADMAP. Findings
of fix round 8 itself are left to the Phase 35 code review (/gsd-code-review 35), which covers the whole phase diff.

## D-A follow-up review (round 11): thermos-experimental:claude-thermo-nuclear-reviewer on 9a5de176..5891666b

Oracle round 12 passed both files. Thermo: no blocker or high, 4 medium, 5 low. Fixed by Claude in cycle 85 except
R11-7 and R11-8.

| Id | Rating | Where | Finding | Disposition |
|----|--------|-------|---------|-------------|
| R11-1 | medium | findings paragraph vs step 2 and the stop list | the before-run puts existing type errors in view, and only the new test's file was exempt from "code that does not compile" | fixed: "A finding the type check's run before the change already has does not contradict step 2's assumption that the code compiles: it is not the change's, and one in the new test's own code is the red test's." |
| R11-2 | medium | findings paragraph | no rule matches a finding to the run before; a moved finding reads as new | fixed: "Match a finding to the run before by its file, its rule or message and the code it points at, not its line number, so a finding the change only moved is the same finding." |
| R11-3 | medium | fix round vs green-done check 5 | check 5 exempted only a type-check call site, not a lint finding or another type finding the round fixes | fixed: check 5 "An edit the round of fixes makes to a production line a check's new finding names, keeping the behavior that line had, is one the change needs." |
| R11-4 | medium | "test file" vs done check 2's "test code" | shared files (Rust test modules, single-file katas, doctests) | fixed: "in test code (done check 2 says what test code is)" in the findings sentence, fail sentence, stop entry, README and CHANGELOG |
| R11-5 | low | no-run-before sentence | fired on every formatter run and every added file | fixed: "When the type check, or lint on a file that existed before the change, had no run before the change" |
| R11-6 | low | pre-change run sentence | "the same way" read two ways; an unnarrowable lint repeated per file | fixed: "keeping every finding it reports in any file"; "lint that file once as the checks paragraph says (a lint that cannot be narrowed runs once, before the first edit)" |
| R11-7 | low | caller module | a module the fix round reaches has no run before the change | no change, Claude's ruling: the importer run and its undo-and-rerun path already tell a test the change broke from one already red |
| R11-8 | low | shipped-contract pin | the phrase pin passes if the sentence moves to another check | no change: the existing practice for every phrase in that list |
| R11-9 | low | README, CHANGELOG, SKILL.md | overlong lines | fixed: the three named lines rewrapped |

Review rounds on this text end here, Claude's ruling: findings fell from high (round 10) to medium and low, every fix
was pinned red first, and the oracle re-checks cycle 85. Any further wording goes to the milestone's /lars-review round,
whose thermos reviewers cover every milestone change before the merge.

## D-A round review (round 10): thermos-experimental:claude-thermo-nuclear-reviewer and oracle-reviewer on 9a5de176..a2df8997

a2df8997 applied Lars's ruling (2026-12-18, reversing "3: OK"): a new type error the change causes in an unchanged
caller fails the green. Oracle round 11: revise (3 directives). Thermo: 2 high, 3 medium, 1 low. All fixed by Claude
in one round (cycle 84).

| Id | Rating | Where | Finding | Disposition |
|----|--------|-------|---------|-------------|
| R10-1 | high; also oracle directive 3 | tddux-green findings and fix round | "another file" includes test files, so the fix round could edit test code | fixed: a finding counts in a production file only; "A new finding in a test file is never fixed: it fails the step as below."; fix round edits "only the production lines it names"; fail sentence and stop entry name it |
| R10-2 | high | before-run placement | the before-run sat in the after-change paragraph; no rule for a missed run | fixed: the pre-change run paragraph now runs the type check ("so a finding already there is seen too"); "When a check had no run before the change, only its findings on the change's lines count, and one sentence before the GREEN line says so." |
| R10-3 | medium | same | a before-run that could not be made | fixed by the R10-2 fallback sentence |
| R10-4 | medium | compile stop | the before-run could trip "code that does not compile is already in view" on a handed-over TS test | fixed: "A finding in the new test's own file in the run before the change is the red test's, not code that does not compile." |
| R10-5 | medium | caller edits | an edited caller had no place in the checks, runs, undo and done checks 4 and 5 | fixed: "lines the round edits become lines of the change for the checks, the test runs, the undo and the done checks", "keeping the behavior those lines had"; green-done.md check 5: "An edit to a call site the type check named, keeping the behavior it had, is one the change needs." |
| R10-6 | low | README, CHANGELOG | wrap; no mention of the before-run | fixed: rewrapped, the before-run named |
| O11-1 | oracle directive 1 | findings sentence | a new type error on an untouched line of an edited file did not count | fixed: any finding in a production file the check's run before the change lacked counts |
| O11-2 | oracle directive 2 | lint | a new lint finding on an untouched line of an edited file did not count | fixed, Claude's ruling extending Lars's type-check ruling in the same direction: lint runs once on each production file before its first edit, and the same counting rule applies |

## Fix round 8 review (round 9): thermos-experimental:claude-thermo-nuclear-reviewer and oracle-reviewer on 5ff3fad1..ede8f6d6

Reopened by Claude after the Phase 35 verifier (35-VERIFICATION.md) returned human_needed: the ruling above handed
fix round 8 to gsd-code-reviewer, which is not among the reviewers the rule for SKILL.md edits names. Oracle round 8:
revise (warnings and no cheating partial, small step correct). Thermo: no blocker or high, 2 medium, 2 low. Fixed by
Claude in fix round 9 (cycles 80 and 81), except R9-4.

| Id | Rating | Where | Finding | Disposition |
|----|--------|-------|---------|-------------|
| R9-1 | medium | tddux-green checks paragraph | "a tool `uv run` would sync" can bar ruff or mypy already in the venv, against R4 | fixed: "a tool `uv run` would sync that the venv does not already hold" (cycle 81) |
| R9-2 | medium; also the oracle's directive | same | A check skipped because only a wrapper provides it is not named before the GREEN line, so a GREEN can hide a skipped project check | fixed: "is not run, and the same sentence before the GREEN line names it;" (cycle 81) |
| R9-3 | low | the three wrapper sentences | Gradle fetches an undeclared plugin through an option (`--scan`, `--init-script`), not a task | fixed: "unless the goal, task or an option names or applies a plugin the project's build file does not declare." (cycle 80) |
| R9-4 | low | tddux-green type check vs the wrapper clause | A Kotlin type check that only the Gradle plugin provides is barred, a Java one is not | no change, Claude's ruling: nothing is downloaded either way, the test runs compile the code, and R9-2 now names the skipped check |
| O8-A | oracle ambiguity | same | "build tool or wrapper" might cover toolchain subcommands such as `cargo clippy` | no change, Claude's ruling: such a tool is in the language's toolchain, which the sentence before allows, and the examples are wrapper plugin tasks and sync-on-run tools |

The oracle re-checks fix round 9 to close its revise verdict. Further wording of fix round 9 is left to
/gsd-code-review 35 and the milestone's /lars-review round, Claude's ruling.

## Fix round 5 review (round 6): thermos-experimental:claude-thermo-nuclear-reviewer on 3d0fe2bf..b735eb24

No blocker or high; no pin weaker; oracle round 6 passed. 1 medium (unconfirmed), 3 low. Fixed by Claude in fix round
6 (cycles 73 and 74, 35-02-CYCLE-LOG.md), except R6-4.

| Id | Rating | Where | Finding | Disposition |
|----|--------|-------|---------|-------------|
| R6-1 | medium, unconfirmed | the three script-body sentences | The open "form that can download a tool" can reject `./gradlew test`, `./mvnw test`, `uv run pytest` | fixed, Claude's ruling: "A project's own build tool or wrapper that fetches the dependencies or distribution the project pins, such as `./gradlew`, `./mvnw`, `uv run` or `cargo`, counts as neither." Phase 36 fixtures carry the check (ROADMAP) |
| R6-2 | low | same | `npx vitest@2` or `npx -p` downloads even with the tool installed | fixed: "...named with no version and no `--package`" |
| R6-3 | low | same | `npm exec` is the same as `npx` but gets no exception | fixed: "`npx` or `npm exec` without `--no`..."; `bunx` stays barred on purpose |
| R6-4 | low, pre-existing | tddux-green findings paragraph | The rerun after the fix round can skip a fast suite whose first run took a minute or more | no change: the one-minute cost rule is spec R2 as Lars approved it ("1-3: OK"); the fix round edits only the change's lines, which the module and importer runs cover. Phase 36 note (ROADMAP) |

The rounds on the script-body sentence have swung between too loose and too strict for three rounds; the remaining
questions are behaviour questions a Phase 36 fixture answers better than another text review.

## Fix round 4 review (round 5): thermos-experimental:claude-thermo-nuclear-reviewer on 42835938..3d0fe2bf

No blocker or high; no pin weaker; the step-8 gate and formatter sentences are clean; oracle round 5 passed. 1 medium,
2 low. All accepted and fixed by Claude in fix round 5 (cycles 71 and 72, 35-02-CYCLE-LOG.md).

| Id | Rating | Where | Finding | Disposition |
|----|--------|-------|---------|-------------|
| R5-1 | medium | the three script-body sentences | The 3d0fe2bf follow-up made the download forms a closed list of three, so `bunx`, `yarn dlx`, `npm exec`, `pipx run` pass | fixed: "...installs anything or holds a form that can download a tool, such as `pnpm dlx`, `yarn dlx`, `bunx` or `uvx`, is not the project's command; `npx` without `--no` or `--no-install` is allowed there only for a tool already in a `node_modules/.bin` of the project or its workspace root." |
| R5-2 | low | tddux-green findings paragraph | "all three checks" when there is no formatter step | fixed: "run the test runs and the checks above again, in the same order" |
| R5-3 | low | same as R5-1 | Package-local `node_modules/.bin` only rejects hoisted monorepo tools | fixed in the R5-1 sentence ("of the project or its workspace root") |

## Fix round 3 review (round 4): thermos-experimental:claude-thermo-nuclear-reviewer on 66b3e9bc..36eeeb1e

No blocker or high; no pin weaker; the new order test fails on a swap; oracle round 4 passed. 2 medium, 3 low.

| Id | Rating | Where | Finding | Disposition |
|----|--------|-------|---------|-------------|
| R4-1 | medium | the three script-body sentences | Having the tool installed stops a download only for `npx`; `pnpm dlx` and `uvx` fetch anyway | accept: "A script or target whose body installs anything, or holds `pnpm dlx`, `uvx` or `npx` without `--no` or `--no-install` for a tool not already in `node_modules/.bin`, is not the project's command." (covers R4-4 too) |
| R4-2 | medium | tddux-green SKILL.md:131 | "When every check is clean" contradicts counting only findings on the change's lines; old findings elsewhere block step 8 | accept: "When no check that ran has a finding on the change's lines, step 8 runs the done checks." |
| R4-3 | low | tddux-green SKILL.md:107-108 | A formatter that is lint's fix mode can still run as "the formatter" | accept: "...is its lint tool's fix mode, there is no formatter step: lint runs read-only..." |
| R4-4 | low | same as R4-1 | An install inside a script body reads as allowed | accept, folded into R4-1 |
| R4-5 | low | the three source-order sentences | No rule within one tier (root script against an Nx target) | no change, Claude's ruling: the order Lars approved has three tiers; inside a tier the step takes the command for the module under test by judgment, and a wrong pick costs a slower or wider run, not a wrong green |

## Fix round 4 scope (35-02)

R4-1 (with R4-4), R4-2, R4-3. Then a review of its diff; the oracle re-runs on the formatter paragraph.

## Fix round 4 result

Commit 77572532. Pins and their red runs: 35-02-CYCLE-LOG.md, "Fix round 4" (cycles 65 to 69).

- R4-1: applied in all three skills, word for word the same, in place of the round 3 script-body sentence: "A script
  or target whose body installs anything, or holds `pnpm dlx`, `uvx` or `npx` without `--no` or `--no-install` for a
  tool not already in `node_modules/.bin`, is not the project's command."; its three pins replaced at count 1.
  Follow-up by Claude (the executor flagged two readings): the tool condition now binds to `npx` only: "...installs
  anything, holds `pnpm dlx` or `uvx`, or holds `npx` without `--no` or `--no-install` for a tool not in
  `node_modules/.bin`, is not the project's command." Cycle 70.
- R4-2: applied. "When no check that ran has a finding on the change's lines, step 8 runs the done checks."; the
  step-8 count pin and both order-test anchors replaced at count 1.
- R4-3: applied. "When the project's formatter is its lint tool's fix mode, there is no formatter step: lint runs
  read-only and its formatting findings are fixed by hand like any other."; its pin replaced at count 1.
- R4-4: applied with R4-1 (the sentence now names an install in a script body).
- R4-5: no change, as disposed.

CHANGELOG.md and README.md state none of these sentences and are unchanged.

## Fix round 2 review (round 3): thermos-experimental:claude-thermo-nuclear-reviewer on 95651ff5..fa7db1da

No blocker or high; no pin weaker; oracle round 3 passed. 4 medium, 2 low, 2 notes. All accepted.

| Id | Rating | Where | Finding | Disposition |
|----|--------|-------|---------|-------------|
| R3-1 | medium | SKILL.md:126-127 | After the reorder the formatter paragraph still ends "Step 8 then runs the done checks", so lint can be skipped | accept: "When the formatter changed a line, run the test runs above again, then lint. When every check is clean, step 8 runs the done checks." plus a pin ordering "then lint" before the step-8 sentence |
| R3-2 | medium | the three source-order sentences | The order leaves out the files those sources point to | accept: "...or skills, or a file one of them names, wins over one from its README.md or CONTRIBUTING.md or a file one of those names, and both win..." |
| R3-3 | medium, unconfirmed | the three run paragraphs | A script whose body holds `npx` passes the no-download rule | accept: "A script or target whose body holds such a form runs only when its tool is already in the project; otherwise it is not the project's command." |
| R3-4 | medium | CHANGELOG.md:66-69 | CHANGELOG states the old flat source order | accept: state the shipped order; re-wrap |
| R3-5 | low | SKILL.md:102-104 | A formatter that is lint's fix mode (`eslint --fix`) | accept: "When the project's formatter is its lint tool's fix mode, lint runs read-only and its formatting findings are fixed by hand like any other." |
| R3-6 | low | the three form sentences | `npx --no-install` also cannot download | accept: "`npx` without `--no` or `--no-install`" |
| R3-N1 | note | SKILL.md:200; loop-text test names | "type check, lint or formatter" in the old order | accept: reorder to the shipped order |
| R3-N2 | note | step-8 pin | "Open no reference" allows more than "Read no file" | no change: on purpose (R2-M2); done check 2 already bars judging from `git diff` |

## Fix round 3 scope (35-02)

R3-1 to R3-6 and R3-N1. Then a review of its diff; the oracle re-runs on the formatter paragraph and step-8 sentence.

## Fix round 3 result

Commit 119b3728. Pins and their red runs: 35-02-CYCLE-LOG.md, "Fix round 3" (cycles 56 to 64).

- R3-1: applied. "When the formatter changed a line, run the test runs above again, then lint. When every check is
  clean, step 8 runs the done checks."; both pins replaced at count 1, and a new order pin puts "then lint" before the
  step-8 sentence.
- R3-2: applied in all three skills, word for word the same: "... or skills, or a file one of them names, wins over one
  from its README.md or CONTRIBUTING.md or a file one of those names, and both win ...".
- R3-3: applied in all three skills, after the form sentence: "A script or target whose body holds such a form runs
  only when its tool is already in the project; otherwise it is not the project's command."
- R3-4: applied. CHANGELOG states the shipped order, with the files those sources name, re-wrapped.
- R3-5: applied in tddux-green after the lint read-only sentence: "When the project's formatter is its lint tool's fix
  mode, lint runs read-only and its formatting findings are fixed by hand like any other."
- R3-6: applied in all three skills: "`npx` without `--no` or `--no-install`".
- R3-N1: applied. The stop list reads "type check, formatter or lint"; the loop-text comment and test name read "type
  check, formatter and lint".
- R3-N2: no change, as disposed.

## Fix round 1 review (round 2): thermos-experimental:claude-thermo-nuclear-reviewer on 968ac0cf..569ec0bb

No blocker or high; no pin weaker; oracle round 2 passed both drafts. 2 medium, 4 low, 1 wording note. All accepted
except as noted.

| Id | Rating | Where | Finding | Disposition |
|----|--------|-------|---------|-------------|
| R2-M1 | medium | SKILL.md:95-100 | A project's `eslint --fix` passes as a "setting", so lint fix mode rewrites untouched lines and nothing reverses them | accept: lint runs read-only, never in its fix or write mode, and its findings are fixed by hand in the fix round; only the formatter runs in write mode, as its paragraph says |
| R2-M2 | medium | SKILL.md:119-121 vs step 8 | The formatter compare needs a read that step 8 ("Read no file between the last run and the GREEN line") forbids | accept: step 8 says "Open no reference between the last run and the GREEN line" (its reason is that green-done.md is already open) |
| R2-L1 | low | SKILL.md:99-101 | "never a whole-project script" vs "a read-only check that cannot be narrowed runs as named" (clippy, go vet) | accept: the ban covers a script or target that formats or fixes the whole project; a read-only check that cannot be narrowed, lint included, runs as named with only its findings in those files read |
| R2-L2 | low | SKILL.md:93 | Lint never sees the formatter's output | accept: order type check, formatter, lint, so lint reads the formatted lines; the rerun after the fix round still runs all three |
| R2-L3 | low | the three source lists | No order between the project's files | accept, Claude's ruling: a command the project's `.claude/rules`, CLAUDE.md, AGENTS.md or skills give wins over one from README.md or CONTRIBUTING.md, and both win over one built from a script, target or config (README and CONTRIBUTING are written for people and go stale first); Lars added those two files on 2026-12-17 without an order. Confirmed by Lars on 2026-12-18, "5-6: OK", on Claude's recommendation to keep the order with no wording change (the order says who chose the command for this purpose: agents' files, then people's files, then what is available) |
| R2-L4 | low | SKILL.md:62-63, 96-97 | The test command's download rule is weaker (`npx`, `pnpm dlx`, `uvx`); a check command could carry an option that turns a rule off | accept: "no form that can download a tool (such as `npx` without `--no`, `pnpm dlx` or `uvx`)" in the test-command form sentence of all three skills; checks run with the project's own config and no option that turns a rule or check off |
| R2-L5 | note | README.md:162-166, CHANGELOG.md:63-65; red/refactor sentences | README and CHANGELOG omit "a new finding the round added"; red and refactor say "or a check" | accept the README/CHANGELOG half; keep the shared sentences identical across the three skills as R8's pin requires |

## Fix round 2 scope (35-02)

R2-M1, R2-M2, R2-L1, R2-L2, R2-L3, R2-L4, R2-L5 (README/CHANGELOG). Then a review of its diff; the oracle re-runs on
the project-checks paragraphs because R2-M1 and R2-L2 change them.

## Fix round 2 result

Commit 40fa817c. Pins and their red runs: 35-02-CYCLE-LOG.md, "Fix round 2" (cycles 49 to 55).

- R2-M1: applied. "Lint runs read-only, never in its fix or write mode, and its findings are fixed by hand in the
  round of fixes below; only the formatter runs in a write mode, as its paragraph below says."
- R2-M2: applied. Step 8 says "Open no reference between the last run and the GREEN line"; its leaf-read pin is
  replaced at count 1.
- R2-L1: applied. The ban covers a script or target that formats or fixes the whole project, and any write or fix mode
  on another file; a read-only check that cannot be narrowed, lint included, runs as named.
- R2-L2: applied. Type check, formatter, lint, "so lint reads the formatted lines"; step 8 names the same order; the
  rerun sentence already ran the tests and all three checks again and is unchanged.
- R2-L3: applied in all three skills, word for word the same: CLAUDE.md, AGENTS.md, `.claude/rules` files or skills
  win over README.md or CONTRIBUTING.md, and both win over a command built from a script, target or config.
- R2-L4: applied. The form sentence in all three skills adds "no form that can download a tool (such as `npx` without
  `--no`, `pnpm dlx` or `uvx`)"; tddux-green adds "Run each check with the project's own config and no option that
  turns a rule or check off."
- R2-L5: README/CHANGELOG half applied ("a new finding the fix added"; their check order now matches R2-L2); the
  shared sentences stay identical across the three skills.

Status: round 1 reviewed; fix round 1 applied and reviewed (round 2); fix round 2 applied and reviewed (round 3);
fix round 3 applied and reviewed (round 4); fix round 4 applied (its diff review and the oracle re-run on the
formatter paragraph still to run).

Diff: 1cc23a26..3a8cb27f, the three tddux SKILL.md files, plugins/tddux/references/green-done.md, README.md,
CHANGELOG.md and the pins in tools/evals. Reviewers run at most two at a time (Lars's two-agent cap).

## Round 1, reviewer 1: thermos-experimental:claude-thermo-nuclear-reviewer (opus, medium, neutral brief)

No blocker or high. No install path, no lost done check, no pin removed or loosened.

| Id | Rating | Where | Finding | Disposition |
|----|--------|-------|---------|-------------|
| M1 | medium | tddux-green SKILL.md:91-100 | After a fix only the flagging check reruns; after a formatter write only the tests; a new finding the fix adds has no rule | accept, same as oracle A2: after the one fix, the test runs and every one of the project's checks run again; a finding on the change's lines still reported, a new one the fix added, or a test the fix turned red fails the step |
| M2 | medium | tddux-green SKILL.md:87-100 | A whole-project format or lint script (`prettier --write .`) with file names appended rewrites files the change never touched, with no way back (git undo is banned); `prettier --check` reports no lines | accept: the script, target or config only tells which tool and settings the project uses; lint and the formatter run as the tool's own installed binary (`node_modules/.bin`, the venv, the toolchain) with the edited production files as its only paths, never a whole-project script or target and never a write or fix mode on any other file; before a write mode, read each file, and after it reverse each change to a line the change did not add or change |
| M3 | medium | all three SKILL.md run sentences | "run as they give it" fights "one plain command, no chained cd, no pipe" and the narrowing to one test | accept, Claude's reading of R4/R8's "used as written": the command keeps the runner, script, target and options the project gives; a pipe, redirect or filter in it is dropped, and a `cd` becomes the folder's own script or the runner's own path option, so the run stays one plain command narrowed as the step needs |
| M4 | medium | green-done.md:62-67; SKILL.md fix sentence | No silencing names only comments and assertions; Rust `#[allow]`, Java `@SuppressWarnings`, C# `#pragma warning disable`, an inline lint config | accept: anything that switches a check off, a comment, attribute, annotation or pragma, with those examples; fix sentence says "adds nothing that switches a check off" |
| L1 | low | the three source lists | No rule for two sources naming different commands | accept: the command a project rule, the files it points to or a project skill gives wins (spec R4: "used as written in place of one the step would build") |
| L2 | low | the three source lists | "rules" is vague | accept: "`.claude/rules` files" |
| L3 | low | SKILL.md:94 | The check-failure stop does not use the defined undo, and formatter writes are not named as the step's edits | accept: undo the change, the fix and the formatter's edits as the undo paragraph says |
| L4 | low | README.md, CHANGELOG.md | They omit the stop after a failed fix, and README's "installs nothing for a check the project lacks" is wrong for a named check with no tool | accept: name the stop; a named check with no tool is skipped with one sentence, a check nothing names is not run, nothing is installed |
| L5 | low | loop-text.test.ts | "points to step 8 once" never asserts the new sentence occurs once | accept: count the new sentence at exactly 1 |

## Round 1, reviewer 2: thermos-experimental:claude-thermo-nuclear-code-quality-reviewer (opus, medium)

Not approved yet; no behaviour regression.

| Id | Rating | Where | Finding | Disposition |
|----|--------|-------|---------|-------------|
| Q1 | medium | SKILL.md:87-104 | One paragraph carries ten topics | accept: three paragraphs (run; findings, fix and stop; formatter), wording kept except where other findings change it |
| Q2 | medium | SKILL.md:93-95, 176-178 | The check-failure stop is a second stop path; fold it into a done check 7 | decline: spec R4 asks for this stop on the stop list and R6 fixes the done checks at six; instead make the paragraph's stop sentence and the stop-list clause name the same things (check, finding, file and line) |
| Q3 | medium | SKILL.md:96-99; green-done.md check 5 | The formatter scope rule is written in both files | accept: the rule stays in check 5; SKILL.md keeps the procedure and points to the No refactoring check |
| Q4 | medium | SKILL.md:92-93 | "no type assertion" is broader than check 6, which allows `as const` and value conversions | accept: "That fix must pass the No silencing check in green-done.md." |
| Q5 | medium | the three run sentences | The source list sentence is too long and runs into the run constraints | accept with M3, L1 and L2: a shorter sentence ending in a period, `.claude/rules` named, then the run rules in their own sentence |
| Q6 | medium | loop-text.test.ts:100-103, 158-168 | The source-list regex is written twice | accept: one shared pattern checked over all three skills |
| Q7 | low | loop-text.test.ts:170-175, 453-455 | Tests that pin the absence of old wording | 170-175: decline, the plan requires that zero-count guard against the old narrow wording; 453-455: accept, same as L5 |
| Q8 | low | SKILL.md:355-356 and the run sentences | Lines past the wrap width | accept: re-wrap touched paragraphs |

## Round 1, reviewer 3: plugin-dev:skill-reviewer

Rating "Needs Improvement", nothing critical; 5 major, 7 minor.

| Id | Rating | Where | Finding | Disposition |
|----|--------|-------|---------|-------------|
| S-M1 | major | SKILL.md:315-317 | Ranking filters with done checks 2 to 5, so a candidate needing an assertion is applied and then stops on check 6 | decline for now: ROADMAP Phase 36 already carries "a candidate needing a cast, to see whether stopping it at step 8 (step 4 filters with checks 2 to 5 only) costs a green worth widening the filter for"; the eval decides |
| S-M2 | major | SKILL.md:88-89 | A named command (`nx lint`, `npm run lint`) cannot take file names | merged into M2: run the tool that command runs, with the project's config, on those files; for a read-only check that cannot be narrowed, run it as named and read only its findings in those files; never a whole-project write or fix mode |
| S-M3 | major | SKILL.md:96-98 | `prettier --check` shows no lines; no way to see write-mode changes without git diff | merged into M2: a diff mode that shows lines (`gofmt -d`, `black --diff`, `rustfmt --check`) is used when there is one; otherwise write mode on those files, then compare each with the copy read before the run and reverse changes to other lines |
| S-M4 | major | SKILL.md:91-94 | Rerun order and the meaning of "once"; a new finding; a fix that needs an added line | merged into M1: type check, then lint, then the formatter; one round of fixes, editing or adding only lines of the change; then the test runs and all three checks again; any finding on the change's lines after that round, or a new red, fails the step |
| S-M5 | major | SKILL.md:101-103 | `npx <tool>` can download a missing tool | merged into M2: confirm the tool is present first (dependency list, local bin folder, venv, toolchain); run a JavaScript tool with `npm exec --no -- <tool>` or from `node_modules/.bin`, never a form that can download it |
| S-m1 | minor | green-done.md:62-63 | Non-comment suppressions | duplicate of M4 |
| S-m2 | minor | three source lists | "its own skills", "rules" | duplicate of L2 and Q5: "`.claude/rules`, the files those point to, or the project's own skills" |
| S-m3 | minor | three source lists | No precedence | duplicate of L1 |
| S-m4 | minor | SKILL.md:87-88 | "the places the test command is" | accept: "found where the test command is found (the run paragraph above)" |
| S-m5 | minor | SKILL.md:94-95 | "reverse your own edits" vs the defined undo | duplicate of L3 |
| S-m6 | minor | green-done.md:50-51 | Lint-integrated formatter reports untouched lines | accept: a finding on a line the change did not touch is not the change's, whichever check reports it |
| S-m7 | minor | SKILL.md layout | Paragraph density, wrap width | duplicate of Q1 and Q8 |

## Round 1, reviewer 4: lars-review-agent-instructions writing lens (opus, medium, neutral brief)

0 major, 5 minor.

| Id | Rating | Where | Finding | Disposition |
|----|--------|-------|---------|-------------|
| W1 | minor | the three run sentences; SKILL.md:87-89 | "run as they give it" vs one plain command and narrowing to edited files; a docs `npm run format` reformats the tree | duplicate of M2 and M3 |
| W2 | minor | SKILL.md:315-316 | Step 4 filters with done checks 2 to 5, so a candidate needing a silencing comment or assertion is applied and then stops the step | accept, reversing the S-M1 decline (two reviewers, and check 6 can be judged on a candidate as written, so the filter only drops candidates that would surely stop): "done checks 2 to 6"; line 317's "2 to 4" fallback stays. Claude's ruling; the Phase 36 cast-candidate eval item is struck from ROADMAP |
| W3 | minor | green-done.md:62-63 | Rust attribute, C# pragma, a lint-config entry | duplicate of M4, with "config entry" added |
| W4 | minor | three source lists | "rules", "its own skills", unbounded "the files they point to" | duplicate of L2 and Q5; "a file one of those names for tests or checks" bounds the last |
| W5 | minor | SKILL.md:94-95 | The stop uses a third undo wording and gives no reason for "try no other candidate" | duplicate of L3, plus the reason: "(a second candidate meets the same project check)" |

## Round 1, reviewer 5: lars-review-agent-instructions behavior lens (opus, medium, neutral brief)

1 major, 2 minor. Security: tddux ships no `allowed-tools` grant and no hooks, so every Bash call stays under the
user's permission rules; the new sources add no capability the test command did not have.

| Id | Rating | Where | Finding | Disposition |
|----|--------|-------|---------|-------------|
| B1 | major | the three run sentences; SKILL.md:87-90 | "run as they give it" has no precedence over one plain command, nothing installed and the edited-files limit; a whole-tree script reformats untouched files (tddux-red's "narrowed to that one test" too) | duplicate of M2 and M3: the step's own limits win; a command that cannot be narrowed is built from the same tool instead; never a script that formats or fixes the whole project |
| B2 | minor | the three source lists | A command from README or CONTRIBUTING has no stated shape | accept with M3: the taken command is a single command that runs the tests or the check, with no install, download, pipe or chained command; a line holding more is not the project's command |
| B3 | minor | SKILL.md:100, stop list | No rule for a test red after the formatter's change | accept: that fails the step like a finding still there after the fix: undo the change and the formatter's edits, no GREEN line, stop naming the formatter, the line and the test; stop-list entry extended |

## Fix round 1 scope (35-02)

Oracle A2 with M1 and S-M4; M2 with S-M2, S-M3, S-M5 and B1; M3 with Q5, L1, L2, S-m2, W4 and B2; M4 with S-m1 and W3;
L3 with S-m5 and W5; L4; L5 with Q7 (second part); Q1; Q2 (aligned stop wording only); Q3; Q4; Q6; Q8 with S-m7;
S-m4; S-m6; W2 (filter checks 2 to 6); B3. Then its own review and the oracle round 2 on SKILL.md.

## Fix round 1 result

Pins and their red runs: 35-02-CYCLE-LOG.md, "Fix round 1" (cycles 33 to 48).

- Oracle A2: applied. After one round of fixes the test runs and all three checks run again, in order.
- M1: applied with A2 and S-M4. Type check, then lint, then the formatter; a finding left on the change's lines, a new
  one the round added, a test the round turned red, or a test red after the formatter's change fails the step.
- M2: applied. The script, target or config only picks the tool; lint and the formatter run as the installed binary
  on the edited production files only; no whole-project script or target, no write or fix mode on other files.
- M3: applied with Q5, L1, L2, S-m2, W4, B2. One source-list sentence in all three skills, then precedence, the
  taken command's form, and "this step's own run rules win".
- M4: applied with S-m1, W3. Check 6 fails anything that switches a check off, a comment, attribute, annotation,
  pragma or lint-config entry, with `#[allow(...)]`, `@SuppressWarnings` and `#pragma warning disable` added.
- L1: applied with M3. A command from the project's files or skills wins over one built from a script, target or config.
- L2: applied with M3. "`.claude/rules` files".
- L3: applied with S-m5, W5. The stop undoes the change, the fixes and the formatter's edits as the undo paragraph
  says, with the reason for trying no other candidate.
- L4: applied. README and CHANGELOG name the stop after a failed fix, the one-sentence skip of a named check with no
  installed tool, the silent skip of a check nothing names, and that nothing is installed.
- L5: applied with Q7 (second part). The step-8 sentence is counted at exactly 1, beside the zero count of the old wording.
- Q1: applied. The checks paragraph is three: run; findings, fix and stop; formatter.
- Q2: aligned stop wording only, as disposed. The stop-list entry names the check or formatter, the finding or test,
  and its file and line, as the paragraph's stop sentence does.
- Q3: applied. The formatter-scope rule stays only in done check 5; SKILL.md keeps the procedure and points to the
  No refactoring check.
- Q4: applied. "That fix must pass the No silencing check in green-done.md."
- Q5: applied with M3.
- Q6: applied. One shared pattern per test-command sentence, checked over all three skills.
- Q7: first part declined as disposed (the zero-count guard stays); second part applied with L5.
- Q8: applied with S-m7. The touched paragraphs, the stop list and step 8 are re-wrapped.
- S-M1: declined as disposed, then reversed by W2 (applied there).
- S-M2: applied with M2. A read-only check that cannot be narrowed runs as named; only its findings in the edited
  files are read.
- S-M3: applied with M2. A diff mode that shows lines is used when there is one; otherwise write mode on the edited
  files, compared with the copy read before, other lines reversed.
- S-M4: applied with M1.
- S-M5: applied with M2. The binary from `node_modules/.bin` or `npm exec --no -- <tool>`, never a form that can
  download it.
- S-m1: applied with M4.
- S-m2: applied with M3.
- S-m3: applied with L1.
- S-m4: applied. "found where the test command is found (the run paragraph above)".
- S-m5: applied with L3.
- S-m6: applied in SKILL.md, beside the line-attribution sentence: a finding on a line the change did not touch is not
  the change's, whichever check reports it.
- S-m7: applied with Q1 and Q8.
- W1: applied through M2 and M3.
- W2: applied. Step 4 filters with done checks 2 to 6; the "2 to 4" fallback stays. Striking the Phase 36
  cast-candidate eval item from ROADMAP is left to the orchestrator.
- W3: applied with M4.
- W4: applied with M3 ("a file one of those names for tests or checks").
- W5: applied with L3.
- B1: applied through M2 and M3.
- B2: applied with M3.
- B3: applied. A test red after the formatter's change fails the step; the stop-list entry is extended.

## Oracle (35-ORACLE-REVIEW.md)

SKILL.md paragraph blocked on A1 (settled by Lars, "3: OK") and A2 (= M1); green-done.md pass.

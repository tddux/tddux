# Plan 40-03 review gate, round 1

Reviewed: `git diff ee2397a1..c654bb75 -- plugins README.md tools`, 2026-12-30. Reviewers: D = the deep bug reviewer, Q =
the code-quality reviewer (both `thermos-experimental`), T = `plugin-dev:skill-reviewer` on the text. No blocker. Majors:
Q1, Q2, T1 to T4. The decisions below are Claude's (AFK run).

## Fix

| Id | Finding | Change |
|----|---------|--------|
| F1 | Q1, D7: the allow or refuse decision sits in `register.ts`, which no committed test or type-check covers | A pure `call-verdict.ts`: the verdict of a call (unchecked, passed, refused with its form), whether a finished Skill call starts a step, and whether a call is refused after a guard failure. Table-tested. Plus a small `register.test.ts` with a stand-in `on`, `$` and `next`: arm then refuse, pass when idle, both `.catch` branches, a denied Skill call, a typed command, the end of a turn |
| F2 | Q2: two names per event, and log verdicts that say `passed` when nothing was checked | `StepEvent` kinds take the engine's event names. `apply` and the verdicts `armed` and `disarmed` go. `verdict` is written for tool calls only: `unchecked`, `passed`, `refused`, `failed`. Every record keeps `armed`, and gains `pending` |
| F3 | Q5, T2, D nit 1: the guard-failed text is untrue and gives no next action | New text beside `refusalText`, tested with it: this command did not run because the guard failed while checking it; go on with the step without it; if the step cannot go on, stop and report that the guard failed |
| F4 | T1: the refusal fits only a model undoing its own edits | The refusal also says that nothing in the command ran, that only files the step created are deleted, that edits no longer in the conversation are reported, and that a command run for any other reason is left out and the step goes on. It still names no other git form |
| F5 | Q6: the failure path reads the step state after an await | Decide first, then log, then return |
| F6 | D6: an apostrophe in a PowerShell here-string hides a later undo | Fix in `shell-segments.ts`, test-first, for both here-string kinds |
| F7 | Q3, Q4, T4: the README check scrapes test source, and the list of misses is a dump of test labels | Miss rows move to `known-misses.ts`, each with the short phrase the README uses; the tests import it, and the regex and the count test go. False catches get the same check |
| F8 | T3, D4: when the guard is on and off | README: on from the moment a step skill loads until Claude finishes that reply, subagents included; off in every later reply until a step skill loads again, so answering a question from a stopped step starts a reply without the guard |
| F9 | T4, T minor 2, D4, D6: misses | README opens the list with `git checkout a.txt`, groups the rest, says the list is not complete, and adds: a script fed to a shell on standard input, a shell function, `find -exec` and `trap`, `node -e` that passes git's arguments as a list, a tool other than Bash and PowerShell, an agent that preloads a step skill, and a subagent's own subagents. Each one the classifier can be tested on gets a miss row |
| F10 | T minor 3 to 7, D1, D2, D5, D nit 3, Q7: README accuracy | Full `git checkout` forms; what to do when the developer wants the command; stash takes work out of the files and does not discard it; the common undo commands, not every undo; the failure case; a background agent and an undo in another repository are refused too; a typed step command that is dropped guards the next reply; a plugin reload turns the guard off; one line on `TDDUX_GUARD_LOG_DIR` |
| F11 | Q9 to Q12, D nit 5 | Formatting of `register.ts`; `isDoingSkill` is no longer exported and is named for starting a step; `refusalText` and `mayHoldGit` move below `findUndo` |

## Declined

- **D2, take the pending arm only when the turn's text holds the command marker.** The marker is text the engine does not
  document, so a change to it would turn the guard off without a sign. `command.run` is a typed event. The cost of
  keeping it is one guarded reply after a dropped command, which F10 documents.
- **D3, match turn ends by `turnId`.** No measurement or type shows the two orderings happen. Recorded as unverified; a
  headless probe cannot interrupt a turn.
- **D1, cover only agents started during the step.** Covering every subagent is the phase's decision (row W6). F10
  documents the effect on background agents.
- **D nit 4, `success: false` and a leading slash in a Skill call.** Neither was seen from the engine.

## Round 2: re-check of the fixes (c654bb75..f42fd2eb), 2026-12-30

A fresh deep reviewer: nothing blocks a merge. The decisions are Claude's. Every row marked Fix is fixed; 11 faults seeded
on scratch copies, the reviewer's surviving ones among them, are now each caught by a test. For R3 the rule is wider than
the reviewer's: an `@` opens a here-string unless a letter, digit, `_`, `.` or `-` stands before it, so `'a',@'` still
does.

| Id | Finding | Decision |
|----|---------|----------|
| R1 | Minor: `register.test.ts` raises no event with an `agentId`; with the id dropped from `turn.complete`, `turn.start` or the Skill hook, all tests still pass | Fix: three tests (a subagent's turn end leaves the main step on; a subagent's turn start takes no pending arm; a subagent's Skill call leaves the main loop unchecked) |
| R2 | Minor: the stand-in engine ignores the tool matcher and what `next` receives, and no test has a failing log write | Fix: the stand-in applies the matcher, asserts the input `next` gets, and one test rejects `fs.write` |
| R3 | Low, a regression of F6: in PowerShell a word that ends in `@` before a multi-line quote (`echo user@"`) is read as a here-string and hides the undo after it | Fix, test-first: only a word that is `@` or ends in `=@` opens one |
| R4 | Low, unconfirmed: a Skill call spelled `/tddux:tddux-green` starts no step | Stays declined (D nit 4) unless plan 40-06 sees that spelling in a session |
| R5 | Nit: two here-string behaviours have no test | Fix: the two rows the reviewer named (an emoji before the apostrophe; a quote at the start of a line without `@`) |
| R6 | Nit: only a Bash function written on one line is missed | Fix in `known-misses.ts` and the README |
| R7 | Nit: a denied or failed Skill call writes no log file | Fix in the README: "for most events it handles" |
| R8, R9 | Nits: two `hereString = false` lines do nothing; a space is missing in `type Quote =` | Fix |
| R10 | From the fixer: an apostrophe in a PowerShell block comment (`<# it's #>`) hides an undo after it | Fix: a miss row and a README phrase |

## Owed elsewhere

- **Phase 43 (step-skill text and re-measure):** T minor 1. The skills' "Never undo through git" rule names four commands
  while the guard covers more, and only `tddux-red` says what to do when the edits have left the conversation.
- **Plan 40-08:** Q8. `CLAUDE.md` still lists `hooks/` as out of scope and shows a skill-only layout.

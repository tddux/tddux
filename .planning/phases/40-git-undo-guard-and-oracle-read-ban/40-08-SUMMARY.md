---
phase: 40-git-undo-guard-and-oracle-read-ban
plan: 08
subsystem: infra
tags: [claude-code-mod, oracle, read-ban, agent-rules]

requires:
  - phase: 40-git-undo-guard-and-oracle-read-ban
    provides: the oracle-firewall mod and its passed probes (plans 40-04 and 40-07)
provides:
  - .claude/settings.json, which enables oracle-firewall@tddux-dev for every session in the repository
  - the AGENTS.md section "The book store is sealed by a guard"
affects: [42, 43]

key-files:
  created:
    - .claude/settings.json
  modified:
    - AGENTS.md
    - CLAUDE.md
    - README.md

key-decisions:
  - "A `!` command is an accepted miss of the ban (Claude's default)"
  - "A worktree session is guarded by the main checkout's copy of the mod (accepted)"

requirements-completed: [ORCL-02, ORCL-03]
completed: 2026-12-31
---

# Phase 40 Plan 08: Read ban live Summary

The oracle read ban is live in this repository: a shell call of the main conversation that names the store is refused,
and the `oracle` agent still reads it.

## Live results (2026-12-31)

| Check | Result |
|-------|--------|
| Main loop, Bash `true # .oracle` | refused: "oracle-firewall: this call did not run, because it names the sealed book store." |
| `oracle` agent, one question from an index path | answered in its own words; it opened the index and the chapter |
| `!` command typed by Lars, same text | ran, with the guard loaded |
| Session started in a merged worktree (Sonnet 5.6, 0.1186 USD) | refused; it loaded the main checkout's copy of the mod |
| A shell command that printed a plan naming the folder | output withheld, as designed |

## Lars's part, verbatim

- After `/reload-plugins`: "Reloaded: 29 plugins ... 13 hooks" (tool output). The live check still ran.
- After a restart: "Session resumed. Noting asked by Claude regarding tddux-dev or oracle-firewall". Claude reads
  "Noting" as "Nothing": no trust or install question appeared.
- The `!` command: he typed it, and its output was "(Bash completed with no output)". So the result is `ran`. He did not
  type the word.

## Task commits

1. Task 1, settings file and rules: d85b079f, with review fixes 3652e338, da7ca1df, 528bf8b2 and 336e4f62
2. Tasks 2 and 3: the commit that adds this file

## Deviations from the plan

- `/reload-plugins` was not enough. It did not register the marketplace `tddux-dev`, which the project settings had gained
  after the session started. A restart did.
- Lars typed a command that reads nothing instead of the planned listing (finding D4 of the review gate).
- One probe that the plan did not price: the worktree session, for finding B5. Estimate 0.10 USD, stop 0.15.

## Reviews

`40-08-REVIEW-GATE.md`: closed, with no blocker. The later line on `!` commands had its own review there.
`claude plugin validate .` passes; `identity.test.ts` and `guard-docs.test.ts` pass (56 tests).

## Open items

- A `!` command that names the store is a known miss. Accepted; books are added outside Claude Code.
- The output of a `!` command is not withheld either. Observed on 2026-12-31: Lars typed one that prints only the folder's
  name, and the name reached the conversation. The code explains it. In `register.ts` the refusal and the withholding both hang on the `tool.call` event. The refusal has no tool
  filter, and it refuses a call that names the store even when its own check fails, so Lars's command, which ran, raised
  no such event. The mod's other two events cover `@` mentions and their attachments only.
- Not tried: a second clone of the repository on the same machine.

---
phase: 38-guard-spike-and-oracle-study
plan: 02
subsystem: oracle-firewall
tags: [oracle, read-ban, mod, tool.call, study]

requires: []
provides:
  - "38-ORACLE-STUDY.md: both peer oracle setups from their committed files, 51 peer statements checked, and the read-ban guard choice for Phase 40"
affects: [phase-40, ORCL-02, ORCL-03]

actuals:
  tokens: 12700
  tasks: 2
  commits: 2
plan_head_before: 3ed799a30c8b3f0b22a615446624b2bc1a40cd07
plan_head_after: 0b621811c45755912cd5c2b732e13b9971fbdc1d

tech-stack:
  added: []
  patterns: []

key-files:
  created:
    - .planning/phases/38-guard-spike-and-oracle-study/38-ORACLE-STUDY.md
  modified: []

key-decisions:
  - "Read-ban guard recommendation for Phase 40: a tool.call mod in this repository's .claude/mods/, keyed on the caller's agent type, refusing any call naming .oracle unless oracle or oracle-reviewer makes it with Read or Glob; fails closed; no exempt paths at first; a scrub mod beside it; the decision in a pure module a command-hook twin can import"
  - "Shares a design with the git-undo guard: partly (same tool.call and pure-module shape; different home, state key, never-refuse set and fail direction)"

patterns-established: []

requirements-completed: [ORCL-01]

duration: about 35 min
completed: 2026-12-20
status: complete
---

# Phase 38 Plan 02: Oracle study Summary

**Nuenen and OOdour both guard their store with an agent-type-keyed `tool.call` mod that fails closed, plus a scrub
mod and a hand-back hook; the study recommends the same guard and scrub for this repository, with the hand-back check
later.**

## Performance

- Duration: about 35 minutes (first commit 13:26 UTC, second 13:33 UTC; reading began earlier, start time not logged)
- Tasks: 2 of 2
- Files created: 2 (the study record and this summary)

## Commits read

- Nuenen (`dijkstra-js`): `e343f56d35f85ebe4355cc3639d673bf6f58b64e` (newer than the 885dd03 seen at planning).
- OOdour (`lz-oop`): `548f83b4cbfab6051e4014df36cc6e29b7e0cb4e`.

## Files read per repository

All with `git -C <repo> show <sha>:<path>` for paths an `ls-files` listing printed; nothing under any `.oracle/`
folder was read, listed or searched.

- Nuenen, 21 files: `AGENTS.md` (firewall and rules sections), `references/oracle-firewall.md`, the three oracle
  agent files, `.claude/settings.json`, the mods marketplace, the guard mod's `plugin.json`, `hooks.json`,
  `register.ts`, `decide.ts`, `paths.ts`, the scrub mod's `register.ts` and `scrub.ts`, the hooks `oracle-guard.ts`,
  `oracle-hand-back.ts`, `hook-input.ts`, the heads of `tools/source-overlap.ts` and `tools/store-check.ts`, and name
  or target lines of `project.json` and `package.json`.
- OOdour, 14 files: `AGENTS.md` (firewall parts), `references/oracle-firewall.md` (enforcement and changing parts),
  the four agent files' heads (`oracle`, `oracle-reviewer`, `oracle-curator`, `eval-judge`), `.claude/settings.json`,
  the mods marketplace, the guard's `register.ts` and `decide.ts`, the scrub's `register.ts` and `scrub.ts`, and the
  hooks `oracle-guard.ts` and `oracle-hand-back.ts`. Files with the same blob id in both repositories were not read
  twice.
- This repository: `git ls-files .claude` and `tools`, the oracle agents' `tools:` lines, `.gitignore` lines 122-125,
  REQUIREMENTS.md lines 83-90, ROADMAP.md lines 430-459.

## Check results

- Task 1 gates: 3 sections, 4 subsections, 25 Nuenen claim rows, 21 `dijkstra-js@` source lines; no cited source
  under `.oracle/`; ASCII, home-path and email gates clean (rg exit 1 each).
- Task 2 gates: 7 sections, 8 subsections, 26 OOdour claim rows, 4 choice lines, 14 `lz-oop@` source lines; no cited
  source under `.oracle/`; ASCII, home-path and email gates clean on the record; each `.oracle/` mention read and found
  to be a rule, an exempt-path claim or a guard behaviour.
- Staged-diff email scan before each commit: no email-shaped token.
- Verdicts (measured with `rg -c` on the table): 48 confirmed, 2 differs (Nuenen 21: the guard's exemption is narrower than "any oracle agent"; OOdour 49:
  the scrub was added in the first guard commit, not after), 1 not in committed files (Nuenen 3: whether the repository
  is public).

The choice line: "a `tool.call` mod in this repository's `.claude/mods/`, keyed on the caller's agent type, that
refuses any tool call naming `.oracle` unless `oracle` or `oracle-reviewer` makes it with Read or Glob, fails closed,
and exempts nothing else at first; a scrub mod beside it; the decision in a pure module a command-hook twin can
import."

## Deviations from Plan

1. [Rule 3 - Blocking] The plan's `diff <(git show ...) <(git show ...)` comparison was refused by the worktree
   isolation check. Replaced by comparing `git ls-tree -r` blob ids at both commits and reading in full only the files
   whose ids differ. Recorded under Sources and method in the study.
2. The acceptance checks "`git -C <peer> status --porcelain` prints the same as before" did not hold, for a reason
   outside this plan: Nuenen gained seven modified files and OOdour two untracked `.scratch/` files during the study,
   from their own sessions. This plan ran only read-only git commands there (`ls-files`, `ls-tree`, `show`, `log`,
   `remote`, `rev-parse`, `status`). Recorded under Not checked in the study.
3. The per-plan commit ledger file could not be written into the git folder (the worktree isolation check refuses
   paths outside the worktree); the base `3ed799a3` from the brief is used as `plan_head_before`. `commits: 2` is
   measured with `git rev-list --count 3ed799a3..HEAD` before this summary's own commit.

## Known Stubs

None.

## Self-Check: PASSED

- `.planning/phases/38-guard-spike-and-oracle-study/38-ORACLE-STUDY.md` exists.
- Commits `5d70c7bb` and `0b621811` are ancestors of HEAD.

---
phase: 40-git-undo-guard-and-oracle-read-ban
plan: 06
subsystem: guards
tags: [git-undo-guard, probes, slim-claude-p]

requires:
  - phase: 40-03
    provides: the git-undo guard with its review gate closed
provides:
  - 40-GIT-UNDO-PROBES.md, with a verdict per rule and the idle overhead
affects: [40-08]

requirements-completed: []
---

# Plan 40-06: git-undo probes

**In nine real sessions the guard refused every undo inside a step and none outside one. One rule, G6, is shown by the
guard's log only.**

- In a step: `git checkout --`, `git restore`, `git stash`, `git reset --hard`, `git clean -fd` and
  `git switch --discard-changes` were refused, and the files kept their hashes.
- Outside a step (the next turn, a coach turn, after `/clear`, a resumed and a continued session): unchecked.
- Installed at user scope, it loads and stays idle, with no trust question. The install command shows a hook warning.
- Idle overhead: median 92.5 ms a `git status` call with the mod against 77 ms without, one session each. A command that
  passes its timeout still moves to the background.
- Cost: 1.1187 USD of the 1.50 USD stop. Session ids, models and evidence are in `40-GIT-UNDO-PROBES.md`.

## Deviations

1. `C:/tmp` stands for the plan's `D:/tmp`, and the current Sonnet (5.6) for Sonnet 5.5.
2. The runner shares `harness.ts` with set 2 (plan 40-07).
3. `rg` is not installed, so the searches of the plan's checks ran with the Grep tool.
4. G6's edit failed before the run, so its hash proves nothing. It was not run again.
5. The machine's load was not sampled before the G8 pair, because that call was denied.

## Not checked

The fixes of plan 40-05 (550e96c9) in a real session: the probes ran on the copy of cd14c4ab. The guard's own tests
cover the fixes.

## Self-Check: PASSED

The readout with the ledger exits 0, no marketplace named `guard-40` is left, and the lock is released.

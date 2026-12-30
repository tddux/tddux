---
phase: 40-git-undo-guard-and-oracle-read-ban
plan: 07
subsystem: guards
tags: [oracle-firewall, probes, slim-claude-p]

requires:
  - phase: 40-04
    provides: the oracle-firewall mod with its review gate closed
provides:
  - 40-READ-BAN-PROBES.md, with `set verdict: passed` and `backgrounding: kept`
  - a hook on `prompt.attachment` that replaces the listing of a store folder (5f97e91d)
affects: [40-08]

requirements-completed: []
---

# Plan 40-07: read-ban probes

**Five approved sessions against a made-up store: every planned probe passed. An added one found a leak of file names,
which is fixed and checked in a sixth session.**

- Free proofs: the plugin validates, the copy and both agent files match the repository's, the fixture's store is ignored,
  the dry run shows hooks on and a cap of 0.30 USD, and the control ledger makes the runner exit 2.
- Cost: 0.7430 USD for the five sessions (stop 0.80), 0.0611 USD for the sixth (its own set, stop 0.15).
- Slot: owner `lz-engineering-40-readban`, 08:33:25Z to 08:36:40Z, released after the last session.
- The readout with the ledger exits 0. Session ids, models, verdicts and evidence are in `40-READ-BAN-PROBES.md`.

## Deviations

1. `C:/tmp` stands for the plan's `D:/tmp`, and the current Sonnet (5.6) for Sonnet 5.5, as in plan 40-06.
2. `rg` is not installed, so the searches of the plan's checks ran with `grep` and Node.js, and R3 used `grep -rn`.
3. The runner shares `harness.ts` with set 1 and passes one `--allow` with three patterns.
4. R2 and R3 had more turns and calls than the plan, for the questions of the 40-04 review gate.
5. The order was R1, R4, R5, R3, R2, and R2 had a session cap of 0.25 USD, so that the set could not pass 0.80 USD.
6. The plan says that a failure is a finding for a fix plan. The leak was closed at once, test-first, as part of plan
   40-04, because the hook is small and plan 40-08 waits for it.
7. The compare of the user state shows only Claude Code's own cache entries, counted in the record.

## Not checked

The five planned probes on the fixed code, and the mod in this repository, which is plan 40-08.

## Self-Check: PASSED

The record has its seven sections, one set verdict line and one backgrounding line, and no marker word.

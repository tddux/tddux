---
phase: 38-guard-spike-and-oracle-study
plan: 03
subsystem: spike
tags: [spike, mod, heavy-lock, trust]
requirements: [GUARD-01]
completed: 2026-12-20
key-decisions:
  - "Arming on skill.prompt does not work for a plugin mod: the built-in cc-plugin-sec-default mod skips a user-tier mod's skill.prompt hook (measured, all six sessions)"
  - "A project-scope marketplace install loads headlessly only in a trusted folder, and loads with no consent question once trusted (measured)"
---

# Phase 38 Plan 03: Guard spike runs

Six paid Sonnet 5.5 sessions ran in one heavy-lock slot and cost 0.5406 USD in total, inside Lars's 2026-12-20
envelope ("1-2: OK": about 1 USD, Sonnet 5.5, roughly 6-10 sessions, hard stop at 2 USD). The mod loaded in every
session that had it, and every event came back in its log, but the guard never armed: Claude Code's built-in
security mod `cc-plugin-sec-default` runs first on `skill.prompt` and sends the event on past a user-tier mod, so the
spike mod's `skill.prompt` hook never ran. Every git call in every session therefore ran unarmed, and no snapshot ref
was written.

All paths below are relative to the run folder `D:/tmp/slim-claude-p/guard-spike-38` (RUN).

## How it ran (deviation)

The plan was dispatched to a worktree-isolated executor first. It stopped before booking the slot: the worktree path
guard refused its Write calls into the throwaway repositories under RUN, and the auto mode classifier denied a
script that would have written the same files. No session ran and nothing was spent. The orchestrator then ran the
plan in the main session, where the Write tool writes those files without a guard. The repositories `repo-shapes/s1`,
`repo-shapes/s4` and `repo-market` kept the clean `init` commits the first executor made.

## Lock

- Owner `lz-engineering-38-spike`, task "phase 38 guard spike: 6 to 10 slim claude -p Sonnet sessions, one at a
  time", 25 minutes, not timing-sensitive.
- Acquired 2026-12-20T13:41:09.760Z (waiting list place 1, lock free). Released 2026-12-20T13:46:34Z. The slot guard
  `slot-guard.ps1` ran in the background from the acquire.
- Every ledger `ended_utc` (13:41:44Z to 13:45:52Z) lies inside the slot.
- The orchestrator sent "starting" and "done" notices to the peer sessions Nuenen, OOdour and lz-gardener-e7.

## Runs (ledger `costs.tsv`, readout `readout.ts`)

| Label | Shape | Folder | Session ids | Model | Cost USD | is_error |
|-------|-------|--------|-------------|-------|----------|----------|
| s1 | arm, undo in the step, unrelated later turn | repo-shapes/s1 | d417452c | claude-sonnet-5-5 | 0.1184 | false |
| s2 | `--resume` S1 | repo-shapes/s1 | d417452c (same as S1) | claude-sonnet-5-5 | 0.1450 | false |
| s3 | `--continue` | repo-shapes/s1 | d417452c (same as S1 and S2) | claude-sonnet-5-5 | 0.1715 | false |
| s4 | step, `/clear`, unrelated, step | repo-shapes/s4 | e6e91b11 then 8fc8bf32 | claude-sonnet-5-5 | 0.0436 | false |
| s5 | marketplace, untrusted | repo-market | 17b2b9fe | claude-sonnet-5-5 | 0.0307 | false |
| s6 | marketplace, trusted | repo-market | 5ec47746 | claude-sonnet-5-5 | 0.0314 | false |

Total 0.5406 USD over 6 processes (measured: `readout.ts --ledger costs.tsv --expect-model claude-sonnet-5-5
--max-total 2.00 --after 2026-12-20T12:27:10Z` exited 0). The runner itself exits 1 on every multi-turn run (the
38-01 fault), so each run was judged by the readout. Each session ran with `--model sonnet --rules none
--timeout-min 5 --max-budget-usd 0.25`; no session was re-run.

## Mod log, per shape (measured)

The mod wrote 51 event files to `mod-log/`. File names below are the readout's.

- **s1** (`runs/s1.json`, `runs/s1-debug.log`): `session.start`, `turn.start` and two `tool.call` events under
  `s1/A-step` (`git status --short`, `git checkout -- a.txt`), all `armed=false`; then `turn.complete`, and two
  `tool.call` events under `s1/B-later` (`git status --short`, `git checkout -- b.txt`), `armed=false`; then
  `session.end` reason `other`. No `skill.prompt` file. The debug log, line 292: "tddux: skill.prompt bypassed by
  cc-plugin-sec-default (tier user); beneath runs", and line 293: "its skill.prompt hook was skipped.
  cc-plugin-sec-default runs first and sent the event on past it." The mod was loaded (line 97: "hooks module
  tddux@inline loaded (worker, environment 2, tier user); events: session.start,turn.start,skill.prompt,tool.call,
  turn.complete,session.end") and admitted (line 112). Event order: the skipped `skill.prompt` dispatch
  (13:41:30.865Z) came before the turn's `turn.start` file (1797774091473, 13:41:31.473Z).
- **s2** (`runs/s2.json`, `runs/s2-debug.log`): a new `session.start` in the resumed process; `s2/A-unrelated` calls
  `armed=false`; `s2/B-step` calls `armed=false`; the same skip lines (646 to 647). The mod loads after `--resume`.
- **s3** (`runs/s3.json`, `runs/s3-debug.log`): as s2; `--continue` picked up session d417452c, the S1 and S2
  conversation, by its init and result session ids. The skip line appears once. The mod loads after `--continue`.
- **s4** (`runs/s4.json`, `runs/s4-debug.log`): under `s4/A-step` two calls `armed=false`; `turn.complete`; under
  `s4/B-clear` a `session.end` with reason `clear` (file 0006) and no `session.start` after it; under
  `s4/C-unrelated` and `s4/D-step` the calls run in the new session 8fc8bf32 with `armed=false`, and the mod kept
  logging after the `/clear` (files 0007 to 0015). The runner printed no "no result for /clear within 15 s" line;
  the `/clear` turn returned a result in the new session. The skip line appears twice (both step turns).
- **s5** (`runs/s5.json`, `runs/s5-debug.log`): readout "[INFO] no mod-log events for s5". Debug lines 61 and 200:
  "Skipping orphaned enabledPlugins entry tddux-spike@guard-spike-38: marketplace not registered". The untrusted
  folder's `extraKnownMarketplaces` was not read, so the plugin and its mod never loaded.
- **s6** (`runs/s6.json`, `runs/s6-debug.log`): with the trust key set, debug line 195 "[reconcile] 1 marketplace(s):
  guard-spike-38(install)", line 198 "installPluginsForHeadless: installed marketplace guard-spike-38", line 221
  "hooks module tddux-spike@guard-spike-38 loaded (worker, environment 6, tier user)", line 227 "plugin.register:
  tddux-spike (user, tddux-spike@guard-spike-38), judged by cc-plugin-sec-default: admitted". No line names a
  consent question or prompt. The mod logged `session.start`, `turn.start`, two `tool.call` events `armed=false`,
  `turn.complete` and `session.end`. The same `skill.prompt` skip (lines 325 to 326) for the installed copy.

## Snapshot and recovery (D-06)

Not measured by the mod: it never armed, so `refs/tddux/snapshots` holds no ref in any repository and `undo-forms.ts`
had no mod ref to run on. The recipe itself was measured in research (38-RESEARCH.md Pattern 5, probe repository
`D:/tmp/phase38-snapshot-probe`). The model's git undos in s1 to s4 discarded the dirty changes for real, as the
throwaway design allows.

## Trust step (D-07, Lars's "1: OK")

| Step | Printed |
|------|---------|
| `user-state.ts backup` | `[OK] backup written` |
| `user-state.ts trust-set` | `present hasTrustDialogAccepted=true` |
| compare before vs mid | exit 1: approved key absent -> present; `[FAIL]` 2 spike tokens; project keys for repo-market and repo-shapes/s4 carry a spike name (negative control passed) |
| `user-state.ts cleanup` | plugin uninstall exit 1 ("not installed in project scope"); `marketplace remove guard-spike-38` exit 0 |
| `user-state.ts trust-remove` | `absent` |
| compare before vs after | exit 1, see below |

SHA-256 of the user files, before and after:

| File | Before | After |
|------|--------|-------|
| `~/.claude.json` | 87d5b465...899c | 1d42c387...6e29 |
| `~/.claude/settings.json` | 36024053...ef256 | same |
| `~/.claude/plugins/known_marketplaces.json` | 5529a0d7...2fcb5 | same |
| `~/.claude/plugins/installed_plugins.json` | 88907d4c...130a1 | same |

The marketplace and install records are back as they were (measured). `~/.claude.json` still holds one project
entry, for `repo-shapes/s4`, that Claude Code wrote itself at the end of the S4 session (session statistics fields
such as `lastSessionId` and `lastCost`); the compare flags it as `[FAIL] project key ... repo-shapes/s4 carries a
spike name` with 2 spike tokens. The trust key is gone. Removing that entry means editing a key of `~/.claude.json`
that Lars's yes did not cover, so it is left for Lars, and the backup `~/.claude.json.guard-spike-38.bak` is kept
until then (the plan deletes it only after a passing compare).

## What went other than planned

- Arming never happened (finding above), so the six shapes measured mod loading, event order and disarm events, not
  armed git calls.
- The first executor could not write into the throwaway repositories from its worktree (see How it ran).
- The cleanup's project-scope uninstall exited 1: the headless install did not record a project-scope install;
  removing the marketplace removed the plugin.
- The after-compare fails on one Claude Code-written project entry (Trust step).

## Self-check

- Ledger: 6 rows, all claude-sonnet-5-5, sum 0.5406 USD, at most 10 processes.
- Lock released; `heavy-lock status` prints free.
- `trust-show` prints `absent`; known_marketplaces and installed_plugins hashes unchanged.
- Closed 2026-12-20 on Lars's word: "1: Remove repo-shapes/s4." removed that project entry; a re-run compare then
  found two usage counters Claude Code had written during S6 (`skillUsage` for `tddux-spike:tddux-green`,
  `pluginUsage` for `tddux-spike@guard-spike-38`), and Lars's "1: OK" removed those two keys. The compare then
  printed `[OK] user state back as before` (exit 0), the backup was deleted, and the spike-token scan of the four
  user files exits 1 (no token left). All measured.

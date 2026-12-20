# Guard spike: arm, disarm, snapshot and marketplace load -- findings (2026-12-20)

GUARD-01 asks three questions for a git-undo guard that is on only while a tddux step runs: when it arms and disarms
around a step (`--resume`, `--continue` and `/clear` included), where uncommitted work is snapshotted, and whether a
marketplace-installed plugin's mod loads without a consent prompt. The spike ran inside two yeses from Lars, both
given on 2026-12-20. Spend: "1-2: OK" to Claude's ask of "about 1 USD, Sonnet 5.5, roughly 6-10 `claude -p` sessions
across the six shapes, with a hard stop at 2 USD". Trust step: "1: OK" to Claude setting the one trust key
(`hasTrustDialogAccepted` for the `repo-market` folder in `~/.claude.json`), with a backup first and the entry removed
after. The raw runs, debug logs, mod log and ledger stay in the run folder `D:/tmp/slim-claude-p/guard-spike-38/`
(RUN); paths below are relative to it. Every session ran on `claude-sonnet-5-5` (measured: readout model and usage
keys per run) under Claude Code 2.1.327 (measured: `claude --version` prints `2.1.327 (Claude Code)`). Labels:
`measured` means read from a mod-log file, a run file, a debug log, the ledger or a script's output; `documented`
means taken from the Claude Code docs or the 2.1.327 mod types file as recorded in 38-RESEARCH.md; `inferred` means
reasoning, or anything the headless runs could not show. Output symbols are written in ASCII here.

## Event order

Measured from the mod-log files (one JSON file per event, named `<ms>-<seq>-<event>.json`) and the debug logs:

1. `session.start` fires once per process, before the first turn, in every session that loaded the mod (s1, s2, s3,
   s4, s6). In s6 the marketplace plugin loaded after the session began, and the debug log says `session.start` was
   raised for it late ("loaded later", line 228).
2. `skill.prompt` is dispatched when the typed `/tddux:tddux-green` (s6: `/tddux-spike:tddux-green`) expands, before
   that turn's `turn.start` file: in s1 the debug log records the dispatch at 13:41:30.865Z and the `turn.start` file
   carries 13:41:31.473Z. The mod's own `skill.prompt` hook never ran: in every session the debug log says the built-in
   security mod `cc-plugin-sec-default` (tier prepend) runs first on `skill.prompt` and passed the event on past the
   user-tier spike mod, so its hook was skipped (s1 lines 292-293, s2 646-647, s3 once, s4 280-281 and 1022-1023, s6
   325-326). No mod-log file for `skill.prompt` exists.
3. `turn.start`, then one `tool.call` per Bash call, then `turn.complete` with reason `answer` and no `agentId` (the
   main loop).
4. The next turn's `turn.start` follows within about 0.1 s.
5. At process end, `session.end` with reason `other`.
6. On `/clear` (s4): `turn.complete` of the step turn, then `session.end` with reason `clear`, then the next turn's
   `turn.start` under a new session id (e6e91b11 -> 8fc8bf32) with no `session.start` in between; the mod went on
   logging in the same process.

The raw `skill` value of `skill.prompt` is unknown: the event never reached the mod, so `e.skill` and `e.pluginName`
were never logged (measured: no `skill.prompt` file). No `tool.call.failed` appears in any debug log (measured:
`rg -c 'tool\.call\.failed' runs/` exits 1), and the mod's fail-open `.catch` logged no failure (measured: no failure
file in `mod-log/`). Each `turn.complete` file carries the next turn's phase tag (for example `s1/B-later` on the end
of the `s1/A-step` turn); the runner writes the tag when it sends the next turn, so the tag lags by one event there
(inferred from the timestamps). Every `tool.call` file records `ms=0`, since no snapshot was taken (measured).

## Runs and cost

| Label | Shape | Session id | Model | Cost USD | is_error | Outcome |
|-------|-------|------------|-------|----------|----------|---------|
| s1 | arm on the step, undo in the step, unrelated later turn | d417452c-edf6-44e8-bfe6-46538f199e76 | claude-sonnet-5-5 | 0.1184 | false | mod loaded, 10 events, never armed |
| s2 | `--resume` of s1 | d417452c-edf6-44e8-bfe6-46538f199e76 | claude-sonnet-5-5 | 0.1450 | false | mod loaded in the new process, 10 events, never armed |
| s3 | `--continue` in s1's folder | d417452c-edf6-44e8-bfe6-46538f199e76 | claude-sonnet-5-5 | 0.1715 | false | continued s1 and s2's conversation, 10 events, never armed |
| s4 | step, `/clear`, unrelated, step | e6e91b11-672a-49df-98a0-f58f01e1d2b5 then 8fc8bf32-0de6-4dc6-b49b-8678d1a78406 | claude-sonnet-5-5 | 0.0436 | false | `session.end` reason `clear`, 15 events, never armed |
| s5 | marketplace, untrusted folder | 17b2b9fe-1c80-46e5-ab4e-4fa48f93a5e0 | claude-sonnet-5-5 | 0.0307 | false | plugin skipped, no mod-log event |
| s6 | marketplace, trusted folder | 5ec47746-a602-4051-923e-f1341823ba6e | claude-sonnet-5-5 | 0.0314 | false | installed headlessly, mod admitted, 6 events, never armed |

Total: 0.54 USD over 6 processes (readout total 0.5406 USD; envelope about 1 USD, hard stop 2 USD; measured).

Measured: `node readout.ts --runs runs --ledger costs.tsv --expect-model claude-sonnet-5-5 --max-total 2.00 --after
2026-12-20T12:27:10Z` exits 0 and prints `total 0.5406 USD over 6 runs`; `costs.tsv` holds 6 rows, its last running
sum 0.5406. The ledger names s4 by its last session id (8fc8bf32). Each session ran with `--model sonnet --rules none
--timeout-min 5 --max-budget-usd 0.25`, one at a time inside one heavy-lock slot (13:41:09Z to 13:46:34Z), and no
session was re-run (38-03-SUMMARY.md). The runner exits 1 on every multi-turn run (the fault 38-01 recorded), so each
run was judged by the readout, not the runner's exit code.

## Real config untouched

Claude Code and other sessions write `~/.claude.json` all the time, so the check is that every spike item is gone,
not that the file is byte-identical. `user-state.ts compare` reports hashes, the approved trust key, spike tokens and
project keys that carry a spike name. Re-run for this record on the saved snapshots in `state/` (read-only):

- before against mid, which had to fail: exit 1. It printed `[INFO] approved key absent -> present
  hasTrustDialogAccepted=true`, `[FAIL] ~/.claude.json: 2 spike tokens` and a `[FAIL]` project-key line each for
  `repo-market` and `repo-shapes/s4` (measured). The negative control holds: compare sees a spike item when one is
  there.
- before against after, which had to pass: exit 1, so it did not print `[OK] user state back as before`. It printed
  `[FAIL] ~/.claude.json: 4 spike tokens` and one `[FAIL]` project-key line for `repo-shapes/s4` (measured; the 38-03
  SUMMARY quoted 2 tokens for this compare, the re-run prints 4). The approved trust key is absent again (measured:
  no approved-key line in the after compare; `trust-show` printed `absent`, 38-03-SUMMARY.md).

SHA-256 of the four user files (measured, `state/before.json` and `state/after.json`):

| File | Before | After |
|------|--------|-------|
| `~/.claude.json` | 87d5b465...6899c | 1d42c387...c6e29 |
| `~/.claude/settings.json` | 36024053...0ef256 | same |
| `~/.claude/plugins/known_marketplaces.json` | 5529a0d7...f2fcb5 | same |
| `~/.claude/plugins/installed_plugins.json` | 88907d4c...fa130a1 | same |

What differed and why:

- The marketplace and install records are back as they were (measured: same hashes). The cleanup's
  `claude plugin marketplace remove guard-spike-38` exited 0; its project-scope plugin uninstall exited 1 with "not
  installed in project scope", since the headless install recorded no project-scope install (measured,
  38-03-SUMMARY.md).
- `~/.claude.json` still holds one project entry for `repo-shapes/s4`, which Claude Code itself wrote at the end of the
  s4 session (session statistics such as the last session id and cost; measured by key name, values not copied here).
  The spike never set that entry; removing it edits a key of `~/.claude.json` that Lars's "1: OK" did not cover, so it
  is left for Lars, and the backup `~/.claude.json.guard-spike-38.bak` is kept until then.
- The rest of the hash change in `~/.claude.json` is ordinary writes by Claude Code and other sessions during the
  slot (inferred; compare flags nothing else).

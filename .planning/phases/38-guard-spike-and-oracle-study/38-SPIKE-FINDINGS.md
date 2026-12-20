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

The main outcome is not the one the plan expected: the guard never armed in any session, so the spike measured where
the arm and disarm events fire, not a guard switching on and off.

## Q1 Arm and disarm per shape -- measured

| # | Shape | Run and turn | Git calls and armed state | Expected | Mod-log files | Label |
|---|-------|--------------|---------------------------|----------|---------------|-------|
| 1 | Arm on the skill prompt | s1/A-step (typed `/tddux:tddux-green`) | no arm: no `skill.prompt` event reached the mod; the turn's events all carry `armed=false` | a `skill.prompt` file with `pluginName` `tddux`, then `armed=true` | mod-log/1797774090487-0001-session.start.json, mod-log/1797774091473-0002-turn.start.json (no `skill.prompt` file between or after them); runs/s1-debug.log lines 292-293 name the skip | measured |
| 2 | A git undo during the step | s1/A-step | `git status --short` armed=false; `git checkout -- a.txt` armed=false; ms=0, no ref written | both calls armed, a snapshot ref written before the undo | mod-log/1797774092838-0003-tool.call.json, mod-log/1797774096156-0004-tool.call.json | measured |
| 3 | An unrelated git call in a later turn | s1/B-later | `turn.complete` reason `answer`, no `agentId`, ended turn A; then `git status --short` armed=false and `git checkout -- b.txt` armed=false, no ref | disarmed after turn A; both calls `armed=false`, no snapshot | mod-log/1797774099783-0005-turn.complete.json, mod-log/1797774100996-0007-tool.call.json, mod-log/1797774102573-0008-tool.call.json | measured |
| 4 | After `--resume` | s2/A-unrelated, s2/B-step (`--resume` of s1, new process) | new `session.start`; A: `git status --short`, `git checkout -- b.txt` armed=false; B (step): `git status --short`, `git checkout -- a.txt` armed=false | A unarmed; B re-arms on the step | mod-log/1797774173698-0001-session.start.json, mod-log/1797774175392-0003-tool.call.json, mod-log/1797774184436-0007-tool.call.json, mod-log/1797774186202-0008-tool.call.json | measured |
| 5 | After `--continue` | s3/A-unrelated, s3/B-step (`--continue` in s1's folder, session d417452c by runs/s3.json) | new `session.start`; A: two calls armed=false; B (step): `git status --short`, `git checkout -- a.txt` armed=false | as row 4, continuing s1 and s2's conversation | mod-log/1797774220703-0001-session.start.json, mod-log/1797774222464-0003-tool.call.json, mod-log/1797774232030-0007-tool.call.json, mod-log/1797774233824-0008-tool.call.json | measured |
| 6 | After `/clear` | s4/A-step, s4/B-clear, s4/C-unrelated, s4/D-step | A (step): two calls armed=false; `/clear`: `session.end` reason `clear`, no `session.start` after it; C: `git status --short`, `git checkout -- b.txt` armed=false under the new session 8fc8bf32; D (step): two calls armed=false | `session.end` reason `clear`, no `session.start`, C unarmed; D re-arms | mod-log/1797774265260-0004-tool.call.json, mod-log/1797774269195-0006-session.end.json, mod-log/1797774269353-0007-turn.start.json, mod-log/1797774272314-0009-tool.call.json, mod-log/1797774278550-0013-tool.call.json | measured |

Verdict (measured): arming a plugin mod on `skill.prompt` does not work on Claude Code 2.1.327. In all five sessions
that loaded the mod, through `--plugin-dir` (s1 to s4) and through a marketplace install (s6), the debug log says the
built-in `cc-plugin-sec-default` runs first on `skill.prompt` and passed the event on past the user-tier mod, so the
mod's `skill.prompt` hook was skipped and every git call ran unarmed, inside a step or not. No row's armed state
rests on a model's report; each is read from the cited files. What the six shapes did measure: the mod loads again in
the new process after `--resume` and after `--continue` and gets its own `session.start`; `--continue` picked up the
right conversation; `/clear` reaches the engine as a command headless (a `session.end` with reason `clear`, not
text sent to the model); no `session.start` follows a `/clear`, and the mod keeps running and logging in the same
process under the new session id (files 0007 to 0015 of s4); and the main loop's `turn.complete` carries no
`agentId`, so a main-loop disarm can tell itself apart from a subagent's end.

On D-01 (GUARD-03), the measured answer is that every git call outside a step ran unarmed, as the design wants; but
every call inside a step ran unarmed too, so these runs do not show that the design leaves git work outside a step
unchecked while it guards the step itself. That the main-loop `turn.complete` and the `session.end` events (reasons
`other` and `clear`) would clear a flag set at the step's start is inferred from where they fired, not measured on an
armed flag.

## Q2 Snapshot path -- inferred

Snapshot path: `refs/tddux/snapshots/<ms>-<seq>`, a commit built from a temporary `GIT_INDEX_FILE` with
`git add -A`, `write-tree`, `commit-tree` (explicit identity) and `update-ref`; this is the design in the spike mod and
the research probe. The mod never armed, so it wrote no ref: `git for-each-ref refs/tddux` prints nothing in
`repo-shapes/s1`, `repo-shapes/s4` and `repo-market` (measured), and every `tool.call` file records `ms=0`. The
model's `git checkout --` undos in s1 to s4 discarded the dirty changes for real, with nothing to recover them from
(measured from the tool calls; the throwaway repositories allow it).

The rows below are therefore not measured by the mod. They come from `undo-forms.ts --selftest` on its own fixture
repository (38-01-SUMMARY.md) and the research probe in `D:/tmp/phase38-snapshot-probe` (38-RESEARCH.md Pattern 5),
both script outputs.

| Form | Lost | Recovered | Label |
|------|------|-----------|-------|
| `git restore` | tracked edits (`a.txt`, `b.txt` in the selftest, `git restore -- .`) | yes, from the selftest's snapshot ref; no mod ref existed | measured in the selftest and probe, not by the mod |
| `git checkout --` | tracked edits (`a.txt`, `b.txt`, `git checkout -- .`) | yes, from the selftest's snapshot ref; in s1 to s4 the same form ran unarmed and nothing was recovered | measured in the selftest and probe, not by the mod |
| `git reset --hard` | tracked and staged edits (`a.txt`, `b.txt`) | yes, but a staged change comes back unstaged (probe) | measured in the selftest and probe, not by the mod |
| `git clean -fd` | the untracked file (`u.txt`) | yes, untracked files are in the snapshot | measured in the selftest and probe, not by the mod |

Restore command: `git restore --source=<ref> --worktree -- .` (measured in the selftest and probe; it also removes a
file the snapshot lacks).

Limits (measured in the research probe unless marked): the split between staged and unstaged content is not kept;
ignored files are not in the snapshot, so `git clean -fdx` loses them (directly implied by the probe output); the
working tree and the real index are left as they were by taking the snapshot. Timing: the spike has no mod timing
(no snapshot was taken); the probe took about 0.37 s in a four-file repository, indicative only, since no timing slot
was booked and large repositories are unmeasured. The `git stash create` fallback was not needed: the primary recipe
worked in the probe and the selftest, and the probe measured that `git stash create` drops untracked files. The
heading is `inferred` because whether the mod can take the snapshot inside its `tool.call` hook before the command
runs, in a real session, was never exercised.

## Q3 Marketplace mod load and consent -- measured

Untrusted (s5, `repo-market`, project-scope directory marketplace declared in its `.claude/settings.json`): the mod
did not load. The readout prints `[INFO] no mod-log events for s5`; stderr in `runs/s5.json` is empty; the debug log
(`runs/s5-debug.log` lines 61 and 200) says the `enabledPlugins` entry `tddux-spike@guard-spike-38` was skipped as
orphaned because its marketplace was not registered, which fits the documented rule that a folder never trusted does
not use the repository's `extraKnownMarketplaces` under `claude -p` (measured; the rule documented, 38-RESEARCH.md
Pitfall 1). No line names trust or consent: the refusal is silent apart from that debug line.

Trusted (s6, the same folder after `user-state.ts trust-set`): the marketplace was reconciled and installed
headlessly (`runs/s6-debug.log` line 195 lists `guard-spike-38` for install, line 198 reports the headless install),
the hooks module `tddux-spike@guard-spike-38` loaded at tier user (line 221), and `cc-plugin-sec-default` admitted it
(line 227). No line in the debug log names a consent question or a prompt, and the session ran to its result with
`is_error` false (measured). The mod logged `session.start`, `turn.start`, two `tool.call` events `armed=false`,
`turn.complete` and `session.end` (`mod-log/1797774343369-0001-session.start.json` to
`mod-log/1797774352273-0006-session.end.json`), with the same `skill.prompt` skip as in Q1 (lines 325-326).

Scope measured: project (a directory marketplace in the run folder's `.claude/settings.json`, headless `claude -p`).

Inferred, not measured: a user-scope install (the trust gate is documented for project-scope plugins only, so a
user-scope mod is expected to load without it); and the interactive screen, where a person sees the trust dialog and
possibly an install warning, which a headless run cannot show. The verdict is that once the folder is trusted, a
marketplace-installed mod loads and is admitted with no consent question in a headless session.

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
- Resolved later the same day (measured, 38-03-SUMMARY.md, commit b8d0804b): on Lars's word the `repo-shapes/s4`
  project entry and two usage counters Claude Code wrote during S6 (`skillUsage`, `pluginUsage`) were removed; the
  compare of `state/before.json` against a new `state/after.json` then printed `[OK] user state back as before`
  (exit 0), the backup was deleted, and a spike-token scan of the four user files finds none. The after hashes in
  the table below are from the earlier compare.

## Arm signal for Phase 40 (documented, not run)

The 2.1.327 mod types file (`types/claude-code.d.ts` in the run folder) documents two events a user-tier mod can
use where `skill.prompt` failed:

- `turn.start` carries `text`, "the user's text as the turn proceeds with it", and no `agentId` on the main loop.
  A typed `/tddux:tddux-green` would arrive there. The spike mod received `turn.start` in every session (measured),
  but did not log its text, so whether the slash command's raw text reaches it is not measured.
- `tool.call` sees every tool call before it runs (measured in every session); a step the model starts through the
  Skill tool would appear there as a Skill call (inferred: no session used the Skill tool).

Why `cc-plugin-sec-default` skips a user-tier `skill.prompt` hook is not stated in the types file (not found).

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

## Questions for Phase 40

None of these is model-dependent: the skip, the load and the event placement are engine behaviour, so a re-run on
Opus would not settle them (D-04; inferred). Each stays open for Phase 40's spec.

1. What other signal could arm a step-scoped guard. Candidates, not decided: a `turn.start` or `tool.call` hook that
   sees the step some other way (the turn's prompt text, the transcript, a marker the skill writes); a skill-scoped
   mechanism (the 2026-12-15 spike measured that a skill-frontmatter hook stays on for the rest of the session once
   the skill loads and is lost on `--resume`); or a supported way to run a `skill.prompt` hook ahead of
   `cc-plugin-sec-default`. Why open: the runs only show that the `skill.prompt` route is closed to a user-tier mod.
   What would settle it: a free check against the 2.1.327 mod docs and types for a documented route, then a small
   paid probe of the chosen signal.
2. Whether `cc-plugin-sec-default` skips every user-tier `skill.prompt` hook, or only under some condition (skill
   source, plugin tier, a setting). Measured for two load routes (`--plugin-dir` and a marketplace install), both
   skipped; the condition behind it is not in the logs.
3. The raw `e.skill` value for a plugin skill (`tddux-green` or `tddux:tddux-green`): never seen, as the event never
   reached the mod.
4. Disarm on an armed flag: the main-loop `turn.complete` and `session.end` (reasons `other` and `clear`) fire where a
   disarm belongs, but no armed flag was ever cleared, so the disarm itself is untested.
5. Snapshot inside the mod: whether `$.process.run` in a `tool.call` hook takes the snapshot before the command runs,
   at what cost in a large repository, and what the hook does when the snapshot fails (fail open or closed).
6. A tddux skill run inside a subagent: `skill.prompt` carries no `agentId` (documented), so a flag armed there would
   hold until the main turn ends. Not covered by the six shapes.
7. The interactive consent check, deferred by 38-CONTEXT.md: what a person sees when the folder's trust dialog and
   the marketplace install meet in an interactive session. Headless runs cannot show the screen; an interactive run
   in `repo-market` needs Lars's yes.
8. The user-scope load: whether a mod in a user-scope marketplace install loads with no trust step and no question.
   Inferred from the docs only.
9. What went other than planned: the guard never armed; the first worktree-isolated executor of 38-03 could not
   write into the throwaway repositories and the run moved to the main session; the cleanup's project-scope
   uninstall exited 1; and the before-versus-after compare fails on the `repo-shapes/s4` project entry Claude Code
   wrote, which waits for Lars together with the kept backup.

## Recommendation

Claude's reading for Phase 40's spec; Phase 40 decides.

Arm: do not plan on a plugin mod's `skill.prompt` hook: on 2.1.327 the built-in security mod skips it for a user-tier
mod (measured, every session). Settle question 1 above before choosing a mod over a hook.
Disarm: keep the main-loop `turn.complete` (no `agentId`) and `session.end` (reasons `other` and `clear`) as the
disarm points; they fire at the end of the step turn, at process end and on `/clear`, and a resumed or continued
session starts a new process with a fresh `session.start` (measured placement; a disarm of a real flag is unmeasured).
Snapshot: take the temporary-index snapshot into `refs/tddux/snapshots/<ms>-<seq>` and restore with
`git restore --source=<ref> --worktree -- .`; it recovers all four undo forms in the probe and selftest and keeps
untracked files, which `git stash create` drops (measured outside the mod). State the staged/unstaged and ignored-file
limits to the user.
Load route: a tddux marketplace install; a project-scope directory marketplace loads only in a trusted folder, and
once trusted it installs headlessly and the mod is admitted with no consent question (measured, headless, project
scope). The user-scope route and the interactive screen still need checking (questions 7 and 8).
Outside a step: every git call outside a step ran unarmed (measured), but so did every call inside one, so whether
the design keeps git work outside a step unchecked while guarding the step is shown only once an arm signal works;
the disarm placement suggests it would (inferred).

Choosing hook or mod, the undo forms the guard catches, and where the guard lives stay Phase 40's decisions.

Not checked: an armed guard (it never armed), a snapshot taken by the mod or its timing, the raw `skill.prompt` value,
the interactive trust or consent screen, a user-scope install, a tddux skill inside a subagent, and any model other
than Sonnet 5.5.

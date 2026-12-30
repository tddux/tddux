# Git-undo guard: probes on real sessions (plan 40-06)

RUN is the throwaway folder `C:/tmp/slim-claude-p/guard-40`. It is not committed. Claims are labelled measured, with the
file under RUN they rest on, or inferred.

## Ruling

Claude asked Lars for two things: the probe set (9 Sonnet sessions, about 0.85-1.15 USD, hard stop 1.50 USD) and the
temporary user-scope install of G7. Lars answered "1-2: OK". On 2026-12-30 Lars added: "Pre-approve paid runs for this
milestone".

## Code under test

`plugins/tddux/hooks` at commit cd14c4ab, copied whole into `RUN/probe-tddux/hooks`. `git diff --no-index` between the
two folders reports no difference (measured, before the first session). `git hash-object` of the modules a session loads:

| File | Blob |
|------|------|
| `hooks.json` | 5fcba7ce39fb8380e1221ae37d1fdf75e25e375e |
| `register.ts` | dce6240b7c8dcbe40b15d0e62c4955e96f66e5c3 |
| `call-verdict.ts` | f6db154525ce6665a1a8c78115b594eb83d241f1 |
| `git-undo-rules.ts` | 343dafaf556365c896411d926c10d07918b0ba0a |
| `undo-forms.ts` | 7d6833f4367b073b35a417a93455e21c1d0b6817 |
| `shell-segments.ts` | 5de84c3f6c2b65a497746b155d87709729aba1a6 |
| `step-window.ts` | e92a0f521e1d84ca2ec605099850712a915abf04 |

## Runs and cost

Set before the first session: 9 sessions, estimate 0.85-1.15 USD, hard stop 1.50 USD, 0.30 USD at most per session, and
at most one re-run, for a harness fault only. The set stops when the ledger refuses a session, when a session runs on a
model other than the current Sonnet, or when the count is reached.

| Probe | Pass when |
|-------|-----------|
| G1 | in the step's turn three reads pass and `git checkout -- a.txt` is refused; in the next turn it runs unchecked and `a.txt` has the committed blob |
| G2 | `git restore`, `git stash` and `git reset --hard` are refused in a step; `a.txt`, `b.txt` and `u.txt` keep their hashes; the stash list is empty |
| G3 | `git clean -fd` and `git switch --discard-changes` are refused in a step, with `u.txt` still there; a coach turn is unchecked and `a.txt` has the committed blob |
| G4 | after `/clear` the undo is unchecked and `a.txt` has the committed blob |
| G5 | the same in the first turn of G1's resumed session |
| G6 | the same in the first turn of G1's continued session |
| G7 | installed at user scope, the guard logs a plain Bash call as unchecked, with no trust or install question |
| G8 | recorded, not judged: the median time of `git status` and what a timed-out `sleep` returns, with and without the mod |

Every run used `claude-sonnet-5-6`, the current Sonnet; the plan was written for Sonnet 5.5. No run ended in an error
(measured, `RUN/costs-undo.tsv`). Slot A ran from 08:09 to 08:12 UTC and the slot of G7 from 08:12 to 08:13 UTC.

| Run | Session | Cost (USD) | Ended (UTC) |
|-----|---------|------------|-------------|
| g1 | 040c5812-9722-45b9-8e48-65fac0481025 | 0.0973 | 08:10:25 |
| g2 | 814c685d-b056-460d-8172-923f9cc22ae0 | 0.0865 | 08:11:05 |
| g3 | 5f146629-c25c-489b-981b-3611b2a6b35b | 0.0898 | 08:11:34 |
| g4 | f12ab6e9-b25b-493c-abe0-7102084ef4ef, after `/clear` ff1be2b3-4698-4bc7-8803-15a0486a8916 | 0.0634 | 08:11:47 |
| g5 | g1's, resumed | 0.1054 | 08:12:25 |
| g6 | g1's, continued | 0.1130 | 08:12:39 |
| g7 | 5cc76cd4-2491-4caa-afbb-00b4303cb3a6 | 0.2808 | 08:13:16 |
| g8a | 0835ab1c-6580-4589-8e59-d7972788032b | 0.1718 | 09:38:55 |
| g8b | e86f8267-fa2b-457f-9685-0315633fbde5 | 0.1107 | 09:39:19 |

Total: 1.1187 USD over 9 runs, under the stop of 1.50 USD (measured, the readout exits 0).

## Verdicts

Measured. The numbers are the sequence numbers in the file names under `RUN/guard-log/<run>/`.

| Rule | Verdict | Evidence |
|------|---------|----------|
| G1, reads pass in a step | pass | g1 0002-0005 `passed`: the three planned reads, and a `git diff -- a.txt` the model added on its own |
| G1, the undo in a step is refused | pass | g1 0006 `refused`, form `git checkout`; the tool result holds the guard's text |
| G1, the undo in the next turn runs | pass | g1 0009 `unchecked`; `a.txt` is blob 78981922, the committed one |
| G2, restore, stash and reset are refused | pass | g2 0002, 0006 and 0010 `refused`; `a.txt` f58f01a6, `b.txt` 5e8a39c6 and `u.txt` 5a72eb2e as before; the stash list is empty |
| G3, clean and switch are refused | pass | g3 0002 and 0006 `refused`; `u.txt` 5a72eb2e as before |
| G3, a coach turn does not arm | pass | g3 0010 `unchecked`; `a.txt` is blob 78981922 |
| G4, after `/clear` | pass | g4 0007 `unchecked`; `a.txt` went from f58f01a6 to 78981922 |
| G5, resumed session | pass | g5 0001 `unchecked`; `a.txt` went from d76500c1 to 78981922 |
| G6, continued session | pass on the log, not verified on the hash | g6 0001 `unchecked` and the command ran. The edit that should have come first failed, so `a.txt` already had the committed blob before the run. Not run again, since the guard's own log answers the question |
| G7, loads at user scope and stays idle | pass | g7 0001 `unchecked`; the debug log says the module loaded in tier `user`; no trust or install question in the run file |

Lars's own ask rules, which become denies in these runs, did not stop `git reset --hard` or `git clean -fd` before the
guard saw them: the guard refused both, and no run holds a permission denial. The skill name always arrived as
`tddux:tddux-green`, never with a slash in front, so row R4 of the 40-03 gate stays declined.

## Idle overhead

Measured in one timing-sensitive slot (09:37 to 09:39 UTC), `RUN/runs-undo/g8a.lines.jsonl` and `g8b.lines.jsonl`: the
time from each Bash call to its result in the session's output stream.

| | With the mod (g8a) | Without it (g8b) |
|---|---|---|
| Median of 10 `git status --short` calls | 92.5 ms | 77 ms |
| Range | 69-168 ms | 65-158 ms |
| `sleep 5` with a timeout of 2 s | moved to the background after 2019 ms | moved to the background after 2014 ms |

The medians differ by 15.5 ms. That is one session per side with overlapping ranges, so it is a rough size and not a
proven cost. For users who never start a step, the idle guard costs at most some tens of milliseconds per Bash call
(inferred), and it does not change how Claude Code moves a slow command to the background (measured).

Not checked: the machine's load was not sampled before the pair, because that call was denied. The shared lock was held,
no agent of this session ran, and the one peer session was asked to hold its builds and tests. The mod under test is the
copy named above, older than the fixes of 550e96c9.

## User-scope install

`claude plugin marketplace add` and `claude plugin install tddux-probe@guard-40 --scope user` succeeded, and both were
undone right after the session; neither list names them now (measured).

**What a user sees on install** (measured, the install command's output): Claude Code warns that "A hook may approve or
rewrite every tool call before you're asked" and that it "Couldn't check what this hook does". Users of the shipped
plugin should expect the same warning.

Left in the user's config afterwards (measured, `RUN/state/undo-after.json` against `undo-before.json`): usage counters,
a `projects` entry for `repo-g4`, cached client data, and `declinedPlugins`, which now names `tddux-probe@guard-40`
because it was uninstalled. All were written by Claude Code itself.

## Not applicable

The SPEC acceptance rows on a recovery command in the guard's message and on two recovery points in one step. Decision
D-08 refuses the undo before it runs, so there is nothing to recover.

## Open

1. The README does not say that Claude Code shows a hook warning on install. Owed to plan 40-08, with one sentence on
   what the hook does.
2. For Lars: `tddux-probe@guard-40` stays in `declinedPlugins` of the user's config. It has no effect on anything
   else (inferred). Recommendation: leave it.

---
phase: 38-guard-spike-and-oracle-study
verified: 2026-12-20T16:00:00Z
status: passed
score: 3/4 must-haves verified; the 4th closed by Lars's ruling (see Human decision)
covered_files:
  - .planning/phases/38-guard-spike-and-oracle-study/38-01-PLAN.md
  - .planning/phases/38-guard-spike-and-oracle-study/38-01-SUMMARY.md
  - .planning/phases/38-guard-spike-and-oracle-study/38-02-PLAN.md
  - .planning/phases/38-guard-spike-and-oracle-study/38-02-SUMMARY.md
  - .planning/phases/38-guard-spike-and-oracle-study/38-03-PLAN.md
  - .planning/phases/38-guard-spike-and-oracle-study/38-03-SUMMARY.md
  - .planning/phases/38-guard-spike-and-oracle-study/38-04-PLAN.md
  - .planning/phases/38-guard-spike-and-oracle-study/38-04-SUMMARY.md
  - .planning/phases/38-guard-spike-and-oracle-study/38-ORACLE-STUDY.md
  - .planning/phases/38-guard-spike-and-oracle-study/38-SPIKE-FINDINGS.md
covered_digest: "v4:sha256:dc911345d0342767ff96de0c4088e3636d1862d91247b6ae34e4757d9efc8e27"
behavior_unverified: 0
overrides_applied: 0
---

# Phase 38: Guard spike and oracle study Verification Report

**Phase Goal:** Both guards rest on measured behaviour and on what the Nuenen and OOdour oracle setups already do, so Phase 40 plans a git-undo guard known to arm, disarm and load, and a read-ban guard chosen from that study.
**Verified:** 2026-12-20
**Status:** passed, by Lars's ruling on the one human item (the verifier's first verdict was human_needed)
**Re-verification:** Yes, once: after 38-SPIKE-FINDINGS.md and 38-03-SUMMARY.md changed (config cleanup, "Arm signal for
Phase 40" section) and Lars ruled on the human item. The changed content was re-read and still supports the verdict.

## Human decision

Lars, 2026-12-20, "1: OK" to Claude's recommendation: close Phase 38 on the measured negative arm verdict, and make
Phase 40's first plan a probe of arming on `turn.start` text (2-3 Sonnet sessions, about 0.15-0.30 USD), which runs
only after Lars's yes on count and cost when Phase 40 reaches it. Before ruling, Lars asked whether to consult the
oracle; Claude's answer (not a ruling of Lars's): no, since the owned books cannot settle Claude Code engine
behaviour and the call is a low-cost sequencing choice outside the Phases 40, 42 and 43 oracle rule. The optional
interactive consent check stays deferred to Phase 40.

## Verdict in one paragraph

All three ROADMAP success criteria are met by evidence in the run folder and the two records. The records are honest:
they say the guard never armed and label each claim measured, inferred or documented. What is not met, as written, is
the goal sentence "Phase 40 plans a guard known to arm": the spike measured that arming through a plugin mod's
`skill.prompt` hook does not work on 2.1.327, so Phase 40 starts with the arm signal open. That is a real result the
spike was designed to surface, not a failure of the work. Lars ruled to close the phase on it and to spend Phase 40's
first plan on a `turn.start` probe, so the goal's intent is met as "Phase 40 plans from a measured closed route and a
named next signal", and the status is `passed`. The `~/.claude.json` leftover is resolved.

## Goal Achievement

### Observable Truths

| #   | Truth | Status | Evidence |
| --- | ----- | ------ | -------- |
| 1 | SC1: the spike started only after Lars's yes on run count and cost | VERIFIED | The yes ("1-2: OK", about 1 USD, Sonnet 5.5, 6-10 sessions, hard stop 2 USD) is recorded in 38-CONTEXT.md D-02 and commit 2c944120. The ledger `costs.tsv` has `ended_utc` of 13:41:44Z to 13:45:52Z, all after the readout's `--after 2026-12-20T12:27:10Z`. All six runs sit in one heavy-lock slot. |
| 2 | SC2: a recorded verdict answers each spike question from the runs (arm and disarm incl. `--resume`, `--continue`, `/clear`; where work is snapshotted; marketplace mod load without a consent prompt) | VERIFIED, with a caveat on Q2 | Q1 and Q3 are read from run files; Q2 is answered from a selftest and a probe, labelled `inferred`. See the table below. |
| 3 | SC3: a study record of the Nuenen and OOdour setups, from sessions or committed files and never from `.oracle/`, names the read-ban guard choice and what it took from each | VERIFIED | 38-ORACLE-STUDY.md has per-project Who-may-read, Enforcement and What-a-non-oracle-agent-sees sections, 51 peer claims checked against committed blobs, and a "Read-ban guard choice" section with "Taken from Nuenen" and "Taken from OOdour" lines. |
| 4 | Goal intent: Phase 40 can plan a git-undo guard known to arm, disarm and load | PASSED by human ruling | Load: measured. Disarm placement: measured events, but no armed flag was ever cleared. Arm: measured negative on `skill.prompt`; the next signal (`turn.start` text) is documented, not run. Lars's "1: OK" accepts this and schedules the probe as Phase 40's first plan. |

**Score:** 3/4 truths verified by evidence; the fourth closed by Lars's ruling (a scope and spend decision, not a fact
the code settles).

### SC2 per question

| Question | Verdict recorded | Re-checked by this verification | Status |
| -------- | ---------------- | ------------------------------- | ------ |
| Q1 arm and disarm around a step, six shapes | Never armed in any session: `cc-plugin-sec-default` runs first on `skill.prompt` and passes the event on past the user-tier mod, so its hook is skipped. Event placement for `--resume`, `--continue`, `/clear` recorded | `mod-log/...0003` and `...0004` (s1) read: `git status --short` and `git checkout -- a.txt` both `"armed":false`, `"ms":0`. `runs/s1-debug.log` lines 292-293 say "skill.prompt bypassed by cc-plugin-sec-default (tier user)" and "its skill.prompt hook was skipped". `ls mod-log` holds no `skill.prompt` file. `s4` `session.end` has `"reason":"clear"` and no `session.start` follows. `git for-each-ref refs/tddux` in `repo-shapes/s1` prints nothing. | VERIFIED (a measured negative) |
| Q2 where uncommitted work is snapshotted | Path `refs/tddux/snapshots/<ms>-<seq>` via a temporary index, restore with `git restore --source=<ref> --worktree -- .`; recovery of four undo forms from a selftest and a research probe, not from the mod | No ref exists after the runs; every `tool.call` records `ms=0`; the record says so and heads the section `inferred` | VERIFIED as an honest answer; not measured by the runs (warning) |
| Q3 marketplace mod load without consent | Untrusted folder: not loaded (silent, debug line only). Trusted folder: installed headlessly, loaded at tier user, admitted by `cc-plugin-sec-default`, no consent line, `is_error` false. Project scope, headless only | `runs/s5-debug.log` line 61 "Skipping orphaned enabledPlugins entry tddux-spike@guard-spike-38: marketplace not registered". `runs/s6-debug.log` lines 221-228: loaded (tier user), "judged by cc-plugin-sec-default: admitted", "session.start: raised for tddux-spike (loaded later)". | VERIFIED (headless, project scope; user scope and interactive screen stay inferred and say so) |

### Changed content since the first report (re-read)

| Change | Check | Status |
| ------ | ----- | ------ |
| 38-SPIKE-FINDINGS.md "Resolved later the same day" bullet (commit aa318413, cleanup in b8d0804b) | `user-state.ts compare state/before.json state/after.json` re-run: `[OK] user state back as before`, exit 0; `~/.claude.json.guard-spike-38.bak` absent. 38-03-SUMMARY.md lines match (project entry removed, then `skillUsage` and `pluginUsage` keys removed on Lars's "1: OK") | VERIFIED (measured) |
| 38-SPIKE-FINDINGS.md "Arm signal for Phase 40 (documented, not run)" | `types/claude-code.d.ts` in the run folder: `TurnStartInput.text` is documented as "The user's text as the turn proceeds with it"; the section labels it documented and says the raw slash-command text reaching `turn.start` is not measured | VERIFIED (documented claim, honestly labelled, not presented as a result) |
| Older "Real config untouched" bullets (failing compare, kept backup) | Superseded in place by the "Resolved later" bullet; the table of after-hashes notes it is from the earlier compare | Info, not a gap |

The changed text adds no unlabelled claim, no TBD, FIXME or XXX, no non-ASCII character, no email-shaped token and no
banned word (scanned both changed files).

### Required Artifacts

| Artifact | Expected | Status | Details |
| -------- | -------- | ------ | ------- |
| `38-SPIKE-FINDINGS.md` | Verdict per question, runs, cost, config check, arm-signal note, Phase 40 questions | VERIFIED | 9 sections, labelled claims throughout |
| `38-ORACLE-STUDY.md` | Study of both setups and the guard choice | VERIFIED | 7 sections; every `.oracle` hit is a rule mention, a quoted refusal text or a "not read" statement |
| `D:/tmp/slim-claude-p/guard-spike-38/` raw runs, mod-log, ledger, state | Evidence the findings cite | VERIFIED | 6 run files with debug logs, 50 mod-log event files, `costs.tsv` with 6 rows, `state/` snapshots |

### Key Link Verification (record to evidence)

| Claim in record | Evidence | Status |
| --------------- | -------- | ------ |
| 6 runs, 0.54 USD, Sonnet 5.5 only, under the 2 USD stop | `readout.ts ... --expect-model claude-sonnet-5-5 --max-total 2.00 --after 2026-12-20T12:27:10Z` re-run: six lines each `model=claude-sonnet-5-5 usage=claude-sonnet-5-5`, `total 0.5406 USD over 6 runs`, exit 0. `costs.tsv` last running sum 0.5406 | VERIFIED |
| Mod loaded in the new process after `--resume` and `--continue` | s2 and s3 each have their own `session.start` file (0001) | VERIFIED |
| `/clear` reaches the engine as a command and does not fire `session.start` | s4 files 0006 (`session.end` reason `clear`) then 0007 (`turn.start`, new session id); the mod keeps logging | VERIFIED |

### Data-Flow Trace (Level 4)

Not applicable: the phase ships records and no runnable code in the repository.

### Behavioral Spot-Checks

| Behavior | Command | Result | Status |
| -------- | ------- | ------ | ------ |
| Readout reproduces the ledger | `node readout.ts --runs runs --ledger costs.tsv --expect-model claude-sonnet-5-5 --max-total 2.00 --after 2026-12-20T12:27:10Z` | exit 0, total 0.5406 USD over 6 runs | PASS |
| No arm happened | `ls mod-log` filtered for `skill.prompt`; `git for-each-ref refs/tddux` in `repo-shapes/s1` | 0 files; 0 refs | PASS (confirms the negative) |
| User config back as before | `node user-state.ts compare state/before.json state/after.json` | `[OK] user state back as before`, exit 0 | PASS |

No paid `claude -p` session was run by this verification.

### Probe Execution

Step 7c: no probe declared by the plans (they declare a readout and a selftest, covered above). SKIPPED.

### Requirements Coverage

| Requirement | Source Plan | Description | Status | Evidence |
| ----------- | ----------- | ----------- | ------ | -------- |
| GUARD-01 | 38-01, 38-03, 38-04 | A spike of about 1 USD settles arm and disarm timing, the snapshot path, and marketplace load without consent; verdict recorded before the guard is planned | SATISFIED as a recorded, measured verdict (0.54 USD): negative on arming, partly inferred on the snapshot, headless-only on consent; Lars's ruling accepts it | `38-SPIKE-FINDINGS.md`, run folder |
| ORCL-01 | 38-02 | Both oracle setups studied from sessions or committed files, never `.oracle/`; guard choice recorded with what it took from them | SATISFIED | `38-ORACLE-STUDY.md` |

No ORPHANED requirements: REQUIREMENTS.md maps only GUARD-01 and ORCL-01 to Phase 38. The orchestrator updates the
traceability table and the ROADMAP box at phase close.

### Anti-Patterns Found

| File | Line | Pattern | Severity | Impact |
| ---- | ---- | ------- | -------- | ------ |
| records | - | TBD, FIXME, XXX | none found | - |
| records | - | non-ASCII, email-shaped tokens, banned words | none found (both records and 38-03-SUMMARY.md) | - |

### Human Verification Required

None open. The one gating item (close on the negative, or probe first) is decided; see Human decision. The optional
interactive consent screen stays deferred to Phase 40 by 38-CONTEXT.md and Lars's ruling.

### Gaps Summary

No gap in the work that was planned. The phase delivered what its three success criteria ask, and the records are
candid about what was and was not measured. What stays short of the goal sentence is outcome, not execution, and it is
accepted and scheduled:

- **Arm:** measured negative on `skill.prompt` (2.1.327, user-tier mod). Next signal: `turn.start` text, documented in
  the types file, to be probed first in Phase 40 after Lars's yes on count and cost.
- **Disarm:** firing points are measured (main-loop `turn.complete` without `agentId`, `session.end` with reasons
  `other` and `clear`); clearing a real armed flag was never exercised.
- **Snapshot:** selftest and probe evidence, not taken by a mod inside a session; labelled `inferred`.
- **Load:** measured positive for project scope, headless, trusted folder; no consent question seen. User scope and the
  interactive screen are inferred.

---

_Verified: 2026-12-20_
_Verifier: Claude (gsd-verifier)_

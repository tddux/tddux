---
phase: 38-guard-spike-and-oracle-study
verified: 2026-12-20T14:10:00Z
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
covered_digest: "v4:sha256:92142ce10fae682a7becc73196e83bc9dd8119462431c4203ecc8c743586fde7"
behavior_unverified: 0
overrides_applied: 0
human_verification:
  - test: "Decide whether Phase 38 closes on the negative arm verdict, or whether a second spike of another arm signal comes first"
    expected: "Lars rules: (a) close Phase 38 as recorded and let Phase 40 spec start from question 1 of 38-SPIKE-FINDINGS.md (the arm signal is open); or (b) hold the phase for a small paid probe of the chosen signal, which needs his yes on count and cost"
    why_human: "The goal sentence says Phase 40 plans a guard 'known to arm'. The measured result is that a user-tier mod's skill.prompt hook never runs on Claude Code 2.1.327, so no arm signal is known. Whether the phase intent is met by a measured negative, or needs a working signal first, is a scope and spend call, not a fact the code can settle"
  - test: "Interactive consent check (optional, deferred by 38-CONTEXT.md)"
    expected: "In an interactive claude start in a trusted repo-market folder, see whether any prompt other than the trust dialog appears for the marketplace-installed mod"
    why_human: "A headless -p run cannot show the screen; the verdict for consent is measured for headless project scope only"
---

# Phase 38: Guard spike and oracle study Verification Report

**Phase Goal:** Both guards rest on measured behaviour and on what the Nuenen and OOdour oracle setups already do, so Phase 40 plans a git-undo guard known to arm, disarm and load, and a read-ban guard chosen from that study.
**Verified:** 2026-12-20
**Status:** passed, by Lars's ruling on the human item (was human_needed)

## Human decision

Lars, 2026-12-20, "1: OK" to Claude's recommendation: close Phase 38 on the measured negative arm verdict, and make
Phase 40's first plan a probe of arming on `turn.start` text (2-3 Sonnet sessions, about 0.15-0.30 USD), which runs
only after Lars's yes on count and cost when Phase 40 reaches it. Before ruling, Lars asked whether to consult the
oracle; Claude's answer (not a ruling of Lars's): no, since the owned books cannot settle Claude Code engine
behaviour and the call is a low-cost sequencing choice outside the Phases 40, 42 and 43 oracle rule. The optional
interactive consent check stays deferred to Phase 40.
**Re-verification:** No, initial verification

## Verdict in one paragraph

All three ROADMAP success criteria are met by evidence in the run folder and the two records. The records are honest:
they say the guard never armed and label each claim measured, inferred or documented. What is not met, as written, is
the goal sentence "Phase 40 plans a guard known to arm": the spike measured that arming through a plugin mod's
`skill.prompt` hook does not work on 2.1.327, so Phase 40 starts with the arm signal still open. That is a real
result the spike was designed to surface, not a failure of the work, but it changes what Phase 40 can plan, so it is
a human decision (status `human_needed`), not a pass and not a defect to close with a plan. The `~/.claude.json`
leftover is resolved (see Config leftover) and is no longer open.

## Goal Achievement

### Observable Truths

| #   | Truth | Status | Evidence |
| --- | ----- | ------ | -------- |
| 1 | SC1: the spike started only after Lars's yes on run count and cost | VERIFIED | The yes ("1-2: OK", about 1 USD, Sonnet 5.5, 6-10 sessions, hard stop 2 USD) is recorded in 38-CONTEXT.md D-02 and commit 2c944120. The ledger `costs.tsv` has `ended_utc` of 13:41:44Z to 13:45:52Z, all after the readout's `--after 2026-12-20T12:27:10Z`. All six runs sit in one heavy-lock slot. |
| 2 | SC2: a recorded verdict answers each spike question from the runs (arm and disarm incl. `--resume`, `--continue`, `/clear`; where work is snapshotted; marketplace mod load without a consent prompt) | VERIFIED, with a caveat on Q2 | Q1 and Q3 are read from run files; Q2 is answered from a selftest and a probe, labelled `inferred`. See the table below. |
| 3 | SC3: a study record of the Nuenen and OOdour setups, from sessions or committed files and never from `.oracle/`, names the read-ban guard choice and what it took from each | VERIFIED | 38-ORACLE-STUDY.md has per-project Who-may-read, Enforcement and What-a-non-oracle-agent-sees sections, 51 peer claims checked against committed blobs, and a "Read-ban guard choice" section with "Taken from Nuenen" and "Taken from OOdour" lines. |
| 4 | Goal intent: Phase 40 can plan a git-undo guard known to arm, disarm and load | UNCERTAIN (human decision) | Load: measured. Disarm placement: measured events, but no armed flag was ever cleared. Arm: measured negative. See Gaps Summary. |

**Score:** 3/4 truths verified (the fourth is a human decision, not a failed artifact)

### SC2 per question

| Question | Verdict recorded | Re-checked by this verification | Status |
| -------- | ---------------- | ------------------------------- | ------ |
| Q1 arm and disarm around a step, six shapes | Never armed in any session: `cc-plugin-sec-default` runs first on `skill.prompt` and passes the event on past the user-tier mod, so its hook is skipped. Event placement for `--resume`, `--continue`, `/clear` recorded | `mod-log/...0003` and `...0004` (s1) read: `git status --short` and `git checkout -- a.txt` both `"armed":false`, `"ms":0`. `runs/s1-debug.log` lines 292-293 say "skill.prompt bypassed by cc-plugin-sec-default (tier user)" and "its skill.prompt hook was skipped". `ls mod-log` holds no `skill.prompt` file. `s4` `session.end` has `"reason":"clear"` and no `session.start` follows. `git for-each-ref refs/tddux` in `repo-shapes/s1` prints nothing. | VERIFIED (a measured negative) |
| Q2 where uncommitted work is snapshotted | Path `refs/tddux/snapshots/<ms>-<seq>` via a temporary index, restore with `git restore --source=<ref> --worktree -- .`; recovery of four undo forms from a selftest and a research probe, not from the mod | No ref exists after the runs; every `tool.call` records `ms=0`; the record says so and heads the section `inferred` | VERIFIED as an honest answer; not measured by the runs (warning) |
| Q3 marketplace mod load without consent | Untrusted folder: not loaded (silent, debug line only). Trusted folder: installed headlessly, loaded at tier user, admitted by `cc-plugin-sec-default`, no consent line, `is_error` false. Project scope, headless only | `runs/s5-debug.log` line 61 "Skipping orphaned enabledPlugins entry tddux-spike@guard-spike-38: marketplace not registered". `runs/s6-debug.log` lines 221-228: loaded (tier user), "judged by cc-plugin-sec-default: admitted", "session.start: raised for tddux-spike (loaded later)". | VERIFIED (headless, project scope; user scope and interactive screen stay inferred and say so) |

### Required Artifacts

| Artifact | Expected | Status | Details |
| -------- | -------- | ------ | ------- |
| `38-SPIKE-FINDINGS.md` | Verdict per question, runs, cost, config check, Phase 40 questions | VERIFIED | 8 sections, 56 label words (measured / inferred / documented), no TBD, FIXME or XXX |
| `38-ORACLE-STUDY.md` | Study of both setups and the guard choice | VERIFIED | 7 sections; every `.oracle` hit is a rule mention, a quoted refusal text or a "not read" statement (re-read: lines 4, 8, 103, 115, 127, 134, 203, 205, 292, 327, 339, 351-352, 382) |
| `D:/tmp/slim-claude-p/guard-spike-38/` raw runs, mod-log, ledger, state | Evidence the findings cite | VERIFIED | 6 run files with debug logs, 50 mod-log event files, `costs.tsv` with 6 rows, `state/` snapshots |

### Key Link Verification (record to evidence)

| Claim in record | Evidence | Status |
| --------------- | -------- | ------ |
| 6 runs, 0.54 USD, Sonnet 5.5 only, under the 2 USD stop | `readout.ts ... --expect-model claude-sonnet-5-5 --max-total 2.00 --after 2026-12-20T12:27:10Z` re-run here: six lines each `model=claude-sonnet-5-5 usage=claude-sonnet-5-5`, `total 0.5406 USD over 6 runs`, exit 0. `costs.tsv` last running sum 0.5406 | VERIFIED |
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
| GUARD-01 | 38-01, 38-03, 38-04 | A spike of about 1 USD settles arm and disarm timing, the snapshot path, and marketplace load without consent; verdict recorded before the guard is planned | SATISFIED as a recorded, measured verdict (0.54 USD); the verdict is negative on arming, partly inferred on the snapshot, headless-only on consent. Needs Lars's ruling that this satisfies the requirement (human item 1) | `38-SPIKE-FINDINGS.md`, run folder |
| ORCL-01 | 38-02 | Both oracle setups studied from sessions or committed files, never `.oracle/`; guard choice recorded with what it took from them | SATISFIED | `38-ORACLE-STUDY.md` |

No ORPHANED requirements: REQUIREMENTS.md maps only GUARD-01 and ORCL-01 to Phase 38. Both still read "Pending" in the
traceability table and the Phase 38 box in ROADMAP.md is unchecked; the orchestrator updates those at phase close.

### Anti-Patterns Found

| File | Line | Pattern | Severity | Impact |
| ---- | ---- | ------- | -------- | ------ |
| records | - | TBD, FIXME, XXX | none found | - |
| records | - | non-ASCII, email-shaped tokens, banned words | none found (scanned both records) | - |
| `38-SPIKE-FINDINGS.md` "Real config untouched" | 157-164 | Describes a failing before-versus-after compare (token counts 2, 4 and 3 across records) | Info | Superseded: the cleanup Lars approved makes the compare pass (see Config leftover). Not a gap |

### Config leftover (resolved after this verification began)

The `~/.claude.json` leftover (the `repo-shapes/s4` project entry and two usage counters Claude Code wrote) and the
kept backup were removed on Lars's word, as recorded in 38-03-SUMMARY.md (commit b8d0804b). Re-checked here
(measured): `user-state.ts compare state/before.json state/after.json` prints `[OK] user state back as before` and
exits 0 (its only INFO line is the expected hash change from ordinary writes), the other three user files keep their
before SHA-256, and `~/.claude.json.guard-spike-38.bak` no longer exists. The config check is passed. The older text
in 38-SPIKE-FINDINGS.md "Real config untouched" (a failing compare, a kept backup) describes the state at write time
and is superseded by this cleanup; this verification does not edit that record.

### Human Verification Required

1. **Does Phase 38 close on a measured negative?**
   Test: read 38-SPIKE-FINDINGS.md "Questions for Phase 40" and "Recommendation".
   Expected: Lars rules whether Phase 40's spec starts from "arm signal open" (question 1), or a small paid probe of one
   alternative signal runs first (turn.start or tool.call seeing the step, a skill-written marker, or a supported way
   to run `skill.prompt` ahead of `cc-plugin-sec-default`). The free first step is a check of the 2.1.327 mod docs and
   types; any paid probe needs his yes on count and cost.
   Why human: scope and spend.
2. **Interactive consent screen.** Why human: headless runs cannot show it; deferred by design in 38-CONTEXT.md.

### Gaps Summary

No gap in the work that was planned. The phase delivered what its three success criteria ask, and the records are
candid about what was and was not measured.

The one point that falls short of the goal sentence is outcome, not execution:

- **Arm:** measured negative. The mod design from backlog 999.8 (arm on a tddux `skill.prompt`) cannot work on 2.1.327
  for a user-tier mod. Phase 40 therefore cannot plan "a guard known to arm"; it can plan from a known-closed route
  and a list of open candidates. Recording a measured "no" satisfies criterion 2 literally (a measured answer to the
  question), but not the goal's intent.
- **Disarm:** the firing points (main-loop `turn.complete` without `agentId`, `session.end` with reasons `other` and
  `clear`) are measured; clearing a real armed flag was never exercised (the flag was never set).
- **Snapshot:** a design with selftest and probe evidence, not taken by a mod inside a session; the record labels it
  `inferred`.
- **Load:** measured and positive for project scope, headless, trusted folder; no consent question seen. User scope and
  the interactive screen are inferred.

Not a case for an override: the plan did not intend to accept a non-arming guard; the result was unexpected. If Lars
rules that the goal needs a working arm signal first, this becomes `gaps_found` with a follow-up spike (in Phase 40's
first plan or a Phase 38.1), spend-gated.

---

_Verified: 2026-12-20_
_Verifier: Claude (gsd-verifier)_

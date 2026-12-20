---
phase: 38
phase_name: "Guard spike and oracle study"
project: "tddux"
generated: "2026-12-20"
counts:
  decisions: 4
  lessons: 4
  patterns: 3
  surprises: 3
missing_artifacts:
  - "38-UAT.md"
---

# Phase 38 Learnings: Guard spike and oracle study

## Decisions

### Close the phase on a measured negative
Phase 38 closed although no arm signal is known: each spike question has a measured or labelled answer, and Phase
40's first plan probes arming on `turn.start` text (2-3 Sonnet sessions, about 0.15-0.30 USD, after Lars's yes).

**Rationale:** A measured "no" answers the spike question; the next signal is documented and cheap to test, and the
probe stays the riskiest unknown first in Phase 40.
**Source:** 38-VERIFICATION.md (Human decision), ROADMAP.md Phase 40

### Read-ban guard as a `tool.call` mod keyed on agent type
The read-ban guard choice is a mod in this repo's `.claude/mods/` that refuses any `.oracle` call unless the
`oracle` or `oracle-reviewer` agent makes it with Read or Glob, fails closed, and keeps its decision in a pure module.

**Rationale:** Taken from what the Nuenen and OOdour setups already do, checked against their committed files.
**Source:** 38-ORACLE-STUDY.md, 38-02-SUMMARY.md

### Trust set by key, not by the interactive dialog
The spike set one approved `hasTrustDialogAccepted` key with a backup first and removed it after, since `-p` cannot
grant trust.

**Rationale:** A project-scope plugin loads only in a trusted folder; Lars approved the key route ("1: OK").
**Source:** 38-CONTEXT.md D-07, 38-03-SUMMARY.md

### Run the paid plan in the main session
Plan 38-03 ran inline instead of in a worktree executor.

**Rationale:** The worktree path guard refuses writes into the throwaway repos under D:/tmp, and a script workaround
was denied; the main session's Write tool needs no such route.
**Source:** 38-03-SUMMARY.md (How it ran)

---

## Lessons

### A user-tier plugin mod cannot arm on `skill.prompt`
The built-in `cc-plugin-sec-default` mod runs first on `skill.prompt` and sends the event on past a user-tier mod,
so the mod's hook never runs (measured, all six sessions, Claude Code 2.1.327).

**Context:** The whole guard design armed on that event; Phase 40 needs another signal.
**Source:** 38-SPIKE-FINDINGS.md Q1, 38-03-SUMMARY.md

### Claude Code writes its own entries into `~/.claude.json`
Besides the approved trust key, Claude Code wrote a project entry for each spike folder and `skillUsage` and
`pluginUsage` counters, so a before-and-after compare failed until each was removed with Lars's yes.

**Context:** A config-restore plan must expect engine-written keys and name them for approval.
**Source:** 38-03-SUMMARY.md (Self-check), 38-SECURITY.md

### Rewriting all of `~/.claude.json` is a race with other sessions
`writeConfig` re-serialised the whole file with no lock or atomic rename while other sessions write it.

**Context:** No write was lost here, but Phase 40's guard must not change user config this way.
**Source:** 38-SECURITY.md (Auditor flags)

### The spike runner misreads multi-turn stream-json
`run-spike.ts` exits 1 on every multi-turn run, so runs were judged by `readout.ts`.

**Context:** A runner exit code is not a verdict; judge from the ledger and run files.
**Source:** 38-01-SUMMARY.md, 38-03-SUMMARY.md

---

## Patterns

### Ledger plus refusal control for paid spikes
A cost ledger summed before each session, a runner that refuses past the cap (proved with a 1.80 ledger control),
and a per-session `--max-budget-usd`.

**When to use:** Any metered `claude -p` run under a spend approval.
**Source:** 38-01-SUMMARY.md, 38-SECURITY.md T-38-06

### Before/mid/after user-state snapshots with a negative control
Snapshots hold names, keys and hashes only; the before-vs-mid compare must fail, the before-vs-after compare must pass.

**When to use:** Any run that touches user-scope config.
**Source:** 38-03-SUMMARY.md, 38-SECURITY.md T-38-11

### Peer study by `git show` at a commit
Read peer setups only as `<repo>@<sha>:<path>`, check every peer reply claim against those files, and label each.

**When to use:** Studying another project's agents or hooks where some folders are off limits.
**Source:** 38-ORACLE-STUDY.md

---

## Surprises

### The guard never armed
No session armed, so no snapshot ref was written and the undo forms were answered only by a selftest and the
research probe.

**Impact:** Phase 40 starts with the arm signal open.
**Source:** 38-SPIKE-FINDINGS.md

### `/clear` ends the session but starts no new one
`/clear` fires `session.end` reason `clear` with no `session.start` after it, and the mod keeps running in the new
session id.

**Impact:** A guard cannot use `session.start` alone to reset state after `/clear`.
**Source:** 38-03-SUMMARY.md (s4)

### The spike cost about half the estimate
Six sessions cost 0.5406 USD against an envelope of about 1 USD and a 2 USD hard stop, in a 5-minute slot of 25 booked.

**Impact:** Small Sonnet probes are cheap; Phase 40's probe estimate is sized from this.
**Source:** 38-03-SUMMARY.md, 38-SECURITY.md T-38-15

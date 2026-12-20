# Phase 40: Git-undo guard and oracle read ban - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md -- this log preserves the alternatives considered.

**Date:** 2026-12-21
**Phase:** 40-git-undo-guard-and-oracle-read-ban
**Mode:** `--analyze --auto`; every selection is Claude's unless it quotes Lars. SPEC.md loaded as locked (12
requirements); no todos matched (`todo.match-phase 40`: 0); no `.continue-here.md`; no checkpoint; no oracle question
(hooks, mods and git are not in the owned books).
**Areas discussed:** Arm signal (U1), Step inside a subagent (U4), Mechanism, Refuse or snapshot (U3), Undo forms and
parsing, Guard log, Read-ban layout and failure, Load route, Probes, Where the git-undo guard ships (U2), `!` commands
(U5)

---

## Arm signal (U1)

| Option | Description | Selected |
|--------|-------------|----------|
| `turn.start` text only | The approved probe as worded | |
| `turn.start` text, plus logging `prompt.submit`/`command.run` command and Skill `tool.call` in the same sessions | Same count and cost, one probe set picks among all documented candidates | x |
| Skip the probe, arm on `prompt.submit` from the docs | No spend | |

**Choice:** [auto] row 2 (recommended). Plan 40-01 stays Lars's approved probe ("1: OK", 2026-12-20).
**Notes:** `prompt.submit` and `command.run` carry a structured command name (types file); whether a user-tier mod
receives them is unmeasured, as `skill.prompt` was skipped for it in Phase 38.

## Step inside a subagent (U4)

| Option | Description | Selected |
|--------|-------------|----------|
| Arm set keyed by loop | Main-loop step checks all loops; a subagent's own step arms its id until its `turn.complete` | x |
| One session-wide flag | A subagent's step stays armed until the main turn ends; checks git outside a step (breaks R5) | |
| Not covered, known miss | Least code; leaves model-started subagent steps unguarded | |

**Choice:** [auto] row 1 (recommended); fall back to the known-miss list if the free check finds no `agentId`.

## Mechanism

| Option | Description | Selected |
|--------|-------------|----------|
| Mods (`tool.call` hooks) | 36 ms per call (measured in lz-oop) | x |
| Registered PreToolUse command hooks | 1162 ms per call | |
| Skill-frontmatter hook | Ruled out by Lars, 2026-12-15 | |

**Choice:** [auto] mods; no command-hook twin now (deferred).

## Refuse or snapshot (U3)

| Option | Description | Selected |
|--------|-------------|----------|
| A. Refuse every R2 form | Byte-identical files, no snapshot code; SPEC recovery-message rows have no case | x |
| B. Snapshot and let it run | Phase 38 recipe; never-exercised inside a hook, refs may hold secrets | |
| C. Mixed | Both paths | |

**Choice:** [auto] A, listed for Lars to confirm (high impact, confidence medium-high).

## Undo forms and parsing

| Option | Description | Selected |
|--------|-------------|----------|
| R2 list plus `checkout-index -f`/`-a` and `read-tree -u` | Two cheap subcommand rules close two 2026-12-15 misses | x |
| R2 list only | Those two stay known misses | |

**Choice:** [auto] row 1. Parser descends only into shell and interpreter payloads, which fixes the
`commit -m "do not git reset"` false catch.

## Guard log

| Option | Description | Selected |
|--------|-------------|----------|
| Log only when configured, off by default | Probes read verdicts from it; users get no files | x |
| Always log | Noise in users' machines | |

**Choice:** [auto] row 1.

## Read-ban layout and failure

| Option | Description | Selected |
|--------|-------------|----------|
| One plugin, guard and scrub hooks, shared store-path module | Smaller than the peers' two plugins | x |
| Two plugins as in Nuenen and OOdour | Mirrors the peers | |

**Choice:** [auto] row 1; fail closed only for store-naming calls (R10); no exemptions; OOdour's wider scrub rule.

## Load route

| Option | Description | Selected |
|--------|-------------|----------|
| Committed `.claude/settings.json`, directory marketplace `tddux-dev` | As both peers; measured loading in a trusted folder (38 s6) | x |
| Ask each user to enable by hand | Not enforced | |

**Choice:** [auto] row 1. Probes load with `--plugin-dir` instead, so no trust key is needed.

## Probes

| Option | Description | Selected |
|--------|-------------|----------|
| Copy of the Phase 38 harness, three priced sets in order | Hooks stay on; ledger and slot tools exist | x |
| run-slim | Disables hooks | |

**Choice:** [auto] row 1; each set waits for Lars's yes on count and cost.

## Where the git-undo guard ships (U2)

| Option | Description | Selected |
|--------|-------------|----------|
| (a) Inside `plugins/tddux` | Reaches users; 0.3.0 by semver; user-scope load inferred | recommended |
| (b) This repository only | Protects almost nothing here | |
| (c) User scope | Protects Lars only | |

**Choice:** UNRESOLVED for Lars (changes the public plugin surface).

## `!` commands (U5)

| Option | Description | Selected |
|--------|-------------|----------|
| (a) Refused like any main-loop call | No code; store upkeep from a terminal outside Claude Code | recommended |
| (b) Exempt when an event field tells them apart | Code plus a check a model cannot spoof | |
| (c) Leave open, document | Unknown behaviour | |

**Choice:** UNRESOLVED for Lars (changes his own workflow).

## Claude's Discretion

File names, log schema, test layout, refusal wording beyond the routes, and whether the two guards share a command
splitter.

## Deferred Ideas

Command-hook twins; oracle hand-back check, transcript rule and curator; the interactive consent screen unless U2 (a)
needs it.

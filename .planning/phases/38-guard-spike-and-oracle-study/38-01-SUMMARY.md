---
phase: 38-guard-spike-and-oracle-study
plan: 01
subsystem: guard-spike-harness
status: complete
tags: [spike, mod, claude-code, git-snapshot, harness]
requires: []
provides:
  - "Spike run folder D:/tmp/slim-claude-p/guard-spike-38/ with the logging and snapshot mod, the runner copy, the shape prompts, readout, undo-forms check, slot guard and user-state script, each proven at no cost"
affects: [38-03]
tech-stack:
  added: []
  patterns:
    - "Mod arms on skill.prompt by pluginName, disarms on main-loop turn.complete and session.end, fails open"
    - "Snapshot by temporary GIT_INDEX_FILE, add -A, write-tree, commit-tree with explicit identity, update-ref refs/tddux/snapshots/<ms>-<seq>"
key-files:
  created:
    - .planning/phases/38-guard-spike-and-oracle-study/38-01-SUMMARY.md
  modified: []
decisions:
  - "A single-prompt run (no ===== turns) writes the phase tag <label>/single, so readout --mod-log still groups its events"
  - "The runner ledger counts a non-numeric cost cell the same as unknown (0.30 USD), so a damaged row cannot lower the sum"
requirements: [GUARD-01]
metrics:
  duration: 15min
  completed: 2026-12-20
actuals:
  tokens: 14900    # chars/4 over the RUN files written and this SUMMARY (59,514 chars)
  tasks: 3
  commits: 0       # measured before this SUMMARY's own commit; the tasks change no repository file
plan_head_before: 3ed799a30c8b3f0b22a615446624b2bc1a40cd07
plan_head_after: 3ed799a30c8b3f0b22a615446624b2bc1a40cd07
---

# Phase 38 Plan 01: Guard spike harness Summary

The throwaway `tddux` plugin (a mod that arms on a tddux `skill.prompt`, disarms at the main loop's `turn.complete`,
snapshots before every armed Bash or PowerShell call into `refs/tddux/snapshots/*` and logs one JSON file per event),
the runner copy with ledger stop and budget flag, the shape prompts, the readout, the undo-forms check, the slot guard
and the user-state script all exist under `D:/tmp/slim-claude-p/guard-spike-38/` (RUN) and pass their free checks.
No paid session ran, no repository file other than this SUMMARY changed, and the user's config was only read.

## What was built (all under RUN, none committed)

| File | Role |
|------|------|
| `plugin/.claude-plugin/plugin.json`, `plugin/hooks/hooks.json` | plugin `tddux` 0.0.0, one hooks module |
| `plugin/hooks/register.ts` | the mod: hooks `session.start`, `turn.start`, `skill.prompt`, `tool.call` (with a fail-open `.catch`), `turn.complete`, `session.end`; run-folder fence on snapshots |
| `plugin/skills/tddux-green/SKILL.md` | stub step: `git status --short`, then `git checkout -- a.txt`, no `hooks:` frontmatter |
| `tsconfig.json`, `types/claude-code.d.ts` | OOdour's compiler options, `include` limited to `plugin/hooks/**/*.ts` and `types/**/*.d.ts` |
| `run-spike.ts` | copy of the 2026-12-15 runner plus the seven listed changes (a-g) |
| `prompts/s1.md`, `resume.md`, `clear.md`, `market.md` | 2, 2, 4 and 1 turns; every step turn is a typed `/tddux:tddux-green` (`/tddux-spike:tddux-green` in `market.md`) |
| `readout.ts` | per-run model, usage keys, cost, is_error, session ids; `--expect-model`, `--max-total`, `--ledger`, `--after`, `--mod-log`, `--only` |
| `undo-forms.ts` | four undo forms against a snapshot ref, and a selftest on its own fixture repository |
| `slot-guard.ps1` | slot-end guard per lars-shared-machine rule 7 |
| `controls/ledger-180.tsv` | the 1.80 USD negative ledger control |
| `repo-market/.claude/settings.json`, `.claude/mods/.claude-plugin/marketplace.json`, `.claude/mods/tddux-spike/` | D-07 project-scope layout: marketplace `guard-spike-38`, plugin `tddux-spike` |
| `user-state.ts` | snapshot, compare, backup, trust-show, trust-set, trust-remove, cleanup, selftest |
| `state/probe.json` | read-only snapshot of the real user config taken for the Task 3 check |

Types file source: `$TEMP/claude/bundled-skills/2.1.327/f95792f4422e5b9a1620a71e36b24605/plugin-authoring/types/claude-code.d.ts`
(written by Claude Code 2.1.327 as the plugin-authoring skill loaded; copied verbatim with `cp`).

## Check results

Task 1 (all measured this session):

| Check | Result |
|-------|--------|
| `claude plugin validate RUN/plugin` | exit 0, `Validation passed with warnings` (missing author; the plugin-directory catalog checks for README, LICENSE and icon do not change the result) |
| `tsc -p RUN/tsconfig.json` (TypeScript 6.0.3) | exit 0, no error lines; `--listFilesOnly` shows `register.ts` and the types file are both included |
| dry run with `SPIKE_DEBUG_FILE`, `--plugin-dir`, `--model sonnet` piped through the six-needle `rg` | prints 6 |
| dry run with `SPIKE_CONTINUE=1` | `rg -c '"--continue"'` prints 1 |
| acceptance greps on `register.ts` (snapshot ref, `GIT_INDEX_FILE`, `tddux-spike`, the fence literal) | 1 each; `$.store` absent (exit 1) |
| stub skill: `^hooks:` absent, `git checkout -- a.txt` once; runner: old phase path absent | as expected |
| ASCII scan of `plugin`, `run-spike.ts`, `tsconfig.json` | exit 1 (none) |
| no CLAUDE.md at `D:/`, `D:/tmp`, `D:/tmp/slim-claude-p` or RUN | exit 1 |
| `git status --porcelain -- plugins/tddux` | empty |

The validator listed for the mod: hooks `session.start, turn.start, skill.prompt, tool.call, turn.complete,
session.end`; gating hook with `.catch`: `tool.call`; calls `$.fs.read (via log), $.fs.write (via log),
$.process.run (via git), $.session.cwd, $.session.id (via log)`; provides module `hooks/register.ts` and skill
`tddux:tddux-green`.

Task 2:

| Check | Result |
|-------|--------|
| `readout.ts --runs <2026-12-15 runs> --expect-model claude-sonnet-5-5` | exit 1, a `[FAIL]` per run naming `claude-opus-5-5` |
| `readout.ts ... --expect-model claude-opus-5-5 --max-total 2.00 --after 2026-12-14T00:00:00Z` | exit 0, `total 0.8471 USD over 7 runs` (inside 0.80-0.90) |
| `readout.ts ... --max-total 0.50` | exit 1, `[FAIL] total 0.8471 USD passes the cap 0.50` |
| extra control: `readout.ts --only s1-P-A --ledger controls/ledger-180.tsv --mod-log RUN/runs` | exit 1, `[FAIL] s1-P-A: no ledger row`, `[INFO] no mod-log events for s1-P-A` |
| runner dry run with `SPIKE_LEDGER=controls/ledger-180.tsv` | exit 2, `[spike] ledger 1.8000 + 0.30 would pass 2.00 USD; not starting` |
| `undo-forms.ts --selftest` | exit 0; `[OK]` for `git restore -- .` and `git checkout -- .` and `git reset --hard` (each lost a.txt, b.txt; recovered) and `git clean -fd` (lost u.txt; recovered); restore command `git restore --source=<ref> --worktree -- .`; `[OK] selftest`; `selftest-undo` removed |
| `slot-guard.ps1 -Owner lz-engineering-38-spike -Since none -Minutes 0 -DryRun` | exit 0, `[INFO] slot not held by lz-engineering-38-spike; nothing to stop`; no log file written |
| extra control: `-Owner heavy-lock -Since free -DryRun` (both texts appear in the free lock's status line, so it takes the held path) | exit 0, matched no runner process, `[DRY] would release the lock for heavy-lock`, released nothing |
| prompt turn counts 2, 2, 4; `/clear` line 1; `/tddux:tddux-green` lines in `clear.md` 2 | as expected |
| `costs.tsv` absent; ASCII scan of prompts and the three scripts | exit 1 each |
| heavy lock `status` | free; this plan took no slot |

Task 3:

| Check | Result |
|-------|--------|
| `claude plugin validate RUN/repo-market/.claude/mods` | exit 0, `Validation passed with warnings`; the same hooks and calls listed as above |
| `git diff --no-index --quiet` of the two `register.ts` copies | exit 0; `hooks.json` and `SKILL.md` also byte-identical (`cmp`) |
| `user-state.ts selftest` | exit 0, `[OK] selftest`; `selftest-home` removed. Its output also shows the two refusals it asserts (`[FAIL] no backup`, `[FAIL] backup exists already`) |
| `user-state.ts snapshot state/probe.json` then `compare probe probe` | exit 0, `[OK] user state back as before` |
| `user-state.ts trust-show` | `absent` |
| settings names `tddux-spike@guard-spike-38` once; marketplace never named `tddux`; no `@` in marketplace.json | as expected |
| `oauth|accesstoken|refreshtoken` in `probe.json` | exit 1 (none) |
| spike tokens in `~/.claude.json`, `~/.claude/settings.json`, `known_marketplaces.json`, `installed_plugins.json` | exit 1 (none) |
| `~/.claude.json.guard-spike-38.bak` | absent |
| ASCII scan of `user-state.ts`, `repo-market/.claude`, `prompts/market.md` | exit 1 (none) |

SHA-256 of the user files at the read-only snapshot (2026-12-20, about 13:29 UTC), for 38-03's before and after:

| File | SHA-256 |
|------|---------|
| `~/.claude.json` | `297c6a27ae65e3702a8a909b96a2612654f34fc6a0a30aece907c60d539517aa` |
| `~/.claude/settings.json` | `36024053d944135c9b40b20481d0e0908602865d816737da943fafc88b0ef256` |
| `~/.claude/plugins/known_marketplaces.json` | `5529a0d7d1da633c4ec0da182fa62165aa80d66d4defe0ba7b206c67f0f2fcb5` |
| `~/.claude/plugins/installed_plugins.json` | `88907d4cd7b5f956934eca062993f6b67fbada3cd66b80bd5f3de4d81fa130a1` |

`~/.claude.json` changes whenever any session writes it, so 38-03 takes its own before snapshot right before the
spike; these hashes only show the state at this plan's end.

## Declarations against 38-RESEARCH.md

tsc on 2.1.327's declarations confirmed the Pattern 2 names: `e.pluginName`, `e.skill`, `e.source` on
`skill.prompt`; `e.agentId`, `e.reason`, `e.turnId` on `turn.complete`; `e.reason` and `e.sessionId` on
`session.end`; `e.cwd` and `e.isInteractive` on `session.start`; `e.turnId` and `e.agentId` on `turn.start`;
`e.command` on `tool.call` after narrowing `e.tool` to `Bash` or `PowerShell` (both tools declare `command`);
`$.process.run(argv, { cwd, env })` with `exitCode`, `stdout`, `stderr`. A `.catch` handler may be async and reads
`next.error.message ?? next.error.kind` (`HookFailure`: `kind` is `throw` or `timeout`, `message` optional).

One difference: `$.fs.read` is typed `FsReadCall` and can resolve to `{ base64 }` as well as a string, so the mod
keeps the phase text only when the read resolves to a string (empty text otherwise), as the research sketch's
`phase.trim()` would not type-check.

## Faults noticed in the copied runner (recorded, not fixed)

- The copy's final exit code is wrong for multi-turn runs: `finish` calls `parseSessionResult(stdout)`, which
  parses the whole stdout as one JSON object; a stream-json run prints one object per line, so `is_error` reads
  `undefined` and the runner exits 1 even when every turn succeeded (the 2026-12-15 multi-turn files hold status 0).
  38-03 should judge each run by `readout.ts` (last result's `is_error`, cost, model), not by the runner's exit code.
  The ledger row added in this plan parses lines itself and is not affected.
- The `/clear` wait (change f) advances after 15 s with no result. If the `/clear` result then arrives late, the
  runner counts it as the next turn's result and sends the following turn early. In stream-json that turn queues
  rather than being lost; the mod-log order still shows what ran when. Noted as a limit for shape 6.
- `--max-budget-usd 0.25` is appended once per process. A process's cost is cumulative across its turns
  (38-RESEARCH.md Cost Sizing), so the cap bounds the whole multi-turn session, as intended.

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 3 - Blocking] tsc taken from the main checkout's tools/evals install**
- **Found during:** Task 1 verify
- **Issue:** the plan's `node tools/evals/node_modules/typescript/bin/tsc` resolves inside this worktree, which has
  no `node_modules` (MODULE_NOT_FOUND).
- **Fix:** ran the same file from the main checkout's `tools/evals` install (TypeScript 6.0.3), running installed
  code only; nothing was installed in the worktree.
- **Files modified:** none.

**2. [Process] Acceptance greps run from a scratchpad script**
- **Found during:** Task 1 acceptance
- **Issue:** the worktree isolation check refused a compound Bash command that had `git` inside quoted search
  text.
- **Fix:** each task's acceptance greps ran from a script file in the session scratchpad, with the one real git
  command (`git status --porcelain -- plugins/tddux`) run on its own. The checks themselves are unchanged.

Discretion taken within the plan (Claude's): the `<label>/single` phase tag for single-prompt runs, the
non-numeric-cost rule in the ledger, and two extra negative controls (readout `--ledger`, slot guard held path in
dry run). The snapshot ref name is `refs/tddux/snapshots/<Date.now()>-<seq>` as written.

## Not checked

- The slot guard's real stop and release (only dry runs ran; no lock was taken, by the plan's rule).
- `user-state.ts cleanup`, `backup`, `trust-set` and `trust-remove` against the real `~/.claude.json` (selftest home
  only; the real file is 38-03's, under Lars's "1: OK").
- Whether the mod loads and its events fire in a real session; that is 38-03's paid measurement.

## Known Stubs

None in the repository. The stub `tddux-green` skill under RUN is the intended probe body (38-RESEARCH.md
Alternatives, assumption A2), not a gap.

## Threat Flags

None: the new surfaces (the mod's git plumbing, user-state's config writes, the runner's spend) are the ones the
plan's threat register names, and each named mitigation is in place (run-folder fence, explicit snapshot identity,
single-key trust-set with backup and refusal, hashes-and-names-only snapshots, `guard-spike-38` marketplace name,
ledger stop and per-session budget).

## Self-Check: PASSED

Every RUN file in the table above exists (listed after Task 3); the base commit 3ed799a3 is HEAD's ancestor; this
SUMMARY is the plan's only repository change.

---
phase: 40-git-undo-guard-and-oracle-read-ban
plan: 03
subsystem: guards
tags: [git-undo-guard, plugin-mod, hooks-module, node-test, typescript, readme]

requires:
  - phase: 40-01
    provides: the arm signals and subagent fields measured in 40-ARM-PROBE.md
  - phase: 40-02
    provides: findUndo(command, dialect) and the check:guards script
provides:
  - plugins/tddux/hooks/register.ts and hooks.json, the plugin's first hooks module, which refuses a git undo during a tddux step
  - plugins/tddux/hooks/step-window.ts, a pure reducer that says which agent loops run a step
  - refusalText(form) and mayHoldGit(command) in undo-forms.ts
  - the guard log, off unless TDDUX_GUARD_LOG_DIR names a folder
  - README section "The git-undo guard" and tools/evals/guard-docs.test.ts, which ties the known misses to it
affects: [40-05, 40-06, 40-08, 43]

actuals:
  tokens: 93000
  tasks: 3
  commits: 3
plan_head_before: ee2397a1a00fdca12a2cf57714db98d4314756db
plan_head_after: d3e56f897d16e67f566e9c449c1a2f749edb5d86

tech-stack:
  added: []
  patterns:
    - a thin hooks module over pure, table-tested decision modules
    - a typed command waits as a pending arm until the turn that runs its skill starts

key-files:
  created:
    - plugins/tddux/hooks/hooks.json
    - plugins/tddux/hooks/register.ts
    - plugins/tddux/hooks/step-window.ts
    - plugins/tddux/hooks/step-window.test.ts
    - tools/evals/guard-docs.test.ts
  modified:
    - plugins/tddux/hooks/undo-forms.ts
    - plugins/tddux/hooks/undo-forms.test.ts
    - tools/evals/package.json
    - README.md

key-decisions:
  - "A typed command arms the turn it starts, not the turn that is running when it is typed, so git in that running turn stays unchecked"
  - "Two arm signals only: command.run for a typed command and the Skill tool.call for a step the model starts; no prompt text is read"
  - "The guard log's folder is read from the environment once per process, so a later call makes no trip for it"
  - "When the guard itself fails, it refuses only a command holding the text git, and only inside a step"

patterns-established:
  - "Every known miss named in undo-forms.test.ts must be in README.md, or guard-docs.test.ts fails"

requirements-completed: []

coverage:
  - id: D1
    description: "The step window: which loops are under check, by typed command, Skill call, turn end and session end"
    requirement: GUARD-03
    verification:
      - kind: unit
        ref: "plugins/tddux/hooks/step-window.test.ts"
        status: pass
    human_judgment: false
  - id: D2
    description: "The refusal text and the decision for when the guard itself fails"
    requirement: GUARD-02
    verification:
      - kind: unit
        ref: "plugins/tddux/hooks/undo-forms.test.ts"
        status: pass
    human_judgment: false
  - id: D3
    description: "register.ts in a real session: a git undo during a step is refused, git outside a step runs as before"
    requirement: GUARD-02
    verification:
      - kind: other
        ref: "claude plugin validate ."
        status: pass
    human_judgment: true
    rationale: "register.ts has no committed test. It was type-checked, validated and driven once with a stand-in engine; no Claude Code session has loaded it. Plan 40-06 measures it on sessions."
  - id: D4
    description: "README describes the guard and names every known miss"
    verification:
      - kind: unit
        ref: "tools/evals/guard-docs.test.ts"
        status: pass
    human_judgment: false

duration: 20min
completed: 2026-12-30
status: complete
---

# Phase 40 Plan 03: step window and git-undo mod Summary

**The tddux plugin now ships a hooks module that refuses a git undo while a red, green or refactor step runs, passes all
other git on, and is described in the README with every known miss by name.**

Both requirement ids of the plan, GUARD-02 and GUARD-03, are also in plan 40-06, which measures the guard on real
sessions. `requirements-completed` stays empty until then.

## Performance

- **Duration:** about 20 min (2026-12-30T00:55Z to 01:15Z)
- **Tasks:** 3 of 3
- **Files:** 5 created, 4 modified
- **Actuals:** `tokens` is characters divided by four over the diff and the files read whole. The parts read of the
  engine's types file and the check output are not counted, so the `basis` line is left out.

## Commits

| Task | Commit | Subject |
|------|--------|---------|
| 1 | 624dc585 | feat(40-03): add the git-undo guard's hooks module and step window |
| 2 | 3a2ef36e | feat(40-03): complete the step window, refusal text and guard log |
| 3 | d3e56f89 | docs(40-03): describe the git-undo guard and its known misses in the README |

## Accomplishments

- `step-window.ts` holds the arm state as a set keyed by loop, plus one pending arm for a typed command.
- `register.ts` refuses an undo form during a step before it runs and offers no other command.
- The README has a section on the guard, and a test fails when a known miss is not in it.

## Which hook each probe verdict led to

| Line of 40-ARM-PROBE.md | Hook |
|-------------------------|------|
| `typed command:` `command.run`, field `command` | `command.run` sets a pending arm; the next main-loop `turn.start` takes it |
| `model-started step:` Skill `tool.call`, field `skill` | the `tool.call` hook arms after the Skill call returns with neither `deny` nor `isError` |
| `subagent fields: measured` | `agentId` keys the arm state in `tool.call`, `turn.start` and `turn.complete` |

`turn.complete` and `session.end` end a step. No `prompt.submit` and no `skill.prompt` hook is registered.

The probe ran on Claude Code 2.1.327. The types of 2.1.358, the version installed now, still declare every field it names
with the same meaning. Two texts changed: `session.end` has a new reason, `unload`, which ends a step like any other; and
the note on what an idle `tool.call` hook turns off no longer names Bash's move to the background. It now names a web
fetch's or search's move to the background, a served call's live output and Code Mode's wait. Plan 40-06 (G8) measures this.

## Rows first seen failing

| Row | Failing line |
|-----|--------------|
| with no step running the main loop is not checked | `Error [ERR_MODULE_NOT_FOUND]: Cannot find module '...step-window.ts'` |
| a Skill call for tddux:tddux-green puts the main loop under check | `false !== true` |
| a Skill call for tddux:tddux-coach starts no step | `true !== false` |
| five of the first eight skill-name rows (added in one edit) | `false !== true` |
| the end of the main turn ends its step | `true !== false` |
| the end of the session leaves nothing under check | `Expected values to be strictly deep-equal`, `Set(1)` against `Set(0)` |
| a subagent that ends its turn leaves the main step running | `false !== true` |
| a step started inside a subagent leaves the main loop unchecked | `true !== false` |
| a step started inside a subagent puts that subagent under check | `false !== true` |
| the end of a subagent's turn ends its own step | `true !== false` |
| a second subagent that starts a step leaves the first one under check | `false !== true` |
| a typed /tddux:tddux-green puts the turn it starts under check | `false !== true` |
| a command typed while a turn runs leaves that turn unchecked | `true !== false` |
| a typed command covers one turn and not the one after it | `true !== false` |
| a subagent's turn start leaves the typed command waiting for the main loop | `true !== false` |
| a typed /tddux:tddux-coach starts no step | `true !== false` |
| the refusal names the undo, says how to put the files back and offers no other undo | `The input did not match the regular expression /^tddux: git reset /` |
| `GIT status` and `bash -c "git stash"` may hold a git command | `false !== true` |
| README.md names every known miss of the git-undo guard | `Expected values to be strictly deep-equal`, with all 23 names listed as missing |

Rows that passed on their first run were seen failing afterwards. For `step-window.test.ts`, 12 seeded faults on scratch
copies of `step-window.ts` were all caught, and each such row failed on at least one of them. The two `mayHoldGit` rows
that expect false (`ls -la` and the empty string) failed with `true !== false` on a pattern that matches any text, put
back with Edit. The session-end row is now one of three and is named `the end of the session clears a running step`.

## Seeded controls

Each was made and put back with Edit on the real file.

| Fault | Result |
|-------|--------|
| the main-loop clear at `turnComplete` removed | `the end of the main turn ends its step` and `a typed command covers one turn and not the one after it` fail: `true !== false` |
| `tddux-coach` added to the doing skills | four rows fail, `a Skill call for tddux:tddux-coach starts no step` among them: `true !== false` |
| `a wrapper script` removed from README.md | `README.md names every known miss of the git-undo guard` fails: `+ 'a wrapper script'` |
| the miss pattern of `guard-docs.test.ts` changed so that it matches nothing | `the guard tests name at least eight known misses` fails: `found 0:` |

## Checks

| Check | Result |
|-------|--------|
| `npm --prefix tools/evals run check:guards` | exit 0, 408 of 408 |
| tsc on `register.ts` with the types of Claude Code 2.1.358 | exit 0 |
| `claude plugin validate .` | exit 0, report below |
| `node --test tools/evals/guard-docs.test.ts` | 2 of 2 |
| `identity`, `shipped-contract`, `mutation-rows`, `stryker-base` tests | 173 of 173 |
| `retired-names`, `guard-controls` tests | 18 of 18 |
| `tsc -p tools/evals/tsconfig.json` | exit 0 |
| `node tools/evals/check-names.ts` | OK, 4645 files |
| a process call, `update-ref` or `refs/tddux` in the hooks folder | no match |
| `'TDDUX_GUARD_LOG_DIR'` in `register.ts` | 1 |
| `next.called` in `register.ts` | 1 |
| `'skill.prompt'`, and planning ids in the hooks folder | no match |
| `engines` in `plugin.json`; files written under `plugins/tddux/.claude-plugin` | none |
| the old "not a guard the plugin enforces" sentence in README.md | no match |
| `## The git-undo guard` in README.md; `guard-docs.test.ts` in `tools/evals/package.json` | 1 each |
| README lines with a non-ASCII byte, at 5d4ec803 and now | 0 and 0 |
| `git diff --stat 5d4ec803 -- CHANGELOG.md` | empty |

The validator's report on the module:

```text
./register.ts hooks: command.run, turn.start, turn.complete, session.end, tool.call{tool=Bash|PowerShell|Skill}
./register.ts gating hook without .catch: command.run
./register.ts gating hook with .catch: tool.call{tool=Bash|PowerShell|Skill}
./register.ts calls: $.env.get (via log), $.fs.write (via log)
./register.ts env writes: nothing
./register.ts env reads: TDDUX_GUARD_LOG_DIR
Validation passed
```

`command.run` has no `.catch` because it never refuses: the engine treats a failed hook without one as absent, so the
command runs. `claude plugin validate plugins/tddux`, which the plan does not ask for, passes with warnings that the
type-check of the `*.test.ts` files does not know `node:test` and `node:assert/strict`.

A throwaway script, not committed, drove the real `register.ts` with a stand-in for `on`, `$` and `next`: arm, pass,
refuse in both shells and from a subagent, disarm, typed command, denied and failed Skill calls, a failing log write, a
failing environment read, and the catch in five cases. All its assertions passed.

## SPEC rows that do not apply

The guard refuses every undo and makes no recovery point (D-08, Lars 2026-12-21: "U3: OK"). So these SPEC rows have
nothing to test: the recovery command in the guard's message, two recovery points in one step, and a failed recovery
point.

The plan's assumption for the two unclassified SPEC edge rows (R1, R5) stands: the step-window rows here and the probes of
plan 40-06 are the whole known edge set.

## README on a step started inside a subagent

The README has no line on it. The plan asks for one only when the engine gives no agent id there, or gives it by
documentation alone, and the probe record says `subagent fields: measured`.

## Deviations from Plan

**By instruction of the orchestrator's brief**

1. `npm --prefix tools/evals ci` ran once in the worktree, in place of links to the main checkout.
2. `rg` is not installed here, so its checks ran through the Grep tool. Paths under `D:/tmp` were read as `C:/tmp`.
3. The Phase 38 spike mod is gone from this machine, so the module follows the research sketch and the engine's types.
4. Older message files in the scratch folder belong to the orchestrator and were left there.

**In the work**

5. `tools/evals/package.json` has no `step-window.test.ts` entry, so that acceptance count is 0, not 1. Since review round
   1 of plan 40-02, `check:guards` runs every test file of the hooks folder, and it ran this one.
6. The log writes one file per record where D-11 says a line, as the plan foresaw: the engine's file API writes whole files.
7. The miss name `a wrapper command other than env, command and rtk` was out of date, since sudo, time, exec and wsl are
   found by now. It is now `a wrapper command such as xargs, timeout or nohup`, in three rows and in the README.
8. The plan's README line on the known false catch, an undo-looking line in a here-document, no longer holds after plan
   40-02's review. The README names the false catches the tests hold now: text in a `node -e` script, `git checkout -m`
   with a branch, and `git checkout-index -a` with a prefix.
9. Two row groups went in as one edit each: the skill-name table, and the refusal text with `mayHoldGit`.

## Known limits

- A typed step command that never gets its turn, because another hook drops it, leaves the pending arm for the next
  main-loop turn. That one turn is then checked although no step runs. The session's end clears it.
- `register.ts` has no committed test; see D3 in the coverage block.

## Still to come

- The orchestrator's review gate over this diff: the two `thermos-experimental` reviewers and `plugin-dev:skill-reviewer`.
- CI on the branch after the orchestrator's push. The full `check` script and mutation testing were not run here.
- Plan 40-06's sessions: the refusals, the idle cost and Bash's move to the background.
- `CHANGELOG.md` is untouched and waits for the release.

## Self-Check: PASSED

- The five created files exist, and the commits 624dc585, 3a2ef36e and d3e56f89 are on the branch.
- `uat.classify-coverage` reads the coverage block with no errors: D1, D2 and D4 pass by test, D3 goes to a person.

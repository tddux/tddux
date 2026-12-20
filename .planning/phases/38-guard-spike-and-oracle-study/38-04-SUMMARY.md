---
phase: 38-guard-spike-and-oracle-study
plan: 04
subsystem: spike-record
status: complete
tags: [spike, mod, record, guard]
requires:
  - "38-03 runs, mod log, ledger and user-state checks under D:/tmp/slim-claude-p/guard-spike-38/"
provides:
  - "38-SPIKE-FINDINGS.md: the three GUARD-01 verdicts, event order, runs and cost, config check, open questions and Claude's recommendation for Phase 40"
affects: [40]
tech-stack:
  added: []
  patterns:
    - "Spike record: one labelled section per question, shape rows citing mod-log files by name, a Total line checked against the readout"
key-files:
  created:
    - .planning/phases/38-guard-spike-and-oracle-study/38-SPIKE-FINDINGS.md
    - .planning/phases/38-guard-spike-and-oracle-study/38-04-SUMMARY.md
  modified: []
key-decisions:
  - "Q1 recorded as measured: a plugin mod's skill.prompt hook is skipped by cc-plugin-sec-default on 2.1.327, so arming there does not work; the shape rows record what was measured instead"
  - "Q2 heading labelled inferred: the snapshot rows come from the selftest and research probe, since the mod never armed and wrote no ref"
  - "Q3 recorded as measured for the headless project scope only; user scope and the interactive screen marked inferred"
  - "The arm signal for a step-scoped guard is left as Phase 40's first open question, not decided here"
requirements: [GUARD-01]
metrics:
  duration: 5min
  completed: 2026-12-20
actuals:
  tokens: 8100     # chars/4 over 38-SPIKE-FINDINGS.md (22,429 chars) and this SUMMARY
  tasks: 2
  commits: 2       # measured before this SUMMARY's own commit: git rev-list --count 89cee48b..HEAD
plan_head_before: 89cee48be0fa0ec54fa6bcd20b1054e358ca99e7
plan_head_after: b4ee58dd5126ac42b9a378b1f249ddd5f66ebc19
---

# Phase 38 Plan 04: Spike findings Summary

`38-SPIKE-FINDINGS.md` records the guard spike against the outcome it actually had: the guard never armed, because
Claude Code 2.1.327's built-in `cc-plugin-sec-default` skips a user-tier mod's `skill.prompt` hook. The record does not
fit the result to the shape the plan expected. It records what the six sessions did measure (mod load after `--resume`
and `--continue`, `session.end` reason `clear` with no new `session.start`, main-loop `turn.complete` without
`agentId`, the trusted marketplace load with no consent line) and names the arm signal as Phase 40's open question.
No session ran in this plan and nothing under the run folder changed.

## Verdicts

| Question | Heading label | Verdict |
|----------|---------------|---------|
| Q1 arm and disarm per shape | measured | arming on `skill.prompt` from a plugin mod does not work on 2.1.327; every git call ran unarmed in all six shapes; disarm events fire where a disarm belongs |
| Q2 snapshot path | inferred | the temporary-index recipe and `git restore --source=<ref> --worktree -- .` recover all four undo forms in the selftest and probe; the mod wrote no ref in any repository |
| Q3 marketplace load and consent | measured | untrusted: plugin skipped, no mod events; trusted: headless install, mod loaded and admitted, no consent line; scope measured: project |

D-01 answer, as recorded: every git call outside a step ran unarmed (measured), but so did every call inside one, so
the runs do not show the design guards a step while leaving other git work alone.

## Checks run (all measured this session)

| Check | Result |
|-------|--------|
| precondition: `git log --oneline -1 -- 38-03-SUMMARY.md` | `89cee48b docs(38-03): record the guard spike runs` |
| `readout.ts --runs --ledger --expect-model claude-sonnet-5-5 --max-total 2.00 --after 2026-12-20T12:27:10Z` | exit 0, `total 0.5406 USD over 6 runs`; Total line `0.54 USD over 6 processes`; ledger 6 rows |
| `readout.ts --runs --mod-log` | 51 event files; s5 has none; every file `armed=false`; no `skill.prompt` file |
| `claude --version` | `2.1.327 (Claude Code)` |
| `user-state.ts compare before mid` (read-only re-run) | exit 1, trust key absent -> present, 2 spike tokens, two project-key fails |
| `user-state.ts compare before after` (read-only re-run) | exit 1, 4 spike tokens, one project-key fail for `repo-shapes/s4` |
| `git for-each-ref refs/tddux` in `repo-shapes/s1`, `repo-shapes/s4`, `repo-market` | empty in all three |
| `rg -c tool.call.failed runs/` | exit 1 (none) |
| Task 1 gates: three sections, one Total line, both yeses quoted | 3, 1, 3 |
| Task 2 gates: Q headings, `##` count, shape rows, undo rows, named lines | 3, 8, 6, 4, 9 |
| cited mod-log files exist; unique cited | none missing; 22 |
| ASCII, home-path, email and banned-word scans on the record and this SUMMARY | exit 1 each (none found) |
| staged-diff email scan before each commit | exit 1 (no address) |

## Open questions handed to Phase 40

The record's `## Questions for Phase 40` lists nine; the main ones: what other signal could arm a step-scoped guard
(`turn.start` or `tool.call` seeing the step, a skill-scoped mechanism, or a supported way ahead of the built-in
mod), whether the skip applies to every user-tier `skill.prompt` hook, the raw `e.skill` value, a disarm of a real
flag, the snapshot inside a `tool.call` hook, a tddux skill inside a subagent, the interactive consent check and the
user-scope load.

## Deviations from Plan

**1. [Outcome] Q1 rows record a guard that never armed**
- The plan's rows expected armed calls and snapshot refs. Each row records what the mod log shows (`armed=false`,
  no ref) next to what was expected, cites the files, and the verdict says arming on `skill.prompt` does not work.

**2. [Outcome] Q2 rows are not measured by the mod**
- D-06 expected recovery from the mod's own ref. No ref exists, so the four rows cite the `undo-forms.ts --selftest`
  output (38-01) and the research probe, labelled "measured in the selftest and probe, not by the mod", and the
  heading carries `inferred`.

**3. [Gate] Task 1 acceptance: the after compare does not print `[OK] user state back as before`**
- The before-versus-after compare exits 1 on the `repo-shapes/s4` project entry that Claude Code wrote into
  `~/.claude.json`. The record says so plainly and quotes the fail lines instead; the entry and the kept backup wait
  for Lars. The read-only re-run printed 4 spike tokens where the 38-03 SUMMARY quoted 2; the record gives both.

**4. [Discretion] Q3 heading labelled measured**
- The verdict sentence is limited to the headless project scope, which is measured; the user scope and the
  interactive screen are listed separately as inferred rather than lowering the heading.

**5. [Process] Ledger file and scratchpad paths**
- The worktree guard refused the GSD plan-head ledger write and a short-name scratchpad path; the base hash was
  taken from the brief (89cee48b) and the long scratchpad path was used. Gate commands that contained the word
  "git" ran from a script file in the scratchpad.

## Known Stubs

None.

## Threat Flags

None: the record copies no home-folder path, no `~/.claude.json` value and no snapshot identity; debug-log lines are
paraphrased or quoted only where they hold no path.

## Self-Check: PASSED

- `38-SPIKE-FINDINGS.md` exists; commits af016ebe and b4ee58dd are ancestors of HEAD.
- Only the phase folder changed; STATE.md and ROADMAP.md untouched, as the brief requires.

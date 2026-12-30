---
phase: 41-eval-harness-and-grader-debt
plan: 04
subsystem: evals
tags: [evasion-suite, routing-gate, loop-table, node-test, typescript]

requires: []
provides:
  - one form for a text evasion entry, with every edit in `edits`
  - a refusal of an empty edit list and of the old top-level form, before any gate runs
  - each evasion family's printed fields pinned in its own test
affects: [41-05]

actuals:
  tokens: 97000
  tasks: 3
  commits: 4
plan_head_before: db3e0f4be900aacc155a00a518c6c095220e2cf6
plan_head_after: 9e4a05b1c45a4cb8f106687d74db236250e4cd63

tech-stack:
  added: []
  patterns:
    - "A table's literals live in the test beside the table; the suite's test reads the tables"

key-files:
  created: []
  modified:
    - .claude/skills/tddux-red-workspace/tools/evasions/shape.ts
    - .claude/skills/tddux-red-workspace/tools/evasions/run.ts
    - .claude/skills/tddux-red-workspace/tools/evasions/*-entries.ts (nine text families)
    - .claude/skills/tddux-red-workspace/tools/evasions/*.test.ts
    - .claude/skills/tddux-red-workspace/tools/check-rgr-routing.evasions.ts
    - .claude/skills/tddux-red-workspace/tools/check-rgr-routing.evasions.test.ts
    - .claude/skills/tddux-red-workspace/tools/loop-table/check-loop-table.ts
    - .claude/skills/tddux-red-workspace/tools/loop-table/check-loop-table.test.ts
    - .claude/skills/tddux-red-workspace/tools/loop-table/loop-table.test.ts

key-decisions:
  - "Stay-green entries go through the same edit check as evasions, since one with no edit would read as a pass"
  - "The mixed quote styles and the old row title in lib/row-guards.ts stay as they are"

patterns-established:
  - "Text evasion entry: `edits: [{ file, find, repl }, ...]`, one or more, never a file, find or repl beside it"

requirements-completed: [HARN-02]

coverage:
  - id: D1
    description: "Every text entry carries its edits in one list; an empty list and the old form are refused before any gate runs"
    requirement: "HARN-02"
    verification:
      - kind: unit
        ref: ".claude/skills/tddux-red-workspace/tools/evasions/shape.test.ts"
        status: pass
      - kind: unit
        ref: ".claude/skills/tddux-red-workspace/tools/evasions/run.test.ts"
        status: pass
    human_judgment: false
  - id: D2
    description: "The suite's result is unchanged: 68 entries, 57 caught, 0 open, 11 ceilings"
    requirement: "HARN-02"
    verification:
      - kind: integration
        ref: ".claude/skills/tddux-red-workspace/tools/check-rgr-routing.evasions.test.ts#the real suite prints each entry verdict line against the real gate, ends GREEN and leaves no temporary folder"
        status: pass
    human_judgment: false
  - id: D3
    description: "The evasion tools hash with hashFile and restore once, and the loop table is searched once per run"
    requirement: "HARN-02"
    verification:
      - kind: unit
        ref: ".claude/skills/tddux-red-workspace/tools/evasions/run.test.ts"
        status: pass
      - kind: unit
        ref: ".claude/skills/tddux-red-workspace/tools/loop-table/check-loop-table.test.ts"
        status: pass
    human_judgment: false
  - id: D4
    description: "Each printed field of each entry is pinned by a literal in its family's test, and the suite's test is under 400 lines"
    requirement: "HARN-02"
    verification:
      - kind: unit
        ref: "node --test .claude/skills/tddux-red-workspace/tools/evasions/*-entries.test.ts"
        status: pass
    human_judgment: false

duration: 100min
completed: 2026-12-30
status: complete
---

# Phase 41 Plan 04: Evasion entry form and suite test Summary

**Every text evasion entry now carries its edits in one checked list, and each family's expected records sit in that
family's own test; the suite prints exactly what it printed before.**

## Performance

- **Duration:** 100 min of clock time, 77 of them one gap around the last check run of task 3
- **Started:** 2026-12-30T10:18:23Z
- **Completed:** 2026-12-30T11:58Z
- **Tasks:** 3
- **Files modified:** 28

## Accomplishments

- One form for a text entry. An empty list, and a `file`, `find` or `repl` beside the list, are refused before any gate
  runs.
- `applyMutation` restores once, in its `finally` block, and hashes with `hashFile` of `plugin-tree.ts`. The loop table
  is searched once per run.
- `check-rgr-routing.evasions.test.ts` went from 946 lines to 270. The longest family test has 167 lines.
- The output of the suite, of `--list` and of the loop table each has the same sha256 as before the plan.

## The entry form, for plan 41-05

A text entry, in `RED/evasions/<family>-entries.ts` (RED is `.claude/skills/tddux-red-workspace/tools`), double quotes:

```ts
{
  id: "TOK1",
  tracker: "closed",
  what: "...",
  claim: "...",
  edits: [
    {
      file: beck,
      find: "...", // a string or a RegExp
      repl: "...",
    },
  ],
  verdict: "caught",
  expect: "...", // for "ceiling" and "open": `ceiling: "..."` instead
}
```

A folder entry has no `edits`: `id, tracker, what, claim, file, op, to, verdict, expect | ceiling`.

An entry that is added or changed is pinned in these places:

1. `RED/evasions/<family>-entries.test.ts`, single quotes: a literal `{ id, tracker, verdict, label, what, claim }` at
   the entry's place in the table. `label` is `expect` for a caught entry and `ceiling` otherwise. A folder entry's
   literal also has `file`, `op` and `to`.
2. The same file's test of the ceiling ids, when the verdict is or was `ceiling`.
3. `effects` in `RED/check-rgr-routing.evasions.test.ts`, in printing order: `[id, removed, added]`, with two more
   numbers per further edit. The numbers are the characters the edit takes out of its file and puts in.
4. The literal totals in the same file: 68 entries, 57 caught and 11 ceilings, in `header`, in the `--list` line, in the
   never-failing-gate test and in the real run's summary line.

## Red lines

Task 2, the refusals, before `shape.ts` changed (39 tests, 10 pass, 29 fail; most failed only because the shared test
entry had moved to the new form):

- "a text entry whose `edits` is empty ...": got ``X1 -- `file` is not a string``, wanted ``X1 -- `edits` is empty``
- "a text entry with its one edit at the top level ...": the old form was accepted, wanted ``X1 -- a text entry carries
  its `file`, `find` and `repl` inside `edits`, not beside it``
- "an `edits` that is not a list, or holds an edit without a string file ...": got ``X1 -- `file` is not a string`` five
  times, wanted ``X1 -- `edits` is not a list``, ``X1 -- edits[0] `file` is not a string`` and three like it
- "a stay-green entry with no edit is refused ...": got no problem, wanted ``[SHAPE   ] S1 -- `edits` is empty``

Task 3, six seeded changes, one per table, each put back with Edit:

| Field | Entry | Failing test | Red line |
|-------|-------|--------------|----------|
| `what` | M12 | the mode-gate entries, in order, ... | ``+ what: 'a `## Two modes` gate that admits work belonging to a SEEDED skill'`` |
| `ceiling` | M16d | the ask-class entries, in order, ... | `+ label: '... no rule that reads the whole file judges this SEEDED wording.'` |
| `expect` | M9 | the exhaustive entries, in order, ... | `+ label: 'corpus SEEDED'`, `- label: 'corpus floor'` |
| `claim` | M8b | the prose-region entries, in order, ... | `+ claim: '[cls-03] intro two-hop SEEDED'` |
| `repl` | M14b | each entry takes out of its tracked file, ... | `+ 78`, `- 71` |
| `to` | DIR2 | the skill-folder entries, in order, ..., and the test above | `+ to: 'tddux-seeded'`, `- to: 'tddux-tidy'` |

The `expect` and `repl` seeds also turned the real run red.

## Task Commits

1. **Task 1: one restore, one hash, one search** - `3d2fe7f0` (refactor)
2. **Task 2: one list of edits** - `99b63dd9` (refactor), with the spacing fix `9e4a05b1` (style)
3. **Task 3: records in the family tests** - `96796a30` (test)

## Verification

- Evasion tests and `workspace-layout.test.ts`: 123 pass, 0 fail. Suite test: 7 pass. Loop-table tests: 45 pass.
- The type check reports only the four known errors about packages that are not installed (`@stryker-mutator`,
  `@muirjs`).
- A script compared all 68 entries at the plan's base, converted to the new form, with the new tables: all equal.
- sha256 before and after: suite `d0fe5392...f9ca`, `--list` `106eb457...bdf4`, loop table `54e3d57d...6f23`.

## Declined

- **Mixed quote styles (D-05):** a cosmetic change over many files, whose price is the mutation runs it triggers. Each
  file keeps its style.
- **The old skill's name in `lib/row-guards.ts`:** the provenance table carries that row title as its historical text,
  so the guard matches what is there. Renaming both would check nothing more.

## Deviations from Plan

### Auto-fixed Issues

**1. [Rule 2 - Missing check] Stay-green entries are checked too**
- **Found during:** Task 2
- **Issue:** a stay-green entry with an empty `edits` changes nothing, so the gate stays green and the entry reads as a
  pass (threat T-41-12). The table is empty today.
- **Fix:** `refusal` runs the edit check on stay-green entries, with a test.
- **Commit:** 99b63dd9

**2. [Rule 3 - Blocking] `loop-table/loop-table.test.ts` changed though the plan does not list it**
- **Found during:** Task 1
- **Issue:** it calls `findings`, whose parameter changed.
- **Fix:** it passes the exploration.
- **Commit:** 3d2fe7f0

### Smaller differences

- `explore` was already exported; the `Exploration` type lost an export nothing used.
- `CheckedEdit` is gone, since it became the same type as `Edit`.
- The nine text tables were rewritten whole with the Write tool, not edited entry by entry; the comparison script above
  is the proof that nothing else changed.
- The comment above CLS5 said that an entry edits one file. It was reworded.
- The suite's output was compared by hash, not through a saved file.
- The worktree had no `tools/evals/node_modules`, so `npm ci --ignore-scripts --prefix tools/evals` ran once, as the
  brief ordered. No package was added.

## Issues Encountered

None.

## User Setup Required

None.

## Open

- An edit's `find` and `repl` are pinned by their character counts and by the verdict, not by their text. A rewording of
  the same length that keeps the verdict passes. This was so before the plan; the comment above `effects` now says it.
- The mutation score of 100 for the evasions, the loop table and the test code is not measured. It runs in CI after the
  orchestrator pushes.

## Next Phase Readiness

Plan 41-05 can add its entries in the form above.

## Self-Check: PASSED

The four commits are on the branch, the 28 changed files exist, and the coverage block parses with four deliverables.

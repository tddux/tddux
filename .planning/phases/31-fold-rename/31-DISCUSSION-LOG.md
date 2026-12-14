# Phase 31: Fold rename - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in 31-CONTEXT.md -- this log preserves the alternatives considered.

**Date:** 2026-12-14
**Phase:** 31-fold-rename
**Mode:** --analyze --auto (Claude, AFK run; every area auto-selected, recommended option taken)

## What the rename reaches

| Option | Pros | Cons | Selected |
|--------|------|------|----------|
| Live surfaces only; records keep the old name, read through the alias table | evidence stays as recorded; matches the lz-* rename | two names in the tree | yes |
| Rename everything, records included | one name everywhere | rewrites evidence; recorded run sets stop matching their logs | |

## Order of work

| Option | Pros | Cons | Selected |
|--------|------|------|----------|
| One atomic commit for folder + names + guards, then suites and descriptions | every commit green, bisect-safe | one large commit | yes |
| Rename in small commits | small diffs | the identity guard and the gate fail between them | |

## Parity check

| Option | Pros | Cons | Selected |
|--------|------|------|----------|
| Script with fixture tests, real comparison run once in verification | tests stay green after 31.1; the gate is reproducible | a script that is run once | yes |
| A test in the check chain | runs every time | fails on purpose from 31.1 on | |
| A one-off manual diff | no code | not reproducible, not reviewable | |

## Eval suites and the re-run

| Option | Pros | Cons | Selected |
|--------|------|------|----------|
| Prepare the run on a `git archive` of the Phase 31 commit, block on Lars, continue | later phases do not wait | verification stays human_needed until it runs | yes |
| Stop the milestone until the run is approved | parity known before 31.1 | the AFK run stalls | |

## Claude's Discretion

- Plan split within the atomic-commit rule; wording of the description lead and the CHANGELOG entry.

## Deferred Ideas

- Sonnet routing-miss description fixes (Phase 31.1 or 36); version bump (Phase 37).

# Phase 37: Release docs - Discussion Log

> Audit trail only. Decisions live in 37-CONTEXT.md.

**Date:** 2026-12-19
**Mode:** `--analyze --auto` (AFK run; every choice is Claude's, labelled; trap-quadrant items left UNRESOLVED)
**Areas:** release documents, user-scope list, EVAL-03 release re-run

## Release documents

| Option | Pros | Cons |
|--------|------|------|
| `[0.2.0]` with the docs-commit date (chosen, D-01) | meets SC1, Keep a Changelog form | date may need updating at the tag |
| keep `[Unreleased]` until the tag | no date guess | SC1 asks for "under version 0.2.0" |

[auto] Migration text: one note in the CHANGELOG, READMEs point to it (D-03, D-05).
[auto] CHANGELOG bullets checked against shipped text; the Preparatory route bullet is known stale (D-02).

## User-scope list

[auto] `rg` over `~/.claude/`, paths written as `~/.claude/...`, committed in the phase folder and given in the report;
no edits (D-08, D-09).

## EVAL-03 release re-run

| Option | Pros | Cons |
|--------|------|------|
| (a) same-day baseline | strongest evidence, matches the approved budget | grader forms differ; harness support unknown |
| (b) release arm vs fold-31 rows | about 52 runs, no harness change | cross-day |
| (c) form-independent graders only | avoids the form clash | drops green-line from the rule |

Rated high impact, confidence not high: left UNRESOLVED-1; researcher prices the options, Lars picks at a blocking
checkpoint. UNRESOLVED-2 (skill text changed after the run) defaults to listing such changes in the PR body.

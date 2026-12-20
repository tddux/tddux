# Phase 38: Guard spike and oracle study - Discussion Log

> Audit trail only. Decisions live in 38-CONTEXT.md.

**Date:** 2026-12-20
**Mode:** `--analyze --auto` (all gray areas selected; recommended option taken; tables kept for audit)

## Spike harness

| Option | Pros | Cons |
|--------|------|------|
| Reuse skill-hook-spike `run-spike.ts` (recommended) | Hooks on, multi-turn, measured on 8 sessions | Lives in D:/tmp, not versioned |
| The repository eval harness | Versioned, graded | Turns hooks off, so a mod cannot be measured |
| Interactive sessions driven by Lars | Shows real prompts | Needs Lars at the keyboard |

[auto] Selected: reuse `run-spike.ts`, Sonnet 5.5, named skill per prompt (D-03, D-04, D-05).

## Snapshot path

| Option | Pros | Cons |
|--------|------|------|
| Temporary index + commit-tree on a ref (recommended) | Tree untouched, untracked files included | More commands |
| `git stash create` | One command | Drops untracked files, the ones `git clean` deletes |
| Copy files to a temp folder | No git | Misses deletions and renames, no restore command |

[auto] Selected: temporary index, stash create as fallback (D-06).

## Marketplace load

| Option | Pros | Cons |
|--------|------|------|
| Project-scope install in the run folder (recommended) | Leaves Lars's install and login alone | Scope may differ from user scope |
| User-scope install of a test marketplace | Matches real users | Changes Lars's own setup |
| Separate config dir | Full isolation | Drops the login |

[auto] Selected: project-scope install (D-07).

## Oracle study sources

| Option | Pros | Cons |
|--------|------|------|
| Ask the sessions, then read committed files (recommended) | Sessions know their repos; files are checkable | Sessions may be busy |
| Read committed files only | No waiting | Repository paths unknown; session names do not match folder names |

[auto] Selected: ask, then read; never `.oracle/` (D-08, D-09).

## Deferred
- Hook or mod choice and the undo forms: Phase 40.

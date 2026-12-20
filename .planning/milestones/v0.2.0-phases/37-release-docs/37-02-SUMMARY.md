---
phase: 37-release-docs
plan: 02
subsystem: release-docs
tags: [doc-01, user-scope, rename, tddux-green]
status: complete
requires: []
provides:
  - "37-USER-SCOPE-TPP-LIST.md: the user-scope files that name the retired green-step skill"
affects: [lars-mode, lars-mode-hooks]
tech-stack:
  added: []
  patterns: ["rg -o search with one positive control per run; sha256 before/after over every hit file"]
key-files:
  created:
    - .planning/phases/37-release-docs/37-USER-SCOPE-TPP-LIST.md
    - .planning/phases/37-release-docs/37-02-SUMMARY.md
  modified: []
decisions:
  - "Lines that only record history (test-first.md 125 and 228) are marked as not naming the green step; every line that routes, loads, checks or describes the green skill is marked yes"
metrics:
  duration: "about 12 minutes"
  completed: 2026-12-19
actuals:
  tokens: 2200
  tasks: 2
  commits: 1
plan_head_before: 53b951236bb050c91a6f7a9f171334fb6ff39e8f
plan_head_after: 9b9262fd
---

# Phase 37 Plan 02: User-scope list of the retired green-step skill Summary

Lars gets the 15 lines in 6 files under `~/.claude/` that name `tddux-tpp` (13 of them name the green step),
found by two `rg` runs whose controls both hit; nothing under `~/.claude` changed.

Date: 2026-12-19. Requirement: DOC-01 (ROADMAP SC3). Decisions: D-08, D-09.

## Search runs

Pattern `tddux:tddux-tpp|tddux-tpp`, `rg -n -o -uu`, which prints only path, line and the matched phrase. Each run
also searched a control file outside `~/.claude` that holds `tddux:tddux-tpp`.

| Run | Scope | rg exit | Hit lines (with control) | Control hit |
|-----|-------|---------|--------------------------|-------------|
| A | the 19 top-level names of the D-08 scope that exist under `~/.claude/`, `.git` and `node_modules` skipped | 0 | 15 (14 + control) | yes |
| B | Markdown files in every `~/.claude/projects/*/memory/` folder | 0 | 2 (1 + control) | yes |

The search ran a second time after the commit and found the same hit set (only the order of the output differed).

## The list

Copied from `37-USER-SCOPE-TPP-LIST.md`, commit `9b9262fd`.

| Path | Line | Matched phrase | Names the green step | Kind |
|------|------|----------------|----------------------|------|
| `~/.claude/skills/lars-mode-hooks/context/session-start.md` | 16 | `tddux:tddux-tpp` | yes | session routing text |
| `~/.claude/skills/lars-mode-hooks/context/subagent-start.md` | 15 | `tddux:tddux-tpp` | yes | subagent routing text |
| `~/.claude/skills/lars-mode/SKILL.md` | 147 | `tddux:tddux-tpp` | yes | skill routing entry |
| `~/.claude/skills/lars-mode/references/test-first.md` | 10 | `tddux:tddux-tpp` | yes | cycle routing |
| `~/.claude/skills/lars-mode/references/test-first.md` | 17 | `tddux-tpp` | yes | red-step done criterion |
| `~/.claude/skills/lars-mode/references/test-first.md` | 23 | `tddux-tpp` | yes | green-step done criterion |
| `~/.claude/skills/lars-mode/references/test-first.md` | 33 | `tddux-tpp` | yes | skill loading rule |
| `~/.claude/skills/lars-mode/references/test-first.md` | 125 | `tddux-tpp` | no | measurement history note |
| `~/.claude/skills/lars-mode/references/test-first.md` | 170 | `tddux-tpp` | yes | run count note |
| `~/.claude/skills/lars-mode/references/test-first.md` | 191 | `tddux-tpp` | yes | expected Skill calls |
| `~/.claude/skills/lars-mode/references/test-first.md` | 200 | `tddux-tpp` | yes | call order check |
| `~/.claude/skills/lars-mode/references/test-first.md` | 213 | `tddux-tpp` | yes | batched-cycle rule |
| `~/.claude/skills/lars-mode/references/test-first.md` | 228 | `tddux-tpp` | no | grounding history note |
| `~/.claude/plans/plan-a-new-user-scope-whimsical-harbor.md` | 196 | `tddux-tpp` | yes | plan step routing |
| `~/.claude/projects/D--projects-github-LayZeeDK-lz-engineering-claude-plugins/memory/lz-tdd-marketplace-plugin-disabled-here.md` | 22 | `tddux-tpp` | yes | working-copy skill path |

The two `lars-mode-hooks/context/` files feed the routing text every session and every subagent receives, so they
are the entries most likely to misroute a green step after the upgrade (Claude's inference, not measured).

## Hash check

`sha256sum` over all 6 listed files at search time; `sha256sum -c --quiet` at the end of the plan exited 0. No
listed file changed during the plan, and no file under `~/.claude` was written by it.

## Not searched, and why

- `plugins/`: installed plugin copies that a plugin update refreshes, not Lars's own files (243 files name the old
  skill, per 37-RESEARCH.md).
- `gsd-core/` and `disabled-gsd-skills*`: GSD's own install.
- Transcripts, caches, backups, file history, `node_modules` and `.git`: records and generated files, not
  instructions Lars maintains.

## For Lars

These files under `~/.claude/` name the retired green-step skill `tddux-tpp`; from 0.2.0 the green step is
`tddux:tddux-green`. Changing them is Lars's decision, outside this repository; this plan edited none of them.

## Deviations from Plan

- The search script's `sed` rewrite was checked against `rg`'s real output first: `rg` prints home paths as
  `C:/`-style forward-slash paths, the same form `cygpath -m ~` gives, so the rewrite printed `~/.claude/...` as
  planned.
- `git diff --cached --output` wrote the staged diff to the session scratchpad by its full path; the worktree guard
  refused the short (8.3) form of that path.
- The plan-head ledger file was not written into the git folder; the base commit is recorded above from
  `git rev-parse HEAD` taken before the first commit.

Otherwise the plan ran as written.

## Self-Check: PASSED

- `.planning/phases/37-release-docs/37-USER-SCOPE-TPP-LIST.md` exists, committed in `9b9262fd`.
- Hygiene scans on the list, each with a positive control that hit: home-path scan exit 1, home-folder name scan exit 1,
  email scan exit 1, non-ASCII scan exit 1; 15 table rows, each Path starting with `~/.claude/`.
- `git show --stat HEAD` for `9b9262fd` lists only the list file; author and committer are the public gmail.

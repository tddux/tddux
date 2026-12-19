---
phase: 37-release-docs
plan: 03
subsystem: evals
tags: [eval-03, release-re-run, run-set, dry-run]
status: partial
requires: [37-01, 37-04]
provides: [evals/results/release-37/run-set.json]
key-files:
  created:
    - evals/results/release-37/run-set.json
decisions:
  - "Option (a') built: rel-doing, rel-apply at REL 9c253d50; base-doing, base-apply at tddux@0.1.1 d8d0def5; 52 planned runs"
metrics:
  started: 2026-12-19T22:01:54Z
  tasks_done: 1
  tasks_total: 3
actuals:
  tasks: 1
  commits: 1
plan_head_before: d55fa8954c0756d481a152d7d41ff5ebd8877255
plan_head_after: 55a010ddff4aec21daeaafecb01854f6c94b994e
---

# Phase 37 Plan 03: release re-run preparation (Task 1 only)

Task 1 of 3. Tasks 2 (blocking human checkpoint) and 3 (the paid run) are not started.

- BASE: d55fa8954c0756d481a152d7d41ff5ebd8877255. REL: 9c253d50f097e836fbdf89112f8123ed83bc7dd7, equal to
  `git log -1 --format=%H -- plugins/tddux` and to 37-04-REVIEW-LOG.md's `Final plugin commit:`;
  `git diff --quiet REL HEAD -- plugins/tddux` exit 0.
- planRuns probe (`probe-37-03-planruns.ts` in the session scratchpad): 52 for the committed run set, 78 for a scratch
  (a) copy, 52 for a scratch (b) copy.
- Stub dry run, 2026-12-19 22:03-22:05Z, owner phase-37-dry: run exit 0, aggregate --allow-stub exit 0, no `partial:`
  line; 52 run-level results naming stubs.ts, zero cost, 26 post.json (rel-apply 13, base-apply 13), 0 refused; Spend
  "52 runs, $0.00". The base-apply cells finished the v3 post-step path.

## Deviations

- The Evals CI check on 5813a7ca was still queued when Task 1 started (orchestrator's call: Task 1 spends nothing;
  green is checked before Task 2).
- Task 1 ran in a worktree, not the main checkout; no run folder was made in the repository (the dry run used
  D:/tmp/slim-claude-p/release-37-dry/).
- FINDINGS.md could not be written by the executor (the Write tool refused the file name for a subagent); its full
  text is drafted for the orchestrator, who writes and commits it. So run-set.json and FINDINGS.md are two commits,
  not one.

---
phase: 37-release-docs
plan: 03
subsystem: evals
tags: [eval-03, release-re-run, run-set, dry-run]
status: complete
requires: [37-01, 37-04]
provides: [evals/results/release-37/run-set.json, evals/results/release-37/FINDINGS.md, evals/results/release-37/RESULTS.md]
key-files:
  created:
    - evals/results/release-37/run-set.json
    - evals/results/release-37/FINDINGS.md
    - evals/results/release-37/RESULTS.md
decisions:
  - "Option (a') built: rel-doing, rel-apply at REL 9c253d50; base-doing, base-apply at tddux@0.1.1 d8d0def5; 52 planned runs"
  - "Lars approved (a') ('Which EVAL-03 option to buy: OK') and pre-approved the recommended runs ('Pre-approve all paid milestone runs as recommended'), recorded in FINDINGS ## Ruling"
metrics:
  started: 2026-12-19T22:01:54Z
  completed: 2026-12-19T22:58:00Z
  tasks_done: 3
  tasks_total: 3
actuals:
  tasks: 3
  runs: 52
  reruns: 0
  spend_usd: 11.10
plan_head_before: d55fa8954c0756d481a152d7d41ff5ebd8877255
plan_head_after: 8598272b
---

# Phase 37 Plan 03: release re-run (EVAL-03)

The release build REL 9c253d50 was re-run against tddux@0.1.1 on the doing and apply green cases, Sonnet 8 and Opus 5
runs per cell, 52 runs in two heavy-lock parts. The pass rule set before any run is met: none of the 24 comparable
grader rows reads below its 0.1.1 interval, and none of the release `green-line` rows is below its flag bound.

## Task 1: run set and dry run

- BASE: d55fa8954c0756d481a152d7d41ff5ebd8877255. REL: 9c253d50f097e836fbdf89112f8123ed83bc7dd7, equal to
  `git log -1 --format=%H -- plugins/tddux` and to 37-04-REVIEW-LOG.md's `Final plugin commit:`;
  `git diff --quiet REL HEAD -- plugins/tddux` exit 0 before each part.
- planRuns probe: 52 for the committed run set, 78 for a scratch (a) copy, 52 for a scratch (b) copy.
- Stub dry run, 2026-12-19 22:03-22:05Z, owner phase-37-dry: run exit 0, aggregate --allow-stub exit 0, no `partial:`
  line; 52 run-level results, zero cost, 26 post.json, 0 refused.

## Task 2: checkpoint

Lars's ruling and pre-approval are quoted in `evals/results/release-37/FINDINGS.md`, section Ruling.

## Task 3: the paid run

| Part | Model | Runs | Time (UTC) | Spend |
|---|---|---:|---|---:|
| 1 | claude-sonnet-5-5 | 32 | 22:25-22:40Z | 4.51 USD |
| 2 | claude-opus-5-5 | 20 | 22:41-22:54Z | 6.58 USD |

Total 11.10 USD against the 11.33 USD estimate and the 20 USD stop; no refused, set-aside or rerun runs. The full
comparison table and its caveats are in FINDINGS, section "Comparison under the pass rule". The phase verdict is the
gsd-verifier's.

## Deviations

- The Evals CI check on 5813a7ca was still queued when Task 1 started (orchestrator's call: Task 1 spends nothing;
  green was checked before Task 3, at c56c115f).
- Task 1 ran in a worktree; Task 3 ran from the main checkout by the orchestrator, with run-set.json narrowed per part
  in the working tree and restored to the committed version afterwards (`git diff --quiet` exit 0).
- FINDINGS.md could not be written by the executor (the Write tool refused the file name for a subagent); the
  orchestrator wrote and committed it.
- Found after the rule was set: the milestone review (round 1, G4 F1) showed that `count-matches` needs the house
  GREEN line, so its rows mix reporting with substance. The verdict holds with those rows left out.

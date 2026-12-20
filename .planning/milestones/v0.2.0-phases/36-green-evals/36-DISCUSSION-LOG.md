# Phase 36: Green evals - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md -- this log preserves the alternatives considered.

**Date:** 2026-12-18
**Phase:** 36-green-evals
**Mode:** `--analyze --auto` (Claude picked the recommended option; no question went to Lars)
**Areas discussed:** suite layout, integrity grader mechanics, apply case fixtures, undo hashes, results and spend

---

## Suite layout

| Option | Description | Selected |
|--------|-------------|----------|
| New `-kinds` suites | doing and routing kind cases in their own suites | yes |
| Add to existing suites | extend `doing-tddux-green` and `routing-tddux-green` | |

**Choice:** new suites, so earlier records stay comparable (D-01, D-02).

## Integrity grader mechanics

| Option | Description | Selected |
|--------|-------------|----------|
| New grader types reading a post-session record | `tests_unchanged`, `count_matches`, `held_out_passes` in grade.ts | yes |
| A separate post-grade script | checks outside the grader framework | |

**Choice:** new grader types. One grading path, and aggregation sees them like any grader (D-06 to D-09).

## ESLint and Prettier template versus srvx (R3 b)

| Option | Description | Selected |
|--------|-------------|----------|
| srvx | existing template with oxlint, oxfmt, tsc, Vitest | yes |
| New gilded-rose ESLint and Prettier overlay | new dependencies and a new lockfile | |

**Choice:** srvx (D-13).

## Arms for R3 apply cases

| Option | Description | Selected |
|--------|-------------|----------|
| With-skill arm only | behaviours exist only in the skill | yes |
| Both arms | doubles cost for a baseline that measures nothing asked | |

**Choice:** with-skill only (D-16).

## Undo hashes (R6)

| Option | Description | Selected |
|--------|-------------|----------|
| Before and after the session, plus a hash timeline if research confirms project hooks load | | yes |
| Reconstruct undos from the transcript's edits | fragile, needs intent the transcript does not hold | |

**Choice:** D-17.

## Claude's Discretion

Prompts, overlays and kata per kind case; routing ask wording; held-out values; the `raw/post.json` layout.

## Deferred Ideas

ESLint and Prettier template; per-tool-call hash timeline if research rules it out.

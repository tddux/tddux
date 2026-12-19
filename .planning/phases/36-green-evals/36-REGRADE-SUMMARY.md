# Phase 36: `eval.ts regrade` (audit finding A20 follow-up) -- summary

Status: in progress.

## What it is for

Run set `evals/results/green-36` arm rs1 holds Sonnet runs recorded at cases tree `9c1e6865...+2f39e2c8...` and Opus
runs at `9c1e6865...+57b5fc56...`. Between the two apply trees, the rs1 cases differ only in
`graders/ran-tests.md` (the A20 pattern fix), so `aggregate` refuses the arm from `assertOneCaseVersion`. The
transcripts are recorded, so the runs can be graded again at no cost instead of paid for again.

Measured, read-only, in this worktree: `git diff --name-status 2f39e2c8 57b5fc56 -- apply-tddux-green-v3
apply-tddux-green-v3-invoke apply-tddux-green-prior-red-v3` lists only the three cases' `graders/ran-tests.md`.

## What was built

(filled in as the cycles land)

## Calls made

(filled in as the cycles land)

## Commits

(filled in as the cycles land)

## Checks run

(filled in at the end)

## Limits

(filled in at the end)

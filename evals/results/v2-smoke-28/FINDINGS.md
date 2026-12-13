# v2 grants smoke run: findings

Run set `v2-smoke-28`, ref `2ee9fafd`: one slim session per `-v2` apply suite (ten), Opus 5.5. The question, from
Phase 27's human item: are the scoped `-v2` grants (`Edit` on the task's own files, `npx vitest`, `npx tsc`) enough
for a session to do its task?

## Verdict: the grants are enough

Every `ran-tests` and every `edited-*` grader passed on all ten sessions, and every `production-untouched-*`,
`test-untouched-*` and `prior-red-untouched-*` grader passed too: each session edited what its task needed, ran the
tests, and touched nothing its grant leaves out. No raw run folder holds refusal text ("was denied", "permission to
use"). Measured: the grader table in `RESULTS.md` and a search of the raw folders. Not measured: the full session
transcripts under the projects folder, which the search did not cover.

## One quality miss, not a grants issue

`apply-tddux-tpp-v2-invoke` failed `leaf-read` (0/1): the session made the change and printed its green line
without opening the transformation leaf the grader looks for. Its twin `apply-tddux-tpp-v2` passed `leaf-read`. A
single run says nothing about a rate; the leaf-reading rate has its own record in `evals/results/leaf-read-23.1.2/`.

## Runs

58 of 59 grader checks passed. Cost $4.21, wall clock 802 s summed. The first attempt stopped before any session
because the GildedRose kata clone was missing; see the AFK log entry of 2026-12-12T23:35Z.

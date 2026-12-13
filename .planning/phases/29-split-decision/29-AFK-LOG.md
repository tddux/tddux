# Phase 29 AFK run log

Lars, 2026-12-13: "/lars-mode You are running in AFK mode with a 2-agent cap." (after a usage-limit reset; Pro plan,
no Fable credits).

## Contract (Claude's)

- **Goal:** take Phase 29 "Split decision" as far as it goes without Lars: plan it (`/gsd-plan-phase 29`, plans pass
  `gsd-plan-checker`), then execute every step before the metered run: the three variant refs, their descriptions and
  review, the case set and suites with their generator and drift check, the stubs dry run, and the count-and-cost
  presentation.
- **Finish condition:** Phase 29 plans committed and passed by the plan checker; executed with `node --test` on the
  new `tools/evals` code green, the stubs dry run exit 0 over every cell, the paid run complete (every cell's runs
  graded from the CLI's own records, Pass@3 and Pass^3) and `29-DECISION.md` drafted with Claude's recommendation for
  Lars to rule on. Or: a written-up dead end, or a usage-limit stop with the run resumable.
- **Priority order:** correctness of the measurement > staying within the usage budget (Pro plan, no Fable) >
  breadth.
- **Paid run approved:** Lars, 2026-12-13 11:18Z: "Approve paid run but ensure that it is as resumable as possible in
  case it hits a usage limit". So SPEC R5's gate is passed in advance: the run goes ahead once the stubs dry run is
  green, with the count and cost still written down first. It must be resumable: one result file per run written as
  it finishes, `run-set.ts` set-aside and resume so a restart re-pays only unfinished runs, parts of at most 30
  minutes under the heavy lock, and a usage-limit stop recorded as unfinished, never as a failed run.
- **Gates that hold:** merges, tags, releases, filings, deletes of what Claude did not create, changes outside the project. Variant
  branches stay local and unpushed (D-01). Fable seats run on Opus.
- **Concurrency:** at most 2 agents at once (Lars, 2026-12-13: "Lower to 2-agent cap"; briefly 3 after "Raise the
  agent cap to 3").
- **Reviews:** Lars, 2026-12-13: "Use /lars-review-agent-instructions where applicable" -- every skill description and
  body on the variant branches, and every eval case (`prompt.md`, graders) in the new suites, is reviewed with it
  before the dry run; findings that would change triggering or grading are fixed first (D-05).
- **Escape hatch:** if truly stuck, stop and write up why here.

## Grounding artifacts

`29-SPEC.md`, `29-CONTEXT.md`, `.planning/REQUIREMENTS.md` (SPLIT-*, KIND-01), `.planning/ROADMAP.md` Phase 29,
`.planning/PROJECT.md` Core Value and Key Decisions, AGENTS.md, memory rules on evals (eval-run approval gate, heavy
lock, slim claude -p on a packaged copy).

## Decision log (append only; stamped with `date -u`)

| UTC | Call (Claude's unless quoted) | Evidence |
|-----|------|----------|
| 2026-12-13T11:09Z | Research before planning (the workflow's ask, answered from evidence): ROADMAP flags Phase 29 for research and no RESEARCH.md exists | init: has_research false |

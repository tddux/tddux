# v0.2.1 AFK run log

Lars, 2026-12-30 (02:00 CET): "/lars-mode You are running in AFK mode overnight".

## Contract (Claude's)

- **Goal:** take milestone v0.2.1 (Phases 40-43) as far as it goes without Lars. Phase 40: plans 40-03 to 40-08. Then
  per phase, by the Pre-planning lines in ROADMAP.md: 41 discuss, 42 spec then discuss, 43 discuss
  (`/gsd-spec-phase <N> --auto`, `/gsd-discuss-phase <N> --analyze --auto`); then plan, execute, verify, code review
  (and `--fix`), secure, validate, extract learnings. Last, the milestone audit, the `/lars-review` round named in
  AGENTS.md, and the milestone PR as a draft.
- **Finish condition:** Phases 40-43 complete in ROADMAP.md, each with VERIFICATION passed, REVIEW, SECURITY
  (threats_open 0) and VALIDATION committed; Evals check, Evals mutation and Workspace mutation green in CI at the
  branch tip; the review round's findings resolved or recorded; a draft PR open. Or: a stop at a gate below with
  everything before it done.
- **Priority order when goals pull apart:** (1) the Core Value's transformation-priority choice stays correct and
  usable; (2) the human-only gates; (3) gate and test integrity, never loosening a check to get green; (4) progress
  through the phases in order.
- **Paid runs Lars has approved:** plan 40-06, 9 Sonnet sessions, hard stop 1.50 USD, with a temporary user-scope
  install of the probe plugin; plan 40-07, 5 sessions, hard stop 0.80 USD ("1-2: OK", 2026-12-30, STATE.md).
- **Gates that still hold:** every other metered run (Phase 42's changed and new cases, Phase 43's re-measure of about
  5.5 USD), merging a PR, tags, releases, filings, and deletes of things Claude did not create. Each is prepared in
  full, listed under Open for Lars, and the run goes on with work that does not depend on it. Pushes of verified work
  are allowed.
- **Limits:** at most 2 agents at once (Lars, 2026-12-30: "Use a 2-agent cap"); heavy local work only in heavy-lock slots of at most 30
  minutes, whole suites and mutation in CI; trap-quadrant questions of Phases 40, 42 and 43 go to the `oracle` agent;
  every skill or agent-instruction change gets the instruction-file review.
- **Escape hatch:** if truly stuck, stop, write up why here, and leave the tree clean.

## Open for Lars

None yet.

## Decision log (append only; stamped with `date -u`)

| UTC | Call (Claude's unless quoted) | Evidence |
|-----|------|----------|
| 2026-12-30T01:00Z | AFK contract written with plan 40-03 in flight in its own worktree | Lars's AFK instruction above |
| 2026-12-30T01:00Z | Windows is set to sleep after 5 idle minutes on mains, so a background process of this session asks it to stay awake for 10 hours. No power setting changed; the request ends with the process | `powercfg /query`; the process's own output |
| 2026-12-30T01:00Z | Probe harness for 40-06 and 40-07 rebuilt in `C:/tmp/slim-claude-p/guard-40` as one shared `harness.ts` with an entry file per set, where the plans copy `run-spike.ts`. Dry run, ledger refusal and working-folder refusal proved free; no session has run | type-check exit 0; ledger control exit 2 |

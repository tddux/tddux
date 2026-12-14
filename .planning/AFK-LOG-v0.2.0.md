# v0.2.0 AFK run log

Lars, 2026-12-14 (02:42 CET): "/lars-mode You are running in AFK mode overnight with Fable credits and a 2-agent cap.
Continue through the entire milestone".

## Contract (Claude's)

- **Goal:** take milestone v0.2.0 (Phases 30, 31, 31.1, 32-37) as far as it goes without Lars: per phase,
  `/gsd-spec-phase <N> --auto` (Phase 30 done, 181223dc), `/gsd-discuss-phase <N> --analyze --auto`,
  `/gsd-plan-phase <N>`, `/gsd-execute-phase <N>`, then verify -> `/gsd-code-review` (+ `--fix`) -> secure -> validate
  -> extract learnings (AGENTS.md); then the milestone audit, the `/lars-review` round (code review with
  `/thermos-experimental:thermos-claude` and `/open-code-review:delegate-review`, security with `/security-review` and
  `/security-audit:security-audit`), and the milestone PR as a draft (lars-pr plus the GSD template).
- **Finish condition:** every phase 30-37 marked complete in ROADMAP.md with VERIFICATION passed, REVIEW, SECURITY
  (threats_open 0) and VALIDATION committed, the full `tools/evals` `npm run check` green (run under the heavy lock or
  in CI), the `/lars-review` round's findings resolved or recorded, and a draft PR open -- or a stop at a gate below
  with everything before it done.
- **Priority order when goals pull apart:** (1) the Core Value's transformation-priority choice stays correct and
  usable (CLAUDE.md); (2) the human-only gates; (3) gate and test integrity (never loosen a check to get green);
  (4) progress through the phases in order.
- **Gates that still hold:** every metered eval run waits for Lars's yes on its exact run count and cost (Phase 31's
  TPP-parity re-run, Phase 36's green evals, Phase 37's release re-run): prepare it fully, record it under Blocked on
  Lars, and continue with work that does not depend on its result. Merging a PR, tags, releases, filings and deletes
  of things Claude did not create wait for Lars. Pushes of verified work are allowed (afk-run playbook step 6).
- **Limits:** at most 2 agents at once; heavy work only in heavy-lock slots of at most 30 minutes, with notices to
  peers (`/lars-shared-machine`); questions in the trap quadrant go to the `oracle` agent first (AGENTS.md); every
  `SKILL.md` or reference change gets the instruction-file review (thermos-claude pair plus plugin-dev
  skill-reviewer).
- **Escape hatch:** if truly stuck, stop, write up why here, and leave the tree clean.

## Decision log (append only; stamped with `date -u`)

| UTC | Call (Claude's unless quoted) | Evidence |
|-----|------|----------|
| 2026-12-14T01:42Z | AFK run contract written; starting at Phase 30 discuss (spec committed 181223dc) | Lars's AFK instruction above |

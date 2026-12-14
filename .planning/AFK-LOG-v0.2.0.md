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
| 2026-12-14T01:43Z | Pushed gsd/v0.1.2 to origin (new remote branch) so CI can run mutation for gate changes | afk-run step 6: pushes not gated |
| 2026-12-14T01:58Z | Phase 30 discuss (--analyze --auto): 12 decisions, none in the trap quadrant (repository tooling, reversible, research-backed); CONTEXT 17500e3b | 30-CONTEXT.md |
| 2026-12-14T01:44Z | Correction: the two rows above carry hand-typed times (01:43Z, 01:58Z); the clock read 01:44Z when they were written. Rows from here are stamped from `date -u` | `date -u` at 01:44Z |
| 2026-12-14T01:52Z | Lars: "Decide whether to use /gsd-spec-phase <phase-number> --auto or /gsd-discuss-phase <phase-number> --analyze --auto for each phase", then "...and/or". Per-phase choice recorded in ROADMAP.md (Every phase paragraph) and the rule in AGENTS.md: 30 both (done), 31 discuss, 31.1 both, 32 both, 33 both, 34 discuss, 35 spec, 36 discuss, 37 discuss | Lars's messages |
| 2026-12-14T01:46Z | Correction: the row above was hand-stamped 01:52Z; `date -u` read 01:46Z at commit cf9e2ea5. PROJECT.md Key Decisions row on spec-before-discuss updated to the per-phase rule | `date -u` |
| 2026-12-14T02:01Z | Lars: "Add and review user-scope rules/references on spec-phase vs. discuss-phase when using GSD Core". Section added to `~/.claude/references/gsd-house-rules.md`, three review passes, committed dff4e84 in ~/.claude; AGENTS.md now points to it (90bc005f). Open proposal for Lars: a PreToolUse hook blocking plan-phase while CONTEXT.md holds an UNRESOLVED entry | review reports in the session |
| 2026-12-14T02:01Z | Phase 30 research (ea8a3092): the reverse check as D-04 scoped it fails 9 shipped role sentences; decided D-13 (measured role-sentence ledger, shipped text unchanged), D-14..D-16. Tooling, reversible: not trap quadrant | 30-RESEARCH.md |
| 2026-12-14T02:55Z | Phase 30 planned (31fb6d17; plan check 0 blockers, 30-01 split on its warning; STATE hand-repaired a3886fdf after state.planned-phase wrote an em dash and Phase 29's name). Execute: executors run in worktrees as in Phase 29 (the isolation guard requires it), node_modules by junction, never an install; merge back by exact branch name | execute-phase isolation guard; 29-01-SUMMARY |
| 2026-12-14T03:21Z | Waves 1-2 merged (3ffb8ed5, e93a0cfc, a740a247): gate 219 rows, 383 tests, cycle logs accepted against transcripts. thermos-claude on wave 2: 0 blockers; fixing quality F1 (one edge rule per kind), F2 (caller-supplied noun; the hygiene list stays because GATE-02 names it), F3, deep Low 1 (markup before the slug, plus an evasion entry); recording deep Low 2 (count floors per D-10; the unit test pins tpp->red) and Low 3 (fails closed) | review reports in the session |
| 2026-12-14T03:29Z | Wave 2 review fixes in (94e4e62b..ba7d087f), re-checked: gate 219 rows 0 FAIL, evasions 41 caught / 0 open / 7 ceiling (new M11d), 395 tests pass. The evasion base is now 48 entries, so 30-04 and 30-05 expected totals each move up by one (30-05 end state 56 entries, 48 caught, 8 ceiling). Two agents committed with a stale message file left in the shared scratchpad and amended it before any push: brief agents to use uniquely named message files | fixer report; re-run |
| 2026-12-14T03:54Z | Plan 30-04 merged (cb9b9680): reverse coverage check with the 9-sentence ledger and token-collision checks; gate 229 rows, evasions 42 caught / 6 ceiling (M16 moved from ceiling to caught by the new coverage row), 642 tests. 30-05 now counts from 48 entries / 42 caught / 6 ceiling. D-13 ledger goes to Lars at the review gate | 30-04-SUMMARY; re-run |
| 2026-12-14T04:17Z | thermos-claude on 30-04: deep reviewer proved two Medium gaps by running the gate on mutated copies (a sentence holding any class token counted as covered whatever it routed; M16's closure claimed more than the slug-in-branch fixture). Fixed e0f0b0e9..2e3330ff: coverage now requires the covering class's seam owner to match the affirmed destination; M16 back to ceiling, M16b/CLS6 caught, M16c/M16d/CLS6b ceilings; quality S1-S4 refactors (registry in ask-classes.ts, shared surface reads in context.ts). Re-run: gate 229 rows 0 FAIL, evasions 53 entries 43 caught / 0 open / 10 ceiling, 644 tests. Coverage stays scoped to parsed branches (D-13); lead-in and item-2 catch-alls are ceilings | 30-REVIEW-W3-FIXES.md; re-run |
| 2026-12-14T04:40Z | Plan 30-05 merged (0e76f6bd): 8 evasion entries (DIR1, DIR2, COV1, COV2, COL1, EDG1, EDG2 caught, each shown to depend on its row; COL2 ceiling after its first candidate was caught by another row) plus the folder-operation kind; 61 entries / 50 caught / 11 ceiling, 659 tests. All 5 plans done; next is the CI mutation loop (push triggers Workspace mutation full run; Evals mutation forced by dispatch) | 30-05-SUMMARY; re-run |
| 2026-12-14T06:05Z | Phase 30 post-chain so far: verify human_needed (e71ccdda; N1-N6 narrowings and the no-loosening judgment go to Lars); gsd-code-review 3 warnings (2748ce4e), all fixed d89d66bf..e407eef2; security audit 21/23 closed, 0 blocking; T-30-10 was a real floor loosening from the WR-02 fix (floors counted over every .md), restored to SKILL.md-only counting (2c55ddf2, entry EDG4 caught), T-30-11 ceiling M11f (7d4bb844). Gate 229 rows, evasions 66 / 55 caught / 11 ceiling, 669 tests. Forced Evals mutation 49213976221 on fc89ddf7: shard i 95.39 and shard h 99.23; the one Phase 30 survivor (step-skills.ts sort, equivalent on scandir and NTFS) gets the repo's existing disable reason; the other 129 survivors are in Phase 29 eval tools (first-skill.ts 102, variants.ts 14, green-asks.ts 9, grade.ts 3, check-names.ts 1) and are owed by the milestone (mutation 100 at milestone end) | CI log; re-run |
| 2026-12-14T06:16Z | SECURITY 30 verified, threats_open 0 (fee65dec). thermos-claude over 761b8b7f..791a5809 (the wave 3 fixes, 30-05 and the review/audit fixes had no pair review yet): deep reviewer proved a slug-less lettered reference other than "is (x)" passes coverage (Medium); quality reviewer found three Mediums (texts and markdown hold the same files and editSurface misses the hand-off rule; `also` special case; entry files split by size). Fixing all, plus routeOf to lib/routing and the run.ts restore/undo Lows (one is IN-02); recording the descriptive-hand-off Low (fails closed). Workspace refactor-rest survivor on fc89ddf7 was an equivalent mutant, disabled with reason (791a5809) | review reports in the session |
| 2026-12-14T06:53Z | Wave 5 fixes in (97bbfff7..0bf3f7f2): one Markdown map, edits as a list, entry modules by rule family, routeOf in lib/routing, run.ts restore/undo fixes (IN-02 closed), and B1. B1 as briefed failed the three shipped "None of (a) through (d)" residual sentences, so the fixer stopped; Claude's call (tooling, reversible, high confidence): exempt only sentences matching the parser's existing residualMarkerRe, NOT any "(x) through (y)" range (that would let "goes to (a) through (b)" pass); every other lettered reference outside "is (x)" leaves the sentence UNCOVERED; entry CLS7 caught and shown to depend on the fix. Gate 229 rows, evasions 67 / 56 caught / 11 ceiling, tests pass. Report the residual-marker exemption to Lars | 30-REVIEW-W5-FIXES.md; re-run |

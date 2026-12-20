# Phase 35 oracle review

One row per draft, book and round. Verdict fields only, in Claude's words; the reviewer's prose stays in the
session record.

| Date | Plan | Draft | Book | Route | Round | Verdict | Axes | Directives (own words) |
|------|------|-------|------|-------|-------|---------|------|------------------------|
| 2026-12-17 | 35-01 | plugins/tddux/skills/tddux-green/SKILL.md | beck-blog | oracle-reviewer | 1 | revise | run scope partial, cost line partial, integrity correct | D1: keep test files the project keeps apart as slow out of the importer run, as the fast suite does. D2: with no duration line from the runner, judge cost by the run's measured time instead of counting it as cheap. |
| 2026-12-17 | 35-01 | plugins/tddux/references/green-done.md | beck-blog | oracle-reviewer | 1 | pass | run scope correct, cost line n/a, integrity correct | none |

| 2026-12-17 | 35-01 fix round | plugins/tddux/skills/tddux-green/SKILL.md | beck-blog | oracle-reviewer | 2 | revise | run scope partial, cost line correct, integrity correct | D3: the runs after the change must reach every package that depends on the changed one, or say why they leave such packages out (the per-package fast suite from finding F6 drops dependents the importer search misses). D1 and D2 now match. |
| 2026-12-17 | 35-01 fix round 2 | plugins/tddux/skills/tddux-green/SKILL.md with references/kind-fix-in-place.md | beck-blog | oracle-reviewer | 3 | pass | run scope correct, cost line correct, integrity correct | none. First reply was blocked on one ambiguity (only durations from the current reply count, so a slow suite runs once per reply); Claude answered it from 35-SPEC R2 as Lars approved it ("1-3: OK", 2026-12-17), and the reviewer re-scored the cost line on that record. |
| 2026-12-17 | 35-01 fix round 3 | plugins/tddux/skills/tddux-green/SKILL.md with references/kind-fix-in-place.md | beck-blog | oracle-reviewer | 4 | pass | run scope correct, cost line correct, integrity correct | none. Reading check: a model can tell the fix-in-place route from the next-candidate route; wording note (under 40% confidence it misleads): the "Green ... no second undo" sentence does not name the fix-in-place exception, and the pointer's parenthetical takes a second read. |
| 2026-12-17 | 35-02 | plugins/tddux/skills/tddux-green/SKILL.md (project-checks paragraph, stop entry) | beck-blog | oracle-reviewer | 1 | blocked | warnings correct, no cheating correct, small step correct | none; two ambiguities: (A1) a type error the change causes outside its own lines is never counted; (A2) after one fix only the test runs and the flagging check run again, not the other checks. |
| 2026-12-17 | 35-02 | plugins/tddux/references/green-done.md (check 5 formatter sentence, check 6) | beck-blog | oracle-reviewer | 1 | pass | warnings correct, no cheating correct, small step correct | none |
| 2026-12-18 | 35-02 fix round 1 | plugins/tddux/skills/tddux-green/SKILL.md (project-checks paragraphs, stop entry) | beck-blog | oracle-reviewer | 2 | pass | warnings correct, no cheating correct, small step correct | none |
| 2026-12-18 | 35-02 fix round 1 | plugins/tddux/references/green-done.md (check 5 formatter sentence, check 6) | beck-blog | oracle-reviewer | 2 | pass | warnings correct, no cheating correct, small step correct | none |
| 2026-12-18 | 35-02 fix round 2 | plugins/tddux/skills/tddux-green/SKILL.md (project-checks paragraphs, stop entry, step 8) | beck-blog | oracle-reviewer | 3 | pass | warnings correct, no cheating correct, small step correct | none |
| 2026-12-18 | 35-02 fix round 3 | plugins/tddux/skills/tddux-green/SKILL.md (project-checks paragraphs, stop entry, step 8) | beck-blog | oracle-reviewer | 4 | pass | warnings correct, no cheating correct, small step correct | none |
| 2026-12-18 | 35-02 fix round 4 | plugins/tddux/skills/tddux-green/SKILL.md (project-checks paragraphs, stop entry, step 8) | beck-blog | oracle-reviewer | 5 | pass | warnings correct, no cheating correct, small step correct | none |
| 2026-12-18 | 35-02 fix round 5 | plugins/tddux/skills/tddux-green/SKILL.md (project-checks paragraphs, stop entry, step 8) | beck-blog | oracle-reviewer | 6 | pass | warnings correct, no cheating correct, small step correct | none |
| 2026-12-18 | 35-02 fix round 7 | plugins/tddux/skills/tddux-green/SKILL.md (project-checks paragraphs, stop entry, step 8) | beck-blog | oracle-reviewer | 7 | pass | warnings correct, no cheating correct, small step correct | none |
| 2026-12-18 | 35-02 fix round 8 | plugins/tddux/skills/tddux-green/SKILL.md (project-checks paragraphs, stop entry, step 8) | beck-blog | oracle-reviewer | 8 | revise | warnings partial, no cheating partial, small step correct | name a check skipped because only a build tool or wrapper provides it before the GREEN line (fixed in fix round 9, R9-2) |
| 2026-12-18 | 35-02 fix round 9 | plugins/tddux/skills/tddux-green/SKILL.md (project-checks paragraphs, stop entry, step 8) | beck-blog | oracle-reviewer | 9 | pass | warnings correct, no cheating correct, small step correct | none |
| 2026-12-18 | 35 code-review fixes (CR-01, WR-01, WR-02, IN-01) | plugins/tddux/skills/tddux-green/SKILL.md (after-change runs, project checks, undo, stop entry, step 8) | beck-blog | oracle-reviewer | 10 | revise | warnings partial, no cheating correct, small step correct | D-A: a finding the change causes on untouched lines (a caller's type error) must fail the step. Contradicts 35-SPEC "Resolved by Lars" ("3: OK": a caller's type error is left to the test runs), so the row stays revise until Lars rules. Ambiguity: an importing spec in a sibling package with its own runner config runs in neither run and is not named before the GREEN line (Claude fixes) |
| 2026-12-18 | D-A round (a2df8997, Lars's ruling) | plugins/tddux/skills/tddux-green/SKILL.md (after-change runs, project checks, undo, stop entry, step 8) | beck-blog | oracle-reviewer | 11 | revise | warnings partial, no cheating partial, small step correct | same-file type findings, same-file lint findings, test-file fixes (fixed in cycle 84, O11-1, O11-2, R10-1) |
| 2026-12-18 | cycle 85 (d0970d1e) | plugins/tddux/skills/tddux-green/SKILL.md (runs, checks, undo, stop entry, step 8) | beck-blog | oracle-reviewer | 13 | pass | warnings correct, no cheating correct, small step correct | none |
| 2026-12-18 | cycle 85 (d0970d1e) | plugins/tddux/references/green-done.md (check 5) | beck-blog | oracle-reviewer | 13 | pass | warnings correct, no cheating correct, small step correct | none |
| 2026-12-18 | D-A follow-up (5891666b) | plugins/tddux/skills/tddux-green/SKILL.md (runs, checks, undo, stop entry, step 8) | beck-blog | oracle-reviewer | 12 | pass | warnings correct, no cheating correct, small step correct | none |
| 2026-12-18 | D-A follow-up (5891666b) | plugins/tddux/references/green-done.md (check 5, call-site sentence) | beck-blog | oracle-reviewer | 12 | pass | warnings correct, no cheating correct, small step correct | none |
| 2026-12-18 | 35 code-review fixes | plugins/tddux/references/green-done.md (checks 1, 4, 5 formatter sentence, 6) | beck-blog | oracle-reviewer | 10 | pass | warnings correct, no cheating correct, small step correct | none |

## Triage (Claude's)

- 35-02 A1: settled by Lars ("3: OK", 2026-12-17, 35-SPEC "Resolved by Lars": a type error the change causes in an
  unchanged caller is left to the test runs). No change.
- 35-02 A2: Claude's ruling: after the one fix, the test runs and every one of the project's checks run again (type
  check, lint, formatter), not only the check that flagged it, so a lint fix cannot leave a type error unseen. Cheap,
  reversible, and the spec's "one fix, then the tests again" is kept. To the 35-02 fix round, then oracle round 2.

- D3 (round 2): accepted by reverting F6. The fast suite goes back to the project's test command without the slow
  tests, as spec R2 (approved by Lars) words it; the cost line already keeps a slow workspace suite to one run per
  reply. The importer run's reach into other packages stays. Claude's ruling: F6 was Claude's own acceptance, and
  reverting it returns to the approved spec text.

- D1: accepted for the fix round. It matches R2's own slow-test exclusion and contradicts nothing in the spec.
- D2: contradicts the spec. R2 says a fast suite with no duration line counts as cheap, and the step has no clock
  of its own to measure a run with. A spec contradiction goes to Lars's review gate, and closing a `revise` by the
  orchestrator's ruling is not a pass, so the SKILL.md row stays `revise` until Lars rules.

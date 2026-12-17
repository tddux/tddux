# Phase 35 oracle review

One row per draft, book and round. Verdict fields only, in Claude's words; the reviewer's prose stays in the
session record.

| Date | Plan | Draft | Book | Route | Round | Verdict | Axes | Directives (own words) |
|------|------|-------|------|-------|-------|---------|------|------------------------|
| 2026-12-17 | 35-01 | plugins/tddux/skills/tddux-green/SKILL.md | beck-blog | oracle-reviewer | 1 | revise | run scope partial, cost line partial, integrity correct | D1: keep test files the project keeps apart as slow out of the importer run, as the fast suite does. D2: with no duration line from the runner, judge cost by the run's measured time instead of counting it as cheap. |
| 2026-12-17 | 35-01 | plugins/tddux/references/green-done.md | beck-blog | oracle-reviewer | 1 | pass | run scope correct, cost line n/a, integrity correct | none |

## Triage (Claude's)

- D1: accepted for the fix round. It matches R2's own slow-test exclusion and contradicts nothing in the spec.
- D2: contradicts the spec. R2 says a fast suite with no duration line counts as cheap, and the step has no clock
  of its own to measure a run with. A spec contradiction goes to Lars's review gate, and closing a `revise` by the
  orchestrator's ruling is not a pass, so the SKILL.md row stays `revise` until Lars rules.

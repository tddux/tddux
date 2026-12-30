# Phase 42: Eval case redesign - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md; this log preserves the alternatives considered.

**Date:** 2026-12-31
**Phase:** 42-eval-case-redesign
**Areas discussed:** not open, spent budget, near miss, container fake, new argument, coach, suites and run
**Mode:** `--analyze --auto`. Every selection is Claude's, except the models, which Lars set.

| Area | Options | Selected | Why |
|------|---------|----------|-----|
| Not open | inner function without the collaborator; the old catalog hidden from the test | the first | the second can be met by calling the collaborator directly |
| Weakened older tests (B2) | narrow `tests_unchanged`; hold the older examples out | hold out | it judges behaviour and does not fail a correct tidy |
| Spent budget | second example after a hard-coded result; last-space break again; assignment | the first | the only point where a source states that nothing simpler is left |
| Doubtful name of the move | blind classification by two agents; trust Claude's reading | blind classification | Phase 36 paid for a premise that rested on a name |
| Container | a small module; a real framework | small module | no new package or lockfile |
| Container route | green adds the lookup; preparation | green adds the lookup | three sources infer that the test supplies the fake |
| Coach backend | plugin-eval with a scaffold; slim | plugin-eval | `advice-only` already has the form |
| Models | 5.5; 5.6 | 5.6 | Lars, 2026-12-31: "Always use Opus 5.6 and Sonnet 5.6, not 5.5" |

## Claude's Discretion

Names and plan order.

## Deferred Ideas

See CONTEXT.md.

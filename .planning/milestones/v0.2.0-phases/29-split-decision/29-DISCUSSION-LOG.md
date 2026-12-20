# Phase 29: Split decision - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md -- this log preserves the alternatives considered.

**Date:** 2026-12-13
**Phase:** 29-split-decision
**Areas discussed:** Variant refs, Variant bodies, Case set layout, Grading metric, Cost estimate
**Mode:** `--auto --analyze` (Claude picked the recommended option for every question)

---

## Variant refs

| Option | Pros | Cons | Selected |
|--------|------|------|----------|
| Local branch per variant, run set names its ref | `stage.ts` stages refs already; history shows each variant's diff | Branches to clean up after | yes |
| Generated copies under `out/` (Phase 22 style) | No branches | Needs new staging code; `stage.ts` reads refs, not folders | |

## Variant bodies

| Option | Pros | Cons | Selected |
|--------|------|------|----------|
| Minimal placeholder bodies | Cheap; firing depends on descriptions | A fired skill's follow-on behaviour is not realistic | yes |
| Full bodies | Realistic | Writes Phase 31-34 work before the decision | |

## Case set layout

| Option | Pros | Cons | Selected |
|--------|------|------|----------|
| One suite per variant, generated from one list | Graders are static files; prompts stay byte-identical | Generator plus drift check to write | yes |
| One suite, graders that read the variant | One folder | The plugin-eval grader format has no variant input | |

## Grading metric

| Option | Pros | Cons | Selected |
|--------|------|------|----------|
| First Skill call names the expected owner | Matches how routing is felt; one closed label | Ignores a later correct load | yes |
| Expected owner fired at any point | Lenient | Counts a wrong first route as a pass | |

## Cost estimate

| Option | Pros | Cons | Selected |
|--------|------|------|----------|
| Mean and max per-run cost from recent trigger results | Measured, per model | Green asks may cost more than trigger asks | yes |
| One pilot paid run per model | Exact | Itself metered, needs Lars's yes | |

## Claude's Discretion

- Prompt wording, twin template repo, generator internals, results layout.

## Deferred Ideas

- Transformations with all tests green; next-test choice by priority (later milestones, Lars 2026-12-13).
- A fourth variant `extend-tpp`: open for Lars, recommended yes.

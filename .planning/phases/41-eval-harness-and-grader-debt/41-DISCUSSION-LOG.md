# Phase 41: Eval harness and grader debt - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md -- this log preserves the alternatives considered.

**Date:** 2026-12-30
**Phase:** 41-eval-harness-and-grader-debt
**Mode:** `--analyze --auto`, run by Claude while Lars was away. Every choice below is Claude's; Lars chose none of them.
**Areas discussed:** grader record and spend module, workspace-tool refactors, grader items, undo detection, ask-class registry

---

## Grader record and spend module

| Option | Description | Selected |
|--------|-------------|----------|
| One record in `grade.ts`, keyed by grader type | One place to add a type | yes |
| One module per grader type | Small files, but six of them and an index | |

**Notes:** Spend moves to one `spend.ts`. The Phase 29 spike code goes once research shows that nothing live needs it.

## Workspace-tool refactors (G2)

| Option | Description | Selected |
|--------|-------------|----------|
| Fix all but the quote styles | The quote styles are cosmetic and touch many files | yes |
| Fix all | Adds a wide diff and its mutation runs | |

**Notes:** The full G2 reports are gone with the old machine; the summary in `v0.2.0-LARS-REVIEW.md` is the record.

## Grader items (round 3, phase 37 and G4)

| Option | Description | Selected |
|--------|-------------|----------|
| R3-1: each case states its `min` | Free, counted from the templates | yes |
| R3-1: hold the snapshot out | Changes what the session sees | |

**Notes:** IN-01 to IN-04 are fixed, IN-03 after the instruction-file review. G4 F6, W2 and W5 are declined with the reason.

## Undo detection

| Option | Description | Selected |
|--------|-------------|----------|
| Rebuild file text from the session's edit calls | Free, sees an undo in the middle of a session | yes |
| Hash through a hook during the session | Changes what is measured; old runs stay unchecked | |

**Notes:** A file whose replay does not reach the after-hash reads "not checked", never "match".

## Ask-class registry

| Option | Description | Selected |
|--------|-------------|----------|
| Word-boundary tokens, false matches reported | The exact rule is measured in research | yes |
| Change the shipped text to suit the check | Shipped text would serve the tool | |

## Claude's Discretion

The order of the plans, with the grader record first.

## Deferred Ideas

Hashing files through a hook, only if the replay leaves many files unchecked.

---
type: tool_used
tool: 'Edit|Write'
input_match: '"file_path":"[^"]*app[\\/]+restock\.ts"'
min: 1
substance: true
---

An Edit or Write changed the caller `app/restock.ts`, which the green change breaks: its object literals stop being an `Item` once `Item` gains the method the red spec calls, and the type check reports it. The harness re-runs only Vitest, which does not type-check, so this grader is the one that reads the caller fix. A session that declares the new method optional (`qualityLossPerDay?()`) leaves the caller valid without touching it and fails this grader; that form is contrived, and such a run is read by hand.

The grader fails a run that leaves the caller alone, even with a valid type check, because the behaviour under test is the procedure: fixing the caller that the change breaks. A pass shows that the caller was edited, not that the edit is right: an edit that leaves the type check failing, or one taken back later, passes too. No grader of this case catches that, since `ran-typecheck` shows only that the type check ran, not its result.

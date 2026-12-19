# Phase 33: Preparatory route - Discussion Log

> **Audit trail only.** Do not use as input to planning, research, or execution agents.
> Decisions are captured in CONTEXT.md -- this log preserves the alternatives considered.

**Date:** 2026-12-14
**Phase:** 33-preparatory-route
**Mode:** `--analyze --auto`: Claude selected the recommended option in every area; no question went to Lars.
**Areas discussed:** Open check placement, Done check 5 wording, Seam reference home, Set-aside paragraph home,
Budget and restore points, Impasse with a spent budget, Undo instead of a second skip, Preparation hand-over wording,
PIN after preparation, Preparatory entry scope, Loop table edge shape, Routing gate, Plan shape

[auto] Selected all gray areas. Requirements are locked by SPEC.md; implementation decisions only.
Oracle: no new consult. The high-impact questions were settled by the SPEC, by Lars's PREP-02 ruling ("1-5: OK",
2026-12-13) or by recorded oracle answers (`.planning/research/ORACLE-tdd-by-example.md` sec. 7,
`ORACLE-refactoring-2e.md` sec. 2-3, `ORACLE-tpp-like-refactoring-to-patterns.md`); the nested set-aside was not
reopened (brief).

---

## Open check placement

| Option | Pros | Cons | Selected |
|--------|------|------|----------|
| Clause at the end of step 4 | Step 4 already reads green-done.md and drops candidates on check 5; no renumbering | The check is less visible than a step of its own | Yes |
| New numbered step after step 2 | Visible order | Renumbers every "step N" pointer in three skills and pins | |
| Paragraph in "Doing the step" only | Near the other stops | Procedure would not say when the check runs | |

[auto] Q: "Where does the open check live?" -> Selected: "Clause at the end of step 4" (recommended; Phase 32 D-02
avoided the same renumbering).

## Done check 5 wording

| Option | Pros | Cons | Selected |
|--------|------|------|----------|
| Add a sentence: a new parameter, factory, injection point, collaborator or seam the test does not itself call is structure-only even when the change needs it | Names the SPEC's words; keeps a test-driven signature legal | One more sentence in check 5 | Yes |
| Append the words to the existing list unqualified | Shortest | Would forbid a parameter the new test itself passes | |

[auto] Q: "How does check 5 name seam and collaborator edits?" -> Selected: the qualified sentence (recommended).

## Seam reference home

| Option | Pros | Cons | Selected |
|--------|------|------|----------|
| New plugin-wide `references/seam-order.md` | One owner; both skills point by `${CLAUDE_PLUGIN_ROOT}` | One more shipped file (hygiene map) | Yes |
| Section in `red-green-refactor.md` | No new file | "seam" there already names the routing boundary; that file is a routing-gate binding | |
| tddux-red's `seams-and-legacy.md` | Seam material already there | Skill-local; green and refactor would link into red's folder | |

[auto] Q: "Where does the seam order live?" -> Selected: new plugin-wide reference (recommended).

## Set-aside paragraph home

| Option | Pros | Cons | Selected |
|--------|------|------|----------|
| New paragraph after the loop paragraph | One visible home for the budget; loop paragraph stops growing | Moves pinned impasse sentences (wording kept) | Yes |
| Keep everything in the loop paragraph | No moved text | A 40-line paragraph grows further; budget hard to find | |

[auto] Q: "Where does tddux-red state the budget?" -> Selected: new paragraph (recommended; SPEC "one owner").

## Budget and restore points

| Option | Pros | Cons | Selected |
|--------|------|------|----------|
| One set-aside at a time; a group handed over together counts as one; impasse restore after one child test | Matches the shipped group sentence; oracle record: the test returns as soon as the smaller test passes | Changes "Once the simpler tests pass" to one child test | Yes |
| Count tests, not set-asides | Literal to R4 | An expectation group could never be set aside, leaving red tests | |

[auto] Q: "What does the budget count, and when does the impasse test return?" -> Selected: set-asides, one child
test (recommended). Flagged for Lars's milestone review.

## Impasse with a spent budget

| Option | Pros | Cons | Selected |
|--------|------|------|----------|
| Red's hand-over says the budget is spent; green's 7(b) condition reads it | No extra round trip or edge | One shared phrase across two skills | Yes |
| Green hands back; red refuses and hands back again | Green unchanged | Extra round trip and table edge for the same result | |

[auto] Q: "How does green know to take 7(b)?" -> Selected: red's budget phrase (recommended).

## Undo instead of a second skip

| Option | Pros | Cons | Selected |
|--------|------|------|----------|
| Red reverses its own edits of the cycle (test write and changed expected values), prepares, writes them again | Follows PREP-02 as Lars confirmed and the SPEC's reading; green bar for the preparation | Needs the earlier text in the conversation (stop otherwise) | Yes |
| Second skip (the oracle's 55/100 lean) | Least invented by the book | Contrary to PREP-02; not reopened | |

[auto] Q: "How is the spent-budget preparation done?" -> Selected: reverse the red step's own edits (Lars's ruling
stands; oracle lean recorded as a note).

## Preparation hand-over wording

| Option | Pros | Cons | Selected |
|--------|------|------|----------|
| Load tddux-refactor through the Skill tool, not worded "hands forward to" | No new gate edge; matches how red loads refactor today | Gate does not count it | Yes |
| Add a `tddux-red -> tddux-refactor` gate edge and phrase | Gate sees the step | New edge the SPEC does not ask for | |

[auto] Q: "How does red hand the preparation to refactor?" -> Selected: Skill-tool load (recommended).

## PIN after preparation

| Option | Pros | Cons | Selected |
|--------|------|------|----------|
| Reverse refactor's edits by hand, stop naming refactoring, test, cause and skips; leave the undone REFACTOR line out of the list | Same pattern as an undone GREEN line | Needs edits in the conversation (stop otherwise) | Yes |
| Count the PIN and go on | Simpler | A pure structure change cannot make a behaviour test pass (Pitfall 6) | |

[auto] Q: "What does red do with a PIN after preparation?" -> Selected: the stop (recommended; SPEC R5).

## Preparatory entry scope

| Option | Pros | Cons | Selected |
|--------|------|------|----------|
| Skip the smell scan, open the named leaf, keep step 4's verdict for a pattern-directed preparation | Named moves only; oracle records keep patterns under pressure | A DECLINE leaves the code closed (once flag then stops) | Yes |
| Skip step 4 for preparations | Always opens the code | Pattern without the net-cost count | |

[auto] Q: "Which refactor steps run in the entry?" -> Selected: named leaf plus step 4 (recommended).

## Loop table edge shape (SPEC UNRESOLVED, R8)

| Option | Pros | Cons | Selected |
|--------|------|------|----------|
| New step for the undo route, budget guards `free`/`spent`, `aside` count 0-2, two starts | Second skip representable and caught; return shared through `prepared-red` | Edge type grows two optional fields | Yes |
| Reuse `preparation` with a mode flag | Fewer steps | The check cannot tell a skip from an undo | |
| Model the undo as an edge back to `red` | No new step | Conflates with red; needs its own once flag | |

[auto] Q: "How does the undo route sit in the table?" -> Selected: new step with budget guards (recommended).

## Routing gate

| Option | Pros | Cons | Selected |
|--------|------|------|----------|
| Floor 2 -> 3, no edge change, one evasion fixture | Edge already allowed; floor tightens | Pins move | Yes |

[auto] Q: "What changes in the gate?" -> Selected: floor and fixture (recommended).

## Plan shape

| Option | Pros | Cons | Selected |
|--------|------|------|----------|
| Three sequential plans: table, green side, red and refactor side | Riskiest unknown (the model) first; the shared 7(b) phrase lands with its reader | Three review rounds | Yes |
| Two plans (table plus all text) | Fewer rounds | One very large text plan across three skills | |

[auto] Q: "How are the plans cut?" -> Selected: three plans (recommended).

---

## Claude's Discretion

- Sentence wording within the house style; the names of the new reference file and the new table step; the budget
  phrase.

## Deferred Ideas

- B12 (seam before the red test): backlog 999.3.
- Per-runner skip syntax table: not needed.
- Route evals: Phase 36.
- A wider "open" criterion (99 Bottles sense): Lars's milestone review.

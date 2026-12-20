# Phase 34: Green kinds and strategy - Discussion Log

> Audit trail only. Decisions live in 34-CONTEXT.md.

**Date:** 2026-12-15
**Mode:** `--analyze --auto` (Claude selects the recommended option; trade-offs logged)
**Areas (all auto-selected):** strategy placement; kinds layout; classification; move names; two moves; whole first
green; KIND-03 in the loop table; oracle review of uncovered kinds; the 500-line check.

## Strategy placement

| Option | Pros | Cons |
|--------|------|------|
| Rule before step 3 (selected) | the choice of step size comes before ranking, as the book orders it | one more paragraph in SKILL.md |
| Inside step 4 | no new place | mixes confidence with TPP ranking |

[auto] Q: "Where does the confidence strategy sit?" -> "Before step 3" (recommended; ORACLE-tdd-by-example Ch.26)

## Kinds layout

| Option | Pros | Cons |
|--------|------|------|
| kinds.md index + flat `kind-<slug>.md` leaves (selected) | one Read for recognition; leaves on demand; simple globs | 12 new files in references |
| `references/kinds/` folder | grouped | new folder in every checker scope |
| one kinds.md with eleven sections | one file | not "one leaf per kind"; long read every reply |

[auto] -> index plus flat leaves.

## Classification and move names

[auto] Q: "Can a candidate be both a kind and a transformation?" -> "No: one or the other" (anti-feature: TPP label on
a non-TPP green). Q: "Move names" -> short nouns with no ` -> `; two moves `<move> + <move>` (UNRESOLVED-1, public
vocabulary).

## Oracle consults (trap quadrant)

- Two moves: TDD by Example (80) and Beck blog (70): both moves at once only when sure or compiler-led; else a child
  test. -> D-07 reuses the impasse route.
- Wrong detail: TDD by Example (70): one plain in-place fix, a second surprise steps down. -> D-02.
- Whole first green: TDD by Example (85): the book shrinks the first test or fakes at the edge. -> D-08 narrows the
  KIND-03 exemption (UNRESOLVED-2).

## Uncovered kinds

[auto] Q: "How do mechanism, data and bounded loop pass oracle review?" -> non-contradiction review against
tdd-by-example, plus a one-line note that the leaf rests on field use.

## Deferred

GK-4, GK-7, GK-11, GK-15, GK-17 and ST-4 (research priorities); behavioural evals (Phase 36).

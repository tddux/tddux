---
phase: 30-routing-gate-for-the-green-owner
reviewed: 2026-12-14T04:55:47Z
depth: deep
files_reviewed: 53
files_reviewed_list:
  - .claude/skills/tddux-red-workspace/package.json
  - .claude/skills/tddux-red-workspace/tools/check-rgr-routing.evasions.test.ts
  - .claude/skills/tddux-red-workspace/tools/check-rgr-routing.test.ts
  - .claude/skills/tddux-red-workspace/tools/check-rgr-routing.ts
  - .claude/skills/tddux-red-workspace/tools/evasions/attack-entries.test.ts
  - .claude/skills/tddux-red-workspace/tools/evasions/attack-entries.ts
  - .claude/skills/tddux-red-workspace/tools/evasions/run.test.ts
  - .claude/skills/tddux-red-workspace/tools/evasions/run.ts
  - .claude/skills/tddux-red-workspace/tools/evasions/shape.test.ts
  - .claude/skills/tddux-red-workspace/tools/evasions/shape.ts
  - .claude/skills/tddux-red-workspace/tools/evasions/surface-entries.test.ts
  - .claude/skills/tddux-red-workspace/tools/evasions/surface-entries.ts
  - .claude/skills/tddux-red-workspace/tools/evasions/targets.test.ts
  - .claude/skills/tddux-red-workspace/tools/evasions/targets.ts
  - .claude/skills/tddux-red-workspace/tools/lib/routing/regions.test.ts
  - .claude/skills/tddux-red-workspace/tools/lib/routing/regions.ts
  - .claude/skills/tddux-red-workspace/tools/routing-gate/ask-classes.test.ts
  - .claude/skills/tddux-red-workspace/tools/routing-gate/ask-classes.ts
  - .claude/skills/tddux-red-workspace/tools/routing-gate/bindings.test.ts
  - .claude/skills/tddux-red-workspace/tools/routing-gate/citations.test.ts
  - .claude/skills/tddux-red-workspace/tools/routing-gate/claims.test.ts
  - .claude/skills/tddux-red-workspace/tools/routing-gate/collisions.test.ts
  - .claude/skills/tddux-red-workspace/tools/routing-gate/collisions.ts
  - .claude/skills/tddux-red-workspace/tools/routing-gate/context-edits.test.ts
  - .claude/skills/tddux-red-workspace/tools/routing-gate/context.test.ts
  - .claude/skills/tddux-red-workspace/tools/routing-gate/context.ts
  - .claude/skills/tddux-red-workspace/tools/routing-gate/contradictions.test.ts
  - .claude/skills/tddux-red-workspace/tools/routing-gate/coverage.test.ts
  - .claude/skills/tddux-red-workspace/tools/routing-gate/coverage.ts
  - .claude/skills/tddux-red-workspace/tools/routing-gate/descriptions.test.ts
  - .claude/skills/tddux-red-workspace/tools/routing-gate/drift.test.ts
  - .claude/skills/tddux-red-workspace/tools/routing-gate/drift.ts
  - .claude/skills/tddux-red-workspace/tools/routing-gate/exhaustive.test.ts
  - .claude/skills/tddux-red-workspace/tools/routing-gate/floors.test.ts
  - .claude/skills/tddux-red-workspace/tools/routing-gate/floors.ts
  - .claude/skills/tddux-red-workspace/tools/routing-gate/handoffs.test.ts
  - .claude/skills/tddux-red-workspace/tools/routing-gate/handoffs.ts
  - .claude/skills/tddux-red-workspace/tools/routing-gate/intro.test.ts
  - .claude/skills/tddux-red-workspace/tools/routing-gate/mode-gates.test.ts
  - .claude/skills/tddux-red-workspace/tools/routing-gate/single-axis.test.ts
  - .claude/skills/tddux-red-workspace/tools/routing-gate/skill-list.test.ts
  - .claude/skills/tddux-red-workspace/tools/routing-gate/skill-list.ts
  - .claude/skills/tddux-red-workspace/tools/routing-gate/tie-break.test.ts
  - .claude/skills/tddux-refactor-workspace/tools/check-hygiene.test.ts
  - .claude/skills/tddux-refactor-workspace/tools/check-hygiene.ts
  - .github/workflows/evals-mutation.yml
  - .github/workflows/workspace-mutation.yml
  - tools/evals/check-skills.test.ts
  - tools/evals/check-skills.ts
  - tools/evals/guard-controls.test.ts
  - tools/evals/package.json
  - tools/evals/step-skills.test.ts
  - tools/evals/step-skills.ts
findings:
  critical: 0
  warning: 3
  info: 3
  total: 6
  necessity: 0
status: issues_found
---

# Phase 30: Code Review Report

**Reviewed:** 2026-12-14T04:55:47Z
**Depth:** deep
**Files Reviewed:** 53 (AGENTS.md was in the list and skipped for findings, as the brief asks)
**Status:** issues_found

## Summary

The review covered the four new routing-gate rules (skill list, allowed edges with hand-backs, ask-class coverage,
token collisions), the folder-operation kind in the evasion runner, the shared step-skill folder reader in
`tools/evals/step-skills.ts` and its use in `check-skills.ts` and `check-hygiene.ts`, and the two mutation workflows.
Call chains were traced from `check-rgr-routing.ts` through `context.ts`, `ask-classes.ts`, `destinations.ts`,
`case-routing.ts` and `regions.ts`, and from both workflows to the files each row mutates.

Measured on the current tree: the gate exits 0 (229 rows); 124 node:test tests over handoffs, coverage, collisions,
skill-list, step-skills, evasions/shape and evasions/run pass. Every evasion claim below was measured by applying the
edit to a scratch copy of `plugins/tddux` and running the real gate with `RGR_ROUTING_ROOT` pointing at it (probe
script and inputs in the session scratchpad, `review30/probe.ts` and `review30/probes1.json`).

Three gaps let the gate pass while the property a new rule claims is broken, none of them recorded as a ceiling entry
or in the narrowings N1-N6:

- the coverage rule never reads a sentence that routes through its lettered branch without naming a slug
  ("belongs here", "is (a)"), although `classOwner` already resolves exactly that routing;
- the hand-off and hand-back rules read only each skill's `SKILL.md`, never its `references/` files;
- the markup the wave 2 fix claims to skip covers backticks and asterisks only; underscore emphasis and a Markdown
  link around the slug are not read.

No finding is a BLOCKER: the shipped text passes, nothing under `plugins/tddux/` changed, and each gap is a missed
detection rather than a wrong verdict on the 0.1.1 text. None of the findings repeats an item fixed or recorded in
30-REVIEW-W2-FIXES.md or 30-REVIEW-W3-FIXES.md.

Necessity was assessed against `necessity-review.md`; no code was found that guards against a state that cannot
occur.

## Narrative Findings (AI reviewer)

## Warnings

### WR-01: Ask-class coverage skips every branch sentence that routes without naming a slug

**File:** `.claude/skills/tddux-red-workspace/tools/routing-gate/coverage.ts:31-33, 50`
**Issue:** `surfaceRow` keeps only sentences where `destinationsIn(sentence)` is non-empty (line 50), and `coveredBy`
compares against `destinationsIn(sentence)` (line 33). In a lettered step-1 branch, a sentence that names no slug
still routes: "belongs here" routes to the branch's own destinations and "is (a)" to branch 1a's. Shipped branch (d)
of all three step-1 procedures has two such sentences. A new ask added the same way is invisible to the coverage
rule, and, carrying no class token, to the drift rule as well.

Measured: appending "An ask to rename a variable belongs here too." to branch (d) of `tddux-refactor` SKILL.md (after
"is (a).") leaves the gate at exit 0 with no FAIL row. Phases 31 to 33 add asks to these very branches, so this is the
shape the IR-13 check exists to catch. The record does not cover it: N2 lists the coverage limits as "only the parsed
branches" plus catch-all wording, but this sentence is inside a parsed branch and is no catch-all. M16 is the same
gap (its sentence names no slug inside branch (d)), but its ceiling reason blames only the catch-all rule's literal
blocklist ("No unlisted phrasing can be caught"), which hides that the coverage rule could catch it.

`ask-classes.ts:93-118` (`classOwner`) already resolves a sentence's routing in this order: named slugs, then
"is (x)", then the branch's destinations. Applying that resolution in the coverage rule catches the probe and M16.
Measured on the shipped tree: the six no-slug sentences in the three step-1 branches (d) all resolve and are covered
by a registered class whose seam owner matches (test-file-code / no-tests -> tddux-refactor; test-itself via "is (a)"
-> tddux-red); the sentence surfaces gain nothing, because each of their sentences is its own branch. So no shipped
sentence would fail.
**Fix:** Resolve each branch sentence's destination the way `classOwner` does, and read every branch sentence whose
resolved destination is non-empty:
```ts
// ask-classes.ts: export one resolver and use it in classOwner and in coverage.ts
export function routeOf(branches: readonly OwnerBranch[], branch: OwnerBranch, sentence: string): ClassRoute {
  const named = destinationsIn(sentence);

  if (named.length > 0) {
    return { branchId: branch.branchId, owner: named.join(">") };
  }

  const letter = /\bis \(([a-z])\)/.exec(sentence)?.[1];

  if (letter === undefined) {
    return { branchId: branch.branchId, owner: branch.destinations.join(">") };
  }

  const target = branches.find((b) => b.branchId === `1${letter}`);

  return target === undefined ? { branchId: branch.branchId, dangling: letter } : { branchId: branch.branchId, owner: target.destinations.join(">") };
}
```
Then `surfaceRow` walks branches (from `surfaceBranches`) rather than flat sentences, keeps a sentence when
`routeOf(...)` is not dangling and its owner is not "", and compares that owner in `coveredBy`. Re-record M16 as
caught on `ask-class coverage -- refactor-step1` (it will flip to `[VERDICT]` otherwise) and add a caught entry for
the specific-ask probe above.

### WR-02: Hand-off and hand-back edges are read from SKILL.md only, so an edge in a reference file is never checked

**File:** `.claude/skills/tddux-red-workspace/tools/routing-gate/handoffs.ts:93`; `.claude/skills/tddux-red-workspace/tools/routing-gate/context.ts:132-134`
**Issue:** `handoffRows` reads `textOf(context, skillFile(skill))`. `texts` holds only the files of the declared
routing surfaces, so the rule sees each skill's `SKILL.md` and nothing under its `references/`. The rule's header
claims "Each skill hands off only along an allowed edge", and the phase goal is that the gate sees "every hand-back
edge". Shipped references already carry hand-off prose (`tddux-red/references/three-laws-and-test-selection.md:103`,
"which red you hand forward to the green step"), and Phases 31.1 to 33 add hand-back text whose home is not fixed.

Measured, gate exit 0 with no FAIL row for both:
- "At an impasse, hand back to tddux-coach." added to `tddux-tpp/references/transformations.md` (a hand-back outside
  the declared set);
- "Then hand off forward to tddux-refactor." added to `tddux-red/references/three-laws-and-test-selection.md` (a
  forward edge red -> refactor outside the set).

A second consequence: a skill added to `skillNames` (as the skill-list rule forces for a new step-skill folder) whose
`SKILL.md` is not yet a declared surface file reads as "" here, so its rows pass at floor 0 whatever its `SKILL.md`
says. No ceiling entry and no N-item records either limit; N4 covers wording only.
**Fix:** Read every Markdown file of the skill's folder from `context.markdown`, which already holds every `.md` under
`plugins/tddux`:
```ts
const skillText = (context: GateContext, skill: string): string =>
  [...context.markdown]
    .filter(([rel]) => rel.startsWith(`plugins/tddux/skills/${skill}/`))
    .map(([, body]) => body)
    .join("\n\n");

const found = slugsIn(phrases[kind], skillText(context, skill));
```
Re-measure the floors after the change (the shipped references hold no read phrase today, so they should stay
{1,0,0} / {0,1,0}), and add one caught evasion entry per kind with the edit in a reference file. If reading
references is out of scope by decision, record it as a ceiling entry instead, so the gap is visible.

### WR-03: The markup skip before a slug covers backticks and asterisks only

**File:** `.claude/skills/tddux-red-workspace/tools/routing-gate/handoffs.ts:45-49`
**Issue:** The wave 2 fix (30-REVIEW-W2-FIXES.md, finding 2) states "A slug may sit inside code or emphasis markup",
but the class `` [`*]* `` skips only backticks and asterisks. Underscore emphasis is emphasis markup too, and a
Markdown link is the house way to name a sibling. Measured, gate exit 0 with no FAIL row for each, all added to
`tddux-tpp` SKILL.md after "Word Wrap is the classic illustration of this impasse.":
- "When stuck, hand back to _tddux-coach_."
- "When stuck, hand back to [tddux-coach](../tddux-coach/SKILL.md)."

and, for the forward kind, "Then hand off forward to [tddux-refactor](../tddux-refactor/SKILL.md)." added after
"6. Hand off forward to tddux-tpp." in `tddux-red` SKILL.md (the correct hand-off stays, so the floor holds).
A disallowed edge written in either form passes. (The article form, "hand back to the tddux-coach skill", also
passes; that one is wording and falls under N4.)
**Fix:** Widen the skipped prefix to the markup the fix claims, and pin each form in `handoffs.test.ts`:
```ts
const phrases: Readonly<Record<EdgeKind, RegExp>> = {
  forward: /\bhands? (?:off )?forward to [`*_[]*(tddux-[a-z]+)/gi,
  handback: /\bhands? (?:it )?back to [`*_[]*(tddux-[a-z]+)/gi,
};
```
Add an evasion entry (link form) beside M11d.

## Info

### IN-01: The "any order" test for the doing list cannot fail on order

**File:** `tools/evals/check-skills.test.ts:897-912`
**Issue:** The test renames the three step-skill folders out of the tree and back, then expects no `doingSkills`
finding. `skillFoldersIn` sorts its result and `doingSkills` is unchanged, so the comparison sees exactly the inputs
of the baseline run; the test passes whatever order handling `skillListFindings` has. The real order test is
`step-skills.test.ts` ("the list and the folders compare as sets, in any order"), which reverses both inputs.
**Fix:** Delete the test, or rename it to what it proves (the shipped tree has no doing-list finding).

### IN-02: A failed folder operation can be masked by its undo

**File:** `.claude/skills/tddux-red-workspace/tools/evasions/run.ts:94-95, 114-119`
**Issue:** `applyFolder` runs `undo` in `finally` unconditionally. When `renameSync(source, target)` throws (for
example EPERM on Windows with a file open under the folder), the `rename-skill` undo `renameSync(target, source)` then
throws ENOENT, and that error replaces the original, so the run reports a missing target instead of the failed
rename.
**Fix:** Track whether `apply` completed and undo only then, or undo only when `existsSync(target)`.

### IN-03: The hygiene scan does not read a folder under `skills/` that has no SKILL.md, though it ships

**File:** `.claude/skills/tddux-refactor-workspace/tools/check-hygiene.ts:94-96`; `tools/evals/step-skills.ts:13-19`
**Issue:** The comment says "Every skill folder is scanned", and the new row compares `hygieneSkillTrees` with
`skillFoldersIn`, which keeps only folders holding a `SKILL.md` (the right predicate for a step skill, per the SPEC's
R3 backstop). For the hygiene scan the property is "the shippable public surface is clean", and everything under
`plugins/tddux/` ships. Measured on a scratch copy: a `plugins/tddux/skills/notes/README.md` holding non-ASCII
characters passes every hygiene row (`ASCII-only -- 200 files clean`, the skill-trees row PASS). The gap predates the
phase (the old fixed list scanned no such folder either), but the new row and comment read as if the skills folder
were covered.
**Fix:** For the hygiene list, compare against every directory under `plugins/tddux/skills` (not only those with a
`SKILL.md`), or scan every `.md` under each skill folder rather than `SKILL.md` plus `references/`; at least reword the
comment to say "every folder that holds a SKILL.md".

---

_Reviewed: 2026-12-14T04:55:47Z_
_Reviewer: Claude (gsd-code-reviewer)_
_Depth: deep_

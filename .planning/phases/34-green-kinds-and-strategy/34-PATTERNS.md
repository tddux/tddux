# Phase 34: Green kinds and strategy - Pattern Map

**Mapped:** 2026-12-15
**Files analyzed:** 24 (12 new shipped Markdown, 1 new phase record, 11 modified)
**Analogs found:** 24 / 24 (all analog paths are git-tracked)

## File Classification

| New/Modified File | Role | Data Flow | Closest Analog | Match Quality |
|-------------------|------|-----------|----------------|---------------|
| `plugins/tddux/skills/tddux-green/references/kinds.md` (new) | reference index | transform (navigation) | `plugins/tddux/skills/tddux-refactor/references/smells.md` | role-match (index with cue + leaf link) |
| `plugins/tddux/skills/tddux-green/references/kind-<slug>.md` x11 (new) | reference leaf | transform | `plugins/tddux/references/seam-order.md` (own words, no sources, Phase 33); `.../tddux-refactor/references/smells/comments.md` (leaf shape) | exact |
| `plugins/tddux/skills/tddux-green/SKILL.md` (modify step 3, 4, 7, undo paragraph, reference list) | skill text | request-response | itself (pinned sentences) | n/a |
| `plugins/tddux/references/green-done.md` (modify GREEN-line list, check 4 clause) | reference | transform | itself, lines 60-80 | n/a |
| `tools/evals/check-skills.ts` (500-line rule) | checker | batch | `checkDescription`, check-skills.ts:187-199; `workspace-layout.test.ts` lineCount | exact |
| `tools/evals/check-skills.test.ts` (499/500 tests) | test | batch | `workspace-layout.test.ts:329-342`; `cleanRepo()`/`problemsWith()` check-skills.test.ts:111-178 | exact |
| `tools/evals/loop-text.test.ts` (new count-once and order pins) | test | transform | loop-text.test.ts:13-47 (count-once), 139-161 (order anchors) | exact |
| `tools/evals/leaf-read-text.test.ts` (kinds.md read pin) | test | transform | leaf-read-text.test.ts:12-20, 47-57 | exact |
| `tools/evals/shipped-contract.test.ts` (kinds.md contract pins) | test | transform | shipped-contract.test.ts:33-36 (`transformationNames`), 132-150 | exact |
| `.claude/skills/tddux-refactor-workspace/tools/check-hygiene.ts` (scopeFloor) | checker config | batch | check-hygiene.ts:27 | exact |
| `.claude/skills/tddux-refactor-workspace/tools/check-hygiene.test.ts` (floor pin) | test | batch | check-hygiene.test.ts:194-211 | exact |
| `.claude/skills/tddux-red-workspace/tools/loop-table/loop-table.ts` (edge comments only) | model | event-driven | loop-table.ts:41-55 | exact |
| `.planning/phases/34-green-kinds-and-strategy/34-ORACLE-MODEL.md` (new phase record) | driver anchors | n/a | `.planning/milestones/lz-tdd@0.0.2-phases/08-kerievsky-catalog-refactoring-to-patterns/08-ORACLE-MODEL.md` | exact (format) |
| `README.md`, `CHANGELOG.md` `[Unreleased]` | docs | n/a | existing `[Unreleased]` entries from Phase 33 | role-match |

## Pattern Assignments

### `references/kind-<slug>.md` x11 (reference leaf)

**Analog A:** `plugins/tddux/references/seam-order.md` (lines 1-8) -- own words, a `Scope:` line naming who opens it,
no Sources section, no book or author names:
```markdown
# Seam order

Scope: the order of preference among seams, places where a test can replace or watch a dependency without editing
the code it tests. tddux-green opens it when a failing test needs a seam before it can pass, and
tddux-refactor when it makes that seam as a preparation.

## The order of preference
```

**Analog B:** `plugins/tddux/skills/tddux-refactor/references/smells/comments.md` (lines 1-6) -- one leaf per item,
a one-line `Recognize by:` cue mirrored in the index, then fixed `##` headings, sibling links relative:
```markdown
# Comments

Recognize by: comments used to explain code that should have been made clear on its own.

## How to recognize
...[Long Function](long-function.md) or [Mysterious Name](mysterious-name.md).
```

**Apply (D-05):** same headings in every leaf: when it applies (cue), the move, the GREEN line's move name, how it
differs from its nearest neighbour. NO sources heading, `Source:` line, book title, surname, "the book", chapter cite
(check-provenance.ts:22,104-110; check-citations.ts:36,201-206). No-book leaves: "This kind rests on field use; no
owned reference covers it". Avoid bare "stub", ragged tables, links to seam-order.md, three seam levels, "impasse
route" is fine in leaves only, "undo by hand" not git verbs (RESEARCH Pitfall 8).

### `references/kinds.md` (index)

**Analog:** `plugins/tddux/skills/tddux-refactor/references/smells.md` (lines 1-12): `Scope:` paragraph saying the
index is navigation only and the leaf must be opened to confirm; per item a cue and `([leaf](...))` link. For kinds.md
use a pipe table (D-03: kind | cue | move name | leaf link, alphabetical, no ranking) so the contract test can parse
rows the way `transformationNames` parses transformations.md. Table must not be ragged (shipped-tree.ts:41-44).

### `tddux-green/SKILL.md` and `green-done.md` (modify)

No analog beyond the files themselves. green-done.md lines 66-72 are the edit site:
```markdown
- The same slot will hold a kind of green change once kinds are listed; until then, every green that grows the code
  names a transformation.
- When one change applies two transformations, or replaces the not-implemented stand-in the red step created, the
  move names the lower-priority transformation ...
```
Replace the first bullet with the kind rule (D-06); keep the second bullet (pinned, D-20); add `<move> + <move>` as a
new bullet scoped to the two-moves kind. SKILL.md: strategy rule as the opening sentences of step 3 (D-15, no new
step); kinds.md read sentence lowercase "open `references/kinds.md` with the Read tool" (Pitfall 1).

### `tools/evals/check-skills.ts` (500-line rule)

**Analog:** `checkDescription`, check-skills.ts:187-199 (problem-string shape, called at :356 and :470):
```ts
function checkDescription(path: string, text: string, problems: string[]): void {
  const description = skillDescription(text);
  ...
  } else if (description.length > descriptionCap) {
    problems.push(`${path}: description is ${String(description.length)} chars (cap ${String(descriptionCap)})`);
  }
}
```
Add `checkLength(path, text, problems)` beside both `checkDescription` calls (:356 doing, :470 coach); use the
lineCount shape from RESEARCH Pattern 6. Update the header comment lines 1-11 that list every rule.

### `tools/evals/check-skills.test.ts`

**Analog:** `.claude/skills/tddux-refactor-workspace/tools/workspace-layout.test.ts:329-342`:
```ts
test('a split checker file of 500 lines is a finding, one of 499 is not', () => {
  const files = [
    file('tools/gate/a.ts', lines(500)),
    ...
    file('tools/gate/b.ts', lines(499)),
  ];

  assert.deepEqual(layoutFindings(files, ['tools/gate']), ['tools/gate/a.ts: 500 lines, a split checker file stays under 500']);
```
Fixture: `cleanRepo()` (check-skills.test.ts:111-130) writes each SKILL.md with `put(skillPath(repo, name), ...)`;
pad one to 500 and 499 lines; `problemsWith()` at :171. Add a CRLF case and a coach case.

### `tools/evals/loop-text.test.ts`

**Analog:** count-once table, loop-text.test.ts:13-47:
```ts
const loopSentences: ReadonlyArray<[string, RegExp]> = [
  ['tddux-green', /Before\s+every\s+GREEN\s+line,\s+run\s+its\s+done\s+checks/g],
  ...
];

muirTestEach(loopSentences)('%s keeps the loop sentence %s exactly once', (name, pattern) => {
  assert.equal(countMatches(skillText(name), pattern), 1);
});
```
Append rows for the classification rule, KIND-03 exemption and fix-in-place sentences. Strategy order: copy the
order-anchor shape at loop-text.test.ts:139-161 (Obvious Implementation < Fake It < Triangulate inside step 3).
Keep existing hand-over counts (:260-277) and "impasse route" = 0 (:182-191) unchanged.

### `tools/evals/leaf-read-text.test.ts`

**Analog:** its own `tppOpenStep` regex (line 12) and step slicing (:42, :47-57). Add a separate case-sensitive pin
for `open\s+`references/kinds.md`\s+with\s+the\s+Read\s+tool` once in step 4; the capital-O transformations pin must
still count 1.

### `tools/evals/shipped-contract.test.ts`

**Analog:** lines 33-36:
```ts
const transformationNames = [
  ...readFileSync(join(skills, 'tddux-green', 'references', 'transformations.md'), 'utf8').matchAll(/^\d+\. `\((.+?)\)`/gm),
].map(([, name]) => String(name));
```
Build `kindRows` from kinds.md table rows the same way; pin 11 rows, alphabetical, each leaf link resolves, move names
have no digit / ` -> ` / ` -- `, each leaf names its own move, no move equals a transformation name. Leave the
Doing-section GREEN example test (:132-144) and the template-holder test (:146-150) unchanged (D-20).

### `check-hygiene.ts` + `check-hygiene.test.ts`

**Analog:** check-hygiene.ts:27 and check-hygiene.test.ts:197:
```ts
export const scopeFloor: HygieneCounts = { wide: 202, verbatim: 199 };
...
  assert.deepEqual(scopeFloor, { wide: 202, verbatim: 199 });
```
Raise both numbers by exactly the files the same commit adds (tracer +2 -> 204/201; +7 -> 211/208; +3 -> 214/211).
The remove-one-leaf test (:202-211) fails if the floor lags the tree.

### `loop-table.ts` (comments only)

Edges at loop-table.ts:45-55 (`green -> refactor`, `green -> stopped`, `green -> impasse-set-aside`); only comments
change; state count 149 pinned at check-loop-table.test.ts:182-186 stays.

### `34-ORACLE-MODEL.md` (phase record)

**Analog:** 08-ORACLE-MODEL.md lines 1-20: a status line, "driver-side anchors passed per oracle-reviewer
invocation", explicit note that nothing edits `.claude/agents/oracle-reviewer.md`, then per-axis correct/partial/wrong
anchors. Use content type "other" with axes recognition, move, spirit/judgment, boundary (RESEARCH Pattern 4), plus
the D-19 route for the three no-book leaves (`oracle` non-contradiction question).

## Shared Patterns

### Own-words shipped text (all 12 new Markdown files, SKILL.md, green-done.md)
Source: seam-order.md; gates check-provenance.ts, check-citations.ts, check-hygiene.ts (ASCII, 120-char quote run),
shipped-tree.ts (stub word, tables, links). Credit stays in `plugins/tddux/ATTRIBUTION.md` (no change needed).

### Pin a list once, read from the shipped file
Source: shipped-contract.test.ts:33-36. Apply to kinds.md move names; any later pin reads `kindRows`, not literals.

### Floor equals count, same commit
Source: check-hygiene.ts:27 + test :197. Apply to every plan that adds a leaf; plans adding leaves run in sequence.

### TypeScript style
Blank lines around control flow, braces always, lowerCamelCase consts (check-skills.ts:187-199 follows it).

## No Analog Found

None. The no-book leaves (mechanism, data, bounded loop) use the same leaf analog; only their review route differs
(D-19).

## Metadata

**Analog search scope:** plugins/tddux, tools/evals, .claude/skills/*-workspace/tools, .planning/milestones
**Files scanned:** 12
**Pattern extraction date:** 2026-12-15

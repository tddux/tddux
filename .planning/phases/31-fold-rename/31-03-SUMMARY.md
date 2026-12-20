---
phase: 31-fold-rename
plan: 03
subsystem: plugin, evals, routing-gate
status: complete
tags: [rename, tddux-green, names, routing-gate, breaking-change]
requires:
  - "31-01: tools/evals/names.ts generation list (renames, spelledAt)"
  - "31-02: routing-tddux-green pair; no routing-green-* arm suite tracked"
provides:
  - "plugins/tddux/skills/tddux-green (/tddux:tddux-green), the green-step skill under its new name"
  - ".claude/skills/tddux-green-workspace, the tpp workspace moved with its bytes unchanged"
  - "the TPP suites and cases under tddux-green names, generated suites equal to their generators"
  - "tools/evals/names.ts second generation { 'tddux-tpp': 'tddux-green' }"
  - "CHANGELOG.md Unreleased breaking-change entry"
affects: [31-04, 31-05, 37]
tech-stack:
  added: []
  patterns:
    - "A rename is a scratch codemod (git mv shallowest path first, then the token map over live bytes) plus a replay proof over every file at START"
key-files:
  created:
    - .planning/phases/31-fold-rename/31-03-CYCLE-LOG.md
  modified:
    - plugins/tddux/skills/tddux-green/ (moved from tddux-tpp)
    - .claude/skills/tddux-green-workspace/ (moved from tddux-tpp-workspace)
    - tools/evals/names.ts
    - tools/evals/apply-suites.test.ts
    - .claude/skills/tddux-red-workspace/tools/routing-gate/citations.ts
    - CHANGELOG.md
    - .planning/PROJECT.md
  removed:
    - evals/fixtures/graders/quiet-tddux-tpp.json
    - evals/fixtures/graders/skill-fired-tddux-tpp.json
decisions:
  - "Test fixtures that mirror the provenance pair (row-guards.test.ts, provenance.test.ts) keep the old name with the pair, restored to their START bytes, since the pair moves together or not at all"
  - "floors.test.ts's invented out-of-list owner tddux-green, now a real skill, becomes tddux-teal so the test keeps its meaning"
  - "Recorded lengths that grew by the slug's two characters (17 evasion records, five verify-scaffold pins) are data that names the skill and move with it; each delta was checked against 2 x the slug count"
requirements: [GRN-01, SPLIT-03]
metrics:
  duration: "about 95 minutes"
  completed: 2026-12-14
estimate:
  tokens: 260000
  tasks: 2
actuals:
  tokens: 199000
  tasks: 2
  commits: 2
plan_head_before: 98579f9577c3273d86a4ab8bc4de1535714fc0b1
plan_head_after: c93d90871a40a1603d3c1e6c8e7d002eb0f61a30
---

# Phase 31 Plan 03: Rename tddux-tpp to tddux-green Summary

The green-step skill is now `tddux-green`, invoked as `/tddux:tddux-green`, in one `refactor!` commit (c93d9087) that
moves the skill, its workspace and the TPP suites with `git mv`, rewrites the token in every live file, adds the
second names generation, and keeps every check at its START counts. A replay proof shows the commit is the token map
plus 19 listed hand edits and nothing else.

`plan_head_after` is the rename commit; the docs commit with this SUMMARY and the cycle log follows it, so `commits: 2`.

## START and the counts before and after

START = `98579f9577c3273d86a4ab8bc4de1535714fc0b1` (wave 1 merged). Rename commit:
`c93d90871a40a1603d3c1e6c8e7d002eb0f61a30`, author and committer `larsbrinknielsen@gmail.com` (measured with
`git log --format=%ae%n%ce -1`).

| Check | START | After |
|-------|-------|-------|
| Routing gate `check-rgr-routing.ts` | exit 0, 229 PASS, 0 FAIL, RGR-ROUTING GREEN | exit 0, 229 PASS, 0 FAIL, RGR-ROUTING GREEN |
| Evasion suite | EVASIONS GREEN -- 56 CAUGHT, 0 OPEN, 11 unclosable CEILING, 0 unexplained | the same line |
| `check-skills.ts` | OK - 4 skills, 9 example lines, 6 grader definitions | the same |
| `check-cases.ts` | OK - 36 suites, 239 cases, 117 grader definitions, 117 fixtures | OK - 36 suites, 239 cases, 115 grader definitions, 115 fixtures |
| Red workspace `npm run check` | -- | exit 0, 1006 tests, 0 fail |
| Refactor workspace `npm run check` | -- | exit 0, 479 tests, 0 fail; hygiene GREEN (200 files) |
| `tsc -p tools/evals/tsconfig.json` | -- | exit 0 |

The gate output after the rename equals START's with the slug mapped, except four description-length rows (tddux-red
1507 to 1511, tddux-refactor 1510 to 1514, two slugs each) and one step-binding row that sorts earlier under its new
path. The evasion output equals START's with the slug mapped. check-cases drops two fixtures and two distinct grader
definitions: the two tpp grader fixtures were removed, and the graders they covered now equal the tddux-green ones.

tools/evals tests run (node --test): the plan's 14 files, 608 tests, 0 fail; eval, slim, check-citations, green-asks,
variants and first-skill, 265 tests, 0 fail; aggregate, check-provenance, copies, dry-run, guard-controls, guards,
mutation-rows, plugin-eval, run-folders, shipped-text, templates and trace, 296 tests, 0 fail. The full
`npm --prefix tools/evals run check` was not run (heavy-lock work for the orchestrator).

## Planned runs of the recorded run sets

Measured with a scratch probe (`readRunSet` + `planRuns` with `evalsRoots`) at START and after; the full list of
recorded suite/case names is identical.

| Run set | Generation | Planned runs |
|---------|-----------:|-------------:|
| leaf-read-23.1.2 | 0 | 78 |
| rename-23.2 | 1 | 264 |
| v2-smoke-28 | 1 | 10 |

## Codemod and replay proof

- Codemod (scratch `codemod.ts`, never committed): 113 `git mv` path moves after the two folder moves (nine suite
  folders, their case folders, `advice-only-tddux-green`, the `quiet-`/`sibling-quiet-tddux-green.md` graders), then
  302 files rewritten with 1,187 replacements. Positive control: the dry run before the fixture removal counted 304
  files and 1,191 replacements; the two removed fixtures held the other 2 files and 4 replacements.
- Generators: `node tools/evals/port-cases.ts` (trigger-tddux-red 41, trigger-tddux-green 28, trigger-tddux-refactor
  34, routing 13 cases) and `node tools/evals/green-asks.ts` (routing-tddux-green 19, -ws 15) left every file under
  `evals/tddux` and `evals/tddux-apply` byte-identical to the codemod's output (1,250 files hashed before and after).
- Replay proof (scratch `replay.ts`): every file at START, its path mapped (the tpp workspace whole, other live paths
  by the token) and, for live files, its bytes mapped, compared with the file now. **3,678 files replayed, 796 of them
  moved or rewritten by the map, 0 mismatches, 0 files tracked now that START does not account for.** The tpp
  workspace's 331 files match START byte for byte at their new path (D-03). The two removed fixtures are gone.
- `git diff --quiet 98579f95 -- evals/results` and `git diff --quiet 1777b2c9 -- evals/results`: both exit 0.

## Hand edits (19 files, checked outside the replay)

| File | Edit |
|------|------|
| `tools/evals/names.ts` | appends the generation `{ 'tddux-tpp': 'tddux-green' }` (D-17) |
| `tools/evals/check-names.test.ts` | the two-generation table assert; three round-trip rows take the tddux-green current spelling; era legs for currentName, generationOf, spelledAt and names with no token |
| `tools/evals/run-set.test.ts` | swept, then three expected case lists re-sorted; era legs for recordedGeneration and planned run counts of the three committed run sets |
| `tools/evals/apply-suites.test.ts` | re-pins the three v1 apply suites; `versions` rows renamed; the map-back test against the START pins (D-21) |
| `tools/evals/step-skills.test.ts` | swept, then folder lists re-sorted |
| `tools/evals/eval.test.ts` | swept, then the expected refusal message re-sorted |
| `tools/evals/check-citations.ts` | the Transformation Priority Premise reason says "the name of the ordering tddux-green applies", without the named-for claim |
| `.claude/skills/tddux-red-workspace/tools/routing-gate/citations.ts` | `slugRe` built from `skillNames` (D-20) |
| `.claude/skills/tddux-red-workspace/tools/check-rgr-routing.evasions.test.ts` | swept, then 17 recorded removed/added counts raised by 2 per slug in the entry's find or repl |
| `.claude/skills/tddux-red-workspace/tools/routing-gate/floors.test.ts` | swept, then the invented owner `tddux-green` became `tddux-teal` |
| `.claude/skills/tddux-red-workspace/tools/routing-gate/intro.test.ts` | the one token the codemod missed: `\ntddux-tpp` in a string, where the escape's `n` sits next to the token |
| `.claude/skills/tddux-red-workspace/tools/routing-gate/context.test.ts` | swept, then the folder list re-sorted |
| `.claude/skills/tddux-red-workspace/variants/build-variants.test.ts` | swept, then the delta lines re-sorted |
| `.claude/skills/tddux-refactor-workspace/tools/verify-scaffold.test.ts` | swept, then four pinned description lengths and one byte offset raised by 2 |
| `.claude/skills/tddux-red-workspace/tools/lib/row-guards.test.ts` | swept, then restored to its START bytes (mirrors the provenance pair) |
| `.claude/skills/tddux-red-workspace/tools/red-references/provenance.test.ts` | swept, then restored to its START bytes (mirrors the provenance pair) |
| `evals/fixtures/graders/quiet-tddux-green.json` | pass evidence names `tddux:tddux-red` |
| `.planning/PROJECT.md` | lines 9 and 261 only, slug and command |
| `CHANGELOG.md` | the `## [Unreleased]` breaking-change entry above `## [tddux@0.1.1]`; released entries untouched |

## Apply pins

| Suite | START pin (map-back target) | New pin |
|-------|-----------------------------|---------|
| apply-tddux-green | 18983f68e2c928c026c94a8be55614df4add7ad5577d370d72dbf4e44d44728c | a8840aeac381baa2f558d1f73f54268feaba7538bfea78f03c7545c1028489dc |
| apply-tddux-green-invoke | 05ea64d69c068d5537f46e8e19da3991b0f28d6bc4289f5dcdd68b54b32a4810 | e7dfd420b366828790a9833d2cc8a1c5a469c7a9c8928b55dc226621eac8bd5b |
| apply-tddux-green-prior-red | 2d15c3246acfa34d768195245a27b15fca475d6842d42402cf3f1d0fc03fabbf | 253af9b47c2b03e55ce6320af536d9395e1b25593aed088bdb0ce9495af2bcaf |

## Role-sentence ledger (D-07)

`git diff 98579f95 -- .claude/skills/tddux-red-workspace/tools/routing-gate/ask-classes.ts` changes six sentences, each
by the slug only. As they now read:

- Entry 2 (red-narrative): "Making that failing test pass by changing behavior is the green / transformation step (tddux-green)."
- Entry 4 (refactor-narrative): "Its two siblings own the neighboring steps -- tddux-green the green / transformation step (changing behavior so that a failing test passes), tddux-red the red step (deciding and writing the next failing test)."
- Entry 5 (tpp-narrative): "tddux-green does the green / transformation step: turning a failing (red) test green by changing behavior."
- Entry 7 (laws-classify): "- Law 3 -- the tddux-green handoff: write only as much production code as it takes to pass the one failing test."
- Entry 8 (laws-classify): "That is the green step, and it is tddux-green's job, not this skill's."
- Entry 9 (laws-classify): "tddux-red confirms the red bar fails for the right reason and hands the failing test forward; tddux-green then chooses the minimal transformation that turns it green."

Entries 1, 3 and 6 hold no slug and are unchanged.

## Files that keep the old name

`git grep -l tddux-tpp -- . ':!.planning' ':!evals/results' ':!CHANGELOG.md' ':!.claude/skills/tddux-green-workspace'`
prints 29 files, each kept on purpose:

| File | Reason |
|------|--------|
| `.claude/skills/tddux-red-workspace/EVAL-RESULTS.md` | record |
| `.claude/skills/tddux-red-workspace/e2e-red-gilded-rose/EVAL-RESULTS.md` | record |
| `.claude/skills/tddux-red-workspace/e2e-red-gilded-rose/RUN-GATE.md` | record |
| `.claude/skills/tddux-red-workspace/e2e-rgr-routing/RUN-GATE.md` | record |
| `.claude/skills/tddux-red-workspace/e2e-red-gilded-rose/targets.json` | record (judge notes of what was graded) |
| `.claude/skills/tddux-red-workspace/e2e-red-radix-ng/targets.json` | record |
| `.claude/skills/tddux-red-workspace/e2e-red-srvx/targets.json` | record |
| `.claude/skills/tddux-red-workspace/evals/evals.json` | record (skill-creator era expected output) |
| `.claude/skills/tddux-red-workspace/evals/heldout-d09.json` | record (a note field the generator does not emit) |
| `.claude/skills/tddux-red-workspace/provenance/principle-backing-sources.md` | provenance pair |
| `.claude/skills/tddux-red-workspace/tools/lib/row-guards.ts` | provenance pair (predicate and `retiredLabels`) |
| `.claude/skills/tddux-red-workspace/tools/lib/row-guards.test.ts` | mirrors the provenance pair (deviation 1) |
| `.claude/skills/tddux-red-workspace/tools/red-references/provenance.test.ts` | mirrors the provenance pair (deviation 1) |
| `.claude/skills/tddux-refactor-workspace/E2E-FINDINGS.md` | record |
| `.claude/skills/tddux-refactor-workspace/EVAL-RESULTS.md` | record |
| `.claude/skills/tddux-refactor-workspace/e2e-angular/RESULTS.md` | record |
| `.claude/skills/tddux-refactor-workspace/e2e-gilded-rose/GR-RESULTS.md` | record |
| `.claude/skills/tddux-refactor-workspace/e2e-nx/E2E-RESULTS.md` | record |
| `.claude/skills/tddux-refactor-workspace/e2e-gilded-rose/targets.json` | record |
| `.claude/skills/tddux-refactor-workspace/e2e-nx/targets.json` | record |
| `.claude/skills/tddux-refactor-workspace/grading/head-to-head/claims.json` | record |
| `tools/evals/names.ts` | names list (old keys) |
| `tools/evals/check-names.test.ts` | a test that spells old names on purpose |
| `tools/evals/first-skill.ts`, `first-skill.test.ts` | Phase 29 arm vocabulary |
| `tools/evals/green-asks.ts`, `green-asks.test.ts` | Phase 29 arm vocabulary |
| `tools/evals/variants.ts`, `variants.test.ts` | Phase 29 arm vocabulary |

Also kept: `.planning/**` except the two PROJECT.md lines, `evals/results/**`, the released CHANGELOG entries, and the
whole `.claude/skills/tddux-green-workspace/` (moved, bytes unchanged). No file inside the moved workspace had to name
the new slug for a check. A case-insensitive search for other spellings (`tddux_tpp`, `tdduxTpp`, `TDDUX-TPP`) over the
live set finds nothing.

## Deviations from Plan

1. **[Rule 1 - Bug] The codemod missed one token next to an escape.** In `intro.test.ts` line 60, `\ntddux-tpp` has
   the letter `n` of the `\n` escape on its left, so the boundary rule skipped it and mutation test 9c failed. Fixed by
   hand to `\ntddux-green`; a search for `tddux-tpp` with no boundary over the live set then found only the kept files.
2. **[Rule 1 - Bug] Two test files that mirror the provenance pair were swept.** The plan kept `row-guards.ts` and
   `principle-backing-sources.md` but did not list `row-guards.test.ts` and `red-references/provenance.test.ts`, whose
   fixtures copy that row; the sweep failed eight tests. Both are restored to their START bytes and kept with the pair.
3. **[Rule 1 - Bug] Data the plan did not list moved with the slug:** 17 recorded removed/added counts in the evasion
   test, five pinned lengths or offsets in `verify-scaffold.test.ts`, sorted lists in five test files, and one
   invented out-of-list owner (`tddux-green` in `floors.test.ts`, now `tddux-teal`). No gate rule, floor, threshold or
   evasion verdict changed; gate rows stay 229 / 0 FAIL and evasions 56 / 0 / 11.
4. **[test-first] Cycle 1's green changed three existing rows.** Appending the generation failed three round-trip rows
   that pinned the one-generation current spelling (# fail 3); their current column took the tddux-green spelling in
   the green step. Logged in the cycle log.
5. **[Process] Staging.** A script that staged the modified files by name was refused by the permission classifier;
   staging was done with plain `git add` calls naming each file, and the `git mv`'d suite folders by folder path.
   Nothing was staged with `.`, `-A` or `-u`.
6. **[Process] Commit ledger file** under the worktree git dir was not written (compound git commands are refused in
   this worktree); START is recorded above and `commits: 2` counts the rename and the docs commit.

`git show` lists 124 deleted paths in the rename commit: 122 are renames whose small files changed enough that git's
rename detection reports them as delete plus add (the replay proof finds each at its mapped path); the two real
removals are the tpp grader fixtures.

## Known Stubs

None.

## Environment

Junctions created (not deleted), each to the main checkout's folder of the same path: `tools/evals/node_modules`,
`.claude/skills/tddux-red-workspace/node_modules`, `.claude/skills/tddux-refactor-workspace/node_modules`. No install
was run.

## For the orchestrator

1. The full `npm --prefix tools/evals run check` in a heavy-lock slot, and `claude plugin validate .`.
2. D-09 instruction-file review of the SKILL.md and reference changes (slug only) and of the CHANGELOG entry.
3. In the main checkout, move the untracked files left under `.claude/skills/tddux-tpp-workspace/` into
   `.claude/skills/tddux-green-workspace/` with `Move-Item`.
4. Accept the cycle log.

## Self-Check: PASSED

- FOUND: plugins/tddux/skills/tddux-green/SKILL.md, tools/evals/names.ts (generation present), CHANGELOG.md
  (`## [Unreleased]`), .planning/phases/31-fold-rename/31-03-CYCLE-LOG.md
- FOUND: c93d9087 is HEAD at the time of writing, on top of START 98579f95

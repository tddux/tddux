# Plan 31-03 cycle log

One line per cycle, as each cycle ended. Red runs use `node --test --test-reporter=tap <file>`.

1 | the rename list holds two generations, the lz to tddux map and then tddux-tpp to tddux-green | red: # fail 1 / Expected values to be strictly deep-equal: (actual holds the lz table only) | green: 3 (constant -> constant+), `renames` gains the table `{ 'tddux-tpp': 'tddux-green' }`; the run after it failed three rows of the existing round-trip table (# fail 3), the rows that pinned the one-generation current spelling (trigger-lz-tpp-14, advice-only-lz-tpp, lz-red-lz-tpp-lz-refactor), and their current column took the tddux-green spelling, the spec this cycle changes | refactor: none
test-after | a name recorded in the lz era reaches the tddux-green spelling in one currentName call | currentName('doing-lz-tpp-01') is 'doing-tddux-green-01' over the real list (passed on its first run)
test-after | generationOf places a name in generation %d of the real rename list | doing-lz-tpp-01 is 0, apply-tddux-tpp-v2-conjured is 1, doing-tddux-green-01 is 2 (passed on its first run)
test-after | spelledAt gives doing-tddux-green-01 at generation %d as %s | doing-lz-tpp-01 at 0, doing-tddux-tpp-01 at 1, itself at 2 (passed on its first run)
test-after | a name with no whole skill token keeps its spelling at every generation of the real list | routing, apply-loop-v2-conjured, tddux-greenx and xtddux-tpp (passed on its first run)
test-after | each committed run set is spelled at its own generation | leaf-read-23.1.2 at 0, rename-23.2 and v2-smoke-28 at 1 (passed on its first run)
test-after | each committed run set plans the same runs after the rename | leaf-read-23.1.2 78, rename-23.2 264, v2-smoke-28 10, the counts a scratch probe measured at START; the probe's full list of recorded suite/case names is identical before and after (passed on its first run)
test-after | the renamed suite %s, its new slug mapped back, hashes to its pre-rename pin %s | apply-tddux-green, -invoke and -prior-red with tddux-green mapped back to spelledAt('tddux-green', 1) in every path and byte hash to the START pins 18983f68..., 05ea64d6..., 2d15c324...; the new pins differ from those, so the map does real work (passed on its first run)

## Changes outside a cycle

- `citations.ts` slug pattern (D-20): after the sweep, `citations.test.ts` went red with five failures (# fail 5), all from
  the hidden `tddux-(?:red|tpp|refactor)` alternation that the swept fixtures no longer matched. The pattern is now
  built from `skillNames`; the file then passed (# fail 0). Not a single-failure red, so not logged as a cycle.
- Sorted lists the rename reordered (tddux-green sorts before tddux-red): run-set.test.ts (three tests),
  step-skills.test.ts (two), eval.test.ts (one), context.test.ts and build-variants.test.ts in the red workspace.
- Recorded lengths that grew by the slug's two extra characters: 17 evasion records in
  check-rgr-routing.evasions.test.ts (each delta checked against 2 x the slug count of its find and repl text) and five
  pinned lengths or byte offsets in the refactor workspace's verify-scaffold.test.ts.
- floors.test.ts used `tddux-green` as an invented out-of-list owner at START; it is a skill now, so the fixture uses
  `tddux-teal` instead.

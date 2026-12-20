---
plan: 33-02
range: bc0a4447..5c204f43
status: fixed
reviewers:
  - thermos-experimental:claude-thermo-nuclear-reviewer (opus, medium) -- 0 blocker, 0 high, 2 medium, 5 low
  - thermos-experimental:claude-thermo-nuclear-code-quality-reviewer (opus, medium) -- 0 blocker, 0 high, 4 medium, 4 low
  - plugin-dev:skill-reviewer -- 3 major, 8 minor (no shell; read the files at HEAD)
---

# 33-02 instruction review: triage

All rulings below are Claude's, made under the AFK contract; none is Lars's. Sources: TR = thermo reviewer, CQ = code-quality
reviewer, SR = skill reviewer.

| Id | Finding (sources) | Ruling |
|----|-------------------|--------|
| F1 | Done check 5's exemption ("the function an `expression -> function` change calls") lets a new collaborator through as that function (TR M1; plan checker info) | Fix: limit it to a function written in the same module and called directly, never passed in, injected, imported from a new module or put behind a new object; say a collaborator or seam is never exempt. |
| F2 | "Name the first level of seam-order.md" can name a level no production refactoring makes (levels 1, 2, 4, 5, 7) (TR M2; SR 10) | Fix: seam-order.md marks which levels a production refactoring makes (3, 6); tddux-green names the first supported such level. When an earlier level fits that needs no production change, no preparation is needed: the test needs that change, so tddux-green stops (inside or outside the loop) naming the level and the test, and never edits the test. |
| F3 | seam-order.md's "supported" means "the code already offers it", which rules out level 3 for every preparation (SR 3) | Fix: supported = the codebase already uses it for this kind of dependency, in production code or its tests; the preparation may add it to the code under test. |
| F4 | "Outside it" now follows the seam sentence and no longer clearly means tddux-red's loop; unclear whether the outside stop names a seam level (SR 1, TR L1, CQ 5) | Fix: move the seam sentence after both branches, say "Outside tddux-red's loop", and make the seam lookup apply to both branches. |
| F5 | README "never adds a parameter, collaborator or seam inside the green step" and CHANGELOG "a seam or collaborator never enters a green" overstate check 5, which allows one the new test calls or passes (CQ 1, TR L3) | Fix: qualify both with "that the new test does not call or pass"; fold the README sentence into its earlier statement so it is said once. |
| F6 | The not-open condition is defined twice in SKILL.md (paragraph and step 4), in different words (CQ 2, SR 6) | Fix: keep the definition in step 4; the paragraph opens "When step 4 finds the code not open to the change, make no production edit ...". Update the pins and the order test anchors with it. |
| F7 | Mixed cases are undefined: (a) every candidate dropped, some by check 5 and the rest by checks 2-4; (b) a high-priority candidate dropped by check 5 alone while a low-priority candidate passes cleanly (TR L4, SR 7) | Fix: (a) counts as not open when at least one candidate is dropped by check 5 alone and none passes every check; (b) stays on the impasse route (SPEC acceptance 2: a low-priority transformation that needs no structure-only edit takes the impasse route); say both in step 4 in one sentence each. |
| F8 | A structure-only edit first caught at step 8 undoes and stops, ending the loop instead of handing back (SR 11, TR L4) | Fix: one clause in the not-open paragraph: when step 8's check 5 fails on an edit a preparation would make, undo the change and take the not-open route, not the generic stop. Keep green-done.md's undo rule as is. |
| F9 | SKILL.md's Reference material list omits seam-order.md (SR 4) | Fix: add it. |
| F10 | green-done.md's seam-order pointer reads as unconditional on every green (SR 5) | Fix: make it conditional ("for a seam or collaborator, the order is in ..."). |
| F11 | The exemption examples miss `constant -> scalar`, whose argument is a new parameter the test passes (SR 8) | Fix: add it as an example of an edit the new test passes, so check 5 does not drop it. |
| F12 | seam-order.md states the module-mock rule twice and its Scope restates the whole route (SR 9, CQ 7) | Fix: cut the intro's module-mock clause; reduce Scope to what the file owns and who opens it. |
| F13 | Hand-back fixtures in handoffs.test.ts hard-code the floor count (CQ 4) | Fix: build passing fixtures from `handbackFloor['tddux-green']` and the under-floor ones from floor - 1; keep the one literal pin on the floor value. |
| F14 | Not-open pins are word for word, including a trailing `;` (CQ 5) | Fix with F4/F6: re-pin the obligations (no production edit, no GREEN line, the hand-back with catalog name and test, the outside stop, prepared once at most, never skip/edit/delete the test); drop the punctuation pin. |
| F15 | The seam-order drift guard catches only a full seven-level copy; one test re-checks content the order test pins (CQ 6) | Fix: name the test for what it catches (a whole copy); drop or fold the duplicate phrase test. |

## Not fixed here

- CQ 3 (the gate's floor counts sentences, so the three hand-back branches cannot merge into one rule): a routing-gate
  design change across both skills; recorded for the milestone review. Inferred, not tried.
- CQ 8 (tally strings in the evasions suite): the suite's existing golden-master style, not new here.
- SR 2 and TR L2 (tddux-red has no receiving side for a preparation hand-back yet): plan 33-03 adds it (D-06..D-10).
  No tag or release between 33-02 and 33-03.
- TR L5 (the tests pin wording, not behaviour): a behavioural eval with seam-needed fixtures inside and outside the loop
  is owed to Phase 36's eval work.

## Fix round result

Commits: 01412753 (shipped text and its pins), d44eafcf (hand-back fixtures), d166ca0d (README, CHANGELOG). Cycles in
33-02-CYCLE-LOG.md, "Fix round". Line numbers are at d166ca0d.

| Id | What changed | Commit |
|----|--------------|--------|
| F1 | green-done.md:49-53: the exemption holds only for a function written in the same module and called directly, never passed in, injected, imported from a new module or put behind a new object; "A collaborator or seam is never exempt." Pins: shipped-contract.test.ts:76-77 | 01412753 |
| F2 | seam-order.md:10-11: levels 3 and 6 change production code, so a preparatory refactoring makes them. tddux-green SKILL.md:92-95: take the first level the codebase supports, name one a preparation makes, else stop (inside the loop as well) naming the level and the test; stop list SKILL.md:124. Pins: loop-text.test.ts (`naming the level and the test`), shipped-contract.test.ts:236 | 01412753 |
| F3 | seam-order.md:8-10: supported = the codebase already uses it for this kind of dependency, in production code or its tests; a preparation may add it to the code under test. Pin: shipped-contract.test.ts:236 | 01412753 |
| F4 | SKILL.md:90-92: "Outside tddux-red's loop, stop ..." follows the hand-back; the seam lookup comes after both branches, "in either case". Pins: loop-text.test.ts | 01412753 |
| F5 | README.md:150-154: qualified once in the green-step bullet, the What-it-will-not-do sentence removed (README.md:166); CHANGELOG.md:34 qualified | d166ca0d |
| F6 | SKILL.md:87: the paragraph opens "When step 4 finds the code not open to the change, make no production edit ..."; the definition lives in step 4 (SKILL.md:235-238); order-test anchor unchanged | 01412753 |
| F7 | SKILL.md:235-239: (a) not open when no candidate is left and at least one is dropped by check 5 alone; (b) open when a candidate is left, even when check 5 dropped a higher-priority one, with step 7 deciding a low-priority pick. Pins: loop-text.test.ts | 01412753 |
| F8 | SKILL.md:98-99: when step 8's check 5 fails on an edit a preparation would make, undo as green-done.md says and take the not-open route. green-done.md's undo rule unchanged. Pin: loop-text.test.ts | 01412753 |
| F9 | SKILL.md:284-285: Reference material lists seam-order.md | 01412753 |
| F10 | green-done.md:48: "For a seam or collaborator, the order is in .../seam-order.md." | 01412753 |
| F11 | green-done.md:48-49: "A parameter the new test passes, such as the argument a `constant -> scalar` change returns, is not one." Pin: shipped-contract.test.ts:78 | 01412753 |
| F12 | seam-order.md:3-4 Scope reduced; seam-order.md:8 drops the intro's module-mock clause (level 7 keeps it) | 01412753 |
| F13 | handoffs.test.ts:155-157: fixtures built from `handbackFloor['tddux-green']` and floor - 1; the floor's literal pin stays at handoffs.test.ts:88 | d44eafcf |
| F14 | loop-text.test.ts: not-open pins re-cut to the obligations (9 -> 15); the `;` stop-list pin is now `is still not open after a preparation` | 01412753 |
| F15 | shipped-contract.test.ts:214: renamed for the whole copy it catches; the phrase test (shipped-contract.test.ts:236) drops the module-mock phrase the order test covers | 01412753 |

Counts: routing gate 229 rows before and after; evasions 57 CAUGHT, 0 OPEN before and after; hand-back floor 3; loop-text
78 -> 84 tests, shipped-contract 58 -> 61 tests, the other targeted suites unchanged.

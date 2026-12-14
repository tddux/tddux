---
plan: 33-02
range: bc0a4447..5c204f43
status: triaged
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

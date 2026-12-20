# 31-05 D-09 instruction-file review

Commits under review: 888e8eed (green description leads with the make-pass ask) and 1642945c (surface ids
`tpp-*` -> `green-*`, F2 re-anchored), base cd375ecd. Reviewed 2026-12-14 by `plugin-dev:skill-reviewer` and
`thermos-experimental:claude-thermo-nuclear-reviewer` (opus, medium). The code-quality reviewer was not run for
this plan: the change is one frontmatter description and a mechanical id rename, which the deep reviewer checked
in full (521 routing tests, 0 failures; no old id left; F2's verdict, label, floor and rule unchanged; its pins
drop 6 characters on each side, net change unchanged).

## Findings and dispositions

| # | Source | Rating | Finding | Disposition |
|---|--------|--------|---------|-------------|
| 1 | skill Major, deep Medium (both) | Medium | The description claims plain "fix the code so a test passes" asks, which also match a regression or a broken suite; the body stops on both (`SKILL.md` stop rules, "a regression to diagnose") and the old non-TDD exclusion was dropped | Fixed: "Not for a test that broke after an unrelated change or several failing tests at once -- that is a regression to diagnose." |
| 2 | skill Minor 1 | Minor | TPP keyword sentence repeats "transformation priority list" and its "that" attaches to the wrong noun | Fixed: "a make-pass ask that names TPP, transformation priority, or the next transformation ... is also its" |
| 3 | skill Minor 3, deep Low | Low | "Which transformation fits this failing test" is claimed by neither green nor coach, while coach sends it to green | Fixed: added "or asks which transformation fits this failing test" |
| 4 | skill Minor 2 | Minor | "walk someone through the cycle" should be "the whole cycle", as coach and the body say | Fixed |
| 5 | skill Minor 4 | Minor | "or to judge whether a test is a good test" may be filler | Kept: no eval says green fires on it either way; the sentence costs 45 of the 76 characters of headroom |

The trigger effect of every wording here is inferred from the text, not measured: trigger evals are metered and
wait for Lars (EVAL-03 and the description evals deferred by D-08).

Checks after the fix: description 1460 chars (76 headroom), single-axis `banned=[]`; routing gate GREEN; evasions
56 CAUGHT / 0 OPEN / 11 CEILING; red workspace `npm run check` GREEN; check-skills OK; parity-0-1-1 OK; identity,
check-skills, parity and shipped-contract tests 204 pass / 0 fail; ASCII only.

# 31-03 D-09 instruction-file review

Commit under review: c93d9087 (rename `tddux-tpp` -> `tddux-green`), base 98579f95. Reviewed 2026-12-14 by
`thermos-experimental:claude-thermo-nuclear-reviewer` (opus, medium),
`thermos-experimental:claude-thermo-nuclear-code-quality-reviewer` (opus, medium) and `plugin-dev:skill-reviewer`.

Verdicts: deep review no Blocker/High/Medium; code quality one Medium, one Low; skill review Pass (0 critical, 0
major, 2 minor). All three confirmed: no `tddux-tpp` under `plugins/`, every link and hand-off resolves, every
changed line in SKILL.md and references is the slug alone.

## Findings and dispositions

| # | Source | Rating | Finding | Disposition |
|---|--------|--------|---------|-------------|
| 1 | quality | Medium | CLAUDE.md GSD stack block (lines 45-151) called `tddux-green` a "coach" after the slug swap (lines 60, 101, 105, 106, 128) and showed a one-skill tree | Fixed: the lines now describe the green step, the tree says one folder per skill. The block's v1 source no longer exists (`.planning/research/STACK.md` is now the v0.2.0 research record, kept as is); a GSD regeneration would rewrite the block from that record, so check the block after any regeneration |
| 2 | quality | Low | CHANGELOG Unreleased: maintainer note on the manifest version, routing bullet repeats the first, removed command not under `### Removed` | Fixed: version sentence dropped, bullets folded, `### Removed` added |
| 3 | deep | Low | `## [Unreleased]` has no compare-link definition | Left until the release, when the heading becomes a version with its own link |
| 4 | deep | Low | Breaking-change note named prompts, not settings keyed on the skill name | Fixed: "Saved prompts, instructions or settings that name `tddux-tpp`" |
| 5 | deep | Low | CLAUDE.md said the plugin "shipped as tddux@0.1.1" while listing `tddux-green` | Fixed in CLAUDE.md and its source PROJECT.md: "last released as tddux@0.1.1, where the green-step skill was still `tddux-tpp`" |
| 6 | deep | Low (observation) | No guard fails the build if `tddux-tpp` returns to shipped files | Open, deferred: `check-names.ts` covers `lz` tokens only. Price: extend its needle to every old key of `renames` with the CHANGELOG exceptions, one test-first cycle; candidate for the milestone review round |
| 7 | skill | Minor | README migration table lacks a `/tddux:tddux-tpp` row | Declined: D-18 keeps the old command out of the READMEs; the CHANGELOG entry carries it |
| 8 | skill | Minor | Green description's TPP keyword trigger overlaps `tddux-coach` | Carried to plan 31-05, which rewrites that description (tie the TPP keywords to the make-pass ask) |
| 9 | skill | Info | Four user-scope lars-mode files still route through `tddux:tddux-tpp` | Already under Blocked on Lars (user-scope commit after Phase 31) |

Guards after the fixes: identity, check-names and shipped-contract tests 166 pass / 0 fail; check-names OK
(3704 files); routing gate GREEN; the three edited files are ASCII only.

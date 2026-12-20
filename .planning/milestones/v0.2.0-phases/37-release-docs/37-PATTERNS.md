# Phase 37: Release docs - Pattern Map

**Mapped:** 2026-12-19
**Files analyzed:** 10
**Analogs found:** 9 / 10

## File Classification

| New/Modified File | Role | Data Flow | Closest Analog | Match Quality |
|-------------------|------|-----------|----------------|---------------|
| `tools/evals/shipped-contract.test.ts` (version pin) | test | transform | commit `0a207588` (0.1.1 bump: same 1-line pin edit) | exact |
| `plugins/tddux/.claude-plugin/plugin.json` | config | static | commit `0a207588` (version line) | exact |
| `CHANGELOG.md` | doc | static | `CHANGELOG.md:106-128` `[tddux@0.1.1]` section + link lines 269-272 | exact |
| `.claude-plugin/marketplace.json` (description only) | config | static | itself; constraints in `shipped-contract.test.ts:122-145` | role-match |
| `README.md` | doc | static | its own "Moving an existing install" section (lines 50-80) | role-match |
| `plugins/tddux/README.md` | doc | static | its existing absolute-URL link to the root README | role-match |
| `plugins/tddux/skills/tddux-coach/SKILL.md` | skill | static | no change recommended (RESEARCH Doc Inventory) | n/a |
| `.planning/phases/37-release-docs/37-USER-SCOPE-TPP-LIST.md` | doc (audit list) | batch (search -> table) | none tracked; RESEARCH "User-Scope List" table | none |
| `evals/results/release-37/run-set.json` | config | batch | `evals/results/fold-31/run-set.json` | exact |
| `evals/results/release-37/FINDINGS.md` (+ RESULTS.md from aggregate) | doc | batch | `evals/results/fold-31/FINDINGS.md` | exact |

All analog paths checked with `git ls-files` (fold-31's three files are tracked).

## Pattern Assignments

### Version bump: `shipped-contract.test.ts` then `plugin.json`

**Analog:** commit `0a207588` "chore(release): number the debt paydown release 0.1.1 and record it in the changelog"
touched exactly `CHANGELOG.md` (+23), `plugins/tddux/.claude-plugin/plugin.json` (1 line),
`tools/evals/shipped-contract.test.ts` (1 line). Copy that file set and subject shape, e.g.
`chore(release): number the tddux-green release 0.2.0 and record it in the changelog`.

Test-first order (D-07): edit `tools/evals/shipped-contract.test.ts:307-310`
```typescript
test('the version lives in plugin.json only', () => {
  assert.ok(folded('plugins/tddux/.claude-plugin/plugin.json').includes('"version": "0.1.1"'));
  assert.ok(!folded('.claude-plugin/marketplace.json').includes('"version"'));
});
```
`"0.1.1"` -> `"0.2.0"`, run `node --test shipped-contract.test.ts` from `tools/evals` (red), then
`plugin.json:4` `"version": "0.1.1",` -> `"0.2.0",` (green). Marketplace gets no version.

### `CHANGELOG.md`

**Analog:** `[tddux@0.1.1]` section, lines 106-110:
```markdown
## [tddux@0.1.1] - 2026-12-13

Pays down the debt tddux@0.1.0 left. The shipped change is in the step skills' text: ...
The plugin manifest moves to version 0.1.1. Nothing is renamed and no command changes.

### Changed
```
Shape: heading, one intro paragraph (here: the D-03 migration note, reshaped from current `[Unreleased]` lines
10-15), then Keep a Changelog `###` groups (Added / Changed / Removed already present in `[Unreleased]`).

Link lines (269-272), insert the new one first:
```markdown
[tddux@0.1.1]: https://github.com/tddux/tddux/releases/tag/tddux%400.1.1
[tddux@0.1.0]: https://github.com/tddux/tddux/releases/tag/tddux%400.1.0
```
Heading/link form is decided by CONTEXT D-01 (corrected after research, Lars's ROADMAP ruling): heading
`## [0.2.0] - <date>`, link `[0.2.0]: https://github.com/tddux/tddux/releases/tag/v0.2.0`, no compare link.
This deliberately departs from the analog's `tddux@` form; RESEARCH Pitfall 2 / Open Question 2 is superseded by
D-01. There is no `[Unreleased]` link line to remove. `check-names.ts:71` keys on `## [lz-tdd@0.0.x]`, so the
rename does not affect it.

Bullet audit (D-02, D-05): the stale-bullet table in 37-RESEARCH.md "CHANGELOG.md `[Unreleased]`" gives the
shipped file:line per bullet; the SUMMARY records the citation per bullet.

### Manifest descriptions (`plugin.json:5`, marketplace entry)

Constraints to copy from `shipped-contract.test.ts:122-145`: both descriptions must keep naming `tddux-coach` and
must not say "coach" otherwise. `identity.test.ts:242-256`: every `tddux-*` token must be a skill folder (so
`tddux-green` keyword is allowed, `tddux-tpp` is not). `check-citations`: no author names in plugin.json.
Replacement phrasing suggested in RESEARCH Doc Inventory ("the simplest change that is enough, ranking
transformations by the Transformation Priority Premise").

### `README.md` and `plugins/tddux/README.md`

**Analog:** root README "Moving an existing install" (lines 50-80) is the existing upgrade section; add the 0.2.0
pointer as a sub-heading there or right after. The plugin README already links the root README by absolute GitHub
URL; reuse that form for the CHANGELOG link. Wording template (RESEARCH Pattern 2):
"Upgrading from 0.1.x: the green-step skill has a new name and command, `/tddux:tddux-green`, and its GREEN line has
a new form. See the 0.2.0 migration note in the [CHANGELOG](https://github.com/tddux/tddux/blob/main/CHANGELOG.md)."
Never spell the old slug (identity + retired-names tests). Plugin README `/plugin ` lines must equal the root's
(`identity.test.ts:197-202`). Stale lines to fix: root README 7-9, 145-147, 161-167, 182-187, 192-193.

### `evals/results/release-37/run-set.json`

**Analog:** `evals/results/fold-31/run-set.json` cell shape:
```json
{
  "cells": [
    {
      "arm": "fold-doing",
      "ref": "645dc7d7489cfece93516355783fbbb58af28737",
      "models": { "claude-sonnet-5-5": 8, "claude-opus-5-5": 5 },
      "suites": [{ "suite": "doing-tddux-green", "cases": ["doing-tddux-green-01"] }]
    }
  ]
}
```
(fold-31 prints one key per line; keep that formatting.) Fill per RESEARCH Pattern 3: arms `rel-doing`,
`rel-apply` (ref = D-12 full SHA), `base-doing`, `base-apply` (ref `d8d0def58ac82b597258be25ebe037fc38acc7ab`);
suites `doing-tddux-green`/`doing-tddux-green-01`, `apply-tddux-green-v3`/`apply-tddux-green-v3-conjured`. Arm
names match `/^[a-z0-9][a-z0-9-]*$/` (`guards.ts:7`). Count with `planRuns` (expect 52 for (a')).

### `evals/results/release-37/FINDINGS.md`

**Analog:** `evals/results/fold-31/FINDINGS.md`, section order to copy:
`## Inputs` (10), `## Options` with `### (a)/(b)/(c)` (26-67), `## Count and cost` (72), `## Graders that compare
on 0.1.1` (86), `## Pass rule` (100), `## Command, order and parts` (114), `## Stop rules` (151),
`## Hazard: the cases tree` (162), `## Ruling` (169), `## Part log` (174), `## Comparison under the pass rule` (181).

Pass rule text (lines 102-111) to adapt: Wilson 95% interval per baseline row; scale "8/8 gives [0.676, 1.000],
... 5/5 gives [0.566, 1.000]"; any row outside below goes to Lars under `Blocked on Lars`. Exclude `skill-fired`
and `green-line` (D-11, UNRESOLVED-1 (a')).

Stop rules (lines 153-160): planned count check before part 1; before every part, runs started + this part <=
planned count and projected spend <= 20 USD; usage-limit stops resumed with `eval.ts rerun`.

Ruling (lines 169-172), the form to fill only after Lars answers:
```markdown
Lars, 2026-12-14: "1-3: OK", where item 1 was Claude's recommendation of option (a), the same-day `tddux@0.1.1`
arm: 78 runs, about 11.70 USD, stop at 20 USD, run under the heavy lock. Option (a) is approved with that spend.
```
Part log table header: `| Part | Model | Runs started | Cumulative | Spend so far | Result |`.
Comparison table header: `| Suite | Model | Grader | Phase 31 | Baseline (0.1.1) | Baseline 95% | Reads |`, closing
with a bold "The rule is met" / not-met line and the row count. Phase 36's `evals/results/green-36/FINDINGS.md`
carries the "Dry run" stub recipe (`_TDDUX_INTERNAL_EVAL_*` = `tools/evals/stubs.ts`).

## Shared Patterns

### Checker gate (all docs/manifest files)
From `tools/evals`: `node --test identity.test.ts shipped-contract.test.ts retired-names.test.ts && node
check-names.ts && node check-citations.ts && node check-provenance.ts` (baseline 141 pass), plus
`claude plugin validate .` at the root when a manifest changes. Full `npm run check` runs in CI.

### Public-repo hygiene (all committed files, especially the user-scope list)
Allowlist-inversion email scan (RESEARCH Code Examples); paths as `~/.claude/...`; list holds path, line,
"names green step: yes/no" and only the matched phrase.

## No Analog Found

| File | Role | Data Flow | Reason |
|------|------|-----------|--------|
| `37-USER-SCOPE-TPP-LIST.md` | audit list | batch | No earlier tracked user-scope list under `.planning`; use RESEARCH "User-Scope List" table (path relative to `~/.claude/`, lines) plus a yes/no column, and its `rg -n -o -F` command with control file |

## Metadata

**Analog search scope:** `CHANGELOG.md`, `git log -- plugins/tddux/.claude-plugin/plugin.json`,
`evals/results/fold-31/`, `tools/evals/*.test.ts` (via RESEARCH citations)
**Files scanned:** 6
**Pattern extraction date:** 2026-12-19

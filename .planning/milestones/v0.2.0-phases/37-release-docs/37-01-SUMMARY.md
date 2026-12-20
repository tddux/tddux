---
phase: 37-release-docs
plan: 01
subsystem: release-docs
status: complete
tags: [release, changelog, readme, manifest, version]
requires: []
provides:
  - "plugin.json at version 0.2.0, pinned test-first"
  - "CHANGELOG 0.2.0 section with the Migrating from 0.1.x note, audited bullets and the v0.2.0 tag link"
  - "a shipped-contract test tying the newest CHANGELOG heading to plugin.json's version"
  - "READMEs and manifests describing tddux-green as it ships, with an upgrade pointer"
affects: [37-03]
tech-stack:
  added: []
  patterns: ["version pin changed test-first", "README upgrade pointer that never spells the retired name"]
key-files:
  created: []
  modified:
    - tools/evals/shipped-contract.test.ts
    - plugins/tddux/.claude-plugin/plugin.json
    - .claude-plugin/marketplace.json
    - CHANGELOG.md
    - README.md
    - plugins/tddux/README.md
decisions:
  - "The plugin.json description drops the optional done-checks clause: a list with a fourth 'and' read badly, and the length stays near the old one."
  - "tddux-coach line 142 is reported under Coach finding, not edited (D-06)."
requirements: [DOC-01]
metrics:
  completed: 2026-12-19
  duration: about 35 min
actuals:
  tokens: 9000
  tasks: 3
  commits: 3
plan_head_before: 53b951236bb050c91a6f7a9f171334fb6ff39e8f
plan_head_after: 6757122b4057e834a3d2c3ae0f2bcb2c46f8aee3
---

# Phase 37 Plan 01: Release docs for 0.2.0 Summary

plugin.json moves to 0.2.0 under a red-first version pin and a new test that ties the CHANGELOG's newest heading to
that version; the CHANGELOG's 0.2.0 section opens with a migration note and every bullet is checked against the
shipped skill text (seven stale statements fixed); both READMEs and both manifests describe the green step as the
simplest change that is enough, and both READMEs point to the migration note without the retired name.

BASE: `53b951236bb050c91a6f7a9f171334fb6ff39e8f` (the plan was written at bc22588f; HEAD had moved to the plans
commit).

## Commits

| Task | Commit | Subject |
|------|--------|---------|
| 1 | 7d7e263c | chore(release): number the tddux-green release 0.2.0 and record it in the changelog |
| 2 | daa02b02 | docs(changelog): check the 0.2.0 notes against the shipped skill text |
| 3 | 6757122b | docs: describe tddux-green for 0.2.0 in the READMEs and manifests |

## Red run (Task 1)

`node --test shipped-contract.test.ts` from `tools/evals` after the test edits, before plugin.json and the CHANGELOG
changed: 88 tests, 86 pass, 2 fail, exactly the two expected:

- `the version lives in plugin.json only`: `AssertionError [ERR_ASSERTION]: The expression evaluated to a falsy
  value: assert.ok(folded('plugins/tddux/.claude-plugin/plugin.json').includes('"version": "0.2.0"'))`
- `the CHANGELOG's newest release heading carries plugin.json's version and names both green commands`:
  `AssertionError [ERR_ASSERTION]: the newest CHANGELOG heading is not the 0.1.1 release` (actual
  `'## [Unreleased]'`, expected `/^## \[0\.1\.1\] - \d{4}-\d{2}-\d{2}$/`)

After the bump and the CHANGELOG edit: 88 pass, 0 fail.

## Test and check results (final tip 6757122b)

| Check | Result |
|-------|--------|
| `node --test shipped-contract.test.ts` | 88 pass, 0 fail |
| `node --test identity.test.ts` | 53 pass, 0 fail |
| `node --test retired-names.test.ts` | 1 pass, 0 fail |
| `tsc -p tools/evals/tsconfig.json` | exit 0, no output (run after Task 1) |
| `node check-names.ts` | `check-names: OK (4461 files)` |
| `node check-citations.ts` | `[OK] no citations in 210 files` |
| `node check-provenance.ts` | `[OK] no planning notes in 210 files` |
| `claude plugin validate .` | `Validation passed`, no warning (the `tddux-green` keyword stays) |
| `git diff --quiet 53b95123..HEAD -- plugins/tddux/skills plugins/tddux/references` | exit 0 |
| `git diff --stat 53b95123..HEAD -- tools/evals` | only `shipped-contract.test.ts` |
| Staged-diff email scan, each commit | Tasks 1, 2: no email-shaped token; Task 3: only larsbrinknielsen@gmail.com (plugin.json context) |
| Staged-diff non-ASCII and home-path scans, each commit | no hit |

All acceptance greps of the three tasks read as the plan expects (heading, link line, migration heading, no
`[Unreleased]`, no `compare/`, `instead of the stop`, `default`, `four situations`, `writes no files`, `download`,
`CI`, `## Upgrading from 0.1.x`, the absolute CHANGELOG link, no `highest-priority` in either manifest, no retired
name in either README).

## CHANGELOG citation table (Task 2, the 0.2.0 section)

CHANGELOG lines are at tip 6757122b; shipped lines are at the same tip (unchanged since BASE).

| CHANGELOG lines | Bullet | Shipped source | Verdict |
|-----------------|--------|----------------|---------|
| 10-22 | Intro and Migrating from 0.1.x (one row) | `plugins/tddux/skills/tddux-green/SKILL.md:1-3` (name), `plugins/tddux/references/green-done.md:83-110` (GREEN form, no number) | fixed (reshaped per D-03) |
| 26-33 | Done checks before every GREEN line | `plugins/tddux/references/green-done.md:10-16`, `:72-73`; `plugins/tddux/skills/tddux-green/SKILL.md:208-209`, `:421-423` | fixed (fix 1) |
| 34-39 | Expectation hand-back | `plugins/tddux/skills/tddux-green/SKILL.md:181-193`; `plugins/tddux/skills/tddux-red/SKILL.md:157-162`, `:215-220`, `:328-333` | matches |
| 40-53 | Preparatory route | `plugins/tddux/references/green-done.md:55-73`; `plugins/tddux/skills/tddux-green/SKILL.md:195-209`; `plugins/tddux/skills/tddux-red/SKILL.md:199-213` | fixed (fix 2) |
| 54-55 | Preparatory entry | `plugins/tddux/skills/tddux-refactor/SKILL.md:100-113` | matches |
| 56-59 | Seam order | `plugins/tddux/references/seam-order.md:9-15` | fixed (fix 3) |
| 60-62 | Strategy by confidence | `plugins/tddux/skills/tddux-green/SKILL.md:350-370` | matches |
| 63-69 | Green kinds | `plugins/tddux/skills/tddux-green/references/kinds.md:3-21` | fixed (fix 4) |
| 70-73 | Whole first green and fix in place | `plugins/tddux/skills/tddux-green/SKILL.md:166-171`, `:415-418`; `plugins/tddux/skills/tddux-green/references/kind-fix-in-place.md:16-18` | matches |
| 74-75 | Bounded waits keep their bound | `plugins/tddux/references/green-done.md:43-46` | matches |
| 76-97 | Wider runs and the project's own checks (project checks part) | `plugins/tddux/skills/tddux-green/SKILL.md:92-154` (type check `:117-121`) | fixed (fix 5) |
| 76-97 | Wider runs and the project's own checks (command sources part) | `plugins/tddux/skills/tddux-green/SKILL.md:57-77`; same text `plugins/tddux/skills/tddux-red/SKILL.md:85-103`, `plugins/tddux/skills/tddux-refactor/SKILL.md:70-88` | fixed (fix 6) |
| 101-103 | `tddux-tpp` is now `tddux-green` | `plugins/tddux/skills/tddux-green/SKILL.md:2-11`; `plugins/tddux/skills/tddux-red/SKILL.md:147-149`; `plugins/tddux/skills/tddux-refactor/SKILL.md:115-117`; `plugins/tddux/skills/tddux-coach/SKILL.md:36` | matches |
| 104-107 | Loads on a plain make-it-pass request | `plugins/tddux/skills/tddux-green/SKILL.md:7-10` | fixed (fix 7) |
| 108-111 | The GREEN line names the move without a rank number | `plugins/tddux/references/green-done.md:83-128` | matches |
| 112-114 | Test runs keep the runner's output whole | `plugins/tddux/skills/tddux-green/SKILL.md:87-90`; `plugins/tddux/skills/tddux-red/SKILL.md:104-108`; `plugins/tddux/skills/tddux-refactor/SKILL.md:89-93` | matches |
| 115-118 | `tddux-red`'s loop ends only without a hard-coded result | `plugins/tddux/skills/tddux-red/SKILL.md:162-169` | matches |
| 119-121 | Skip budget | `plugins/tddux/skills/tddux-red/SKILL.md:222-235` | matches |
| 122 | A test set aside at an impasse comes back after one simpler test | `plugins/tddux/skills/tddux-red/SKILL.md:191-197` | matches |
| 123-124 | `tddux-refactor` never counts a skipped test as failing | `plugins/tddux/skills/tddux-refactor/SKILL.md:124-126` | matches |
| 128 | Removed: `/tddux:tddux-tpp` | `plugins/tddux/skills/tddux-green/SKILL.md:2` (the only green skill folder) | matches |

Nothing below the `## [tddux@0.1.1]` heading changed except the added `[0.2.0]` link line (diff read).

## tddux-coach audit (D-06, read only)

| Coach SKILL.md line | Green pointer | Names tddux-green |
|---------------------|---------------|-------------------|
| 7 | which transformation fits the code belongs to tddux-green | yes |
| 17-18 | the doing skills, tddux-green among them | yes |
| 36 | a request to make a failing test pass goes to tddux-green | yes |
| 84-88 | three green references under `skills/tddux-green/references/` | yes (by path) |
| 135 | Green: `skills/tddux-green/SKILL.md` | yes (by path) |
| 142 | for green, the named transformation and the smallest change | names no skill; see Coach finding |

No file under `plugins/tddux/skills` or `plugins/tddux/references` changed.

## Coach finding

For the orchestrator; not edited (D-06: a coach edit is a skill-text change that needs pins first and the four
reviews, and it moves 37-03's release ref).

- `plugins/tddux/skills/tddux-coach/SKILL.md:142` tells the walk-through to present "for green, the named
  transformation and the smallest change that makes the test pass". The shipped green step can pick a kind instead
  of a transformation (`skills/tddux-green/references/kinds.md:3-7`, and the GREEN line then names the kind's move,
  `references/green-done.md:96-100`), so for an error-path or reuse green this line reads incomplete rather than
  wrong. Related: the green pointer list at lines 83-88 does not list `kinds.md` or `green-done.md`, so a question
  about a green kind or a done check has no coach pointer. The research recommended no change; Claude's reading
  agrees that it does not block 0.2.0. If the orchestrator wants it fixed, it is a pins-first skill-text change with
  the D-06 reviews, landed before 37-03 pins its ref.

## Deviations from Plan

- **plugin.json description:** the optional done-checks clause the plan allowed was left out; the description keeps
  the other clauses, all four skill names and `tddux-coach`, and stays near its old length.
- **Ledger file:** the per-plan commit ledger under the git dir could not be written (the worktree guard refused the
  compound git command); `commits` and `plan_head_before` come from the recorded BASE and `git rev-list --count
  53b95123..HEAD` = 3.

Otherwise the plan ran as written.

## Known Stubs

None.

## Self-Check: PASSED

- FOUND: CHANGELOG.md, README.md, plugins/tddux/README.md, both manifests, tools/evals/shipped-contract.test.ts
- FOUND commits: 7d7e263c, daa02b02, 6757122b (ancestors of HEAD)

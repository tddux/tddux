---
phase: 31-fold-rename
verified: 2026-12-14T16:30:00Z
status: passed
score: 6/6 must-haves verified
covered_files:
  - .planning/phases/31-fold-rename/31-01-PLAN.md
  - .planning/phases/31-fold-rename/31-01-SUMMARY.md
  - .planning/phases/31-fold-rename/31-02-PLAN.md
  - .planning/phases/31-fold-rename/31-02-SUMMARY.md
  - .planning/phases/31-fold-rename/31-03-PLAN.md
  - .planning/phases/31-fold-rename/31-03-SUMMARY.md
  - .planning/phases/31-fold-rename/31-04-PLAN.md
  - .planning/phases/31-fold-rename/31-04-SUMMARY.md
  - .planning/phases/31-fold-rename/31-05-PLAN.md
  - .planning/phases/31-fold-rename/31-05-SUMMARY.md
  - .planning/phases/31-fold-rename/31-06-PLAN.md
  - .planning/phases/31-fold-rename/31-06-SUMMARY.md
  - CHANGELOG.md
  - CLAUDE.md
  - README.md
  - evals/results/fold-31/FINDINGS.md
  - evals/results/fold-31/RESULTS.md
  - plugins/tddux/README.md
  - plugins/tddux/references/red-green-refactor.md
  - plugins/tddux/skills/tddux-coach/SKILL.md
  - plugins/tddux/skills/tddux-green/SKILL.md
  - plugins/tddux/skills/tddux-green/references/fibonacci-worked-example.md
  - plugins/tddux/skills/tddux-green/references/transformations.md
  - plugins/tddux/skills/tddux-green/references/typescript-and-tco.md
  - plugins/tddux/skills/tddux-red/SKILL.md
  - plugins/tddux/skills/tddux-refactor/SKILL.md
  - tools/evals/green-asks.ts
  - tools/evals/names.ts
  - tools/evals/parity-0-1-1.test.ts
  - tools/evals/parity-0-1-1.ts
  - tools/evals/run-set.ts
covered_digest: "v4:sha256:78643ebb422dcb8daa1e7a1f3f2d6de1032242efa4705131c5445f142eddebdb"
behavior_unverified: 0
overrides_applied: 0
---

# Phase 31: Fold rename Verification Report

**Phase Goal:** `tddux-tpp` becomes `tddux-green` with its TPP procedure unchanged, every green request reaches it,
and the renamed TPP suites keep their 0.1.1 numbers before any later phase changes the skill.
**Verified:** 2026-12-14T16:30:00Z
**Status:** passed
**Re-verification:** No -- initial verification

Scope note: `git diff --stat 645dc7d7 HEAD -- plugins tools evals/tddux evals/tddux-apply README.md CHANGELOG.md
CLAUDE.md` prints nothing, so the plugin, the eval tools and the case trees at HEAD (4977c763) are Phase 31's end
state; the Phase 31.1 commits after 645dc7d7 touch only `.claude/skills/tddux-red-workspace/tools/loop-table/`, CI and
`.planning`.

## Goal Achievement

### Observable Truths (ROADMAP success criteria)

| # | Truth | Status | Evidence |
|---|-------|--------|----------|
| 1 | `skills/tddux-tpp/` is gone, `skills/tddux-green/` holds the skill, `/tddux:tddux-green` replaces `/tddux:tddux-tpp`; the rename reaches `names.ts`, the eval suite folders and every repository file that names the skill | VERIFIED | `ls plugins/tddux/skills` = coach, green, red, refactor; `plugins/tddux/skills/tddux-tpp` does not exist. `SKILL.md` frontmatter `name: tddux-green`. `tools/evals/names.ts` holds the second generation `{ 'tddux-tpp': 'tddux-green' }`. Suite folders `doing-tddux-green{,-invoke}`, `trigger-tddux-green`, `routing-tddux-green{,-ws}`, `apply-tddux-green*` (v1, v2, invoke, prior-red); no `*-tddux-tpp` folder. `git grep -l tddux-tpp -- . ':!.planning' ':!evals/results' ':!CHANGELOG.md' ':!.claude/skills/tddux-green-workspace'` = 31 files: the 29 listed with reasons in 31-03-SUMMARY plus `CLAUDE.md` (line 10, "where the green-step skill was still `tddux-tpp`", a history sentence added by the D-09 fix cd375ecd) and `tools/evals/parity-0-1-1.ts` (needs the old folder and token by design). No match under `plugins/`. `check-names.ts` OK (3731 files), exit 0 |
| 2 | Branch (b) of every router copy, the seam, the corpus and the hand-off tables name `tddux-green`; `tddux-red`'s loop hands each RED to it; the routing gate passes | VERIFIED | Step-1 routers: `tddux-red/SKILL.md:197-198`, `tddux-refactor/SKILL.md:172-173`, `tddux-green/SKILL.md:177-178` each read "b. Asking to make a failing test pass ... the green step is tddux-green". Red loop: `tddux-red/SKILL.md:120` "after each RED line, load the tddux-green skill through the Skill tool"; step 6 (line 247) hands forward to tddux-green. Shared seam `plugins/tddux/references/red-green-refactor.md` lines 3, 7, 47, 69, 71. Red workspace `npm run check` exit 0 (run here): `RGR-ROUTING GREEN -- 13 corpus cases ...`, `EVASIONS GREEN -- 56 CAUGHT, 0 OPEN, 11 unclosable CEILING`, `RED-REFS GREEN ... tddux-green reverse pointers present`, routing selfcheck 6/6 including the `c4: tddux-red -> tddux-green` two-hop |
| 3 | The three step-skill descriptions fit 1,536 characters with `tddux-green` named in each sibling exclusion; `tddux-green`'s description carries the generic make-pass claim and the TPP-named triggers | VERIFIED | Measured (folded `>-` scalar joined): tddux-red 1511, tddux-green 1460, tddux-refactor 1514, tddux-coach 1368. Red: "Do NOT use it to make an existing failing test pass ... use tddux-green instead." Refactor: "Do NOT use it to make a failing or red test pass ... use tddux-green instead." Green: "make the one failing (red) test pass with the simplest change that is enough ... Use it whenever a developer asks to make a failing test pass, get a red test green ..." and "a make-pass ask that names TPP, transformation priority, or the next transformation, or asks which transformation fits this failing test, is also its." Gate row "descriptions within the 1536-char cap and single-axis" GREEN; `check-skills.ts` OK |
| 4 | A check fails if the TPP procedure and references in `tddux-green` differ from 0.1.1's `tddux-tpp` except for name, paths and routing lines | VERIFIED | `node tools/evals/parity-0-1-1.ts` -> `parity-0-1-1: OK - 4 files match tddux@0.1.1 (slug mapped, SKILL.md lines 3-16 free)`, exit 0. Independent check: `git show tddux@0.1.1:.../tddux-tpp/SKILL.md` with the slug mapped, diffed against the current SKILL.md, differs only in lines 4-16 (the description). Lines 3-16 at 0.1.1 are exactly the `description:` block. Failing direction proven by `parity-0-1-1.test.ts` (15 tests, run here: changed body line, name line, missing file, extra file, lost final newline, CLI exit 1 and 2). Not a standing check: it is not in any `npm run check` script, as the criterion asks |
| 5 | The renamed `doing` and `apply` TPP suites re-run at or above their 0.1.1 numbers on Opus 5.5 and Sonnet 5.5, after Lars's yes on count and cost | VERIFIED | Lars's ruling recorded verbatim in `evals/results/fold-31/FINDINGS.md` `## Ruling` (2026-12-14, "1-3: OK", option (a), 78 runs, about 11.70 USD, stop 20 USD; commit b3dfa7bb), before the part log. RESULTS.md shows 78 runs (6 cells x 8 Sonnet + 5 Opus), models confirmed from CLI output, cells pinned to 645dc7d7 and baseline to d8d0def5 (`tddux@0.1.1`). I re-read every comparable row from RESULTS.md against the FINDINGS table: all 22 rows match, none reads outside below the baseline's 95% Wilson interval (lowest: Opus doing edited-production 4/5 vs 5/5, inside [0.566, 1.000]; Opus apply leaf-read 1/5 vs 0/5, inside [0.000, 0.434]); two read outside above (Sonnet apply green-line and leaf-read 8/8 vs 1/8). Pass rule, fixed before any run, is met. Spend 11.58 USD |
| 6 | The full-fold pair of `routing-green-*` suites is the green routing suite under its new name; the other six arm suites are deleted; `evals/results/split-29` keeps the evidence | VERIFIED | 3e25e6c3 renames exactly `routing-green-full-fold` and `routing-green-full-fold-ws` (git `R` entries) to `routing-tddux-green` and `-ws`. 9620b690 deletes exactly the six others (baseline, green-consults-tpp, tpp-consult-only, each with `-ws`). `git ls-files evals | rg routing-green-` prints nothing. `evals/results/split-29/` holds FINDINGS, RESULTS, FIRST-SKILL, run-set, recheck and the arm folders. `green-asks.test.ts` "the generator writes the committed routing-tddux-green suites byte for byte" passes |

**Score:** 6/6 truths verified (0 present, behavior-unverified)

### Required Artifacts

| Artifact | Expected | Status | Details |
|----------|----------|--------|---------|
| `plugins/tddux/skills/tddux-green/` (SKILL.md + 3 references) | the renamed skill | VERIFIED | body byte-equal to 0.1.1 after slug map; description rewritten per SPLIT-03 |
| `tools/evals/names.ts` | rename generation list | VERIFIED | two tables; `currentName`, `generationOf`, `spelledAt` used by `run-set.ts` and `check-names.ts`; check-names and run-set tests pass |
| `tools/evals/parity-0-1-1.ts` + test | Phase 31 parity gate | VERIFIED | exit 0 at HEAD; 15 fixture tests pass |
| `evals/tddux/routing-tddux-green{,-ws}` | green routing pair | VERIFIED | generated byte for byte by `green-asks.ts` |
| `CHANGELOG.md` `## [Unreleased]` | breaking-change entry | VERIFIED | names `/tddux:tddux-tpp` removed, `/tddux:tddux-green` replaces it, `### Removed` section; released entries keep the old name |
| `README.md`, `plugins/tddux/README.md` | name `tddux-green` | VERIFIED | README lines 7, 22, 45, 131-171; plugin README line 6; `identity.test.ts` passes |
| `CLAUDE.md`, `.planning/PROJECT.md` | current-skill wording | VERIFIED | both say "last released as tddux@0.1.1, where the green-step skill was still `tddux-tpp`" and name `tddux-green` / `/tddux:tddux-green` for the current skill |
| `evals/results/fold-31/{run-set.json,FINDINGS.md,RESULTS.md}` | EVAL-03 record | VERIFIED | committed; run folders untracked as for earlier run sets |

### Key Link Verification

| From | To | Via | Status | Details |
|------|----|-----|--------|---------|
| `tddux-red` loop | `tddux-green` | Skill tool after each RED line | CONNECTED | `tddux-red/SKILL.md:120`; selfcheck two-hop c4 |
| `run-set.ts` | `names.ts` | `spelledAt` / `generationOf` for recorded run sets | CONNECTED | 31-03 planned-run counts of leaf-read-23.1.2 (gen 0), rename-23.2 and v2-smoke-28 (gen 1) unchanged; `run-set.test.ts` passes |
| routing gate (`citations.ts`, `surfaces.ts`, `ask-classes.ts`) | `tddux-green` | `skillNames`, surface ids `green-*` | CONNECTED | gate GREEN on the new text |
| fold-31 cells | `tddux-green` at 645dc7d7 | `run-set.json` refs | CONNECTED | RESULTS.md `Ref:` lines |

### Data-Flow Trace (Level 4)

Not applicable: no artifact renders dynamic data. The EVAL-03 numbers were traced from RESULTS.md (written by
`eval.ts aggregate` from per-run `result.json`) to the FINDINGS comparison table; every row matches.

### Behavioral Spot-Checks

| Behavior | Command | Result | Status |
|----------|---------|--------|--------|
| Parity against 0.1.1 | `node tools/evals/parity-0-1-1.ts` | OK line, exit 0 | PASS |
| Skill frontmatter and graders | `node tools/evals/check-skills.ts` | `OK - 4 skills, 9 example lines, 6 grader definitions`, exit 0 | PASS |
| Suites and cases | `node tools/evals/check-cases.ts` | `OK - 36 suites, 239 cases, 115 grader definitions, 115 fixtures`, exit 0 | PASS |
| Old-name guard | `node tools/evals/check-names.ts` | `OK (3731 files)`, exit 0 | PASS |
| Phase 31 tool tests | `node --test` parity, check-names, run-set, identity, green-asks, step-skills, apply-suites | 326 pass, 0 fail | PASS |
| Routing gate, evasions, red refs, variants, selfcheck | red workspace `npm run check` | exit 0, all summaries GREEN; working tree unchanged afterwards | PASS |
| Email allowlist-inversion | `rg -o` email-shaped tokens over plugins, CHANGELOG, READMEs, CLAUDE.md, fold-31 records | only the approved gmail (3 hits) | PASS |
| ASCII | `rg -l '[^\x00-\x7F]'` over plugins, CHANGELOG, README, parity script, fold-31 records | no file, exit 1 | PASS |
| Commit identity | `git log --format='%ae %ce' 3dc9989c..4977c763` | 42 commits, author and committer the approved gmail | PASS |

Not run, by the brief: `claude plugin validate .` (STATE.md records "plugin validate passed" on the merged 31-03
tree), Stryker, the full `tools/evals` check (CI run 49284091893 recorded green on the rename), metered evals.

### Probe Execution

No `scripts/*/tests/probe-*.sh` declared or present for this phase. SKIPPED.

### Requirements Coverage

| Requirement | Source Plan | Description | Status | Evidence |
|-------------|-------------|-------------|--------|----------|
| SPLIT-03 | 31-03, 31-05 | Three step-skill descriptions within 1,536 chars, `tddux-green` in sibling exclusions; green carries the generic make-pass claim and TPP-named triggers | SATISFIED | Truth 3: 1511 / 1460 / 1514 chars; exclusion sentences quoted; gate description row GREEN |
| GRN-01 | 31-03 | `tddux-green` owns branch (b) of every router copy, the seam, the corpus and the hand-off tables; red's loop hands each RED to it | SATISFIED | Truth 2: three routers, shared reference, corpus and gate GREEN, red loop line 120 |
| GRN-02 | 31-03, 31-04 | Renamed with TPP procedure and references unchanged except name, paths, routing lines; checked against 0.1.1 at end of Phase 31 | SATISFIED | Truth 4: parity OK at HEAD (= Phase 31 tree), my own `diff` shows only the description region differs; failing direction tested |
| EVAL-03 (Phase 31 half) | 31-06 | Renamed doing and apply suites re-run at or above 0.1.1 numbers, after Lars's yes | SATISFIED | Truth 5: 78/78 runs, 22 comparable rows, none outside below; ruling recorded before the run. The Phase 37 release-candidate re-run remains with Phase 37 |

No orphaned requirement: REQUIREMENTS.md maps exactly SPLIT-03, GRN-01, GRN-02 and EVAL-03 (with Phase 37) to Phase 31.

### Anti-Patterns Found

| File | Line | Pattern | Severity | Impact |
|------|------|---------|----------|--------|
| (files changed 3dc9989c..645dc7d7) | -- | `TBD` / `FIXME` / `XXX` | -- | none found |
| `.planning/ROADMAP.md` | 255 | 31-06 still `[ ]` although 31-06-SUMMARY is `status: complete`; REQUIREMENTS.md rows still `Pending` | Info | bookkeeping for the orchestrator at phase close |
| `.planning/phases/31-fold-rename/31-MUTATION.md` | table | `green-asks.ts` survivors attributed to "31-05 surface ids", but 1642945c does not touch `green-asks.ts`; it changed in 31-02 (3e25e6c3) and the 31-03 codemod | Info | owner is still Phase 31; attribution only |

### Owed, not gaps

- **Mutation survivors (31-MUTATION.md):** Phase 31-owned survivors in `green-asks.ts` (28), `run-set.ts` (2),
  `names.ts` (2), `check-names.ts` (1); Phase 29 debt in `first-skill.ts`, `variants.ts`, `grade.ts`, `aggregate.ts`.
  `parity-0-1-1.ts` has none. Under Lars's 2026-11-28 ruling a phase may close below 100 and the milestone may not, so
  these are owed before the milestone PR. None shows a deliverable untested: the generated routing pair is pinned byte
  for byte by a passing test, and the names chain by the check-names and run-set tests (326 pass).
- **D-09 finding 6 (31-03-D09-REVIEW.md):** no guard fails the build if `tddux-tpp` returns to shipped files
  (`check-names.ts` scans `lz` tokens only). Open, deferred to the milestone review round with its price recorded.
  Today `git grep tddux-tpp -- plugins` is empty.
- **Opus `leaf-read` on the apply kata** is low on both arms (1/5 vs 0/5; invoke twin 1/5): an existing gap, carried
  to Phase 36.

### Notes on the EVAL-03 reading

- The Phase 31 arm is the renamed skill with its SPLIT-03 description (31-05), not the slug alone; the parity gate
  frees that region on purpose. The two outside-above Sonnet apply rows (green-line and leaf-read 8/8 vs 1/8) fit a
  stronger trigger from the new make-pass description; the transcripts are not kept, so this is inferred, not
  measured. The pass rule only asks for no row outside below, which holds.
- The record-row re-aggregate step was not run; I re-read the 22 rows from RESULTS.md myself and they match the
  FINDINGS table and its Wilson intervals.

### Human Verification Required

None.

### Gaps Summary

None. All six success criteria and the four requirement ids hold at HEAD, which equals the Phase 31 tree for every
deliverable path. Remaining items are owed work under existing rulings (mutation to 100 before the milestone PR, the
old-slug guard at the milestone review, the Opus apply leaf-read gap in Phase 36) and orchestrator bookkeeping
(ROADMAP checkbox, REQUIREMENTS status).

---

_Verified: 2026-12-14T16:30:00Z_
_Verifier: Claude (gsd-verifier)_

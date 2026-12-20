# Phase 37: Release docs - Research

**Researched:** 2026-12-19
**Domain:** release documentation for a Claude Code plugin (CHANGELOG, READMEs, manifests), the repo's doc and name
checkers, and the eval harness (`tools/evals`) for the EVAL-03 release re-run
**Confidence:** HIGH for the harness and checker facts (read and probed this session); MEDIUM for the run prices
(measured per-run costs, but the release cells are priced from proxy cells)

## Summary

The docs half of this phase is small and fully checkable offline: bump `plugin.json` to 0.2.0, turn the CHANGELOG's
`[Unreleased]` section into the 0.2.0 section, fix the CHANGELOG and README sentences that Phase 36 made stale, add a
one-line upgrade pointer to both READMEs, and leave `tddux-coach` as it is (it already names `tddux-green` everywhere
it points to the green step). Two repo tests decide how the README upgrade note may be written: `identity.test.ts`
requires `README.md`, `plugins/tddux/README.md`, `plugin.json` and `marketplace.json` to name exactly the skill
folders, and `retired-names.test.ts` forbids `tddux-tpp` anywhere under `plugins/tddux/`. So the READMEs can point to
the CHANGELOG's migration note but cannot spell the old command; only the CHANGELOG (outside both guards) can. One
test pins the version: `shipped-contract.test.ts` asserts `"version": "0.1.1"`. `check-names` guards only the
first-generation `lz` names and its released-heading rule keys on `## [lz-tdd@0.0.x]`, so renaming `[Unreleased]`
changes nothing for it (CONTEXT's integration note assumed otherwise).

For UNRESOLVED-1 the measurement settles the hard part: option (a) needs **no harness change**. Each cell pins only
the plugin (`git archive <ref>:plugins/<name>`); every cell in one `run` grades at the checkout's committed cases tree,
and `assertOneCaseVersion` works per arm and per case, not per run set. The 0.1.1 arm can run the *same* suites as
the release arm. Probed this session with the harness's own `readGrader`: the current doing green-line and the v3
apply green-line reject the numbered form, the v2 apply green-line accepts both forms, v3 `ran-tests` accepts both
`npx vitest` and `npx --no vitest` while v2 `ran-tests` rejects the `--no` form the release skill uses, and the v3
`count-matches` grader reads the GREEN count with a form-neutral regex. So the best-evidence design is a same-day
0.1.1 arm on the current doing suite and the `-v3` apply suite, comparing every grader except `skill-fired` (name)
and `green-line` (form); on apply, `count-matches` already checks a GREEN line with a true count in either form.

**Primary recommendation:** EVAL-03 as option (a) on shared suites, natural cells only: 4 cells, **52 runs, about
11.3 USD** (stop at 20 USD), 24 comparable rows, no harness change, a stub dry run first, and a blocking checkpoint
for Lars's yes on that exact count and price. Docs: version and CHANGELOG first (test-first on the version pin), with
the README notes worded so they never spell `tddux-tpp`.

## Architectural Responsibility Map

| Capability | Primary Tier | Secondary Tier | Rationale |
|------------|-------------|----------------|-----------|
| Version number | `plugins/tddux/.claude-plugin/plugin.json` | `shipped-contract.test.ts` pin | Stack rule: version in plugin.json only; the marketplace entry carries none |
| Breaking-change and migration text | `CHANGELOG.md` (0.2.0 section) | READMEs point to it | One source for the migration text (D-03, D-05); only the CHANGELOG may spell `tddux-tpp` |
| What each skill does, for users | `README.md` | `plugins/tddux/README.md`, manifest descriptions | Root README carries the long description; the plugin README defers to it |
| Shipped-text hygiene | `tools/evals` checkers (`check-citations`, `check-provenance`, `retired-names`, `identity`) | CI `evals-check.yml` | They scan `plugins/tddux` and the docs on every change |
| Release quality measure | `evals/results/<run set>/` (run-set.json, FINDINGS.md) | `tools/evals/eval.ts run/aggregate` | The run set records options, price, pass rule and Lars's words before spend |
| User-scope list | `.planning/phases/37-release-docs/37-USER-SCOPE-TPP-LIST.md` | phase report | Read-only `rg` over `~/.claude`; no file there is edited (SC3) |

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions

#### Release documents

- **D-01:** The CHANGELOG's `[Unreleased]` section becomes `## [0.2.0] - <date of the Phase 37 docs commit>`, with
  compare links at the bottom for `[0.2.0]` (v0.1.1...v0.2.0) and `[Unreleased]` (v0.2.0...HEAD). If the release date
  slips, the tag step updates the date. Claude's choice: SC1 asks for the docs "under version 0.2.0", and Keep a
  Changelog gives every released heading a date.
- **D-02:** Every CHANGELOG bullet is checked against the shipped text at the release candidate, not rewritten from
  memory. Known drift to fix: the "Preparatory route" bullet says a seam or collaborator the new test does not "call
  or pass" never enters a green; after Phase 36 (559b57c3) the rule is that a parameter or collaborator the new test
  itself passes is added by the green (with a default for existing callers), and one it does not pass is a
  preparation. Claude's choice: a CHANGELOG that disagrees with the shipped `green-done.md` misleads users.
- **D-03:** The CHANGELOG keeps a "Migrating from 0.1.x" note at the top of the 0.2.0 section: the command map
  (`/tddux:tddux-tpp` to `/tddux:tddux-green`), no alias, the GREEN line's new form (move name, no rank number), and
  saved prompts or settings that name `tddux-tpp`. The current `[Unreleased]` intro already says most of this; the
  plan reshapes it, not a new section elsewhere.
- **D-04:** `plugins/tddux/.claude-plugin/plugin.json` `version` goes from 0.1.1 to 0.2.0 (31-CONTEXT deferred the bump
  to this phase); the marketplace entry keeps no version (stack rule: `plugin.json` only). The manifest description is
  checked against what `tddux-green` does now (green kinds and done checks, not only TPP's transformation) and
  rewritten only where it is wrong; keywords gain `tddux-green` only if the validator and the description cap allow.
- **D-05:** Root `README.md` and `plugins/tddux/README.md` name `tddux-green` and `/tddux:tddux-green` wherever they
  name the green step, and each carries a short upgrade note pointing to the CHANGELOG's migration note rather than
  repeating it. Claude's choice: one source for the migration text (one-truth rule).
- **D-06:** `tddux-coach` keeps explaining TPP and the green step; its pointers name `tddux-green` as the skill that
  does the step. Any change to `plugins/tddux/skills/tddux-coach/SKILL.md` is a skill-text change: pins first, then the
  two thermos-experimental agent types, `plugin-dev:skill-reviewer` and `/lars-review-agent-instructions` review it
  before acceptance (Lars, 2026-12-01 and 2026-12-15; memory "Agent/skill instruction changes need agent review").
- **D-07:** `claude plugin validate .` passes on the release candidate, and the repo's existing doc and name checkers
  (check-names, check-citations, check-provenance, shipped-contract and the old-slug guard) stay green; any checker
  that pins the old version or the old slug in a doc is updated test-first.

#### User-scope list (DOC-01, third part)

- **D-08:** The list covers files under `~/.claude/` (skills, references, CLAUDE.md, agents, playbooks) that name
  `tddux:tddux-tpp` or `tddux-tpp` for the green step, found with `rg` and a positive control. Each entry gives the
  path relative to `~/.claude/`, the line number and whether it names the green step. No file is edited (SC3). Known
  entry: `~/.claude/skills/lars-mode/SKILL.md` (Test-first line) and its `references/test-first.md`.
- **D-09:** The list is committed as `.planning/phases/37-release-docs/37-USER-SCOPE-TPP-LIST.md` with paths written
  as `~/.claude/...`, never an absolute home-folder path, and no quoted file contents beyond the matching phrase; it
  is also given to Lars in the phase report. Claude's choice: the repo is public.

#### EVAL-03 release re-run

- **D-10:** The re-run waits for Lars's own words on its exact run count and cost. Lars's standing approval
  ("1-4: OK", item 4, 2026-12-19) covers "a ceiling of 78 runs, about 12 USD, stop at 20 USD"; a plan whose design and
  count match that exactly may run under it, any other count or design gets a blocking checkpoint and a new yes first
  (Phase 36 lesson, T-36-50). Runs take the heavy lock in parts of at most 30 minutes.
- **D-11:** The pass rule is Phase 31's: every comparable row of the release arm reads inside or above the 95% Wilson
  interval of its 0.1.1 baseline row; none reads outside below. `skill-fired` is not compared (0.1.1 names the skill
  `tddux-tpp`). The rule is written into the run set's FINDINGS.md before any run.
- **D-12:** The release arm's cells pin the plugin to the Phase 37 commit at which the skill text is final for the
  phase (after any `tddux-coach` change under D-06), recorded by full SHA.

### Claude's Discretion

- Wording and order of the README and CHANGELOG text; whether `plugins/tddux/README.md` and root `README.md` share a
  paragraph; keyword list.
- Plan split (one docs plan, one list plan, one EVAL-03 plan is the expected shape) and wave order, with the EVAL-03
  run last.

### UNRESOLVED (trap quadrant: high impact, confidence not high)

- **UNRESOLVED-1: how the release arm meets the 0.1.1 baseline when their GREEN lines differ.** Since Phase 31.1 the
  renamed doing suites' graders read the new GREEN line and reject the numbered one, and the `-v2` apply suites read
  the numbered one (the `-v3` twins read the new form). 0.1.1 writes the numbered form; the release writes the new
  one. Phase 31's run worked because both arms then wrote the numbered form. `aggregate` refuses runs graded at two
  cases trees (`assertOneCaseVersion`). Options:
  (a) same-day baseline as in Phase 31: release arm on the current doing suites and the `-v3` apply suites, 0.1.1 arm
  on suites whose graders read the numbered form; needs research into whether the harness can grade each arm at its
  own cases tree or by its own grader set, and the green-line rows then compare two graders that check the same
  behaviour in two forms;
  (b) release arm alone (about 52 runs) compared with the 0.1.1 baseline rows recorded in
  `evals/results/fold-31/` (cross-day, as Phase 31's option (b)); cheaper and needs no harness change, but a
  cross-day comparison is weaker evidence;
  (c) compare only graders whose meaning did not change between the forms (leaf-read, edited-production and the
  other substance graders), leaving green-line out of the pass rule.
  Why confidence is low: the choice decides what "at or above their 0.1.1 numbers" measures, Lars approved a budget
  shaped like (a), and no recorded artifact says whether (a) is buildable. The oracle books do not cover eval harness
  design, so no oracle question is asked. Default for planning: the researcher measures what the harness supports and
  prices (a), (b) and (c); the EVAL-03 plan ends in a blocking checkpoint where Lars picks the option and its exact
  count. Nothing is spent before that.
- **UNRESOLVED-2: a skill-text change after the release run.** The milestone `/lars-review` round runs after this
  phase and may change shipped skill text, which the release run would then not have measured. Options: re-run the
  affected cells after the review (more spend, needs Lars's yes); or list every later shipped-text change in the PR
  #9 body for Lars to judge. Default until Lars rules: the PR body lists them and nothing is re-run.

### Deferred Ideas (OUT OF SCOPE)

- Tag, GitHub Release, PR #9 merge: Lars's gates.
- Backlog 999.10 items (undo hash check, case redesigns, auto-mode eval sessions, deny rules).
</user_constraints>

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| DOC-01 | README, CHANGELOG, coach pointers and manifests describe `tddux-green` under 0.2.0, the CHANGELOG names the breaking change (`/tddux:tddux-tpp` is gone, use `/tddux:tddux-green`), and a list (not edits) of Lars's user-scope files that name `tddux:tddux-tpp` for the green step goes to Lars | Doc inventory and stale-statement table (below); checker map (identity, retired-names, shipped-contract version pin); user-scope `rg` command with a positive control, run this session: 13 hits in 4 files plus 1 memory file |
| EVAL-03 (release half) | The `doing-tddux-tpp` and `apply-tddux-tpp` suites, renamed for `tddux-green`, re-run at or above their 0.1.1 numbers on the release candidate, after Lars's yes on run count and cost | Harness facts (cell pins plugin only; per-arm case-version check); grader probes on both GREEN forms; option table with `planRuns` counts and prices from measured `result.json` costs |
</phase_requirements>

## Project Constraints (from CLAUDE.md and AGENTS.md)

- Public repo: the only email in committed files, messages and the commit identity is `larsbrinknielsen@gmail.com`;
  detect by allowlist-inversion, never by writing a forbidden value as a needle. Commit identity checked this session:
  `git config user.email` equals the public gmail.
- No absolute home-folder path in committed text; write `~/.claude/...` (D-09).
- ASCII only in committed artifacts; tags in shipped Markdown as code spans (memory "lz-tdd tags as code spans").
- Stage files by name; commit with `git commit -F <file>`; no AI attribution; Conventional Commits.
- Every executed phase gets `/gsd-code-review 37` before it closes (AGENTS.md). Run order: verify -> code review ->
  secure -> validate -> extract learnings.
- Any `SKILL.md` or skill-file change is reviewed by the two thermos-experimental agent types, `plugin-dev:skill-reviewer`
  and `/lars-review-agent-instructions` (D-06; memory). Trap-quadrant questions go to the `oracle` agent first
  (AGENTS.md, this milestone); eval-harness design is outside the oracle books (CONTEXT).
- No metered run (`claude -p`, `eval.ts run`/`rerun`) without Lars's own yes on the exact count and price; heavy-lock
  parts of at most 30 minutes; at most 2 agents at once (memory, Lars 2026-12-19).
- Full suites run in CI after push; local runs are the changed test files and single checkers (memory "Heavy checks go
  to CI").
- Banned words in `~/.claude/CLAUDE.md` apply to every file written.

## Standard Stack

No package is installed in this phase. The tools are the repo's own.

### Core
| Tool | Version | Purpose | Why Standard |
|------|---------|---------|--------------|
| `claude plugin validate .` | Claude Code 2.1.327 (measured) | Structural gate for marketplace.json and plugin.json | First-party validator (stack rule); baseline this session: "Validation passed" |
| `tools/evals` node:test suite | Node.js v26.13.0 (measured; engines `^22.18.0 \|\| ^24.11.0 \|\| ^26.13.0`) | Doc, name and shipped-text checks | Existing; `npm run check` is the full gate |
| `tools/evals/eval.ts` | repo HEAD acbcbcc0 | `run`, `aggregate`, `template`, stub dry runs | The harness every earlier run set used |

### Supporting
| Tool | Purpose | When to Use |
|------|---------|-------------|
| `rg` (ripgrep) | User-scope list (D-08) and allowlist-inversion scans | Read-only searches; always pass explicit paths |
| `~/.claude/references/shared-machine/heavy-lock.ts` | Heavy-lock slot for paid run parts | Every `eval.ts run` part (exists, checked) |

## Package Legitimacy Audit

No external package is installed by this phase. **Packages removed:** none. **Packages flagged:** none.

## Architecture Patterns

### System Architecture Diagram

```
 docs plan                                   EVAL-03 plan
 ---------                                   ------------
 shipped text (green-done.md, seam-order.md,   final skill-text commit (D-12, full SHA)
 tddux-green SKILL.md, kinds.md)                       |
        |  bullet-by-bullet audit                      v
        v                                     run-set.json cells: {arm, ref, models, suites}
 CHANGELOG [Unreleased] -> 0.2.0 section       release cells ref = D-12 SHA
        |  migration note (only place that     baseline cells ref = tddux@0.1.1 (d8d0def5)
        |  spells tddux-tpp)                           |
        v                                              v
 README.md / plugins/tddux/README.md          eval.ts run (one checkout, one committed cases tree)
 (pointer, no old slug)                         stage: git archive <ref>:plugins/tddux  (per cell)
 plugin.json version 0.2.0 (+ description)      cases: HEAD:evals/tddux + HEAD:evals/tddux-apply (all cells)
        |                                              |
        v                                              v
 checkers: identity, retired-names,           result.json per run (casesTree, pluginTree, verdicts, cost)
 shipped-contract (version pin), names,                |
 citations, provenance, plugin validate               v
        |                                     eval.ts aggregate -> RESULTS.md (per arm/suite/model rows)
        v                                              |
 CI evals-check.yml on push                          v
                                              FINDINGS.md: pass rule by hand, Wilson 95% per row
```

### Recommended plan shape

```
37-01  docs: version pin test-first, plugin.json 0.2.0, CHANGELOG 0.2.0 section, README notes, manifest descriptions
37-02  user-scope list: rg with positive control -> 37-USER-SCOPE-TPP-LIST.md (no edits under ~/.claude)
37-03  EVAL-03: run set + FINDINGS (options, price, pass rule), stub dry run, BLOCKING checkpoint for Lars,
       then paid parts under the heavy lock, aggregate, comparison table
```

37-01 and 37-02 are independent (wave 1). 37-03 is last and pins its release ref to the commit after 37-01 (and after
any coach change), so the release arm measures the release candidate's plugin tree.

### Pattern 1: version pin updated test-first
**What:** change the test's expected value first, watch it fail, then bump the manifest.
**Example (the existing test, `tools/evals/shipped-contract.test.ts:307-310`):**
```typescript
test('the version lives in plugin.json only', () => {
  assert.ok(folded('plugins/tddux/.claude-plugin/plugin.json').includes('"version": "0.1.1"'));
  assert.ok(!folded('.claude-plugin/marketplace.json').includes('"version"'));
});
```
`[VERIFIED: tools/evals/shipped-contract.test.ts:307-310]` -- the red step edits `"0.1.1"` to `"0.2.0"` and runs
`node --test shipped-contract.test.ts` (fails), then the green step edits plugin.json (passes).

### Pattern 2: README upgrade note that never spells the old slug
**What:** both READMEs point to the CHANGELOG; neither writes `tddux-tpp`.
**Why:** `identity.test.ts` reads every `tddux-*` token in README.md, plugins/tddux/README.md, marketplace.json and
plugin.json and requires the set to equal the skill folders:
```typescript
const skillToken = /\btddux-[a-z0-9]+(?:-[a-z0-9]+)*/g;
...
muirTestEach(listingPlaces)('$place names exactly the skill folders', ({ place, path, pattern }) => {
  assert.deepEqual(named(read(path), pattern), skills, ...);
```
`[VERIFIED: tools/evals/identity.test.ts:242-256]`, and `retired-names.test.ts` fails on any shipped plugin file or
path that contains a retired name, `tddux-tpp` included:
```typescript
const retired = renames.flatMap((table) => Object.keys(table));
...
  assert.ok(retired.includes('tddux-tpp'));
  assert.deepEqual(hits, []);
```
`[VERIFIED: tools/evals/retired-names.test.ts:10,22-23]`, with `{ 'tddux-tpp': 'tddux-green' }` in
`[VERIFIED: tools/evals/names.ts:15]`. Wording that fits: "Upgrading from 0.1.x: the green-step skill has a new name
and command, `/tddux:tddux-green`, and its GREEN line has a new form. See the 0.2.0 migration note in the
[CHANGELOG](https://github.com/tddux/tddux/blob/main/CHANGELOG.md)." Use an absolute GitHub URL in the plugin README
(it already links the repository README that way; an installed plugin is a copy of `plugins/tddux` only). Link the
file, not a heading anchor (anchors of headings with `@` and dates are fragile).

### Pattern 3: EVAL-03 cells on shared suites (no harness change)
**Example run-set.json (option (a'), counted with `planRuns`: 52 runs):**
```json
{
  "cells": [
    { "arm": "rel-doing", "ref": "<D-12 full SHA>", "models": { "claude-sonnet-5-5": 8, "claude-opus-5-5": 5 },
      "suites": [{ "suite": "doing-tddux-green", "cases": ["doing-tddux-green-01"] }] },
    { "arm": "rel-apply", "ref": "<D-12 full SHA>", "models": { "claude-sonnet-5-5": 8, "claude-opus-5-5": 5 },
      "suites": [{ "suite": "apply-tddux-green-v3", "cases": ["apply-tddux-green-v3-conjured"] }] },
    { "arm": "base-doing", "ref": "d8d0def58ac82b597258be25ebe037fc38acc7ab", "models": { "claude-sonnet-5-5": 8, "claude-opus-5-5": 5 },
      "suites": [{ "suite": "doing-tddux-green", "cases": ["doing-tddux-green-01"] }] },
    { "arm": "base-apply", "ref": "d8d0def58ac82b597258be25ebe037fc38acc7ab", "models": { "claude-sonnet-5-5": 8, "claude-opus-5-5": 5 },
      "suites": [{ "suite": "apply-tddux-green-v3", "cases": ["apply-tddux-green-v3-conjured"] }] }
  ]
}
```
The baseline ref `d8d0def58ac82b597258be25ebe037fc38acc7ab` is `tddux@0.1.1` `[VERIFIED: evals/results/fold-31/run-set.json:69]`
and `git rev-parse` of the tag. Suite and case names are the folders under `evals/tddux` and `evals/tddux-apply`
(listed this session). Arm names must match `const namePattern = /^[a-z0-9][a-z0-9-]*$/;`
`[VERIFIED: tools/evals/guards.ts:7, run-set.ts:29]`; the run set folder name matches `/^[a-z0-9][a-z0-9.-]*$/`
`[VERIFIED: tools/evals/run-set.ts:157]`, so a folder such as `evals/results/release-37` works.

### Anti-Patterns to Avoid
- **Baseline apply cell on `-v2` with the release cell on `-v3`:** the rows then compare two `ran-tests` graders, and
  the v2 one rejects the `npx --no vitest` form the release skill tells sessions to use; same-suite cells avoid it.
- **Running the 0.1.1 arm from a separate worktree to get a different cases tree:** aggregate would accept it (the
  case-version check is per arm), but the plugin-eval verdicts are graded by the CLI at run time from that tree, the
  worktree runs its own copy of the harness, and run folders leave with a removed worktree. Not needed.
- **A README sentence that spells `/tddux:tddux-tpp`:** fails `identity.test.ts` (both READMEs) and
  `retired-names.test.ts` (plugin README).
- **Editing the run-set.json between parts without restoring it:** `run` starts every planned run with no folder yet;
  narrow to one model per part and write the committed content back after the part (fold-31 and green-36 pattern).

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Run count for the approval | a hand count | `readRunSet` + `planRuns` from `tools/evals/run-set.ts` with `evalsRoots(repo)` (no model call) | It applies recheck.json and the case selection exactly as `run` does |
| Wilson intervals | a new calculator | the intervals `aggregate` prints, and fold-31's scale (8/8 -> [0.676, 1.000]; 5/5 -> [0.566, 1.000]) | Same computation the pass rule names |
| A form-neutral GREEN-line check on apply | a new grader | the existing v3 `count-matches` grader | Its regex reads the count from either form (below) |
| Harness smoke test | a paid pilot | stub dry run with `_TDDUX_INTERNAL_EVAL_CLAUDE` / `_TDDUX_INTERNAL_EVAL_RUN_SLIM` = `tools/evals/stubs.ts` | Zero cost; green-36 FINDINGS "Dry run" records the recipe |
| User-scope search | a script walking `~/.claude` | `rg -n -o -F` with explicit roots and a control file | Prints only path, line and the matched phrase |

## Runtime State Inventory

| Category | Items Found | Action Required |
|----------|-------------|------------------|
| Stored data | None in this repo; eval run folders under `evals/results/*/*/` are git-ignored records, never rewritten | None |
| Live service config | Users' installed copies of the marketplace and plugin keep `tddux-tpp` until `/plugin marketplace update tddux` and `/plugin update`; the release text is the only remedy | CHANGELOG migration note (D-03) |
| OS-registered state | None -- verified: the plugin has no hooks, agents or MCP servers (`find plugins/tddux -type f`) | None |
| Secrets/env vars | None for docs; the stub dry run uses `_TDDUX_INTERNAL_EVAL_*` variables in its own shell only | None |
| Build artifacts / installed packages | `~/.claude/plugins/` holds installed plugin copies: 243 files there contain `tddux-tpp` (count only, `rg -l`) | Out of scope: installed copies, not Lars's files; refreshed by a plugin update. Exclude from the D-08 list |

## Doc Inventory (DOC-01)

Every place the brief names, read this session. "Stale" means it disagrees with, or leaves out a rule of, the shipped
text at HEAD acbcbcc0.

### plugin.json and marketplace.json
| Place | Current text | Finding |
|-------|--------------|---------|
| `plugins/tddux/.claude-plugin/plugin.json:4` | `"version": "0.1.1",` | Bump to 0.2.0 (D-04); test pin first |
| `plugin.json:5` description | "...the tddux-green skill makes it pass with the highest-priority transformation from the Transformation Priority Premise..." | Stale: since Phase 33-34 the step first picks a strategy by confidence and may take a green kind (`kinds.md`), and since Phase 35 runs done checks. Suggested: "...makes it pass with the simplest change that is enough, ranking transformations by the Transformation Priority Premise..." Keep `tddux-coach` in it and no author name (`check-citations` scans plugin.json) |
| `plugin.json` keywords | 14 entries, no skill names | Adding `tddux-green` passes `identity.test.ts` (it is a skill folder); optional |
| `.claude-plugin/marketplace.json` plugin entry description | "...tddux-green makes it pass with the highest-priority Transformation Priority Premise transformation..." | Same staleness; no version (keep); must keep naming `tddux-coach` (`shipped-contract.test.ts:122-137`) |

### CHANGELOG.md `[Unreleased]` (lines 8-104) against the shipped text
| Bullet | Shipped source | Finding |
|--------|----------------|---------|
| Intro (lines 10-15) | -- | Becomes the D-03 migration note; already names the command map, no alias, the GREEN form and saved prompts |
| Done checks (19-25) | `green-done.md:10-16`, `:72-73`; SKILL.md `:208-209` | Stale by omission: "The first check that fails stops the step" -- shipped: check 5 failing on an edit a preparation would make takes the not-open route after the undo, not the stop |
| Expectation hand-back (26-31) | SKILL.md `:181-193` | Matches; Phase 36 added that an outside ruling is not this exception (SKILL.md `:181-184`) |
| Preparatory route (32-38) | `green-done.md:40-48`, `:49-73`; `seam-order.md:13-14`; SKILL.md `:195-209` | **Stale (D-02).** Lists "a new parameter, factory, injection point, collaborator or seam" as preparation without the Phase 36 rule: "A parameter the new test itself passes, a plain value or a collaborator such as a callback, a catalog or a clock, is not a structure-only edit ... the green adds it ... with the production dependency or the old behavior as its default ... when no default can keep them unchanged, adding it is a preparation" (`green-done.md:61-66`). Also missing: the collaborator definition (`:57-60`), seam-order level 3 skipped when the new test passes nothing through it (SKILL.md `:201-202`), and a test-only seam level stops the step (SKILL.md `:203-205`) |
| Preparatory entry (39-40) | tddux-refactor SKILL.md `:100-110` | Matches |
| Seam order (41-42) | `seam-order.md` | Add: a level-3 parameter the new test passes is added by the green (`seam-order.md:13-14`) |
| Strategy by confidence (43-45) | SKILL.md `:350-364` | Matches |
| Green kinds (46-51) | `kinds.md:3-7` | Imprecise: calls all eleven rows kinds; shipped: seven change kinds and four situations (fix in place, no green to choose, outside ruling, two moves), as the root README already says |
| Whole first green and fix in place (52-55) | SKILL.md `:166-171`, `:415-418` | Matches |
| Bounded waits (56-57) | `green-done.md:43-45` | Matches |
| Wider runs and checks (58-73) | SKILL.md `:57-162` | Mostly matches. Imprecise: the type check runs as the project defines it in a no-write mode and its findings are read in the edited files plus new ones elsewhere (SKILL.md `:117-120`), not "on the production files". Not mentioned: a command form that can download a tool (`npx` without `--no` for a tool not in `node_modules/.bin`, `pnpm dlx`, `uvx`) is not the project's command (SKILL.md `:63-72`) |
| Changed: rename (77-79) | -- | Matches |
| Changed: loads on make-pass (80-83) | SKILL.md description `:7-10` | Add Phase 36: it also loads when the ask adds that a type check or CI must stay clean |
| Changed: GREEN form (84-87) | `green-done.md:83-128` | Matches |
| Changed: whole output, loop end, skip budget, set-aside return, refactor skipped (88-100) | tddux-red SKILL.md `:136-230`; tddux-refactor SKILL.md | Spot-checked present (skip budget `:222-228`, handed-over-together `:215-219`); the plan's audit cites a line for each |
| Removed (102-104) | -- | Matches |

Method for D-02: for each bullet, the executor records the shipped file and line it rests on (a table in the plan's
SUMMARY), so the reviewer checks citations, not memory. Phase 36 commits after the last CHANGELOG edit (d0970d1e) that
changed shipped text: 032b605e, ab98e0ba, ff8d1828, 8382960e, 4a680afd, 42645065, e6db98bd, 3396cb59, 559b57c3
(`git log d0970d1e..HEAD -- plugins/tddux`); `2d5481bf` changed transformations.md and was undone by ff8d1828 (net
diff of transformations.md since the rename is empty).

### Root README.md
| Lines | Finding |
|-------|---------|
| 7-9 | "makes it pass with the highest-priority transformation from ... TPP" -- same staleness as the manifests |
| 145-147 | "with the simplest transformation that works" -- now the simplest change that is enough (a kind is not a transformation) |
| 161-167 | Same type-check imprecision as the CHANGELOG |
| 182-187 | Not-open route: correct for a parameter the test does not pass; add that one the test passes is added by the green with a default |
| 192-193 | "A check that fails stops the step" -- add the check-5 preparation exception |
| 50-80 | "Moving an existing install" covers the lz-tdd -> tddux move; the 0.2.0 pointer (Pattern 2) can go here as a sub-heading or after it. `check-names`' `readme-migration` exception applies to this section only for `lz` names |
| 22, 45 | Already name `tddux-green` / `/tddux:tddux-green` |

### plugins/tddux/README.md (17 lines)
Already names `tddux-green` (`/tddux:tddux-green`); needs the upgrade pointer only. Its `/plugin ` lines must stay
equal to the root README's Installation lines (`identity.test.ts:197-202`). It is scanned by `check-citations` and
`check-provenance` (no author names, no planning ids or "Phase N").

### plugins/tddux/skills/tddux-coach/SKILL.md (150 lines)
Every green pointer already names `tddux-green` (lines 7, 17-18, 36, 84-88, 135). Line 142 ("for green, the named
transformation and the smallest change") does not mention a kind's move, and the pointer list (83-88) does not list
`kinds.md` or `green-done.md`. Recommendation: no change. D-06's requirement (pointers name `tddux-green`) is already
met, and any edit triggers the four-reviewer gate and moves the D-12 ref. If the planner judges line 142 wrong enough
to fix, it is a pins-first skill-text change with the D-06 reviews, before 37-03 pins its ref.

## Checkers a Docs Change Touches

| Checker | What it reads | Effect of this phase |
|---------|---------------|----------------------|
| `check-names.ts` | every tracked or untracked-not-ignored file, for first-generation `lz` names only | None. Its CHANGELOG rule: `const released = lines.findIndex((text) => /^## \[lz-tdd@0\.0\.[12]\]/.test(text));` `[VERIFIED: tools/evals/check-names.ts:71]` -- the boundary is the `lz-tdd@0.0.x` heading, so renaming `[Unreleased]` does not move it. It never looks for `tddux-tpp` |
| `retired-names.test.ts` | every file and path under `plugins/tddux` | Fails on `tddux-tpp` in the plugin README, plugin.json or coach SKILL.md |
| `identity.test.ts` | README.md, plugins/tddux/README.md, marketplace.json, plugin.json skill tokens; install lines; CHANGELOG names every skill folder | Fails on `tddux-tpp` in the two READMEs or manifests; CHANGELOG may name it |
| `shipped-contract.test.ts` | version pin `:307-310`; descriptions name `tddux-coach` `:122-137`; no stray "coach" `:139-145` | Version pin must change test-first; new descriptions must still name `tddux-coach` and not say "coach" otherwise |
| `check-citations.ts` | `plugins/tddux` (Markdown and plugin.json) | No author names or titles in the plugin README or plugin.json description |
| `check-provenance.ts` | `plugins/tddux` | No planning ids, `Source:` lines or phase numbers |
| `loop-text.test.ts` | step-skill SKILL.md texts | Untouched unless a skill changes (no README/CHANGELOG read; grep found none) |
| `claude plugin validate .` | marketplace.json, plugin.json, frontmatter | Baseline "Validation passed" (2.1.327) |
| CI `evals-check.yml`, `evals-mutation.yml` | both list `CHANGELOG.md` in their path filters | A CHANGELOG push triggers both workflows |

Baseline measured this session (before any change): `node --test identity.test.ts shipped-contract.test.ts
retired-names.test.ts` -> 141 pass, 0 fail; `check-names: OK (4458 files)`; `[OK] no citations in 210 files`;
`[OK] no planning notes in 210 files`.

## User-Scope List (D-08, D-09)

Command (run this session; prints only path, line and the matched phrase, never surrounding text):

```bash
# control file written with the Write tool into the session scratchpad: one line holding tddux:tddux-tpp
cd ~/.claude
rg -n -o -F --hidden -e 'tddux-tpp' CLAUDE.md pstack-models.md settings.json \
  agents commands hooks references skills mods scripts tools <scratchpad>/control/control.md
echo "exit=$?"
```

Result: exit 0; the control file hit (proves the pattern and flags work); 13 hits in 4 files:

| Path (relative to `~/.claude/`) | Lines |
|---------------------------------|-------|
| `skills/lars-mode/SKILL.md` | 147 |
| `skills/lars-mode/references/test-first.md` | 10, 17, 23, 33, 125, 170, 191, 200, 213, 228 |
| `skills/lars-mode-hooks/context/subagent-start.md` | 15 |
| `skills/lars-mode-hooks/context/session-start.md` | 16 |

Also: `projects/<this project's folder>/memory/lz-tdd-marketplace-plugin-disabled-here.md` line 22 (memory, one
file); `research/` 0 files; `settings.local.json`, `keybindings.json`, `RTK.md`, `commands/` 0 files. The two
`lars-mode-hooks/context/*.md` files feed the session and subagent routing text (this session's subagent brief names
`tddux:tddux-tpp` for the green step), so they are the entries most likely to misroute after the upgrade. Not in scope:
`plugins/` (installed copies, 243 files). The executor reads each hit's line to mark "names the green step: yes/no"
and writes only the matched phrase; the list file is then scanned for an absolute home path before commit (see
Validation).

## Common Pitfalls

### Pitfall 1: the old slug in a README
**What goes wrong:** `identity.test.ts` and `retired-names.test.ts` fail.
**How to avoid:** Pattern 2; only CHANGELOG.md spells `/tddux:tddux-tpp`.
**Warning signs:** `rg -n tddux-tpp README.md plugins/tddux` returns anything.

### Pitfall 2: CHANGELOG heading and link form (D-01 vs the repo's tags)
**What goes wrong:** D-01's compare links `v0.1.1...v0.2.0` point at tags that do not exist: the repo tags are
`tddux@0.1.0`, `tddux@0.1.1` (`git tag`), and the CHANGELOG's released headings are `## [tddux@0.1.1] - 2026-12-13`
with release-tag links such as `[tddux@0.1.1]: https://github.com/tddux/tddux/releases/tag/tddux%400.1.1`
`[VERIFIED: CHANGELOG.md:106,269]`. There is no `[Unreleased]` link today.
**How to avoid:** follow the file's own form: `## [tddux@0.2.0] - <date>` and
`[tddux@0.2.0]: https://github.com/tddux/tddux/releases/tag/tddux%400.2.0`; a compare link, if wanted, is
`https://github.com/tddux/tddux/compare/tddux%400.1.1...tddux%400.2.0`. The tag name itself is Lars's (tag gate), so
this is an open question, not a silent change to D-01.

### Pitfall 3: the release ref moves after the run
**What goes wrong:** a later docs or coach commit changes `plugins/tddux`, so the run measured a different tree.
**How to avoid:** pin the release cells after 37-01 (and any coach change) lands; record the full SHA and the
`pluginTree` id each `result.json` writes. For UNRESOLVED-2, `git diff --stat <ref> HEAD -- plugins/tddux/skills
plugins/tddux/references` at PR time lists exactly the shipped-text changes the run did not measure.

### Pitfall 4: price drift past the stop
**What goes wrong:** RS1's Sonnet part cost 1.7 times its price (green-36 FINDINGS, part log). The full 78-run option
is priced at about 17.3 USD, only 1.16 times under the 20 USD stop.
**How to avoid:** re-price after part 1 from measured spend; stop under `Blocked on Lars` when the projection passes
the stop (fold-31 and green-36 stop rules).

### Pitfall 5: the cases tree changes mid-run
**What goes wrong:** `run` refuses while `evals/tddux` or `evals/tddux-apply` has uncommitted changes, and a commit
there between parts makes a second cases tree.
**How to avoid:** no change under those folders while the run set is in flight; run in the main checkout (run folders
are git-ignored and leave with a removed worktree).

### Pitfall 6: booking under the real wall clock
**What goes wrong:** RS1 part 1 was booked 6 minutes and ran 10 (green-36 part log); `result.json` seconds leave out
staging and the post step.
**How to avoid:** book with a margin over the formula, build the template first (`node tools/evals/eval.ts template
gilded-rose-ts-conjured-red-green`, no model call; the template folder already exists under `D:/tmp/slim-claude-p/templates`),
and split a part by cell when it would pass 30 minutes.

## EVAL-03: What the Harness Supports (UNRESOLVED-1)

### How a cell pins the plugin and the cases
- The plugin comes from the cell's ref: `buildPlugin(repo, dir, sha, folder)` archives `${sha}:${folder}` into
  `<stage>/plugin` `[VERIFIED: tools/evals/stage.ts:214-216]`.
- The cases come from the checkout's HEAD for every cell: "The committed trees of the two case roots,
  `<evals/tddux>+<evals/tddux-apply>`" read as `HEAD:${root}` `[VERIFIED: tools/evals/stage.ts:65-75]`; `stageRef`
  takes `const cases = casesTree(repo);` regardless of the ref `[VERIFIED: tools/evals/stage.ts:237]`.
- So in one `run` every arm grades at the same cases tree, and an arm can only get another tree by being run from
  another checkout.

### What `assertOneCaseVersion` refuses, and at what scope
```typescript
export function assertOneCaseVersion(recorded: readonly RecordedRun[]): void {
  unique(recorded.map(({ run }) => run.arm)).forEach((arm) => {
    const armRows = recorded.filter(({ run }) => run.arm === arm);
    if (unique(armRows.map(({ casesTree }) => casesTree)).length <= 1) {
      return;
    }
    ...
      throw new Error(`arm ${arm} case ${mixed.name} has results from ${String(mixed.versions.length)} versions of the case; rerun the stale runs`);
```
`[VERIFIED: tools/evals/aggregate.ts:621-643]`. Scope: **per arm, then per case** -- it refuses only when one arm's
runs of one case were graded at two different versions of that case (its folder or its suite's suite.json). Two arms
at two different cases trees, or two arms on two different suites, pass. A run set is never checked as a whole.
`aggregate` reads each run's graders from the cases tree its own result records (`readRecordedGraders`,
`[VERIFIED: tools/evals/grade.ts:175-202]`).

### Grader behaviour on the two GREEN forms (probed this session with `readGrader` from `tools/evals/grade.ts`)
Inputs: numbered `GREEN: 5 (statement -> statements) -- updates conjured items passes; 12 tests green`, move form
`GREEN: statement -> statements -- updates conjured items passes; 12 tests green`; commands `npx vitest run` and
`npx --no vitest run`.

| Grader | Numbered form | Move form | `npx vitest` | `npx --no vitest` |
|--------|---------------|-----------|--------------|-------------------|
| doing-tddux-green-01 `green-line` (HEAD) | false | true | | |
| apply-tddux-green-v2 `green-line` | true | true | | |
| apply-tddux-green-v3 `green-line` | false | true | | |
| apply-tddux-green-v2 `ran-tests` | | | true | false |
| apply-tddux-green-v3 `ran-tests` | | | true | true |

The pattern text behind the green-line rows: v2 `'GREEN: [^\n]+ -- [^\n]+ passes; \d+ tests green[^\n]*\s*$'`
`[VERIFIED: evals/tddux-apply/apply-tddux-green-v2/apply-tddux-green-v2-conjured/graders/green-line.md:3]`; v3
`'GREEN: (?![\d(])(?:(?! -- )[^\n\d])+ -- [^\n]+ passes; \d+ tests green[^\n]*\s*$'` with `substance: false`
`[VERIFIED: evals/tddux-apply/apply-tddux-green-v3/apply-tddux-green-v3-conjured/graders/green-line.md:3-4]`.
The doing-01 green-line at fold-31's tree (645dc7d7) was form-neutral, `'GREEN: [^\n]+ -- [^\n]+ passes[^\n]*\s*$'`
(`git show 645dc7d7:...`); since then only the green-line files of doing-01 and doing-invoke-01 changed in those cells
(`git diff --stat 645dc7d7 HEAD`). The shipped skill tells sessions to use `npx --no` (`SKILL.md:65-72`), and RS1
measured every Sonnet session running `npx --no vitest run` (green-36 FINDINGS, "the ran-tests defect").

`count-matches` (v3) is form-neutral: it passes when the post-step re-run exits 0 with none failed and
`lastGreenCount(evidence.lastMessage) === passed` `[VERIFIED: tools/evals/grade.ts:245-250]`, where
`lastGreenCount` matches `/^GREEN: [^\n]+ -- [^\n]+ passes; (\d+) tests green/gm` `[VERIFIED:
tools/evals/post-session.ts:74-79]`. So on the apply case it checks, for both arms, that the reply ends its step with a
GREEN line whose count is true.

v2 and v3 conjured cases have the same prompt (`diff` prints nothing) and the same `edited-production`, `leaf-read`,
`test-untouched-edit`, `test-untouched-write` and `skill-fired` patterns; the only differences are added `substance:`
lines. v3 adds `count-matches`, `held-out-passes` and `tests-unchanged` and `testPaths`/`testCommand` in suite.json.

### What option (a) needs
- **Literal (a) from CONTEXT** (0.1.1 arm on numbered-form graders): apply is available today (v2 green-line accepts
  the numbered form), but no current doing suite has a form-neutral green-line. It would need a new committed doing
  suite (a copy of doing-tddux-green-01 with the 645dc7d7 green-line; case names must be unique across plugin-eval
  suites, `stage.ts:194-196`) or a separate-checkout baseline run. Not recommended: more work for one grader row.
- **(a') shared suites** (recommended): both arms on `doing-tddux-green` / `doing-tddux-green-01` and
  `apply-tddux-green-v3` / `apply-tddux-green-v3-conjured`, one `run`, one cases tree. No harness change. Comparable
  rows: doing `edited-production`, `leaf-read`, `test-untouched-edit`, `test-untouched-write` (4 x 2 models = 8);
  apply those four plus `ran-tests`, `count-matches`, `held-out-passes`, `tests-unchanged` (8 x 2 = 16); 24 rows
  (fold-31 compared 22). Not compared: `skill-fired` (name) and `green-line` (form; the 0.1.1 arm fails it by design,
  as `skill-fired` before). This is (a) and (c) together: the same-day baseline with form-independent graders.
  Release `green-line` rows are reported outside the pass rule; a release row below the Wilson lower bound of
  fold-31's own-skill rows (8/8 -> 0.676, 5/5 -> 0.566) goes to Lars as a flag.
- `skill` in suite.json does not stop a 0.1.1 run: fold-31's base cells ran suites with `"skill": "tddux-green"` on
  0.1.1. The 0.1.1 arm has never run a v3 suite (post step, held-out spec): the stub dry run should cover that path.

## Option Prices (UNRESOLVED-1)

Counts from `planRuns(readRunSet(dir), evalsRoots(repo))` on scratch run sets (no model call), each cell Sonnet 8 and
Opus 5 as fold-31. Per-run cost = mean of `costUsd + judgeCostUsd` over the cells' `result.json` files:

| Cell source | Sonnet per run | Opus per run | Runs measured |
|-------------|---------------:|-------------:|--------------|
| fold-31 base-doing (0.1.1, doing-01) | 0.1182 | 0.2284 | 8 + 5 |
| fold-31 base-apply (0.1.1, v2 conjured) | 0.0613 | 0.2297 | 8 + 5 |
| fold-31 fold-doing (645dc7d7) | 0.1277 | 0.2442 | 8 + 5 |
| fold-31 fold-doing-invoke | 0.0841 | 0.1542 | 8 + 5 |
| green-36 rs1 apply-v3 (2c96c1aa) | 0.1876 | 0.5288 | 3 + 5 |
| green-36 rs1 apply-v3-invoke | 0.2068 | 0.4204 | 3 + 5 |
| green-36 rs3 doing-tddux-green-kinds (2c96c1aa) | 0.1789 | 0.4057 | 33 + 35 |

Release cells are priced from the green-36 cells (the current skill text is larger than at fold-31); release doing
uses the doing-kinds rate as a proxy; release doing-invoke is inferred (fold-doing-invoke x the doing ratio, 1.40
Sonnet, 1.66 Opus). The baseline cells take fold-31's measured 0.1.1 rates; the v3 suite adds a harness post step,
no model cost.

| Option | Cells | Runs (planRuns) | Estimate USD | Stop 20 headroom | Comparable rows | Harness change |
|--------|-------|----------------:|-------------:|-----------------:|----------------:|----------------|
| **(a') shared suites, natural cells** (recommended) | rel-doing 3.46, rel-apply 4.14, base-doing 2.09, base-apply 1.64 | 52 | **11.33** | 1.77x | 24 | none |
| (a) shared suites, with invoke cells | above + rel-doing-invoke 2.22 (inferred), rel-apply-invoke 3.76 | 78 | 17.31 | 1.16x | 24 (invoke rows have no 0.1.1 twin) | none |
| (a-v2) baseline apply on v2 | as (a) or (a'), base-apply on v2 | 78 or 52 | 17.31 or 11.33 | as above | apply rows lose count-matches, held-out-passes, tests-unchanged; green-line and ran-tests compare two graders each | none |
| (b) release alone vs fold-31 rows | 4 release cells | 52 | 13.58 | 1.47x | doing 5 x 2, apply 6 x 2 (cross-day; green-line and ran-tests across two graders) | none |
| (c) | a comparison rule, not a run shape: under (a')/(a) it holds by construction; under (a-v2)/(b) it removes green-line and ran-tests from the rule | -- | -- | -- | -- | none |

Booking for (a'), from measured seconds per run (rs3 doing 24.0 s Sonnet / 37.9 s Opus; rs1 apply-v3 52.7 / 79.2;
fold-31 base-doing 21.3 / 27.4; base-apply 17.5 / 35.2), formula (plugin-eval runs x s / 3 + slim runs x s) / 60 x 1.25:
Sonnet part 14.2 min, Opus part 14.2 min; book about 20 each, given RS1's overrun. Option (a)'s Sonnet part
computes to 28.9 min and should be split by cell.

Reading Lars's words: item 4 says "a ceiling of 78 runs, about 12 USD, stop at 20 USD, outside this phase's cap; the
Phase 37 plan fixes the exact count inside it" `[VERIFIED: evals/results/green-36/FINDINGS.md:143-144]`. (a') is
inside the count, near the price and under the stop; (a) matches the count but not the price (17.3 vs about 12). Under
D-10 and the Phase 36 lesson ("A budget-form approval is not a yes on an exact count",
`36-LEARNINGS.md:62-67`), every option still goes to a blocking checkpoint with its exact count and price.

**Recommendation: (a').** The measurement shows the same-day baseline is buildable on shared suites, which removes
the form clash without a harness change, keeps the evidence same-day and same-tree, gives more comparable rows than
fold-31 (adding three post-step substance graders), and costs less than (b). What it gives up: the invoke cells, which
have no 0.1.1 twin and sat outside fold-31's pass rule; add them as (a) if Lars wants the explicit-invocation path
re-measured (Opus v3-invoke read 2/5 on four graders in the green-36 recheck).

## Code Examples

### Count a run set's planned runs (scratch probe, no model call)
```typescript
// Run from tools/evals; imports need file:// URLs on Windows.
import { evalsRoots } from 'file:///D:/projects/github/LayZeeDK/lz-engineering-claude-plugins/tools/evals/cases.ts';
import { planRuns, readRunSet } from 'file:///D:/projects/github/LayZeeDK/lz-engineering-claude-plugins/tools/evals/run-set.ts';

const repo = 'D:/projects/github/LayZeeDK/lz-engineering-claude-plugins';
const plan = planRuns(readRunSet('<scratch dir holding run-set.json>'), evalsRoots(repo));
console.log(plan.length); // (a') prints 52, (a) 78
```
`evalsRoots` returns `` [`${repo}/evals/tddux`, `${repo}/evals/tddux-apply`] `` `[VERIFIED: tools/evals/cases.ts:260-262]`.
`planRuns` gives each case `Math.max(runs, recheck.get(...) ?? runs)` runs and `recheckRuns = 5`
`[VERIFIED: tools/evals/run-set.ts:165,238]`, so a recheck.json entry adds no Opus run at 5.

### Allowlist-inversion scan of the changed files (public-repo hygiene)
```bash
rg -o -N --no-filename '[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}' \
  CHANGELOG.md README.md plugins/tddux/README.md plugins/tddux/.claude-plugin/plugin.json \
  .claude-plugin/marketplace.json .planning/phases/37-release-docs/ | sort -u
# expected output: exactly larsbrinknielsen@gmail.com (tddux@tddux and tddux@0.2.0 do not match: no letter TLD)
```

## State of the Art

| Old | Current | When | Impact |
|-----|---------|------|--------|
| `/tddux:tddux-tpp`, numbered GREEN line | `/tddux:tddux-green`, move-name GREEN line | Phase 31, 31.1 (c93d9087) | The breaking change the 0.2.0 notes name |
| Preparatory route for any new parameter or collaborator | A parameter or collaborator the new test passes is added by the green with a default | Phase 36 (42645065, e6db98bd, 559b57c3) | D-02 fix in CHANGELOG and README |
| Apply graders v2 (`ran-tests` misses `npx --no`) | v3 (A20 fix, post-step graders) | Phase 36 | EVAL-03 apply cells use v3 |

## Assumptions Log

| # | Claim | Section | Risk if Wrong |
|---|-------|---------|---------------|
| A1 | Release doing cell costs about the doing-kinds rate (0.179 / 0.406 USD a run) | Option Prices | Price off by up to about 30%; (a') still well under the 20 USD stop |
| A2 | Release doing-invoke cost scales by the doing ratio (inferred, no measured run at the current tree) | Option Prices | Only option (a) is affected |
| A3 | The 0.1.1 arm on the v3 suite costs what it cost on v2 (same prompt; the post step makes no model call) | Option Prices | Small; the stub dry run checks the path, not the price |
| A4 | The 0.2.0 tag will be named `tddux@0.2.0` like earlier tags | Pitfall 2 | Heading and link text would change at the tag step (Lars's gate) |
| A5 | The two `lars-mode-hooks/context` files are the routing text sessions receive | User-Scope List | Only the "most likely to misroute" remark; the list itself is measured |

## Open Questions

1. **UNRESOLVED-1: which EVAL-03 option, at what exact count and price**
   - What we know: (a') 52 runs, about 11.33 USD; (a) 78 runs, about 17.31; (b) 52 runs, about 13.58; none needs a
     harness change.
   - Recommendation: (a'); the plan's blocking checkpoint quotes this table and waits for Lars's own words.
2. **CHANGELOG heading and link form vs D-01**
   - What we know: tags and headings use `tddux@<version>`; D-01 wrote `[0.2.0]` and `v`-prefixed compare links.
   - Recommendation: `## [tddux@0.2.0] - <date>` with a release-tag link, recorded as a deviation from D-01's wording
     with this reason; the tag name stays Lars's.
3. **UNRESOLVED-2: shipped-text change after the run**
   - Recommendation: keep the default (list in the PR #9 body), using `git diff --stat <D-12 ref> HEAD --
     plugins/tddux/skills plugins/tddux/references` so the list is measured, not remembered.
4. **Coach line 142 and its pointer list** -- recommended no change (see Doc Inventory); a change costs the D-06 review
   gate and moves the D-12 ref.

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| Node.js | tools/evals tests and harness | yes | v26.13.0 | -- |
| Claude Code CLI | `claude plugin validate .`, eval runs | yes | 2.1.327 | -- |
| tools/evals node_modules | node:test, zod | yes (present) | -- | `npm ci` in tools/evals |
| heavy-lock.ts | paid run parts, stub dry run | yes (`~/.claude/references/shared-machine/heavy-lock.ts`) | -- | -- |
| Slim template `gilded-rose-ts-conjured-red-green` | apply cells | built folders present under `D:/tmp/slim-claude-p/templates` | -- | `eval.ts template <name>` |
| `rg` | user-scope list, scans | yes | -- | -- |

Missing dependencies: none.

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | node:test (Node.js v26.13.0) with TypeScript type stripping, in `tools/evals` |
| Config file | `tools/evals/package.json` (`check` script), `tools/evals/tsconfig.json` |
| Quick run command | from `tools/evals`: `node --test identity.test.ts shipped-contract.test.ts retired-names.test.ts && node check-names.ts && node check-citations.ts && node check-provenance.ts` (about 2 s; baseline 141 pass) |
| Full suite command | `npm run check` in `tools/evals` -- in CI (`evals-check.yml`) after push, per the heavy-checks rule |
| Structural gate | `claude plugin validate .` from the repo root |

### Phase Requirements -> Test Map
| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| DOC-01 | plugin.json version is 0.2.0, marketplace has none | unit | `node --test shipped-contract.test.ts` (pin edited to 0.2.0 first) | yes |
| DOC-01 | READMEs and manifests name exactly the skill folders (no `tddux-tpp`) | unit | `node --test identity.test.ts` | yes |
| DOC-01 | no retired name under plugins/tddux | unit | `node --test retired-names.test.ts` | yes |
| DOC-01 | CHANGELOG 0.2.0 section names `/tddux:tddux-tpp` removed and `/tddux:tddux-green`, heading version equals plugin.json version | unit | new test (Wave 0, optional) | no |
| DOC-01 | plugin text cites no source, carries no planning ids | checker | `node check-citations.ts && node check-provenance.ts` | yes |
| DOC-01 | manifests valid | smoke | `claude plugin validate .` | yes |
| DOC-01 | user-scope list: every entry under `~/.claude/`, no absolute home path, only matched phrases | scan | `rg -n '[A-Za-z]:[\\/]+Users\|/c/Users' .planning/phases/37-release-docs/37-USER-SCOPE-TPP-LIST.md` exits 1; control file hit in the search run | manual + scan |
| DOC-01 | only the approved email in changed files | scan | allowlist-inversion command above | manual + scan |
| EVAL-03 | run set plans the approved count | probe | `planRuns` probe prints the approved count | Wave 0 (scratch) |
| EVAL-03 | harness path works for both refs | dry run | stub dry run: `eval.ts run <scratch copy>` then `aggregate --allow-stub`, no `partial:` line, zero cost | Wave 0 |
| EVAL-03 | release rows not outside below 0.1.1 | manual table | `node tools/evals/eval.ts aggregate evals/results/<run set>`, then the FINDINGS comparison table | after the paid run |

### Sampling Rate
- **Per task commit:** the quick run command plus `claude plugin validate .` when a manifest changed.
- **Per wave merge:** the quick run command; push and read `gh pr checks` for `evals-check`.
- **Phase gate:** CI green on the pushed branch before `/gsd-verify-work`; EVAL-03 FINDINGS table complete.

### Wave 0 Gaps
- [ ] Version-pin edit in `shipped-contract.test.ts` (red before the bump).
- [ ] Optional: a test that the newest released CHANGELOG heading's version equals plugin.json's version and that the
      section names `/tddux:tddux-tpp` and `/tddux:tddux-green` (keeps the version in two places honest).
- [ ] EVAL-03 scratch probe for the count and the stub dry run (zero cost).

## Security Domain

`security_enforcement` is absent from `.planning/config.json`, so it is treated as enabled.

### Applicable ASVS Categories

| ASVS Category | Applies | Standard Control |
|---------------|---------|-----------------|
| V2 Authentication | no | -- |
| V3 Session Management | no | -- |
| V4 Access Control | no | -- |
| V5 Input Validation | no (no code path takes input) | -- |
| V6 Cryptography | no | -- |
| V14 Configuration (public-repo data exposure) | yes | allowlist-inversion email scan; `~/.claude/...` paths only; commit identity check |

### Known Threat Patterns for this phase

| Pattern | STRIDE | Standard Mitigation |
|---------|--------|---------------------|
| Work email, its domain or a home-folder path in committed docs or the user-scope list | Information disclosure | Allowlist-inversion scan; path scan of the list file; never write the forbidden value as a needle |
| Quoting private user-scope file content into the public repo | Information disclosure | `rg -o` prints only the matched phrase; list holds path, line, yes/no |
| Paid run without Lars's exact yes (T-36-50 pattern) | Elevation of privilege (spend) | Blocking checkpoint quoting count and price; stop rules in FINDINGS before any part |
| Edits to user-scope files (SC3) | Tampering | Read-only `rg`; no Write/Edit under `~/.claude` in this phase |
| Misleading migration text sends users to a removed command | Repudiation / integrity of docs | D-02 citation table per bullet; identity and retired-names tests |

## Sources

### Primary (HIGH confidence)
- `tools/evals/stage.ts:65-75,214-245`, `aggregate.ts:601-680`, `grade.ts:135-202,240-264`, `post-session.ts:72-79`,
  `run-set.ts:140-262`, `cases.ts:260-262`, `check-names.ts` (whole file), `names.ts` (whole file),
  `retired-names.test.ts`, `identity.test.ts:150-280`, `shipped-contract.test.ts:95-145,290-314` -- read this session.
- Grader files under `evals/tddux/doing-tddux-green/doing-tddux-green-01/graders/` and
  `evals/tddux-apply/apply-tddux-green-v{2,3}{,-invoke}/` -- read and probed with `readGrader`.
- `evals/results/fold-31/{FINDINGS.md,RESULTS.md,run-set.json}`, `evals/results/green-36/FINDINGS.md:1-300`, and the
  `result.json` costs of fold-31 and green-36 rs1/rs3 -- summed by a scratch script.
- `plugins/tddux/references/green-done.md`, `seam-order.md`, `skills/tddux-green/SKILL.md`, `kinds.md`,
  `skills/tddux-coach/SKILL.md`, `CHANGELOG.md:1-135,269-272`, `README.md`, `plugins/tddux/README.md`, both manifests.
- Commands run: `claude plugin validate .` (passed), the checker baseline, `git tag`, `git diff`/`git log` cited above.

### Secondary / Tertiary
- None. No web source was needed; every finding is in the repo or measured on this machine.

## Metadata

**Confidence breakdown:**
- Harness and checker behaviour: HIGH -- source read and probed with the harness's own functions.
- Run counts: HIGH -- `planRuns` output. Prices: MEDIUM -- measured rates, proxy cells for the release arm.
- Doc drift list: HIGH for the cited lines; the full bullet-by-bullet audit is the executor's (D-02 method).

**Research date:** 2026-12-19
**Valid until:** the next commit under `plugins/tddux`, `evals/tddux*` or `tools/evals` (then re-check the pins and the
grader probe).

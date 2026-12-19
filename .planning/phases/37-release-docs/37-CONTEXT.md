# Phase 37: Release docs - Context

**Gathered:** 2026-12-19 (`/gsd-discuss-phase 37 --analyze --auto`, AFK run; Claude's choices, labelled)
**Status:** Ready for planning, with one UNRESOLVED item (EVAL-03 design) that gates only the paid run

<domain>
## Phase Boundary

The 0.2.0 release candidate on branch gsd/v0.1.2: README, CHANGELOG, `tddux-coach` pointers and the plugin manifest
describe `tddux-green` under version 0.2.0, with the breaking change (`/tddux:tddux-tpp` is gone, use
`/tddux:tddux-green`) named; the renamed TPP suites re-run on the release candidate at or above their 0.1.1 numbers
(EVAL-03, after Lars's yes on the exact run count and cost); and Lars receives a list, not edits, of his user-scope
files that name `tddux:tddux-tpp` for the green step. Requirements DOC-01 and EVAL-03 (its release half).

Not in this phase: the tag, the GitHub Release and the PR #9 merge (human-only gates, not approved); the milestone
`/lars-review` round and mutation 100 (milestone wrap-up, after this phase); backlog 999.10.
</domain>

<decisions>
## Implementation Decisions

### Release documents

- **D-01:** The CHANGELOG's `[Unreleased]` section becomes `## [0.2.0] - <date of the Phase 37 docs commit>`, with a
  release-tag link at the bottom in the file's existing form: `[0.2.0]: https://github.com/tddux/tddux/releases/tag/v0.2.0`.
  The tag name is Lars's ruling (ROADMAP Release line: "The milestone, its tag and its GitHub Release are `v0.2.0`",
  2026-12-14, "1-4: OK"); earlier headings keep their `tddux@0.1.x` form. If the release date slips, the tag step
  updates the date. Corrected after research (37-RESEARCH.md): no `v0.1.1` tag exists, so no compare link.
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
  repeating it. Claude's choice: one source for the migration text (one-truth rule). Neither README may spell the old
  slug (`identity.test.ts`, `retired-names.test.ts`); only the CHANGELOG names the old command. Both manifests'
  descriptions and the README lines that say "highest-priority transformation" are rewritten for what the skill does
  now; the CHANGELOG fixes every stale statement in 37-RESEARCH.md's list (done-check stop vs the not-open route,
  kinds vs situations, type-check wording, download-form rule, CI-clean trigger), not only the Preparatory route.
- **D-06:** `tddux-coach` keeps explaining TPP and the green step; its pointers already name `tddux-green` as the skill
  that does the step (37-RESEARCH.md), so it stays unchanged unless the docs audit finds a stale line. Any change to `plugins/tddux/skills/tddux-coach/SKILL.md` is a skill-text change: pins first, then the
  two thermos-experimental agent types, `plugin-dev:skill-reviewer` and `/lars-review-agent-instructions` review it
  before acceptance (Lars, 2026-12-01 and 2026-12-15; memory "Agent/skill instruction changes need agent review").
- **D-07:** `claude plugin validate .` passes on the release candidate, and the repo's existing doc and name checkers
  (check-names, check-citations, check-provenance, shipped-contract, identity and retired-names) stay green; any check
  that pins the old version is updated test-first: `shipped-contract.test.ts` pins `"version": "0.1.1"`, so it changes
  to 0.2.0 and goes red before `plugin.json` is bumped. check-names guards only `lz` names, so the heading rename does
  not touch it (corrected after research).

### User-scope list (DOC-01, third part)

- **D-08:** The list covers files under `~/.claude/` (skills, references, CLAUDE.md, agents, playbooks) that name
  `tddux:tddux-tpp` or `tddux-tpp` for the green step, found with `rg` and a positive control. Each entry gives the
  path relative to `~/.claude/`, the line number and whether it names the green step. No file is edited (SC3). Known
  entries (37-RESEARCH.md, 13 hits in 4 files plus one memory file): `~/.claude/skills/lars-mode/SKILL.md`,
  `references/test-first.md`, and `~/.claude/skills/lars-mode-hooks/context/subagent-start.md` and `session-start.md`
  (these two route every session and subagent to the old command). The executor re-runs the search at execution time.
- **D-09:** The list is committed as `.planning/phases/37-release-docs/37-USER-SCOPE-TPP-LIST.md` with paths written
  as `~/.claude/...`, never an absolute home-folder path, and no quoted file contents beyond the matching phrase; it
  is also given to Lars in the phase report. Claude's choice: the repo is public.

### EVAL-03 release re-run

- **D-10:** The re-run waits for Lars's own words on its exact run count and cost. Lars's standing approval
  ("1-4: OK", item 4, 2026-12-19) covers "a ceiling of 78 runs, about 12 USD, stop at 20 USD"; a plan whose design and
  count match that exactly may run under it, any other count or design gets a blocking checkpoint and a new yes first
  (Phase 36 lesson, T-36-50). Runs take the heavy lock in parts of at most 30 minutes.
- **D-11:** The pass rule is Phase 31's: every comparable row of the release arm reads inside or above the 95% Wilson
  interval of its 0.1.1 baseline row; none reads outside below. `skill-fired` is not compared (0.1.1 names the skill
  `tddux-tpp`). The rule is written into the run set's FINDINGS.md before any run.
- **D-12:** The release arm's cells pin the plugin to the Phase 37 commit at which the skill text is final for the
  phase (after any `tddux-coach` change under D-06), recorded by full SHA.
- **D-13:** The coach finding from 37-01 is fixed in this milestone, before the EVAL-03 run (Lars, 2026-12-19T21:03Z:
  "1: Fix in this milestone since it caused the issue"). Finding: `plugins/tddux/skills/tddux-coach/SKILL.md` line
  142 says a guided green presents "the named transformation", but the shipped green step can pick a change kind
  instead (`kinds.md`, `green-done.md`), and the coach's pointer list has no entry for those two files. The fix goes
  test-first (failing pins on the new text), then the four agent reviews of D-06 (the two
  thermos-experimental agent types, `plugin-dev:skill-reviewer`, `/lars-review-agent-instructions`); a new plan
  37-04 holds it, and 37-03 depends on 37-04, so REL (D-12) is the commit after the coach fix.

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
  design, so no oracle question is asked.
  Research result (37-RESEARCH.md, measured): option (a) needs no harness change. Cells pin only the plugin, every
  cell is graded at HEAD's cases tree, and `assertOneCaseVersion` checks one arm at a time. Probed graders: the doing
  and v3 `green-line` reject the numbered form, v2 `green-line` accepts both, v2 `ran-tests` rejects the release's
  `npx --no vitest run`. Its recommendation (a'): a same-day 0.1.1 arm on the same suites as the release arm
  (`doing-tddux-green-01`, `apply-tddux-green-v3-conjured`), doing and apply cells only, `skill-fired` and `green-line`
  left out of the rule (so (c) holds): 52 runs, about 11.33 USD, stop at 20 USD, 24 comparable rows. Alternatives:
  (a) with invoke cells 78 runs, about 17.31 USD; (b) release arm alone 52 runs, about 13.58 USD.
  Default for planning: the plan builds (a') and its stub dry run, and ends in a blocking checkpoint that shows Lars
  (a') and the alternatives with exact counts; nothing is spent before his words. Claude's recommendation there: (a').
- **UNRESOLVED-2: a skill-text change after the release run.** The milestone `/lars-review` round runs after this
  phase and may change shipped skill text, which the release run would then not have measured. Options: re-run the
  affected cells after the review (more spend, needs Lars's yes); or list every later shipped-text change in the PR
  #9 body for Lars to judge. Default until Lars rules: the PR body lists them and nothing is re-run.

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Requirements and roadmap
- `.planning/REQUIREMENTS.md` -- DOC-01, EVAL-03 (release half)
- `.planning/ROADMAP.md` -- Phase 37 goal and success criteria 1-3

### Earlier EVAL-03 run (design, pass rule, baseline rows)
- `evals/results/fold-31/FINDINGS.md` -- options (a)/(b), pass rule, comparison table, ledger
- `evals/results/fold-31/RESULTS.md` and `run-set.json` -- the 0.1.1 baseline rows and cell shape
- `.planning/phases/31-fold-rename/31-06-SUMMARY.md`, `31-VERIFICATION.md` (Notes on the EVAL-03 reading)

### Phase 36 (harness, approvals, lessons)
- `evals/results/green-36/FINDINGS.md` -- Ledger, Lars's approvals (EVAL-03 ceiling, item 4), stop rules, part log
- `.planning/phases/36-green-evals/36-LEARNINGS.md` -- budget-form approval lesson, review-before-run lesson
- `.planning/phases/36-green-evals/36-04-SUMMARY.md` -- `-v3` apply suites and `-v2` pins
- `tools/evals/aggregate.ts` (`assertOneCaseVersion`), `tools/evals/run-set.ts`, `tools/evals/eval.ts`

### Release documents
- `CHANGELOG.md` -- `[Unreleased]` section to become 0.2.0
- `README.md`, `plugins/tddux/README.md`, `plugins/tddux/.claude-plugin/plugin.json`, `.claude-plugin/marketplace.json`
- `plugins/tddux/skills/tddux-coach/SKILL.md` -- pointers to the green step
- `plugins/tddux/references/green-done.md` -- the shipped check 5 text the CHANGELOG must match (D-02)
- `.planning/phases/31-fold-rename/31-CONTEXT.md` -- version bump deferred to Phase 37

### Rules
- `AGENTS.md` -- public-repo hygiene, milestone PR, review rules
- `~/.claude/references/gsd-house-rules.md` -- trap quadrant, post-execution order
</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `tools/evals/eval.ts run|rerun|regrade|aggregate` with run-set.json cells, the heavy-lock flags and the part log.
- Doc checkers: check-names (old-slug guard with the CHANGELOG-released exception), check-citations,
  check-provenance, shipped-contract.test.ts, loop-text.test.ts.

### Established Patterns
- Run sets record options, price, pass rule and stop rules in FINDINGS.md before any spend; Lars's yes is quoted there.
- Skill-text changes are pins-first with a cycle log, then agent review.

### Integration Points
- check-names reads CHANGELOG.md (an old name below the first released heading is allowed); renaming
  `[Unreleased]` to `[0.2.0]` moves that boundary, so the checker's behaviour on the 0.2.0 section must be checked.
</code_context>

<specifics>
## Specific Ideas

- The user-scope list already has one known item from earlier work: the `tddux-tpp` name in `lars-mode`.
</specifics>

<deferred>
## Deferred Ideas

- Tag, GitHub Release, PR #9 merge: Lars's gates.
- Backlog 999.10 items (undo hash check, case redesigns, auto-mode eval sessions, deny rules).
</deferred>

# Phase 31: Fold rename - Context

**Gathered:** 2026-12-14
**Status:** Ready for planning
**Mode:** `/gsd-discuss-phase 31 --analyze --auto`, run by Claude in Lars's AFK run (no questions asked; every choice
below is Claude's, from the recorded evidence; none sits in the trap quadrant)

<domain>
## Phase Boundary

`tddux-tpp` becomes `tddux-green` with its TPP procedure unchanged: the skill folder, the `/tddux:tddux-green`
command, every live repository file that names the skill, the routing text (branch (b) of every router copy, the
seam, the corpus, the hand-off tables, `tddux-red`'s hand-off), the three step-skill descriptions (SPLIT-03), a
one-time parity check against 0.1.1 (GRN-02), the renamed eval suites, and the prepared metered re-run of the
`doing` and `apply` TPP suites (EVAL-03, run only after Lars's yes). New green behaviour waits for Phase 31.1
(ROADMAP Notes, Lars 2026-12-14 "1-4: OK"), so a parity miss points at the rename.

Requirements: SPLIT-03, GRN-01, GRN-02, EVAL-03. Lars ruled the full fold on 2026-12-13 (29-DECISION.md, "Lars's
ruling"); the command `/tddux:tddux-tpp` goes and the release is 0.2.0.

</domain>

<decisions>
## Implementation Decisions

### What the rename reaches
- **D-01:** Live surfaces are renamed; records are not. Live: `plugins/tddux/**`, the root README, the eval suites
  under `evals/tddux/` and `evals/tddux-apply/`, the tools and tests under `tools/evals/` and the workspaces, the
  CI workflows, and `CLAUDE.md`/`AGENTS.md`/`PROJECT.md` where they describe the current skills. Records keep the old
  name: `evals/results/**` (the evidence, including `split-29`), `.planning/` history (milestone archives, earlier
  phase folders, logs), and the CHANGELOG's released entries. The CHANGELOG gets a new Unreleased entry that names
  the rename and the removed command as a breaking change. -- **Reversibility:** reversible -- a rename of files and
  text, undone by another rename.
- **D-02:** Old run sets keep reading through the existing alias table: `tools/evals/names.ts` `renamedSkills` gains
  `tddux-tpp -> tddux-green`, and the `lz-tpp` entry points at `tddux-green`, so a recorded run set under either old
  name resolves to the current suite (the pattern the lz-* to tddux-* rename set). No recorded result file is
  rewritten. The planner checks that `respell` handles the two-hop chain or makes the table map each old name
  straight to the current one.
- **D-03:** The workspace folder `.claude/skills/tddux-tpp-workspace/` is renamed `tddux-green-workspace` with
  `git mv`, like the skill folder; its stored results stay as files inside it, unchanged.
- **D-04:** The skill and the suites move with `git mv` so history follows them. Suite folders and case ids take the
  new name (`trigger-tddux-green`, `doing-tddux-green`, `doing-tddux-green-invoke`, `apply-tddux-green`,
  `apply-tddux-green-v2`, case ids `trigger-tddux-green-NN` and so on); D-02 carries the old spellings.
- **D-05:** No alias command. Claude Code's marketplace `renames` map covers renamed plugins, not skills, and Lars
  ruled the command goes; the CHANGELOG and both READMEs say `/tddux:tddux-green` replaces `/tddux:tddux-tpp`.
  The `plugin.json` version bump to 0.2.0 waits for Phase 37 (release).

### Order of work and bisect safety
- **D-06:** Every commit leaves the routing gate (229 rows today, 0 FAIL), `check-skills`, the hygiene check and the
  workspace and `tools/evals` tests green. The skill-folder move, the `names.ts` chain, the routing text, the
  skill-list guards and the three README/CHANGELOG entries that `tools/evals/identity.test.ts` reads land in one
  commit (the guard fails until all of them name `tddux-green`); suite renames and description work follow in their
  own commits. The planner may split plans along these commits.
- **D-07:** Routing text changes only the slug and the words that name the skill (branch (b), seam, corpus,
  hand-off tables, `tddux-red`'s hand-off to green). Sentences keep their structure so the Phase 30 gate's ledger
  (D-13 of Phase 30, nine role sentences matched whole) needs only the slug updated in its entries; any ledger entry
  change is listed in the plan's SUMMARY.

### Descriptions (SPLIT-03)
- **D-08:** `tddux-green`'s description leads with the generic make-pass claim ("the minimal change that makes a
  failing test pass", in the shipped voice) and keeps the TPP-named triggers; `tddux-red` and `tddux-refactor` name
  `tddux-green` in their sibling exclusions. All three stay under 1,536 characters, measured by `check-skills`.
  The Sonnet misses Phase 29 left for description work (GK-16, GK-08's twin, the clean-up ask; 29-DECISION.md) are
  noted for Phase 31.1 or 36, not chased here, because the trigger evals that would measure a fix are metered.
- **D-09:** Every `SKILL.md` and reference change gets the instruction-file review: the thermos-claude agent pair
  plus `plugin-dev:skill-reviewer` (AGENTS.md; memory "agent/skill instruction changes need review").

### Parity check (GRN-02)
- **D-10:** A TypeScript script in `tools/evals` (with its `.test.ts`) compares every file of
  `git show tddux@0.1.1:plugins/tddux/skills/tddux-tpp/**` with `plugins/tddux/skills/tddux-green/**` after a
  normalization that is data in the script: the slug and command spelling, paths, and the routing lines the plan
  lists by line. Any other difference, a missing file or an extra file fails with the file and line. Its unit tests
  run on fixtures, so they stay green after Phase 31.1 changes the skill; the real comparison is a CLI run, recorded
  in Phase 31's VERIFICATION, and the script is not added to any `check` chain (a Phase 31 gate, not a standing one,
  SC 4). -- **Reversibility:** reversible.

### Eval suites and the metered re-run (EVAL-03)
- **D-11:** The full-fold pair `routing-green-full-fold` and `routing-green-full-fold-ws` becomes the green routing
  suite, renamed `routing-tddux-green` and `routing-tddux-green-ws`; the other six `routing-green-*` arm suites are
  deleted with `git rm` (Claude created them in Phase 29); `evals/results/split-29` keeps the evidence and its run
  sets read through D-02 or a recorded suite path, which the planner checks.
- **D-12:** The re-run is prepared fully (run set, exact run count, cost estimate from the 0.1.1 runs, the resumable
  command through `run-slim.ts` on a packaged copy made with `git archive` at the Phase 31 commit) and recorded under
  Blocked on Lars. Because it runs on an archive of the Phase 31 commit, later phases can proceed while it waits; the
  phase's verification stays `human_needed` until the numbers are in. Both models run, Opus 5.5 and Sonnet 5.5
  (memory "eval model pin").

### Amendments after research (Claude, 2026-12-14; 31-RESEARCH.md measured each)
These replace the parts of D-02, D-05, D-06 and D-12 they name; where they differ, the amendment wins.
- **D-17 (replaces D-02's table design):** `respell` makes one pass, so neither a chained nor a flat table round-trips
  all three eras (lz, tddux-tpp, tddux-green). `names.ts` takes a per-rename generation list, applied in order, as
  sketched in 31-RESEARCH.md, with tests that round-trip a recorded name from each era (`rename-23.2`, `v2-smoke-28`,
  an lz-era run set). `split-29` stays readable as files and is not re-planned after D-11.
- **D-18 (replaces D-05's README wording):** the READMEs name only the current skills, so `identity.test.ts` stays
  as strict as it is; no guard is narrowed. The old command `/tddux:tddux-tpp` and its replacement are named only in
  the CHANGELOG's Unreleased entry. If a CHANGELOG guard also rejects the old slug there, the plan stops at that
  point and records it, rather than loosening the guard.
- **D-19 (replaces D-06's commit split):** the suite renames go into the atomic rename commit, since `check-skills`
  and `check-cases` read the suites by skill name. The description work and the parity script follow in their own
  commits. The internal surface ids `tpp-*` are renamed `green-*` in a commit of their own after the atomic one.
- **D-20:** the atomic commit also changes the slug pattern in
  `.claude/skills/tddux-red-workspace/tools/routing-gate/citations.ts` (`tddux-(?:red|tpp|refactor)`), which a
  plain `tddux-tpp` search misses; the ledger entries 2, 4, 5, 7, 8 and 9 change by slug only; the red description
  keeps "that is the refactor step" (its loss failed a binding floor in the Phase 29 spike tree).
- **D-21:** `apply-suites.test.ts` re-pins the three v1 apply suites' hashes, with a test that the renamed tree with
  `tddux-green` mapped back to `tddux-tpp` hashes to the old pins, so the re-pin cannot hide a content change.
- **D-22 (amends D-12):** no run of the doing or apply TPP suites exists on 0.1.1, so "at or above the 0.1.1
  numbers" needs a baseline. Claude's recommendation for Lars: a same-day baseline arm on a `git archive` of
  `tddux@0.1.1` beside the Phase 31 arm, both models, same cases (52 + 26 runs, about 12 USD on 23.1.2 prices, stop
  maximum 20 USD); the alternative compares against the `leaf-read-23.1.2` numbers (52 runs, about 8 USD), measured
  on a different day and tree. The choice and the spend wait for Lars.

### Claude's Discretion
- Plan count and split, within D-06.
- Exact wording of the description lead and of the CHANGELOG entry, within the shipped voice and the banned-words
  list; both pass the instruction-file review.

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Ruling and scope
- `.planning/phases/29-split-decision/29-DECISION.md` -- the full-fold ruling, its flip rule, the command decision,
  release label
- `.planning/ROADMAP.md` Phase 31 -- goal, success criteria 1-6, Notes
- `.planning/REQUIREMENTS.md` -- SPLIT-03, GRN-01, GRN-02, EVAL-03

### Routing gate (Phase 30)
- `.planning/phases/30-routing-gate-for-the-green-owner/30-CONTEXT.md` -- D-01..D-16 (folder-derived skill lists,
  role-sentence ledger D-13, edge list D-08, hand-back phrase D-09)
- `.planning/phases/30-routing-gate-for-the-green-owner/30-04-SUMMARY.md` -- the nine ledger sentences
- `.claude/skills/tddux-red-workspace/tools/check-rgr-routing.ts` -- the gate every commit must pass

### Names and evals
- `tools/evals/names.ts` -- `renamedSkills`, `currentName`, `oldName`
- `tools/evals/identity.test.ts` -- the skill-list guard that reads README, plugin README, CHANGELOG
- `~/.claude/references/slim-claude-p.md` -- how a metered run is made (`run-slim.ts`, packaged copy, both models)

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `tools/evals/names.ts`: the old-to-current alias table and token-bounded `respell`.
- `tools/evals/step-skills.ts`: folder-derived step-skill list (Phase 30), so most lists follow the folder rename.
- `git archive` packaging used by the Phase 29 run sets for evals on a fixed tree.

### Established Patterns
- The lz-* to tddux-* rename (milestone tddux@0.1.0): `git mv`, alias table for recorded runs, records untouched.
- Every commit passes the routing gate and the guards (Phase 30 practice).

### Integration Points
- 604 files name `tddux-tpp` today (rg, 2026-12-14), most of them eval case files and records; D-01 sorts them.

</code_context>

<specifics>
## Specific Ideas

- The command change is the breaking change of 0.2.0; the CHANGELOG entry states it plainly for consumers, with the
  replacement command.

</specifics>

<deferred>
## Deferred Ideas

- Description fixes for the Sonnet routing misses GK-16, GK-08's twin and the clean-up ask: Phase 31.1 or 36, with a
  metered trigger run that needs Lars's yes.
- The `plugin.json` version bump to 0.2.0: Phase 37.

</deferred>

---

*Phase: 31-fold-rename*
*Context gathered: 2026-12-14*

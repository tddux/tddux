# Roadmap: tddux

## Milestones

- [SHIPPED] **lz-tdd@0.0.1 First Release** -- Phases 1-5 (shipped 2026-07-04)
- [SHIPPED] **lz-tdd@0.0.2 lz-refactor Skill (Fowler + Kerievsky)** -- Phases 6-14 (shipped 2026-07-17)
- [SHIPPED] **tddux@0.1.0 tddux-red Skill (RED phase)** -- Phases 15-23.2.1 (shipped 2026-12-09)
- [SHIPPED] **tddux@0.1.1 Debt paydown** -- Phases 24-28.1 (shipped 2026-12-13)
- [SHIPPED] **v0.2.0 tddux-green skill** -- Phases 29-37 (shipped 2026-12-20)

## Phases

<details>
<summary>[SHIPPED] lz-tdd@0.0.1 First Release (Phases 1-5) -- 2026-07-04</summary>

- [x] Phase 1: Marketplace & Plugin Scaffold (1/1 plans) -- completed 2026-07-02
- [x] Phase 2: TPP Source Distillation (2/2 plans) -- completed 2026-07-02
- [x] Phase 3: lz-tpp Skill Authoring (3/3 plans) -- completed 2026-07-02
- [x] Phase 4: Distribution & Hygiene (1/1 plan) -- completed 2026-07-02
- [x] Phase 5: Skill Effectiveness Evals (4/4 plans) -- completed 2026-07-03

Full phase detail archived at `.planning/milestones/lz-tdd@0.0.1-ROADMAP.md`
(requirements at `.planning/milestones/lz-tdd@0.0.1-REQUIREMENTS.md`, audit at
`.planning/milestones/lz-tdd@0.0.1-MILESTONE-AUDIT.md`).

</details>

<details>
<summary>[SHIPPED] lz-tdd@0.0.2 lz-refactor Skill (Fowler + Kerievsky) (Phases 6-14) -- 2026-07-17</summary>

A single `/lz-tdd:lz-refactor` dual-mode coach + reference operationalizing Fowler's
*Refactoring* (2nd ed) and Kerievsky's *Refactoring to Patterns*, completing the
red-green-refactor seam alongside `lz-tpp`. Grew beyond the original "Phases 6-11"
line via two inserted catalog phases (8.1 GoF, 8.2 Functional) and three later
eval/comparison phases (12-14).

- [x] Phase 6: lz-refactor Skill Scaffold & Progressive Disclosure (1/1 plans) -- completed 2026-07-04
- [x] Phase 7: Fowler Catalog (Refactoring, 2nd ed) (10/10 plans) -- completed 2026-07-05
- [x] Phase 8: Kerievsky Catalog (Refactoring to Patterns) (6/6 plans) -- completed 2026-07-07
- [x] Phase 8.1: GoF Design Patterns Catalog (INSERTED) (7/7 plans) -- completed 2026-07-07
- [x] Phase 8.2: Functional Catalog (INSERTED) (6/6 plans) -- completed 2026-07-07
- [x] Phase 9: Coach Behavior & Principle-Backing (4/4 plans) -- completed 2026-07-09
- [x] Phase 10: Distribution & Hygiene (4/4 plans) -- completed 2026-07-09
- [x] Phase 11: Skill-Effectiveness Evals (4/4 plans) -- completed 2026-07-10
- [x] Phase 12: Autonomous multi-round refactoring for whole-package sweeps (3/3 plans) -- completed 2026-07-14
- [x] Phase 13: lz-refactor vs base Opus eval: book authenticity & correctness (5/5 plans) -- completed 2026-07-15
- [x] Phase 14: Compare lz-refactor to mattpocock-skills code-review skill (5/5 plans) -- completed 2026-07-15

Full phase detail archived at `.planning/milestones/lz-tdd@0.0.2-ROADMAP.md`
(requirements at `.planning/milestones/lz-tdd@0.0.2-REQUIREMENTS.md`, audit at
`.planning/milestones/lz-tdd@0.0.2-MILESTONE-AUDIT.md`).

</details>

<details>
<summary>[SHIPPED] tddux@0.1.0 tddux-red Skill (RED phase) (Phases 15-23.2.1) -- 2026-12-09</summary>

The `tddux-red` skill for the red step, then (from Phase 23) the change to skills that do their step: `tddux-red`,
`tddux-tpp` and `tddux-refactor` edit the code, run the tests and hand off to each other, and `tddux-coach` explains
and guides. Also the eval harness on `claude plugin eval` and slim `claude -p`, the rename from lz-tdd to TDDux, and
mutation score 100 in CI. Planned as Phases 15-20; grew by Phase 21 (applied eval), Phase 22 (classifier) and the
inserted 22.1-23.2.1 phases.

- [x] Phase 15: lz-red Skill Scaffold & Description Boundary -- completed 2026-07-18
- [x] Phase 16: Source Distillation & Core RED References -- completed 2026-07-19
- [x] Phase 17: Assertion Design, Stance Router & TS/Vitest Mechanics -- completed 2026-07-19
- [x] Phase 17.1: Perform Phase 16 Beck follow up (INSERTED) -- completed 2026-07-20
- [x] Phase 18: Coach Procedure & lz-tpp Seam Wiring -- completed 2026-07-20
- [x] Phase 19: Distribution & Hygiene -- completed 2026-07-20
- [x] Phase 20: Skill-Effectiveness Evals -- completed 2026-07-21
- [x] Phase 21: Applied RED Eval in Real OSS Repos (multi-dimensional, 3-arm) (INSERTED) -- completed 2026-07-23
- [x] Phase 22: Three-way classifier correctness (lz-refactor + lz-red) -- completed 2026-08-03
- [x] Phase 22.1: Eval harness on claude plugin eval and slim claude -p (INSERTED) -- completed 2026-11-28
- [x] Phase 23: Agent-as-developer conversion of lz-red, lz-tpp and lz-refactor, plus lz-tdd-coach -- completed 2026-12-01
- [x] Phase 23.1: Source-name sweep of lz-tdd (INSERTED) -- completed 2026-12-03
- [x] Phase 23.1.1: Sonnet trigger lift for lz-refactor and lz-tdd-coach (INSERTED) -- completed 2026-12-06
- [x] Phase 23.1.2: Reference-reading lift for lz-tdd skills (INSERTED) -- completed 2026-12-07
- [x] Phase 23.2: TDDux identity (INSERTED) -- completed 2026-12-08
- [x] Phase 23.2.1: Mutation score 100 for every milestone mutation config, measured in CI (INSERTED) -- completed 2026-12-08

Full phase detail archived at `.planning/milestones/tddux@0.1.0-ROADMAP.md`
(requirements at `.planning/milestones/tddux@0.1.0-REQUIREMENTS.md`, audit at
`.planning/milestones/tddux@0.1.0-MILESTONE-AUDIT.md`, review at
`.planning/milestones/tddux@0.1.0-MILESTONE-REVIEW.md`).

</details>

<details>
<summary>[SHIPPED] tddux@0.1.1 Debt paydown (Phases 24-28.1) -- 2026-12-13</summary>

Paid down the debt tddux@0.1.0 deferred: guards that fail when a record or copy goes stale, both skill workspaces'
scripts ported to TypeScript with mutation score 100, the eval harness and security fixes, one source for the
step-ownership paragraph (which also routed three more red-step asks to `tddux-red`), and the Dependabot and code
scanning alerts. The shipped change is skill text only; plugin version 0.1.1.

- [x] Phase 24: Guards before the port (3/3 plans) -- completed 2026-12-09
- [x] Phase 25: Red workspace port and routing gate (7/7 plans) -- completed 2026-12-10
- [x] Phase 26: Refactor workspace port (18/18 plans) -- completed 2026-12-11
- [x] Phase 27: Eval harness and security debt (13/13 plans) -- completed 2026-12-11
- [x] Phase 28: One source for the step-ownership paragraph (3/3 plans) -- completed 2026-12-12
- [x] Phase 28.1: Dependency and code scanning alerts (INSERTED) (4/4 plans) -- completed 2026-12-12

Full phase detail archived at `.planning/milestones/tddux@0.1.1-ROADMAP.md`
(requirements at `.planning/milestones/tddux@0.1.1-REQUIREMENTS.md`; no milestone audit file, see the archive's
status note).

</details>

<details>
<summary>[SHIPPED] v0.2.0 tddux-green skill (Phases 29-37) -- 2026-12-20</summary>

`tddux-tpp` folded into `tddux-green`, which owns the whole green step (a breaking change: `/tddux:tddux-tpp` is
removed). The green step picks its size by confidence, covers the kinds of green TPP has no transformation for,
takes a preparatory route when the code is not open to the change, and runs done checks and the project's own checks
before its GREEN line, which names the move without a rank number. Doing, apply and routing evals per green kind on
both models; the EVAL-03 release run met its pass rule. PR #9 merged to `main` (b78d476e), tagged `v0.2.0` with a
GitHub Release; plugin version 0.2.0.

- [x] Phase 29: Split decision (7/7 plans) -- completed 2026-12-14
- [x] Phase 30: Routing gate for the green owner (5/5 plans) -- completed 2026-12-14
- [x] Phase 31: Fold rename (6/6 plans) -- completed 2026-12-14
- [x] Phase 31.1: Green owner behaviours (INSERTED) (3/3 plans) -- completed 2026-12-14
- [x] Phase 32: Core green-done checks (2/2 plans) -- completed 2026-12-14
- [x] Phase 33: Preparatory route (3/3 plans) -- completed 2026-12-15
- [x] Phase 34: Green kinds and strategy (4/4 plans) -- completed 2026-12-15
- [x] Phase 35: Wider green-done checks (2/2 plans) -- completed 2026-12-18
- [x] Phase 36: Green evals (14/14 plans) -- completed 2026-12-19
- [x] Phase 37: Release docs (4/4 plans) -- completed 2026-12-20

Full phase detail archived at `.planning/milestones/v0.2.0-ROADMAP.md`
(requirements at `.planning/milestones/v0.2.0-REQUIREMENTS.md`; no milestone audit file, the `/lars-review` round in
`.planning/v0.2.0-LARS-REVIEW.md` covered it; the close acknowledged the human-needed verification items of Phases
30, 33 and 35, see STATE.md Deferred Items).

</details>

## Backlog

Captured 2026-11-24 from `.planning/research/lz-tdd-field-triage-2026-11-24.md`; each item is a future milestone, not
sequenced. Standing ruling for any of them (Lars 2026-12-08, replacing his 2026-11-24 rule that named a pinned version
of lz-node-test's StrykerJS `node:test` runner): mutation testing of `node:test`-covered code uses the published
`@muirjs/*` packages (the `@muirjs/siryn-node-test` runner and the mutators and table-test packages that fit the code),
never Stryker's command runner. Lars, verbatim: "muirjs/muir has released npm packages that we should switch to" and
"All `@muirjs/*` packages relevant to our application (script) and test code should be applied".

### Phase 999.1: tddux@0.1.1 -- tddux-audit, tddux-review and explain-on-demand; agent-loop cost and speed (BACKLOG)

**Goal:** Add `/tddux:tddux-audit` and `/tddux:tddux-review` skills on the lz-oop pattern (read-only, route-only
SKILL.md plus auditor/reviewer agents used when the session wrote the code), carry explain-on-demand either inside them
or in a separate `tddux-coach` skill (Claude recommends the separate skill; decide at discuss), and cut agent-loop cost
and wall-clock time (triage theme A beyond A1/A2).
**Prior art to check (Lars 2026-11-25: "For the audit and review skills, consider whether any of the points in
https://github.com/LayZeeDK/thermos-claude-plugin/pull/1#pullrequestreview-5554687472 apply"; Claude's reading of
which apply, to confirm at discuss):**
- `disable-model-invocation: true` makes the Skill tool refuse the skill for the main agent and for subagents, so an
  agent that loads its rubric through Skill silently reviews without it. Preload the rubric into the auditor and
  reviewer agents with `skills:` (plugin-qualified name), and decide per skill whether Claude may invoke it on its own.
- `subagent_type` takes the plugin-qualified agent name; the bare name fails with "Agent type ... not found".
- A `tools` allowlist does not make an agent read-only (Bash still writes, commits and posts), and callers' briefs ask
  reviewers to write findings files and scratch scripts, so a list without Write breaks those uses.
- No fixed findings format in the agent body: it overrides a caller's own format (a review playbook's severity
  scale, a workflow `schema`); `ReportFindings` is missing in background subagents and has no severity field.
- Name the tool `Agent`, not `Task`; collect parallel results without `TaskOutput` (removed in Claude Code 2.1.277).
- PR lookup says "`gh` or `glab`" with no `origin` host check (Enterprise, self-hosted and fork setups).
- Let reviewers run `git diff` themselves; diff compression (such as `rtk`) is a user's own setup, not skill text.
- Prove behaviour with `claude -p --plugin-dir` probes on each supported model before claiming it.
**Pre-planning:** both, spec first (Claude, 2026-12-18; check again at promotion). What is open: the two skills exist
only as a goal, and "cut agent-loop cost and wall-clock time" has no measure. How is open: the coach-or-inline choice
and the prior-art points above.
**Requirements:** TBD
**Plans:** 0 plans

Plans:
- [ ] TBD (promote with /gsd:review-backlog when ready)

### Phase 999.2: Bulk-step mode for red, green and refactor (BACKLOG)

**Goal:** Let one red, green or refactor step cover several similar changes across files (for example several failing
tests in one red step), alongside single-change steps. Prior art: Charted Coding (`marmicode/skills` `charted-*`
skills and `marmicode/charted-coding-workshop`). Motivation, Lars 2026-11-24: sessions take far more wall-clock time
since tddux was adopted; bulk mode is the first proposal to sample, so the milestone measures wall-clock time against
single-step mode before shipping.
**Pre-planning:** both, spec first (Claude, 2026-12-18; check again at promotion). What is open: which changes count
as "similar" for one step and what wall-clock gain ships the mode. How is open: how the three skills batch.
**Requirements:** TBD
**Plans:** 0 plans

Plans:
- [ ] TBD (promote with /gsd:review-backlog when ready)

### Phase 999.3: tddux-red depth (BACKLOG)

**Goal:** Name the kinds of red and test shapes tddux-red does not cover yet (triage theme B): test-after and mutant-kill
guard tests, `node:test` mechanics, table-driven tests, reds that hang or crash, environment-derived expected values,
wrong-reason reds from fixtures, old tests a new requirement contradicts, slow or gated reds, boundary examples, and the
hand-off to tddux-refactor when a seam is needed first.
**Test runners (Lars 2026-12-09, verbatim: "Defer recommendations 1 and 2 to a later milestone"):** for `node:test` and
Jest, the plan is one line in SKILL.md and at the head of `vitest-typescript-mechanics.md` saying the examples use
Vitest and the red step uses the project's own runner and assertion library, translating the names; then red-step
eval cases on a `node:test` repository and a Jest repository (paid, needs Lars's yes) to measure the translation. A
runner-specific reference is written only if those cases show misses, for facts that change by version (such as
`mock.module` behind `--experimental-test-module-mocks`). Claude's reasoning, 2026-12-09: the runner APIs are well
known to the model; the gap is steering, since nothing tells the skill to translate the Vitest names.
**Pre-planning:** both, spec first (Claude, 2026-12-18; check again at promotion). What is open: the list of red kinds
is a survey with no acceptance per kind. How is open: where each kind lives (SKILL.md line, reference, eval case).
**Requirements:** TBD
**Plans:** 0 plans

Plans:
- [ ] TBD (promote with /gsd:review-backlog when ready)

### Phase 999.4: tddux-refactor for test code (BACKLOG)

**Goal:** Extend tddux-refactor beyond production code (triage theme C): test-code smells and test refactorings, the
missing leaves (Replace Magic Literal, type assertions, Replace Loop with Recursion), a step-4 cost count that weighs
mutation cost and churn, a loop audit that respects house rules, survey and preparatory-refactoring routes, and not
trusting a green suite whose conditions are unpinned.
**Pre-planning:** both, spec first (Claude, 2026-12-18; check again at promotion). What is open: which test smells and
refactorings are in, and what "respects house rules" means. How is open: leaf layout and the step-4 cost count.
**Requirements:** TBD
**Plans:** 0 plans

Plans:
- [ ] TBD (promote with /gsd:review-backlog when ready)

### Phase 999.6: Re-target the srvx apply suites to a patched srvx (BACKLOG)

**Goal:** The srvx apply-eval input no longer carries the 25 open Dependabot alerts (undici 8.4.0, cross-spawn,
minimatch): a new srvx template at an upstream commit whose own `package.json` allows patched versions (upstream
a961c16 has `undici ^8.12.3`), new suite versions under SEC-01's rule so recorded runs keep their inputs, and the
GitHub alerts on the old lockfile closed. Today's pinned srvx commit 55d90b3 pins `undici` at exactly 8.4.0, so the
old lockfile cannot be patched in place (Phase 28.1 audit, `28.1-ALERTS-AUDIT.md`). A baseline paid run on the new
suites waits for Lars's yes.
**Pre-planning:** discuss (Claude, 2026-12-18; check again at promotion). What is fixed: the alerts closed, new suite
versions under SEC-01, old records kept. How is open: which upstream commit and how the suites are versioned.
**Requirements:** TBD
**Plans:** 0 plans

Plans:
- [ ] TBD (promote with /gsd:review-backlog when ready)

### Phase 999.7: Commit the gilded-rose kata lockfile the eval templates pin (BACKLOG)

**Goal:** The gilded-rose eval templates pin `TypeScript/package-lock.json` by sha256 but read it from the working
tree of a local clone of emilybache/GildedRose-Refactoring-Kata, where the file is untracked and gitignored, so a fresh
clone breaks every gilded-rose run before a session starts (found 2026-12-12 during the tddux@0.1.1 smoke run, AFK
log). Commit the byte-identical lockfile in this repository and point the templates' `lockfile.from` at it, keeping
the sha256 pin.
**Pre-planning:** discuss (Claude, 2026-12-18; check again at promotion). Neither is open: the goal names the file, the
target and the pin; discuss is the cheaper run and its CONTEXT.md satisfies plan-phase.
**Requirements:** TBD
**Plans:** 0 plans

Plans:
- [ ] TBD (promote with /gsd:review-backlog when ready)

### Phase 999.8: Guard against undoing through git during a tddux step (BACKLOG)

**Goal:** The doing skills' "never undo through git" rule gets a backstop that is on only while a tddux step runs, so
an agent cannot discard uncommitted work with `git checkout -- <path>`, `restore`, `stash` or `reset`, and git work
outside a step is never checked. Lars, 2026-12-15: "1: Defer to a later milestone". Measured by the 2026-12-15 spike
(AFK log): a skill-frontmatter hook stays on for the rest of the session after the first tddux skill loads and is
dropped on `--resume`, `--continue` and `/clear`; a narrow "ask" check refused every undo tried with no wrong refusal
over 17 state-only calls, but misses aliases, wrappers, variables and `clean`/`switch --discard-changes`. Candidate
design: a mod armed on a tddux `skill.prompt` and disarmed at `turn.complete`, which snapshots uncommitted changes
before letting an undo run instead of blocking it. Before planning: a spike of about 1 USD on the arm and disarm
timing, the snapshot path, and whether a marketplace-installed plugin's mod loads without a consent prompt; and Phase
36's undo-path evals, which show whether a model reaches for git unprompted.
**Pre-planning:** both, spec first (Claude, 2026-12-18; check again at promotion). What is open: which undo forms the
guard must catch and whether it blocks or snapshots. How is open: hook or mod, and the arm and disarm points (after
the spike above).
**Requirements:** TBD
**Plans:** 0 plans

Plans:
- [ ] TBD (promote with /gsd:review-backlog when ready)

### Phase 999.9: Enforce the .oracle read ban for agents other than the oracles (BACKLOG)

**Goal:** Only the `oracle` and `oracle-reviewer` agents can read `.oracle/`; today the ban is prose in briefs and
agent rules, while the GSD agents hold Read, Grep, Glob and Bash (brief-template behavior review S2, 2026-12-15).
Lars, 2026-12-15: "1: Defer until later at which point you should seek inspiration in the improved oracle setups in
other projects like Nuenen and OOdour". Before planning: study the oracle setups in the Nuenen and OOdour projects
(ask their sessions, or read their repositories' committed agent and hook files, never their `.oracle/` folders),
then pick the guard; candidate: a PreToolUse hook keyed on the caller's `agent_type`, since a deny rule would also
block the oracles. May share a hook design with 999.8.
**Pre-planning:** discuss (Claude, 2026-12-18; check again at promotion). What is fixed: only the two oracle agents
read `.oracle/`. How is open: the guard, chosen after the Nuenen and OOdour study.
**Requirements:** TBD
**Plans:** 0 plans

Plans:
- [ ] TBD (promote with /gsd:review-backlog when ready)

### Phase 999.10: Hash-check undos and redesign the Phase 36 eval cases (BACKLOG)

**Goal:** Hash-check every undo in the green step: a Phase 36 run left a file differing from its before-hash
(evals/results/green-36/FINDINGS.md, Undo hashes). Lars, 2026-12-17, "4: OK" asked for this follow-up when a run
leaves an edit behind. Claude's reading: none of the three mismatches is an incomplete undo (each run kept its
change), and the aggregate's undo list also takes in runs with no GREEN line, which this phase could narrow. Also
the case-redesign list in that file's "Case-redesign list" section: the not-open and loop-prep catalog cases, the
Word Wrap case (after Lars rules on U2), a near-miss routing case for tddux-green, a DI-registered fake and a red
test that passes a new argument, and the other follow-ups in 36-13-SUMMARY.md. Also the maintainability findings of
36-13-INSTRUCTION-REVIEW.md round 7 (Q1-Q7): one home for the passed-or-not routing and for level 3, a shorter check 5
default sentence, and one pin per rule. Also, from 36-SECURITY.md (Lars, 2026-12-19, "1-6: OK", item 5): slim
eval sessions run in auto mode, so a command outside a suite's allow list goes to the classifier instead of being
refused (AR-36-04, T-36-35); move them to a mode that refuses it, and add `Bash(npx.exe *)`, `Bash(npm.exe *)` and
the other `.exe`/`.cmd` spellings to the command-source deny list with table-test rows (Residual R1). Also, from
37-04-REVIEW-LOG.md: a coach eval case where the next green is a change kind (F2), a trigger eval before adding a
kind question to the tddux-coach description (W1), and whether the coach heading "Transformations are a heuristic"
should name the classification it now holds (S3). Also the items the milestone review deferred
(.planning/v0.2.0-LARS-REVIEW.md, "Deferred to backlog 999.10 with price"): one restructuring of tddux-green/SKILL.md
(step 4 as one ordered list, kinds.md split into kinds and situations, headed "Doing the step" paragraphs, the
decision procedure inside the first 5,000 tokens) with its own eval run (about 5 USD); a one-home-per-fact pass over
the step skills (capitals as emphasis, copied test-command and routing rules, the collaborator and deviation
duplicates); a git-undo guard hook; measuring a fast-suite run before the change; the harness refactors (grader specs
in one record, one spend module, retiring the Phase 29 spike code) and the workspace-tool refactors; grader notes
G4 F6, W2, W5; the phase 37 review's Info items IN-01 to IN-04 (37-REVIEW.md); and round 3's Low items (bug R3-1
`min` per case or the snapshot held out, bug R3-3 the red spec's fixed API, quality R3-1 to R3-4); and the security
audit's hardening note (`-c core.fsmonitor=false` on the post step's git calls, `.planning/v0.2.0-LARS-REVIEW.md`).
**Pre-planning:** discuss (Claude, 2026-12-19; check again at promotion).
**Requirements:** TBD
**Plans:** 0 plans

Plans:
- [ ] TBD (promote with /gsd:review-backlog when ready)

---
*Roadmap created: 2026-07-02 | lz-tdd@0.0.1 shipped: 2026-07-04 | lz-tdd@0.0.2 shipped: 2026-07-17 | lz-tdd@0.0.3 roadmap added: 2026-07-18 (Phases 15-20); Phase 21 (applied eval) inserted 2026-07-22. Per-milestone phase detail lives in `.planning/milestones/`. | Milestone label renamed to tddux@0.1.0: 2026-12-08 (Phase 23.2). | tddux@0.1.0 shipped: 2026-12-09. | tddux@0.1.1 shipped: 2026-12-13. | v0.1.2 roadmap added: 2026-12-13 (Phases 29-37; backlog 999.5 promoted). | v0.2.0 shipped: 2026-12-20.*

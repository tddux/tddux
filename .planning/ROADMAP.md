# Roadmap: tddux

## Milestones

- [SHIPPED] **lz-tdd@0.0.1 First Release** -- Phases 1-5 (shipped 2026-07-04)
- [SHIPPED] **lz-tdd@0.0.2 lz-refactor Skill (Fowler + Kerievsky)** -- Phases 6-14 (shipped 2026-07-17)
- [SHIPPED] **tddux@0.1.0 tddux-red Skill (RED phase)** -- Phases 15-23.2.1 (shipped 2026-12-09)
- [SHIPPED] **tddux@0.1.1 Debt paydown** -- Phases 24-28.1 (shipped 2026-12-13)
- [SHIPPED] **v0.2.0 tddux-green skill** -- Phases 29-37 (shipped 2026-12-20)
- [IN PROGRESS] **v0.2.1 Debt and hardening** -- Phases 38-43 (started 2026-12-20)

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

### [IN PROGRESS] v0.2.1 Debt and hardening (Phases 38-43)

**Milestone Goal:** Close the risks v0.2.0 left before new feature work: measure the shipped text no eval has measured,
guard the two rules that today live only in prose, repair the eval inputs that are broken or carry alerts, and pay
down the review debt deferred with its price (backlog 999.6-999.10 and IR-13, promoted; Lars 2026-12-20, "1-2: OK"
and "3: Include"). Requirements are in `.planning/REQUIREMENTS.md`; no research was run (Lars skipped it).

**Release:** 0.2.1, unless Phase 40 ships the git-undo guard inside the plugin, which semver would call 0.3.0; the
version is settled at release (PROJECT.md).

**Order:** the guard spike and the oracle study first (Phase 38), because their verdicts decide how both guards are
built and whether the release is 0.3.0; the eval session and input fixes next (Phase 39), before any eval in the
milestone spends money; the guards while the spike's findings are fresh (Phase 40); the harness and grader debt,
including the registry check (Phase 41), before the cases it grades; the case redesign (Phase 42), so the near-miss
routing case exists before routing text changes; then the step-skill text and the one re-measure (Phase 43). MEAS-01
runs once, after the shipped-text changes, because one run of the release suites at the final plugin commit (about
5.5 USD, Claude's estimate from the release arm of the 11.10 USD release run) then measures both the post-release fixes
and the SKL-01 restructure, where measuring first would buy that run twice. Six phases, above the coarse setting's
usual two to four: GUARD-01 must be recorded before the guard is planned, and the harness and cases come before the
text they measure.

**Every phase** starts with the choice on its **Pre-planning** line (Claude's, 2026-12-20; the per-phase rule is
Lars's, 2026-12-14, in AGENTS.md) and closes with verify -> `/gsd-code-review` -> secure -> validate -> extract
learnings (AGENTS.md). Every shipped `SKILL.md`, reference or agent-definition change passes the instruction-file
review: the `thermos-experimental` bug and quality reviewers, the plugin-dev skill-reviewer and
`/lars-review-agent-instructions`. No paid run starts without Lars's yes on its count and cost; the sizes named below
are estimates, not approvals. A phase may close below mutation score 100; the milestone ends with every mutation config
at 100 in CI and merges to `main` through one PR after a `/lars-review` round.

- [x] **Phase 38: Guard spike and oracle study** - A paid spike of about 1 USD on the git-undo guard's arm and disarm timing, snapshot path and consent prompt, and a study of the Nuenen and OOdour oracle setups, both recorded before either guard is planned (completed 2026-12-20)
- [x] **Phase 39: Eval session safety and inputs** - Slim sessions refuse commands outside their allow list, `.exe` and `.cmd` deny rows, `core.fsmonitor=false` on the post step, the srvx suites on a patched srvx, and the gilded-rose lockfile committed (completed 2026-12-21)
- [x] **Phase 40: Git-undo guard and oracle read ban** - A guard, on only during a tddux step, that refuses a git undo or keeps the work recoverable, and a guard that lets only the two oracle agents read `.oracle/` (completed 2026-12-31)
- [x] **Phase 41: Eval harness and grader debt** - One grader-spec record, one spend module, the deferred tool refactors and review items, hash-checked undos and the IR-13 registry check (completed 2026-12-31)
- [ ] **Phase 42: Eval case redesign** - Not-open, loop-prep and Word Wrap cases whose premise holds, and new near-miss routing, DI-registered fake, new-argument and coach change-kind cases
- [ ] **Phase 43: Step-skill text and re-measure** - The `tddux-green/SKILL.md` restructure, one home per fact, the deferred text findings, and one paid run measuring all shipped text since the release run

## Phase Details

### Phase 38: Guard spike and oracle study

**Goal**: Both guards rest on measured behaviour and on what the Nuenen and OOdour oracle setups already do, so Phase 40 plans a git-undo guard known to arm, disarm and load, and a read-ban guard chosen from that study.
**Depends on**: Nothing (first phase of the milestone; builds on the shipped v0.2.0)
**Requirements**: GUARD-01, ORCL-01
**Success Criteria** (what must be TRUE):

  1. The spike starts only after Lars says yes to its run count and cost (about 1 USD); until then the phase holds at that gate with the spike prepared.
  2. A recorded verdict answers each spike question from the runs: when the guard arms and disarms around a tddux step (`--resume`, `--continue` and `/clear` included), where uncommitted work is snapshotted, and whether a marketplace-installed plugin's mod loads without a consent prompt.
  3. A study record shows what the Nuenen and OOdour oracle setups do, taken from their sessions or their committed agent and hook files and never from either `.oracle/` folder, and names the read-ban guard choice with what it took from each.

**Plans**: 4/4 plans complete

Plans:
**Wave 1**
- [x] 38-01-PLAN.md -- Spike harness built and proven at no cost: mod, stub skill, runner copy, readout, undo-forms check, slot guard, marketplace layout and user-state script (wave 1)
- [x] 38-02-PLAN.md -- Oracle study of Nuenen and OOdour from committed files and peer replies, with the read-ban guard choice (wave 1)

**Wave 2** *(blocked on Wave 1 completion)*
- [x] 38-03-PLAN.md -- The paid Sonnet spike in one heavy-lock slot: six shapes, snapshot recovery, marketplace load with the approved trust step and its cleanup (wave 2)

**Wave 3** *(blocked on Wave 2 completion)*
- [x] 38-04-PLAN.md -- 38-SPIKE-FINDINGS.md: labelled verdicts per spike question, runs and cost, config check, questions for Phase 40 (wave 3)
**Pre-planning:** Discuss (Claude, 2026-12-20). What is fixed: the three spike questions and the study's sources are named, and each verdict is either recorded or not. How is open: the spike's probe sessions, and whether the study asks the two projects' sessions or reads their files.
**Sources**: backlog 999.8 and 999.9 (kept below with their notes).

### Phase 39: Eval session safety and inputs

**Goal**: Slim eval sessions refuse what their suites do not allow, and every eval input starts from a fresh clone without the open alerts, before any eval in this milestone spends money.
**Depends on**: Nothing (independent of Phase 38; ordered after it so the spike verdict comes first)
**Requirements**: SEC-02, SEC-03, HARN-05, INP-01, INP-02, INP-03
**Success Criteria** (what must be TRUE):

  1. A slim eval session told to run a command outside its suite's allow list refuses it instead of passing it to the auto-mode classifier, and the commands its suite allows still run.
  2. The command-source deny list refuses the `.exe` and `.cmd` spellings (`npx.exe`, `npm.exe` and the rest), each with its own table-test row, and the post step runs every git call with `-c core.fsmonitor=false`.
  3. The srvx apply suites have new versions on a template at an upstream srvx commit whose `package.json` allows patched `undici`, `cross-spawn` and `minimatch`; recorded runs keep their inputs; and a run Lars approves by count and cost shows the new suites run.
  4. The 25 Dependabot alerts on the old srvx lockfile read closed on GitHub.
  5. A dry run from a fresh clone of this repository stages a gilded-rose case: the kata lockfile is committed byte-identical to its sha256 pin and the templates' `lockfile.from` points at it.

**Plans**: 7/7 plans complete
- [x] 39-07-PLAN.md
- [x] 39-06-PLAN.md
- [x] 39-01-PLAN.md
- [x] 39-02-PLAN.md
- [x] 39-03-PLAN.md
- [x] 39-04-PLAN.md
- [x] 39-05-PLAN.md
**Pre-planning:** Discuss (Claude, 2026-12-20). What is fixed: each refusal, deny row, git flag, alert count and pin is named. How is open: which permission mode refuses, which upstream srvx commit, and how the suites are versioned (backlog 999.6 and 999.7 chose discuss for the same reason).
**Spend**: INP-01's run, and any session run that proves SEC-02's refusal, waits for Lars's yes on count and cost; a baseline paid run on the new srvx suites beyond what INP-01 needs stays a Future Requirement.
**Outside the repository**: slim sessions run through the user-scope `run-slim.ts`. If SEC-02 needs a change there rather than in this repository's run arguments, that change waits for Lars's yes and gets its own document review (the 2026-11-07 ruling on slim `claude -p` rule changes).

### Phase 40: Git-undo guard and oracle read ban

**Goal**: The two rules that live only in prose are enforced -- no undo through git while a tddux step runs, and only the two oracle agents read `.oracle/` -- without checking git work outside a step or blocking the oracles.
**Depends on**: Phase 38 (the spike verdict and the study choose both mechanisms)
**Requirements**: GUARD-02, GUARD-03, ORCL-02, ORCL-03
**Success Criteria** (what must be TRUE):

  1. While a tddux step runs, `git checkout -- <path>`, `git restore`, `git stash`, `git reset`, `git clean` and `git switch --discard-changes` on uncommitted work are each refused or leave the work recoverable, shown by one probe per command.
  2. Outside a tddux step the guard never checks a git command, and git reads during a step (`git status`, `git log`, `git diff`) are never refused.
  3. The main session, or any agent other than `oracle` and `oracle-reviewer`, that reads a file under `.oracle/` through Read, Grep, Glob or Bash is refused, shown by one probe per tool.
  4. The `oracle` and `oracle-reviewer` agents still read `.oracle/` files, shown by one probe each.

**Plans**: 7/8 plans executed
- [x] 40-01-PLAN.md
- [x] 40-02-PLAN.md
- [x] 40-03-PLAN.md
- [x] 40-04-PLAN.md
- [x] 40-05-PLAN.md
- [x] 40-06-PLAN.md
- [x] 40-07-PLAN.md
- [x] 40-08-PLAN.md
**Pre-planning:** Both, spec first (Claude, 2026-12-20). What is open: which spellings count as a git undo (aliases, wrappers and variables, which the 2026-12-15 spike showed a narrow check misses) and which `.oracle/` accesses count as a read (a listing, a search that walks into the folder). How is open: hook or mod, where each guard lives, and the arm and disarm points, taken from Phase 38's verdict.
**First plan:** Phase 38 measured that a plugin mod cannot arm on `skill.prompt` (38-SPIKE-FINDINGS.md). Lars,
2026-12-20, "1: OK" to Claude's recommendation that Phase 40's first plan probes arming on `turn.start` text: 2-3
Sonnet sessions, about 0.15-0.30 USD, run only after Lars's yes on count and cost when the phase reaches it.
**Spend**: probe sessions that show the guards at work wait for Lars's yes on count and cost. run-slim disables hooks (`evals/results/green-36/FINDINGS.md`, section Undo hashes), so the probes cannot run through the eval harness as it stands.

### Phase 41: Eval harness and grader debt

**Goal**: The eval tools keep one home per record, catch an undo that leaves a file behind, and report a routing ask the registry lacks, so the case redesign and the final re-measure run on graders that are simpler and tell undos apart.
**Depends on**: Phase 39 (the new srvx suite versions and session rules exist before grader specs move into one record)
**Requirements**: HARN-01, HARN-02, HARN-03, HARN-04, UNDO-01, UNDO-02, REG-01
**Success Criteria** (what must be TRUE):

  1. Grader specs are read from one record, spend is computed in one module, and the Phase 29 spike code is gone, with every `tools/evals` and workspace test suite green.
  2. The workspace-tool refactors the milestone review deferred (G2 majors and minors), round 3's Low items (bug R3-1, bug R3-3, quality R3-1 to R3-4), the phase 37 review's Info items IN-01 to IN-04 and grader notes G4 F6, W2 and W5 are each fixed, or declined with a recorded reason, with their tests green.
  3. Every undo in a green-step run is checked against the file's before-hash, a fixture run that leaves a file differing from it is reported as an incomplete undo, and the aggregate's undo list holds only runs that wrote a GREEN line.
  4. An ask added to the seam but not to the ask-class registry is reported, and a registry token does not match an unrelated sentence, each shown by an evasion fixture.

**Plans**: 7/7 plans executed

**Wave 1**
- [x] 41-01-PLAN.md -- spend module, model list and spike code removal (HARN-01, HARN-03)
- [x] 41-02-PLAN.md -- one grader record, the passed counts and the snapshot grader (HARN-01, HARN-03, HARN-04)
- [x] 41-03-PLAN.md -- contract test findings and the coach clause (HARN-04)
- [x] 41-04-PLAN.md -- one form for evasion entries, and the loop table (HARN-02)

**Wave 2** *(blocked on Wave 1 completion)*
- [x] 41-05-PLAN.md -- registry check of the routing asks, after 41-04 (REG-01)
- [x] 41-06-PLAN.md -- hash-checked undos, after 41-01 and 41-02 (UNDO-01, UNDO-02)

**Wave 3** *(gap closure after verification and code review)*
- [x] 41-07-PLAN.md -- the undo rule sees inexact reverts, review findings, surviving mutants (UNDO-01, UNDO-02, HARN-01, REG-01)

**Pre-planning:** Discuss (Claude, 2026-12-20). What is fixed: every item is a named finding to fix or decline, and UNDO-01, UNDO-02 and REG-01 name their checks. How is open: the record and module layout, and how the aggregate finds each undo in a run's tool calls (run-slim's before and after hashes miss an undo in the middle of a session).
**Spend**: none; the tools' own tests prove the changes.

### Phase 42: Eval case redesign

**Goal**: The redesigned and new eval cases test what they claim, so a pass or a fail says something about the green step, its routing and the coach.
**Depends on**: Phase 41 (hash-checked undos and the one grader-spec record grade the changed cases)
**Requirements**: CASE-02, CASE-03, CASE-04, CASE-05 (CASE-01 moved to Phase 43 on 2026-12-31)
**Success Criteria** (what must be TRUE):

  1. The premise of the not-open and loop-prep catalog cases is tested before any run is bought, and its outcome is recorded. (Changed 2026-12-31 after Lars, "Item 14, 18, 22, 23: OK": the premise was rejected, and the case for the rule he chose, CASE-01, moves to plan 43-11.)
  2. The premise of the Word Wrap spent-budget case is tested, and the case is closed as not provable. (Changed 2026-12-31, same answer; CASE-02.)
  3. A near-miss routing case shows that a request near the green step but outside it does not load `tddux-green`, and cases cover a DI-registered fake and a red test that passes a new argument.
  4. A coach case covers a next green that is a change kind, and no kind question enters the `tddux-coach` description before a trigger eval has run.
  5. Only the changed and new cases run, with recorded runs keeping their inputs, after Lars says yes to their count and cost.

**Plans**: 5 plans in 5 waves, one after another. Two blind readers rejected the premises of criteria 1 and 2
(42-PREMISES.md, D-23 and D-24); Lars settled both on 2026-12-31 (AFK log item 18, D-28 in 42-CONTEXT.md).

- [x] 42-01-PLAN.md -- hash guard over every suite and overlay, the 5.6 model pins, the near-miss and coach cases (wave 1)
- [x] 42-02-PLAN.md -- the container case (wave 2)
- [x] 42-03-PLAN.md -- the new-argument loop case (wave 3)
- [x] 42-04-PLAN.md -- instruction review, green CI, run set and free dry run; main session (wave 4)
- [x] 42-05-PLAN.md -- the paid run and the findings; main session (wave 5)

**Pre-planning:** Both, spec first (Claude, 2026-12-20). What is open: what each case's graders must show for its premise to hold -- the Word Wrap case under the kept reuse rule, the DI-registered fake, the new argument -- has no acceptance yet. How is open: fixtures, suite versions and which runs to buy.
**Sources**: `evals/results/green-36/FINDINGS.md` (Case-redesign list), 36-13-SUMMARY.md, 36-13-INSTRUCTION-REVIEW.md (V5, V6), 37-04-REVIEW-LOG.md (F2, W1). Handed over by Phase 41 (its D-12) for the redesign of `apply-loop-prep-catalog`: grader notes F6 (`set-aside-for-preparation.md`) and W2 (`preparation-line.md`), and keeping the grader `snapshot-unchanged.md` that plan 41-02 adds. One open question from its review (B2 in 41-02-SUMMARY.md): in the two loop cases an older test that was weakened fails only `tests-unchanged`, which is not a substance grader; a `tests_unchanged` grader narrowed by `path` could count it, at the price of failing a correct tidy of those files. Also owed from Phase 41: read the first slim run's `raw/undos.json` by hand against its transcript, since the undo rule has only been proved on made-up sessions.

### Phase 43: Step-skill text and re-measure

**Goal**: Each fact in the step skills has one home, `tddux-green/SKILL.md` puts its decision procedure where a reader meets it first, and one paid run shows that the shipped text since the release run keeps the release run's pass rates.
**Depends on**: Phases 40, 41 and 42 (a guard shipped inside the plugin is part of the measured text; the registry check and the near-miss routing case are in place before routing text changes)
**Requirements**: SKL-01, SKL-02, SKL-03, SKL-04, SKL-05, MEAS-01, CASE-01
**Success Criteria** (what must be TRUE):

  1. `tddux-green/SKILL.md` holds its decision procedure inside its first 5,000 tokens, with step 4 as one ordered list, `kinds.md` split into kinds and situations, and headed "Doing the step" paragraphs.
  2. Each fact in the step skills has one home -- no capitals as emphasis, no copied test-command, routing, collaborator or deviation rules -- and the round 7 findings Q1-Q7 and the coach heading (37-04 S3) are each fixed or declined with a recorded reason, with the routing gate green on the changed text.
  3. The cost of a fast-suite run before the change is measured, and the decision to add it or not is recorded with that number.
  4. One eval run of the release suites on Opus 5.6 and Sonnet 5.6 (Lars, 2026-12-31: "Always use Opus 5.6 and Sonnet 5.6, not 5.5", then "But don't remeasure evals already measured on 5.5"; he approved this one run on 2026-12-31 with "1-2: OK", AFK log item 12), at the final plugin commit, meets the EVAL-03 pass rule with no pass rate below the release run beyond run noise, and its result is recorded beside the release run (REL 9c253d50).

**Plans**: 11 plans in 8 waves, on two tracks: the shipped text (01 to 03, 11, 04 and 05, one after another) beside the harness and the cases (06 to 08), then the set and the paid run

- [x] 43-01-PLAN.md -- one reference for the run rules, the undo forms as the guard has them, the line for a refused test command (wave 1)
- [ ] 43-02-PLAN.md -- one home for the routing between the skills, and the routing gate on it (wave 2)
- [ ] 43-03-PLAN.md -- one home for collaborator, default, seam order and deviation clause; Q1 to Q7 (wave 3)
- [ ] 43-11-PLAN.md -- Lars's two answers: the green hands a passed collaborator on, and an impasse only when a simpler test is left; the hand-on case (wave 4)
- [ ] 43-04-PLAN.md -- the green procedure first, step 4 as one list, headed paragraphs, a second reader (wave 5)
- [ ] 43-05-PLAN.md -- kinds and situations in two tables, no capitals as emphasis, the coach heading; the final plugin commit (wave 6)
- [x] 43-06-PLAN.md -- harness: no unseen recheck runs, the native `claude`, `npx --no-install` (wave 1)
- [x] 43-07-PLAN.md -- the loop and container cases in new versions with held-out values (wave 2)
- [x] 43-08-PLAN.md -- the near-miss, coach and refactor cases in new versions, and the count of opened references (wave 3)
- [ ] 43-09-PLAN.md -- case review, code review of the phase, green CI, run set, pass rule, SKL-05 record and free dry run; main session (wave 7)
- [ ] 43-10-PLAN.md -- the paid run and its reading against the release run; main session (wave 8)

**Pre-planning:** Discuss (Claude, 2026-12-20). What is fixed: the restructure's shape, the named findings and the EVAL-03 pass rule. How is open: the order of edits, the `kinds.md` split, the heading names and the run set.
**Also in scope for the discussion**: what the coach presents for a green that is two moves (`<move> + <move>`), the part of IN-03 that Phase 41's D-11 left open (41-03-SUMMARY.md).
**Handed over by Phase 42** (F42-1 to F42-9 in `evals/results/cases-42/FINDINGS.md`; Claude, 2026-12-31):

  - What a step skill does and writes when it has a shell whose commands are refused (F42-5).
  - `apply-loop-argument` in a new suite version whose grants allow the project's own test script and `npx --no-install`,
    then measured again; its recorded runs keep their inputs (F42-6). The six runs cost 2.61 USD in `cases-42`.
  - The sentence in `green-done.md` check 5 on a collaborator that the test passes in, and then the drafted not-open case
    of CASE-01 (F42-1). Lars answered open item 18 of the AFK log on 2026-12-31 (D-32); plan 43-11 writes both.
  - The unclear places in the shipped text F42-2 to F42-4, the near-miss case with its file present (F42-7), and the
    default path of `claude` in the harness (F42-8).
  - The grader and held-out fixes of 42-REVIEW.md in new suite versions of the container, loop and coach cases (F42-9).
  - The recheck list that an aggregate writes, and the npm grant of F42-6, each with a threat row (42-SECURITY.md,
    "Threats the plans missed" 1 and 2; D-22 and D-23 in 43-CONTEXT.md).
  - The first recorded run that undoes an edit: read its `raw/undos.json` by hand against the transcript.
  - Before MEAS-01, check whether its suites ran in auto mode at the release run: grants that refuse a test command bite
    harder when nothing else can allow it (42-VERIFICATION.md, inferred).

**Measure once**: MEAS-01 and SKL-01's eval are the same run (68 runs, about 21.35 USD, stop at 28.67: the 62 runs at 19.11 USD that Lars approved on 2026-12-31, D-30 in 43-CONTEXT.md, and the hand-on case of plan 43-11; the first estimate of 5.5 USD was too low). If it reads below the pass rule, a run at the commit before the restructure tells the post-release fixes from the restructure; that run needs its own yes.
**Size**: the restructure alone is about a phase (`.planning/v0.2.0-LARS-REVIEW.md`); if this phase plans past about ten plans, it splits in two, as v0.2.0's roadmap did for its larger phases.

## Progress

**Execution Order:** Phases execute in numeric order: 38 -> 39 -> 40 -> 41 -> 42 -> 43.

| Phase | Milestone | Plans Complete | Status | Completed |
| ----- | --------- | -------------- | ------ | --------- |
| 38. Guard spike and oracle study | v0.2.1 | 4/4 | Complete    | 2026-12-20 |
| 39. Eval session safety and inputs | v0.2.1 | 7/7 | Complete    | 2026-12-21 |
| 40. Git-undo guard and oracle read ban | v0.2.1 | 8/8 | Complete | 2026-12-31 |
| 41. Eval harness and grader debt | v0.2.1 | 7/7 | Complete | 2026-12-31 |
| 42. Eval case redesign | v0.2.1 | 5/5 | Verified 5/6, 1 deferred; item 27 waits for Lars | - |
| 43. Step-skill text and re-measure | v0.2.1 | 4/11 | In Progress | - |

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

**Promoted:** to v0.2.1 on 2026-12-20 as INP-01 and INP-02, Phase 39 (Eval session safety and inputs). Kept here
for its notes.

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

**Promoted:** to v0.2.1 on 2026-12-20 as INP-03, Phase 39 (Eval session safety and inputs). Kept here for its notes.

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

**Promoted:** to v0.2.1 on 2026-12-20 as GUARD-01, Phase 38 (Guard spike and oracle study), and GUARD-02 and
GUARD-03, Phase 40 (Git-undo guard and oracle read ban). Kept here for its notes.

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

**Promoted:** to v0.2.1 on 2026-12-20 as ORCL-01, Phase 38 (Guard spike and oracle study), and ORCL-02 and
ORCL-03, Phase 40 (Git-undo guard and oracle read ban). Kept here for its notes.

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

**Promoted:** to v0.2.1 on 2026-12-20: SEC-02, SEC-03 and HARN-05 in Phase 39; HARN-01 to HARN-04, UNDO-01 and
UNDO-02 in Phase 41; CASE-01 to CASE-05 in Phase 42; SKL-01 to SKL-05 in Phase 43; its git-undo guard hook in Phase 40,
with 999.8. Kept here for its notes.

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
*Roadmap created: 2026-07-02 | lz-tdd@0.0.1 shipped: 2026-07-04 | lz-tdd@0.0.2 shipped: 2026-07-17 | lz-tdd@0.0.3 roadmap added: 2026-07-18 (Phases 15-20); Phase 21 (applied eval) inserted 2026-07-22. Per-milestone phase detail lives in `.planning/milestones/`. | Milestone label renamed to tddux@0.1.0: 2026-12-08 (Phase 23.2). | tddux@0.1.0 shipped: 2026-12-09. | tddux@0.1.1 shipped: 2026-12-13. | v0.1.2 roadmap added: 2026-12-13 (Phases 29-37; backlog 999.5 promoted). | v0.2.0 shipped: 2026-12-20. | v0.2.1 roadmap added: 2026-12-20 (Phases 38-43).*

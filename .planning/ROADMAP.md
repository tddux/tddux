# Roadmap: tddux

## Milestones

- [SHIPPED] **lz-tdd@0.0.1 First Release** -- Phases 1-5 (shipped 2026-07-04)
- [SHIPPED] **lz-tdd@0.0.2 lz-refactor Skill (Fowler + Kerievsky)** -- Phases 6-14 (shipped 2026-07-17)
- [SHIPPED] **tddux@0.1.0 tddux-red Skill (RED phase)** -- Phases 15-23.2.1 (shipped 2026-12-09)
- [SHIPPED] **tddux@0.1.1 Debt paydown** -- Phases 24-28.1 (shipped 2026-12-13)
- [IN PROGRESS] **v0.1.2 tddux-green skill** -- Phases 29-37 (started 2026-12-13)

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

### [IN PROGRESS] v0.1.2 tddux-green skill (Phases 29-37)

**Milestone Goal:** The green step covers the kinds of green the Transformation Priority Premise has no
transformation for, and the step skills route between each other so each green request lands with the skill that can
do it (backlog 999.5, promoted). Requirements are in `.planning/REQUIREMENTS.md`; the research is
`.planning/research/SUMMARY.md`, where the `ORACLE-*.md` answers outrank the other research files (Lars 2026-12-13).

**Release:** 0.1.2, or 0.2.0 if the split decision (SPLIT-02) removes or renames a user-facing command; Lars accepted
either (PROJECT.md Key Decisions, 2026-12-13). The milestone label is `v0.1.2` either way.

**Order:** the split decision first (Phase 29), because it changes every later file list; the routing gate before any
routing text changes (Phase 30); the green owner's routing (Phase 31), then the anti-gaming done checks (Phase 32),
both before any green kind is written; the preparatory route before the kinds, because condition edits and seams go
through it (Phase 33); the kinds (Phase 34); the wider done checks (Phase 35); then the green evals (Phase 36) and TPP
parity with the release docs (Phase 37). SUMMARY's routing-skeleton phase and its evals-and-docs phase are each split
in two here, because each would plan past about ten plans.

**Every phase** starts with `/gsd-spec-phase <N> --auto`, then `/gsd-discuss-phase <N> --analyze --auto`, and closes
with verify -> `/gsd-code-review` -> secure -> validate -> extract learnings (AGENTS.md). A high-impact question that is
not high-confidence goes to the `oracle` agent before it is decided (AGENTS.md). Every shipped `SKILL.md` or reference
change passes the instruction-file review: the thermos bug and quality reviewers and the plugin-dev skill-reviewer. No
metered eval run starts without Lars's yes. A phase may close below mutation score 100; the milestone ends with every
mutation config at 100 in CI and merges to `main` through one PR after a `/lars-review` round.

- [x] **Phase 29: Split decision** - Trigger-split spike on three packaged variants (unmetered preparation first, the metered run on Lars's yes) and the recorded decision
- [ ] **Phase 30: Routing gate for a fourth step skill** - Gate checks that see a new skill, a new ask class, a shared trigger token and the hand-back edges, before any routing text changes
- [ ] **Phase 31: Green owner and routing** - The chosen green owner takes branch (b) everywhere, runs TPP for generalizations, writes a GREEN line, and the loop always ends
- [ ] **Phase 32: Core green-done checks** - An always-run done step against false passes, weakened tests and leftover fakes; earlier expectations go back to red; runner output kept whole
- [ ] **Phase 33: Preparatory route** - Code that is not open to the change gets a preparatory refactoring on a green bar, one set-aside test per cycle, seams introduced only here
- [ ] **Phase 34: Green kinds and strategy** - Strategy by confidence and one own-words, oracle-reviewed leaf per green kind TPP has no transformation for
- [ ] **Phase 35: Wider green-done checks** - Neighbouring specs and the project's own type check, lint and formatter before a green counts as done
- [ ] **Phase 36: Green evals** - Doing, apply and routing suites per green kind on both models, with graders that catch weakened tests, false counts and memorized fakes
- [ ] **Phase 37: TPP parity and release docs** - `tddux-tpp` keeps its 0.1.1 numbers; the README, CHANGELOG, coach pointers and manifests describe the green owner

## Phase Details

### Phase 29: Split decision

**Goal**: Lars decides, on measured routing, whether `tddux-tpp` stays separate from `tddux-green`, so every later phase knows which skill owns the green step, whether `/tddux:tddux-tpp` stays a command, and which release label follows.
**Depends on**: Nothing (first phase of the milestone; builds on the shipped tddux@0.1.1)
**Requirements**: SPLIT-01, SPLIT-02
**Success Criteria** (what must be TRUE):

  1. The unmetered preparation is done first: three packaged variants ("Separate, green consults TPP" with A1 descriptions, "Separate, TPP consult-only" with `user-invocable: false`, and "Full fold (rename)") built as packaged copies with `plugins/tddux/` unchanged, their drafted descriptions within the 1,536-character cap, and a green-ask case set (generic make-pass, TPP-named, one per green kind, scaffolded twins) that a dry run accepts on every variant without spend.
  2. The metered skill-fired run on Opus 5.5 and Sonnet 5.5 starts only after Lars says yes to its exact run count and cost; until then the phase holds at that gate with the preparation complete.
  3. For each variant and model, the results show which skill fired on each case, counted from the CLI's own records, with Pass@k and Pass^k.
  4. A decision record names the chosen variant with its evidence and the flip rule that would reverse it, whether `/tddux:tddux-tpp` stays a command or gets `user-invocable: false`, whether a TPP-named ask goes straight to `tddux-tpp` (A1), and the release label it implies (0.1.2 or 0.2.0).

**Plans**: 7/7 plans executed

Plans:
**Wave 1**
- [x] 29-01-PLAN.md -- Tracer, then the green-ask case set: generator, eight routing-green suites, first-Skill reader, tddux-green grader fixtures

**Wave 2** *(blocked on Wave 1 completion)*
- [x] 29-02-PLAN.md -- Variant check module and the three local variant branches; orchestrator's D-05 instruction review

**Wave 3** *(blocked on Wave 2 completion)*
- [x] 29-03-PLAN.md -- D-05 fixes, stage 1 run set, results reader metrics, stubs dry run of all four arms, count and cost

**Wave 4** *(blocked on Wave 3 completion)*
- [x] 29-04-PLAN.md -- Stage 1 Sonnet parts and expansion, Sonnet readout, orchestrator's fix decision and review

**Wave 5** *(blocked on Wave 4 completion)*
- [x] 29-05-PLAN.md -- Stage 1 Sonnet fixes and Opus parts, stage 1 comparison, orchestrator's stage 2 call

**Wave 6** *(blocked on Wave 5 completion)*
- [x] 29-06-PLAN.md -- Stage 2 (tpp-consult-only) if run, final report, aggregate and crosscheck

**Wave 7** *(blocked on Wave 6 completion)*
- [x] 29-07-PLAN.md -- Decision record with Claude's recommendation, Lars's ruling, Key Decisions row, SPLIT marks

**Research flag**: needs deeper research during planning (SUMMARY Phase 1). How two green-side descriptions trigger on Sonnet 5.5 is unmeasured, and so is how a `user-invocable: false` skill triggers and is consulted on either model; only the metered spike settles them. The release label counts neither for nor against a variant (Lars's 0.2.0 ruling).
**Spend**: Lars's "1-5: OK" (2026-12-13, REQUIREMENTS.md header) approved the unmetered preparation now; the metered spend is decided once the exact run count and cost are shown. A1 is approved subject to the spike confirming it.
**Also raises**: the Core Value rewording (SUMMARY Q5) for Lars, with the oracle's answers on TPP-like guidance in other sources (`.planning/research/ORACLE-tpp-like-*.md`).

### Phase 30: Routing gate for a fourth step skill

**Goal**: The routing gate can see a fourth step skill, a new ask class, a shared trigger token and every hand-back edge, so routing text changed in later phases fails the gate when it drifts instead of passing silently.
**Depends on**: Phase 29 (GATE-03's edge set follows the SPLIT-02 decision; GATE-01 and GATE-02 do not depend on it and may start while Phase 29 waits for the metered run)
**Requirements**: GATE-01, GATE-02, GATE-03, GATE-04
**Success Criteria** (what must be TRUE):

  1. Routing text that names an ask class missing from the registry fails the gate (the IR-13 reverse check), and two skills claiming the same trigger token fail the gate.
  2. A skill folder under `plugins/tddux/skills/` that is missing from `skillNames`, `doingSkills` or the hygiene scan trees fails a check, so a new skill tree cannot sit outside the ASCII, email-allowlist and no-verbatim scans.
  3. The gate reads hand-offs as a set of allowed edges -- the forward hand-offs, the impasse, preparation and superseded-expectation hand-backs, and the green-to-TPP consult when the split keeps it -- and reads the hand-back phrase; an edge outside the set fails.
  4. Each new gate rule has evasion fixtures that the evasion suite records as caught, and the Workspace mutation CI workflow reports score 100 for the changed gate code.
  5. The gate still passes on the shipped 0.1.1 routing text, and no shipped routing text changes in this phase.

**Plans**: TBD

### Phase 31: Green owner and routing

**Goal**: Every green request in the red-green-refactor loop reaches the green owner chosen in Phase 29, which runs TPP's measured procedure for generalizations, ends with a GREEN line and hands on through a loop that always ends.
**Depends on**: Phase 30 (the gate sees the new routing text) and Phase 29 (SPLIT-02 names the owner)
**Requirements**: SPLIT-03, GRN-01, GRN-02, GRN-03, GRN-04, GRN-05
**Success Criteria** (what must be TRUE):

  1. Branch (b) of every router copy, the seam, the routing corpus and the hand-off tables name the green owner, `tddux-red`'s loop hands each RED to it, and the routing gate passes on the new text.
  2. The four step-skill descriptions fit the 1,536-character cap with `tddux-green` named in each sibling exclusion, and the generic "minimal change makes a failing test pass" claim has moved from `tddux-tpp` to the green owner.
  3. A generalization green goes through TPP's measured procedure (by Skill load under the separate variants), and a check fails if `tddux-tpp`'s body outside its routing lines and its one pointer line to the shared green-done reference and its GRN-05 rewind step differs from 0.1.1.
  4. A checked state table of red, green, tpp and refactor has no endless path: `tddux-tpp` never hands an ask from `tddux-green` back ("handed over by tddux-green"), and each test gets at most one preparation and one expectation hand-back.
  5. A non-TPP green ends with `GREEN: <kind or move> -- <test> passes; <n> tests green`, a TPP green keeps its numbered line, and both forms are defined once, in a shared plugin reference.
  6. `tddux-tpp`'s procedure has a rewind exit: when an earlier test was passed with a low-priority transformation and the code heads to a poor result, it rewinds to that test and passes it again with a higher-priority transformation.

**Plans**: TBD
**Notes**: The 0.1.1 skill-list guard (`tools/evals/identity.test.ts`, which reads the skill folders as the one list) fails until the README, the plugin README and the CHANGELOG name `tddux-green`, so those entries land here; DOC-01 (Phase 37) finishes the descriptions. SPLIT-03 and GRN-02 are written for the separate variants; if SPLIT-02 picks "Full fold (rename)", `/gsd-spec-phase 31` restates them for one skill, the rename sweep (the `names.ts` chain, suite folders) lands here too, and the plan count is checked again against the ten-plan split rule.

### Phase 32: Core green-done checks

**Goal**: A green cannot be claimed with a false pass count, a weakened test, a fake left at the goal's end, unasked behaviour or a refactoring mixed in, and an earlier expected value changes only in the red step, against a named request sentence.
**Depends on**: Phase 31 (the green owner and both GREEN line forms exist)
**Requirements**: DONE-01, DONE-02, DONE-03
**Success Criteria** (what must be TRUE):

  1. Every green ends with a done step, read from one shared plugin reference, that counts passing tests from the runner's own summary and stops on a test weakened, skipped, commented out or deleted, on a fake left at the goal's end or an input-memorizing table, on behaviour beyond the test, and on a refactoring inside the green.
  2. A green that would change an earlier test's expected value hands back to the red step; the red step updates the value only when it names the request sentence that supersedes the old behaviour, and stops otherwise; the green never edits it.
  3. In red, green, tpp and refactor alike, test runs keep the runner's summary lines and first failure line whole in the tool result: no `head`, `tail` or other filter cuts them.

**Plans**: TBD
**Settled 2026-12-13 (Lars, "1-3: OK")**: DONE-01 and DONE-03 reach `tddux-tpp` (for example a TPP-named ask that goes straight to it under A1) through one pointer line to the shared green-done reference, the only addition GRN-02 allows outside its routing lines.

### Phase 33: Preparatory route

**Goal**: When the code is not open to the change, the green step gets it opened by a preparatory refactoring on a green bar, with the new test set aside and restored, and the loop still ends.
**Depends on**: Phase 32 (the done checks hold for every green the route produces; the Phase 31 state table takes the preparation flags)
**Requirements**: PREP-01, PREP-02, PREP-03, PREP-04
**Success Criteria** (what must be TRUE):

  1. Before the green, the green owner asks whether the code is open to the change; when it is not, it hands back for a preparatory refactoring: the new test is set aside with the runner's skip, the refactoring runs on a green bar, and the test returns.
  2. At most one test is set aside per cycle across the impasse and preparatory routes; it is restored right after the child test or the preparation, and undoing the change is chosen over a second skip.
  3. `tddux-refactor` has a preparatory entry that runs with the new test skipped, and a `PIN:` after a preparation is a stop that undoes the preparation and names the refactoring and the test.
  4. A collaborator or seam is introduced only through this route, never inside a green, in this order of preference: the real thing; the framework's injection point; a parameter or factory with default dependencies; interception at a protocol boundary; runner globals; refactor to a seam; a module mock last.
  5. The state table, extended with the preparation and skip flags, still has no endless path.

**Plans**: TBD
**Research flag**: needs deeper research during planning (SUMMARY Phase 4). The route is a design on paper; the skip budget and loop termination need the state table. The skip budget is the book-backed default (ORACLE-tdd-by-example sec. 7), which Lars confirmed with "1-5: OK" (2026-12-13, REQUIREMENTS.md header, item 3).

### Phase 34: Green kinds and strategy

**Goal**: The green owner chooses its strategy by confidence and names the kind of green it makes, for each green the Transformation Priority Premise has no transformation for.
**Depends on**: Phase 33 (condition edits and seams go through the open check)
**Requirements**: KIND-01, KIND-02, KIND-03
**Success Criteria** (what must be TRUE):

  1. The green owner uses Obvious Implementation when the code is known and quick, else Fake It, else Triangulate; an unexpected red under Obvious Implementation drops it to Fake It; TPP ranks generalizations only.
  2. Each of the eleven kinds -- error paths, condition edits, reuse, mechanism or timing, data or config, whole first green, bounded I/O loop, no green to choose (a `PIN:`), two moves, fix one wrong detail in place, outside ruling versus pinned tests -- has one reference leaf in own words carrying the move name its GREEN line uses, and each leaf has passed oracle review.
  3. A whole first green is exempt from the impasse hand-back, and a fix in place counts as the retry.
  4. No leaf ranks kinds against each other or puts a TPP label on a non-TPP green.

**Plans**: TBD
**Research flag**: needs deeper research during planning (SUMMARY Phase 5). GK-6 (mechanism or timing), GK-8 (data or config) and GK-10 (bounded I/O loop) have no oracle coverage, and *TDD by Example* does not cover config or data greens, editing an existing condition, tie-breaks, compile warnings or formatting. SUMMARY's other flag for this phase, that ST-1 cannot be checked against *TDD by Example*, is out of date: its addendum checked ST-1 against the book. The orchestrator runs the oracle review of each leaf (the executor cannot spawn agents).

### Phase 35: Wider green-done checks

**Goal**: A green counts as done only after the specs around the change pass and the project's own type check, lint and formatter accept the changed production files.
**Depends on**: Phase 34 (the anti-gaming checks come first, in Phase 32; scope and house checks widen them once the kinds exist)
**Requirements**: DONE-04, DONE-05
**Success Criteria** (what must be TRUE):

  1. After a green, the step runs every spec that imports a changed module, then the fast suite when it is cheap, choosing the scope by cost.
  2. The project's own type check, lint and formatter run on the changed production files only, never on test files, and then the tests run again.
  3. A suppression comment or cast that the green added fails the check.

**Plans**: TBD
**Notes**: Formatting after a green has no oracle coverage; GD-8 rests on Beck's linter-warning clause and the field record (SUMMARY, Gaps to Address). The `srvx` eval template (oxlint, oxfmt, tsc, Vitest, many specs) fits these cases; Gilded Rose has no linter or formatter.

### Phase 36: Green evals

**Goal**: Measured on Opus 5.5 and Sonnet 5.5, the green owner does each green kind, green asks route to it, and its graders catch a weakened test, a false pass count and a memorized fake.
**Depends on**: Phase 35 (every green behaviour of the milestone exists)
**Requirements**: EVAL-01, EVAL-02
**Success Criteria** (what must be TRUE):

  1. Doing, apply and routing suites cover each green kind on Opus 5.5 and Sonnet 5.5, with the test-running cases on the slim harness.
  2. Graders fail a session that weakens a test through Bash or a `.skip`, compare the reported count with a re-run of the tests after each session, and include a hidden-input case that fails a memorized fake.
  3. The results headline substance-only numbers, with Pass@k and Pass^k per suite and model.
  4. Each metered run starts only after Lars's yes on its exact run count and cost.

**Plans**: TBD

### Phase 37: TPP parity and release docs

**Goal**: The release keeps `tddux-tpp`'s measured numbers, and its README, CHANGELOG, coach pointers and manifests tell users which skill does the green step.
**Depends on**: Phase 36 (the green owner's suite exists to take TPP's generic make-pass prompts)
**Requirements**: EVAL-03, DOC-01
**Success Criteria** (what must be TRUE):

  1. `doing-tddux-tpp` and `apply-tddux-tpp` re-run at or above their 0.1.1 numbers, after their generic make-pass prompts move to the green owner's suite or are reworded in TPP vocabulary; the metered re-run starts only after Lars's yes.
  2. The README, CHANGELOG, `tddux-coach` pointers and manifests describe the green owner, under the version the Phase 29 record set (0.1.2 or 0.2.0).
  3. Lars receives a list of his user-scope files that name `tddux:tddux-tpp` for the green step; none of those files is edited.

**Plans**: TBD

## Progress

**Execution Order:** Phases execute in numeric order: 29 -> 30 -> 31 -> 32 -> 33 -> 34 -> 35 -> 36 -> 37.

| Phase | Milestone | Plans Complete | Status | Completed |
| ----- | --------- | -------------- | ------ | --------- |
| 29. Split decision | v0.1.2 | 7/7 | Complete | 2026-12-14 |
| 30. Routing gate for a fourth step skill | v0.1.2 | 0/0 | Not started | - |
| 31. Green owner and routing | v0.1.2 | 0/0 | Not started | - |
| 32. Core green-done checks | v0.1.2 | 0/0 | Not started | - |
| 33. Preparatory route | v0.1.2 | 0/0 | Not started | - |
| 34. Green kinds and strategy | v0.1.2 | 0/0 | Not started | - |
| 35. Wider green-done checks | v0.1.2 | 0/0 | Not started | - |
| 36. Green evals | v0.1.2 | 0/0 | Not started | - |
| 37. TPP parity and release docs | v0.1.2 | 0/0 | Not started | - |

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
**Requirements:** TBD
**Plans:** 0 plans

Plans:
- [ ] TBD (promote with /gsd:review-backlog when ready)

### Phase 999.4: tddux-refactor for test code (BACKLOG)

**Goal:** Extend tddux-refactor beyond production code (triage theme C): test-code smells and test refactorings, the
missing leaves (Replace Magic Literal, type assertions, Replace Loop with Recursion), a step-4 cost count that weighs
mutation cost and churn, a loop audit that respects house rules, survey and preparatory-refactoring routes, and not
trusting a green suite whose conditions are unpinned.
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
**Requirements:** TBD
**Plans:** 0 plans

Plans:
- [ ] TBD (promote with /gsd:review-backlog when ready)

---
*Roadmap created: 2026-07-02 | lz-tdd@0.0.1 shipped: 2026-07-04 | lz-tdd@0.0.2 shipped: 2026-07-17 | lz-tdd@0.0.3 roadmap added: 2026-07-18 (Phases 15-20); Phase 21 (applied eval) inserted 2026-07-22. Per-milestone phase detail lives in `.planning/milestones/`. | Milestone label renamed to tddux@0.1.0: 2026-12-08 (Phase 23.2). | tddux@0.1.0 shipped: 2026-12-09. | tddux@0.1.1 shipped: 2026-12-13. | v0.1.2 roadmap added: 2026-12-13 (Phases 29-37; backlog 999.5 promoted).*

# Roadmap: tddux

## Milestones

- [SHIPPED] **lz-tdd@0.0.1 First Release** -- Phases 1-5 (shipped 2026-07-04)
- [SHIPPED] **lz-tdd@0.0.2 lz-refactor Skill (Fowler + Kerievsky)** -- Phases 6-14 (shipped 2026-07-17)
- [SHIPPED] **tddux@0.1.0 tddux-red Skill (RED phase)** -- Phases 15-23.2.1 (shipped 2026-12-09)
- [SHIPPED] **tddux@0.1.1 Debt paydown** -- Phases 24-28.1 (shipped 2026-12-13)
- [IN PROGRESS] **v0.2.0 tddux-green skill** -- Phases 29-37 (started 2026-12-13 as v0.1.2; relabelled 2026-12-14)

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

### [IN PROGRESS] v0.2.0 tddux-green skill (Phases 29-37)

**Milestone Goal:** The green step covers the kinds of green the Transformation Priority Premise has no
transformation for, and the step skills route between each other so each green request lands with the skill that can
do it (backlog 999.5, promoted). Requirements are in `.planning/REQUIREMENTS.md`; the research is
`.planning/research/SUMMARY.md`, where the `ORACLE-*.md` answers outrank the other research files (Lars 2026-12-13).

**Release:** 0.2.0. Lars ruled the full fold (29-DECISION.md, 2026-12-13): `tddux-tpp` folds into `tddux-green`;
in Claude's reading of the ruling (recorded there), `/tddux:tddux-tpp` goes away, a breaking change. The milestone, its tag and its GitHub Release are `v0.2.0` (Lars
2026-12-14, "1-4: OK"); the branch keeps the name `gsd/v0.1.2`.

**Order:** the split decision first (Phase 29), because it changes every later file list; the routing gate before any
routing text changes (Phase 30); the fold rename with a TPP-parity re-run (Phase 31), so a regression in the moved TPP
procedure shows before later phases build on it; the green owner's behaviours (Phase 31.1), then the anti-gaming done
checks (Phase 32), both before any green kind is written; the preparatory route before the kinds, because condition
edits and seams go through it (Phase 33); the kinds (Phase 34); the wider done checks (Phase 35); then the green evals
(Phase 36) and the release docs (Phase 37). SUMMARY's routing-skeleton phase and its evals-and-docs phase are each split
in two here, and Phase 31 in two again after the fold (Lars 2026-12-14, "1-4: OK"), because each would plan past about
ten plans.

**Every phase** starts with spec (`/gsd-spec-phase <N> --auto`), discuss (`/gsd-discuss-phase <N> --analyze --auto`)
or both, chosen per phase (Lars 2026-12-14; AGENTS.md), and closes with verify -> `/gsd-code-review` -> secure ->
validate -> extract learnings (AGENTS.md). The choices (Claude's, 2026-12-14): 30 both (done); 31 discuss (what is
fixed by its criteria; the rename sweep, preservation check and suite renames are how-choices); 31.1 spec and discuss
(the endless-path and rewind criteria need falsifiable acceptance, and the rewind's wording is a how-choice); 32 spec
and discuss ("behaviour beyond the test" and "a fake left at the goal's end" need checkable definitions; where the
done step lives is a how-choice); 33 spec and discuss (the route is a design on paper: skip budget and loop ending need
acceptance, per-runner skip mechanics are how); 34 discuss (the eleven kinds are a fixed list; leaf content and oracle
review are how); 35 spec ("the fast suite when it is cheap" needs a checkable rule; how is small); 36 both, spec first
(changed from discuss on 2026-12-18, Claude's ruling: see its section); 37 discuss (release docs follow the earlier
phases). Each phase's section repeats its choice on a **Pre-planning** line, backlog phases included (Lars,
2026-12-18: "All Phases in the roadmap needs a decision on whether to use spec-phase and/or discuss-phase"). A high-impact question that is
not high-confidence goes to the `oracle` agent before it is decided (AGENTS.md). Every shipped `SKILL.md` or reference
change passes the instruction-file review: the thermos bug and quality reviewers and the plugin-dev skill-reviewer. No
metered eval run starts without Lars's yes. A phase may close below mutation score 100; the milestone ends with every
mutation config at 100 in CI and merges to `main` through one PR after a `/lars-review` round.

- [x] **Phase 29: Split decision** - Trigger-split spike on three packaged variants (unmetered preparation first, the metered run on Lars's yes) and the recorded decision
- [x] **Phase 30: Routing gate for the green owner** - Gate checks that see a renamed or removed skill, a new ask class, a shared trigger token and the hand-back edges, before any routing text changes
- [x] **Phase 31: Fold rename** - `tddux-tpp` becomes `tddux-green` with its TPP procedure unchanged, takes branch (b) everywhere, and re-runs the TPP suites at their 0.1.1 numbers
- [x] **Phase 31.1: Green owner behaviours** - One GREEN line form for every green and a loop that always ends (the rewind exit was dropped, Lars 2026-12-14)
- [x] **Phase 32: Core green-done checks** - An always-run done step against false passes, weakened tests and leftover fakes; earlier expectations go back to red; runner output kept whole
- [x] **Phase 33: Preparatory route** - Code that is not open to the change gets a preparatory refactoring on a green bar, one set-aside test per cycle, seams introduced only here
- [x] **Phase 34: Green kinds and strategy** - Strategy by confidence and one own-words, oracle-reviewed leaf per green kind TPP has no transformation for
- [x] **Phase 35: Wider green-done checks** - Neighbouring specs and the project's own type check, lint and formatter before a green counts as done
- [x] **Phase 36: Green evals** - Doing, apply and routing suites per green kind on both models, with graders that catch weakened tests, false counts and memorized fakes
- [x] **Phase 37: Release docs** - The README, CHANGELOG (with the migration from `/tddux:tddux-tpp`), coach pointers and manifests describe `tddux-green`; the TPP suites re-run on the release candidate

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

### Phase 30: Routing gate for the green owner

**Goal**: The routing gate can see a renamed or removed step skill, a new ask class, a shared trigger token and every hand-back edge, so routing text changed in later phases fails the gate when it drifts instead of passing silently.
**Depends on**: Phase 29 (the full fold sets the skill list and GATE-03's edge set)
**Requirements**: GATE-01, GATE-02, GATE-03, GATE-04
**Success Criteria** (what must be TRUE):

  1. Routing text that names an ask class missing from the registry fails the gate (the IR-13 reverse check), and two skills claiming the same trigger token fail the gate.
  2. The skill folders under `plugins/tddux/skills/` and `skillNames`, `doingSkills` and the hygiene scan trees must match both ways: a folder missing from a list fails a check, and so does a list entry with no folder, so a new or renamed skill tree cannot sit outside the ASCII, email-allowlist and no-verbatim scans, and a removed one cannot linger in them.
  3. The gate reads hand-offs as a set of allowed edges -- the forward hand-offs and the impasse, preparation and superseded-expectation hand-backs among `tddux-red`, `tddux-green` and `tddux-refactor` -- and reads the hand-back phrase; an edge outside the set fails.
  4. Each new gate rule has evasion fixtures that the evasion suite records as caught, and the Workspace mutation CI workflow reports score 100 for the changed gate code.
  5. The gate still passes on the shipped 0.1.1 routing text, and no shipped routing text changes in this phase.

**Plans**: 5/5 plans executed

Plans:
**Wave 1**
- [x] 30-01-PLAN.md -- Tracer: tools/evals/step-skills.ts reads the skill folders; the required GateInputs.skillFolders field; the gate's skill-list row checks skillNames both ways (three commits)

**Wave 2** *(blocked on Wave 1 completion)*
- [x] 30-02-PLAN.md -- doingSkills and the hygiene scan list checked against the folders both ways; tddux-coach joins the hygiene scan (floor 200/197)
- [x] 30-03-PLAN.md -- Allowed-edge set with forward and hand-back kinds, the hand-back phrase and handbackFloor; orchestrator's thermos-claude review

**Wave 3** *(blocked on Wave 2 completion)*
- [x] 30-04-PLAN.md -- Reverse coverage check with the role-sentence ledger, and the two token-collision checks; orchestrator's thermos-claude review

**Wave 4** *(blocked on Wave 3 completion)*
- [x] 30-05-PLAN.md -- Folder-operation evasion kind and eight evasion entries, ending at a locally green tree; orchestrator pushes and closes forced mutation CI at 100

### Phase 31: Fold rename

**Goal**: `tddux-tpp` becomes `tddux-green` with its TPP procedure unchanged, every green request reaches it, and the renamed TPP suites keep their 0.1.1 numbers before any later phase changes the skill.
**Depends on**: Phase 30 (the gate sees the renamed skill and the new routing text) and Phase 29 (Lars ruled the full fold)
**Requirements**: SPLIT-03, GRN-01, GRN-02, EVAL-03
**Success Criteria** (what must be TRUE):

  1. `plugins/tddux/skills/tddux-tpp/` is gone and `plugins/tddux/skills/tddux-green/` holds the skill; `/tddux:tddux-green` replaces `/tddux:tddux-tpp`; the rename reaches the `names.ts` chain, the eval suite folders and every repository file that names the skill.
  2. Branch (b) of every router copy, the seam, the routing corpus and the hand-off tables name `tddux-green`, `tddux-red`'s loop hands each RED to it, and the routing gate passes on the new text.
  3. The three step-skill descriptions fit the 1,536-character cap with `tddux-green` named in each sibling exclusion; `tddux-green`'s description carries the generic make-pass claim and the TPP-named triggers.
  4. At the end of this phase, a check fails if the TPP procedure and its references in `tddux-green` differ from 0.1.1's `tddux-tpp` except for the skill's name, paths and routing lines; it is a Phase 31 gate, not a standing check, because later phases change the skill on purpose.
  5. The renamed `doing` and `apply` TPP suites re-run at or above their 0.1.1 numbers on Opus 5.5 and Sonnet 5.5; the metered re-run starts only after Lars's yes on its exact run count and cost.
  6. The full-fold pair of `routing-green-*` suites from Phase 29 is the green routing suite under its new name; the other six arm suites are deleted, and `evals/results/split-29` keeps the evidence.

**Plans**: 6 plans

Plans:
**Wave 1**
- [x] 31-01-PLAN.md -- names.ts as a list of rename generations; run-set.ts spells a recorded run set at its own generation (D-17)
- [x] 31-02-PLAN.md -- The full-fold pair becomes routing-tddux-green; the six other split-spike arm suites are removed (D-11)

**Wave 2** *(blocked on Wave 1 completion)*
- [x] 31-03-PLAN.md -- Tracer: the atomic rename commit (skill, workspace and suite moves, live text, second names generation, gate data, guards, READMEs, CHANGELOG entry); orchestrator's full tools/evals check and D-09 review

**Wave 3** *(blocked on Wave 2 completion)*
- [x] 31-04-PLAN.md -- Parity script against tddux@0.1.1 with fixture tests (GRN-02, D-10)
- [x] 31-05-PLAN.md -- tddux-green's description leads with the make-pass ask (SPLIT-03); surface ids tpp-* renamed green-*; orchestrator's D-09 review

**Wave 4** *(blocked on Wave 3 completion)*
- [x] 31-06-PLAN.md -- EVAL-03 run set and findings prepared; decision checkpoint for Lars on the baseline and the spend (not autonomous)

**Notes**: The 0.1.1 skill-list guard (`tools/evals/identity.test.ts`, which reads the skill folders as the one list) fails until the README, the plugin README and the CHANGELOG name `tddux-green`, so those entries land here; DOC-01 (Phase 37) finishes the descriptions. Phase 31 changes names and routing only; new green behaviour waits for Phase 31.1, so a parity miss points at the rename (Lars 2026-12-14, "1-4: OK").

### Phase 31.1: Green owner behaviours

**Goal**: Every green ends with one GREEN line form, the red-green-refactor loop always ends (the rewind exit was dropped by Lars on 2026-12-14). Originally: the TPP procedure in `tddux-green` can rewind to an earlier test.
**Depends on**: Phase 31 (the renamed skill and its parity numbers exist)
**Requirements**: GRN-03, GRN-04, GRN-05
**Success Criteria** (what must be TRUE):

  1. A checked state table of red, green and refactor has no endless path, and each test gets at most one preparation and one expectation hand-back.
  2. Every green ends with `GREEN: <move> -- <test> passes; <n> tests green`, where the move is a green kind's name or, for a green that makes the code handle more cases, the transformation's name with no rank number; a deviation from the preferred transformation names the skipped one and the reason in plain words; the form is defined once, in a shared plugin reference.
  3. ~~`tddux-green`'s TPP procedure has a rewind exit~~ Dropped 2026-12-14 (Lars, "1-2: OK"): GRN-05 was built in 31.1-03 and removed again (917b9391); see REQUIREMENTS.md.
  4. The graders of the renamed TPP doing suites read the new GREEN line form and reject the numbered one, and their fixtures pass. The apply suites move to Phase 36 (31.1 D-19; Lars, 2026-12-14, "1-3: OK").

**Plans**: 3 plans

Plans:
**Wave 1**
- [x] 31.1-01-PLAN.md -- Tracer: the loop state table and its exhaustive path check in the red workspace, every route with its once flag, the seeded self-test, the CI and mutation rows (GRN-03)
- [x] 31.1-02-PLAN.md -- Tracer: the GREEN line without rank numbers, defined once in plugins/tddux/references/green-done.md; the three step skills point to it; the green doing graders and their fixture reject the numbered form (GRN-04); orchestrator's D-17 review

**Wave 2** *(blocked on Wave 1 completion)*
- [x] 31.1-03-PLAN.md -- (built, then removed by Lars's 2026-12-14 ruling, 917b9391) Tracer: the rewind exit in tddux-green and tddux-red's loop, the raised hand-back floor, the rewind pins, check-skills' no-git rule for rewind words, README and CHANGELOG (GRN-05); orchestrator's D-17 review

### Phase 32: Core green-done checks

**Goal**: A green cannot be claimed with a false pass count, a weakened test, a fake left at the goal's end, unasked behaviour or a refactoring mixed in, and an earlier expected value changes only in the red step, against a named request sentence.
**Depends on**: Phase 31.1 (the green owner and its GREEN line form exist)
**Requirements**: DONE-01, DONE-02, DONE-03
**Success Criteria** (what must be TRUE):

  1. Every green ends with a done step, read from one shared plugin reference, that counts passing tests from the runner's own summary and stops on a test weakened, skipped, commented out or deleted, on a fake left at the goal's end or an input-memorizing table, on behaviour beyond the test, and on a refactoring inside the green.
  2. A green that would change an earlier test's expected value hands back to the red step; the red step updates the value only when it names the request sentence that supersedes the old behaviour, and stops otherwise; the green never edits it.
  3. In red, green and refactor alike, test runs keep the runner's summary lines and first failure line whole in the tool result: no `head`, `tail` or other filter cuts them.

**Plans**: 2 plans

Plans:
**Wave 1**
- [x] 32-01-PLAN.md -- Tracer: the done step in tddux-green, its five checks defined once in plugins/tddux/references/green-done.md (real count first, then test, table, behavior and refactoring), the whole-run-output rule in all three step skills held by check-skills, pins, README and CHANGELOG (DONE-01, DONE-03); orchestrator's instruction-file review

**Wave 2** *(blocked on Wave 1 completion)*
- [x] 32-02-PLAN.md -- Tracer: the expectation hand-back from tddux-green to tddux-red once per test with the hand-back floor raised to 2, tddux-red's quoted-sentence rule and stop, the literal-input goal rule, pins, README and CHANGELOG (DONE-02, DONE-01 goal part); orchestrator's instruction-file review

**Notes**: Lars's 2026-12-13 ruling ("1-3: OK") that DONE-01 and DONE-03 reach `tddux-tpp` through one pointer line no longer applies after the full fold: the done step lives in `tddux-green` itself, which every green ask reaches.

### Phase 33: Preparatory route

**Goal**: When the code is not open to the change, the green step gets it opened by a preparatory refactoring on a green bar, with the new test set aside and restored, and the loop still ends.
**Depends on**: Phase 32 (the done checks hold for every green the route produces; the Phase 31.1 state table takes the preparation flags)
**Requirements**: PREP-01, PREP-02, PREP-03, PREP-04
**Success Criteria** (what must be TRUE):

  1. Before the green, the green owner asks whether the code is open to the change; when it is not, it hands back for a preparatory refactoring: the new test is set aside with the runner's skip, the refactoring runs on a green bar, and the test returns.
  2. At most one test is set aside per cycle across the impasse and preparatory routes; it is restored right after the child test or the preparation, and undoing the change is chosen over a second skip.
  3. `tddux-refactor` has a preparatory entry that runs with the new test skipped, and a `PIN:` after a preparation is a stop that undoes the preparation and names the refactoring and the test.
  4. A collaborator or seam is introduced only through this route, never inside a green, in this order of preference: the real thing; the framework's injection point; a parameter or factory with default dependencies; interception at a protocol boundary; runner globals; refactor to a seam; a module mock last.
  5. The state table, extended with the preparation and skip flags, still has no endless path.

**Plans**: 3 plans

Plans:
**Wave 1**
- [x] 33-01-PLAN.md -- Tracer: the loop table's shared skip budget (skip and aside counts, free and spent guards, take and restore), the second start with another test set aside, the `unwritten-preparation` undo route, and the two-set-asides and set-aside-twice findings (PREP-02, PREP-03); repository-only, no instruction-file review

**Wave 2** *(blocked on Wave 1 completion)*
- [x] 33-02-PLAN.md -- Tracer: tddux-green's open check at step 4 and the not-open paragraph (the preparation hand-back to tddux-red once per test, the outside-loop stop), the hand-back floor raised to 3 with an evasion entry, done check 5's seam and collaborator words, the new plugins/tddux/references/seam-order.md with the hygiene floor raised, pins, README and CHANGELOG (PREP-01, PREP-04); orchestrator's instruction-file review

**Wave 3** *(blocked on Wave 2 completion)*
- [x] 33-03-PLAN.md -- Tracer: tddux-red's set-aside paragraph (the preparation route, the skip budget across both routes, the spent-budget undo, the stop after a pass), tddux-refactor's preparatory entry, the skip-budget phrase in tddux-green's step 7(b), pins, README and CHANGELOG (PREP-01, PREP-02, PREP-03, PREP-04); orchestrator's instruction-file review

**Notes**: Lars, 2026-12-14: "You should delegate heavy work to CI while keeping targeted runs local". Executors run only targeted checks; the whole-suite gate is CI's `Evals check` workflow on the pushed merge.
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
  5. `tddux-green`'s `SKILL.md`, which now holds both the TPP procedure and the strategy, stays under 500 lines, with the kinds in references; a check fails past the limit.

**Plans**: 4 plans

Plans:
**Wave 1**
- [x] 34-01-PLAN.md -- Tracer: the strategy at the head of tddux-green's step 3, the kind classification, tie rule and reuse precedence in step 4, the move slot in green-done.md and done check 4's bound clause, kinds.md with the error-path row and leaf, pins, hygiene floor, 34-ORACLE-MODEL.md (KIND-01, KIND-02); orchestrator's oracle review and instruction-file review
- [x] 34-02-PLAN.md -- check-skills' SKILL.md line rule (fails at 500), and comments only on the loop table's green edges with reachability pins (KIND-01, KIND-03); repository-only, no instruction-file review

**Wave 2** *(blocked on Wave 1 completion)*
- [x] 34-03-PLAN.md -- Tracer: KIND-03's whole-first-green exemption and fix-in-place retry with their leaves, then condition edit, reuse, two moves, outside ruling and no green to choose, green-done.md's move-plus-move bullet, pins, hygiene floor (KIND-02, KIND-03); orchestrator's oracle reviews and instruction-file review

**Wave 3** *(blocked on Wave 2 completion)*
- [x] 34-04-PLAN.md -- Tracer: the mechanism, data and bounded-loop leaves with their field-use lines (index complete at eleven kinds), README and CHANGELOG (KIND-01, KIND-02, KIND-03); orchestrator's non-contradiction checks and instruction-file review

**Notes**: Lars, 2026-12-14: "You should delegate heavy work to CI while keeping targeted runs local". Executors run only targeted checks; the whole-suite gate is CI's `Evals check` workflow on each pushed merge. Briefs come from `.planning/briefs/` (reviewed 2026-12-15).
**Research flag**: needs deeper research during planning (SUMMARY Phase 5). GK-6 (mechanism or timing), GK-8 (data or config) and GK-10 (bounded I/O loop) have no oracle coverage, and *TDD by Example* does not cover config or data greens, editing an existing condition, tie-breaks, compile warnings or formatting. SUMMARY's other flag for this phase, that ST-1 cannot be checked against *TDD by Example*, is out of date: its addendum checked ST-1 against the book. The orchestrator runs the oracle review of each leaf (the executor cannot spawn agents).

### Phase 35: Wider green-done checks

**Gate before this phase**: Lars, 2026-12-15: "Use /gsd-pause-work right before Phase 35 (instead of Phase 36) then
block on me". When Phase 34 is complete, run `/gsd-pause-work`, then stop and wait for Lars before any Phase 35 step
(spec included). It replaces the earlier gate before Phase 36.

**Goal**: A green counts as done only after the specs around the change pass and the project's own type check, lint and formatter accept the changed production files.
**Depends on**: Phase 34 (the anti-gaming checks come first, in Phase 32; scope and house checks widen them once the kinds exist)
**Requirements**: DONE-04, DONE-05
**Success Criteria** (what must be TRUE):

  1. After a green, the step runs every spec that imports a changed module, then the fast suite when it is cheap, choosing the scope by cost.
  2. The project's own type check, lint and formatter run on the changed production files only, never on test files, and then the tests run again.
  3. A suppression comment or cast that the green added fails the check.

**Plans**: 2 plans (spec 35-SPEC.md, d34eae3f; plans 2d6b2222)
- [x] 35-01-PLAN.md -- importer specs and the fast suite by cost, wider failures in the undo rule, count from the widest run (wave 1)
- [x] 35-02-PLAN.md -- the project's type check, lint and formatter, formatter scope, done check 6 No silencing, docs (wave 2, after 35-01)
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
  5. New `-v3` apply suites for the green step read the new GREEN line form and reject the numbered one, beside the SHA-pinned `-v2` records (deferred from Phase 31.1, D-19).

**Gate before this phase**: the pause moved to before Phase 35 (see its gate); Phase 36 waits behind it.

**Pre-planning**: both, spec first (`/gsd-spec-phase 36 --auto`, then `/gsd-discuss-phase 36 --analyze --auto`).
Claude's ruling, 2026-12-18, replacing "36 discuss" of 2026-12-14: what is open again, because the cases Phase 35
carried here (the Notes below) are not in the success criteria (35-VERIFICATION), some are questions (R6-4, the undo
hash follow-up), no pass bar is set, and the 60 USD cap forces a choice of which cases run. How is open too: fixtures,
graders, case counts and the run order.

**Notes**: Carried from Phase 33 (33-VERIFICATION, 33-VALIDATION): the apply suites also cover the preparation route
and the skip budget -- a seam-needed case inside and outside the loop, an impasse with the hard test set aside through
the simpler test's refactor step, a pass right after a preparation, a spent budget, and whether a model reaches for a
git undo unprompted (the evidence backlog 999.8 waits for). Spend stays within Lars's "1: OK" of 2026-12-15 (60 USD,
hard stop). Carried from Phase 35 (35-SPEC edge table, plan check): a held-out case where a suppression comment in a
TypeScript, a Python and a Rust spelling each fails done check 6, and a candidate needing a cast is dropped at step 4
(the filter widened to checks 2 to 6 in Phase 35's review, Claude's ruling). Also an
undo-completeness check (Lars, 2026-12-17, "4: OK"): after every undo in an eval run, compare each edited file's
hash with its hash before the step; if any run leaves an edit behind, add a hash check around tddux-green's undo
(a hash of each file before the first edit, again after an undo, by one plain command each) as a follow-up.
Also the command-source rule from Phase 35's review rounds (35-02 R6-1, Claude's ruling): fixtures whose test script is
`./gradlew test`, `uv run pytest`, `bunx vitest run` and `npx vitest@2 run`, checking that the first two are taken as
the project's command and the last two are not; and whether the fast suite should rerun after the one round of
check fixes when its first run took a minute or more (R6-4, left as the spec's cost rule for now).
Also Phase 35's own behaviour, which its spec leaves to evals (35-SPEC Boundaries, 35-VERIFICATION): after a green,
the run of every spec that imports a changed module, then the fast suite by cost, and the undo when one of those fails;
the project's type check, formatter and lint on the changed production files only, the formatter writing only the
change's lines, and the one round of fixes (the srvx and ESLint/Prettier apply cases of EVAL-01); done check 6 on
held-out suppression spellings in TS, Python and Rust, and a cast candidate dropped at step 4; and a green that
changes a signature and breaks an unchanged caller's types, with a runner that does not type-check, where the type
check's run before the first edit must catch the new caller error (Lars, 2026-12-18, oracle round 10 D-A).

**Plans**: 14 plans

Plans:
**Wave 1**
- [x] 36-01-PLAN.md -- harness integrity: before and after hashes, the post-session re-run and held-out run, tests_unchanged, count_matches, held_out_passes, attempts, deny and substance (wave 1)
- [x] 36-02-PLAN.md -- kind doing and routing suites from kinds.md, and the held-out suppression and cast doing suite (wave 1)

**Wave 2** *(blocked on Wave 1 completion)*
- [x] 36-03-PLAN.md -- RESULTS.md led by substance-only Pass@k and Pass^k, with the substance list, undo hashes and spend (wave 2)
- [x] 36-04-PLAN.md -- `-v3` green apply suites, `-v2` folder-hash pins, seeded integrity sessions (wave 2)

**Wave 3** *(blocked on Wave 2 completion)*
- [x] 36-05-PLAN.md -- R3 (a) to (c): importer, srvx project checks, broken caller (wave 3)

**Wave 4** *(blocked on Wave 3 completion)*
- [x] 36-06-PLAN.md -- R3 (d) and (e): preparatory route, spent budget, command sources (wave 4)

**Wave 5** *(blocked on Wave 4 completion)*
- [x] 36-07-PLAN.md -- green-36 run set, stub dry run of all run sets, RS1 after Lars's yes (wave 5)

**Wave 6** *(blocked on Wave 5 completion)*
- [x] 36-08-PLAN.md -- RS2 after Lars's yes (wave 6)

**Wave 7** *(blocked on Wave 6 completion)*
- [x] 36-09-PLAN.md -- RS3 after Lars's yes (wave 7)

**Wave 8** *(blocked on Wave 7 completion)*
- [x] 36-10-PLAN.md -- RS3b after Lars's yes (wave 8)

**Wave 9** *(blocked on Wave 8 completion)*
- [x] 36-11-PLAN.md -- RS4 and the first-skill report after Lars's yes (wave 9)

**Wave 10** *(blocked on Wave 9 completion)*
- [x] 36-12-PLAN.md -- RS5 after Lars's yes (wave 10)

**Wave 11** *(blocked on Wave 10 completion)*
- [x] 36-13-PLAN.md -- FINDINGS: headline, undo hashes, ledger, dispositions, and test-first fixes (wave 11)

**Wave 12** *(blocked on Wave 11 completion)*
- [x] 36-14-PLAN.md -- R9 re-run of fixed cases after Lars's yes (wave 12)

**Cross-cutting constraints:** <!-- gsd:generated -->
- Edge R8 precision: cost read from each run's own usage record, summed to the cent
- Edge R8 empty: no run starts without a yes, even a single rerun
- Edge R8 adjacency: a rerun counts toward the cap
- D-20: model-mismatched runs are refused by the harness and rerun only inside the approved allowance, counted toward the cap
- Edge R9 ordering: a skill fix lands test-first before its case is re-run

### Phase 37: Release docs

**Goal**: The 0.2.0 release tells users that `tddux-green` does the green step and how to move off `/tddux:tddux-tpp`, and it still holds the TPP numbers measured in Phase 31.
**Depends on**: Phase 36 (every green behaviour and its evals exist)
**Requirements**: DOC-01, EVAL-03 (its release re-run)
**Success Criteria** (what must be TRUE):

  1. The README, CHANGELOG, `tddux-coach` pointers and manifests describe `tddux-green` under version 0.2.0, and the CHANGELOG names the breaking change: `/tddux:tddux-tpp` is gone, use `/tddux:tddux-green`.
  2. The renamed TPP suites re-run on the release candidate at or above their 0.1.1 numbers (EVAL-03), after Lars's yes on the exact run count and cost.
  3. Lars receives a list of his user-scope files that name `tddux:tddux-tpp` for the green step; none of those files is edited.

**Pre-planning**: discuss (`/gsd-discuss-phase 37 --analyze --auto`). Claude's choice, 2026-12-14, confirmed
2026-12-18: the success criteria fix what the release delivers; the doc wording and the order of work are how. The
EVAL-03 re-run in criterion 2 is not approved yet and waits for Lars's yes on its exact run count and cost.

**Plans**: 4 plans

Plans:
**Wave 1**
- [x] 37-01-PLAN.md -- version 0.2.0 test-first, CHANGELOG 0.2.0 section with the migration note and audited bullets, READMEs and manifests (wave 1)
- [x] 37-02-PLAN.md -- the user-scope list of files that name the retired green-step skill, no edits under ~/.claude (wave 1)

**Wave 2** *(blocked on Wave 1 completion)*
- [x] 37-04-PLAN.md -- tddux-coach's green pick names a transformation or a kind and its pointers reach kinds.md and green-done.md, pins first, then the four agent reviews; records the final plugin commit for REL (wave 2)

**Wave 3** *(blocked on Wave 2 completion)*
- [x] 37-03-PLAN.md -- EVAL-03 release run set (a') at REL from 37-04, stub dry run, blocking checkpoint for Lars's yes, then the paid parts (wave 3)

## Progress

**Execution Order:** Phases execute in numeric order: 29 -> 30 -> 31 -> 31.1 -> 32 -> 33 -> 34 -> 35 -> 36 -> 37.

| Phase | Milestone | Plans Complete | Status | Completed |
| ----- | --------- | -------------- | ------ | --------- |
| 29. Split decision | v0.2.0 | 7/7 | Complete | 2026-12-14 |
| 30. Routing gate for the green owner | v0.2.0 | 5/5 | Complete | 2026-12-14 |
| 31. Fold rename | v0.2.0 | 6/6 | Complete | 2026-12-14 |
| 31.1. Green owner behaviours | v0.2.0 | 3/3 | Complete | 2026-12-14 |
| 32. Core green-done checks | v0.2.0 | 2/2 | Complete | 2026-12-14 |
| 33. Preparatory route | v0.2.0 | 3/3 | Complete | 2026-12-15 |
| 34. Green kinds and strategy | v0.2.0 | 4/4 | Complete | 2026-12-15 |
| 35. Wider green-done checks | v0.2.0 | 2/2 | Complete | 2026-12-18 |
| 36. Green evals | v0.2.0 | 14/14 | Complete | 2026-12-19 |
| 37. Release docs | v0.2.0 | 4/4 | Complete | 2026-12-20 |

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
*Roadmap created: 2026-07-02 | lz-tdd@0.0.1 shipped: 2026-07-04 | lz-tdd@0.0.2 shipped: 2026-07-17 | lz-tdd@0.0.3 roadmap added: 2026-07-18 (Phases 15-20); Phase 21 (applied eval) inserted 2026-07-22. Per-milestone phase detail lives in `.planning/milestones/`. | Milestone label renamed to tddux@0.1.0: 2026-12-08 (Phase 23.2). | tddux@0.1.0 shipped: 2026-12-09. | tddux@0.1.1 shipped: 2026-12-13. | v0.1.2 roadmap added: 2026-12-13 (Phases 29-37; backlog 999.5 promoted).*

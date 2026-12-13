# Phase 29: Split decision - Context

**Gathered:** 2026-12-13
**Status:** Ready for planning

<domain>
## Phase Boundary

A measured routing spike: packaged variants of the step skills, a green-ask case set, a free stubs dry run, then (after
Lars's yes to the exact count and cost) a paid skill-fired run on Opus 5.5 and Sonnet 5.5, ending in a decision
record that Lars rules on. No shipped skill text changes on `gsd/v0.1.2`.

</domain>

<spec_lock>
## Requirements (locked via SPEC.md)

**6 requirements are locked.** See `29-SPEC.md` for full requirements, boundaries, and acceptance criteria.

Downstream agents MUST read `29-SPEC.md` before planning or implementing. Requirements are not duplicated here.

**In scope (from SPEC.md):**
- Variant refs with drafted descriptions and the minimum body text needed for routing (frontmatter, routing lines)
- The green-ask case set and its run set in `tools/evals`
- The stubs dry run, the count-and-cost presentation, and (after Lars's yes) the metered run
- Results file and decision record

**Out of scope (from SPEC.md):**
- Writing the green owner's body, done checks, kinds or preparatory route -- Phases 31-34
- Changing `plugins/tddux/` on the milestone branch -- the variants live on their own refs (Phase 31 applies the winner)
- Routing gate changes (GATE-*) -- Phase 30
- The release label as a criterion for or against a variant -- Lars's 0.2.0 ruling
- Doing or apply suites (does the green work) -- EVAL-01, Phase 36

</spec_lock>

<decisions>
## Implementation Decisions

All decisions below were auto-selected (`--auto --analyze`); the trade-offs are in `29-DISCUSSION-LOG.md`. No question
here sits in the trap quadrant that the books could settle: packaging and measurement are not what the `.oracle/`
sources cover (SUMMARY Q1, "books settle one green authority, not packaging").

### Variant refs
- **D-01:** Each variant is a local branch `spike/v0.1.2-<variant>` cut from `gsd/v0.1.2`, holding one commit that
  edits `plugins/tddux/` for that variant; the run set names the branch tip as the cell's `ref`, so `stage.ts` stages
  it by `git archive` like any other ref. Variant branches are not pushed and not merged. -- **Reversibility:**
  reversible
- **D-02:** Variant slugs: `green-consults-tpp` (A1 descriptions, `tddux-green` added), `tpp-consult-only`
  (`tddux-green` added, `tddux-tpp` gets `user-invocable: false`), `full-fold` (`tddux-tpp` folder renamed
  `tddux-green`, TPP procedure inside it). The baseline arm is the `gsd/v0.1.2` tip (shipped 0.1.1 skill text). A
  fourth variant `extend-tpp` was considered and dropped (see "Settled after discussion").
- **D-03:** Variant bodies are the minimum that lets a fired skill behave plausibly: the new `tddux-green` body is a
  short placeholder that names the green step, the Core Value and, under the separate variants, "load `tddux-tpp` for
  the transformation"; the fold variant reuses `tddux-tpp`'s body. Bodies do not affect which skill fires; the
  measurement is the description and the `user-invocable` field.

### Descriptions
- **D-04:** Descriptions are drafted against the blended Core Value and KIND-01 (2026-12-13: the move follows
  confidence; TPP ranks the moves that make the code handle more cases). The generic "make a failing test pass" claim sits with the green owner in every
  variant except the baseline (SPLIT-03 preview). Each description names its sibling skills in its exclusions and fits
  1,536 characters by `tools/evals/check-skills.ts`.
- **D-05:** Description drafts go through `/lars-review-agent-instructions` (behaviour and writing reviewers) before the
  dry run, per the agent/skill-instruction review rule. Review findings that would change triggering are fixed before
  the paid run; wording polish can wait for Phase 31.

### Case set
- **D-06:** Cases live in `evals/tddux/` as one plugin-eval suite per variant, `routing-green-<variant>/`, generated
  from one source list (case id, prompt, expected owner per variant) so the prompts are byte-identical across suites
  and only the `skill-fired` / `sibling-quiet` graders differ. The generator and a drift check live in `tools/evals`
  with tests; the committed suites are its output. -- **Reversibility:** reversible
- **D-07:** Case groups: generic make-pass (at least 2), TPP-named (at least 2), one per KIND-02 green kind (11), and a
  scaffolded twin of each (the same ask phrased against a named file in a small template repo). Prompts are short human
  requests (house rule for evals: short prompts, no state claims that lead the router).
- **D-08:** Expected owner per case per variant: generic and kind cases expect the green owner (`tddux-green`, or
  `tddux-tpp` in the baseline); TPP-named cases expect `tddux-tpp` under the two separate variants (A1), `tddux-green`
  under `full-fold`. Under `tpp-consult-only`, a TPP-named case passing through `tddux-green` first is recorded as such,
  not failed outright -- it is the measurement A1 depends on.

### Run set and grading
- **D-09:** k = 3 runs per case per model; models Opus 5.5 and Sonnet 5.5, each run's model confirmed from the CLI's
  own `system/init` and `modelUsage`. Pass@3 and Pass^3 per variant x model, overall and per case group (generic,
  TPP-named, kinds, twins).
- **D-10:** Primary metric: the first Skill tool call names the expected owner. Secondary: any sibling also fired
  (recorded, shown, not a pass condition). A run with no Skill call is recorded as `none`.
- **D-11:** The cost estimate uses the measured mean `total_cost_usd` per run of the most recent committed
  trigger-suite results on each model, times the run count, shown as a range (mean to max) per model.
- **D-12:** Paid runs go in heavy-lock parts of at most 30 minutes (`/lars-shared-machine`); the run set is resumable
  (`run-set.ts` set-aside and resume), so a stopped part restarts only its unfinished runs.

### Decision record
- **D-13:** The record is `29-DECISION.md` in the phase folder: results table, chosen variant, evidence, flip rule,
  command decision, A1 outcome, release label, and Lars's ruling verbatim and dated. PROJECT.md Key Decisions gets one
  row pointing at it. Claude recommends; Lars decides.

### Claude's Discretion
- Exact prompt wording per case, the twin template repo, generator internals, and table layout of the results.

### Settled after discussion
- No fourth variant: Claude withdrew the `extend-tpp` recommendation once the Core Value was blended across the oracle
  authorities (green is wider than TPP), and Lars declined it (2026-12-13, "1: OK"). The spike keeps three variants.
- Paid run approved, Lars 2026-12-13 11:18Z: "Approve paid run but ensure that it is as resumable as possible in case
  it hits a usage limit". This settles the one-way rating of the paid tasks (plans 04-06): no further decision
  checkpoint before them; resumability rules in `29-AFK-LOG.md`.
- D-09 amended by Lars, 2026-12-13: "3 Sonnet, 3 Opus as originally planned sound reasonable, then expanding to 5
  Sonnet runs if issues are detected" (after "Will we do a 5 Sonnet, 3 Opus run per eval? When a skill works on
  Sonnet, it usually works on Opus. Issues needs to be addressed on Sonnet first."). Sonnet parts run first and are
  read before Opus; a Sonnet case with an issue grows to 5 runs.
- D-02 amended by Lars, 2026-12-13: "Defer tpp-consult-only until after other variants and baseline with comparison
  and judgement". Stage 1 runs baseline, green-consults-tpp and full-fold (540 runs, at most 720 with expansion); stage
  2 (tpp-consult-only, 180, at most 240) follows a comparison and Claude's recommendation.
- Descriptions follow the blended Core Value (PROJECT.md, 2026-12-13), not the earlier Martin-only text; D-04's
  reference to KIND-01 means its blended wording.

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Locked scope
- `.planning/phases/29-split-decision/29-SPEC.md` -- Locked requirements -- MUST read before planning
- `.planning/REQUIREMENTS.md` -- SPLIT-01, SPLIT-02, SPLIT-03, KIND-01, GRN-02, GRN-05 and the header rulings
- `.planning/ROADMAP.md` Phase 29 -- success criteria, research flag, spend note
- `.planning/PROJECT.md` Core Value and Key Decisions (0.2.0 ruling, Core Value ruling)

### Research
- `.planning/research/SUMMARY.md` -- options, Q1/Q3/Q6/Q7, Phase 1 implications
- `.planning/research/FEATURES.md` -- options A-E, green kinds GK-*
- `.planning/research/PITFALLS.md` -- Pitfalls 4 and 8
- `.planning/research/core-value-draft.md` -- the Core Value and its Martin review log

### Harness
- `tools/evals/eval.ts`, `run-set.ts`, `stage.ts`, `stubs.ts`, `plugin-eval.ts`, `trace.ts`, `check-skills.ts`,
  `cases.ts` -- run sets, staging, dry runs, model and cost from CLI records, description length
- `evals/tddux/trigger-tddux-tpp/` -- the skill-fired and sibling-quiet grader pattern to copy
- `evals/tddux/routing/` -- the existing routing suite (prose-graded, not reused for the metric)

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- Plugin-eval `tool_used` graders on `Skill` with `input_match` on the skill name: exactly the skill-fired metric.
- `stage.ts` stages any git ref by `git archive`, so variant branches need no new staging code.
- `stubs.ts` backend gives the zero-spend dry run; `trace.ts` reads model and `total_cost_usd` from CLI records.

### Established Patterns
- One suite folder per skill-under-test with a `suite.json` (`backend`, `ablation`, `skill`) and per-case
  `prompt.md` + `graders/`.
- Paid runs under the heavy lock, resumable run sets, both supported models, substance-only headlines.

### Integration Points
- New suites under `evals/tddux/`; new generator and drift check under `tools/evals` (mutation 100 at milestone end).
- Variant branches feed the run set's `ref` field only.

</code_context>

<deferred>
## Deferred Ideas

- Transformations with all tests green, and choosing the next test by priority -- later milestones (Lars 2026-12-13).
- Reusing the prose-graded `routing` suite for the green owner -- Phase 31/36 once the owner exists.

</deferred>

---

*Phase: 29-split-decision*
*Context gathered: 2026-12-13*

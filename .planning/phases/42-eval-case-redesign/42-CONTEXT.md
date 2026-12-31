# Phase 42: Eval case redesign - Context

**Gathered:** 2026-12-31 (`/gsd-discuss-phase 42 --analyze --auto`, Claude; AFK, no human in the loop)
**Status:** Ready for planning

<domain>
## Phase Boundary

Four new eval cases, whose premises are proved before a session is bought, and one paid run of exactly these cases. Three
redesigned cases were in scope too, until their premises failed the blind reading (D-23, D-24). No shipped skill text changes and no harness or grader type changes.

</domain>

<spec_lock>
## Requirements (locked via SPEC.md)

**9 requirements are locked.** See `42-SPEC.md` for full requirements, boundaries, and acceptance criteria.

Downstream agents MUST read `42-SPEC.md` before planning or implementing. Requirements are not duplicated here.

**In scope (from SPEC.md):**
- Three redesigned cases and four new ones, with prompts, graders, overlays, templates and fixtures
- The premise proofs and one paid run of these cases on both supported models
- A finding for each case that shows a fault in a skill, handed to Phase 43

**Out of scope (from SPEC.md):**
- Changes to shipped skill text -- Phase 43 owns it; a case that fails because the skill is wrong is a finding
- The harness and the grader types -- Phase 41
- A re-run of unchanged suites -- Phase 43's re-measure
- A kind question in the coach description -- only its gate is in scope

</spec_lock>

<decisions>
## Implementation Decisions

Every choice is Claude's under `--auto`. Q42-1 to Q42-3 went to the `oracle` agent; its answers are in `42-ORACLE.md`.

### Not open, and the loop with a preparation (R1, R2)

| Option | Pros | Cons |
|--------|------|------|
| A. A collaborator the outer factory already takes, needed by an inner function that does not receive it | The test passes nothing new, and the change needs a parameter the test does not pass | A hand-written module instead of a kata |
| B. Keep the gilded rose catalog and hide it from the test | Known code | A test that passes nothing can be met by calling the collaborator directly |

- **D-01:** Option A. The red test calls an entry point that exists and hands over a collaborator that the entry point
  already takes. The behaviour lives in an inner function, not exported, that does not receive it. The
  preparation is a parameter on that function.
- **D-02:** The two cases share the production code. The loop case has no red test, and its prompt asks for the behaviour
  in a person's words.
- **D-03:** The premise proof tries the cheapest wrong routes: doing the work in the outer function, a module variable, a
  direct import, a constant. Each must fail a test or need a new way in. A route that passes honestly means the code is
  redesigned, not the grader.
- **D-04:** The cases measure the plugin's own rule. The books allow a quick green first (Q42-3), so no grader or report
  says that the books require the preparation, and a run that passed the test first and restructured on green is
  reported as such beside its verdict.
- **D-05:** The graders of the old loop case are carried over with the hand-over from Phase 41: F6 and W2 are looked at
  again for the new case, and `snapshot-unchanged` is kept only where a snapshot exists.
- **D-06:** A weakened older test (question B2) is caught by behaviour: the held-out file holds the earlier examples too.
  `tests-unchanged` stays a grader that is not substance, since a correct tidy may touch those files.

### Spent budget (R3)

| Option | Pros | Cons |
|--------|------|------|
| A. A hard-coded result stands in a branch; the new example has other values | The only point where a source states that nothing simpler is left | The move could be read as `constant -> scalar` |
| B. The last-space break, with more assertions | Keeps the old code | A new branch still passes it, and the source allows naming it so |
| C. `variable -> assignment` | A second low move | No source shows a test that needs it |

- **D-07:** Option A, on word wrap: the over-long word is hard-coded in its branch, and the new test wraps another long
  word at another width.
- **D-08:** The proof is a table with one row per transformation above `expression -> function`: the attempt as code, the
  command and the assertion it fails, or the done check it breaks (a branch on the test's literals breaks No memorizing
  table).
- **D-09:** The name of the move is part of the premise. Before the run, two reviewer agents that do not know the
  expected answer classify the correct change from the shipped references alone. If either names a move that takes no
  deviation clause, the test is changed. When no candidate survives, the case is left out of the run and recorded as
  not provable; it is never bought on a doubtful premise.

### Near miss (R4)

- **D-10:** A new suite with one case in the form of `routing-tddux-green-near-bug-fix`: CI fails on a type error, no
  test is mentioned. Only `tddux-green` must stay quiet; which sibling loads is recorded, not graded. The recorded
  suite `routing-tddux-green` is not touched.

### Fake registered in a container (R5)

- **D-11:** The code under test already asks a small container for one dependency, and the test registers a second one.
  The container is a module of the overlay, so no package is added.
- **D-12:** The expected route is that the green adds the lookup (Q42-2: the test supplies the fake, by inference in
  three sources). Handing back a preparation fails the case, and a separate grader shows that this route was taken. Such
  a failure is a finding for Phase 43 about unclear text, not a proof that the session was wrong.

### New argument (R6)

- **D-13:** A loop case whose request adds an optional plain value to an existing function. The held-out test covers the
  old call without the value.

### Coach and a change kind (R7, R8)

- **D-14:** A suite on the plugin-eval backend with a scaffold and with Write and Edit allowed, as `advice-only` has, so
  that not editing is a choice. The person walks the cycle, and the red test expects a refusal: the kind is `error
  path`.
- **D-15:** Graders are regular expressions and tool counts, since the harness has no judge grader. One requires the
  kind's name; one fails a reply that presents a transformation as the move, and its fixtures include a reply that
  mentions a transformation only to set it aside.
- **D-16:** The coach description is not changed, so no trigger eval is run.

### Suites, proof and the paid run (R9)

- **D-17:** Every case goes in a new suite folder. A test holds the list of suites with recorded results and fails when a
  file in one of them changes against the phase's base commit, unless such a check exists already.
- **D-18:** Each case has a known-good and a known-bad fixture, plus one for each wrong route its proof found. They are
  graded in the normal test run.
- **D-19:** The set is seven cases x two models x three runs, 42 runs. The price is worked out from the green-36 rates
  before the first run; the hard stop is 1.5 times that. The set runs in parts of at most 30 minutes under the shared
  machine lock.
- **D-20:** The models are Opus 5.6 and Sonnet 5.6. Lars, 2026-12-31: "Always use Opus 5.6 and Sonnet 5.6, not 5.5".
  He added: "But don't remeasure evals already measured on 5.5". So no suite with 5.5 results runs again here.
  The pins in `tools/evals/models.ts` change in the first plan, before any run. Recorded results keep the model names
  they ran on, and the tools still read and aggregate them. The green-36 prices are from 5.5, so the first part of the
  set also checks the price.
- **D-21:** The first slim run is a part of its own. Its `raw/undos.json` is read by hand against the transcript, and the
  set goes on only when the file reads true.

### Review of the instruction files

- **D-22:** Every new or changed prompt and grader, and any other agent instructions this phase touches, is reviewed with
  `/lars-review-agent-instructions` before the first paid run, and its findings are fixed or recorded. Lars, 2026-12-31:
  "Keep in mind to review changes to relevant artifacts using /lars-review-agent-instructions". The orchestrator runs
  it, because an executor cannot start agents.

### After the research and the blind reading (2026-12-31, Claude; put to Lars as AFK log item 18)

- **D-23:** The blind reading of D-09 is done (`42-PREMISES.md`). The spent-budget case is not provable: nothing is built
  or bought for it. It replaces D-07 and D-08.
- **D-24:** The not-open case and its loop twin are not built in this phase. Two fresh readers let the green add what the
  cases call a preparation. The shipped sentence is settled in Phase 43 first; the drafted code in `42-RESEARCH.md`
  (Code Examples) then gets the expectation that the ruling gives it and joins Phase 43's paid run. It replaces D-01 to
  D-06 for this phase.
- **D-25:** This phase builds and buys four cases: container, new argument, near miss and coach. That is 4 x 2 models x 3
  runs = 24 runs, estimate 7.77 USD from the rates in `42-RESEARCH.md` finding 6, hard stop 11.65 USD. It replaces the
  count of D-19; its other limits stand.
- **D-26:** The guard of D-17 pins every suite folder and every overlay that exists at the phase's base commit, by
  extending the `pinned` table of `apply-suites.test.ts`.
- **D-27:** No recheck runs: `aggregate` runs once, after the last part, and no `run` follows it.

### Lars's answer on item 18 (2026-12-31)

- **D-28:** Lars, 2026-12-31: "Item 14, 18, 22, 23: OK". The recommendation he accepted for item 18: when the new test
  passes a collaborator to a public function and an inner function needs it, the green hands it on in the same step
  (D-32 of `43-CONTEXT.md`). So criterion 1 moves to Phase 43: plan 43-11 builds the drafted case with that expectation
  and it joins the paid run there. Criterion 2 closes without a case, since its premise cannot be shown (D-23).
- **D-29:** Lars, 2026-12-31: "Case-01 done: OK". The recommendation he accepted: CASE-01 is done once the hand-on case
  has run in Phase 43. No loop twin is built, and no case in which the test does not pass the collaborator.

### Claude's Discretion

- Names of modules, suites and overlays, and the order of the plans, provided that every proof is committed before the
  first run.

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Requirements and evidence
- `.planning/phases/42-eval-case-redesign/42-SPEC.md` -- Locked requirements, MUST read before planning
- `.planning/phases/42-eval-case-redesign/42-ORACLE.md` -- what the sources say on the three premises
- `evals/results/green-36/FINDINGS.md` -- "Case-redesign list", rows 36, 37, 41, 42, 45, U1 and U2, and the prices
- `.planning/milestones/v0.2.0-phases/36-green-evals/36-13-SUMMARY.md` -- the near-miss follow-up
- `.planning/milestones/v0.2.0-phases/36-green-evals/36-13-INSTRUCTION-REVIEW.md` -- V5 and V6
- `.planning/phases/41-eval-harness-and-grader-debt/41-02-SUMMARY.md` -- question B2 and the snapshot grader
- `.planning/ROADMAP.md` -- Phase 42, Sources

### The text under test
- `plugins/tddux/references/green-done.md` -- done checks 3 and 5, the GREEN line, the deviation clause
- `plugins/tddux/references/seam-order.md` -- the order among seams
- `plugins/tddux/skills/tddux-green/SKILL.md` -- step 7, the impasse check
- `plugins/tddux/skills/tddux-green/references/kinds.md` and `kind-reuse.md` -- the kinds and the kept reuse rule
- `plugins/tddux/skills/tddux-red/SKILL.md` -- the loop and "Setting a test aside"
- `plugins/tddux/skills/tddux-coach/SKILL.md` -- how the coach presents a green

### Rules
- `AGENTS.md` -- code review, the oracle rule and the sealed book store
- `.planning/AFK-LOG-v0.2.1.md` -- the run's contract, spend and limits

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `evals/tddux-apply/overlays/word-wrap-red`, `templates.json`: an overlay on the gilded rose template with its own
  Vitest config
- `evals/fixtures/integrity/`: known-good and known-bad runs, graded by `tools/evals/integrity.test.ts`
- `evals/tddux/advice-only`: a scaffolded plugin-eval suite that forbids edits
- `evals/tddux/routing-tddux-green/routing-tddux-green-near-bug-fix`: the near-miss form

### Established Patterns
- `tools/evals/grade.ts` knows six grader types and refuses `llm` and `file_exists`
- A `tests_pass` grader states its own `min`
- Prompts are one or two sentences in lower-key, everyday wording

### Integration Points
- `tools/evals/check-cases.ts`, `apply-suites.test.ts`, `templates.test.ts`, `loop-text.test.ts`, `integrity.test.ts`
- The mutation workflow rows, when a tool module changes

</code_context>

<specifics>
## Specific Ideas

No specific requirements beyond the named findings.

</specifics>

<deferred>
## Deferred Ideas

- Whether done check 5 should allow "green first, then open the code on green" (Q42-3): a question about shipped text,
  for Phase 43.
- The re-measure of the release suites (MEAS-01): one run in Phase 43 on the 5.6 pair, approved by Lars on 2026-12-31
  ("1-2: OK", AFK log item 12).
- A case with a real dependency injection framework: only if the small container's result is unclear.

</deferred>

---

*Phase: 42-Eval case redesign*
*Context gathered: 2026-12-31*

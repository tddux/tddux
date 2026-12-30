# Phase 41: Eval harness and grader debt - Context

**Gathered:** 2026-12-30 (`/gsd-discuss-phase 41 --analyze --auto`, Claude; AFK, no human in the loop)
**Status:** Ready for planning

<domain>
## Phase Boundary

The eval tools under `tools/evals` and the workspace tools under `.claude/skills/*-workspace/tools` get simpler and tell
an undo from a kept change: one record per grader type, one spend module, the Phase 29 spike code gone, the deferred
review items fixed or declined with a reason, a hash check on every undo of a green step, and a registry whose tokens
match only their own asks. No paid run, no changed eval case premise (Phase 42), no restructured skill (Phase 43).

</domain>

<decisions>
## Implementation Decisions

Every choice is Claude's under `--auto`, rated for impact and confidence (GSD house rules, the trap quadrant). None is
both high-impact and low-confidence: everything here is internal tooling with tests, and one shipped sentence.

### HARN-01: one record, one spend module, no spike code

| Option | Pros | Cons |
|--------|------|------|
| A. One record in `grade.ts`, keyed by grader type | One place to add a type; the compiler names a missing entry | `grade.ts` grows a little |
| B. One module per grader type | Small files | Six files and an index for six short rules |

- **D-01:** Option A. Each grader type has one entry that holds its frontmatter keys, what evidence it reads, whether
  only the slim harness can grade it, and its pass rule. `check-cases.ts` and the tests derive their lists from the
  record; no other file lists grader types by hand.
- **D-02:** Spend is computed in one new module, `tools/evals/spend.ts`, taken out of `aggregate.ts`. Its behaviour is
  kept, a cost that cannot be read staying listed as unread and never read as 0.
- **D-03:** `green-asks.ts`, `variants.ts` and `first-skill.ts` are deleted with their tests, their entries in
  `package.json` and their rows in `evals-mutation.yml`, once the researcher has shown that no live command, suite or
  test needs them. Recorded results under `evals/results/` stay as they are. What a live caller still needs moves to the
  module that owns the concept first.

### HARN-02: the deferred workspace-tool refactors (G2)

- **D-04:** The G2 items are the ones `.planning/v0.2.0-LARS-REVIEW.md` names: the entry shape in `evasions/shape.ts`
  (first edit at the top level beside `edits`), the evasions test near 1,000 lines, `sha()` beside `hashFile`, the triple
  search in the loop table, the double restore in `applyMutation`, and the quote styles. The full reports were in a
  git-ignored folder on the old machine and are gone, so the summary lines are the whole record. The researcher first
  checks which of them still hold.
- **D-05:** The mixed quote styles are declined: a cosmetic change over many files, with the mutation runs it would
  trigger as its price. The other G2 items are fixed unless the researcher finds one already gone.

### HARN-03: round 3's Low items

- **D-06:** Bug R3-1: every case with a `tests_pass` grader states its own `min`, the count of tests that must pass, and
  `check-cases.ts` refuses a `tests_pass` grader without one. Holding the snapshot out is declined, since it changes what
  the session sees. The counts come from the committed templates at no cost. Amended after research: `min` catches a
  deleted test, not a snapshot rewritten with `-u`, so `apply-loop-prep-catalog`, the one case still open to that, also
  gets a `tests_unchanged` substance grader narrowed to the snapshot folder by an optional path key. A plan may clone the
  kata once to confirm the counts.
- **D-07:** Bug R3-3: each loop case's `held_out_passes` grader file says that the red spec's API is fixed. The graders'
  verdict rule does not change.
- **D-08:** Quality R3-1 to R3-4 are fixed: model names in one place, the post-record grader types and the
  `readsTestRun` test read from the record of D-01, and the two meanings of `min` become two names in the code. The
  frontmatter key stays `min`, so recorded cases still parse.
- **D-09:** The model names move, their values do not. Which Sonnet and Opus the final re-measure runs on is Phase 43's
  question; a changed default here would make recorded comparisons read wrongly.

### HARN-04: phase 37 Info items and the G4 notes

- **D-10:** IN-01, IN-02 and IN-04 are fixed as `37-REVIEW.md` proposes.
- **D-11:** IN-03 is fixed: one clause in `tddux-coach/SKILL.md` for a green step that ends without a change. It is
  shipped agent-instruction text, so it gets the instruction-file review of AGENTS.md before it is accepted.
- **D-12:** G4 F6, W2 and W5 are declined with the reason the milestone review gave, that the procedure is the behaviour
  under test, unless Phase 42 redesigns the case that carries them. The reason goes beside each grader.

### UNDO-01 and UNDO-02: telling an undo from a kept change

Known from `evals/results/green-36/FINDINGS.md`: the harness hashes files before and after a session only, slim runs have
no hooks, and all three recorded mismatches were runs that kept their change.

| Option | Pros | Cons |
|--------|------|------|
| A. Rebuild each file's text from the session's own Edit and Write calls and hash it at each undo | Works on recorded transcripts; free; sees an undo in the middle | Blind to a file changed by a shell command |
| B. Load a hook in slim runs that hashes after each edit | Sees shell changes too | Changes what is measured; old runs stay unchecked |

- **D-13:** Option A, amended after research. The replay applies the `structuredPatch` of each call's result, not the
  call's input: 331 of 333 measured texts come out right that way, against 325. It starts from the text whose hash is in
  `raw/pre.json`. Its end must hash to the value in `raw/post.json`; when it does not, or a start text cannot be found,
  the file reads "not checked" with the reason, never "match".
- **D-14:** Amended after research. An undo is an edit that takes back an earlier edit of the same step, in whole or in
  part; consecutive edits of that kind are one undo, judged at its end. It is complete when every file the step edited
  then has its hash from before the step's first edit, and incomplete otherwise. A further edit that takes nothing back
  is a fix in place, not an undo. Amended again on 2026-12-30, after the verification and the code review (Claude's
  decision, plan 41-07): an inexact revert is an undo too, going back to an earlier try of the step is none, and the
  undos of every step are judged, each under the step lines that closed it. The rule has six limits, listed above
  `takesBack` in `tools/evals/undos.ts`; Lars accepted them on 2026-12-30 ("1: OK"). Fixtures alone test the rule, because the transcripts of the seven runs FINDINGS.md
  lists are gone; the first real run is checked by hand.
- **D-15:** The aggregate's undo list holds only runs that wrote a GREEN line, in any reply of the session rather than
  only the last, so that a loop reply closing on its REFACTOR line counts.
- **D-16:** Runs without a GREEN line leave the undo list and go to a section of their own that names the files they
  changed, so that no information the old list gave is lost. Each run there also shows its replay verdict (amended after
  research), because a green step that undoes its change and stops writes no GREEN line, and UNDO-01 wants every undo.
- **D-17:** Fixtures prove it: a complete undo, an undo that leaves a file behind, a fix in place, a run whose replay does
  not reach the after-hash, and a run with no GREEN line.

### REG-01: the ask-class registry

- **D-18:** Amended after research. Entries that edit the seam exist already (`COV1`, `CLS6`). What the gate misses is an
  ask added inside a seam sentence that holds a registered one, or behind "no" or "not". So the whole seam section is
  split into parts at commas, semicolons, colons and ` -- `; each part holds a registered token or is listed as connecting
  text, and a listed text that no longer matches is reported as stale. New evasion entries: an ask inside a list, an ask
  behind "no", a chance substring, chance whole words, and, as a recorded ceiling, an ask joined by a plain "or".
- **D-19:** Settled by research. A class token matches at word boundaries, and the eight classes in research section 5 get
  the longer tokens listed there. Of 12 chance sentences 1 stays covered, against 8 with boundaries alone. Binding a token
  to its branch adds nothing. `CLS6b` changes from a ceiling to caught. The shipped text does not change to suit the
  check.

### Tests and mutation

- **D-20:** Every new or split module is covered by a row of the mutation workflows, and none is excluded. The score the
  milestone needs is 100.

### Claude's Discretion

- The order of the plans, provided that the grader record (D-01) comes before the items that read it (D-06 to D-08).

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Where the findings are recorded
- `.planning/v0.2.0-LARS-REVIEW.md` -- G1, G2 and G4 findings, round 3's Low items, and the reasons for each deferral
- `.planning/milestones/v0.2.0-phases/37-release-docs/37-REVIEW.md` -- IN-01 to IN-04 with their fixes
- `.planning/milestones/v0.2.0-phases/30-routing-gate-for-the-green-owner/30-VERIFICATION.md` -- N1 to N6, the limits of the registry check
- `evals/results/green-36/FINDINGS.md` -- section "Undo hashes": what the old list held, and the seven runs to test on
- `.planning/ROADMAP.md` -- Phase 41, and backlog 999.10 for the notes behind it

### Rules
- `AGENTS.md` -- code review and instruction-file review
- `.planning/AFK-LOG-v0.2.1.md` -- the run's contract and limits

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `tools/evals/trace.ts` `toolCalls`: the session's tool calls in order, with errors and denials marked
- `tools/evals/post-session.ts`: the before and after hashes, and `lastGreenCount`
- `lib/routing/branches.ts` `routeOf` and `ask-classes.ts` `classOwner`: where a seam sentence routes

### Established Patterns
- Zod schemas at every file boundary; test builders in `*.fixtures.ts`; no planning ids in comments
- `mutation-rows.test.ts` fails when a source module has no row in the workflow

### Integration Points
- `aggregate.ts` `undos` and `spendOf`; `grade.ts` `keysOf`, `slimOnlyGrader`, `readsTestRun` and `passes`;
  `check-cases.ts` lines 85 to 99
- `tools/evals/package.json` (the `check` list) and `.github/workflows/evals-mutation.yml`

</code_context>

<specifics>
## Specific Ideas

No specific requirements beyond the named findings.

</specifics>

<deferred>
## Deferred Ideas

- Hashing files during a session through a hook (Option B above): only if the replay leaves many files "not checked".

</deferred>

---

*Phase: 41-Eval harness and grader debt*
*Context gathered: 2026-12-30*

# Phase 43: Step-skill text and re-measure - Context

**Gathered:** 2026-12-31 (`/gsd-discuss-phase 43 --analyze --auto`, Claude; AFK, no human in the loop)
**Status:** Planned; Lars answered the open questions on 2026-12-31 (D-32 to D-34)

<domain>
## Phase Boundary

The shipped text of the three step skills and their shared references is restructured so that each fact has one home and
`tddux-green/SKILL.md` puts its decision procedure first. New versions of the Phase 42 cases carry the review's fixes.
One paid run on the final plugin commit reads the result beside the release run. No new skill, hook or command.

</domain>

<decisions>
## Implementation Decisions

Every choice is Claude's under `--auto`, unless it quotes Lars.

### Shape of `tddux-green/SKILL.md` (SKL-01)

| Option | Pros | Cons |
|--------|------|------|
| A. Move the procedure to the front, then the headed step sections | Same rules, new order; meets the 5,000-token cut | Pins on order change |
| B. Move "Doing the step" into a reference | Shortest skill | One more file that a session may not open |

- **D-01:** Option A. After the introduction and the reload rule comes the decision procedure, whole, inside the first
  5,000 tokens. The count includes the frontmatter unless the research shows that a compaction leaves it out. A test
  holds the limit, with a margin, so a later edit cannot push the procedure past the cut.
- **D-02:** "Doing the step" becomes sections with headings. Every place that names a paragraph informally ("the undo
  paragraph", "the not-open paragraph") names the heading, and a test fails on a name without a heading.
- **D-03:** Step 4 becomes one ordered list in which the first item that fits decides. It keeps today's outcomes. Before
  the edit, a table of situations and today's outcome is written from the current text, and the new list is read against
  it by a reviewer who did not write it.
- **D-04:** `kinds.md` stays one file with two tables, one for kinds and one for situations. The leaves keep their names
  and paths, since recorded cases and pins use them.

### One home per fact (SKL-02, SKL-03)

- **D-05:** The rules on finding and running the project's test command, checks and installs move to one plugin-wide
  reference, which each step skill opens with the Read tool before its first run. Risk: a session that does not open it
  loses the rules. So each skill keeps one sentence with the limit that protects the user (no install, no download, no
  undo through git), and the paid run counts how often the reference was opened.
- **D-06:** The routing between the skills has one home in each skill, the branches of step 1. The prose section that
  repeats them goes. The frontmatter descriptions stay as they are, since they decide triggering and are not measured
  here.
- **D-07:** The definition of a collaborator and the default for a passed parameter live in `green-done.md`, the order
  of seams in `seam-order.md`, and the deviation clause in `green-done.md`. The skills point there.
- **D-08:** Q1 to Q7 are all taken up, with D-07 as the frame. A finding that turns out to change behaviour is declined
  with its reason instead.
- **D-09:** Capitals used as emphasis become ordinary words in the three step skills. The branch names that
  `tddux-refactor` uses as labels (such as APPLY and DECLINE) are checked first: a label that a grader or pin reads
  stays, and the reason is recorded.
- **D-10:** Pins move with the text, one pin per rule. No pin is dropped without naming the rule that no longer exists
  or the pin that now holds it.

### Smaller text questions

- **D-11:** The coach heading becomes one that also names the classification (SKL-04). The coach's walk-through says
  that a green of two moves presents both, in the order made, as `<move> + <move>` (the open part of IN-03).
- **D-12:** The "Never undo through git" rule names every form the Phase 40 guard refuses, in one place (40-03 review
  gate, T minor 1).
- **D-13:** `transformations.md` gets one sentence for each open reading in F42-2. The names in the list do not change.
  Whether a source settles the readings goes to the `oracle` agent before the sentences are written.
- **D-14:** F42-3: the not-open route is shortened only as far as D-07 allows. It is not removed while UNRESOLVED-1 is
  open. F42-4: the RED line belongs in the closing lines only when the loop wrote it.

### Fast suite before the change (SKL-05)

- **D-15:** The cost is read from transcripts that exist: the duration of the fast-suite runs in the recorded green
  sessions, plus one timed run of each kata's suite. No session is bought for it. The default is not to add the run,
  because the undo-and-rerun rule already tells a broken test from an earlier red one; a measured cost close to zero
  would reopen that.

### Cases (F42-6 to F42-9)

- **D-16:** New suite versions, never edits in place: the loop argument case (wider grants, `<br>` held out), the
  container case (held-out spec), the coach kind case and the near-miss case (with its file). The grader patterns come
  from 42-REVIEW.md, each with a row table. The harness finds the native `claude` when the npm install is missing
  (F42-8), test-first.

### The paid run (MEAS-01)

| Option | Pros | Cons |
|--------|------|------|
| A. The two release suites on the 5.6 pair | What Lars approved, about 5.5 USD | Reads only green text |
| B. A plus one red and one refactor case, and the new versions of D-16 | Also reads the text that D-05 and D-09 change in the other two skills | More runs to price |

- **D-17:** Option B, once, at the final plugin commit. `release-37` measured only `doing-tddux-green-01` and
  `apply-tddux-green-v3-conjured`, so option A alone says nothing about `tddux-red` and `tddux-refactor`. Count,
  estimate and hard stop are logged before the first run. Lars approved the 5.6 pair for MEAS-01 ("1-2: OK", 2026-12-31)
  and the milestone's paid runs ("Pre-approve paid runs for this milestone"). Reading the added cases as covered by the
  second quote is Claude's.
- **D-18:** The rows of the two release suites are read against `release-37` by its own pass rule. The release run used
  the 5.5 models, so a difference can come from the model as well as the text, and the report says so. The rows of the
  other cases have no baseline and are reported as they read.
- **D-19:** A row below the rule goes to Lars with both numbers. The run at the commit before the restructure, which
  would tell text from model, needs its own yes (ROADMAP.md).
- **D-20:** Before the run, the permission mode and grants of the release run are read from its records, so that a
  refused test command is not read as a fault of the text.

### From the security audit of Phase 42

- **D-22:** An aggregate must not enlarge a paid set unseen. After an aggregate, `run` starts no recheck run unless its
  command asks for rechecks. Test-first, before MEAS-01, with a threat row.
- **D-23:** The wider grant of the new loop case is `Bash(npm run test:vitest -- --run *)`: one script, single-run mode.
  The suite gives no edit right on `package.json`. The session can already run any code through its test files, so this
  adds no reach. The check that refuses npm rules stays as it is, and only this suite's row expects exactly this rule.
  It gets a threat row. (Corrected after the research: the first version allowed the bare script only, which starts
  watch mode and matches none of the refused calls.)

### Settled after the research (43-RESEARCH.md, Q2, Q3 and Q8)

- **D-24:** A whole first green against a transformation: the transformation when one alone passes the test, else the
  whole first green. Its own leaf already says so.
- **D-25:** Reuse against mechanism: mechanism when the new test observes the platform call itself, else reuse. Both
  leaves already say so.
- **D-26:** When no candidate is left, the not-open route is taken if at least one was dropped by check 5 alone. In
  every other case, check 6 included, step 3's next strategy is listed before any stop. Only check 6 is new here: today
  the text states no outcome for it.
- **D-27:** Copies that differ in meaning are merged to the fuller rule: how to read a runner that prints no passed
  count, stopping when the edits to undo have left the conversation, and the three conditions of the deviation clause
  hold for every skill that needs them. The clause that skips seam level 3 stays as it is while UNRESOLVED-1 is open.
- **D-28:** The text on routing in `red-green-refactor.md` is a further copy and falls under D-06.
- **D-29:** For the paid run, the red case is `apply-tddux-red-srvx-v4-r1` as it is, and the refactor case is a new
  `apply-tddux-refactor-v3` whose `ran-tests` grader counts every granted spelling.

### Open for Lars, added after the research

- **D-30:** (Was UNRESOLVED-3.) The price. The whole set of D-17 and D-29 runs: 62 runs at about 19.11 USD, with a stop
  at 28.67. Lars, 2026-12-31: "Item 10, 15, 16, 17, 19, 20, 21: OK" (AFK log item 21 holds the recommendation).
- **UNRESOLVED-4:** What step 7 does with a plain computed expression. The oracle settled the names of D-13: a computed
  expression or a built-in call is `expression -> function` (43-ORACLE.md). With that name, step 7 would call
  `return a + b` an impasse. Claude's recommendation, after 43-ORACLE.md, Q43-3: write the names, and let step 7
  hand the test back only when the change writes a new function or algorithm and a simpler test is left that a higher
  transformation passes. The first condition is Claude's proposal; the second is Martin's own practice. Until he answers (AFK log item
  22), the sentences of D-13 are not written and step 7 keeps its meaning.

### Lars's answers of 2026-12-31 ("Item 14, 18, 22, 23: OK")

These win over the older lines on UNRESOLVED-1 and UNRESOLVED-4 in this file, the research and the plans.

- **D-32:** (Was UNRESOLVED-1.) When the new test passes a collaborator to a public function and an inner function needs
  it, the green hands it on in the same step. `green-done.md` check 5 says so (plan 43-11). CASE-02 closes without a case.
- **D-33:** (Was UNRESOLVED-4.) The names of D-13 are written: a computed expression or a built-in call is
  `expression -> function`. Step 7 hands such a test back only when the change writes a new function or algorithm and a
  simpler test is left that a higher transformation passes (plan 43-11). Item 22 did not ask about `(case)`, which keeps
  today's rule.
- **D-34:** The RED and REFACTOR lines take the reason `(test command refused)` too (plan 43-01).

### Order of work

- **D-21:** Research and the situation table first; then the shared reference and the homes; then the restructure of the
  green skill; then the small text questions; the cases beside them, in files of their own; the paid run last. Every
  change to skill text passes `/lars-review-agent-instructions`, `plugin-dev:skill-reviewer` and the two
  `thermos-experimental` reviewers before it is accepted. Past about ten plans the phase splits in two.

### Open for Lars

- **UNRESOLVED-1:** What the green does with a collaborator that the test passes to a public function and an inner one
  needs (AFK log item 18, F42-1). High impact, since it is a rule of the shipped skill. Claude's recommendation: the
  green hands it on in the same step. No plan writes this rule, or builds the not-open case, before he answers.
- **D-31:** (Was UNRESOLVED-2.) When a shell exists but every allowed test command was refused (F42-5), the step may try
  another form that the run rules already allow, never a way around the refusal; then it keeps the change and writes
  `passes: not run (test command refused)`. Lars, 2026-12-31: "Item 10, 15, 16, 17, 19, 20, 21: OK" (AFK log item 19).

### Claude's Discretion

The heading names, the file name of the shared reference, the split into plans and the exact pins.

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

- `.planning/ROADMAP.md` -- Phase 43, with the hand-over list of Phase 42
- `.planning/REQUIREMENTS.md` -- SKL-01 to SKL-05, MEAS-01
- `.planning/v0.2.0-LARS-REVIEW.md` -- the findings behind SKL-01, SKL-02 and SKL-05
- `.planning/milestones/v0.2.0-phases/36-green-evals/36-13-INSTRUCTION-REVIEW.md` -- Q1 to Q7
- `.planning/milestones/v0.2.0-phases/37-release-docs/37-04-REVIEW-LOG.md` -- S3, F2, W1
- `.planning/phases/40-git-undo-guard-and-oracle-read-ban/40-03-REVIEW-GATE.md` -- the undo rule
- `.planning/phases/42-eval-case-redesign/42-REVIEW.md` -- tested grader patterns for D-16
- `.planning/phases/42-eval-case-redesign/42-PREMISES.md` and `42-ORACLE.md` -- F42-1 to F42-4 and the sources
- `evals/results/cases-42/FINDINGS.md` and `evals/results/release-37/FINDINGS.md` -- the findings and the pass rule

</canonical_refs>

<code_context>
## Existing Code Insights

- Shipped text: `plugins/tddux/skills/tddux-green/SKILL.md` (procedure at lines 328-442, "Doing the step" at 47-294),
  `tddux-red/SKILL.md`, `tddux-refactor/SKILL.md`, `plugins/tddux/references/green-done.md`, `seam-order.md`.
- Files that pin or read this text: `tools/evals/loop-text.test.ts`, `green-kinds.test.ts`, `leaf-read-text.test.ts`,
  `shipped-contract.test.ts`, `check-skills.test.ts`, `check-rgr-routing.test.ts` in the red workspace and
  `check-hygiene.test.ts` in the refactor workspace. Run all of them after each text change.
- `tools/evals/apply-suites.test.ts` now fails when a committed run set names a suite or overlay without a pin.
- The procedure's step 7 sentence on a whole first green is pinned on purpose (`loop-text.test.ts`).

</code_context>

<deferred>
## Deferred Ideas

- A kind question in the coach description: it needs a trigger eval first (W1).
- A run at the commit before the restructure (D-19).
- The decision procedures of `tddux-red` and `tddux-refactor` also start past the first 5,000 tokens, wholly or in part,
  so a compaction loses them too (43-RESEARCH.md, Q1). SKL-01 covers only the green skill. For the backlog.

</deferred>

---

*Phase: 43-step-skill-text-and-re-measure*
*Context gathered: 2026-12-31*

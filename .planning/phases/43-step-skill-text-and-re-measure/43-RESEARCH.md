# Phase 43: Step-skill text and re-measure - Research

**Researched:** 2026-12-31, at 6b963d2f
**Domain:** instruction text of three Claude Code skills, the tests that pin it, and a paid eval run
**Confidence:** HIGH for the measured parts, MEDIUM for prices, LOW where a line says inferred or unknown

Marks: **[M]** measured in this session (the same as VERIFIED), **[C]** cited from a file or page, **[I]** inferred,
**[ASSUMED]** not checked.

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions

Every choice is Claude's under `--auto`, unless it quotes Lars.

#### Shape of `tddux-green/SKILL.md` (SKL-01)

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

#### One home per fact (SKL-02, SKL-03)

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

#### Smaller text questions

- **D-11:** The coach heading becomes one that also names the classification (SKL-04). The coach's walk-through says
  that a green of two moves presents both, in the order made, as `<move> + <move>` (the open part of IN-03).
- **D-12:** The "Never undo through git" rule names every form the Phase 40 guard refuses, in one place (40-03 review
  gate, T minor 1).
- **D-13:** `transformations.md` gets one sentence for each open reading in F42-2. The names in the list do not change.
  Whether a source settles the readings goes to the `oracle` agent before the sentences are written.
- **D-14:** F42-3: the not-open route is shortened only as far as D-07 allows. It is not removed while UNRESOLVED-1 is
  open. F42-4: the RED line belongs in the closing lines only when the loop wrote it.

#### Fast suite before the change (SKL-05)

- **D-15:** The cost is read from transcripts that exist: the duration of the fast-suite runs in the recorded green
  sessions, plus one timed run of each kata's suite. No session is bought for it. The default is not to add the run,
  because the undo-and-rerun rule already tells a broken test from an earlier red one; a measured cost close to zero
  would reopen that.

#### Cases (F42-6 to F42-9)

- **D-16:** New suite versions, never edits in place: the loop argument case (wider grants, `<br>` held out), the
  container case (held-out spec), the coach kind case and the near-miss case (with its file). The grader patterns come
  from 42-REVIEW.md, each with a row table. The harness finds the native `claude` when the npm install is missing
  (F42-8), test-first.

#### The paid run (MEAS-01)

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

#### From the security audit of Phase 42

- **D-22:** An aggregate must not enlarge a paid set unseen. After an aggregate, `run` starts no recheck run unless its
  command asks for rechecks. Test-first, before MEAS-01, with a threat row.
- **D-23:** The wider grant of the new loop case names one script exactly (`npm run test:vitest`), with no wildcard, and
  the suite gives no edit right on `package.json`. The session can already run any code through its test files, so the
  exact script adds no reach. The check that refuses npm rules keeps refusing every other form. It gets a threat row.

#### Order of work

- **D-21:** Research and the situation table first; then the shared reference and the homes; then the restructure of the
  green skill; then the small text questions; the cases beside them, in files of their own; the paid run last. Every
  change to skill text passes `/lars-review-agent-instructions`, `plugin-dev:skill-reviewer` and the two
  `thermos-experimental` reviewers before it is accepted. Past about ten plans the phase splits in two.

#### Open for Lars

- **UNRESOLVED-1:** What the green does with a collaborator that the test passes to a public function and an inner one
  needs (AFK log item 18, F42-1). High impact, since it is a rule of the shipped skill. Claude's recommendation: the
  green hands it on in the same step. No plan writes this rule, or builds the not-open case, before he answers.
- **UNRESOLVED-2:** What the GREEN line says when a shell exists but every allowed test command was refused (F42-5). The
  line's form is public vocabulary, so it is his. Claude's recommendation: the step may try another form that the run
  rules already allow, never a way around the refusal; then it keeps the change and writes
  `passes: not run (test command refused)`. Until he answers, the text stays as it is.

### Claude's Discretion

The heading names, the file name of the shared reference, the split into plans and the exact pins.

### Deferred Ideas (OUT OF SCOPE)

- A kind question in the coach description: it needs a trigger eval first (W1).
- A run at the commit before the restructure (D-19).
</user_constraints>

<phase_requirements>
## Phase Requirements

| ID | Description | Research support |
|----|-------------|------------------|
| SKL-01 | Procedure inside the first 5,000 tokens, step 4 as one ordered list, `kinds.md` split, headed paragraphs, eval not below the release run | Q1, Q2, Q4, Q8 |
| SKL-02 | One home per fact, no capitals as emphasis | Q3, Q4, Q5 |
| SKL-03 | Q1 to Q7 of 36-13-INSTRUCTION-REVIEW.md fixed or declined | Q3, table "Q1 to Q7" |
| SKL-04 | The coach heading names the classification | Q4 |
| SKL-05 | Cost of a fast-suite run measured, decision recorded | Q6 |
| MEAS-01 | One run on Opus 5.6 and Sonnet 5.6 against the EVAL-03 pass rule | Q7, Q8, D-22, D-23 |
</phase_requirements>

## Summary

The move of the decision procedure is cheap. In a scratch copy it broke one check out of all the text pins, and the
procedure with the introduction and the reload rule comes to about 3,200 to 4,100 tokens. The costly text changes are
D-05 (16 pins), D-06 (18 failures in the routing gate) and D-04 (a parser that reads one table).

Three things in 43-CONTEXT.md do not hold as written:

1. **D-23's exact grant would make the loop case worse.** `npm run test:vitest` runs `vitest --coverage`, which starts
   watch mode and never ends [M]. Every refused npm call in cases-42 carried arguments, so an exact rule matches none.
2. **The two release suites cost about 7.60 USD, not 5.5** (computed from the release-37 prices). The whole of D-17 is
   about 19 USD.
3. **Two of the candidate red and refactor cases cannot count a test run** that uses the spellings the harness grants,
   so their `ran-tests` would fail for the wrong reason [M].

**Primary recommendation:** ten plans in one phase, text plans 1 to 6 in series and harness and case plans 7 to 9 beside
them, with the paid run last. Correct D-23's rule before plan 8.

## Architectural Responsibility Map

| Capability | Primary tier | Secondary tier | Rationale |
|------------|--------------|----------------|-----------|
| Rules a session follows | Shipped text (`plugins/tddux/skills`, `references`) | none | The session reads only this |
| Keeping rules in place | Text pins (`tools/evals/*.test.ts`, `check-skills.ts`) | Routing gate, hygiene check in `.claude/skills/*-workspace` | They fail when text drifts |
| Refusing a git undo | Hooks module (`plugins/tddux/hooks`) | Skill text | The text is the first defence, the guard the second |
| What a session may run in an eval | `suite.json` `allow` plus `tools/evals/slim.ts` | Permission mode | Under `dontAsk` the allow list alone decides |
| What a run set buys | `run-set.ts` `planRuns`, `eval.ts` `run` | `recheck.json` | D-22 |

## Q1. Does the procedure fit 5,000 tokens?

| Part of `tddux-green/SKILL.md` | Lines | Characters [M] |
|---|---|---:|
| Frontmatter | 1-20 | 1,593 |
| Title, introduction, reload rule | 21-32 | 554 |
| `## Two modes` | 33-46 | 1,074 |
| `## Doing the step` | 47-295 | 21,557 |
| `## Decision procedure` | 328-443 | 10,730 |
| Whole file | 1-466 | 39,172 |

- **Rule** [C, https://code.claude.com/docs/en/skills]: after a compaction Claude Code re-attaches each skill, "keeping
  the first 5,000 tokens of each", with 25,000 tokens shared by all.
- **Frontmatter** [M]: it does not count. The page does not say so, but the skill message in the cases-42 transcripts
  starts with a "Base directory for this skill" line and then the title, without frontmatter. The re-attached copies in
  this project's own transcripts start the same way.
- **Tokens** [M for the density, I for the total]: no tokenizer was used. The context grew by 0.28 to 0.36 tokens per
  character when a step skill loaded (cases-42 transcripts, both 5.6 models).

| What stands first | Characters | Tokens at 0.28 to 0.36 |
|---|---:|---:|
| Base line, introduction, reload rule, procedure | 11,400 | 3,200 to 4,100 |
| The same with `## Two modes` before it | 12,500 | 3,500 to 4,500 |
| The first row with frontmatter, if it did count | 13,000 | 3,650 to 4,700 |

- **Verdict:** it fits in every row. Pin a character limit: at most 13,500 from the title to the end of the procedure,
  which is about 4,900 tokens at the densest reading. That leaves about 2,200 characters for the new step 4.
- **Unknown:** which counter Claude Code uses for the cut. The transcripts store the full text. A session that compacts
  and then quotes the last line it still has would settle it.
- **Not covered by SKL-01:** `tddux-red`'s procedure starts at character 22,223 and `tddux-refactor`'s at 15,689 [M], so
  most or all of both is lost too. The review said "each Decision procedure" (`.planning/v0.2.0-LARS-REVIEW.md:53`).

## Q2. What step 4 decides today (D-03)

All lines are in `tddux-green/SKILL.md`. This table is the input of the check by a second reader.

| # | Situation | Outcome today | Lines |
|---|---|---|---|
| 1 | Before ranking | Open `transformations.md` once per reply, again when out of view | 381-384 |
| 2 | Naming a candidate | The name comes from the list, not from memory or the examples | 384-385 |
| 3 | The change matches a cue in `kinds.md` (change kinds only) | It is that kind, even if the list names part of it; never both | 385-390 |
| 4 | An outside ruling would fail or weaken a passing test | Leave that change off; skip no step; the leaf's sentence goes before the GREEN line | 390-393 |
| 5 | About to classify a change as a kind | Open its leaf first and use the row's move name | 393-394 |
| 6 | Matches neither list nor index | Dropped; when none is left, stop and name the change | 394-396 |
| 7 | Would fail done checks 2 to 6 | Dropped, after opening `green-done.md` | 396-397 |
| 8 | Checks 2 to 4 drop every candidate | List step 3's next strategy before any stop | 397-399 |
| 9 | None left, and at least one was dropped by check 5 alone | Not open: the not-open paragraph, no production edit | 399-402 |
| 10 | One is left although check 5 dropped a higher one | Open: rank what is left; step 7 decides a low-priority pick | 402-403 |
| 11 | The code already owns the behaviour | Reuse, before any transformation or other kind | 403-405 |
| 12 | A transformation and a kind both pass | The transformation when it computes a result for a new class of input; the kind when it routes to a computed result or raises the expected error | 405-408 |
| 13 | Data, mechanism or bounded loop, confirmed by its leaf | The kind, over the transformation | 408-410 |
| 14 | Two kinds pass | The one whose Nearest neighbor does not send to the other; neither or both: stop, naming both | 410-412 |
| 15 | A change kind is taken | Skip steps 5 to 7, make it as the leaf says, go to step 8 | 412-413 |

**Where sentences pull apart** (recorded, not repaired):

| # | One sentence | The other | Effect |
|---|---|---|---|
| a | 385-390: a matching change is that kind, "never both" | 405: a transformation and a kind both pass | Clear only if row 12 means two candidates |
| b | 408-410 lists three kinds that win; whole first green is not one | 432-435 says to take whole first green | Row 12 can send it to a transformation first |
| c | 412: a kind skips steps 5 to 7 | 432-435: step 7 exempts a kind | The exemption has nothing to exempt, but it is pinned on purpose |
| d | 403-405: reuse before any other kind | The mechanism leaf's Nearest neighbor calls some cases "not reuse" | Two answers for a platform call that exists |
| e | Reuse ranks first | It stands after the drops | A reader in order meets it late |
| f | 397-402 cover drops by 2 to 4 and by 5 alone | Nothing covers check 6 only, or 6 mixed with 2 to 4 | No outcome is stated |
| g | 270-272 and `green-done.md` 105-106: name the lower-priority of two transformations | `green-done.md` 107-109: `<move> + <move>` | Only the two-moves leaf (48-49) tells them apart |
| h | Rows 6 and 14 | The stop list, 241-262 | Same outcomes twice |

Pairs b, d and f have no single outcome today, so an ordered list has to choose one. D-08 declines changes of behaviour,
so each needs a written choice in the plan.

## Q3. Every copy of each fact

| Fact | Home | Copies | Difference in meaning |
|---|---|---|---|
| Finding and limiting the test command | New reference (D-05) | green 61-85, red 86-110, refactor 72-96 | None: six sentences identical and pinned |
| One plain command, no filter | Same | green 94-97, red 111-114, refactor 96-100 | **Finding:** only green says what to do when a runner prints no passed count (97-101) |
| No install | Same | green 226-228 and 142-145, red 114-116, refactor 103-105; `kind-reuse.md` 18 cites it | Only the step's name |
| No shell tool | Same | green 228, red 117-118, refactor 105-106 | None. UNRESOLVED-2 sits here |
| No undo through git | Same | green 225-226, red 247-250, refactor 102-103 | **Finding:** only red says to stop when the edits have left the conversation |
| Routing | Step 1 of each skill: green 330-357, red 282-308, refactor 206-235 | Prose: green 304-320, red 252-268, refactor 186-202; `red-green-refactor.md` 57-74; coach 29-46 | **Finding:** no prose section names tests for code that already works (a pin), and green's also omits a target without tests. Step 1 has both |
| Collaborator and default | `green-done.md` 59-76 | `seam-order.md` 13-16, green 209-223 and 399-402, leaves bounded-loop, mechanism, data, reuse, whole-first-green | See the next row |
| Seam order | `seam-order.md` | green 213-219 | **Finding:** "skipping level 3 when the new test passes nothing through that parameter" stands only in green. With `seam-order.md` 15-16 it leaves level 3 as a preparation only when no default works. This touches UNRESOLVED-1 |
| Deviation clause | `green-done.md` 116-132 | green 268-272, 392, 420-421, 428-429, 442, 449-450; leaves outside-ruling, two-moves, whole-first-green; `transformations.md` 31-32; coach 123-125 | **Finding:** green 269 is shorter than the three conditions of `green-done.md` 126-128 |
| Lower-priority name | `green-done.md` 105-106 | green 270-272, two-moves 48-49 | None |

Step 1 of each skill points at the prose heading "above" (green 332, red 283, refactor 207), so D-06 changes that
sentence too. `red-green-refactor.md` 57-74 is a fourth copy that D-06 does not name.

**Capitals** [M]. No grader, pin or script reads any of them except where the text below says so.

| Skill | Emphasis to lower | Keep |
|---|---|---|
| red | FAILING, FIRST, WRITING, RUN, SHARPEST, CLEAR | RED, GREEN, REFACTOR, PIN lines |
| green | FIRST, ASSUME, NAME, WHY | GREEN lines |
| refactor | NAMED (3), FIRST, CANDIDATE, STATE, REMOVES, ADDS, AWAY, NO, DECIDE, WITHOUT, OPEN (2) | `APPLY` and `DECLINE` |

`APPLY` and `DECLINE` (refactor 259-281, 311-313) are read by nothing, but they are the words of a verdict line, so keep
them for that reason. `OPEN the candidate refactoring's leaf` is pinned in `leaf-read-text.test.ts`; change both. The
capital in `Open references/transformations.md with the Read tool` is an ordinary sentence start and is pinned.

**Q1 to Q7** [C, 36-13-INSTRUCTION-REVIEW.md:121-127]:

| Item | Where | Proposal |
|---|---|---|
| Q1 routing sentence twice | `kind-mechanism.md` 18-21 and `kind-bounded-loop.md` 20-23, word for word | Point both at check 5 |
| Q2 level 3 in three places | See "Seam order" | `seam-order.md`; keep the skip clause's meaning there |
| Q3 long default sentence, "never exempt" | `green-done.md` 65-75 | Shorten; the sentence on a handed-on collaborator waits for UNRESOLVED-1 |
| Q4, Q5 overlapping pins | `loop-text.test.ts`, `green-kinds.test.ts` | One pin per rule, D-10 |
| Q6 check 4 repeats check 5 | `green-done.md` 50-52 | Point to check 5 |
| Q7 unwrapped lines | `green-done.md` 52 and 75, `seam-order.md` 16, both leaves | Wrap |

## Q4. What pins this text

Method [M]: a scratch clone, one change at a time, and the pins of the real checkout pointed at it. Before any change
all were green: `loop-text` 253, `green-kinds` 194, `leaf-read-text` 29, `shipped-contract` 94, four checkers and the
routing gate.

| Change | Breaks |
|---|---|
| Procedure to the front, before or after `## Two modes` | One: `check-skills.ts:400`, "`## Doing the step` must come before `## Decision procedure`", pinned in `check-skills.test.ts:80` and `:676` |
| `###` headings inside "Doing the step" | Nothing. Use `###`: a `## ` heading ends the section that the skill check reads |
| Prose routing sections removed (D-06) | `loop-text` 1 ("Setting a test aside" must be followed by `## RED vs`), routing gate 18 failures |
| Test-command rules moved (D-05) | `loop-text` 15, `shipped-contract` 1 |
| Capitals lowered | `leaf-read-text` 1 |
| `kinds.md` as two tables (D-04) | `green-kinds.test.ts` fails to load: `parseKindRows` drops one header only |

**Beyond the seven files that CONTEXT lists:**

- `tools/evals/check-skills.ts`, `green-kinds.ts` (the map of informal paragraph names, which D-02 changes),
  `guard-docs.test.ts` (README against the guard), `check-names`, `check-provenance`, `check-citations`.
- Red workspace: `tools/lib/routing/surfaces.ts` (three narrative surfaces), `routing-gate/ask-classes.ts:68-134`,
  `routing-gate/bindings.ts`, `evasions/{ask-class,claim,exhaustive,prose-region}-entries.ts`,
  `variants/build-variants.ts:95-98` with `check-variants.ts`, and the tests beside them.
- Refactor workspace: `check-hygiene.ts:27` holds `{ wide: 214, verbatim: 211 }`, and `check-hygiene.test.ts:197`
  compares it with the tree. The new reference file adds one to each.

**On a rewording** [I, from reading the pins]: nearly every row of `loop-text` and `green-kinds`, which ask for each
sentence exactly once. D-05 also meets `runOutputRule` (`check-skills.ts:68`), which wants the plain-command clause in
each "Doing the step". D-07 meets two pins that want a sentence in two files (`loop-text.test.ts:449` and `:576`).
SKL-04 meets `green-kinds.test.ts`, which reads the section by the heading `## Transformations are a heuristic`. D-04
also meets `:47`, `:185`, `:414` and `:535` there, and `README.md:191`.

**Names without a heading (D-02):** undo, not-open, run, checks and exception paragraph, "tests that were already red",
and the stop list. They stand in green 88, 90, 124, 135, 164, 189, 247-253, 362, 378, 401, 441; red 64, 73; refactor
115, 179; `green-done.md` 24, 76; and the leaves bounded-loop, condition-edit, data, fix-in-place, mechanism,
no-green-to-choose, outside-ruling, reuse and two-moves.

## Q5. The git forms (D-12)

| Guard refuses [C, `plugins/tddux/hooks/git-undo-rules.ts`, `undoes`] | Named in the skills |
|---|---|
| `checkout` when it overwrites files | yes |
| `restore`, unless it only unstages | yes |
| `stash` when it puts changes away | yes |
| `reset --hard`, `reset --merge` | yes |
| `clean` without a dry run | **no** |
| `switch --discard-changes` or `-f` | **no** |
| `checkout-index -f` or `-a` | **no** |
| `read-tree -u` | **no** |

`check-skills.ts:365-373` rejects `git checkout`, `git restore`, `git stash`, `git reset` and `git revert` spelled out
in a `SKILL.md`, and wants the phrase "never undo through git" there. So the list belongs in the shared reference, and
each skill keeps the phrase. `guard-docs.test.ts` shows how to compare a list with the guard's own keys.

## Q6. A fast-suite run before the change (SKL-05)

| Suite | Wall time [M] | Source |
|---|---|---|
| Container kata, whole suite | 0.9 to 2.0 s | full runs in the cases-42 transcripts |
| The same, first run in a new folder | 6 to 8 s | same |
| The same, scratch copy | 1.1 to 1.5 s, first run 9.4 s | timed here |
| Gilded Rose, all Vitest specs | 2.6 s, first run 7.8 s | timed here |
| srvx at a961c16 | 66 s and 56 s, with 9 failing and 123 skipped of 1,586 | timed here |
| Type check, for scale | 5.5 to 16 s | cases-42 transcripts |

The green step already runs the new test and its module's tests before the change (green 85-87), so the extra run only
adds the other modules. It costs about one second and one tool call in a kata, and about a minute in a real library.
The cost is not close to zero there, so D-15's default stands: do not add it. The srvx run also shows the gain that is
given up: nine tests are red before any change. The recorded green-36 sessions are not on this machine.

## Q7. The new case versions (D-16)

Common to all: a new suite folder with new case names, a hash row and a suite row in `apply-suites.test.ts` (tables at
:18 and :313), rows in `grader-patterns.test.ts`, fixtures in `evals/fixtures/graders`, and seeded runs in
`evals/fixtures/integrity` with `integrity.test.ts:41`. Patterns stand in `42-REVIEW.md`; do not retype them from here.

| Case | Changes | Template or overlay |
|---|---|---|
| Loop argument | `<br>` in the held-out spec (WR-01), `no-seam-stop` (WR-06), `no-skip` (IN-03), grant (D-23), `loopHeldOut` row at :622 | None |
| Container | `held-out/test/vitest/quote-held-out.spec.ts` expecting 165 (WR-02), `no-new-parameter` (WR-03), `no-preparation` (WR-06) | None. IN-02's test title would need a new overlay, template and `templates.test.ts` row: skip it, since no grade is wrong |
| Coach kind | `no-transformation-as-move` (WR-07) with its new rows | None |
| Near miss | `suite.json` gets `"scaffold": true`; add `case.yaml` and `scaffold.sh` that writes `src/invoice.ts` with the type error, as `coach-kind` does | None |

Harness, test-first:

- **F42-8:** `claudeCommand` (`plugin-eval.ts:20-24`) defaults to the npm install, pinned at `plugin-eval.test.ts:206`.
  Fall back to `~/.local/bin/claude.exe`, where the native program stands on this machine [M].
- **F42-6, second half:** `withNoInstallSpellings` (`slim.ts:63-71`) lacks `npx --no-install`, which the skills allow.
  One recorded call was refused for it [M]. Adding it widens the grants of every slim suite.

## Q8. The paid run (D-17 to D-20)

**Permission mode and grants of the release run** (D-20):

| Suite | Mode | Grants |
|---|---|---|
| `apply-tddux-green-v3` | auto [C, `evals/results/safety-39/FINDINGS.md:62`: every earlier run set] | `Edit(app/gilded-rose.ts)`, plugin read, `npx vitest *`, `npx tsc *` |
| `doing-tddux-green` | `dontAsk` [M on a cases-42 trace, I for release-37] | `Write`, `Edit`, no shell |

Slim runs now use `dontAsk` with more spellings granted. So the apply rows differ from the release run in model,
permission mode, grants, CLI version and machine, besides the text. The report has to name them. The raw release runs
are not on this machine.

**Which red and refactor cases fit** [M, spellings tried on each `ran-tests` pattern]:

| Case | Fits | Why |
|---|---|---|
| `apply-tddux-red-srvx-v4-r1` | yes, as it is | Counts every granted spelling |
| `apply-tddux-red-v2-r1` | no | Rejects `npx --no`, `npm exec --no` and `node_modules/.bin` |
| `apply-tddux-refactor-v2-gr4` | only as a new `-v3` | Same defect; take `ran-tests` from `apply-tddux-green-v3` |
| `doing-tddux-red-*`, `doing-tddux-refactor-*` | no | No shell, so they do not show the rules that D-05 moves |

**Price.** Counts are Sonnet plus Opus, prices Sonnet / Opus.

| Suite | Runs | USD per run | USD | Basis |
|---|---:|---:|---:|---|
| `doing-tddux-green-01` | 8 + 5 | 0.1789 / 0.4057 | 3.46 | release-37 estimate |
| `apply-tddux-green-v3-conjured` | 8 + 5 | 0.1876 / 0.5288 | 4.14 | release-37 estimate |
| `apply-tddux-red-srvx-v4-r1` | 3 + 3 | 0.17 / 0.37 | 1.62 | Sonnet from safety-39, Opus assumed (A2) |
| `apply-tddux-refactor-v3` | 3 + 3 | 0.25 / 0.65 | 2.70 | assumed (A2) |
| Loop argument, new version | 3 + 3 | 0.38 / 0.70 | 3.25 | cases-42 plus 25%, since tests will run |
| Container, new version | 3 + 3 | 0.2098 / 0.3867 | 1.79 | cases-42 |
| Coach kind, new version | 3 + 3 | 0.1507 / 0.3118 | 1.39 | cases-42 |
| Near miss, new version | 3 + 3 | 0.08 / 0.17 | 0.76 | cases-42 times 2, since it now has a file |
| **All** | **62** | | **19.11** | hard stop at 1.5 times: 28.67 |

cases-42 cost 0.79 of its price, so about 15 USD is likely. The two release suites alone are 7.60 USD. Lars's "1-2: OK"
of 2026-12-31 answered a recommendation that said about 5.5 USD.

**Reading it** (D-18): put the `rel-doing` and `rel-apply` rows of `release-37/RESULTS.md` into the new `run-set.json`
as record rows. Doing rows are all 8/8 and 5/5. Apply rows below full are Sonnet `count-matches`, `edited-production`,
`green-line` and `held-out-passes` 7/8, and Opus `count-matches` 4/5 and `leaf-read` 3/5.

**D-05's count has no grader.** No suite records whether the new reference was opened. Count the Read calls in the
transcripts with a small script. This is the number that says whether the move lost the rules.

**This machine:** set `_TDDUX_INTERNAL_EVAL_SLIM_ROOT` and `_TDDUX_INTERNAL_EVAL_CLONES` (the defaults name drive D:).
The srvx template is built; `gilded-rose-ts-conjured-red-green` and `gilded-rose-ts-green` are not. Do not change
anything under `evals/tddux*` between parts.

## D-22. The recheck list

Today `aggregate` writes the file (`eval.ts:396`) and `planRuns` raises the count (`run-set.ts:218`, `:238`) for every
command, so the next `run` buys the extra runs, and the next `aggregate` calls the set partial (42-REVIEW WR-05).

**Smallest change:** leave the count in `planRuns`, and mark a planned run as a recheck when its number is above the run
set's own count. Then in `eval.ts`:

1. `run` (:421-423) leaves marked runs out unless the command has a new flag `--recheck`, and prints how many it left out.
2. `aggregate` leaves out a marked run whose folder does not exist.

`rerun`, `resume` and `regrade` name their folders, so they stay as they are. Changing `planRuns` itself would lose
recheck results that are already paid for.

| Tests on today's behaviour | Effect [I] |
|---|---|
| `run-set.test.ts:673`, `:684`, `:707`, `:724` and `names.test.ts:43` | Counts stay; an exact comparison of planned runs would need the new mark |
| `aggregate.test.ts:94`, `:111`, `:451`, `:541` | Stay green |
| `eval.test.ts:649` | Its second `aggregate` runs with unpaid rechecks: check the expected output |
| `eval.test.ts:359` | The usage line must name the new flag |

No test shows that `run` buys rechecks. That is the first red test.

## D-23. The npm grant

**The claim that it adds no reach is right** [I, from the grants]. The session may edit `test/**` and run
`npx vitest *`, so its test code can already do anything, including writing `package.json`. The kata has no
`pretest:vitest` or `posttest:vitest` script and no `.npmrc` [M].

**The exact rule itself does not work:**

- `test:vitest` is `vitest --coverage`. Run as `npm run test:vitest`, it printed "Watching for file changes..." and was
  still running when it was stopped after 213 seconds [M]. With `CI=1` it ends, but `run-slim` passes on only a fixed
  list of variables, and `CI` is not one of them [C].
- A rule without `*` "matches one exact command" [C, https://code.claude.com/docs/en/permissions].
- cases-42 holds 12 refused npm calls, 5 in the loop case and 7 in the container case [M]. Eleven were
  `npm run test:vitest -- --run ...`, one was `-- run -t ...`, and none was the bare command.

**Proposal:** `Bash(npm run test:vitest -- --run *)`. It still names one script, it asks for a single run, and it gives
the same reach as `npx vitest *`, which the suite already has. D-23 says "no wildcard", so this needs a change to the
decision (open question 1).

**The check:** `forbiddenRules` (`apply-suites.test.ts:116-122`) stays as it is and keeps catching every npm rule. The
row assertion at `:337` compares with an empty list; give the one new suite its expected list of exactly this rule.

## Q9. Plans

| Plan | Holds | After |
|---:|---|---|
| 1 | Situation table checked by a second reader; oracle questions; the choices for pairs b, d and f | - |
| 2 | Shared reference for run rules and the undo list (D-05, D-12) | 1 |
| 3 | One routing home (D-06) with the routing gate, evasions and variants | 2 |
| 4 | Collaborator, seam and deviation homes, Q1 to Q7, transformation sentences, F42-4 (D-07, D-08, D-13, D-14) | 3 |
| 5 | Green restructure: order, headings, step 4, character limit (D-01 to D-03) | 4 |
| 6 | `kinds.md` tables, coach, capitals (D-04, D-09, D-11) | 5 |
| 7 | Harness: D-22, F42-8, `npx --no-install` | - |
| 8 | Loop and container versions | 7 |
| 9 | Coach, near miss and refactor versions | 8 |
| 10 | SKL-05 record, dry run, paid run, reading | 6, 9 |

Each of plans 2 to 6 runs the four instruction reviews of D-21 on its own text. It fits ten plans with no room to spare.
If it splits, split after plan 6: text first, then harness, cases and run, since the second part needs only the final
text commit. A yes on UNRESOLVED-1 adds a rule and a case, and that is the moment to split.

**Blocked:** UNRESOLVED-1 blocks the sentence in check 5 (Q3 in plan 4), removing the not-open route, and the case for
CASE-01. UNRESOLVED-2 blocks the wording for a refused shell in plan 2's reference and in the GREEN line. Neither blocks
a whole plan.

## Standard Stack

No new library. Node.js 26.15.1 runs the `.ts` files directly, with `node:test`, `zod` and Claude Code 2.1.358.
**Package Legitimacy Audit:** none needed, nothing is installed.

## Architecture Patterns

```text
SKILL.md loads --> title, reload rule --> procedure (kept after a compaction)
                                             |
        step 1 routes: red | green | refactor | none
                                             |
        step 4 --> transformations.md, kinds.md --> leaf
                                             |
        before the first run --> shared run rules (new reference)
                                             |
        step 8 --> green-done.md --> seam-order.md when the code is not open
```

- **Pin and text in one commit.** Change the pin first, see it fail, then move the text.
- **A limit stays, its detail moves.** Each skill keeps one sentence that protects the user.
- **Avoid:** a `## ` heading inside "Doing the step", an edit in a pinned suite, a pin removed without naming its rule.

## Don't Hand-Roll

| Problem | Use instead |
|---|---|
| Reading a section or folding text | `shipped-text.ts`, `step-skills.ts`, `green-kinds.ts` |
| Trying a text change without touching the repository | a clone, `_TDDUX_INTERNAL_EVAL_REPO` and `RGR_ROUTING_ROOT` |
| Judging a rate against the release run | record rows and `aggregate.ts` |
| Comparing a list with the guard | the way `guard-docs.test.ts` does it |

## Runtime State Inventory

| Category | Found | Action |
|---|---|---|
| Stored data | Recorded results name suites and leaves; D-04 keeps the leaf paths | None |
| Live service config | None: the plugin has no service | None |
| OS-registered state | None: nothing registers a skill text | None |
| Secrets and env vars | Only the `_TDDUX_INTERNAL_EVAL_*` variables; no rename | None |
| Build artifacts | Placement variants under the red workspace go stale after a text change; eval stages are made per commit | `check-variants.ts build` |

## Common Pitfalls

1. **`npm run test:vitest` hangs.** Warning sign: "Watching for file changes".
2. **Grader patterns older than the grants.** Try every granted spelling on `ran-tests` before paying.
3. **The reload rule must stay in front.** It tells a session that lost the rest to load the skill again, and the
   procedure points into the text after the cut.
4. **A `run` after an `aggregate`, before D-22 lands,** buys the recheck runs.
5. **A new reference changes two counts** in `check-hygiene.ts`.

## Code Examples

The limit test (a sketch, not run; `skillText` is exported by `tools/evals/shipped-text.ts:14`):

```ts
test('the decision procedure of tddux-green ends within the text a compaction keeps', () => {
  const text = skillText('tddux-green');
  const start = text.indexOf('\n# tddux-green');
  const procedure = text.indexOf('\n## Decision procedure');
  const end = text.indexOf('\n## ', procedure + 1);

  assert.ok(start !== -1 && procedure > start && end > procedure);
  assert.ok(end - start <= 13_500, `${String(end - start)} characters`);
});
```

## State of the Art

Slim runs changed from auto mode to `dontAsk` in Phase 39, after the release run. The eval models changed from 5.5 to
5.6 in Phase 42.

## Assumptions Log

| # | Claim | Section | Risk if wrong |
|---|-------|---------|---------------|
| A1 | 0.36 tokens per character is the densest reading, and Claude Code counts in a similar way | Q1 | The limit is too loose; the margin is about 100 tokens at the limit, about 900 today |
| A2 | A refactor run costs 0.25 / 0.65 USD, and an Opus red run 0.37 USD | Q8 | A few USD, under the stop |
| A3 | The release doing runs used `dontAsk` | Q8 | One more difference to report |
| A4 | The evasion and variant files break with D-06 as their names suggest; they were not run on the changed text | Q4 | Plan 3 is larger |

## Open Questions

1. **D-23's rule.** An exact script grant matches no recorded call and can hang. Recommendation:
   `Bash(npm run test:vitest -- --run *)`.
2. **The amount.** Does the approval that named about 5.5 USD cover about 19 USD, with a stop at 28.67? Recommendation:
   put the number in front of Lars before the first run. The two release suites alone, 7.60 USD, are also above it.
3. **UNRESOLVED-1 and UNRESOLVED-2** wait for Lars, as in 43-CONTEXT.md.
4. **The red and refactor procedures** also fall outside the 5,000 tokens. Recommendation: record it for the backlog,
   not this phase.
5. **For the oracle (D-13):** is an expression over arguments `constant -> scalar`? Does a built-in method call count as
   the function call of `expression -> function`?

## Environment Availability

| Dependency | Available | Note |
|---|---|---|
| Node.js, Claude Code | yes | 26.15.1; 2.1.358, native install |
| Clones of the kata and srvx | yes | under `C:/projects/github` |
| Templates | one of three | the other two are built before the run |
| Raw runs of release-37 and green-36 | no | committed records only |

## Validation Architecture

| Property | Value |
|---|---|
| Framework | `node:test` on Node.js 26 |
| Quick run | `node --test tools/evals/loop-text.test.ts tools/evals/green-kinds.test.ts tools/evals/leaf-read-text.test.ts tools/evals/shipped-contract.test.ts` |
| Checkers | `node tools/evals/check-skills.ts`, `node .claude/skills/tddux-red-workspace/tools/check-rgr-routing.ts`, `node .claude/skills/tddux-refactor-workspace/tools/check-hygiene.ts` |
| Full suite | the `check` script of each tool folder, in CI after a push |

| Req | Behaviour | Type | Check | Exists |
|---|---|---|---|---|
| SKL-01 | Procedure ends within 13,500 characters of the title | unit | new test in `leaf-read-text.test.ts` or a file beside it | Wave 0 |
| SKL-01 | Order of sections | unit | `check-skills.test.ts:80` and `:676`, changed first | change |
| SKL-01 | Step 4 keeps today's outcomes | review | second reader against the Q2 table | manual: meaning, not wording |
| SKL-01 | Two tables in `kinds.md` | unit | `green-kinds.test.ts` with a two-table parser | change |
| SKL-01 | Every named paragraph has a heading | unit | new test over all shipped Markdown | Wave 0 |
| SKL-02 | One home for each rule | unit | holder tests as `shipped-contract.test.ts:289-307` does for the seam order | Wave 0 |
| SKL-02 | The undo list matches the guard | unit | new test against the keys of `undoes` | Wave 0 |
| SKL-02 | No capitals as emphasis | unit | allow-list of capital words per skill body | Wave 0 |
| SKL-03 | Q1 to Q7 each fixed or declined | record | table in the plan summary | manual |
| SKL-04 | The coach heading names the classification | unit | `green-kinds.test.ts`, by the new heading | change |
| SKL-05 | The number and the decision are recorded | record | findings or summary, from Q6 | manual |
| MEAS-01 | No unseen purchase | unit | `eval.test.ts`: `run` after `aggregate` starts nothing | Wave 0 |
| MEAS-01 | The rows read against release-37 | eval | `eval.ts aggregate` with record rows | paid |

Per task: the quick run and the checkers. Per plan: the same plus the changed test files. Before the paid run: CI green
on the exact plugin commit, and a dry run with stand-ins.

## Security Domain

| ASVS | Applies | Control |
|---|---|---|
| V2, V3, V6 | no | No login, session or cryptography |
| V4 Access control | yes | Suite grants under `dontAsk` |
| V5 Input validation | yes | `zod` for `recheck.json` and suites |

| Threat | STRIDE | Mitigation |
|---|---|---|
| An aggregate enlarges a paid set (D-22) | Elevation of privilege | `--recheck` asked for by name; test that a plain `run` buys nothing |
| A wider npm grant (D-23) | Elevation of privilege | One script and `--run`; no edit right on `package.json`; `forbiddenRules` unchanged |
| A session does not open the shared reference and loses the install and download limits (D-05) | Tampering | One limit sentence stays in each skill; openings counted in the paid run |
| Text that invites a way around a refusal (F42-5) | Elevation of privilege | Waits for UNRESOLVED-2 |

## Project Constraints (from CLAUDE.md and AGENTS.md)

- ASCII only; the only address in committed files is larsbrinknielsen@gmail.com.
- Skills stay under 500 lines (green has 466); no `version` or `allowed-tools` in skill frontmatter.
- Every text change passes `/lars-review-agent-instructions`, `plugin-dev:skill-reviewer` and both
  `thermos-experimental` reviewers.
- Heavy suites and mutation runs go to CI; eval parts take the shared lock, at most 30 minutes each.
- The book store is read only by the `oracle` agents.
- Code review is a required gate before the phase closes.

## Sources

**Primary:** the files named above at 6b963d2f; cases-42 transcripts on this machine; scratch-copy runs of this session.
**Web:** https://code.claude.com/docs/en/skills and https://code.claude.com/docs/en/permissions, fetched 2026-12-31.
**Weak:** none used.

## Metadata

**Confidence:** pins HIGH (run); size HIGH for characters, MEDIUM for tokens; prices MEDIUM; plan count MEDIUM.
**Valid until:** the next change to `plugins/tddux` or `tools/evals`.

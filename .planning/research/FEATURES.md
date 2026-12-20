# Feature Research

**Domain:** the green step of red-green-refactor TDD in the `tddux` Claude Code plugin (milestone v0.1.2, the
`tddux-green` skill)
**Researched:** 2026-12-13
**Confidence:** MEDIUM-HIGH. The oracle answers agree on the green-done checks and on the green/refactor boundary
(HIGH). The non-TPP green kinds rest on the field triage plus partial oracle coverage (MEDIUM). The skill-split
question is a packaging trade-off the books do not settle (MEDIUM, a recommendation only).

Source labels used below:

- `[O:bw]` ORACLE-beck-written.md, `[O:bb]` ORACLE-beck-blog.md, `[O:talks]` ORACLE-talks.md, `[O:cc]`
  ORACLE-clean-code.md, `[O:99]` ORACLE-99-bottles.md, `[O:r2]` ORACLE-refactoring-2e.md. Lars 2026-12-13: "the oracle
  is the most important researcher and the most authorative source". A point marked "oracle's inference" is the
  oracle's own reading, not the book's text.
- `[F:Dn]`, `[F:B7]` and so on: lz-tdd-field-triage-2026-11-24.md (theme ids). `[F:O79]`, `[F:S73]`: the stryker
  ledger entry the triage cites (`lz-playwright-test/docs/filings.md`), read for detail on 2026-12-13. `[F:K8]`,
  `[F:J1]`, `[F:H5]`: the lz-gardener ledger entries the triage cites.
- `[TPP blog]`: Martin, "The Transformation Priority Premise" (cleancoder.com), read through WebFetch 2026-12-13,
  MEDIUM (a model summary, checked only for the points used here).
- `[shipped]`: the current text under `plugins/tddux/`, read 2026-12-13.
- `[Claude]`: Claude's own inference, not from a source.

## What the green step lacks today (measured from the shipped text)

- `tddux-tpp` ranks only the 14 TPP transformations, and its GREEN line demands a list number and name
  (`GREEN: <number> (<transformation>)`). A green with no transformation gets an invented label: the field logged
  `(constant -> scalar)` and `(expression -> function)` as "the closest" for mechanism swaps `[F:O154]`, and invented
  labels for literal-only changes `[F:O36]` `[shipped]`.
- Martin himself says the list is not exhaustive ("There are likely others") and frames the ordering as a premise he
  doubts in places `[TPP blog]`. The triage's verdict on theme D: "a scope statement plus a small set of named non-TPP
  green kinds, not ~30 new rungs" `[F:D]`.
- The plugin-wide reference already says the three green-bar strategies (Fake It, Triangulate, Obvious
  Implementation) "belong to the green step, and tddux-tpp is the skill that owns that step", but `tddux-tpp`'s
  procedure never chooses among them `[shipped: references/red-green-refactor.md, tddux-tpp SKILL.md]`.
- Done means "every test in those module runs passes" (the new test's module plus any module a candidate changed). No
  neighbouring specs, no lint, type check or formatter `[shipped]`; the field broke tests and lint exactly there
  `[F:K8]` `[F:H5]` `[F:J1]` `[F:O81]`.
- A failed candidate is undone and the next one tried once, then the step stops. There is no "right move, one wrong
  detail, fix it in place" `[F:O121]` and no green that needs two moves `[F:O79]` `[F:O150]` `[shipped]`.
- Preparatory refactoring has no route: step 7 only names, after the low-priority green, a refactoring that would have
  opened a simpler path, and "you never edit the test or refactor on a red bar here" `[shipped]` `[F:C6]` `[F:B12]`.
- `tddux-red` step 5 already owns changing earlier expectations ("the edited tests are the red, so the green step
  never meets an old test asserting the replaced behavior") `[shipped]`. The green step has no rule for the case the
  red step missed, which the field hit repeatedly `[F:B7]` `[F:O125]` `[F:O165]`.

## Feature Landscape

### Green-done checks (what "green done" must check)

The oracle answers agree on most of these. This is the strongest part of the research, and every option for the skill
split needs it.

| Id | Check | Category | Oracle agreement | Field | Complexity |
|----|-------|----------|------------------|-------|------------|
| GD-1 | The new test passes AND every earlier test passes, "for real" | Table stakes | All six: Canon TDD `[O:bw]` `[O:bb]`, "all, not a fraction" with agents `[O:talks]`, first simple-design rule `[O:cc]` Ch.12, every variant tested and passing `[O:99]` Ch.2, adding function ends when the test passes `[O:r2]` | - | LOW (exists) |
| GD-2 | Run scope wider than the module: every spec that covers the changed functions, and the whole fast suite when it is cheap enough | Table stakes | Beck's agent prompt: run all tests except long-running ones every time `[O:bb]` 2025-06-25; earlier tests passing shows no collateral damage `[O:bw]`; run tests for the code at hand often, whole suite at least daily `[O:r2]` Ch.4 | `[F:K8]` push change broke three race tests in another spec; `[F:J1]`; `[F:B8]` slow specs need a filtered run | MEDIUM (choosing scope; slow suites) |
| GD-3 | No test weakened: never delete, skip, comment out or edit a test, never delete an assertion, never paste computed actuals into expected values | Table stakes | `[O:bw]` `[O:bb]` Canon TDD; locked tests, expected values set before the program `[O:talks]`; turning off failing tests is an overridden safety `[O:cc]` Ch.17; hard-code expected output, never generate it `[O:99]` | Agent failure mode, all three projects' ledgers (A themes) | LOW (mostly exists in `tddux-tpp`) |
| GD-4 | No fake left standing at the goal's end, and no input-memorizing table as the implementation | Table stakes | Faking is encouraged "but not stopping there" (TCR) `[O:bb]`; Beck deleted an agent's lookup-table implementation `[O:talks]`; genies fake large parts `[O:bb]` 2025-05-12. Fake It is a valid step inside a loop `[O:99]` Ch.2 `[O:bw]` | `[F:O96]` a stand-in green lived one or two cycles | LOW-MEDIUM (needs the loop's goal to judge "end") |
| GD-5 | No unasked behaviour: write only what the failing test demands | Table stakes | Third law `[O:cc]` Ch.9; unasked functionality is a warning sign `[O:bb]` 2025-06-25; act as if you know only what the tests demand `[O:99]` Ch.2 | `[F:O166]` a moved body brought two branches no red asked for | LOW |
| GD-6 | No refactoring in the green; mess may stay | Table stakes | Two hats `[O:bw]` `[O:bb]` `[O:r2]`; mess allowed until refactor (Cooper, Metz) `[O:talks]`; Ch.12 rule order `[O:cc]`; no design while red `[O:talks]` | - | LOW (exists) |
| GD-7 | Earlier expectations are not changed by the green; a needed change goes back to the red step | Table stakes | Change expected values before the program, never after `[O:talks]`; a changed requirement's red edits the existing expected output `[O:99]` Ch.6; never weaken assertions to get green `[O:bb]` | `[F:B7]` `[F:O76]` `[F:S42]` `[F:S70]` | MEDIUM (a hand-back mid-step) |
| GD-8 | House checks on the changed files: type check, lint, formatter, then the tests again | Table stakes (oracle partial) | Commit only when every compiler and linter warning is resolved `[O:bb]` 2025-06-25. Formatting: not covered in any oracle file | `[F:H5]` lint rejected the green only at the end; `[F:O81]` `[F:S75]` the formatter changed what a test reads | LOW-MEDIUM (find the commands, as the test command is found today) |
| GD-9 | Fixture search when a green tightens a parser, validator or precondition: search the specs for literal inputs to it | Differentiator | None direct. Nearest: one behaviour change turning many tests red is a design cost `[O:bb]` | `[F:J1]` `[F:G11]` (gardener, three instances) | MEDIUM |
| GD-10 | The report line names the move, also for a green outside the TPP list | Table stakes | Named moves chosen by judgment `[O:bw]` section 6 | `[F:A2]` `[F:O36]` `[F:O154]` `[F:S53]` | LOW (format) but every grader that parses `GREEN:` is touched |

Two oracle notes bound these checks. Clean Code adds that passing tests alone do not make a function done: understand
why it works, then refactor `[O:cc]` Ch.17. That second half belongs to the refactor step, so it is not a green check.
Beck's speed numbers (under a second best, a minute is a context switch) argue for GD-2 choosing scope by cost, not
for "always the whole suite" `[O:bb]`.

### Green strategies (how big a step to take)

| Id | Feature | Category | Oracle evidence | Complexity | Depends on |
|----|---------|----------|-----------------|------------|------------|
| ST-1 | Choose the strategy by confidence: Fake It (the default habit), a small generalizing step, or Obvious Implementation only for a very small leap the agent is sure of; fall back the moment "obvious" proves wrong | Table stakes | The three Green Bar Patterns, Obvious Implementation limited to small leaps `[O:99]` Ch.2; gears chosen by confidence, shift down when untested speculative code appears (Cooper) `[O:talks]`; leap versus succession `[O:bw]` `[O:bb]`. The *TDD by Example* text is not in the store, so the book's own wording is unconfirmed `[O:bw]` gap | LOW-MEDIUM | the shared reference's "Green-bar strategies" section, which names the three today |
| ST-2 | TPP ranking for a green that generalizes data or control flow | Table stakes (exists) | Hard-code then generalize: constant -> expression -> parameter -> recursion, framed as spotting structure, with no priority order `[O:bw]` `[O:bb]`. No oracle source ranks code changes; TPP is in none of the books read `[O:cc]` `[O:99]` | none new | `tddux-tpp` steps 3 to 7 and references/transformations.md |
| ST-3 | Stuck, or a step too big: break it smaller, back up and reorder tests, accept two reds for a while, or take a larger test that stays red | Table stakes (exists in part) | `[O:bw]` `[O:bb]` 2024-07-01, 2024-03-29; too much reverted means write less between greens (TCR) `[O:bb]` | MEDIUM | `tddux-tpp` step 7 impasse and `tddux-red`'s skip-and-simpler-test loop |
| ST-4 | Shameless Green judgment: tolerate duplication until the abstraction shows; judge candidates by understandability, domain visibility, then metrics | Differentiator | `[O:99]` Ch.1, 2, 6 | MEDIUM | tie-breaks (GK-8) |

### Green kinds outside TPP (theme D and the green entries filed elsewhere)

Each kind is named so the skill can recognise it, pick a move and report it. None gets a priority rung.

| Id | Kind of green | Category | Complexity | Oracle evidence | Field evidence | Depends on |
|----|---------------|----------|------------|-----------------|----------------|------------|
| GK-1 | Error and exception paths: throw, catch, retry, restore-and-rethrow, translate a library's exception, guard at a trust boundary | Table stakes | MEDIUM | Write the try/catch/finally first and drive it with tests that force the exception, then fill the handler; exception translation; Special Case object; wrap third-party APIs `[O:cc]` Ch.7, Ch.8. Least code that throws, narrowing the type later as a refactoring `[O:cc]` Ch.7. Beck: just another test-list item, no special move `[O:bw]` `[O:bb]` `[O:talks]`. Martin logs an input check as (unconditional -> if) `[TPP blog]` | `[F:D1]` `[F:O90]` `[F:S83]`; trust-boundary guards where the choice is where the parse happens `[F:O15]` `[F:S14]` | `tddux-red`'s not-implemented stand-in, which already throws |
| GK-2 | Editing an existing condition: widen, narrow, add a disjunction, remove a clause | Table stakes | LOW as a named kind; MEDIUM-HIGH with the open/closed gate (PR-1) | Adding another branch is shown as the wrong move; first ask "is the code open to this requirement?" `[O:99]` Ch.3, Ch.6; the same refactor-first route in Metz's talk `[O:talks]`. A direct edit would also have met the requirement; openness was a choice `[O:99]` Ch.6. A new branch is new behaviour and needs its own test (Cooper) `[O:talks]` | `[F:D2]` `[F:O37]` `[F:O54]` `[F:O77]` `[F:S48]` `[F:S71]`; a green widened on purpose so the next case narrows it `[F:O140]` | PR-1 (preparatory refactor route) |
| GK-3 | Reuse what exists: call an existing predicate, function or the library that already provides the behaviour | Table stakes | LOW-MEDIUM | Copied, reused or generated code is fine while getting to green; do not test-drive third-party code (Cooper) `[O:talks]`. Delegate to the code that owns the behaviour instead of re-copying it `[O:99]` Ch.2 | `[F:D3]` `[F:O67]` `[F:S61]`; a stand-in replaced later by the library's own error `[F:O96]` `[F:S89]` | GD-5 (check the reused code's other branches are pinned, `[F:S61]` red side) |
| GK-4 | Move tested code from elsewhere to satisfy the red | Differentiator | MEDIUM | Not covered as a green move; Move Function is a refactoring `[O:r2]` | `[F:O166]`: the move over-generates; branches no red asked for end up as test-after | GD-5; `tddux-red` for the extra branches' reds |
| GK-5 | Introduce a collaborator or seam (a new object, an injected dependency, a wished-for interface with a fake) | Table stakes as a route, not as a green move | HIGH | Creating a seam is itself refactoring, done under the refactoring hat, never on a failing test `[O:r2]`; seams are design and structure work, not green moves `[O:bb]`; Extract Class by recipe, then inject; the requirement is then met by a new role player `[O:99]` Ch.8; wished-for interface, test against a fake, Adapter later `[O:cc]` Ch.8 | `[F:D3]` `[F:B12]` `[F:C6]` | PR-1; `tddux-refactor`; `tddux-red`'s message-matrix and seams stance leaves |
| GK-6 | Mechanism, timing, order, platform hook: the test pins how something happens, not how general it is | Table stakes | LOW | Not covered as a move. I/O adapters are built against the SDK and regression-tested after (Cooper) `[O:talks]` | `[F:D4]` `[F:O33]` `[F:O35]` `[F:O154]` `[F:S32]` `[F:S33]`: the choice is between mechanisms, made by running the test against each; the label adds nothing | report-line format (GD-10) |
| GK-7 | Change of representation (text replacement to a parse, one structure to another) | Differentiator | HIGH | Parallels: old and new side by side, compiling and passing at every step; the one-to-many template `[O:bw]` `[O:bb]` 2023-10-09 | `[F:O101]` `[F:S93]` | ST-3; `tddux-red` test selection (a test that forces the final representation first) |
| GK-8 | Data, templates, schemas, documents, config: the subject is not code, or the value is given in full by the spec | Table stakes | LOW | Not covered by Beck `[O:bw]` `[O:bb]`. Metz extracts a name-to-class table during refactoring, not green `[O:talks]`; a Data Clump is a missing concept `[O:99]` Ch.6 | `[F:D5]` `[F:O36]` `[F:O59]` `[F:O80]` `[F:O93]` `[F:O119]` `[F:S53]` `[F:S74]` `[F:S86]`: the failure output drives the edit; a row added to an existing table-driven rule is data | GD-10 |
| GK-9 | A first green that must be a whole parse, component or engine | Table stakes | MEDIUM | An early test may sit high with a simple first implementation refined later; stubs so it compiles `[O:bw]` `[O:bb]` 2007; a big first step through the public API is fine when its span is comfortable (Cooper) `[O:talks]`; leap when the target is known `[O:bb]` | `[F:D6]` `[F:O28]` `[F:O68]` `[F:O78]` `[F:S27]` `[F:S62]`: the smallest working slice through every layer, then pin details with synthetic inputs | `tddux-red` (prefer a first test crossing few layers); conflicts with the current impasse hand-back, which would send it back for a simpler test |
| GK-10 | A loop that waits on I/O or time gets its bound in the same green | Table stakes | LOW | Not covered | `[F:D7]` `[F:O42]` `[F:S38]`: the unbounded "simplest" green hangs the suite instead of failing a test | `tddux-red`'s hang and crash reds `[F:B4]` |
| GK-11 | Ties between equally small candidates | Differentiator | MEDIUM | No rule in Beck: "a couple of options" `[O:bw]` `[O:bb]`. Compare metrics, then prefer the version that hides no unnamed concept; a shorter passing green was rejected for misrepresenting the domain; try competing recipes, keep one, revert the rest `[O:99]` Ch.2, Ch.6 | `[F:D8]` `[F:O55]` `[F:S49]`: where the change lands (inside a pipeline callback, one side of a range) | ST-4. The field's other reading, "prefer the candidate right for cases the test did not name", conflicts with GD-5 (see Anti-Features) |
| GK-12 | No green to choose: test-after, mutant-killing and finding-driven guards that pass on arrival | Table stakes as a route | LOW | A new test that passes at once is fine `[O:talks]`; a defensive check written without a test means a behaviour test is missing (Cooper) `[O:talks]` | `[F:D9]` `[F:B1]` `[F:O38]` `[F:S35]` | `tddux-red` owns PIN and the false green; `tddux-tpp` already stops on "the new test already passes" |
| GK-13 | One red needs two moves, or a companion change in another function | Table stakes | MEDIUM | Live with two reds for a while, back up, reorder, smaller tests `[O:bb]` 2024-07-01; a smaller path almost always exists `[O:bb]` TCR | `[F:O79]` `[F:S73]`: rerun after the move, name the second reason, take the next move, log both; `[F:O150]` | ST-3; GD-10 (a line that names more than one move) |
| GK-14 | The right move with one wrong detail: fix the detail in place rather than undo and pick another candidate | Table stakes | LOW | Not covered directly; "make it run, make it right" `[O:bb]` | `[F:O121]` | changes `tddux-tpp`'s undo rule |
| GK-15 | The smallest move over-generates across a case table, so the green must take the whole rule | Differentiator | MEDIUM | Leap when you know what the general case must do `[O:bw]` `[O:bb]` | `[F:O165]` | GK-9, ST-3 |
| GK-16 | An outside ruling (a brief, a review) conflicts with the top candidate or with pinned outcomes | Table stakes | LOW | Pinned tests as evidence: never weaken them `[O:bb]`; no oracle source on rulings | `[F:O125]` `[F:O146]`: the worker took the pinned outcomes as the stronger evidence and reported the departure | GD-7 |
| GK-17 | Port: a reference implementation exists; its limits become a pinned table and only missing behaviour is driven | Future | MEDIUM | Not covered | `[F:O75]` `[F:S69]` (one project) | `tddux-red` |

### The green/refactor boundary (preparatory refactoring)

| Id | Feature | Category | Complexity | Evidence |
|----|---------|----------|------------|----------|
| PR-1 | "Is the code open to this change?" gate before the green; when not, set the failing test aside, refactor on a green bar, then return to the red and make the easy change | Table stakes | HIGH | The open/closed flow: open -> write the code; not open but you know how -> refactor first; you do not know how -> remove smells one at a time until a path appears; never move code and add features in one step `[O:99]` Ch.3, Ch.6. Preparatory refactoring is the best time to refactor, done under the refactoring hat; never refactor while any test fails `[O:r2]` Ch.2, Ch.4. Refactor to prepare comes after the failing test and before the logic change in one of Beck's lists `[O:bw]`; structure goes first and in its own commit `[O:bb]` 2025-06-25. "Set the failing test aside" is the oracle's reconciliation, not book text `[O:r2]`. Field: `[F:C6]` `[F:B12]` `[F:S46]` `[F:S95]` |
| PR-2 | The set-aside uses the mechanism the plugin already has: the runner's own skip, kept on the test list, removed once the refactor's REFACTOR line is written, then the test run alone to confirm it is still red | Table stakes | MEDIUM | `[shipped]` `tddux-red`'s impasse hand-back already skips a hard test with the runner's skip and removes it later; `[Claude]` reuse it rather than invent a second skip rule |

The shipped shared reference already presents refactor-before-green as "one position among these, never as the
settled rule" `[shipped: red-green-refactor.md]`. The oracle answers support offering it as a route when the code is
not open, and none supports doing it on a red bar.

## The skill-split question

Lars 2026-12-13, verbatim: "Should we keep the tddux-tpp skill separate from the tddux-green skill or should they be
combined? How should they and other skills route between each other if kept separate?"

### What the oracle settles and what it does not

Every oracle file that answered the question reads the books as favouring one green authority, with TPP-style
generalization as one family of moves inside it, and preparatory structure work handed to the refactor step:

- "one green activity drawing on several named moves, with structural prep handed to refactor; they give no basis for
  making TPP the umbrella" `[O:bw]` (oracle's inference)
- "one green skill routing among move families fits better than a single priority order" `[O:bb]` (oracle's
  inference)
- "one green-step authority under the third law ... TPP becomes one strategy inside the green skill" `[O:cc]`
  (oracle's inference)
- does "not support splitting the green choice into specialisms"; "a green skill beside a TPP skill that runs the
  open/closed check first fits, and so would one that replaces it" `[O:99]` (oracle's inference)
- argues "for the green skill handing preparatory work to the refactor skill, or running it as a clearly marked
  refactoring phase under refactoring rules" `[O:r2]` (oracle's inference)

The books speak to the practice (one green activity), not to how a Claude Code plugin packages it. Whether TPP lives
in its own skill or as a reference inside `tddux-green` is a packaging trade-off: per-call cost, triggering, a breaking
change, and how much measured behaviour is re-opened. That part is high-impact and not settled by the books, so under
`AGENTS.md` it is a question for the decision step, not for this research.

### Facts that weigh on the packaging

- Cost per call was the most reported field theme: the whole SKILL.md is re-sent per call, and workers skipped skill
  calls to save context `[F:A3]`. `tddux-red`'s loop loads each skill once per reply `[shipped]`, so an extra skill
  costs one more body per reply, not per cycle.
- `/tddux:tddux-tpp` is a published entry point. Lars 2026-12-09, verbatim: "It would be tddux@0.2.0 only for
  breaking changes." Removing or renaming the skill would therefore make this milestone a 0.2.0, not a v0.1.2
  `[Claude]` reading of that ruling.
- The Core Value in PROJECT.md names `tddux-tpp` as the skill that makes the failing test pass. Any option that
  moves ownership of the green step rewrites that statement; Lars owns it.
- `tddux-tpp` appears in 326 files outside `plugins/` (eval suites, graders such as `quiet-tddux-tpp` and
  `skill-fired-tddux-tpp`, the routing gate's `destinations.ts` and `surfaces.ts`, the e2e targets), measured with a
  Grep count on 2026-12-13. Changing the owner of branch (b) touches the routing gate in every option; removing the
  skill name touches all of it.
- The behaviour evals measured TPP picks at with-skill 29/30 (EVL-02) and the substance-only 0.97 vs 0.87 `[shipped
  records in PROJECT.md]`. An option that moves the TPP procedure re-opens that measurement.
- The names A/B (lz-oop `.scratch/lz-tdd-names-ab-result.md`, 2026-12-08): Sonnet's green line on
  `doing-lz-tpp-invoke` was 3/5 with author names against 5/5 without, one of 8 out-of-interval rows out of 170
  comparisons pointing both ways, "close to chance". Lars kept the no-names text ("1: OK", 2026-12-03). For
  `tddux-green` this means: name the strategies (Fake It, Obvious Implementation, Triangulate, Shameless Green) as
  technique names, without author names or citations, to match the shipped text. It is not evidence for or against
  any split option.

### Options

| | A. Combine: fold TPP into `tddux-green`, remove `tddux-tpp` | B. Combine, keep `tddux-tpp` as a thin entry | C. Separate: `tddux-green` owns the step, `tddux-tpp` is its TPP specialist | D. Separate peers split by green kind | E. Extend `tddux-tpp` in place, no new skill |
|---|---|---|---|---|---|
| Fits the oracle's "one green authority, TPP inside" | Yes | Yes | Yes (green owns, TPP is one route) | No: splits the green choice into specialisms, which `[O:99]` does not support | Partly: one authority, but a name that makes TPP the umbrella, which `[O:bw]` finds no basis for |
| Skills loaded per reply in `tddux-red`'s loop | 3 | 3 | 4 when a TPP green occurs in the reply, else 3 | 3 or 4 | 3 |
| Breaking change | Yes: removes `/tddux:tddux-tpp` -> 0.2.0 | No | No | No | No |
| Re-opens the measured TPP behaviour | Yes (procedure moves) | Yes (procedure moves to green's references) | No (TPP body unchanged except routing and a hand-over entry) | No | Yes (the body grows around it) |
| Classifier change | Branch (b) owner renamed | Branch (b) owner -> green; `tddux-tpp` routes TPP-vocabulary asks to green's TPP route | Branch (b) owner -> green; `tddux-tpp` keeps TPP-vocabulary asks | A new axis: route by green kind before the code is read | None |
| Trigger risk | Low (one skill for "make it pass") | Medium (thin skill competes on TPP words only) | Medium (two descriptions about making a test pass; `tddux-tpp` must narrow to TPP vocabulary) | High | Low, but the description must cover non-TPP greens under a TPP name |
| Main cost | 0.2.0, the eval and gate surface, Core Value rewrite | A skill that exists only to route; TPP evals re-run | One extra body per reply; two skills share the done checks and report format | The classifier cannot know the kind from "make this test pass"; it is known only after reading the code and the candidates | Name says TPP while most field greens are not `[F:D]` |

Option D breaks the house rule that the classifier routes "by what the developer is asking for, never by the state of
the suite" `[shipped]`: the green kind is a property of the code, found inside the step. Reject it.

Option E keeps a name that the triage, the oracle and Martin's own scope statement all say does not cover the step.
Reject it unless Lars wants no new skill this milestone.

### Recommendation (a recommendation only: the decision is made later in the milestone)

Option C: keep `tddux-tpp` separate. `tddux-green` owns the green step and decides the green kind; it consults
`tddux-tpp` only when the green generalizes data or control flow. This is the triage's own plan ("A new `lz-green`
skill owns the green step; lz-tpp stays the TPP specialist it can consult" `[F:lz-green milestone]`), it matches every
oracle reading (one authority, TPP one route inside it), it is not a breaking change, and it leaves the measured TPP
procedure as it is. Its price is one more skill body in a reply that reaches a TPP green, and two skills that must
share one definition of "green done" and one report format.

Revisit toward B or A if the routing eval shows `tddux-green` and `tddux-tpp` competing for the same asks, or if the
extra body shows up in a cost measurement; A then belongs in a 0.2.0. Comparing C and B directly would be a paid A/B of
two packaged variants, which waits for Lars's approval.

### Routing under option C

1. Branch (b) of the shared classifier ("asking to make a failing test pass") names `tddux-green` as its owner in every
   copy: `tddux-red`, `tddux-tpp` and `tddux-refactor` SKILL.md step 1 and their seam sections, `red-green-refactor.md`
   (the seam section and "Green-bar strategies"), `tddux-coach`'s hand-off list and its "Guiding without edits" green
   pointer, and the routing gate's destinations.
2. `tddux-red`'s loop hands each RED to `tddux-green` (not `tddux-tpp`), saying the test belongs to the loop.
3. `tddux-green` runs, in order: the pre-change runs `tddux-tpp` runs today; GD-7 (an earlier expectation contradicts
   the new behaviour -> hand back to `tddux-red`, which edits it as the red); PR-1 (code not open -> set the test
   aside, hand to `tddux-refactor` for a preparatory refactoring, return); then the green kind. A generalization of
   data or control flow -> load `tddux-tpp` and follow it, saying it was handed over by `tddux-green`. Any other kind
   -> `tddux-green` picks and applies the move itself (GK-1 to GK-16), choosing the step size by ST-1.
4. `tddux-tpp` keeps direct invocation and TPP vocabulary (TPP, transformation priority, the next transformation). A
   generic make-this-test-pass ask that reaches it hands to `tddux-green`, once; an ask handed over by `tddux-green`
   is never handed back, so the two cannot ping-pong. The routing gate already has a two-hop fixture to guard this.
5. Whichever skill applies the change writes the GREEN line and, inside the loop, loads `tddux-refactor` next, as
   `tddux-tpp` does today. The green-done checks (GD-1 to GD-10) and the GREEN line format live in one shared
   reference under `plugins/tddux/references/` that both skills cite, so the two cannot drift (the 0.1.1 "one source
   for repeated text" guards are the model).
6. GREEN line: the TPP form stays `GREEN: <number> (<transformation>) -- ...`; other kinds report their kind and move
   in a second form (for example `GREEN: error path (catch and rethrow) -- ...`; exact wording is a design task). Every
   grader that parses `GREEN:` must accept both forms.
7. A preparatory refactoring inside the loop writes its REFACTOR line before the GREEN line, and the loop's final
   report list shows both in the order they ran.

## Anti-Features

| Feature | Why requested | Why problematic | Alternative |
|---------|---------------|-----------------|-------------|
| A TPP rung for every field green (about 30 new entries: condition -> refined condition, condition -> disjunction, error path, data edit) | Field suggestions `[F:S48]` `[F:S71]` `[F:S83]` asked for named rungs | The triage verdict rejected it `[F:D]`; Beck finds no simplicity ranking and describes distinct families, not one ordered list `[O:bw]` `[O:bb]`; a rung implies a priority between kinds that no source supplies | Named green kinds with no priority between them (GK-1 to GK-16); TPP stays the ranking for generalizations only |
| Forcing a TPP label onto every green | Keeps one report-line shape | Produced invented labels in the field `[F:O36]` `[F:O154]`; the label "adds nothing" for mechanism greens `[F:S32]` | A second report form for non-TPP kinds (GD-10) |
| Making a seam, extracting a collaborator or tidying while the new test is red | Feels like the shortest path to green | Never refactor while a test fails `[O:r2]` Ch.4; two hats `[O:bw]` `[O:bb]`; never move code and add features in one step `[O:99]` | PR-1: set the test aside, refactor on a green bar, return |
| Obvious Implementation as the agent's default | Agents finish faster with one leap | Agents go over a complexity cliff, then fake or delete tests `[O:bb]` 2025-05-12 `[O:talks]`; Obvious Implementation only for very small leaps you are sure of `[O:99]` | ST-1: Fake It or a small step by default, a leap only when small and certain |
| Picking the candidate "right for cases the test did not name" as the tie-break | `[F:D8]` gardener O1 suggested it | Writes behaviour no test asks for (GD-5); third law `[O:cc]`; unasked functionality is a warning sign `[O:bb]` | GK-11: the 99 Bottles tie-break (metrics, then no hidden unnamed concept), plus where the change lands `[F:O55]`; name the unasked case as the next test |
| The green step editing an earlier test's expected value | A correct green turned old tests red `[F:B7]` `[F:O76]` | Expected values change before the program, never after `[O:talks]`; that edit is the red step's `[O:99]` Ch.6, and `tddux-red` step 5 already owns it `[shipped]` | GD-7: hand back to `tddux-red`; outside the loop, stop and name the test |
| Letting an outside ruling override pinned tests silently | Briefs and reviews name the outcome `[F:O125]` | Pinned tests are the evidence; weakening them to fit is the faking every oracle forbids `[O:bb]` `[O:talks]` | GK-16: keep the pinned outcomes, report the departure from the ruling |
| An input-memorizing table or a fake as the finished implementation | Passes every test | Beck deleted exactly this from an agent's work `[O:talks]`; faking is a step, "not stopping there" `[O:bb]` | GD-4 at the loop's end |
| Specialist green skills per kind (error-path skill, data skill) | Smaller bodies per skill | The kind is known only after reading the code; the classifier routes by the ask `[shipped]`; the books do not support splitting the green choice `[O:99]` `[O:cc]` | One green owner (option C or B) with kinds as routes inside it |
| Running only the new test's file to save time | Slow suites `[F:B8]` | The field's regressions showed up only in neighbouring specs `[F:K8]` `[F:J1]` | GD-2: a filtered run while iterating, a wider run before the GREEN line |
| Author names and citations in the new skill text | The books are the authority | The shipped text is names-free by Lars's 2026-12-03 ruling; the A/B was close to chance either way | Technique names only; provenance stays in planning records and ATTRIBUTION.md |
| Bulk greens (several tests made to pass at once) | Wall-clock time `[F:bulk milestone]` | A separate milestone by Lars's 2026-11-24 split; the one-failing-test rule holds at each green | Out of scope here; GK-13 covers a single red that needs two moves |

## Feature Dependencies

```
GD-1..GD-10 green-done checks (shared reference)
    '--required by--> every green kind (GK-*) and the TPP route (ST-2)

Option C routing (branch (b) owner = tddux-green)
    |--requires--> routing gate destinations, classifier copies in tddux-red / tddux-tpp / tddux-refactor,
    |              red-green-refactor.md, tddux-coach hand-offs
    '--requires--> tddux-tpp "handed over by tddux-green" entry (no ping-pong)

PR-1 open/closed gate
    |--requires--> PR-2 set-aside by the runner's skip (tddux-red's existing impasse mechanism)
    |--requires--> tddux-refactor accepting a preparatory refactoring with one test skipped
    '--enables---> GK-2 condition edits, GK-5 seams and collaborators

GD-7 hand-back of a contradicted expectation
    '--requires--> tddux-red step 5 (already owns editing expected values)

GD-10 report form for non-TPP kinds
    '--requires--> every grader and extractor that parses GREEN: (tools/grading/extract.ts and the evals)

ST-1 strategy by confidence --enhances--> GK-9 first whole green, GK-15 over-generation
GK-11 tie-breaks --enhances--> ST-2 TPP ranking (ties inside one rung)
GK-12 no green to choose --requires--> tddux-red PIN / false-green handling (exists)
GK-11 "right for unnamed cases" reading --conflicts--> GD-5 no unasked behaviour
GK-9 first whole green --conflicts--> tddux-tpp step 7 impasse hand-back (needs an explicit exception)
```

### Dependency notes

- **Green-done checks first.** They apply to every option and every kind, and they hold the oracle's strongest
  agreement. Writing them once, in a shared reference, is what lets option C keep two skills without two definitions
  of done.
- **Routing before kinds.** The routing gate guards the classifier text in all step skills; changing the owner of
  branch (b) is the riskiest single edit (326 files name `tddux-tpp`) and should land, with the gate green, before the
  kinds fill in the new skill.
- **PR-1 needs `tddux-refactor` and `tddux-red` changes.** `tddux-refactor` stops today when any test fails before the
  first refactoring `[shipped]`; a preparatory refactoring must run with the new test skipped, not failing. `tddux-red`'s
  loop accounting must allow a REFACTOR line before a GREEN line.
- **GK-9 needs an exception in the impasse check.** A first test that only a whole slice can pass would today be
  handed back for a simpler test, which the field showed does not exist `[F:O28]` `[F:O68]`.

## MVP Definition

### Launch with (v0.1.2)

- [ ] GD-1 to GD-8 and GD-10 in one shared reference, cited by every skill that writes a GREEN line. The checks every
      oracle file agrees on.
- [ ] The skill-split decision and its routing (option C recommended), with the routing gate updated and green.
- [ ] `tddux-green` with ST-1 (strategy by confidence) and the TPP route to `tddux-tpp` (ST-2).
- [ ] Named kinds GK-1, GK-2, GK-3, GK-6, GK-8, GK-9, GK-10, GK-12, GK-13, GK-14, GK-16. Each is a short entry (when it
      applies, the move, how to report it), and most are LOW or MEDIUM.
- [ ] GD-7 hand-back and PR-1/PR-2 preparatory refactoring route, because GK-2 and GK-5 depend on them and the
      oracle agreement on the boundary is strong.
- [ ] GK-5 as a route through PR-1 (not as a green move).

### Add after validation (v0.1.x)

- [ ] GD-9 fixture search on a tightened parser: field-only evidence, one project.
- [ ] GK-11 tie-breaks and ST-4 Shameless Green judgment: oracle-backed (`[O:99]`) but judgment-heavy, easier to
      add once the kinds are measured.
- [ ] GK-4 moving tested code and GK-15 over-generation across a table.

### Future consideration

- [ ] GK-7 change of representation through parallels: HIGH complexity, one project.
- [ ] GK-17 port route: one project.
- [ ] Option A (full fold, 0.2.0) if option C's cost or trigger overlap measures badly.

## Feature Prioritization Matrix

| Feature | User value | Implementation cost | Priority |
|---------|------------|---------------------|----------|
| GD-1..GD-8, GD-10 green-done checks | HIGH | MEDIUM | P1 |
| Split decision and branch (b) routing | HIGH | HIGH (gate, evals, four skills) | P1 |
| ST-1 strategy by confidence, ST-2 TPP route | HIGH | LOW | P1 |
| GK-1 error paths | HIGH | MEDIUM | P1 |
| GK-2 condition edits + PR-1/PR-2 | HIGH | HIGH | P1 |
| GK-3 reuse, GK-6 mechanism, GK-8 data, GK-10 bounded wait | MEDIUM | LOW | P1 |
| GK-9 first whole green | MEDIUM | MEDIUM | P1 |
| GK-12 route to PIN, GK-13 two moves, GK-14 fix in place, GK-16 rulings | MEDIUM | LOW-MEDIUM | P1 |
| GD-7 hand-back to red | HIGH | MEDIUM | P1 |
| GK-5 seam via PR-1 | HIGH | (covered by PR-1) | P1 |
| GD-9 fixture search | MEDIUM | MEDIUM | P2 |
| GK-11 ties, ST-4 Shameless Green | MEDIUM | MEDIUM | P2 |
| GK-4 move code, GK-15 over-generation | LOW-MEDIUM | MEDIUM | P2 |
| GK-7 representation change, GK-17 port | LOW | HIGH / MEDIUM | P3 |

## Prior Art

| Feature | Charted coding (`charted-green`) | Current `tddux-tpp` | Planned `tddux-green` |
|---------|----------------------------------|---------------------|------------------------|
| Unit of work | Activates written todo tests strictly one at a time, green after each `[F:bulk milestone]` | One failing test, TPP-ranked | One failing test, any green kind |
| Choosing the move | Not read beyond the triage's summary | TPP priority, with a TS/JS overlay | Kind first, then TPP for generalizations, named moves otherwise |
| Done | Green after each test | Module runs pass | GD-1 to GD-10 |

Only the triage's summary of the marmicode skills was available; nothing beyond it was read for this file.

## Gaps

- The *TDD by Example* text is not in the oracle store; Fake It, Obvious Implementation and Triangulate are confirmed
  only through 99 Bottles' account of them `[O:99]` `[O:bw]`.
- No Martin TPP talk is in the store; Martin's position here comes from his blog post through WebFetch `[TPP blog]`,
  MEDIUM.
- Formatting after green has no oracle coverage at all (GD-8 rests on Beck's linter clause and the field).
- Unread parts that may bear on the kinds: Clean Code Ch.2-6, 10, 11 `[O:cc]`; 99 Bottles Ch.5, Ch.7 `[O:99]`;
  Refactoring Ch.1, Ch.3 and the catalog `[O:r2]`; about 640 of Beck's blog posts `[O:bb]`.
- Whether Beck now places "generalize the implementation" in green or after it is unsettled (paywalled post) `[O:bb]`
  `[O:talks]`; it decides whether a TPP generalization that keeps the same tests passing is a green move or a
  refactoring. The shipped `tddux-tpp` treats it as green; nothing here argues for changing that.
- The field record is three projects, one of them (stryker) heavy on many entries; GK-4, GK-7, GK-15 and GK-17 rest on
  that one project.

## Sources

- Oracle answers, 2026-12-13, own words over the git-ignored `.oracle/` store (DST-04): ORACLE-beck-written.md
  (self-rated 55/100), ORACLE-beck-blog.md (75/100), ORACLE-talks.md (75/100), ORACLE-clean-code.md (80/100),
  ORACLE-99-bottles.md (85/100), ORACLE-refactoring-2e.md (80/100). HIGH authority per Lars's 2026-12-13 ruling.
- `.planning/research/lz-tdd-field-triage-2026-11-24.md`, theme D and the "lz-green skill milestone" section;
  confirmed by the brief as the complete field record as of 2026-12-13.
- Field ledgers read for detail on the triage's cited ids: `lz-playwright-test/docs/filings.md` (O15, O28, O33, O36,
  O37, O42, O54, O55, O59, O67, O68, O75 to O81, O90, O96, O101, O119, O121, O125, O146, O150, O154, O165, O166 and
  their S suggestions) and `lz-gardener/.scratch/lz-tdd-ledger.md` (K8, H5, J1, G11). MEDIUM-HIGH (CONFIRMED themes).
- Shipped plugin text: `plugins/tddux/skills/{tddux-red,tddux-tpp,tddux-refactor,tddux-coach}/SKILL.md`,
  `plugins/tddux/references/red-green-refactor.md`. HIGH (read directly).
- `D:/projects/github/LayZeeDK-Premium/lz-oop/.scratch/lz-tdd-names-ab-result.md` (names A/B, 2026-12-08).
- Robert C. Martin, "The Transformation Priority Premise",
  https://blog.cleancoder.com/uncle-bob/2013/05/27/TheTransformationPriorityPremise.html (WebFetch, MEDIUM).
- `.planning/PROJECT.md` (Current Milestone, Key Decisions, the 2026-12-09 SemVer ruling).

---
*Feature research for: the green step of the tddux plugin (milestone v0.1.2)*
*Researched: 2026-12-13*

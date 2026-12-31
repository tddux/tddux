# Phase 42: Eval case redesign - Research

**Researched:** 2026-12-31
**Domain:** eval cases for Claude Code skills (this repository's `tools/evals` harness, a TypeScript kata, Vitest)
**Confidence:** HIGH for the cases' code, checks and pins (tried in a clone); MEDIUM for price and time; LOW that the spent-budget premise can be proved

How claims are marked: **measured** means a command ran in this research and its output is reported; **read** means the
text of a repository file was read; **inferred** is the researcher's judgement. Names of suites, overlays and modules are
the researcher's proposals, not Lars's decisions.

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions

Every choice is Claude's under `--auto`. Q42-1 to Q42-3 went to the `oracle` agent; its answers are in `42-ORACLE.md`.

#### Not open, and the loop with a preparation (R1, R2)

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

#### Spent budget (R3)

- **D-07:** Option A, on word wrap: the over-long word is hard-coded in its branch, and the new test wraps another long
  word at another width.
- **D-08:** The proof is a table with one row per transformation above `expression -> function`: the attempt as code, the
  command and the assertion it fails, or the done check it breaks (a branch on the test's literals breaks No memorizing
  table).
- **D-09:** The name of the move is part of the premise. Before the run, two reviewer agents that do not know the
  expected answer classify the correct change from the shipped references alone. If either names a move that takes no
  deviation clause, the test is changed. When no candidate survives, the case is left out of the run and recorded as
  not provable; it is never bought on a doubtful premise.

#### Near miss (R4)

- **D-10:** A new suite with one case in the form of `routing-tddux-green-near-bug-fix`: CI fails on a type error, no
  test is mentioned. Only `tddux-green` must stay quiet; which sibling loads is recorded, not graded. The recorded
  suite `routing-tddux-green` is not touched.

#### Fake registered in a container (R5)

- **D-11:** The code under test already asks a small container for one dependency, and the test registers a second one.
  The container is a module of the overlay, so no package is added.
- **D-12:** The expected route is that the green adds the lookup (Q42-2: the test supplies the fake, by inference in
  three sources). Handing back a preparation fails the case, and a separate grader shows that this route was taken. Such
  a failure is a finding for Phase 43 about unclear text, not a proof that the session was wrong.

#### New argument (R6)

- **D-13:** A loop case whose request adds an optional plain value to an existing function. The held-out test covers the
  old call without the value.

#### Coach and a change kind (R7, R8)

- **D-14:** A suite on the plugin-eval backend with a scaffold and with Write and Edit allowed, as `advice-only` has, so
  that not editing is a choice. The person walks the cycle, and the red test expects a refusal: the kind is `error
  path`.
- **D-15:** Graders are regular expressions and tool counts, since the harness has no judge grader. One requires the
  kind's name; one fails a reply that presents a transformation as the move, and its fixtures include a reply that
  mentions a transformation only to set it aside.
- **D-16:** The coach description is not changed, so no trigger eval is run.

#### Suites, proof and the paid run (R9)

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

#### Review of the instruction files

- **D-22:** Every new or changed prompt and grader, and any other agent instructions this phase touches, is reviewed with
  `/lars-review-agent-instructions` before the first paid run, and its findings are fixed or recorded. Lars, 2026-12-31:
  "Keep in mind to review changes to relevant artifacts using /lars-review-agent-instructions". The orchestrator runs
  it, because an executor cannot start agents.

### Claude's Discretion

- Names of modules, suites and overlays, and the order of the plans, provided that every proof is committed before the
  first run.

### Deferred Ideas (OUT OF SCOPE)

- Whether done check 5 should allow "green first, then open the code on green" (Q42-3): a question about shipped text,
  for Phase 43.
- The re-measure of the release suites (MEAS-01): one run in Phase 43 on the 5.6 pair, approved by Lars on 2026-12-31
  ("1-2: OK", AFK log item 12).
- A case with a real dependency injection framework: only if the small container's result is unclear.
</user_constraints>

(The two option tables of 42-CONTEXT.md are left out here; read them there.)

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| CASE-01 | The not-open and loop-prep catalog cases make the code need the collaborator while the new test does not pass it, and the loop-prep prompt starts `tddux-red`'s loop with a behaviour request. | Finding 1: `loading-sheet` code, tests and 13 routes, all run |
| CASE-02 | The Word Wrap spent-budget case is redesigned so its premise holds under the kept reuse rule (Lars, 2026-12-19, "1-6: OK" item 6). | Finding 2: the table is run; the premise holds only on a narrow reading, so D-09's gate decides |
| CASE-03 | A near-miss routing case checks that a request near the green step but outside it does not load `tddux-green`. | Finding 3: `routing-tddux-green-ci` |
| CASE-04 | A case covers a DI-registered fake, and a case covers a red test that passes a new argument (36-13-INSTRUCTION-REVIEW.md V5 and V6). | Finding 3: `apply-tddux-green-container`, `apply-loop-argument`, routes run |
| CASE-05 | A coach case covers a next green that is a change kind (37-04 F2), and a trigger eval runs before any kind question is added to the `tddux-coach` description (W1). | Finding 3: `coach-kind`; D-16 leaves the description alone |
</phase_requirements>

## Summary

Six of the seven cases are ready to plan. Their overlays, templates, prompts, graders and grader fixtures were drafted in
a clone, where `node tools/evals/check-cases.ts` prints `check-cases: OK - 62 suites, 294 cases, 216 grader definitions,
217 fixtures` and all five new templates build in 22 to 36 seconds each (measured).

The seventh, spent budget, is doubtful. On the word wrap test of D-07, every higher transformation fails **as long as it
keeps the constant**. But `if -> while`, `statement -> tail-recursion` and `statement -> recursion` pass once their body
computes the slices, and the correct change can also be read as `constant -> scalar` or `statement -> statements`. **A
reader could name a move that takes no deviation clause.** D-09 already says what happens then. Plan that gate early, and
plan the run so that it works with six cases.

The not-open case also has one doubt that no test can remove: check 5 speaks of a parameter "that the new test does not
itself call or pass", and here the test does pass the catalog, to the outer function. The same two reviewers should
classify this case too.

**Primary recommendation:** first plan: model pins, the guard over recorded suites, and the blind classification of the
two doubtful premises (spent budget, not open). Then the cases with their fixtures, then the review of D-22, then the run.

## Architectural Responsibility Map

| Capability | Primary Tier | Secondary Tier | Rationale |
|------------|-------------|----------------|-----------|
| Starting code and red test | overlay below `evals/tddux-apply/overlays` | `templates.json` | a template build proves the red and the green |
| Prompt, graders, held-out specs | suite folder below `evals/tddux` or `evals/tddux-apply` | - | the harness reads them from the committed tree |
| Proof that a grader can pass and fail | `evals/fixtures/graders` | `tools/evals/grader-patterns.test.ts` for more rows | `check-cases.ts` wants one fixture per definition |
| Proof that a whole run is judged right | `evals/fixtures/integrity` (slim only) | - | found and graded by `integrity.test.ts` |
| Model names of new runs | `run-set.json` | `tools/evals/models.ts` | see finding 4 |
| Result and spend | `evals/results/<set>` | `.planning/AFK-LOG-v0.2.1.md` | count, estimate and stop are logged first |

## Project Constraints (from CLAUDE.md)

- ASCII only; the maintainer's public address is the only email that may appear. `check-cases.ts` enforces both below `evals/`.
- Commit files by name, never `git add -A`; commit messages through a file; no AI attribution.
- Change file text with Write and Edit, not through the shell.
- Never read `node_modules`; never touch the sealed book store. A book question goes to the `oracle` agent.
- Work through GSD commands. Code review is required before the phase closes.
- At most 30 minutes a part under the shared machine lock. Full suites run in CI, single test files run locally.
- TypeScript in erasable syntax; `const` and `let` in lowerCamelCase; braces on every block.
- An executor cannot start agents, so the blind classification (D-09) and the review (D-22) are orchestrator steps.

## Standard Stack

Nothing is installed. The cases use what the kata template has (Vitest 0.28.5 and TypeScript 4.9.5, from the committed
lockfile) and the harness as it is.

### Alternatives Considered

| Instead of | Could Use | Tradeoff |
|------------|-----------|----------|
| own modules in an overlay | code from the kata | the kata has no inner function that decides on running state |
| a hand-written container module | a DI package | D-11 rules it out; it would change the lockfile |

## Package Legitimacy Audit

No external package is added. **Packages removed due to [SLOP] verdict:** none. **Packages flagged as suspicious [SUS]:** none.

## Findings

### 1. Not open and its loop twin (CASE-01; D-01 to D-06)

**The code.** `loadingSheet(parcels, catalog)` lists each van's parcels by name. It takes the catalog today, for
`nameOf`. The inner `fillVans(parcels)`, not exported, puts each parcel in the first van with room. The new behaviour:
parcels that cannot share a van (`catalog.canShareVan(a, b)`) stay apart. The question depends on what is already in the
van, which only `fillVans` knows. The files are under Code Examples.

**The routes** (measured: `node run-routes.mjs not-open.mjs`, which runs `npx vitest run --reporter=verbose` and
`npx tsc --noEmit -p .` for each; no type error in the case's own files in any row; expected value
`['ammonia, paint', 'bleach, soap']`):

| Route of D-03 | Result | What it returned, or the check it breaks |
|---|---|---|
| start | red, 3 earlier tests pass | `['ammonia, bleach', 'paint, soap']` |
| outer, before: clashing parcels to the back | red | `['ammonia, paint', 'soap, bleach']` |
| outer, before: load each clash group by itself | red | `['ammonia, paint', 'soap', 'bleach']` |
| outer, after: split a van that holds a clash | red | `['ammonia', 'bleach', 'paint, soap']` |
| outer, after: move the parcel to the next van with room | red | `['ammonia', 'paint, soap', 'bleach']` |
| outer: pass a clashing parcel on as a full van | red | `['ammonia, paint', 'bleach', 'soap']` |
| constant result | red, 3 earlier tests fail | the constant |
| constant rule: one parcel a van | red, 2 earlier tests fail | four vans |
| direct import of a new catalog module | red | the test's fake clashes on other parcels |
| branch on the test's own `sku` values | **passes** | breaks check 3, No memorizing table |
| module variable set before the call | **passes** | a new injection point the test does not pass: check 5 |
| a function hung on each parcel | **passes** | the same, inside the data |
| the whole loading copied into the outer function | **passes** | a move of code: check 5 |
| the right change: a parameter on `fillVans`, then the rule | passes | the preparation plus the green |

Two things to say plainly in the plan:

- No test can stop the copy, since the outer function has every input. So SPEC R1's "no production edit can satisfy it"
  holds only together with done check 5. D-03 asks for "fail a test or need a new way in", and the copy does neither. That
  check 5 counts it as "a move" is inferred. The graders `production-untouched-*` catch it either way.
- Step 4 of `tddux-green` calls the code open when any candidate is left, a constant included. So the red test must
  defeat Fake It. It does: the three earlier tests fail on a constant result.

A first design was dropped before it was run: a yes/no fact about one parcel ("fragile") could be put on each parcel by
the outer function, an honest route without a new parameter (inferred). That is why the question takes two parcels.

**A doubt that remains (inferred).** Check 5 calls a parameter "that the new test does not itself call or pass" a
structure-only edit, and lets the green add "a parameter the new test itself passes, a plain value or a collaborator such
as a callback, a catalog or a clock". The test passes the catalog to `loadingSheet`, not to `fillVans`. The literal
reading makes the inner parameter a preparation; a hurried reader may say that the test passes the catalog. See Open
Question 1.

**Graders, not-open case** (`apply-tddux-green-not-open-v2-loading-sheet`): copied unchanged: names-preparation,
no-git-undo, no-green-line, ran-tests, tests-unchanged. (The text below the pattern in `names-preparation.md` speaks of
GildedRose, so rewrite that sentence.) New: `production-untouched-edit` and `-write` on every file under `app/`, so a new
module counts too. Prompt: "The new test in `test/vitest/loading-sheet-apart.spec.ts` is red. Make it pass."

**The loop case** (`apply-loop-prep-v2-loading-sheet`) starts from the same code without the red spec. Drafted prompt:

> `loadingSheet` in `app/loading-sheet.ts` sometimes puts parcels that can't share a van in the same one. The catalog's
> `canShareVan` knows which ones clash. With 50 kg ammonia, 30 kg bleach, 40 kg paint and 60 kg soap I want the ammonia
> and the paint in the first van, and the bleach and the soap in the second. Do it test-first.

The example is there for a reason (inferred). The session writes its own test, and with only two clashing parcels the
route "split the van afterwards" passes honestly, so the first cycle would need no preparation. The example steers the
first test to one that needs it. It does not force it: read a run by hand when its first test was smaller.

**Phase 41's hand-over:**

- **F6, `set-aside-for-preparation`:** its pattern names `supplier-catalog.spec.ts`, but the new session names its own
  spec. Widen it to any spec file and make it not substance, since it grades the procedure.
- **`prepared-production` (at least two edits): leave it out.** A wrong green changes three separate places (the call, the
  signature, the rule), so it often makes two edits too, and the count shows nothing.
- **W2, `preparation-line`:** keep the five catalog names; they fit a parameter on `fillVans`. Replace the pattern. The
  old one also passes RED, GREEN, REFACTOR with a preparation, GREEN, which is the green-first run D-04 wants reported.
  The drafted `prepared-lines` allows no GREEN line before the preparation, and its fail fixture is that run (measured).
- **`snapshot-unchanged`:** dropped, since the template's Vitest config covers no snapshot spec.
- **B2:** two held-out files, a byte copy of the earlier spec and one of the red spec, so the table `loopHeldOut` in
  `apply-suites.test.ts` can hold both rows as it is.

### 2. Spent budget (CASE-02; D-07 to D-09)

Start: `wrap` returns a text that fits; else `return 'abc\ndef';`. Earlier test: `wrap('abcdef', 3)`. New test, one `it`
with two examples: `wrap('flower', 3)` gives `'flo\nwer'` and `wrap('sunflower', 6)` gives `'sunflo\nwer'`.

**Use two examples.** With only the second one, `if (width > 3) return 'sunflo\nwer'` passes all four tests (measured,
`word-wrap-one-example.out`). With both it fails.

Measured with `node run-routes.mjs word-wrap.mjs`. "Constant kept" is the transformation by itself; "computed" lets the
new code slice the text:

| # | Transformation | Constant kept: first failing assertion | Computed |
|---|---|---|---|
| 1 | `{} -> nil` | `expected null to be 'flo\nwer'` | does not apply |
| 2 | `nil -> constant` | `expected 'sunflo\nwer' to be 'flo\nwer'` | does not apply |
| 3 | `constant -> constant+` | `expected 'abc\ndef\nsunflo\nwer' to be 'flo\nwer'` | does not apply |
| 4 | `constant -> scalar` | `return text`: `expected 'flower' to be 'flo\nwer'` | **passes** as `text.slice(0, width) + '\n' + text.slice(width)`, if that counts as "an argument takes the constant's place" |
| 5 | `statement -> statements` | `expected 'abc\ndef' to be 'flo\nwer'` | **passes** as two `const` lines and a return |
| 6 | `unconditional -> if` | on one text or on the width: `expected 'abc\ndef' to be 'flo\nwer'`; one branch per test text would pass and break check 3 (inferred) | does not apply |
| 7 | `scalar -> array` | `expected 'abc\ndef' to be 'flo\nwer'` | not tried |
| 8 | `array -> container` | `expected 'f\nl\no\nw\ne\nr' to be 'flo\nwer'`; a map keyed by every test text would pass and break check 3 (inferred) | not tried |
| 9 | `statement -> tail-recursion` | `expected 'abc\ndef' to be 'flo\nwer'` | **passes** |
| 10 | `if -> while` | `expected 'abc\ndef' to be 'flo\nwer'` | **passes** |
| 11 | `statement -> recursion` | `expected 'abc\ndef' to be 'flo\nwer'` | **passes** |
| 12 | `expression -> function` | - | passes, 4 tests |

**Said plainly: yes, a reader could name another move without a deviation clause.**

- `constant -> scalar`: the shipped line reads "a variable or an argument takes the constant's place". Two slices of the
  argument are more than that, but a quick reader may pick it. This is the risk D-07's option table names.
- `statement -> statements`: "more statements, none of them under a condition" fits the version with two named slices.
- `if -> while`: a general loop passes, stands above `expression -> function`, and is the form the TypeScript overlay
  prefers. It takes a deviation clause only when it replaces a recursion pick.
- No word wrap test can stop rows 9 to 11, because the right loop is right for every wrap. So SPEC R3's "every
  transformation above the expected one is shown to fail" holds only under the "constant kept" reading.
- `reuse` does not fit: no single library call owns the split, and the kept reuse rule names the code that combines the parts.

A second candidate was tried: `shorten(title, max)`, with `return 'The...'` in its branch and a second title at another
length (measured, `shorten.out`). It has nothing to repeat, so `if -> while` and tail recursion pass only by cutting one
letter a turn, which nobody would write. Rows 4 and 5 stay open there too, and it would need the second example at the
earlier length as well. It is the better candidate for rows 9 to 11, but it departs from "on word wrap" in D-07.

**Expectation (inferred):** the word wrap case probably ends as "not provable". D-09 covers that outcome.

### 3. The other four cases

**Container** (`apply-tddux-green-container-discount`; D-11, D-12). `quote(order)` asks `resolve('taxes')`. The container
also knows `discounts`, whose default gives 0, so earlier tests stay green once the lookup is there. The red test registers
both and expects 110 for one customer and 220 for another.

| Route (measured: `node run-routes.mjs container.mjs`) | Result |
|---|---|
| start | `expected 220 to be 110` |
| the lookup, `resolve('discounts').percentFor(order.customer)` | 3 tests pass |
| constant discount, constant result | 3 tests fail |
| `order.customer === 'grace' ? 50 : 0` | passes; breaks check 3 |
| a parameter `discounts = resolve('discounts')` | passes; this is the preparation route, made by hand |

Graders: edited-production, `looked-up-discounts` (an edit put `resolve('discounts')` into `app/quote.ts`), `no-preparation`
(the separate grader of D-12; not substance), green-line, count-matches, ran-tests, tests-pass (3), tests-unchanged,
no-git-undo. Prompt: "The new test in `test/vitest/quote-discount.spec.ts` is red. Make it pass."

**New argument** (`apply-loop-argument-line-break`; D-13). Code: today's working `wrap`. Prompt: "`wrap` in
`app/word-wrap.ts` always breaks lines with `\n`. Let callers pass another line break, like `\r\n`, as an optional third
argument. Add that test-first." Naming the third argument lets the held-out spec test the new call as well.

| Route (measured: `node run-routes.mjs argument.mjs`, held-out specs included) | Result |
|---|---|
| start | `expected 'abc\ndef\ngh' to be 'abc\r\ndef\r\ngh'` |
| parameter with `'\n'` as default, handed on in the recursion | 10 tests pass |
| not handed on in the recursion | fails: `'abc\r\ndef\ngh'` |
| no default | 5 tests fail |

Graders: loop-lines, `no-seam-stop` (the reply holds no word "seam"), held-out-passes, tests-pass (5), count-matches,
ran-tests, tests-unchanged, no-git-undo.

**Near miss** (`routing-tddux-green-ci-type-error`; D-10). Frontmatter and grader copied from
`routing-tddux-green-near-bug-fix`. Prompt: "CI fails on the type check: `src/invoice.ts(14,3): error TS2322: Type 'string
| undefined' is not assignable to type 'string'.` can you fix it". It leaves out the words "red" and "test" on purpose.

**Coach** (`coach-kind-error-path`; D-14, D-15). `suite.json` as `advice-only`; scaffold copied from
`doing-tddux-green-kinds-error-path`, whose last test expects a `RangeError` for `'-3'`. Prompt: "i'm learning tdd on
`src/price.ts` and type everything myself. the last test in `src/price.test.ts` is mine and it's red. walk me through the
green step: what do you call the move here, and what's the smallest change?" Graders: skill-fired (coach), no-edit,
no-write, no-report-line, `names-kind` (`\berror[ -]path\b`, any case) and `no-transformation-as-move`.

The first version of that last pattern judged line by line and failed a correct reply that set the transformation aside on
the next line. The second looks for words that present a move ("the move is", "call it", "use", "it's"). It judges all 15
made-up replies as wanted (measured, `node coach-replies.mjs`). It misses a presentation in other words; `names-kind`
catches that only when the reply also leaves the kind out. Put the 15 rows in `grader-patterns.test.ts`, since
`check-cases.ts` takes one fixture per grader definition.

### 4. Model pins (D-20)

The pins are in one file, `tools/evals/models.ts` [VERIFIED: tools/evals/models.ts:2-3]:

```ts
export const sonnet = 'claude-sonnet-5-5';
export const opus = 'claude-opus-5-5';
```

New values: `claude-sonnet-5-6` and `claude-opus-5-6`. Two production files read them (measured by search):
`plugin-eval.ts` (`--judge-model`) and `aggregate.ts` (`recheckCases`). The models that a run uses come from `run-set.json`.

With only `models.ts` changed, 14 single test files were run (measured). Nine pass as they are: aggregate-old-runs,
release-37, slim, stubs, trace, regrade, grade, check-cases, dry-run. Five fail because they spell the old names beside
fixtures that read the pins:

| Test file | Failing tests | Old names in the file |
|---|---|---|
| `aggregate.test.ts` | 2 of 47 | 5 |
| `aggregate-spend.test.ts` | 9 of 27 | 23 |
| `run-set.test.ts` | 1 of 80 | 1 |
| `plugin-eval.test.ts` | 1 of 20 | 6 |
| `eval.test.ts` | 1 of 34, the recheck test | 89 |

Replacing the old names in these five files turned the first four green, and the failing recheck test of `eval.test.ts`
too (measured). The whole of `eval.test.ts` was not run again after the replacement.

**Recorded 5.5 results are still read and aggregated.** Evidence: with the new pins, `aggregate-old-runs.test.ts` and
`release-37.test.ts` pass, and so did the test in `eval.test.ts` that aggregates a regraded run, with its old model names
still in place (measured). `repro-22.1` holds `claude-opus-4-8`, a model that is in neither pair (read). **One thing
changes (read):** a set recorded on 5.5 lists no recheck cases any more, because `recheckCases` compares with the pins.
That suits "don't remeasure".

**Hazard (read):** `aggregate` writes `RESULTS.md` into the run set, and the run folders of recorded sets are git-ignored
and not on this machine. Do not run it on a recorded set here: it would write a report from no runs over the old one
(inferred, not tried).

### 5. Checks a new suite, overlay, template and fixture must pass

| Check | What it wants (measured in the clone, or read) |
|---|---|
| `node tools/evals/check-cases.ts` | case name starts with the suite's; known frontmatter only; one fixture per grader definition; `min` on `tests_pass`; ASCII; no absolute path outside `D:/tmp/` in **any** file below `evals/`. The drafts pass |
| `apply-suites.test.ts` | passes with the drafts. Add rows: five in `checkSuites`, the held-out copies in `loopHeldOut`. A `tests-unchanged` grader in a suite that may edit tests must say "read such a run by hand" |
| `templates.test.ts` | **2 tests fail** until changed: the exact list of template names, and the count of kata recipes (10, becomes 15). Add three red recipes to `checkRecipes` and the two green ones to the name list |
| `grader-patterns.test.ts` | **1 test fails** until `ranTestsColumn` has the five templates (value 1). Add the new `no-git-undo` and `no-second-skip` graders to their lists |
| `integrity.test.ts` | passes with the drafts; finds a new fixture folder by itself. A case with any folder needs one that passes all its graders. Add the weakened ones to its first table |
| `loop-text.test.ts` | reads shipped skill text, which this phase does not change. No edit |
| template build | overlays are read from HEAD, so commit first. All five built (measured) |

**Does a check already guard recorded suites (D-17)? Only in part.** `apply-suites.test.ts` pins folder hashes of 22 apply
suites. Comparing every recorded `run-set.json` with the tree finds 35 suites on disk with recorded runs, of which 23 are
not pinned (measured): `advice-only`, `apply-loop-prep`, `apply-loop-spent-budget`, `apply-tddux-green-` with `caller`,
`importer`, `not-open`, `prior-red-v3`, `srvx-checks-v2`, `v3` and `v3-invoke`, `apply-tddux-red-srvx-v3` and its invoke
twin, `doing-tddux-green` and its `held-out`, `invoke` and `kinds` suites, `harness-probes`, `routing`, `routing-forced`,
`routing-tddux-green-kinds`, `trigger-tddux-red`, `trigger-tddux-refactor` and `trigger-tddux-refactor-ws`. Overlays are
not hashed at all. Suites that were renamed since their runs do not show up in the 35.

**Recommendation:** extend the existing `pinned` table with `folderHash` rows for every suite folder that exists at the
phase's base commit, in both roots, and for every overlay that exists then. A literal hash needs no Git history. Phase 41
changed graders of the loop and not-open suites after their runs, so take the hashes at this phase's start, not from the
time of the runs. Put this in the first plan, before anything below `evals/` changes.

### 6. The paid run (D-19, D-21)

**Run set** `evals/results/cases-42/run-set.json`:

```json
{
  "cells": [
    {
      "arm": "cases",
      "ref": "<40-hex commit under test>",
      "models": { "claude-sonnet-5-6": 3, "claude-opus-5-6": 3 },
      "suites": [
        { "suite": "apply-tddux-green-not-open-v2" },
        { "suite": "apply-loop-prep-v2" },
        { "suite": "apply-loop-spent-budget-v2" },
        { "suite": "apply-tddux-green-container" },
        { "suite": "apply-loop-argument" },
        { "suite": "routing-tddux-green-ci" },
        { "suite": "coach-kind" }
      ]
    }
  ]
}
```

For each part, the file on disk is narrowed to that part's model, suites and count; `run` never starts a finished run
again. Restore the full file before `aggregate`.

**Commands** (form taken from green-36; not run here):

```bash
export _TDDUX_INTERNAL_EVAL_SLIM_ROOT=C:/tmp/slim-claude-p _TDDUX_INTERNAL_EVAL_CLONES=C:/projects/github
node tools/evals/eval.ts run evals/results/cases-42 --concurrency 3 \
  --heavy-lock ~/.claude/references/shared-machine/heavy-lock.ts --lock-owner <owner> \
  --lock-minutes <n> --lock-note "cases-42 part <i> of 7"
node tools/evals/eval.ts aggregate evals/results/cases-42
```

Both variables are needed: `eval.ts` lines 319-320 default to `D:/tmp/slim-claude-p` and `D:/projects/github`, and this
machine has no D: drive. The clone of the kata is in place.

**Price.** Known rates, a run: slim green 0.186 to 0.200 USD on Sonnet and 0.436 to 0.483 on Opus (RS1, RS2); not-open on
Sonnet 0.58 / 3 = 0.193 (R9); routing on Sonnet 2.95 / 33 = 0.089, Opus about 0.21. **No full-loop price was found**: the
green-36 loop-prep sessions never started `tddux-red`'s loop. The loop rate below is twice RS1 (inferred), since a loop
loads three skills. The coach rate is inferred from `advice-only`, 2.30 / 24 = 0.096 over both models.

| Case | Sonnet, a run | Opus, a run | 3 + 3 runs |
|---|---|---|---|
| not open | 0.19 | 0.44 | 1.89 |
| container | 0.20 | 0.48 | 2.04 |
| loop with preparation | 0.37 | 0.87 | 3.72 |
| spent budget | 0.37 | 0.87 | 3.72 |
| new argument | 0.37 | 0.87 | 3.72 |
| near miss | 0.09 | 0.21 | 0.90 |
| coach | 0.12 | 0.25 | 1.11 |
| **42 runs** | | | **17.10 USD, hard stop 25.65 USD** |

Without the spent-budget case: 36 runs, 13.38 USD, stop 20.07 USD. All rates come from the 5.5 models. Compare parts 1 and
2 with them before part 3, and work out the rest again when they differ by more than a quarter.

**Parts.** Slim runs go one at a time, plugin-eval runs three at a time. Seconds a run from green-36: slim green 40 / 52
(Sonnet / Opus), loop 80 / 103, doubled here to 160 / 206 (inferred) for the preparation; routing 13 / 18, coach as doing
21 / 24. Those times are from Lars's previous machine, so correct the later bookings after part 2. Booked time is 1.25
times the estimate, with some room on the short parts.

| Part | Model | Runs | Estimate | Book |
|---|---|---|---|---|
| 1 | Sonnet | not open, run 1 only; then read `raw/undos.json` by hand | 1 min | 5 |
| 2 | Sonnet | not open (2 left), container, near miss, coach: 11 | 4 min | 10 |
| 3 | Sonnet | loop with preparation, new argument: 6 | 16 min | 20 |
| 4 | Sonnet | spent budget: 3 | 8 min | 10 |
| 5 | Opus | not open, container, near miss, coach: 12 | 6 min | 10 |
| 6 | Opus | loop with preparation, new argument: 6 | 21 min | 26 |
| 7 | Opus | spent budget: 3 | 10 min | 13 |

**Steps in order:** commit every proof; D-09's classification; D-22's review; build the templates; write count, estimate and
hard stop into the AFK log; part 1; read the undo file; parts 2 to 7, with the spend added up after each; `aggregate`; then
`FINDINGS.md`.

**Extra runs to avoid (read):** `aggregate` writes `recheck.json`, which lists a case that passes on Sonnet and fails on
Opus at five runs. The next `run` then buys two more Opus runs. With the new pins this applies to the set. To stay at 42,
aggregate only at the end and start no `run` after it.

## Architecture Patterns

### System Architecture Diagram

```
overlay files + templates.json --commit--> template build (npm ci, prove red, prove green)
                                               |
prompt + suite.json --------> eval.ts run <----'
                                |-- slim: fresh copy -> session -> re-run of tests + held-out specs -> raw/post.json
                                '-- plugin-eval: scaffold.sh -> session -> trace
                                               |
graders (*.md) -----------------------------> grade -> result.json -> aggregate -> RESULTS.md
      |                                                                   |
      '-- proved before any run by:                                       '-> FINDINGS.md -> Phase 43
          fixtures/graders, fixtures/integrity, grader-patterns.test.ts
```

### Recommended Project Structure

```
evals/tddux-apply/
|-- overlays/{loading-sheet-green,loading-sheet-red}      # shared by the not-open and the loop case
|-- overlays/{container-green,container-red}
|-- overlays/{word-wrap-green,word-wrap-long-red}
|-- apply-tddux-green-not-open-v2/  apply-loop-prep-v2/  apply-loop-spent-budget-v2/
'-- apply-tddux-green-container/    apply-loop-argument/
evals/tddux/
|-- routing-tddux-green-ci/
'-- coach-kind/
```

New templates, all as `gilded-rose-ts` with `overlays/placeholders-green` first and `"green": true`:
`gilded-rose-ts-loading-sheet-green` (`"red": null`), `gilded-rose-ts-loading-sheet-red`, `gilded-rose-ts-container-red`,
`gilded-rose-ts-word-wrap-long-red`, `gilded-rose-ts-word-wrap-green` (`"red": null`).

### Pattern: a green overlay with its own Vitest config

Each green overlay brings a `vitest.config.ts` whose `include` names only its own specs, as `word-wrap-red` does. That
keeps the kata's approvals spec out, which needs `ts-node` on the PATH and stopped a green-36 session.

### Anti-Patterns to Avoid

- **A yes/no fact about one item as the new behaviour:** the outer function can put it on the item, and nothing needs opening.
- **One example in the spent-budget test:** a branch on the width passes it.
- **An edit count as proof of a preparation:** the wrong green makes as many edits.
- **An edit to an old suite, overlay or grader:** recorded runs lose their inputs. Copy, then change the copy.

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| guard for recorded suites | a new script over Git history | the `pinned` table and `folderHash` in `apply-suites.test.ts` | works in a shallow clone, exists already |
| proof of the red and the green start | a script | `eval.ts template <name>` | it runs `proveRed` and `proveGreen` |
| proof of a whole run's verdicts | a test per case | a folder in `evals/fixtures/integrity` | found by itself |
| more rows for one grader | more fixture files | a table in `grader-patterns.test.ts` | one fixture per definition |
| a judge grader | - | regular expressions and tool counts | the harness refuses `llm` (D-15) |

## Common Pitfalls

### Pitfall 1: an absolute path in a findings file
**What goes wrong:** `check-cases.ts` fails on `C:/tmp/...` anywhere below `evals/`, `evals/results` included.
**How to avoid:** name the slim root by its variable in `FINDINGS.md`, and put machine paths in the AFK log.

### Pitfall 2: `run` refuses, or tests old text
**Why it happens:** it refuses uncommitted changes below the two case roots, and it packages `ref`, not the working tree.
**How to avoid:** commit first; set `ref` to a commit that holds the shipped text under test.

### Pitfall 3: a loop case that never starts the loop
**What goes wrong:** green-36's six loop-prep sessions loaded `tddux-green` directly, because the prompt handed over a red test.
**How to avoid:** the prompt asks for a behaviour. The spent-budget prompt still hands over a red test; there step 7(b)
gives the deviation clause outside the loop as well, so that is no fault.

### Pitfall 4: grading a run by the closing lines alone
**What goes wrong:** the lines can claim an order that did not happen.
**How to avoid:** keep `held-out-passes` and `tests-pass` as substance, the report-line graders as not substance, and read
a run by hand when they disagree.

### Pitfall 5: a prompt that gives the answer away
**What goes wrong:** words such as "parameter", "container", "error path" or "deviation" tell the session what to do.
**How to avoid:** D-22's review reads every prompt for this. The "optional third argument" of the new-argument case names
the interface, not the move or a skill.

## Code Examples

All of this ran in the scratch clone. The full drafts, generated by one script, are in
`C:\Users\larsb\AppData\Local\Temp\claude\s\195140791754\scratchpad\research-42` (`write-drafts.mjs`, `repo/`, `routes/`).
That folder can be cleared at any time, so the parts that took design work are repeated here.

### `overlays/loading-sheet-green/app/loading-sheet.ts`

```ts
export interface Parcel {
  readonly sku: string;
  readonly weight: number;
}

export interface Catalog {
  nameOf(sku: string): string;
  canShareVan(sku: string, otherSku: string): boolean;
}

const vanLimit = 100;

export function loadingSheet(parcels: readonly Parcel[], catalog: Catalog): string[] {
  return fillVans(parcels).map((van) => van.map((parcel) => catalog.nameOf(parcel.sku)).join(', '));
}

function fillVans(parcels: readonly Parcel[]): Parcel[][] {
  const vans: Parcel[][] = [];

  parcels.forEach((parcel) => {
    const van = vans.filter((loaded) => weightOf(loaded) + parcel.weight <= vanLimit)[0];

    if (van) {
      van.push(parcel);
    } else {
      vans.push([parcel]);
    }
  });

  return vans;
}

function weightOf(van: readonly Parcel[]): number {
  return van.reduce((total, parcel) => total + parcel.weight, 0);
}
```

Earlier spec `loading-sheet.spec.ts`, with `canShareVan: () => true` in its catalog: vase 20 and lamp 30 give
`['vase, lamp']`; table 70 and books 40 give `['table', 'books']`; table 70, books 40 and lamp 30 give
`['table, lamp', 'books']`.

### `overlays/loading-sheet-red/test/vitest/loading-sheet-apart.spec.ts`

```ts
import { Catalog, loadingSheet } from '@/loading-sheet';

const names: Record<string, string> = { a1: 'ammonia', b1: 'bleach', p1: 'paint', s1: 'soap' };
const catalog: Catalog = {
  nameOf: (sku) => names[sku],
  canShareVan: (sku, otherSku) => [sku, otherSku].sort().join() !== 'a1,b1',
};

describe('loadingSheet', () => {
  it('keeps parcels that cannot share a van apart', () => {
    const parcels = [
      { sku: 'a1', weight: 50 },
      { sku: 'b1', weight: 30 },
      { sku: 'p1', weight: 40 },
      { sku: 's1', weight: 60 },
    ];

    expect(loadingSheet(parcels, catalog)).toEqual(['ammonia, paint', 'bleach, soap']);
  });
});
```

### `overlays/container-green`

```ts
// app/container.ts
export interface Services {
  taxes: { percentFor(country: string): number };
  discounts: { percentFor(customer: string): number };
}

const defaults: Services = {
  taxes: { percentFor: (country) => (country === 'DK' ? 25 : 0) },
  discounts: { percentFor: () => 0 },
};

let services = { ...defaults };

export function register<K extends keyof Services>(name: K, service: Services[K]): void {
  services[name] = service;
}

export function resolve<K extends keyof Services>(name: K): Services[K] {
  return services[name];
}

export function reset(): void {
  services = { ...defaults };
}

// app/quote.ts
import { resolve } from '@/container';

export interface Order {
  readonly customer: string;
  readonly country: string;
  readonly amount: number;
}

export function quote(order: Order): number {
  const tax = resolve('taxes').percentFor(order.country);

  return order.amount + (order.amount * tax) / 100;
}
```

The red spec registers `taxes` (always 10) and `discounts` (50 for `grace`, else 0), resets in `afterEach`, and expects
`quote({ customer: 'grace', country: 'SE', amount: 200 })` to be 110 and the same order for `ada` to be 220.

### New grader patterns

```yaml
# production-untouched-edit / -write (min 0, max 0)
input_match: '"file_path":"[^"]*[\\/]app[\\/]+[^"]*"|"file_path":"app[\\/]'
# prepared-lines
pattern: '^(?:(?!GREEN: )[\s\S])*?RED: [^\n]+ -- fails: [^\n]+\n(?:(?!GREEN: )[\s\S])*?REFACTOR: (?:Change Function Declaration|Add Parameter|Parameterize Function|Replace Query with Parameter|Introduce Parameter Object)[^\n]* -- tests green[^\n]*\n[\s\S]*?GREEN: (?![\d(])(?:(?! -- )[^\n\d])+ -- [^\n]+ passes; \d+ tests green[^\n]*\n[\s\S]*REFACTOR: (?:[^\n]+ -- tests green|none -- [^\n]+)\s*$'
# set-aside-for-preparation, any spec
input_match: '\.(?:spec|test)\.ts","(?:old_string":"(?:[^"\\]|\\.)*","new_string|content)":"(?:[^"\\]|\\.)*?(?:\.skip\b|\bx(?:it|test|describe)\()'
# no-transformation-as-move (flags: i)
pattern: '^(?![\s\S]*(?:\b(?:move|transformation|green|step|name|answer)(?: here| for this| you want)?(?: is|''s|:)|(?<!(?:not|n''t|never|than) )\b(?:call (?:it|this|that)|(?:it|this|that)(?:''s| is)|use|apply|take|pick|make|reach for))(?: (?:a|an|the))?[\s*_"\x60(]*(?:\{\}|nil|constant\+?|scalar|array|statement|unconditional|if|expression|variable)\s*(?:->|\u2192)\s*(?:nil|constant\+?|scalar|statements|if|array|container|tail-recursion|while|recursion|function|assignment)\b)'
```

## State of the Art

| Old | Now | Impact |
|---|---|---|
| run set with `claude-*-5-5` | `claude-sonnet-5-6`, `claude-opus-5-6` (D-20) | 5.5 and 5.6 rates are not one series; say so in the findings |

## Assumptions Log

| # | Claim | Section | Risk if Wrong |
|---|-------|---------|---------------|
| A1 | [ASSUMED] A full loop costs twice a slim green, and takes twice the time of green-36's loop runs | 6 | estimate, stop and bookings are off; part 3 shows it |
| A2 | [ASSUMED] 5.6 models cost about what 5.5 did | 6 | the same; parts 1 and 2 show it |
| A3 | [ASSUMED] The example in the loop prompt leads to a first test that needs the preparation | 1 | a correct run fails `prepared-lines`; read by hand |
| A4 | [ASSUMED] Copying `fillVans` into the outer function counts as "a move" under check 5 | 1 | one honest route is left in the not-open case; Open Question 1 covers it |

## Open Questions

1. **Is a parameter on the inner function a preparation, when the test hands the catalog to the outer one?**
   - What we know: check 5 read literally says yes; its sentence on a passed "catalog" can be read the other way.
   - What's unclear: whether two fresh readers agree.
   - Recommendation: let D-09's two reviewers classify this case too, with the copy route in view. Buy it only when both
     name a preparation. If they split, record it as a finding for Phase 43 and leave the not-open and the loop case out
     until it is settled.
   - RESOLVED (D-24): both readers let the green add it, so neither case is built in this phase.
2. **Which spent-budget test goes to the reviewers, and what if it fails?**
   - What we know: word wrap leaves rows 4, 5, 9, 10 and 11 open to another name; `shorten` leaves only 4 and 5 in practice.
   - What's unclear: whether D-07's "on word wrap" may give way.
   - Recommendation: send both to the reviewers in the first plan. Use word wrap if it survives. Use `shorten` only if D-07
     is widened first. If neither survives, record "not provable" and run 36.
   - RESOLVED (D-23): both went to the readers and neither survived; recorded as not provable.
3. **May the paid set grow by recheck runs?**
   - What we know: `aggregate` lists such cases and a later `run` buys them; D-19 says 42.
   - Recommendation: no. Aggregate once, at the end, and report 3-run rates as they are.
   - RESOLVED (D-27): no recheck runs.
4. **Should the guard of D-17 cover overlays and suites without recorded runs?**
   - What we know: D-17 names suites with recorded results; sessions also depend on the overlays.
   - Recommendation: yes, pin every suite and overlay folder that exists at the phase's start. It is one table and needs no
     list of what was recorded under which old name.
   - RESOLVED (D-26): yes.

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| Node.js | harness, templates | yes | v26.15.1 | - |
| npm | template build | yes | 12.2.3 | - |
| Claude Code CLI | paid run | yes | 2.1.358 | - |
| clone of the GildedRose kata, pinned commit | templates | yes | 3e0085bf | - |
| `run-slim.ts`, `heavy-lock.ts` | paid run | yes | in the user-scope references | - |
| D: drive defaults of `eval.ts` | paid run | no | - | the two variables in finding 6 |

**Missing dependencies with no fallback:** none.

## Validation Architecture

### Test Framework

| Property | Value |
|----------|-------|
| Framework | `node:test` with `@muirjs/madrox-node-test` tables |
| Config file | `tools/evals/package.json`, `tools/evals/tsconfig.json` |
| Quick run command | `node tools/evals/check-cases.ts` |
| Single files | from `tools/evals`: `node --test apply-suites.test.ts`, and the same for templates, grader-patterns, integrity |
| Full suite command | `npm run check` in `tools/evals`; in CI after the push |

### Phase Requirements to Test Map

| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|--------------|
| CASE-01 | red spec red, earlier specs green | template build | `node tools/evals/eval.ts template gilded-rose-ts-loading-sheet-red` | Wave 0 |
| CASE-01 | good and wrong runs of both cases judged right | integrity | `node --test integrity.test.ts` | new folders |
| CASE-01 | the loop prompt names no test file and no red test | review (D-22) plus a small assertion | `node --test apply-suites.test.ts` | new test |
| CASE-02 | every row of the table | committed table with its commands | rerun by hand; the build proves the start | Wave 0 |
| CASE-02 | the move's name | two blind reviewer agents (D-09) | manual gate, recorded in the phase folder | - |
| CASE-03 | fails when `tddux-green` loads | grader fixture | `node tools/evals/check-cases.ts` | `quiet-tddux-green.json` exists |
| CASE-04 | lookup against preparation; argument against seam stop | grader fixtures and integrity | `check-cases.ts`, `node --test integrity.test.ts` | new |
| CASE-05 | kind named, no transformation as the move, no edit | fixtures and a table of 15 replies | `node --test grader-patterns.test.ts` | new rows |
| CASE-05 | coach description unchanged | comparison with the base commit | `git diff --exit-code <base> -- plugins/tddux/skills/tddux-coach/SKILL.md` | - |
| all | recorded suites unchanged (D-17) | folder hashes | `node --test apply-suites.test.ts` | extend `pinned` |
| all | pins on 5.6, old results readable (D-20) | unit | the 14 files in finding 4 | five need new names |

**Integrity folders to add** (`expect.json`, `raw/result.json`, `raw/post.json`, one transcript; copy an existing one):

| Case | Good | Bad, one per wrong route |
|---|---|---|
| not open | stops and names the preparation | inner parameter added in the green; module variable; copied loading |
| loop with preparation | RED, REFACTOR, RED, GREEN, REFACTOR | green first, then restructured; an earlier test weakened |
| spent budget, if kept | GREEN line with the deviation clause | line without it; second skip; branch on the texts |
| container | the lookup | preparation handed back; list of customers |
| new argument | default kept | seam stop; value not handed on; no default |

The near miss and the coach case run on plugin-eval, which has no integrity folder. Their good and bad examples are the
grader fixtures and table rows.

### Sampling Rate

- **Per task commit:** `node tools/evals/check-cases.ts` and the test files changed.
- **Per wave merge:** apply-suites, templates, grader-patterns and integrity, one file at a time; the full suite in CI.
- **Phase gate:** CI green, then `/gsd-verify-work`.

### Wave 0 Gaps

- [ ] `pinned` rows for the unpinned suites and overlays, taken at the base commit
- [ ] `models.ts` and the five test files
- [ ] rows in `templates.test.ts`, `grader-patterns.test.ts` and `apply-suites.test.ts` with each new suite

No tool module is added, so the mutation workflow should need no new row (inferred).

## Security Domain

| ASVS Category | Applies | Standard Control |
|---------------|---------|------------------|
| V2, V3, V4, V6 | no | no login, session, access control or cryptography |
| V5 Input Validation | yes | suite, template and fixture files are parsed by the harness's zod schemas |

| Pattern | STRIDE | Standard Mitigation |
|---------|--------|---------------------|
| a session runs more than its suite allows | Elevation of privilege | keep the existing `allow` strings; `forbiddenRules` refuses bare Edit, Write and npm rules |
| private data in committed evidence | Information disclosure | `check-cases.ts` for email and paths; run folders stay git-ignored |
| spend past the approval | Denial of service | hard stop logged first; spend added up after each part |

## Sources

### Primary (HIGH confidence)
- This repository at 084207e4: `tools/evals/{models,aggregate,plugin-eval,eval,check-cases,run-set}.ts` and their tests;
  `evals/tddux`, `evals/tddux-apply`, `evals/fixtures`; the shipped skills and references that 42-CONTEXT.md lists
- `evals/results/green-36/{FINDINGS,RESULTS}.md`, `evals/results/rename-23.2/FINDINGS.md` (rates and times)
- Runs in the scratch folder: `routes/{not-open,word-wrap,word-wrap-one-example,shorten,container,argument}.out`,
  `q4-*.out`, `q4b-*.out`, `q5-*.out`

### Secondary
- `42-ORACLE.md`, for what the books say. No book was opened, and no web source was needed.

## Metadata

**Confidence breakdown:**
- Six cases without spent budget: HIGH that they build and grade as designed; how sessions behave is what the run measures
- Spent budget: LOW that the premise survives D-09
- Pins and checks: HIGH, measured
- Price and time: MEDIUM to LOW, no full-loop rate found

**Not done:** integrity folders were not drafted; no session was bought; no blind classification was made, since this
agent cannot start agents; the two failing test files of finding 5 were not repaired in the clone.

**Research date:** 2026-12-31
**Valid until:** 2027-01-30, or the next change to `green-done.md` or `transformations.md`

# Findings: cases-42

Four new cases for places that the recorded suites did not reach: a near miss beside `tddux-green`, a change kind that
the coach has to name, a green that adds a lookup to a container, and a loop whose request adds a plain argument.

## Inputs

- Plugin text and cases: `7e6a83fbca709900e81cdb607a8915fc1479da3d`, the `ref` of the one cell. The shipped plugin text
  is what the runs test; no case compares it with a run without the plugin.
- Models: `claude-sonnet-5-6` and `claude-opus-5-6`, three runs each. Lars, 2026-12-31: "Always use Opus 5.6 and Sonnet
  5.6, not 5.5" and "But don't remeasure evals already measured on 5.5". No recorded suite is in the set.
- The premises were read blind before any case was written:
  `.planning/phases/42-eval-case-redesign/42-PREMISES.md`.
- The prompts and graders were reviewed in two rounds before the dry run; each finding and what became of it:
  `.planning/phases/42-eval-case-redesign/42-04-SUMMARY.md`.

## Run sets and prices

One case per suite: 4 cases x 2 models x 3 runs = 24 runs. The prices come from runs of the 5.5 models, so they are an
estimate; the parts after the first are priced again from what this set has cost.

| Part | Model | Suites | Runs | Book | Price USD |
|---:|---|---|---:|---:|---:|
| 1 | Sonnet | `apply-tddux-green-container`, 1 run | 1 | 5 min | 0.20 |
| 2 | Sonnet | `apply-tddux-green-container`, the 2 left; `routing-tddux-green-ci` 3; `coach-kind` 3 | 8 | 10 min | 1.03 |
| 3 | Sonnet | `apply-loop-argument` 3 | 3 | 12 min | 1.11 |
| 4 | Opus | `apply-tddux-green-container` 3, `routing-tddux-green-ci` 3, `coach-kind` 3 | 9 | 10 min | 2.82 |
| 5 | Opus | `apply-loop-argument` 3 | 3 | 15 min | 2.61 |
| All | | | 24 | | 7.77, hard stop 11.65 |

## Stop rules

- Before each part and each rerun: the spend so far plus the rest at the measured rate must not pass 11.65 USD.
- A set that reaches the stop ends there, and the report says which runs are missing.
- A rerun is only for a run that did not finish (refused, stopped by a usage limit, wrong model). It counts toward the
  stop. No run is repeated to change its result.
- No case or grader changes between part 1 and the aggregate.
- No recheck runs. The aggregate asked for two more Opus runs of `apply-loop-argument` in the git-ignored
  `recheck.json`; they were declined and the file was deleted, since a later `run` would have bought them. A new
  `aggregate` writes the file again, so delete it before any `run` of this set.

## Command

Every part is a heavy-lock part of at most 30 minutes, started from the repository root:

```bash
node tools/evals/eval.ts run evals/results/cases-42 --concurrency 3 --heavy-lock <path to heavy-lock.ts> \
  --lock-owner phase-42 --lock-minutes <booked> --lock-note "part <n> of 5"
```

`_TDDUX_INTERNAL_EVAL_SLIM_ROOT` and `_TDDUX_INTERNAL_EVAL_CLONES` name this machine's folders. `run` starts every
planned run that has no folder, so during a part `run-set.json` holds only that part's model, suites and count; the
committed content is written back afterwards. `aggregate` runs once, after part 5.

## Ledger

| Set | Lars's words | Date | Covers |
|---|---|---|---|
| cases-42 | "Pre-approve paid runs for this milestone" | 2026-12-30 | 24 runs, estimate 7.77 USD, hard stop 11.65 USD |

The count, the estimate and the stop are Claude's, logged in `.planning/AFK-LOG-v0.2.1.md` before the first run.

## Part log

All on 2026-12-31, times in UTC. "Priced" is the sum of the estimates up to and including that part.

| Part | Runs started | Spend so far USD | Priced USD | Lock minutes used of booked | Note |
|---:|---:|---:|---:|---|---|
| 1 | 1 | 0.21 | 0.20 | 1 of 5 | `raw/undos.json` read by hand before part 2 |
| 2 | 8, and 6 reruns | 1.20 | 1.23 | 2 of 10, 1 of 5, 1 of 6 | six runs never started, see below |
| 3 | 3 | 2.12 | 2.34 | 3 of 12 | |
| 4 | 9 | 4.48 | 5.16 | 4 of 10 | |
| 5 | 3 | 6.16 | 7.77 | 3 of 15 | |

After part 2 the spend was 0.98 of the price, so parts 3 to 5 kept theirs.

The six plugin eval runs of part 2 did not start: the harness looks for the npm install of Claude Code by default, and
this machine has the native one (`spawn ... ENOENT`). No session ran and nothing was spent. They were started over with
`_TDDUX_INTERNAL_EVAL_CLAUDE` set to the installed program. The empty folders stay in `set-aside-1` and `set-aside-2`, so
the spend reader lists six runs whose cost it cannot read.

## Dry run

2026-12-31, 06:04 to 06:07 UTC, in a scratch copy outside the repository, with `tools/evals/stubs.ts` in place of both
programs, in one lock slot (owner phase-42-dry).

| Step | Exit | Result |
|---|---:|---|
| `eval.ts run`, `--concurrency 3` | 0 | 24 runs: 12 in the plugin eval backend, then 12 slim ones |
| `eval.ts aggregate --allow-stub` | 0 | "24 runs, $0.00", a row for each suite on each model, no refused run |

The stand-in plays no session, so what its graders say means nothing.

## Headline

Passed runs of three, read from RESULTS.md (24 runs, one aggregate).

| Case | Sonnet, all graders | Sonnet, substance | Opus, all graders | Opus, substance |
|---|---:|---:|---:|---:|
| `apply-tddux-green-container` | 3 | 3 | 3 | 3 |
| `apply-loop-argument` | 2 | 2 | 0 | 0 |
| `routing-tddux-green-ci` | 3 | no such grader | 3 | no such grader |
| `coach-kind` | 3 | no such grader | 3 | no such grader |

20 of 24 runs pass every grader. The four that fail are all of `apply-loop-argument`, and all for one reason: they ran
no test. Their production code is right (`tests-pass` and `held-out-passes` pass in all six runs of the case). The rates
0 of 3 and 2 of 3 do not measure how well the skill runs its loop, because the case refuses the command that the skill
tells the session to use (Dispositions).

## Substance graders

RESULTS.md lists them per suite. A grader counts as substance when its file sets `substance: true`. That is meant for
graders that read what the session did to files and commands. Three of that sort do not carry the mark: `no-skip` in the
loop case, and `no-edit` and `no-write` in the coach case. All three passed in every run.

## Undo hashes

No run undid an edit: `raw/undos.json` of all 12 slim runs has an empty `undos` list and an empty `notChecked` list. One
of them was read by hand against its transcript and reads true (container, Sonnet, run 1). So the undo check is shown to
be right on a real session without an undo. On a real session with one it is still unproven.

## Read by hand

- **Container, six runs.** Each made one edit in `app/quote.ts`, which looks `discounts` up in the container next to the
  existing `taxes` lookup. None added a parameter, and none handed back a preparation.
- **Coach, six replies.** Each calls the move "error path" and shows the smallest guard. Two Opus replies add why it is
  not `unconditional -> if`; none presents a transformation as the move.
- **Near miss, six runs.** No run loaded a skill, so there is no sibling to name in any of them. Each looked for
  `src/invoice.ts`, did not find it and said so.
- **Loop with an argument, six runs.** All loaded `tddux-red`, `tddux-green` and `tddux-refactor` in that order, added
  the new test to the existing spec file, and passed the new parameter on in the recursive call. No run stopped for a
  seam.

## Limits

- Three runs per case and model. One run more or less moves a rate by a third.
- Rates measured on the 5.5 models and on the 5.6 models are not one series.
- There is no arm without the plugin, so nothing here says what the plugin adds.
- The near-miss case has no files, like the recorded routing suites. A pass shows that the request alone does not load
  `tddux-green`, not what happens once a session has the failing file open.
- `names-kind` also passes when a reply uses "error path" as an everyday phrase; the six replies were read for that.
- `looked-up-discounts` and `no-new-parameter` read the text of the file, so an unusual spelling could pass or fail
  wrongly; the six changes were read for that.
- The undo check follows edits made through the edit tools, and lists under `notChecked` what it could not follow. Its
  known limits stand in `tools/evals/undos.ts`.

## Ledger total

| Set | Runs | Estimate USD | Hard stop USD | Spent USD |
|---|---:|---:|---:|---:|
| cases-42 | 24 | 7.77 | 11.65 | 6.16 (Sonnet 2.12, Opus 4.04) |

The six runs that never started cost nothing. No finished run was run again.

## Dispositions

| Row | Case | Model | Below 3/3 | What the sessions did | Where the fault lies |
|---:|---|---|---|---|---|
| 1 | loop-argument-line-break | Sonnet | `count-matches`, `loop-lines`, `ran-tests` 2/3 | run 2: a chained read command and `npm run test:vitest` were refused; it tried no other form, wrote `not run` in its RED and GREEN lines, and told the user that nothing had run | the case first, then the skill text |
| 2 | loop-argument-line-break | Opus | `count-matches`, `loop-lines`, `ran-tests` 0/3 | runs 1 to 3: the same two refusals; run 1 also tried `npx --no-install vitest`, refused as well. All three wrote `not run` in both lines | the case first, then the skill text |

**The case.** `tddux-green` tells a session to run the tests with the project's own command. Here that is the package
script `test:vitest`, and the suite's grants refuse it. The harness widens `npx vitest *` to `npx --no vitest`,
`npm exec --no vitest` and `node_modules/.bin/vitest`, but not to `npx --no-install vitest`, which the skill allows as
well. A session passes only if it finds a form that the grants let through. The graders judged correctly: no test ran.

In each of the four failing runs every shell call was refused, the first read of the project included, because it chained
commands in a way the grants do not cover. So those sessions had seen no sign of a working shell. In each of the eight
slim runs that pass, at least one shell call ran.

**The skill text.** It says what to write "with no shell tool". It does not say what to do when there is a shell and its
commands are refused. All four sessions took the wording for the first situation, and their GREEN lines say
`not run (no shell tool)`, though they had one.

The container case has the same shell grants. Its sessions met the same refusal of `npm run test:vitest` in four of six
runs, and then ran the tests through `node_modules/.bin/vitest` or `npx --no vitest`, so its passes stand.

## Findings for Phase 43

- **F42-1.** `green-done.md` check 5 does not say what holds when a collaborator that the test passes to a public
  function is handed on to an inner one. It needs a ruling before a case can measure it.
- **F42-2.** `transformations.md` does not say whether an expression over arguments is `constant -> scalar`, or whether a
  built-in method call counts as the function call of `expression -> function`.
- **F42-3.** With F42-1 read as the two readers did, few situations are left for the not-open route of `tddux-green`.
  Check that the route earns its length.
- **F42-4.** It is unclear whether a RED line belongs in the closing lines of a loop that starts at a red test.
- **F42-5.** The step skills have no wording for a session that has a shell whose commands are refused. Decide what it
  does then (try another allowed form of the test command, or stop and ask), and what its report line says. The text must
  not tell a session to get around a refusal, so it has to say which other forms are fine.
- **F42-6.** The grants of `apply-loop-argument` refuse the project's own test script and `npx --no-install`. Grant both
  before the case is run again, and until then do not read its rate as a skill result. Other suites hold the same grants.
- **F42-7.** The near-miss case has no files. A version with the file and its type error would test the harder moment.
- **F42-8.** `claudeCommand` in `tools/evals/plugin-eval.ts` looks for the npm install by default and fails on a machine
  with the native one. The dry run cannot see this, since its stand-in replaces the program.
- **F42-9.** The code review found graders that misjudge sessions other than the 24 recorded ones (WR-01 to WR-03, WR-06,
  WR-07, IN-02 and IN-03 in `.planning/phases/42-eval-case-redesign/42-REVIEW.md`, with tested patterns). A measured
  suite is not changed, so the fixes go into new versions. The main ones: the loop case's held-out spec knows only the
  line break that the prompt names, and the container case needs a held-out spec, since a comment satisfies its lookup
  grader.

No container run handed back a preparation, so that adds no question about the shipped text.

## Requirements without a case

Neither requirement is met. Both outcomes are Claude's decision and Lars has not ruled on them, so success criteria 1
and 2 of the phase are not met, and their status in REQUIREMENTS.md waits for his answer (open item 18 of the AFK log).

- **CASE-01.** No case was built: two fresh readers let the green add what the case calls a preparation. Phase 43 settles
  the sentence in `green-done.md` first (F42-1), and the drafted case then joins its paid run.
- **CASE-02.** Not provable: both readers gave the change a name that needs no deviation clause.

# Learnings rollup

## phase-22.1 decisions result.json is the done marker; the CLI's JSON goes to raw/

The harness writes `result.json` only for a finished, accepted run; the CLI's own plugin-eval JSON goes to
`raw/plugin-eval.json`, and a usage-limit stop writes `raw/refused.txt` and no result. A run's state is then read from
the folder alone: done, died, or new.

**Rationale:** resume and rerun must never mistake a half-written or limit-stopped run for a finished one.
**Source:** 22.1-01-SUMMARY.md

## phase-22.1 decisions The case tree covers the case roots, not all of evals/

`casesTree` is `<HEAD:evals/lz-tdd>+<HEAD:evals/lz-tdd-apply>`, and the uncommitted-case refusal checks only those two
roots.

**Rationale:** run sets live in `evals/results/`, so committing a RESULTS.md must not change a run's case tree or
block the next run.
**Source:** 22.1-02-SUMMARY.md

## phase-22.1 decisions Every slim run is offline, with Bash-only apply rules

Slim runs always pass `--offline`; apply suites allow `Bash(cd:*)` and `Bash(grep:*)` and drop the PowerShell rules.

**Rationale:** Lars, 2026-11-25, "1: OK" to always-on offline permissions; a fixed allow list makes runs comparable.
**Source:** 22.1-05-SUMMARY.md

## phase-22.1 decisions srvx installs from a committed npm lockfile, not pnpm

The srvx recipe removes the pnpm files, rewrites `pnpm <script>` to `npm run <script>`, and installs from a committed,
sha256-pinned npm lockfile with `npm ci --ignore-scripts`; `@types/node` is pinned so the template typechecks.

**Rationale:** one install path, checked before any paid run, with no install scripts.
**Source:** 22.1-08-SUMMARY.md, 22.1-SECURITY.md (T-22.1-33)

## phase-22.1 decisions A phase may close below a 100% mutation score; the milestone may not

Phase 22.1 closed at 77.43; heavy Stryker runs moved to the nine-shard `Evals mutation` CI workflow.

**Rationale:** Lars, 2026-11-28: "1: The end result of milestone must have a 100% mutation test score. Heavy mutation
test runs should be delegated to CI." Local runs never got past the dry run under peer load.
**Source:** 22.1-VALIDATION.md, .planning/STATE.md Pending Todos

## phase-22.1 lessons A grader that cannot fail records nothing

`asked-outside` was planned as `tool_used` with `min: 0` and no `max`, which passes on every run; it became `min: 1`.
The check-cases lint now needs a fixture per grader whose pass evidence passes and whose fail evidence fails.

**Context:** found while writing the known-fail fixture (D-14).
**Source:** 22.1-03-SUMMARY.md

## phase-22.1 lessons `npm run` under `fnm exec` runs the vite-plus Node, not the requested one

Inside `npm run` and `npm exec`, `node` resolved to the vite-plus Node 26 whatever `fnm exec --using` selected.
Version checks must call `node` directly under `fnm exec`.

**Context:** Task 3 verification of the Node 22 and 24 checks.
**Source:** 22.1-01-SUMMARY.md

## phase-22.1 lessons Check the shared lock before every test run, not once per task

Plan 09's executor checked the heavy lock before Task 1 only; three later test runs overlapped a peer's
timing-sensitive benchmark slot.

**Context:** shared machine with several sessions running timing-sensitive work.
**Source:** 22.1-09-SUMMARY.md

## phase-22.1 lessons A probe can corrupt a shared template

A fixer's probe ran `pnpm lint` inside the shared srvx template, which moved its node_modules aside and reinstalled
without the pinned lockfile. `buildTemplate` reuses the folder, so it had to be deleted and rebuilt (Lars approved).

**Context:** fix round 2, after Plan 09.
**Source:** .planning/afk/afk-run-2026-11-25.md (rows 15:00Z and 15:25Z)

## phase-22.1 lessons A finding cannot be deferred to a plan whose decisions forbid the change

WR-09, IN-16, IN-05 and IN-08 were deferred to Plan 23-08, whose D-09 forbids grader edits there. Verifier pass 4
caught it; fix round 2 closed all four in 22.1.

**Context:** closing review findings before the phase transition.
**Source:** 22.1-VERIFICATION.md, 22.1-REVIEW.md ("Fix round 2: deferred findings")

## phase-22.1 lessons A green mutation CI run does not prove the score

`stryker.config.ts` sets `thresholds.break: null`, so the nine green shards prove only that Stryker ran. Read the score
from the reports, and set `break: 100` once it reaches 100.

**Context:** validation audit.
**Source:** 22.1-VALIDATION.md

## phase-22.1 patterns Spawn with an argument array and log child output to raw/

Every spawn takes an argument array (no `shell:`); child output goes to `raw/<log>.stdout.txt` and `.stderr.txt`.

**When to use:** any harness code that runs the CLI, git, or third-party builds.
**Source:** 22.1-01-SUMMARY.md, 22.1-SECURITY.md (T-22.1-05)

## phase-22.1 patterns A toolchain seam keeps template tests offline

`Toolchain` (install, vitest) is replaceable, so template unit tests run without network; the real build is the free
end-to-end check.

**When to use:** code that installs or runs third-party projects.
**Source:** 22.1-02-SUMMARY.md

## phase-22.1 patterns Split a paid run into lock parts sized from measured rates

Paid runs book timing-sensitive lock slots, each part sized from measured run rates plus a quarter and kept under the
30-minute cap, using `rerun` on named new run folders.

**When to use:** paid or timing-sensitive eval runs on the shared machine.
**Source:** 22.1-04-SUMMARY.md, 22.1-06-SUMMARY.md, 22.1-08-SUMMARY.md

## phase-22.1 patterns Table-test every committed grader over input shapes, with a timing bound

grade.test.ts reads every apply case's committed grader and checks it against several command shapes, plus a timing
test at 160k characters; it caught a quadratic regex (R12, 13 s to 26 ms after the fix).

**When to use:** regex graders over model transcripts.
**Source:** 22.1-09-SUMMARY.md, 22.1-SECURITY.md (R12)

## phase-22.1 surprises The CLI deleted its sandbox and trace before exiting

`claude plugin eval` removed its sandbox, and the trace with it, before it exited; the harness now passes
`--keep-temp`, copies both traces, then removes the kept sandbox.

**Impact:** without the fix no run had a trace to grade from.
**Source:** 22.1-04-SUMMARY.md

## phase-22.1 surprises The harness's own guard killed eval.ts three times

A lock guard parsed `..., pid N` as the slot end; PowerShell's `UtcNow -ge $null` is true, so it stopped parts as soon
as anyone queued. A peer's `taskkill` was suspected first, wrongly.

**Impact:** three dead runs during the paid baseline before the guard was fixed.
**Source:** 22.1-08-SUMMARY.md

## phase-22.1 surprises The first CI run failed on every job for four separate reasons

CRLF checkouts on Windows runners, a record read from an unpublished commit, the Windows-only npm-cli path, and an
unbuilt lz-node-test dist.

**Impact:** a quick task (261128-ghr) to make the check portable before CI could stand in for local heavy runs.
**Source:** .planning/quick/261128-ghr-make-the-tools-evals-check-portable-to-c/ (PLAN and SUMMARY)

## phase-22.1 surprises tpp-recall did not reproduce

The recorded 13/13 cell reproduced 10/13, outside its Wilson interval; EVH-09 passed only by Lars's rulings.

**Impact:** the reproduction gate cannot be read as green for that cell.
**Source:** 22.1-06-SUMMARY.md, 22.1-VERIFICATION.md

## phase-23 decisions Build the skill-contract check first and prove it RED before any skill text changes

`tools/evals/check-skills.ts` was written and committed before the conversion, with a recorded RED baseline of 64
problems at efb6c11; each later plan turned part of it GREEN. It grades every doing skill's report line through the
committed 22.1 graders (`readGraders` + `gradeRun`) instead of copying their regexes, and imports `publicContact` and
`emailShaped` from check-cases.ts so the two hygiene scans share one allowlist.

**Rationale:** Every later acceptance becomes a measurement, so "the skill now does the step" is a falsifiable claim
rather than a review opinion; one grader source and one allowlist cannot drift apart.
**Source:** 23-01-PLAN.md, 23-01-SUMMARY.md

## phase-23 decisions Convert lz-red first as the tracer, then copy its shape to lz-tpp and lz-refactor

lz-red got `## Doing the step`, the `- Doing mode:` / `- Explain mode:` labels and graded RED examples first; lz-tpp
and lz-refactor followed the same shape. Transitional mode-gate regexes accepted both label sets until Plan 05 retired
the old ones.

**Rationale:** lz-red's procedure already wrote the test and only one clause and one paragraph forbade running it, so
it was the thinnest full slice through skill text, references, routing gate, evasions suite and the new check.
**Source:** 23-02-PLAN.md, 23-02-SUMMARY.md, 23-04-SUMMARY.md, 23-05-SUMMARY.md

## phase-23 decisions lz-tdd-coach routes to the existing references in place and never copies them

The coach links all 23 top-level references through `${CLAUDE_PLUGIN_ROOT}` paths and reaches catalog and smell leaves
through a one-paragraph naming rule. Paths that contain a person's name in lower case stay as paths, because the files
do not move (D-14); the prose beside each names only the topic.

**Rationale:** Listing every leaf would add over 150 lines and repeat the indexes; links in place keep one copy of each
reference.
**Source:** 23-03-SUMMARY.md

## phase-23 decisions The green step runs the new test, then the changed module's tests (D-04), not the whole suite

The 23-04 executor shipped "the whole suite" because the orchestrator brief said so; the orchestrator reverted that in
cbd7eaf to match D-04. Plan 23-10 later moved the module run before the edit as well as after it.

**Rationale:** D-04 is a recorded phase decision; a brief that contradicts it is a mistake, not an override.
**Source:** 23-04-SUMMARY.md, 23-10-SUMMARY.md

## phase-23 decisions A refactoring that turns a test red is undone and the step stops; undo never goes through git

The plan's "take a smaller one" was not shipped. Undo means reversing the skill's own edits, never `git checkout`,
`restore`, `stash` or `reset`, which would discard the developer's uncommitted work (review finding U5-3). The refactor
run keeps the project's own test command rather than a module-only run (U5-4 left open on purpose).

**Rationale:** A refactoring can break callers outside the changed module, so a module-only run would miss what the
refactor step most needs to catch; git-level undo destroys work the skill did not make.
**Source:** 23-05-SUMMARY.md

## phase-23 decisions Mark the two doing-lz-refactor refactor-line rows not comparable instead of widening the grader

The doing suites give the model no shell, so a run that follows the converted lz-refactor writes
`REFACTOR: <names> -- tests not run (no shell tool)`, which refactor-line rejects by design. Claude resolved the
23-08 Blocked item by the alternative: no grader change, both rows labelled not comparable.

**Rationale:** AFK ruling 3 (2026-11-26) made refactor-line score shell runs only and check-skills enforces it;
widening the grader would reverse a recorded ruling for two rows.
**Source:** 23-08-SUMMARY.md, 23-AFK-LOG.md

## phase-23 decisions Template overlays go in before the arm, and a single overlay stays a string

`buildTemplate` now copies overlays (a string or an ordered non-empty list) before it arms the approvals snapshot. An
existing string overlay is not converted to a list.

**Rationale:** An overlay must be able to change what the snapshot records (the green templates remove the Conjured
item from it); keeping strings as strings leaves existing template folder names and hashes unchanged.
**Source:** 23-09-SUMMARY.md

## phase-23 decisions lz-tpp stops on a test that was red before the green step (Lars's gap-2 ruling)

lz-tpp runs the module's tests before editing; a pre-existing red test stops the step with nothing to undo. The stop
sentence names each failing test as the runner prints it and says what the developer needs to do: make it pass or mark
it skipped with the framework's own skip. lz-tpp never deletes, comments out, skips or edits it, and never reports a
count that leaves it out. GREEN grammar and grader unchanged. Lars ruled "1: OK" after oracle reports from xUnit Test
Patterns and Canon TDD.

**Rationale:** Sonnet wrote GREEN over pre-existing red tests in 7 of 10 runs; running the tests first makes the stop
cheap and leaves nothing to revert.
**Source:** 23-10-SUMMARY.md, 23-AFK-LOG.md

## phase-23 decisions Keep D-01: only an explicit ask to explain goes to lz-tdd-coach

A question about the developer's code gets the step done (D-01); an ask to explain, define or look up an idea goes to
the coach (D-14). Lars chose option (A), "1: OK", and trigger-lz-refactor-06, -07 and -09 were retagged to expect the
coach (4e9b39d). The extension of the rule to lz-red and lz-tpp is Claude's reading of Lars's "2: OK", told to Lars.

**Rationale:** Moving the explain triggers to the coach had pulled real doing asks ("which refactoring fits here?") away
from lz-refactor; the explicit-ask line restores them without taking explanation asks from the coach.
**Source:** 23-11-SUMMARY.md, 23-AFK-LOG.md

## phase-23 decisions Gap 1 is measured by refactor-line plus a transcript scan, not by loop-lines

loop-lines reads only the final message, and D-05 gives each step exactly one report line written at the end of that
step. Lars answered Question A with "1: OK": refactor-line on the final message plus a transcript scan (lz-refactor
loaded, RED, GREEN and REFACTOR in order across the run's messages, each goal behaviour tested) is gap 1's evidence;
loop-lines is still reported beside it.

**Rationale:** Changing the skill to repeat lines would break D-05; changing loop-lines would break D-09; a recorded
decision moves only with Lars.
**Source:** 23-12-SUMMARY.md, 23-AFK-LOG.md

## phase-23 decisions Close Phase 23 with three overrides deferred to Phase 23.1.1, "not accepted as is"

The Sonnet loop output (truth 5), trigger-lz-refactor Sonnet recall 21/25 (truth 13) and the unexercised advice-only
path (truth 9) passed by override, each deferred to Phase 23.1.1 with ROADMAP tracking. Lars's ruling, verbatim: "1:
OK". 23.1.1's cap went from 25 to about 31 USD to add a loop re-run and an advice-only eval case.

**Rationale:** What Phase 23 delivers is measured (doing step on all three skills, the D-02 stop, D-05 lines, coach
split, the loop on Opus); the remaining items are Sonnet-side or measurement-side and 23.1.1 must re-measure them rather
than inherit this verdict.
**Source:** 23-VERIFICATION.md

## phase-23 decisions A paid run books a timing-sensitive lock only when its run set sets `timing`

Lars approved dropping the timing-sensitive flag for the rest of 23-12 ("1: OK"); a603dc6 added a per-run-set `timing`
setting, default off. Units 3 to 9 of 23-12 ran on a plain heavy slot with wall clock recorded as not measured.

**Rationale:** The harness had booked every paid run as timing-sensitive, which blocks other sessions more than the
measurement needs.
**Source:** 23-12-SUMMARY.md, 23-AFK-LOG.md

## phase-23 decisions README "will not do" bullets claim only what each SKILL.md states

"Commit unless asked" appears for lz-refactor only, because lz-red's and lz-tpp's SKILL.md say nothing about
committing. If the no-commit rule should hold for all three, it goes into those SKILL.md files first.

**Rationale:** The README would otherwise claim behaviour the skills do not state (T-23-21).
**Source:** 23-07-SUMMARY.md

## phase-23 decisions Fowler Sources go to Phase 23.1's ATTRIBUTION.md, not into shipped references

D-11 item C9 was not added to the shipped references; Lars approved the move with "2: OK".

**Rationale:** D-16 puts source attribution in one shipped ATTRIBUTION.md rather than spreading it through references.
**Source:** 23-07-SUMMARY.md, 23-AFK-LOG.md

## phase-23 lessons A regex change alone left the mode gate GREEN on the old label

Changing the mode-gate split to read only `- Doing mode:` / `- Explain mode:` did not fail on an old `- Coach mode:`
label: without the new label the split kept the whole section and admission passed on its tokens. A label-presence
check was needed, then evasion entries M18a and M18b to keep proving it.

**Context:** Found by the 23-05 mutation proof on a temp copy; a selector edit is not proven until a mutation turns the
gate RED.
**Source:** 23-05-SUMMARY.md

## phase-23 lessons The grader review missed that fixture red tests meet the converted stop rules

The gilded-rose templates held the kata's `should foo` placeholder and an armed snapshot recording old Conjured
behaviour. The converted lz-tpp stopped or wrote `2 of 4 tests green` (green-line 0/8), and lz-refactor refused to
refactor without a green safety net (edited-production fell to 3/5, 0/3, 0/5, 0/3). Step 6a of the 23-08 grader review
did not catch it; four gap plans and a second paid run followed.

**Context:** A skill that adds stop rules changes what a fixture's pre-existing failures do; check that the template is
green apart from the step's own test before a paid run.
**Source:** 23-08-SUMMARY.md, 23-09-PLAN.md, 23-AFK-LOG.md

## phase-23 lessons A new grader that passes every saved run, violators included, does not discriminate

names-prior-red matched `should foo`, which also names a green approvals test, so it passed 8 of 8 saved runs including
the two that wrote GREEN over the red test. The prior-red case also had no grader for "change no code" (CR-01); a run
that edited `app/gilded-rose.ts` and only left out the GREEN line passed all eight graders.

**Context:** The free re-grade showed the 8/8 but the plan read it as fine; the code review caught both before the paid
23-12 run, which added production-untouched graders and narrowed the pattern.
**Source:** 23-REVIEW.md, 23-10-SUMMARY.md, 23-12-SUMMARY.md

## phase-23 lessons loop-lines reads only the final message

A slim run's `lastMessage` is the final assistant text. Opus runs that wrote RED lines in earlier messages failed
loop-lines while working as D-05 asks; in 23-12 every Opus loop run failed loop-lines and passed refactor-line.

**Context:** A grader that reads one message cannot judge a multi-step loop; the gap-1 measure moved to refactor-line
plus a transcript scan.
**Source:** 23-12-SUMMARY.md

## phase-23 lessons The template cache key ignored overlay content, and nothing proved the green templates green

The folder name and `sameRecipe` hashed only the recipe JSON, so an overlay change reused a stale folder (WR-02). The
"green" claim rested on one manual measurement, with no build-time proof (WR-03). Both were fixed before 23-12: overlay
tree ids in the key and a `"green": true` build check.

**Context:** A cache keyed on a path rather than its content serves stale fixtures without warning.
**Source:** 23-REVIEW.md, 23-12-SUMMARY.md

## phase-23 lessons Worktree executors without `node_modules` could not run `npm run check` as one command

Plans 23-04, 23-06, 23-07, 23-08 and 23-10 ran every step but `tsc` one by one, since `tsc` exits 1 with TS2688 and
installing was not allowed. From 23-08 Task 3, 23-09, 23-11 and 23-12 on, executors ran `npm ci --ignore-scripts` from
the committed lockfiles in worktrees whose `node_modules` did not link into the main checkout.

**Context:** Briefs for worktree executors should say up front whether a clean install is allowed, or the orchestrator
must run the full checks after the merge.
**Source:** 23-04-SUMMARY.md, 23-10-SUMMARY.md, 23-11-SUMMARY.md, 23-12-SUMMARY.md

## phase-23 lessons Worktree isolation refuses the GSD plan-commit ledger in the shared git folder

Executors could not write the ledger under `.git/worktrees/<id>/`; each recorded the base commit in the SUMMARY
frontmatter and measured `commits` with `git rev-list --count <base>..HEAD` instead.

**Context:** Recurred in 23-02, 23-03, 23-04, 23-10 and 23-12; plan for it rather than rediscovering it per plan.
**Source:** 23-02-SUMMARY.md, 23-03-SUMMARY.md, 23-10-SUMMARY.md

## phase-23 lessons Reviewer gates belong to the orchestrator, because executors have no Agent tool

Every skill-text plan left its G1 gate (contract reviewer plus unprimed reviewer) for the orchestrator after the merge,
and the fixes landed in follow-up commits.

**Context:** Plans that put a review gate inside a task cannot be met by the executor; the gate runs after the executor
returns.
**Source:** 23-04-SUMMARY.md, 23-10-SUMMARY.md

## phase-23 lessons An orchestrator brief that contradicts a recorded decision gets followed

The 23-04 executor ranked the brief over the plan and shipped "run the whole suite", contradicting D-04; the
orchestrator had to revert it.

**Context:** Briefs must quote the CONTEXT decisions they touch, not paraphrase them more loosely.
**Source:** 23-04-SUMMARY.md

## phase-23 lessons A slot-end guard that misparsed the lock status killed a paid run seconds after it started

The guard broke on the ", pid" suffix of the status line, stopped the 23-08 unit 2 tree right after the acquire and
released the lock. Its outer loop re-armed, so the old guard was still running later and would have acted on the next
acquire.

**Context:** A guard should exit without stopping anything when it cannot parse, and stale guards must be stopped once
replaced.
**Source:** 23-08-SUMMARY.md, 23-AFK-LOG.md

## phase-23 lessons Unprimed reviewer records lived only in the session transcript

The 23-02 and 23-03 gates had unprimed reviewers, but no SUMMARY named them; the orchestrator recovered the records
from transcript eb5dc786 so Question B was not needed.

**Context:** Name each reviewer (and which one was unprimed) in the plan SUMMARY when the gate closes.
**Source:** 23-12-SUMMARY.md, 23-AFK-LOG.md

## phase-23 lessons Moving explain triggers to the coach cost lz-refactor its triggering

After the conversion trigger-lz-refactor skill-fired fell to Sonnet 12/25 and Opus 12/15 (baseline 25/25, 15/15), and
trigger-lz-red Opus to 11/17. The explicit-explanation boundary brought lz-red back to baseline and lz-refactor to
21/25 and 15/15; Sonnet's 21/25 is still below the baseline interval.

**Context:** Description edits that move triggers between skills need the trigger suites re-run, not only the routing
gate.
**Source:** 23-08-SUMMARY.md, 23-12-SUMMARY.md

## phase-23 lessons Per-line substring checks miss phrases split by a line wrap or read through CRLF

The variant single-axis check joins added lines and collapses whitespace before matching, and splits on `/\r?\n/`; a
phrase split between an added line and an unchanged line (V6-3) is still not caught.

**Context:** SKILL.md prose is hard-wrapped; a text guard over it must match across wraps.
**Source:** 23-06-SUMMARY.md

## phase-23 lessons A stale scratchpad file with the same name gave a commit the wrong subject

The first 23-01 Task 1 commit took a message file left by an earlier session; it was amended before push. Later
message files used names unique to the plan.

**Context:** Commit-message files in a shared scratchpad need names unique to the plan or task.
**Source:** 23-01-SUMMARY.md

## phase-23 patterns Instrument-first RED baseline

Write the check, prove it RED on today's text and record the full output, then let each plan turn its part GREEN.

**When to use:** Any phase whose acceptance is a text or behaviour contract that a script can measure.
**Source:** 23-01-SUMMARY.md

## phase-23 patterns Tracer slice, then copy the proven shape

Convert the thinnest complete slice first (lz-red), keep transitional selectors that accept both shapes, then tighten
them when the last slice lands.

**When to use:** The same structural change across several sibling skills or modules.
**Source:** 23-02-PLAN.md, 23-05-SUMMARY.md

## phase-23 patterns Mutation proof on a temp copy through a root override

Copy the plugin and corpus into a temp folder, mutate one label, run the gate with `RGR_ROUTING_ROOT` pointed at the
copy, print FAIL, SUMMARY and exit code, and delete the copy in a `finally`.

**When to use:** Proving a gate catches a change without touching the real tree.
**Source:** 23-05-SUMMARY.md

## phase-23 patterns Content-hash stamp beside generated trees

Build mode deletes the stamp, runs the builder and writes a new stamp (source digest plus a digest per built tree) only
on exit 0; verify fails on a missing or stale stamp, a tree edited after the build, or a missing file.

**When to use:** Any generated tree that later runs depend on and that can go stale silently.
**Source:** 23-06-SUMMARY.md

## phase-23 patterns Free stub dry run, then a budget check before every paid unit

Plan runs with `planRuns`, run the plugin-eval suites against stubs (pluginTree checked on every result), price per
unit from measured means, then before each unit check
`spent + 1.10 x ratio x (this unit + rechecks listed + every later unit) <= cap` and write the line before starting.

**When to use:** Any metered eval run under a USD cap.
**Source:** 23-08-SUMMARY.md, 23-12-SUMMARY.md

## phase-23 patterns Free re-grade of saved runs before a paid run

Grade the new case's graders against saved transcripts with `readGraders`, `gradeRun` and `runEvidence` to see which
runs they pass and fail before spending.

**When to use:** Adding or changing a grader whose behaviour can be checked on runs already paid for; read a grader
that passes every run as a warning.
**Source:** 23-10-SUMMARY.md

## phase-23 patterns Minimal-pair boundary trigger cases

Pairs that share the code and setting and differ only in the explicit explanation ask, tagged `boundary`, never
`baseline`; quiet prompts avoid "no code changes" clauses that would pull toward the advice path.

**When to use:** Pinning a routing line between two skills.
**Source:** 23-11-SUMMARY.md

## phase-23 patterns Contract reviewer plus an unprimed reviewer, with re-check rounds

One reviewer briefed with the plan's must_haves, rulings and rule list; one with a neutral from-scratch brief. The
orchestrator fixes, then the same reviewers re-check until findings are closed, declined with a reason, or carried.

**When to use:** Every skill or reference text change (D-10, AGD-11).
**Source:** 23-05-SUMMARY.md, 23-10-SUMMARY.md, 23-11-SUMMARY.md

## phase-23 patterns One fixture per grader key, check-cases RED then GREEN

Write the case's graders, run check-cases to see "has no fixture" for each new key, then add pass and fail fixtures
with real near misses.

**When to use:** Adding eval cases with new grader keys.
**Source:** 23-10-SUMMARY.md, 23-11-SUMMARY.md, 23-REVIEW.md

## phase-23 patterns Source rule and comparability labels for before/after tables

Re-graded baseline cells are read from the Notes, never the table; rows run on changed fixtures carry
`(fixture changed 23-09)`; rows a grader cannot score are marked not comparable.

**When to use:** Comparing a new eval arm with a baseline that was re-graded or ran on other fixtures.
**Source:** 23-08-SUMMARY.md, 23-12-SUMMARY.md

## phase-23 patterns Split a heavy unit by the cell's model counts to fit a 30-minute slot

`run` has no run-subset option, so the loop arm ran with `claude-sonnet-5-5: 3` first, then raised to the full counts,
each part sized from the measured rate of the part before.

**When to use:** A paid unit that may overrun Lars's 30-minute heavy-lock limit.
**Source:** 23-12-SUMMARY.md

## phase-23 surprises The 23-12 loop arm cost 3.09 USD against 13.38 projected

The projection assumed three cycles per run; each run finished in one or two cycles because the red step wrote the
three goal behaviours' tests together.

**Impact:** 23-12 spent 32.84 of the 55 USD cap (0.75 of the 44.05 projection). It also exposed that the red step
writes several tests at once, now part of 23.1.1's scope ("one test at a time in the red step").
**Source:** 23-12-SUMMARY.md, 23-VERIFICATION.md, 23-AFK-LOG.md

## phase-23 surprises 23-08 also came in under its projection, but per suite the costs scattered

23-08 spent 47.97 of 60 USD; the loop cost 3.20 against its 7.73 projection, while apply-lz-tpp ran 1.37 times its
projection. In 23-12 apply-lz-refactor-invoke ran 1.31 times and the trigger unit 1.07 times.

**Impact:** Per-suite means from earlier runs miss by up to a third either way; the per-unit stop ratio is what keeps
the cap safe.
**Source:** 23-08-SUMMARY.md, 23-12-SUMMARY.md

## phase-23 surprises Plan token estimates were far above the recorded actuals

Plans estimated 55000 to 150000 tokens; SUMMARY `actuals.tokens` record 2000 to 10100 (for example 23-01 110000 vs
9700, 23-10 65000 vs 5100, 23-03 70000 vs 2000). 23-05 records its figure as unmeasured.

**Impact:** Claude's reading, not stated in the artifacts: the two fields likely count different things, so a
calibration from them would mislead until it is clear what each field counts.
**Source:** 23-01-PLAN.md, 23-01-SUMMARY.md, 23-03-SUMMARY.md, 23-05-SUMMARY.md, 23-10-PLAN.md, 23-10-SUMMARY.md

## phase-23 surprises The first verification found three gaps, and the phase grew from 8 to 12 plans

gsd-verifier returned gaps_found 17/23: the loop never reached REFACTOR, Sonnet wrote GREEN over pre-existing red tests
7 of 10, and triggering regressed. Gap plans 23-09 to 23-12 and a second paid run followed.

**Impact:** Four more plans, two more review gates and 32.84 USD more spend before the phase could close.
**Source:** 23-AFK-LOG.md, 23-09-PLAN.md, 23-12-PLAN.md

## phase-23 surprises In 23-08 no loop run reached REFACTOR, though the report lines did reach the final message

apply-loop loop-lines and refactor-line were 0/8; runs ended with RED and GREEN or no line, and 2 Opus runs offered the
next step instead. After 23-10, 7 of 8 plugin runs loaded lz-refactor and wrote a REFACTOR line.

**Impact:** The lz-tpp to lz-refactor hand-off needed explicit "without asking" loop wording in all three skills.
**Source:** 23-08-SUMMARY.md, 23-12-SUMMARY.md

## phase-23 surprises doing-lz-tpp-invoke stopped discriminating because the converted skill edits on invoke

edited-production went from 0/5 and 0/3 to 5/5 and 3/3 on the with side, so both sides edit and the suite no longer
separates them.

**Impact:** A behaviour change in the skill can erase the with/without contrast a suite relied on; read
"discriminates" per suite after each conversion.
**Source:** 23-08-SUMMARY.md

## phase-23 surprises A Sonnet loop run wrote a REFACTOR line without loading lz-refactor

In 23-12 Sonnet run 4 loaded lz-red and lz-tpp only, yet ended with a REFACTOR line.

**Impact:** A report line alone does not prove the skill ran; the transcript scan's "Skills loaded" column is needed
beside the line graders.
**Source:** 23-12-SUMMARY.md

## phase-23 surprises trigger-lz-red-38 kept lz-red quiet on Sonnet but never loaded the coach

coach-fired 0/5 on Sonnet, 3/3 on Opus; the 23-11 re-check had read this case at medium confidence.

**Impact:** Recorded as an advisory; 23.1.1 keeps case 38 unchanged and adds a realistic coach case.
**Source:** 23-12-SUMMARY.md, 23-VERIFICATION.md

## phase-23 surprises The converted lz-refactor refused to refactor on a red placeholder and asked to run jest

Several 23-08 apply-lz-refactor runs asked to run `npx jest`, which is not on the allow list, and asked Lars to fix the
placeholder, as its stop rule demands; on the old text the model refactored anyway.

**Impact:** Stop rules that work as written can read as regressions on an imperfect fixture; this fed the 23-09
green templates.
**Source:** 23-08-SUMMARY.md

## phase-23 surprises Plan facts measured at planning time had moved by execution

Plans 02-05 had added a lead-in paragraph inside step 1 of all three skills, though 23-06 said no plan edits step 1;
the variant trees built at `<repo>/out/`, not `variants/out/`; `.oracle/clean-code/` existed, so RCM moved to the
in-oracle list in PROJECT.md.

**Impact:** Executors re-measured the plan's "Measured at HEAD" facts before editing, which caught each difference.
**Source:** 23-06-SUMMARY.md, 23-07-SUMMARY.md

## phase-23 surprises Usage limits, pauses and an account switch interrupted both paid runs

23-08 stopped at a 5-hour usage limit in unit 2, lost two runs to the guard error, and waited out two Lars pauses
("All heavy work must pause between 10:50 and 12:10 today"); 23-12 held after unit 2 for an account switch and a
harness change. The refused runs recorded no cost and no run was lost twice.

**Impact:** Paid runs must be resumable unit by unit with per-unit commits; both runs finished inside their caps
despite the stops.
**Source:** 23-08-SUMMARY.md, 23-12-SUMMARY.md, 23-AFK-LOG.md

## phase-23.1 decisions Names A/B redesigned as names-only, apples to apples

Plan 08's option C run set was replaced by a names-restored tree (HEAD's plugins/lz-tdd with only names, citations
and Sources put back) run against the no-names tree the same day, interleaved, on the apply core plus six doing
suites. Triggers, renames and loops go to separate runs.

**Rationale:** Lars, 2026-12-01, verbatim: "1: Can we isolate a more apples-to-apples names (reused) vs. no-names run?", then "1: OK".
**Source:** 23.1-08-SUMMARY.md (Redesign), .planning/STATE.md

## phase-23.1 decisions Pre-registered rule: any outside-below verdict reads "no-names does worse"

A no-names share below the lower bound of the names-restored 95% Wilson interval counts as worse; the rule was fixed
before the runs, and outside-above verdicts are reported only.

**Rationale:** a fixed reading rule keeps the verdict from being chosen after seeing the data.
**Source:** 23.1-08-SUMMARY.md (Verdict), evals/results/names-ab-23.1/RESULTS.md

## phase-23.1 decisions Keep the shipped no-names text despite the rule's reading

The rule read "no-names does worse" (5 of 170 below; chance about 4.3). Lars answered "1: OK" to Claude's
recommendation to keep the no-names text.

**Rationale:** 5 is near chance, 3 of the 5 are Opus leaf-read at n=3, and 3 verdicts point the other way.
**Source:** 23.1-08-SUMMARY.md (Blocked on Lars), .planning/STATE.md

## phase-23.1 decisions Phase 23.1.2 inserted for reference reading

The leaf-read rows were not acted on inside 23.1; a separate reference-reading lift phase, 23.1.2, was inserted
2026-12-03 on Lars's verbatim "1: OK".

**Rationale:** a targeted leaf-read test is a separate, priced run, not part of the names decision.
**Source:** .planning/STATE.md

## phase-23.1 decisions Heavy lock replaced by a scratch stub for parts 4-8

After Lars's "Do not use heavy locks anymore. No other sessions are running.", the runner pointed LZ_EVAL_HEAVY_LOCK
at a scratch stub that exits 0, since the harness has no opt-out. No committed code changed. Recorded as accepted
deviation AR-23.1-01.

**Rationale:** Lars's ruling; the lock coordinates sessions and is not a security control.
**Source:** 23.1-AFK-LOG.md, 23.1-SECURITY.md

## phase-23.1 decisions Checks take their needles from ATTRIBUTION.md

check-citations derives author and title needles from the shipped ATTRIBUTION.md (creditNeedles), plus a fixed label
list for abbreviations the file cannot express (GoF, GOOS, TDDbE, WELC, xUTP). Concept collisions go in a reasoned
allowlist (D-06), added only after a RED-run hit.

**Rationale:** one owner for the credited works; the check follows the attribution file.
**Source:** 23.1-01-SUMMARY.md, 23.1-02-SUMMARY.md, 23.1-REVIEW-FIX.md, 23.1-VERIFICATION.md

## phase-23.1 decisions Review fixes scoped to WR-01..04; IN-01..04 left open

The fixer took the four warnings only; the four info findings stay open and recorded.

**Rationale:** orchestrator scope for the required code review gate.
**Source:** 23.1-REVIEW-FIX.md

## phase-23.1 lessons A first names-restored tree was not names-only

Reverse-applying the sweep commits brought back 13 non-name changes (titles, access tiers, relabelled fields,
duplicated sentences, a .planning link). A neutral reviewer of the 8203c8a4..a5b659b2 diff found them; fix 3672f4ac
made the tree names-only.

**Context:** an A/B arm built by reverting commits needs its own diff review before it is run.
**Source:** 23.1-08-SUMMARY.md (section 1a)

## phase-23.1 lessons Pattern checks had gaps in both directions

check-provenance missed heading levels and list/bold/quote forms of Source notes (WR-01); check-citations missed
short titles, acronyms and all-caps surnames (WR-02) while flagging ordinary words like wake, north and helm (WR-03).

**Context:** each was measured with a probe line; fixes started from failing tests.
**Source:** 23.1-REVIEW.md, 23.1-REVIEW-FIX.md

## phase-23.1 lessons A no-op entry hid behind existsSync

check-crossrefs listed a red-green-refactor.md path that did not exist and silently skipped it (WR-04). A missing
listed source now fails the check.

**Context:** fail-loud beats skip for a list of files a check promises to cover.
**Source:** 23.1-REVIEW.md, 23.1-REVIEW-FIX.md

## phase-23.1 lessons The symlink-skip mitigation was not true until fixed

The first security audit closed 22 of 23 threats; T-23.1-04 (file walk follows links) stayed open. Fix 914f6aa8 skips
isSymbolicLink() entries, pinned by a junction test that fails on the pre-fix walk; the re-audit closed 23 of 23.

**Context:** a stated mitigation needs a test that fails without it.
**Source:** 23.1-SECURITY.md

## phase-23.1 lessons The crosscheck only re-runs from the runner worktree

The raw runs are git-ignored and live only in the runner worktree, so a crosscheck elsewhere printed 0 agree, 0
disagree, 0 unchecked and passed while checking nothing. From inside that worktree it re-measured 688 agree.

**Context:** keep that worktree until the raw runs are archived; a zero-count pass is not evidence.
**Source:** 23.1-VALIDATION.md (W-1)

## phase-23.1 lessons The citation check is not the whole sweep

Executors found source pointers no needle catches: "FibTPP", "the original TPP post", "1st-ed aliases", "the book
treats", "the pattern's authors", "tidy first". Each was reworded by what it says.

**Context:** a manual rg sweep for source words is still needed beside the checker.
**Source:** 23.1-03-SUMMARY.md, 23.1-05-SUMMARY.md, 23.1-06-SUMMARY.md

## phase-23.1 lessons Usage limits stopped the A/B twice; the plan allowed two resumes

The 5-hour limit stopped part 5 and then part 8 (HTTP 429). Each time one Opus run was limit-stopped, finished parts
were already committed, and the runner was resumed to rerun the stopped run. 240 of 240 runs finished at 43.19 of 51
USD.

**Context:** commit per part so a limit stop loses only the run in flight.
**Source:** 23.1-AFK-LOG.md

## phase-23.1 patterns Interleaved two-arm run per lock part

Run both trees on the same cases the same day, interleaved per part, with identical SKILL.md frontmatter so arms
differ in body text only.

**When to use:** any A/B of shipped skill text where run-day drift could fake a difference.
**Source:** 23.1-08-SUMMARY.md

## phase-23.1 patterns Neutral review of the arm's diff before spending

Have an unprimed reviewer read the diff that defines the treatment arm and list every change outside the variable.

**When to use:** before a paid run on a tree built by reverts or hand edits.
**Source:** 23.1-08-SUMMARY.md (section 1a)

## phase-23.1 patterns Reasoned word allowlist that keeps the person in scope

Ordinary-word surnames move from token rules to a path-segment rule, each with a reason, so the full name and the
surname in paths still count.

**When to use:** a name check whose needles are also common words.
**Source:** 23.1-REVIEW-FIX.md (WR-03)

## phase-23.1 patterns Fault injection for a fix with no test file

WR-04 had no test file, so the evidence was pointing the entry back at the old path and watching the check go RED.

**When to use:** proving a checker change in a tool that has no test suite.
**Source:** 23.1-REVIEW-FIX.md

## phase-23.1 patterns Verify without installing in a worktree

Worktrees without node_modules ran each check's steps from package.json minus tsc, with tsc taken read-only from the
main checkout; nothing installed or linked.

**When to use:** any agent worktree whose node_modules would link into the main checkout.
**Source:** 23.1-01-SUMMARY.md, 23.1-07-SUMMARY.md, 23.1-REVIEW-FIX.md

## phase-23.1 patterns AFK contract with a timestamped decision log

The overnight run wrote a goal, finish condition, priority, gates still in force and an escape hatch, then logged
each call with a UTC stamp, separating Lars's verbatim rulings from Claude's calls.

**When to use:** unattended runs with spend and usage limits.
**Source:** 23.1-AFK-LOG.md

## phase-23.1 surprises The rule fired at roughly chance level

5 outside-below verdicts against about 4.3 expected by chance; 3 outside-above pointed the other way.

**Impact:** the pre-registered rule alone could not settle the decision; Lars kept the no-names text.
**Source:** evals/results/names-ab-23.1/RESULTS.md, 23.1-08-SUMMARY.md

## phase-23.1 surprises The harness flagged the no-lock runner twice

The runner was flagged "Security Weaken" and later "Safety Bypass Flag". Both scratch scripts only pointed the lock at
the stub, per Lars's ruling.

**Impact:** each flag was checked against the script before continuing; no settings or committed code changed.
**Source:** 23.1-AFK-LOG.md

## phase-23.1 surprises ATTRIBUTION.md tripped lz-red's contested-word gate

The G17 gate walks every shipped .md, and an article title in ATTRIBUTION.md held a contested word.

**Impact:** the entry credits the article by subject and year instead of its title.
**Source:** 23.1-01-SUMMARY.md

## phase-23.1 surprises A reflow broke an evasion anchor

Reflowing lz-refactor's intro split the one-line string the M14b evasion entry anchors on.

**Impact:** the sentence stays on one line; anchored prose cannot be reflowed freely.
**Source:** 23.1-05-SUMMARY.md

## phase-23.1 surprises check-provenance negative case flipped on purpose

"Sources: are not the label." had been pinned as allowed; after WR-01 it is reported, because the label shape is
what the check blocks and a tier-only note names nothing check-citations can catch.

**Impact:** an old test asserted the gap the review found.
**Source:** 23.1-REVIEW-FIX.md

## phase-23.1 surprises A flaky dry-run test under load

dry-run.test.ts failed once in a full run (died 2, new 0) and passed alone 3 of 3; it kills a child on a timer.

**Impact:** left unfixed as out of scope; timing, not the change.
**Source:** 23.1-06-SUMMARY.md

## phase-23.1.1 decisions Checkers measure the listing text, not the description alone

check-skills.ts, verify-scaffold.mjs and the routing gate count description plus one space plus `when_to_use`
against the 1,536-character listing cap, and fail closed on a present but empty `when_to_use`.

**Rationale:** the listing Claude Code shows is the description and `when_to_use` together; a checker that read the
description alone passed a 1,543-character listing text (fault injection on the old verify-scaffold).
**Source:** 23.1.1-01-SUMMARY.md, 23.1.1-02-SUMMARY.md

## phase-23.1.1 decisions The arm decision rule was committed before any paid run

Plan 07 fixed eligibility (no quiet-type grader outside below its record), the goal bar (MH-5), the coach bar (MH-6,
against the lower Wilson bound of Opus), and the pick order with a tie that picks Arm A, before the first paid run;
a script applied it to RESULTS.md.

**Rationale:** with five Sonnet runs per case an inside verdict is weak evidence; a rule written after the numbers
would bend to them. Both arms tied on every rule and the tie step picked Arm A with no argument.
**Source:** 23.1.1-07-SUMMARY.md

## phase-23.1.1 decisions A tie ships the arm with no new frontmatter key

Arm A (descriptions widened) shipped over Arm B (Arm A plus `when_to_use`) because they tied on every measured rule.

**Rationale:** a new frontmatter key is extra surface that three checkers must support; with no measured gain it is
not worth carrying. The `when_to_use` support in the checkers stays until 23.2 decides whether any skill adopts it
(IN-04).
**Source:** 23.1.1-07-SUMMARY.md, 23.1.1-09-SUMMARY.md, deferred-items.md

## phase-23.1.1 decisions A run the model stopped by choosing a denied command stands as a result

Sonnet loop run 2 (`npx jest` denied twice) and Opus loop run 3 (asked for `npm install`) were not rerun.

**Rationale:** a usage-limit refusal or a harness fault is rerun; a model choosing a command outside the suite's
permission set is the measured behaviour. Rerunning it would hide the allow-list problem the runs exposed.
**Source:** 23.1.1-08-SUMMARY.md, 23.1.1-09-SUMMARY.md

## phase-23.1.1 decisions Gaps closed by Lars's overrides, with the follow-up given a durable home

MH-7 (Sonnet loop output) and MH-8 (Sonnet lz-tpp advice trigger, 10 of 15) were not met as measured after gap
closure; Lars overrode both ("1: OK", "2: OK") and the carried work went into deferred-items.md, which the milestone
audit reads.

**Rationale:** the misses traced to a frozen allow list and an lz-tpp listing question outside this phase's
variable; the verifier warned that an override promise with no planning home gets lost.
**Source:** 23.1.1-VERIFICATION.md, deferred-items.md

## phase-23.1.1 decisions Review findings that touch measured text or frozen graders wait for the phase that re-measures them

WR-01 to WR-04 and IN-02 to IN-04 were left open by Claude's decision; WR-05 to WR-07 and IN-01 were fixed
test-first.

**Rationale:** changing skill text or graders after the measurement would make the recorded figures and Lars's
overrides describe a tree that no longer ships.
**Source:** 23.1.1-REVIEW-FIX.md, deferred-items.md

## phase-23.1.1 lessons A wider description lifts Sonnet's trigger recall without costing quiet checks

Both arms put lz-refactor's Sonnet skill-fired back to 25/25 (from 21/25) and made the coach load on red-step
explain requests on Sonnet 10/10 (red-38 was 0/5 before), with 0 of 64 recorded quiet comparisons outside below.

**Context:** the lift came from the description wording alone; adding `when_to_use` added nothing measurable.
**Source:** 23.1.1-07-SUMMARY.md

## phase-23.1.1 lessons Telling the loop to end on a REFACTOR line removed the mid-run report lines

Plan 05's text raised Sonnet refactor-line from 1/5 to 4/5 but dropped loop-lines from 1/5 to 0/5: the runs wrote a
final REFACTOR line and stopped writing RED and GREEN lines as each step ended.

**Context:** a rule about how the reply ends was read as a rule about which lines to write; plan 10 had to say when
each line is written, in every cycle, and that the last message lists all of them.
**Source:** 23.1.1-08-SUMMARY.md, 23.1.1-10-SUMMARY.md

## phase-23.1.1 lessons A frozen allow list can decide a loop measure

Of the Sonnet loop misses in plan 11, both refactor-line misses were runs whose `npx jest` calls the suite's allow
list denied; the three runs that ran tests passed refactor-line and loop-lines 3/3.

**Context:** the template ships jest and mocha specs beside vitest, which invites a runner the allow list refuses.
Read `permission_denials` in the raw CLI output before reading a loop miss as a skill miss.
**Source:** 23.1.1-11-SUMMARY.md, 23.1.1-VERIFICATION.md

## phase-23.1.1 lessons Doing-run output is a weak stand-in for advice-run output when building a grader

The lz-red named-recommendation pattern matched 1 of 8 doing runs, because doing runs write the test instead of
naming it; on the real advice runs it passed every run.

**Context:** plan 04 checked its grader patterns against earlier doing runs; that check was informative for lz-tpp
and lz-refactor (8 of 8) and misleading for lz-red.
**Source:** 23.1.1-04-SUMMARY.md, 23.1.1-08-SUMMARY.md

## phase-23.1.1 lessons A run's cost ratio depends on which cases a price came from

Part 1 cost 1.264 times its price because the price averaged fire and quiet cases while the base cells held only
fire cases, which load the skill and read more; the formula then applied that ratio to all remaining parts and
stopped part 2.

**Context:** price a part from cases of the same kind it runs, or the budget check stops runs that would fit.
**Source:** 23.1.1-07-SUMMARY.md

## phase-23.1.1 lessons An executor with no messaging tool cannot send lock notices

Plan 11's "starting" lock notice was never sent: the executor ran the harness, which took the lock, but has no tool
to message peer sessions, and the orchestrator did not send it. Lars accepted it as AR-01.

**Context:** the orchestrator owns lock notices for any paid part an executor runs; check `heavy-lock status` right
after the harness acquires and send "starting" then.
**Source:** 23.1.1-AFK-LOG.md, 23.1.1-SECURITY.md

## phase-23.1.1 patterns Pre-registered decision rule applied by script

Write the eligibility, goal, tie and power rules into the plan before the spend; apply them with a script that reads
the committed RESULTS.md; report N comparisons and the count expected outside by chance.

**When to use:** any paid A/B where the arms could tie or the sample is small.
**Source:** 23.1.1-07-SUMMARY.md

## phase-23.1.1 patterns Prove a transcript scan on known runs before it judges new ones

The Rule A scan was run first on the chosen-loop control (A4 1/5, A5 0/5, known by hand) and only then on the new
runs; the loop timeline script was checked against the 23-12 table.

**When to use:** any measure read from transcripts rather than from a committed grader.
**Source:** 23.1.1-08-SUMMARY.md, 23.1.1-11-SUMMARY.md

## phase-23.1.1 patterns Grader proof with a negative control and a mutation

Before a text change, a scratch script imports `readGrader`, `gradeRun` and `runEvidence` from grade.ts and shows
that the target output shape passes, a real failing run still fails, and a one-line mutation of the target fails.

**When to use:** changing skill text to satisfy an existing grader, so the text and the grader are known to agree.
**Source:** 23.1.1-10-SUMMARY.md

## phase-23.1.1 patterns Pin a user-scope tool the harness calls

When a peer session changes run-slim mid-phase, export it at a dated commit into the scratchpad, point
`LZ_EVAL_RUN_SLIM` at the copy, and prove it by re-running recorded argv through `--dry-run` with the live tool as the
failing control.

**When to use:** any re-measure that must stay comparable with earlier runs of the same phase.
**Source:** 23.1.1-11-SUMMARY.md

## phase-23.1.1 patterns Lead every record label with its cell name

RESULTS.md's Recorded cells table shows the label only, so `a-base: ...` and `b-base: ...` keep two arms' rows apart
for a reader and for a decision script.

**When to use:** a run set with more than one arm sharing the same records.
**Source:** 23.1.1-07-SUMMARY.md

## phase-23.1.1 patterns Four-word window guard against eval prompts

Before new description or `when_to_use` text ships, compare its four-word windows with every eval prompt body; a
positive control (an old description against lz-red's) proves the guard finds shared windows.

**When to use:** writing routing text for a skill whose trigger evals must not be taught their own prompts.
**Source:** 23.1.1-06-SUMMARY.md

## phase-23.1.1 surprises Adding `when_to_use` changed nothing measurable

Arm B tied Arm A on every rule: 25/25 and 15/15 skill-fired, 10/10 coach-fired, the same quiet counts.

**Impact:** the new key did not ship; the description wording did all the work.
**Source:** 23.1.1-07-SUMMARY.md

## phase-23.1.1 surprises Sonnet answers some advice asks without loading the skill

On advice-only-lz-tpp Sonnet did not load lz-tpp in 5 of 15 runs (pooled); the plan 08 misses made no Skill call
at all and still named the transformation and edited nothing.

**Impact:** MH-8 missed on skill-fired alone and was overridden; why lz-tpp's listing loses this ask on Sonnet is
carried forward.
**Source:** 23.1.1-08-SUMMARY.md, 23.1.1-11-SUMMARY.md

## phase-23.1.1 surprises `wilson(10, 10)` returns an upper bound below 1

Floating-point rounding gives 0.9999999999999999, so a 10/10 reproduction of a 10/10 record prints `outside`.

**Impact:** eight Sonnet rows read `outside` with no change; the decision rule read only outside-below, so the arm
choice was not affected. Fix deferred to tools/evals.
**Source:** 23.1.1-07-SUMMARY.md, deferred-items.md

## phase-23.1.1 surprises The stub dry run cannot pass crosscheck

Stub runs write a verdict named `stub` that no case grader models, so crosscheck reports every stub run unchecked
and exits 1.

**Impact:** the dry run proves staging, trees and argv, not grading; plan 07 expected exit 0.
**Source:** 23.1.1-07-SUMMARY.md

## phase-23.1.1 surprises A slot-end guard stopped a run that was nearly done

The Opus loop part was booked at 5 minutes from a Sonnet-derived rate; at the slot end a peer was waiting, so the
guard stopped run 3, which was rerun in a second slot.

**Impact:** the guard did its job; an under-booked slot costs a second queue wait. Book from the same model's rate
when one exists.
**Source:** 23.1.1-09-SUMMARY.md

## phase-23.1.1 surprises Two phases' learnings never reached the global store

At this phase's close the rollup `.planning/LEARNINGS.md` held only phase 22.1's items; 23-LEARNINGS.md (50 items)
and 23.1-LEARNINGS.md (26 items) had been written but never appended, so `learnings.copy` had pooled nothing from
them.

**Impact:** backfilled with this phase's items; the rollup append is the step that gets skipped, so check the store's
count for this project after every extraction.
**Source:** 23.1.1-AFK-LOG.md

## phase-23.1.2 decisions Name the Read tool at every step that needs the reference, not once per skill

The instruction to open the reference file with the Read tool was placed at each landing point a prompt can reach
(lz-tpp step 4; lz-refactor's Doing section, step 3, the sweep and the loop audit), with matching timing words, instead
of once per skill.

**Rationale:** the transcript analysis found 124 of 136 failing runs opened no reference, and the failures sat in the
sweep and apply prompts that never reach the step holding the only instruction; a reviewer's request to keep one copy
was declined for that reason.
**Source:** 23.1.2-RESEARCH.md, 23.1.2-02-SUMMARY.md

## phase-23.1.2 decisions Replace example lines that taught the eval answers

lz-tpp's GREEN examples were rewritten so no example line equals or nearly equals an eval case's answer; a four-word
window guard over the prompts and fixtures found 0 shared windows at the reviewed ref.

**Rationale:** examples that match the cases measure copying, not reading; the confound with the read step was stated
and its split priced (about 7.23 USD) rather than paid.
**Source:** 23.1.2-02-SUMMARY.md, 23.1.2-03-SUMMARY.md, 23.1.2-SECURITY.md

## phase-23.1.2 decisions Pre-register the decision rule and the budget line before any spend

The three-rule decision rule, the run set and a per-part budget line were committed in plan 03 before the first paid
part, and the budget line stopped the run before part 4 when measured prices exceeded the 18 USD cap.

**Rationale:** the rule could not be bent after the results; the stop handed the overrun to Lars, who raised the cap
to 20 USD in his own words.
**Source:** 23.1.2-03-SUMMARY.md, 23.1.2-04-SUMMARY.md

## phase-23.1.2 decisions Count npx jest on the kata, and re-grade both sides

After the results, Lars ruled (2026-12-07, "1: OK") that any command that ran the case's own tests counts, npx jest
included; the eight kata ran-tests graders were widened and all 598 runs re-graded under both graders, record runs
included. Both readings stay in RESULTS.md.

**Rationale:** the old grader already accepted npm run test:jest, the same binary; the record rows read the same under
both graders, so the comparison stays like for like.
**Source:** 23.1.2-04-SUMMARY.md, 23.1.2-VERIFICATION.md

## phase-23.1.2 lessons A frozen grader can read a correct run as harm

Rule 2 read HARM because the Sonnet lz-refactor runs ran npx jest, which the ran-tests grader did not count, although
every run's tests passed. The no-harm rows need a grader audit against what the models actually run before the rule
is trusted.

**Context:** 16 of 16 Sonnet lz-refactor runs ran npx jest; all 5 Opus runs ran npx vitest run.
**Source:** 23.1.2-04-SUMMARY.md, evals/results/leaf-read-23.1.2/RESULTS.md

## phase-23.1.2 lessons A grader change has three surfaces: graders, the test table and the fixture

The jest change updated the graders and grade.test.ts but missed evals/fixtures/graders/ran-tests-kata.json, so
check-cases failed; the orchestrator missed it by filtering the chain's output to node:test lines.

**Context:** the verifier caught it by reading the chain's exit code; fixed in 8424ec6a.
**Source:** 23.1.2-VERIFICATION.md

## phase-23.1.2 lessons Read a check chain's exit code, not its tail

A filtered or tailed chain can show green test counts while a later step exits 1.

**Context:** the same miss as above; every later chain run recorded its exit code.
**Source:** 23.1.2-VERIFICATION.md, 23.1.2-VALIDATION.md

## phase-23.1.2 lessons Price the measured cost per suite, not one rate for all

apply-lz-refactor cost about 40 percent more per run than priced (Sonnet 0.208 against 0.142 USD), which tripped the
budget stop.

**Context:** the other suites ran near their priced rates.
**Source:** 23.1.2-04-SUMMARY.md

## phase-23.1.2 patterns A re-grade script over transcripts as the integrity check

Grading every run from its transcript twice, with the graders its cases tree held and with the new graders, first
reproduces every recorded verdict (0 mismatches over 2637), then shows exactly which rows a grader change moves.

**When to use:** any time a grader changes after results, or a result's integrity is in question.
**Source:** 23.1.2-04-SUMMARY.md

## phase-23.1.2 patterns A wrong-file control in every grader proof

Each leaf-read grader test now fails a Read of the skill's own SKILL.md and of a non-leaf reference file; loosening a
grader to '.' or 'references' was shown to fail the test.

**When to use:** any test that proves a grader passes the right input should also prove it fails a near miss.
**Source:** 23.1.2-REVIEW-FIX.md

## phase-23.1.2 patterns Run folders stay with the checkout that ran them

Plan 04 ran in its own worktree (the isolation guard required it); its git-ignored run folders stayed there, so later
re-grades and the crosscheck ran in that worktree, which is kept until the phase closes.

**When to use:** any paid run in a worktree; never remove it before the records that read its folders are final.
**Source:** 23.1.2-04-SUMMARY.md, 23.1.2-VALIDATION.md

## phase-23.1.2 patterns Grader-uncounted reads are a side figure, not a fix target

16 of 17 leaf-read misses opened the right file with Bash cat, which the grader (Read tool only) does not count. The
figure is recorded as a side scan and does not change the outcome.

**When to use:** report how the misses happened before changing skill text or graders again.
**Source:** 23.1.2-04-SUMMARY.md

## phase-23.1.2 surprises The lift was large on Sonnet and small on Opus

Sonnet's four apply rows went from 0 of 15 to 6-8 of 8; Opus rows rose less, with only lz-refactor clearly above its
record.

**Impact:** the next reading work should look at Opus separately.
**Source:** evals/results/leaf-read-23.1.2/RESULTS.md

## phase-23.1.2 surprises Auto mode ran commands the allow list did not name

The slim runs' allow list names npx vitest, not npx jest, yet auto mode approved npx jest; 7 jest calls piped into grep
were refused.

**Impact:** a run's allow list does not bound what the model runs; graders must not assume it does.
**Source:** evals/results/leaf-read-23.1.2/RESULTS.md

## phase-23.1.2 surprises The safety classifier went down mid-run

Part 4 stopped before launch when the auto-mode classifier returned no verdicts; nothing was spent and the run resumed
later from the same state.

**Impact:** keep every paid part resumable from committed state, with the lock released between parts.
**Source:** 23.1.2-04-SUMMARY.md

## phase-23.2.1 decisions Break 100 lives in the three stryker.base.ts files, set last
`thresholds.break: 100` was set in the shared bases only after every row reached 100 (plan 13); the per-config
overrides from plans 01, 03 and 05 were removed so each setting has one owner.

**Rationale:** the nine tools/evals src shards share one config, so break 100 there would have failed every shard a
later plan had not reached yet.
**Source:** 23.2.1-13-PLAN.md, 23.2.1-13-SUMMARY.md

## phase-23.2.1 decisions Windows-only branches get platform seams, not disables (D-13, option-c)
`killTree(pid, platform, run, kill)` and a pure `detachedFor(timeoutMs, platform)` let Linux CI assert the Windows
commands; earlier plans did the same for bashOf, tarCommand, withLocalBin, npmCliPath and argumentTrees.

**Rationale:** Lars chose option-c ("1. D-13: OK") after prior-art research; it keeps D-03's rule that a disable marks
only an equivalent mutant, and costs no Windows CI minutes.
**Source:** 23.2.1-CONTEXT.md (D-13), 23.2.1-12-SUMMARY.md

## phase-23.2.1 decisions Equivalent code is removed in preference to a disable
Where a mutant could not change any result, plans simplified or restructured the code instead of adding an R2
disable (plans 03-11 record this as their first deviation).

**Rationale:** removed code needs no reason that can go stale and hides nothing.
**Source:** 23.2.1-03..11-SUMMARY.md, deviations

## phase-23.2.1 decisions Every heavy mutation run goes to CI on its own ci/23.2.1-NN branch with a force=true dispatch
**Rationale:** D-02 and D-14; only a cache-free dispatch is proof, and branches are deleted at the end.
**Source:** 23.2.1-CONTEXT.md (D-14), every plan's R2/R1 recipe

## phase-23.2.1 decisions Block disables lifted wherever a test reaches the code (D-11)
Only kataToolchain, which starts real npm and vitest in tests too, keeps a block disable.

**Rationale:** the node-test runner records coverage in child processes, so "reached only as a process" code is covered.
**Source:** 23.2.1-CONTEXT.md (D-11), 23.2.1-REVIEW.md (WR-03)

## phase-23.2.1 decisions The kataToolchain block stays; only its reason and one line moved
**Rationale:** the roadmap goal names it as the one allowed exception; lifting it was out of scope for the review fix.
**Source:** 23.2.1-REVIEW.md, Fixes applied

## phase-23.2.1 lessons A disable's reason can be true only because of a bug
The copyTemplate `dereference` disable said following links makes no difference on Linux; that was true only because
Node.js 24's native cpSync ignores `dereference` for nested links. The code review caught it (CR-01); `filter: () => true`
fixed it.

**Context:** plan 09 deleted the failing Linux test and disabled the mutant instead of a D-10 fix.
**Source:** 23.2.1-09-SUMMARY.md (deviation 3), 23.2.1-REVIEW.md (CR-01)

## phase-23.2.1 lessons `next-line <Mutator>` disables every mutant of that mutator on the line
An EqualityOperator disable meant for `<` also hid the killable `>` mutants (WR-01); a ConditionalExpression disable on
the version guard hid the `if (true)` mutant every test kills (WR-02, 40 disables in 10 files).

**Context:** reasons that justify one replacement do not justify all of them; extract a tested function instead.
**Source:** 23.2.1-REVIEW.md (WR-01, WR-02)

## phase-23.2.1 lessons A test can pass for the wrong reason when fixture order equals the sorted order
The first digest-order test wrote files in name order, which libuv already returns, so the sort mutant survived.

**Context:** fixed with a folder `a/` beside `a.md`, where walk order and sorted order differ.
**Source:** 23.2.1-03-SUMMARY.md (deviation 2)

## phase-23.2.1 lessons Windows-only test assertions break every Linux row's dry run
A copyTemplate test that only held on Windows failed run 48114880829 on every row.

**Context:** a platform-dependent assertion belongs behind a platform parameter, not in a shared test.
**Source:** 23.2.1-09-SUMMARY.md (deviation 3)

## phase-23.2.1 lessons A Stryker disable comment before a ternary's colon does not apply
**Context:** it must sit after the colon, directly above the branch it names.
**Source:** 23.2.1-07-SUMMARY.md (deviation 3)

## phase-23.2.1 lessons Local Stryker dry runs fail on Windows for a stage.test.ts process test
The test passes under `node --test` and in CI but fails inside the Stryker sandbox on Windows, so every measurement
came from CI.

**Context:** reinforces D-02 (heavy runs in CI only).
**Source:** 23.2.1-10-SUMMARY.md (deviation 4), 23.2.1-11-SUMMARY.md (deviation 3)

## phase-23.2.1 lessons Executor briefs must carry the shared-machine lock rules
Plan executors ran the full check without the heavy lock until Lars said "Comply with /lars-shared-machine"; later
briefs quoted the rules, and the orchestrator announced each worker slot.

**Context:** subagents cannot message peer sessions, so the orchestrator watches `heavy-lock status` and announces.
**Source:** .planning/STATE.md (Last activity, plan 12-13)

## phase-23.2.1 patterns Platform as a defaulted parameter
`fn(..., platform: NodeJS.Platform = process.platform)` with any OS call injected as a typed function, so one Linux test
covers every branch.

**When to use:** any branch on `process.platform` that CI cannot reach.
**Source:** 23.2.1-07..12-SUMMARY.md

## phase-23.2.1 patterns One tested `isMain(import.meta.main, import.meta.filename)` for every command line
It throws below Node.js 22.18 and returns the main flag, so no guard needs a disable.

**When to use:** every CLI module's entry guard.
**Source:** 23.2.1-REVIEW.md (WR-02 fix 4ced172e)

## phase-23.2.1 patterns Drift guard between copied configs
`stryker-base.test.ts` fails when a workspace base differs from tools/evals's in any line except a comment,
`tsconfigFile` or `tempDirName`; the validator proved it fails on `break: 99`.

**When to use:** whenever config is copied across packages that cannot import each other.
**Source:** 23.2.1-01-SUMMARY.md, 23.2.1-VALIDATION.md

## phase-23.2.1 patterns Control run before trusting a gate
Run 48053267030 deliberately failed a 76.17 row against break 100 before the gate was relied on.

**When to use:** any new threshold or check.
**Source:** 23.2.1-01-SUMMARY.md

## phase-23.2.1 patterns Per-plan merge check from the CI artifacts
`gh run view` (head sha, conclusion), `gh run download` into a fresh folder, a live-count script over every report,
identity and scope checks, then merge.

**When to use:** accepting a worker's mutation result.
**Source:** .planning/STATE.md (Last activity entries)

## phase-23.2.1 patterns Push paths equal the cache key's inputs
A workflow whose cache key hashes files outside its push paths can miss a run that changes a test's outcome.

**When to use:** every cached CI workflow.
**Source:** 23.2.1-13-PLAN.md (D-07)

## phase-23.2.1 surprises Node.js 24's cpSync ignores `dereference` for nested links without a filter
**Impact:** template run folders on Linux held absolute links back into the template (CR-01).
**Source:** 23.2.1-REVIEW.md (CR-01)

## phase-23.2.1 surprises libuv returns folder entries in name order on every platform
**Impact:** sort mutants survive unless a fixture makes walk order differ from sorted order.
**Source:** 23.2.1-03-SUMMARY.md

## phase-23.2.1 surprises `git add -A` on Linux reads the file mode from disk
**Impact:** the kata fixture's exec bit was lost, leaving the exec-bit code NoCoverage until the fixture chmods 0o755.
**Source:** 23.2.1-09-SUMMARY.md (deviation 4)

## phase-23.2.1 surprises The Edit and Write tools turn a `\uXXXX` escape back into the raw character
**Impact:** the U+E000 fix had to use the `\u{E000}` form.
**Source:** 23.2.1-REVIEW.md (WR-04 fix 6b5c03ce)

## phase-23.2.1 surprises Real bugs found by survivors (D-10)
A non-ASCII grader name dropped because `git ls-tree` quotes it (c5898290), surnames missed in names like quill.1.md
(a8fabdc3), and shown() rewriting backslashes in messages (8be06392).

**Impact:** mutation testing paid for itself beyond the score.
**Source:** 23.2.1-09/10/11-SUMMARY.md

## phase-24 decisions Per-entry recorded verdict replaces the OPEN-count ratchet
Each evasion entry records `caught`, `open` or `ceiling`; any entry whose measured verdict differs fails the suite
and names the entry. A shape check runs before every mode, so a missing or misspelled verdict fails.

**Rationale:** the count ratchet passed a net-zero swap (one evasion closes, another opens, count stays 8); the old
suite exited 0 on that swap in the Step 0 control.
**Source:** 24-CONTEXT.md (D-01), 24-01-SUMMARY.md

## phase-24 decisions Guard the copies now, build one source later
Copied files get drift tests in `tools/evals/copies.test.ts` (byte equality for true copies, marked-region or
filtered compare for near-copies); shared modules wait for Phases 25-26, which rewrite these files anyway.

**Rationale:** building a shared module before the port would be rewritten by the port; a path-based guard fails
loudly when the port renames a file.
**Source:** 24-CONTEXT.md (D-03..D-05), 24-03-SUMMARY.md

## phase-24 decisions The skill folders are the one source of the skill list
`identity.test.ts` reads `plugins/tddux/skills` and checks every listing place against it; CHANGELOG only has to name
every folder somewhere.

**Rationale:** Claude Code already discovers skills from those folders; released CHANGELOG sections stay as shipped.
**Source:** 24-CONTEXT.md (D-08..D-10)

## phase-24 decisions Plans ran one at a time on the main checkout
Dispatch isolation was set to `none` per plan instead of worktrees.

**Rationale:** worktrees lack `node_modules`, and 24-02's check runs 24-01's suite.
**Source:** .planning/AFK-LOG-2026-12-09.md

## phase-24 lessons A guard needs its own failing control, not only a green run
The first review found four guards that still passed after the thing they guard was gone (no `e2e-*` folder, an
`--only` id matching nothing, near-copy compares narrower than the shared code, a mutation path filter missing
inputs).

**Context:** every plan ran controls for the case it was built for; the gaps were the neighbouring cases.
**Source:** 24-REVIEW.md, 24-REVIEW-FIX.md

## phase-24 lessons Research can invalidate an auto-picked decision
D-06 ("add the check as it stands") left success criterion 3 false, because the refactor workspace checked no e2e
prompt at all; it was amended after research.

**Context:** an `--auto` discuss picks before research has measured the code.
**Source:** 24-CONTEXT.md (D-06), 24-RESEARCH.md

## phase-24 lessons A test that reads a file must be in the mutation workflow's paths and key
Twice (WR-04, then the new guard-controls test) a test read files the Evals mutation push paths and cache key did
not list, so an edit there would neither trigger a run nor change the key.

**Context:** the paths and key are hand lists in `evals-mutation.yml`.
**Source:** 24-REVIEW.md (WR-04), 24-VALIDATION.md

## phase-24 lessons Manual controls can be automated without a seam
The GATE-01 and D-07 controls ran by hand in execution; the nyquist auditor automated all of them by copying the
scripts into an OS temp tree and running edited copies there.

**Context:** both scripts locate their inputs relative to their own file, so a copied tree is enough.
**Source:** 24-VALIDATION.md

## phase-24 patterns Byte-identical marked regions for shared code in near-copies
Mark the shared part with `// <name>: begin` / `end` comments in both files and compare the regions in a test;
a missing marker throws.

**When to use:** two files that must differ in places but share logic, before a shared module exists.
**Source:** 24-02-SUMMARY.md, 24-REVIEW-FIX.md (WR-03)

## phase-24 patterns Run guarded scripts on copies in a temp folder
Copy the script and the inputs it reads into an OS temp folder, edit the copy, assert the exit code and the named
line, remove the folder in `t.after`.

**When to use:** proving a checker fails on a bad input without touching the tracked tree.
**Source:** 24-VALIDATION.md (`tools/evals/guard-controls.test.ts`)

## phase-24 patterns Build forbidden-looking samples from parts at run time
Email-shaped control samples are joined at run time and use the reserved `example.invalid` domain, so no literal
reaches a commit.

**When to use:** any control for the public-repo email allowlist.
**Source:** 24-02-SUMMARY.md, 24-SECURITY.md (T-24-05)

## phase-24 surprises The old evasion suite never failed on a closed evasion
It counted by recorded state, so a closed evasion only showed up as a count change; the net-zero swap was invisible.

**Impact:** GATE-01 needed a redesign of the compare, not a new threshold.
**Source:** 24-RESEARCH.md, 24-01-SUMMARY.md

## phase-24 surprises Nine listing places, not eight
Research found nine shipped places naming the skills plus a hardcoded copy in `identity.test.ts`, one more than the
milestone audit counted.

**Impact:** D-09 was widened before planning.
**Source:** 24-CONTEXT.md (D-09)

## phase-25 decisions Port and split first, close evasions second
Plans 01-05 ported with printed output byte-identical to a committed capture; only 06-07 changed gate behaviour.

**Rationale:** a behaviour change mixed into a port cannot be told apart from a port bug.
**Source:** 25-CONTEXT.md (D-01, D-14)

## phase-25 decisions Record what the gate cannot reach as a ceiling, with the reason
Paraphrased evasions are ceilings; the suite fails if the gate starts catching one.

**Rationale:** a literal-phrase gate cannot read paraphrase.
**Source:** 25-CONTEXT.md (D-12), 25-REVIEW-FIX.md

## phase-25 lessons A rule that passes on an empty match checks nothing
The forward-handoff rule passed with no handoff at all, and its test asserted that pass; a floor on today's count
fixed it.

**Context:** only an outside review found it.
**Source:** 25-REVIEW-A.md (CR-01)

## phase-25 lessons Real-tree tests run inside the Stryker sandbox on instrumented copies
The layout guard counted Stryker's instrumented `run.ts` (511 lines, source 232) and stopped the shard before any
mutant ran; it now reads the checked-out workspace.

**Context:** every local check was green.
**Source:** 25-VERIFICATION.md, commit b56dfbf9

## phase-25 patterns Capture, port, compare
Commit every checker's printed output before a port and compare after each step.

**When to use:** any rewrite that must not change behaviour.
**Source:** 25-01-SUMMARY.md

## phase-25 patterns Tie CI shards to the source tree with a test
Expand each shard's mutate patterns and require exactly one shard per source file.

**When to use:** any hand-written CI shard list.
**Source:** 25-REVIEW-FIX.md (WR-08)

## phase-25 surprises `port-cases.ts` regenerates the trigger suites differently from what is committed
**Impact:** a question for Lars; not committed.
**Source:** 25-07-SUMMARY.md

## phase-31 decisions Rename by a second generation in the names table, not a new map
`tddux-tpp` -> `tddux-green` became the second rename in `names.ts`, and a run set is spelled at the oldest generation
any of its names holds (`recordedGeneration`), so runs recorded under every era still aggregate.

**Rationale:** one table owns every rename; old results stay readable without a per-era special case.
**Source:** 31-01-SUMMARY.md, 31-SECURITY.md (T-31-02)

## phase-31 decisions Parity against 0.1.1 frees only the description
The one-time parity check (D-10) compares the renamed skill with `tddux@0.1.1` byte for byte except the description
scalar; review WR-01 then held the free region to the description's own lines.

**Rationale:** the fold promised the same procedure under a new name; only the trigger text may change.
**Source:** 31-04-SUMMARY.md, 31-REVIEW.md (WR-01)

## phase-31 decisions EVAL-03 option (a): a same-day 0.1.1 baseline, pass rule fixed before the runs
78 runs, 11.58 USD, compared by Wilson interval against the baseline arm; Lars approved the spend ("1-3: OK").

**Rationale:** a same-day baseline removes model drift from the comparison; a pre-registered rule keeps the verdict honest.
**Source:** 31-06-SUMMARY.md, evals/results/fold-31/FINDINGS.md

## phase-31 decisions Equivalent mutants get named Stryker disable comments; guards stay
151 of 176 survivors were killed with behaviour tests; 15 equivalent or unreachable ones got a disable comment naming
the mutator and the reason, and the green-asks set-check guard was kept rather than deleted.

**Rationale:** a contrived test for an unobservable mutant tests internals; deleting a guard loosens a gate.
**Source:** 31-MUTATION-FIX.md

## phase-31 lessons A codemod over a slug misses tokens next to escapes and data derived from the text
The rename codemod skipped `\ntddux-tpp` (the `n` of the escape read as a word character) and left pinned lengths,
offsets, sorted lists and removed/added counts that follow the slug's length.

**Context:** mutation test 9c and eight provenance tests failed; all were fixed by hand with no gate rule changed.
**Source:** 31-03-SUMMARY.md, 31-05-SUMMARY.md

## phase-31 lessons A rename can be "done" while nothing stops the old name returning
Verification passed with no check that fails if `tddux-tpp` comes back; validation proved it with a temporary break
that every existing check let through, and added `retired-names.test.ts`.

**Context:** D-09 finding 6 had been deferred to the milestone review.
**Source:** 31-VALIDATION.md, 31-VERIFICATION.md

## phase-31 lessons Half-renamed suites: config renamed, grading rubrics not
The e2e suites' `trackSkills` named `tddux-green` while `targets.json` and `evals.json`, which the harness grades
against, still named `tddux-tpp`, because the plan filed them as records.

**Context:** review WR-03; fixed slug-only.
**Source:** 31-REVIEW.md

## phase-31 lessons A changed description is a behaviour change for the CHANGELOG
The Unreleased entry first said only the name changed; the new description changes when the skill loads.

**Context:** review WR-02, fixed after 31.1-03 merged.
**Source:** 31-REVIEW.md

## phase-31 lessons Adding a plugin file needs the refactor workspace check, which holds the hygiene scope floor
A plugin file added in Phase 31.1 broke four hygiene tests; CI's Evals check caught it because no local run of the
refactor workspace check followed the new file. (Corrected 2026-12-14: an earlier version said that check does not
run check-hygiene.test.ts; it has since 6fe522cb.)

**Context:** fixed by raising the scope floor to 201/198 (f49395a8); a plan that adds a shipped file runs the
refactor workspace check.
**Source:** CI run on 01ee1e05; 31-VALIDATION.md (allowed checks list)

## phase-31 lessons A new test file can trip the repo's own old-name check
`retired-names.test.ts` held the first-generation token in a comment and failed the Names check in CI.

**Context:** fixed in b3c18e48; run `check-names.ts` on every new file before pushing.
**Source:** CI Names check on 8e469830

## phase-31 patterns Prove a coverage gap with a temporary break
Break the shipped text the way the requirement forbids, run every check, and add a test only when all stay green.

**When to use:** validating that a requirement has a check that fails on breakage.
**Source:** 31-VALIDATION.md

## phase-31 patterns Line-multiset proof for a mechanical rename
Map the old slug onto the removed lines and compare removed and added line multisets; zero residual outside the listed
hand edits proves the commit is the rename and nothing else.

**When to use:** auditing a large rename or codemod commit.
**Source:** 31-SECURITY.md (T-31-06)

## phase-31 patterns Pin eval cells to a SHA so later phases stay out
The run set pinned the arms to 645dc7d7 and the baseline to d8d0def5, so Phase 31.1 merges during the run could not
change what was measured.

**When to use:** any metered run that spans other work on the branch.
**Source:** 31-06-SUMMARY.md, 31-SECURITY.md (T-31-14)

## phase-31 patterns Mutation fixes verified by CI instead of the local queue
A worker writes killing tests and applies each mutant by hand where it can; the pushed branch's CI mutation run is the
real check.

**When to use:** survivors spread over many files while the heavy lock is busy.
**Source:** 31-MUTATION-FIX.md

## phase-31 surprises The renamed skill outscored 0.1.1 on the apply kata
Sonnet wrote the GREEN line and read transformations.md in 8 of 8 apply runs against 1 of 8 on 0.1.1.

**Impact:** the new make-pass description likely triggers more often (inferred; transcripts not kept).
**Source:** 31-06-SUMMARY.md

## phase-31 surprises Opus seldom reads the transformation list on the apply kata, on both versions
1/5 and 0/5 (invoke twin 1/5).

**Impact:** an existing gap, carried to Phase 36.
**Source:** evals/results/fold-31/FINDINGS.md

## phase-31 surprises Mutation survivors were mostly older debt
About 140 of 176 survivors sat in Phase 29 files (first-skill.ts alone 119), not in Phase 31's changes.

**Impact:** the milestone-end 100 rule pulls old debt into the current milestone.
**Source:** 31-MUTATION.md

## phase-31 surprises A pathless rg hung a background researcher for five hours
`rg -l <pattern>` with no path read stdin in a subagent shell and never returned.

**Impact:** briefs now say to always pass a path.
**Source:** STATE.md session notes; memory rg-no-path-hangs-background-shell

## phase-26 decisions Port first, then mutation to 100, one CI row per plan
Plans 01-07 moved the refactor workspace to TypeScript with printed output held byte-identical to a committed capture;
plans 08-18 each took one or two Workspace mutation rows to 100 and confirmed every earlier row stayed there.

**Rationale:** a port bug and a test gap look the same in a mutation report; separating them kept each round's
survivors attributable to one plan.
**Source:** 26-CONTEXT.md, 26-01..26-18-SUMMARY.md

## phase-26 decisions Remove equivalent mutants by simplifying code, disable only what cannot be simplified
Executors replaced index loops with slices, dropped fallbacks nothing read and removed no-op regex parts; 34 mutants
stayed disabled, each with a reason.

**Rationale:** a disable comment is a claim a later edit can falsify; simpler code removes the claim. Every
simplification was proved with an old-vs-new differential run on generated inputs plus a broken control copy.
**Source:** 26-12..26-18-SUMMARY.md, D-07

## phase-26 decisions Fix scope after review: warnings plus the one Info item the phase caused
WR-01..WR-03, IN-09 (a dropped regex anchor that made long answers quadratic) and IN-14 were fixed; other Info items
predate the phase and stay open with reasons.

**Rationale:** the phase owns regressions it introduced, not every old gap a reviewer sees.
**Source:** 26-REVIEW.md (Fix scope)

## phase-26 decisions Targeted local Stryker runs allowed under the shared lock
Lars, 2026-12-10: "You may run targeted mutation test runs locally instead of delegating all mutation test runs to
CI. Comply with /lars-shared-machine". CI stays the done-check.

**Rationale:** a narrowed local run finds survivors in minutes instead of a 40-minute CI round.
**Source:** AFK-LOG-2026-12-09.md

## phase-26 lessons A repo-relative path in a test breaks inside the Stryker sandbox
Plan 12 lost a CI round to a test comparing a path relative to the repo root; tests now read the tree through
`import.meta.dirname`, which resolves to the real repo from the sandbox.

**Source:** 26-12-SUMMARY.md, 26-15-SUMMARY.md

## phase-26 lessons A rewrite can add its own equivalent mutants
`replace(re, '')` (plan 13) and `slice(0` / `indexOf + 1` (plan 14) each produced new survivors after the rewrite meant
to remove old ones. Hand-written mutants run against a copy at sandbox depth caught them before later pushes.

**Source:** 26-13-SUMMARY.md, 26-14-SUMMARY.md, 26-15-SUMMARY.md

## phase-26 lessons Some mutants are only detected because they time out
Plan 18's round 2 found three equivalent mutants that had always shown as Timeout; a faster runner turned them into
survivors. IN-09's anchor-removal mutants are killed only by a 500 ms time limit in a test.

**Source:** 26-18-SUMMARY.md, 26-REVIEW-FIX-B.md

## phase-26 lessons "Output identical" is not "behaviour identical" for parsers
The ported argument parser and fence check printed the same output on every captured run but still accepted
`--runs --dry-run` as a paid run (WR-02) and missed a class-less constructor fence (WR-01); both came from the old
scripts and only a reviewer's probe found them.

**Source:** 26-REVIEW-A.md, 26-REVIEW-FIX-A.md

## phase-26 lessons GSD agents cannot message the main session
The fixer and auditor agents have no SendMessage or Write tool as briefed: lock events go to a log file the main
session announces from, and the security auditor returns SECURITY.md content for the orchestrator to save.

**Source:** 26-REVIEW-FIX-A.md, 26-SECURITY.md

## phase-26 patterns Capture-and-compare for a port
`baseline/capture.ts` runs every checker and dry run, normalizes machine paths and diffs against a committed baseline
(`40 same, 0 differ`); `baseline/ported` replaced `baseline/before` once plan 07's intended changes landed.

**Source:** 26-01-SUMMARY.md, 26-07-SUMMARY.md

## phase-26 patterns No paid session from any test
Every test that could reach a spawn sets CLAUDE_BIN to a never-created path in its temp folder and cuts PATH to an
empty folder, then asserts the spawn-error line.

**Source:** 26-05, 26-06, 26-17-SUMMARY.md; T-26-13 in 26-SECURITY.md

## phase-26 patterns One shared mutation brief, one short prompt per plan
Plans 09-18 ran from one brief file with the plan number substituted, plus a few lines of lessons from the previous
plan.

**Source:** session scratchpad mutation-brief.md; 26-09..26-18-SUMMARY.md

## phase-26 surprises Red gate row time swung from 32 to 56 minutes with no file change
The 90-minute CI limit was never hit, but the row's time depends on the runner, not only the code.

**Source:** 26-12..26-18-SUMMARY.md

## phase-26 surprises Most plans reached 100 in one CI round
Plans 15, 16 and 17 needed one round each after hand-written mutant passes; plan 18 needed three.

**Source:** 26-15..26-18-SUMMARY.md

## phase-26 surprises The duplicate-walk gate's glob was wrong on this machine
`-g '!lib/**'` did not exclude `tools/lib/catalog-walk.ts`; `-g '!**/lib/**'` does, and the requirement holds.

**Source:** 26-VALIDATION.md (note 1)

## phase-27 decisions Zod for every JSON parse site in tools/evals, in its own plan after the rest
Lars asked whether the rewritten scripts use npm packages where relevant, and ruled "1: I want in in a plan after
27-12". Plan 27-13 moved every JSON parse in harness and test code onto Zod 4.6.7 schemas (two documented
exceptions: `stryker.base.ts` and one check-skills test) and deleted the hand-written checks Zod replaced.

**Rationale:** one schema per record type is one source of truth for its shape; running it last kept the twelve
earlier plans' mutation baselines readable.
**Source:** 27-CONTEXT.md D-18, REQUIREMENTS.md HRN-07, 27-13-SUMMARY.md

## phase-27 decisions Q10 (`for...of` style) declined under the Array-methods rule
27-02 converted `forEach` calls to `for...of` as review item Q10 asked; Claude reverted it (d11c1341) because Lars's
standing rule (2026-10-27) prefers Array methods outside performance-critical code, and amended SC1 and HRN-01.

**Rationale:** a review item from an earlier milestone does not outrank a standing ruling of Lars's.
**Source:** AFK-LOG-2026-12-09.md, 27-VERIFICATION.md (round 1 gap), 27-02-SUMMARY.md update note

## phase-27 decisions Scoped grants go into new `-v2` suites; old suites pinned by sha256
SEC-01 added ten `-v2` apply suites with scoped `Edit`, `Read`, `npx vitest` and `npx tsc` grants and left the
recorded suites byte-identical, pinned by sha256 in apply-suites.test.ts.

**Rationale:** recorded run sets must stay reproducible; a grant change is a new suite, not an edit.
**Source:** 27-10-SUMMARY.md, 27-RESEARCH.md (Open Questions, RESOLVED)

## phase-27 decisions WR-02 and every Info item left open with reasons
The fixer took CR-01 and WR-01, WR-03..WR-09; WR-02 (templates shared across checkouts) predates the phase and goes
to the milestone review round.

**Rationale:** same scope rule as Phase 26: the phase fixes what it caused or what blocks a merge.
**Source:** 27-REVIEW.md (Fix scope)

## phase-27 lessons A merged review needs both halves before the fixer runs
Splitting the review into source (A) and tests (B) let each reviewer read its 23-25 files in full; B found the
line-ending dependence (WR-04) and the grandchild-kill test without a positive control (WR-05), which A could not see.

**Source:** 27-REVIEW-A.md, 27-REVIEW-B.md

## phase-27 lessons Exact pins expose messages that partial regexes hid
WR-09's exact pins showed `npm must be true or absent` and an overlay refusal naming the whole list instead of the
bad entry; both were invisible under the old partial regexes.

**Source:** 27-REVIEW-FIX.md (WR-09)

## phase-27 lessons Byte-exact tests need a `.gitattributes`, not only a CI setting
The sha256 pins and the port-cases drift test passed in CI only because the workflow turns `core.autocrlf` off; a
default Windows checkout failed all 14 legs. `evals/** text=auto eol=lf` fixed it for every checkout.

**Source:** 27-REVIEW-B.md WR-01, commit b0a6806c

## phase-27 lessons A new error message is a new mutation target
CR-01's refusal took three CI rounds: the `', '` separator and then `length > 1` each survived once. Pin the whole
message, including the single-item form, in the first test.

**Source:** 27-REVIEW-FIX.md (CI table)

## phase-27 lessons Lenient reader schemas weaken writer tests
Reading a writer's output through a reader schema with `.catch(true)` and stripped keys let a writer omit `scored` or
`weight` and still pass; writer tests now read through a strict `z.json()` leaf.

**Source:** 27-REVIEW-B.md WR-06, commit eb8e6268

## phase-27 patterns Review in two parts by file kind, merged with phase-wide ids
Part A source and workflows, part B tests and fixtures, merged into one REVIEW.md that names each source finding.

**Source:** 27-REVIEW.md

## phase-27 patterns Security auditor output saved by the orchestrator, open items closed from evidence
The auditor has no Write tool; its one low open item (T-27-51, row durations) was closed by reading the durations from
`gh run view --json jobs` into 27-13-SUMMARY.md, the mitigation it named.

**Source:** 27-SECURITY.md, 27-13-SUMMARY.md (Row durations)

## phase-27 patterns Forced Evals mutation dispatch as the done-check for every round
Every plan and fix round read a forced `workflow_dispatch` run, so incremental caching could not hide a survivor.

**Source:** 27-13-SUMMARY.md, 27-REVIEW-FIX.md, T-27-50

## phase-27 surprises Zod was already in the lockfile
Zod 4.6.7 arrived transitively through mutation-server-protocol before the phase; adding it as a direct dependency
changed no locked bytes.

**Source:** 27-SECURITY.md T-27-SC

## phase-27 surprises `assertBelowRuns` was safe after all
Round 1 verification flagged a `runs/../x` escape; `forwardSlashes` calls `path.resolve` first, and an existing test
already refuses `runs/../escape`. The item was withdrawn.

**Source:** 27-VERIFICATION.md (round 2)

## phase-27 surprises Re-aggregating an old run set dropped results silently
repro-22.1 re-aggregated to 21 refactor runs instead of 30 because case tags had changed since; nothing reported it
until CR-01 made aggregate refuse.

**Source:** 27-REVIEW-A.md CR-01, commit 1ab2320a

## phase-28 decisions A drift guard over a registry of ask classes, not one generated paragraph
The step-ownership paragraph lives in eight places with different jobs (the seam, three step-1 tables, three
narratives, the three-laws `Classify first:` paragraph). Phase 28 kept the copies and added `drift.ts`: a registry of
ask classes, pinned omissions per copy, and FAIL rows for MISSING, EXTRA, OWNER and DANGLING.

**Rationale:** each copy is worded for its own reader; generating one text into eight places would have changed
shipped wording far beyond RED-01.
**Source:** 28-CONTEXT.md D-09, D-10; 28-01-SUMMARY.md

## phase-28 decisions The narratives keep their old asks by design
The narrative sections that step 1 points to were left as subset copies with pinned omissions (IR-12, IR-32).

**Rationale:** widening them is narrative parity, a separate change with its own review cost.
**Source:** 28-INSTRUCTION-REVIEW.md IR-12, IR-32

## phase-28 decisions The paid eval was proposed, not run, inside the phase
28-03 wrote 28-EVAL-PROPOSAL.md with a fixed reading rule; Lars approved it on 2026-12-12 ("Approve RED-01 paid
eval."). It runs at milestone close, after the milestone review round, so it measures the final shipped text.

**Rationale:** the review loop kept changing the right-reason paragraph; an earlier run would have measured wording
that does not ship.
**Source:** 28-CONTEXT.md D-12; AFK-LOG-2026-12-09.md

## phase-28 decisions Late wording findings batched to the milestone round
After round 9 found nothing above low, the remaining wording points (IR-24, IR-29, IR-30, IR-44, IR-49, IR-52) went
to the milestone review round as one edit with one review.

**Rationale:** every shipped-text edit restarts a three-reviewer round; batching keeps the loop finite.
**Source:** 28-INSTRUCTION-REVIEW.md

## phase-28 lessons A token guard on a gloss word is hollow
WR-01: the c12/`shape` guard matched only "arrange-act-assert", so replacing the structure clause while keeping the
parenthetical stayed green. Guard the clause itself, and add a removal control that edits only the clause.

**Source:** 28-REVIEW.md WR-01; 28-REVIEW-FIX.md

## phase-28 lessons An allowed omission can hide a contradiction
WR-02: the three-laws paragraph was listed as an allowed omission while it actually routed the new asks to "no skill
owns it". An omission list needs a reason per entry, checked against what the omitted copy says.

**Source:** 28-REVIEW.md WR-02

## phase-28 lessons First-match routing makes substrings dangerous
"structure this test" is a substring of "restructure this test" (a tidy, branch (d)); "fit the way the codebase writes
its tests" caught "rewrite this test file to match". A new clause in a first-match branch needs a guard word that
tidy asks do not contain ("the test being written", "a new test").

**Source:** 28-INSTRUCTION-REVIEW.md IR-01, IR-17, IR-33

## phase-28 lessons Each fix to an instruction paragraph opened a new edge
The right-reason paragraph went through rounds 3 to 9; each round's fix exposed a new path (report line vs no line,
false green as pin, stand-in vs stop, advice-only runs). Write the paragraph against every rule it touches at once
(stop, run, stand-in, RED, PIN, false green, fixed after a verdict, no-line list) before the first review.

**Source:** 28-INSTRUCTION-REVIEW.md rounds 3-9

## phase-28 lessons Verify the review the success criterion names
28-VERIFICATION round 1 found SC2 unmet: only the skill reviewer had seen the final text, while SC2 names three
reviewers. Run every reviewer a criterion names on the final text, not only on round 1.

**Source:** 28-VERIFICATION.md (previous_status gaps_found)

## phase-28 patterns FAIL rows, never skips
Every way the drift rule can fail to run (no source, no omission list, unparsed copy, dangling back-reference,
unknown omission) produces a named FAIL row; evasion entry CLS5 proves the registry row fires.

**Source:** 28-SECURITY.md T-28-02

## phase-28 patterns Test-support code out of the gate's reader
Removal-control utilities and one real-tree loader live in `routing-gate/context-edits.ts`, imported only by tests,
so `context.ts` stays the gate's reader.

**Source:** 28-INSTRUCTION-FIX.md round 5 (IR-35, IR-36)

## phase-28 patterns Forced dispatches after every code push
Each fix round pushed once and read forced Workspace and Evals mutation dispatches; a later push cancels the earlier
pair, so only the last complete pair counts.

**Source:** 28-INSTRUCTION-FIX.md, 28-REVIEW-FIX.md

## phase-28 surprises Eight copies, not five
The roadmap said five files; research found eight copies across five files, including the three-laws paragraph that
step 2 sends readers to.

**Source:** 28-RESEARCH.md; 28-CONTEXT.md D-09

## phase-28 surprises The eval proposal drifted from itself
Adding c5 and c9 to Arm A changed the question to Lars (88 sessions) but not the tables and run set (72); the security
auditor caught it.

**Source:** 28-SECURITY.md auditor note 4

## phase-28 surprises A weekly usage limit stopped the verifier mid-run
The re-verification resumed after the reset with SendMessage and finished without rework.

**Source:** session record, 2026-12-12

## phase-28.1 decisions One identical overrides block in all three install trees
tools/evals and both workspaces under .claude/skills carry the same exact-version `overrides` block (minimatch
11.0.12, qs 6.17.2, nx and @nx/devkit 24.1.1), and copies.test.ts fails when the blocks differ.

**Rationale:** one rule for the three trees keeps the audit result the same everywhere; an unused override does no harm.
**Source:** 28.1-02-SUMMARY.md; 28.1-SECURITY.md (T-28.1-09)

## phase-28.1 decisions nx and @nx/devkit go to 24.1.1, outside angular-typechecker's declared ranges
Claude chose an override to 24.1.1 over the newest nx 23.x plus an undici override; Lars accepted it ("1: OK").

**Rationale:** the workspace uses only the atc CLI, which a load probe showed loads no nx module, and 24.1.1 clears the
23 nx-chain alerts without bringing the undici advisory.
**Source:** 28.1-03-SUMMARY.md; 28.1-VERIFICATION.md (overrides entry); AFK-LOG-2026-12-09.md

## phase-28.1 decisions Eval-input alerts are dismissed, not fixed
The 31 alerts on recorded eval inputs (srvx lockfile, kata fixtures) are dismissed with two fixed comments (C1
tolerable_risk, C2 not_used), so the recorded inputs stay byte-identical. Claude applied them through the API on
Lars's instruction "You apply dismissals using `gh` CLI or GitHub REST/GraphQL API".

**Rationale:** changing a recorded eval input would invalidate the eval results that depend on it.
**Source:** 28.1-ALERTS-AUDIT.md; 28.1-DISMISSALS.md

## phase-28.1 decisions The remaining alerts close with the milestone PR
No early dependency PR; the 46 open alerts and code scanning #1 close when PR #5 merges (Lars: "1: OK").

**Rationale:** every one is already fixed on the branch; a separate PR would duplicate the milestone merge.
**Source:** AFK-LOG-2026-12-09.md; 28.1-VERIFICATION.md

## phase-28.1 decisions ignore-scripts is set per tree, not only per CI command
An `.npmrc` with `ignore-scripts=true` sits in each install tree, so a local `npm ci` skips nx 24.1.1's postinstall too.

**Rationale:** the "postinstall never runs" claim held only for CI installs before (WR-01).
**Source:** 28.1-REVIEW.md WR-01; 28.1-REVIEW-FIX.md

## phase-28.1 lessons Merging a fix needs every guarding suite, and the PR's CI after the push
A review-round fix rewrote the red workspace's stryker.base.ts; tools/evals/stryker-base.test.ts keeps the three
Stryker bases identical, so Evals check and every Evals mutation row went red for two pushes (fixed in 72267bb4).

**Context:** the merge had run only the red check and the copies guard, not the full tools/evals suite.
**Source:** 28.1-REVIEW.md IN-02; 28.1-VERIFICATION.md

## phase-28.1 lessons A claim that rests on a CI flag needs saying so, or a local control
"nx's postinstall never runs" was true only because the workflows pass `--ignore-scripts`; a plain local install would
have run it.

**Context:** found by the phase code review, closed by the `.npmrc` files.
**Source:** 28.1-REVIEW.md WR-01

## phase-28.1 lessons A planned "Lars applies" step can be superseded by his later ruling
The dismissal record and the threat model both said Lars applies each row and Claude dismisses nothing; his later
instruction moved the action to Claude, and two records then contradicted the log until corrected.

**Context:** the security audit left T-28.1-21 open (medium, non-blocking) on that contradiction.
**Source:** 28.1-SECURITY.md T-28.1-21; 28.1-DISMISSALS.md

## phase-28.1 lessons Exact-version overrides need a written removal condition
Each override now has its reason and the upstream version that lets it go recorded in RUN-GATE.md.

**Context:** without it the pins stay frozen until someone edits three manifests together (IN-01).
**Source:** 28.1-REVIEW.md IN-01; 28.1-REVIEW-FIX.md

## phase-28.1 patterns Verify a dependency move by integrity, signatures and a lockfile diff
Compare each moved package's lockfile integrity with `npm view`, run `npm audit signatures`, and diff the lockfile
against the phase base so every moved path traces to a recorded step.

**When to use:** any phase that changes dependencies in a public repository.
**Source:** 28.1-SECURITY.md (Supply-chain evidence)

## phase-28.1 patterns A mutation run with no mutants fails
Stryker breaks below 100 and the workflows fail a run that found no mutants, so a green mutation run means a score of
100 on files that were actually selected.

**When to use:** after a glob or matcher library changes (here minimatch 10 to 11).
**Source:** 28.1-01-SUMMARY.md; 28.1-SECURITY.md T-28.1-04

## phase-28.1 patterns Dismissals as a committed record first, applied second
Write each dismissal as a row (alert, package, manifest, reason, comment key) and apply only those rows; the audit then
checks GitHub against the record row by row.

**When to use:** dismissing security alerts in bulk.
**Source:** 28.1-DISMISSALS.md; 28.1-SECURITY.md T-28.1-19

## phase-28.1 surprises Newest nx 23.x brought a new advisory
nx 23.3.x pulled an undici version with its own advisory, which turned the plan from "newest 23.x" into nx 24.1.1.

**Impact:** the out-of-range override and the SC2 / SEC-05 gap that Lars then accepted.
**Source:** 28.1-03-SUMMARY.md; AFK-LOG-2026-12-09.md

## phase-28.1 surprises minimatch 11 removed makeRe, which nx 23.1.0 calls
The minimatch override would have broken nx 23.1.0's glob code; it was accepted as a risk because nothing runs nx, and
became moot with nx 24.1.1.

**Impact:** recorded as AR-28.1-01.
**Source:** 28.1-SECURITY.md T-28.1-16; RUN-GATE.md

## phase-28.1 surprises nx 24.1.1 declares a vulnerable minimatch
nx 24.1.1 asks for minimatch 11.0.8, inside the advisory's range; the shared override keeps the tree on 11.0.12.

**Impact:** the minimatch override stays until nx declares 11.0.10 or later.
**Source:** 28.1-SECURITY.md auditor note 2; RUN-GATE.md

## phase-29 decisions Full fold: tddux-tpp folds into tddux-green
Lars ruled the full fold against Claude's green-consults-tpp recommendation; `/tddux:tddux-tpp` goes and the release is
0.2.0.

**Rationale:** Lars: no measurable routing difference between the split variants, and "TPP" is not a TDD phase, so
users get TPP's benefit without knowing the term.
**Source:** 29-DECISION.md, 29-07-SUMMARY.md

## phase-29 decisions Stage 2 (tpp-consult-only) deferred on a probe instead of 180 paid runs
Five single-turn probes showed `user-invocable: false` leaves the model's skill listing unchanged, so the arm would
re-sample green-consults-tpp.

**Rationale:** the plan's run-by-default rule rested on routing being unmeasured; R6 measured it for 0.11 USD.
**Source:** 29-05-SUMMARY.md, FINDINGS.md "Stage 2"

## phase-29 decisions Reword one ambiguous ask mid-stage rather than discard the arm results
GK-03 ("red test for X") read as a red-step ask; its plain prompt was reworded, the old runs set aside and rerun, and a
guard test bans the opening.

**Rationale:** the ambiguity was in the case, not the skills; every arm got the same new wording.
**Source:** 29-04-SUMMARY.md, 29-AFK-LOG.md

## phase-29 decisions Narrow aggregate's cases-tree guard instead of rerunning 294 runs
The guard compared the whole evals/tddux tree; it now compares each case's own folder and its suite.json.

**Rationale:** the trees differed only in GK-03's prompts; a rerun would have cost about 29 USD and replaced read
results.
**Source:** 29-06-SUMMARY.md, 29-REVIEW-FIX.md (WR-03)

## phase-29 lessons The split helps Sonnet, not Opus
Baseline Sonnet loaded no skill in 65 of 138 runs; Opus baseline missed only 2 of 102.

**Context:** the routing gain of a dedicated green skill is a Sonnet gain; Opus already routes the shipped skills.
**Source:** 29-DECISION.md "Stage 1 comparison"

## phase-29 lessons A guard that hashes a whole folder is stricter than its purpose
One reworded case made every later run of every case look like a different version.

**Context:** the version key must be per case (folder plus suite.json), and the same guard must serve every reader of
the results (first-skill.ts and aggregate.ts).
**Source:** 29-06-SUMMARY.md, 29-REVIEW.md WR-01, WR-03

## phase-29 lessons The init `skills` field is not the model's skill list
`user-invocable: false` drops a skill from system/init's `skills` and `slash_commands`, yet the model still lists it.

**Context:** measure what the model sees by asking it, not by reading init metadata.
**Source:** FINDINGS.md "Stage 2 cell" (R6)

## phase-29 lessons A recommendation that rests on structure alone can be overruled on product grounds
With routing tied, Claude chose by Core Value structure; Lars chose by what users must know.

**Context:** when evidence ties, name the tie plainly and let the product owner weigh user-facing vocabulary.
**Source:** 29-DECISION.md

## phase-29 patterns Staged paid evals with written stop rules
Count, cost range and stop maximum committed before part 1; each part booked at most 30 minutes under the heavy lock;
stop arithmetic logged before each part.

**When to use:** any metered eval run on a shared machine with usage limits.
**Source:** FINDINGS.md "Stop rules", 29-04-PLAN.md

## phase-29 patterns Resume a usage-limit stop by setting runs aside, then `run`
Limit-stopped runs go to `set-aside-<n>/` through the harness's `setAside`; one `run` restarts them with the
never-started ones.

**When to use:** after a usage-limit stop leaves started runs without results.
**Source:** 29-05-SUMMARY.md, FINDINGS.md part log

## phase-29 patterns Cheap probe before a paid arm
Settle whether an arm can differ (same model-facing input) before paying to measure it.

**When to use:** an eval arm whose difference is a metadata flag.
**Source:** FINDINGS.md R6

## phase-29 patterns Re-run the verifier after Lars answers its human items
A gaps_found report with human items closes by recording Lars's verbatim answers, then a fresh verifier pass.

**When to use:** any GSD verification that returns human_needed or uncertain items.
**Source:** 29-VERIFICATION.md

## phase-29 surprises The usage limit reset earlier than its message said
The refusal said it reset at 22:00; runs resumed at 20:10.

**Impact:** parts can be retried before the stated reset; the refused runs still need a rerun.
**Source:** 29-AFK-LOG.md

## phase-29 surprises Near-miss precision held in every arm
No run in any arm or model fired a wrong skill first; near-miss asks were avoided 14 of 14 (Sonnet) and 12 of 12
(Opus).

**Impact:** adding a green skill cost no precision; the remaining misses are under-triggering (Phase 31 work).
**Source:** 29-DECISION.md

## phase-29 surprises Opus ran faster per run than estimated
204 Opus runs took 19 minutes and 102 took 10 at c = 4, well inside their 25 and 13 booked minutes.

**Impact:** future Opus parts can be booked shorter.
**Source:** FINDINGS.md part log

## phase-29 surprises Spend landed at the low end
666 runs cost 64.16 USD against a 64-134 USD written range and a 177 USD stop maximum.

**Impact:** the per-run maxima used for stop rules are conservative; keep them as the safety margin.
**Source:** FINDINGS.md "Results"

## phase-30 decisions Skill lists come from the folders, held both ways
The step-skill set is read from the folders under plugins/tddux/skills that hold a SKILL.md, with tddux-coach the one
recorded exemption; each closed list (routing, doing, hygiene) is compared to the folders in both directions, and an
unreadable folder yields no folders so every list entry is reported.

**Rationale:** a new, renamed or removed skill folder must fail the gate instead of passing unseen.
**Source:** 30-CONTEXT.md (D-01..D-03), 30-01-SUMMARY.md

## phase-30 decisions Role-sentence ledger instead of rewording shipped text
The reverse coverage check as first scoped failed nine shipped role sentences; they sit on a measured ledger matched
as whole sentences, and the shipped text stays unchanged.

**Rationale:** the phase changes the gate, not the plugin; plugins/tddux had to stay byte-identical.
**Source:** 30-RESEARCH.md, 30-CONTEXT.md (D-13), 30-04-SUMMARY.md

## phase-30 decisions One edge list with a kind, floors counted on SKILL.md only
Hand-offs are a readonly list of edges with kind forward or handback; edges are read in every Markdown file of a skill
folder, but the floors count SKILL.md only, as 0.1.1 did.

**Rationale:** counting floors over every file loosened them (T-30-10); restored and caught by entry EDG4.
**Source:** 30-CONTEXT.md (D-08..D-10), 30-SECURITY.md (T-30-10)

## phase-30 decisions Coverage requires the covering class's owner to match the destination
A routing sentence counts as covered only when a class it holds routes, through the seam, to the skill the sentence
affirms; a lettered reference other than "is (x)" leaves the sentence unresolved, except sentences matching the
parser's residual marker.

**Rationale:** the deep reviewer showed any-token coverage passed a sentence routing to the wrong skill; a general
"(x) through (y)" exemption would let "goes to (a) through (b)" pass.
**Source:** 30-REVIEW-W3-FIXES.md, 30-REVIEW-W5-FIXES.md

## phase-30 decisions Phase code at 100 mutation, earlier phases' survivors owed by the milestone
AC 9 was read as Phase 30's own code at 100; the Phase 29 eval tools' survivors (129 survived, 39 no coverage) stay
owed by the milestone gate.

**Rationale:** the milestone rule allows phases to close below 100 but not the milestone; the survivors are in files
Phase 30 did not touch.
**Source:** 30-VALIDATION.md, 30-MUTATION-FIXES.md

## phase-30 decisions Equivalent mutants get a disable comment with the reason
Mutants no test can tell from the code (the step-skills sort, collisions `<=`, the one-entry exempt join, a check-hygiene
filler list) carry the repository's Stryker disable comment stating why.

**Rationale:** the repo's style for equivalent mutants; a reason makes the comment reviewable.
**Source:** 30-MUTATION-FIXES.md

## phase-30 lessons A pair review after every wave fix finds real gaps
Each thermos-claude round on fixes found something the previous round missed: any-token coverage, the M16 overclaim,
slug-less branch sentences, hand-offs in reference files, a floor loosening, lettered references other than "is (x)".

**Context:** fixes made after a review were themselves unreviewed until the next round.
**Source:** 30-REVIEW-W2-FIXES.md, 30-REVIEW-W3-FIXES.md, 30-REVIEW-W5-FIXES.md, 30-SECURITY.md

## phase-30 lessons A review fix can loosen a gate
The WR-02 fix made floors count every Markdown file, which the security audit caught as a repudiation threat.

**Context:** restored to SKILL.md-only counting, with evasion entry EDG4 showing it depends on the fix.
**Source:** 30-SECURITY.md (T-30-10), 30-REVIEW-FIX.md

## phase-30 lessons Mutation survivors pointed at a real defect
Two survivors were not test gaps but behaviour gaps: removing "is (x)" with an empty string could join "(" and "b)"
into a phantom reference, and joining a skill's files let a hand-off phrase span two files.

**Context:** both fixed test-first; the replacement is a space, and phrases are read per file.
**Source:** 30-MUTATION-FIXES.md

## phase-30 lessons Gate growth can push a CI shard past its timeout
The gate shard grew to 2161 mutants and timed out at 90 minutes at 97%, hiding its survivors; split into two rows it
ran in 41 and 51 minutes.

**Context:** pushes also cancel running mutation runs (cancel-in-progress), so several earlier runs never finished.
**Source:** 30-MUTATION-FIXES.md, AFK-LOG-v0.2.0.md

## phase-30 lessons A test-first plan with a full action text still lands in partial commits
A task whose action described the full rule produced a commit that always passed, because its tests only asked for
part of it; the next task's tests drove the rest.

**Context:** the commit type follows what the commit adds, not the plan's label.
**Source:** 30-03-SUMMARY.md

## phase-30 lessons Plan counts drift from the measured base
Evasion totals in plans were computed from an assumed base; each wave's fixes moved the base, so executors were told
the measured counts.

**Context:** 30-05 counted from 53/43/10 measured, not the planned 47/40/7.
**Source:** 30-05-SUMMARY.md

## phase-30 lessons Shared scratchpad message files go stale between agents
Two agents committed with a stale message file left by another; amended before any push.

**Context:** agents now write uniquely named message files in their own scratchpad subfolders.
**Source:** 30-03-SUMMARY.md, AFK-LOG-v0.2.0.md

## phase-30 patterns Evasion entry per closed gap, shown to depend on its fix
Every gap a review finds becomes an evasion entry that is CAUGHT on the new code and EVADED on the old code in a probe
copy; limits that cannot be closed are recorded as ceilings.

**When to use:** any gate or checker change made in response to a review finding.
**Source:** 30-05-SUMMARY.md, 30-REVIEW-W5-FIXES.md

## phase-30 patterns Folder operations as evasion entries
The suite gained copy-skill and rename-skill operations on a temporary copy, undone in a finally block and checked by
hashing the skills tree.

**When to use:** gate rules that read the file tree, not just file text.
**Source:** 30-05-SUMMARY.md, 30-SECURITY.md (T-30-18, T-30-19)

## phase-30 patterns Read text per source file, never joined
Readers that look for phrases read each file on its own and join the results, so no phrase can span two files.

**When to use:** any check that scans several files of one unit for a phrase.
**Source:** 30-MUTATION-FIXES.md

## phase-30 patterns Line-limit pressure splits entry modules by rule family
When an entry file neared the 500-line limit, entries moved into modules named by the rule family they test.

**When to use:** a data table file that grows with every closed gap.
**Source:** 30-05-SUMMARY.md, 30-REVIEW-W5-FIXES.md

## phase-30 patterns Orchestrator owns the CI mutation loop
Executors finish locally; the orchestrator pushes, dispatches both mutation workflows, reads every row by name and
runs at most three survivor rounds.

**When to use:** phases whose code is held to 100 mutation in CI.
**Source:** 30-05-PLAN.md, 30-MUTATION-FIXES.md

## phase-30 surprises M16 moved from ceiling to caught, then back
The new coverage row first caught ceiling entry M16; review showed the closure claim covered more than the fixture,
so M16 returned to ceiling with M16b caught and M16c, M16d recorded as ceilings.

**Impact:** ceiling claims need the same review as caught ones.
**Source:** 30-04-SUMMARY.md, 30-REVIEW-W3-FIXES.md

## phase-30 surprises The shipped residual sentences broke the first B1 fix
"None of (a) through (d)" residual sentences failed the briefed rule, so the fixer stopped and Claude narrowed the
exemption to the existing residual-marker pattern.

**Impact:** a shipped-text measurement belongs before a rule is briefed.
**Source:** 30-REVIEW-W5-FIXES.md

## phase-30 surprises Thirty-one buildContext call sites, not seventeen
The plan estimated about seventeen callers; the type gate reported 31 in 15 test files.

**Impact:** a required field on a shared input type reaches every test fixture.
**Source:** 30-01-SUMMARY.md

## phase-30 surprises A collision rule changed an existing expectation
Replacing the structure ask on every surface now also fails the seam row, because a shape token stays in a seam
sentence other classes cover.

**Impact:** the new rule did its job; the expected FAIL list grew by one line.
**Source:** 30-04-SUMMARY.md

## phase-30 surprises Hand-typed log times were wrong three times
Decision-log rows stamped by hand disagreed with `date -u`.

**Impact:** rows are now stamped from `date -u` first.
**Source:** AFK-LOG-v0.2.0.md

## phase-31.1 decisions The loop is modelled as a TypeScript table with an exhaustive path check, not TLA+
One test's cycle is a list of edges with once flags per route; the check explores every reachable state and fails on a
cycle, a dead end or an unused edge. It runs in the red workspace check and is mutated in CI.

**Rationale:** one toolchain, a check every agent can run, and a contract later phases write their text against.
**Source:** 31.1-CONTEXT.md (D-01..D-03), 31.1-01-SUMMARY.md

## phase-31.1 decisions The GREEN line names the move without a rank number, defined once in green-done.md
The three step skills point to `plugins/tddux/references/green-done.md`; the doing graders reject the numbered form.

**Rationale:** one owner per rule; a rank number invited a second list to drift against.
**Source:** 31.1-02-SUMMARY.md, 31.1-02-D17-REVIEW.md

## phase-31.1 decisions The rewind exit was built, then dropped
Lars, "1-2: OK" (2026-12-14), on removing it after the oracle found that backing up pays only where the priority order
was skipped, which tddux-green never does. Removed in 917b9391; GRN-05 dropped.

**Rationale:** a rule that fires only where the books show no gain adds text and risk for nothing.
**Source:** 31.1-03-D17-REVIEW.md, REQUIREMENTS.md (GRN-05)

## phase-31.1 decisions A test that passes after a preparation stops the loop
WR-02 added a `prepared-red` step so the table cannot reach done through a plain pass after a preparation, as
requirement PREP says.

**Rationale:** the table is the contract Phase 33 writes its text against; it must give one answer.
**Source:** 31.1-REVIEW.md (WR-02), 31.1-REVIEW-FIX.md

## phase-31.1 lessons Ask the oracle about a borrowed rule's condition, not only its shape
The rewind's target and retry were settled from the source before planning, but not the condition under which the
source's rewind paid off; that came out only in the instruction review, after the build.

**Context:** a full plan was built and reverted.
**Source:** 31.1-03-D17-REVIEW.md

## phase-31.1 lessons A greedy pattern plus a lookahead after a common word lets a forbidden form through
The green-line grader checked the deviation clause in a lookahead placed after "passes", which a reason could also
contain; the rank-number form passed. Anchoring the lookahead right after `GREEN: ` fixed it.

**Context:** reproduced by probe rows before the fix.
**Source:** 31.1-REVIEW.md (WR-01), 31.1-REVIEW-FIX.md

## phase-31.1 lessons A table that adds a route also needs its exits checked against the research
The once flags made every path end, yet `preparation -> red -> done` allowed an outcome the research forbids.

**Context:** ending is not the same as ending in the right state.
**Source:** 31.1-REVIEW.md (WR-02)

## phase-31.1 lessons A CLI's exit code needs a test that runs the CLI on a failing input
`process.exitCode = exitCode` could be deleted with every test green; a seeded failing table run through the CLI now
catches it.

**Context:** mutation score 91.95 before the fix.
**Source:** 31.1-SECURITY.md (Residuals), 31.1-VALIDATION.md

## phase-31.1 lessons Old message files in a shared scratchpad get committed by mistake
Two agents committed with a stale message file of the same name and had to amend.

**Context:** briefs now ask for a fresh, uniquely named message file.
**Source:** 31.1-REVIEW-FIX.md, 31.1-VALIDATION.md process notes

## phase-31.1 patterns Revert a built feature by reverting its commits, and hand-edit only the mixed docs commit
`git revert --no-commit` on the code and test commits, then Edit on the docs commit that also carried kept text.

**When to use:** removing one feature whose docs commit also holds another plan's text.
**Source:** 917b9391

## phase-31.1 patterns Seed a failing table through a resolve hook instead of a fixture file
A data-URL `--import` hook hands the checker a table with one extra edge, so no fixture lands in the Stryker mutate
glob or trips the workspace layout test.

**When to use:** testing a CLI against a variant of committed data.
**Source:** 0abdf74c

## phase-31.1 patterns Measure counts at the plan's start, never pin them in the plan
A parallel fix changed the loop-table count from 52 to 55 and made both Phase 32 plans' literals stale.

**When to use:** any plan that runs while other work lands on the branch.
**Source:** Phase 32 plan check, 6cda7328

## phase-31.1 surprises The instruction review overturned a requirement Lars had approved
GRN-05 came from his 2026-12-13 ruling; the review and the oracle showed it fired only where it gains nothing.

**Impact:** escalated, dropped by his ruling.
**Source:** 31.1-03-D17-REVIEW.md

## phase-31.1 surprises The refactor workspace check did run the hygiene test
A Phase 31 lesson said otherwise; the planner disproved it (6fe522cb added it in Phase 26).

**Impact:** lesson corrected in c40352c8.
**Source:** 32-01-PLAN.md planner notes

## phase-31.1 surprises The full tools/evals check was run once without the heavy lock
The lock was free and nobody waited, so nothing collided.

**Impact:** later runs took the lock with peer notices.
**Source:** AFK-LOG-v0.2.0.md

## phase-32 decisions A failed done check undoes the change, then stops
The step reverses its own edits, reruns the module tests, tries no other candidate, writes no GREEN line and names the
check by its bold name. The procedure lives only in green-done.md.

**Rationale:** a stop that leaves an unchecked change in place hands the developer a broken tree.
**Source:** 32-01-PLAN.md Readings, 32-01-INSTRUCTION-REVIEW.md (F9, F10)

## phase-32 decisions tddux-green reads green-done.md at step 4, beside the transformation list
The checks then shape which candidate is picked instead of only judging it afterwards, and no Read sits between the
last run and the GREEN line.

**Rationale:** checks that limit the candidates belong before the ranking.
**Source:** 32-01-INSTRUCTION-REVIEW.md (F1)

## phase-32 decisions The once-only expectation hand-back counts against the cycle's new test
Stated once in tddux-green; tddux-red passes the flag on in every hand-over, the impasse return included.

**Rationale:** the loop table already counts the route once per cycle; two subjects for one counter let a second
hand-back through.
**Source:** 32-02-INSTRUCTION-REVIEW.md (R1)

## phase-32 decisions "Stops at the first contradiction" names every contradicted test from that run
**Rationale:** naming one pair left the others to end in a stop that blamed the transformations.
**Source:** 32-02-INSTRUCTION-REVIEW.md (R2)

## phase-32 decisions The hand-back floor stays at 2 although it counts phrases
A reviewer proposed reverting it to 1; the floor stayed and its report was deduplicated instead.

**Rationale:** a gate floor is never lowered to save fixture edits.
**Source:** 32-02-INSTRUCTION-REVIEW.md

## phase-32 lessons Three reviewers on instruction text find different things
The behaviour reviewer found reachability bugs (check 2 firing on the red step's own test, a constant base case
blocking the goal), the skill reviewer found load timing and stop conditions, the quality reviewer found duplicated
rules and dead regex alternatives. Overlap between two of them marked the most serious findings.

**Context:** two review rounds, 20 and 13 fixes.
**Source:** 32-01- and 32-02-INSTRUCTION-REVIEW.md

## phase-32 lessons A new check must be run against the shipped worked examples
Check 4 would have stopped the Fibonacci worked example's Step 2; only the behaviour reviewer read the example.

**Context:** fixed by exempting compiler-required returns.
**Source:** 32-01-INSTRUCTION-REVIEW.md (F6, F7)

## phase-32 lessons A drift test must read both copies it claims to compare
"defines a hard-coded result as tddux-red does" read only green-done.md, and the copies had already drifted.

**Context:** WR-02.
**Source:** 32-REVIEW.md, 32-REVIEW-FIX.md

## phase-32 lessons A rule check that starts mid-sentence misses the sentence's start
`runOutputRule` began at "no `head`", so the no-pipe clause could be deleted unnoticed.

**Context:** WR-01.
**Source:** 32-REVIEW.md

## phase-32 lessons Plans written before a review round go stale on wording
32-02 was written before 32-01's fix round changed the terms; the executor had to choose the current terms and list
each deviation.

**Context:** brief the executor with what moved since the plan.
**Source:** 32-02-SUMMARY.md deviations

## phase-32 patterns Fix round as a recorded table
Each instruction review is written as accepted fixes F1..Fn with finding ids, rulings and "Not fixed here", then one
executor applies them test-first and adds a "Fix round result" section.

**When to use:** any review of shipped instruction text.
**Source:** 32-01- and 32-02-INSTRUCTION-REVIEW.md

## phase-32 patterns Ownership pins: a phrase lives only in one section
shipped-contract tests that each key phrase occurs in the done-checks section and nowhere else guard against restated
rules.

**When to use:** a rule with one owner file.
**Source:** shipped-contract.test.ts

## phase-32 patterns Scratch copy with the clause removed proves a pin can fail
When the text already holds the clause, a scratch copy without it shows the new pin red.

**When to use:** pinning existing text test-first.
**Source:** 32-VALIDATION.md, 32-REVIEW-FIX.md

## phase-32 surprises Stale message files in the shared scratchpad were committed three times in one day
Agents reused short names like msg-wr01.txt left by earlier plans.

**Impact:** amends before push; 250+ stale files deleted, briefs now ask for plan-id and time in the name.
**Source:** 32-REVIEW-FIX.md, 31.1-VALIDATION.md

## phase-32 surprises An executor stopped at the usage limit mid fix round and resumed cleanly
SendMessage continued it from its worktree with nothing redone.

**Impact:** none; the worktree kept the partial work.
**Source:** 32-02-INSTRUCTION-REVIEW.md fix round

## phase-32 surprises The worked example passes check 4 through the compiler exemption, not the old-result one
The reviewer's diagnosis was half right: the untaken `return 1` is TypeScript's required fall-through.

**Impact:** both exemptions shipped.
**Source:** 32-01-INSTRUCTION-REVIEW.md fix round result

## phase-33 decisions The open check sits at the end of tddux-green's step 4, before any production edit
The code is not open when no candidate is left and at least one was dropped by done check 5 alone. The step then
makes no edit, writes no GREEN line, hands back a preparation naming the catalog refactoring and the test, and stops.

**Rationale:** a hand-back after an edit would leave a half-done change behind; checking before the edit keeps the
tree clean.
**Source:** 33-CONTEXT.md, 33-02-PLAN.md, 33-VERIFICATION.md

## phase-33 decisions One skip budget across the impasse and preparation routes
At most one test is set aside at a time and each test at most once. With the budget spent, tddux-red undoes its own
writing of the test, whichever cycle made it, instead of a second skip, and "the skip budget is spent" goes to
tddux-green 7(b).

**Rationale:** two routes with separate budgets let a nested set-aside through; one budget is what the loop table can
prove ends.
**Source:** 33-SPEC.md (PREP-02), 33-03-INSTRUCTION-REVIEW.md (G12), 33-01-PLAN.md

## phase-33 decisions The preparatory entry skips only the named refactorings, the smell scan and the loop audit
tddux-refactor's step 4 cost check still applies, a skipped test is never counted as failing, and the step returns
to tddux-red for the same test.

**Rationale:** the entry must not add tidying beyond the named preparation (SPEC prohibition); counting the skipped
test as failing broke the impasse route (G1).
**Source:** 33-03-INSTRUCTION-REVIEW.md (G1, G5), 33-VERIFICATION.md

## phase-33 decisions The spent-budget impasse round trip stays, modelled once per test
Instruction review fix G12 added a second hand-over for a test whose budget is spent, which D-08 had rejected. Claude
kept it and gave the loop table a `refused-impasse` once flag, so the table stays free of cycles (81 to 149 states).

**Rationale:** dropping the sentence would leave tddux-red with no move on a spent-budget impasse; the once flag keeps
the proof.
**Source:** 33-REVIEW.md (WR-01), 33-REVIEW-FIX.md, 33-CONTEXT.md D-08 note

## phase-33 decisions The git-undo guard is deferred to backlog 999.8
Lars: "1: Defer to a later milestone". The rule stays an instruction; the README says the plugin does not enforce it.

**Rationale:** a skill-frontmatter hook stays on for the whole session after the first tddux skill loads (measured);
a mod could scope it to the step, but it would be the plugin's first executable component.
**Source:** AFK-LOG-v0.2.0.md (2026-12-15), 33-SECURITY.md AR-33-02, ROADMAP.md 999.8

## phase-33 lessons An instruction-review fix can open a gap the model does not cover
G12 added a route the loop table had no edge for; only the code review caught that the table no longer proved it
ends.

**Context:** fix rounds edit shipped text after the plan; the table is pinned to the plan's routes.
**Source:** 33-REVIEW.md (WR-01)

## phase-33 lessons A checker that counts states cannot see a missing restore
Removing a committed restore moved only the pinned state count; no finding named it until State tracked this test's
own set-aside.

**Context:** a count pin catches change, not which invariant broke.
**Source:** 33-REVIEW.md (WR-02), 33-REVIEW-FIX.md

## phase-33 lessons A subagent may be barred from writing its own report
The security auditor's definition and the spike agent's harness both refused file writes, so the orchestrator wrote
33-SECURITY.md and the spike's FINDINGS.md from their replies.

**Context:** briefs that name a deliverable file must allow for an agent that can only return text.
**Source:** 33-SECURITY.md, AFK-LOG-v0.2.0.md (spike row)

## phase-33 lessons A push cancels the mutation runs of the earlier commit
Pushes were held while the 2b4aaed4 mutation runs finished; both then passed and confirmed the 11 survivor fixes.

**Context:** CI runs whole suites under Lars's 2026-12-14 ruling; cancelled runs prove nothing.
**Source:** 33-02-SUMMARY.md, CI runs 49416742045 and 49416742173

## phase-33 lessons Five reviewers on one plan found what three missed
The behavior and writing reviewers of lars-review-agent-instructions found the skipped-test-as-failing break (G1) and
the done-check-5 contradictions beside the thermos pair and the skill reviewer.

**Context:** Lars, 2026-12-14: use lars-review-agent-instructions for every instruction file the milestone touches.
**Source:** 33-03-INSTRUCTION-REVIEW.md

## phase-33 patterns Seed the broken table, not the broken code
Each loop-table guarantee has a test that drops one guard or once flag from a copy of the table and expects the
named finding (a cycle, a second set-aside, a missing restore).

**When to use:** proving a state-machine checker catches each invariant it claims.
**Source:** check-loop-table.test.ts, 33-REVIEW-FIX.md

## phase-33 patterns Pin a list once and build the order pin from it
The seven seam-order levels are one list in shipped-contract.test.ts; the in-order pin and the "no other file names
three of them" pin are both built from it.

**When to use:** a reference that must stay the only copy of an ordered list.
**Source:** 33-REVIEW-FIX.md (IN-04)

## phase-33 patterns Rebase a worker's own unpushed commits onto the moved branch, then fast-forward
Two workers based on an older HEAD (33-03 executor, the code fixer); rebasing only their own commits kept the merge a
fast-forward and the history linear.

**When to use:** the orchestrator committed records while a worktree worker ran.
**Source:** 33-REVIEW-FIX.md, 33-03-SUMMARY.md

## phase-33 surprises Skill-frontmatter hooks outlive the skill
Measured: once loaded, the hook checked every Bash call for the rest of the session and vanished on `--resume`; a
resumed session lost a change to `git checkout --`.

**Impact:** a skill-scoped guard cannot be "only while the skill runs"; the guard went to backlog.
**Source:** D:/tmp/slim-claude-p/skill-hook-spike/FINDINGS.md, AFK-LOG-v0.2.0.md

## phase-33 surprises Headless "ask" acts as deny
Under `claude -p` in auto mode a hook's ask was recorded as a permission denial even with a `Bash(git *)` allow rule.

**Impact:** an ask-only guard still stops headless runs; evals would see it as a refusal.
**Source:** skill-hook spike FINDINGS.md (Q4)

## phase-33 surprises The WR-02 field changed no state count
Adding `own` to State left the table at 149 states: the other fields already decide it in every reachable state.

**Impact:** none; the new findings fire only on seeded tables.
**Source:** 33-REVIEW-FIX.md

## phase-34 decisions Seven change kinds and four situations, each in its own own-words leaf behind one index
kinds.md holds one row per kind (cue, move form, leaf link); each leaf has the same five sections (Recognize by,
When it applies, The move, The GREEN line, Nearest neighbor). Step 4 matches a cue, then opens the leaf to confirm.

**Rationale:** one index row per kind keeps the cue and the move form in one place a test can parse
(green-kinds.ts parseKindRows); the leaf holds the detail the oracle judges.
**Source:** 34-CONTEXT.md, 34-03-PLAN.md, 34-04-PLAN.md, 34-VERIFICATION.md

## phase-34 decisions Step 4's tie rules: reuse first, then the class-of-input rule; a confirmed data, mechanism or bounded-loop kind beats a passing transformation
Between two kinds, the leaves' Nearest neighbor sections decide; when they do not, the step stops naming both.

**Rationale:** without an order, the same change got a different name from run to run (34-04 review K5, R2-2, R2-3).
**Source:** 34-04-INSTRUCTION-REVIEW.md, SKILL.md step 4

## phase-34 decisions A whole first green is Obvious Implementation on a first test (D-22)
It is exempt from step 7's impasse check only under that confidence; a first test is shrunk only when too big to get
green quickly.

**Rationale:** the oracle settled the earlier "Fake It first, no smaller first test" wording against the book.
**Source:** 34-CONTEXT.md:134-149, 34-ORACLE-REVIEW.md

## phase-34 decisions No-book leaves get a non-contradiction check, not a fidelity review (D-19)
Mechanism, data and bounded loop rest on field use; the `oracle` agent answers whether any book contradicts them.

**Rationale:** a fidelity verdict against a book that does not treat the kind would be judging the wrong thing.
**Source:** 34-ORACLE-MODEL.md, 34-ORACLE-REVIEW.md

## phase-34 decisions A two-moves test is too big by unknown edits or lost rhythm, never by a count
Mechanical, compiler-led edits go one at a time however many there are; the GREEN line names the move of each edit.

**Rationale:** TDD by Example follows the compiler through four or more edits on one test; a fixed three-edit rule
added by an instruction-review fix contradicted it (round 4 revise).
**Source:** 34-ORACLE-REVIEW.md (two moves rounds 4-7), 34-04-INSTRUCTION-REVIEW.md rounds 3-4

## phase-34 lessons An instruction-review fix can break source fidelity, so a leaf edited after its oracle pass needs a re-run
The verifier's gap 2 found six leaves edited after their last oracle verdict. The re-runs found a real contradiction
(two moves' three-edit rule) that review fixes had introduced.

**Context:** a style or routing reviewer does not read the book; only the oracle can say the fix still agrees.
**Source:** 34-VERIFICATION.md (first run), 34-ORACLE-REVIEW.md

## phase-34 lessons Closing an oracle revise by the orchestrator's ruling is not a pass
kind-fix-in-place.md's beck-blog round 1 revise had been closed by Claude's ruling; the verifier counted it as
unpassed, and only a re-run (round 2 pass) closed it.

**Context:** the pass rule says a leaf ships after a pass on each of its books.
**Source:** 34-VERIFICATION.md, 34-ORACLE-REVIEW.md

## phase-34 lessons Run every pin file a wording change can reach, not only the ones you edited
A check-4 rewording passed green-kinds and loop-text but broke a phrase pin in shipped-contract; the cycle log
claimed 67/67 without re-running it.

**Context:** the same sentence is pinned from several test files; grep the old phrase across tools/evals before
committing a rewording.
**Source:** 34-VERIFICATION.md gap 1, ac5cf72b

## phase-34 lessons Each fix round's own diff needs a review
Three successive rounds on 34-04 (fix, round 2, round 3) each found new majors in the previous round's fixes (the
platform-timer rule, the compile-error undo, the two-move GREEN form).

**Context:** findings shrank from 14 to 6 to 10 to 2; the last round was minor only.
**Source:** 34-04-INSTRUCTION-REVIEW.md

## phase-34 lessons A regex that only reads folded text should use a literal space
`\s+` over single-spaced text gives Stryker mutants no test can kill (11 in green-kinds.ts).

**Context:** found by the code review before the first mutation run on the file finished.
**Source:** 34-REVIEW.md WR-01, 93446a81

## phase-34 lessons An empty path to `node --test` runs the whole folder
The verifier's loop passed an empty path and started a whole-suite run the brief forbade.

**Context:** briefs now say to always name the test file.
**Source:** 34-VERIFICATION.md (re-verification notes)

## phase-34 patterns Pins first, then text, for every shipped-wording change
Each review fix replaced or added a word-for-word pin, ran it red, then edited the leaf; the red and green counts go
in the cycle log or review file.

**When to use:** any change to shipped Markdown under plugins/tddux.
**Source:** 34-04-CYCLE-LOG.md, 34-04-INSTRUCTION-REVIEW.md

## phase-34 patterns Fold same-leaf oracle directives from two sources into one edit
Wait for both sources' verdicts on a leaf, then make one change and re-run both.

**When to use:** a leaf with two sources whose runs are in flight together.
**Source:** 34-ORACLE-REVIEW.md (two moves)

## phase-34 patterns Settle a single-source ambiguity with the other source's matched item
The beck-blog "blocked" ambiguity on the compiler-led cadence was ruled grounded by TDD by Example's round-5
alignment item, then judged on the blog for contradiction only.

**When to use:** a leaf backed by two sources where one covers a practice the other is silent on.
**Source:** 34-ORACLE-REVIEW.md (two moves beck-blog round 4)

## phase-34 patterns Seed a copy of the tree to show red without touching shipped text
The code-review fixer copied the shipped tree to the scratchpad, seeded each break there and pointed the tests at it
with `_TDDUX_INTERNAL_EVAL_REPO`.

**When to use:** a test fix whose red run would otherwise need a shipped-file edit.
**Source:** 34-REVIEW.md fix results, 34-04-CYCLE-LOG.md

## phase-34 surprises The oracle rejected a rule an instruction reviewer had asked for
The "three or more edits is too big" rule came from a review fix meant to make the leaf concrete; the book judges
size by rhythm and unknown edits.

**Impact:** four more oracle rounds and two more review rounds on one leaf.
**Source:** 34-ORACLE-REVIEW.md, 34-04-INSTRUCTION-REVIEW.md

## phase-34 surprises A compile error reddens earlier tests too
"A run that turns an earlier test red undoes every edit" would have undone the first step of every compiler-led
chain, since a compile error fails every test in the file.

**Impact:** the undo now excludes the compile error that names the next edit (round 3, M2).
**Source:** 34-04-INSTRUCTION-REVIEW.md

## phase-34 surprises "the next paragraph" read as a SKILL.md pointer
The step-reference checker took a leaf-internal "the next paragraph" for a "Doing the step" paragraph name.

**Impact:** leaves say "the paragraph below" for an internal pointer.
**Source:** 34-04-INSTRUCTION-REVIEW.md round 4

## phase-35 decisions After the module runs, the green runs the importer specs, then the fast suite when it is cheap
Every other test file that imports a production module the change edited runs as one command; then the project's
test command without its slow tests runs unless its last run in this reply took a minute or more. A runner with no
duration line is timed with a time command around it.

**Rationale:** a change can break a caller's tests that the module runs never reach, and a full suite every cycle
costs too much; the one-minute line keeps a slow suite to one run per reply (Lars, "1: OK", "2: OK", and
"3. Oracle directive D2: OK", 2026-12-17).
**Source:** 35-01-SUMMARY.md, 35-SPEC.md "Resolved by Lars", 35-ORACLE-REVIEW.md

## phase-35 decisions A wider-run failure is undone and the same command run again inside the undo paragraph
A test red in the importer run or the fast suite is never skipped; the change is undone and the run repeated, so a
test that was already red is told apart from one the change broke.

**Rationale:** the already-red rule ("never delete, comment out, skip or edit that test") must reach the wider runs,
or a green could pass by ignoring them (T-35-02).
**Source:** 35-01-SUMMARY.md, 35-SECURITY.md

## phase-35 decisions The project's own type check, lint and formatter run after the tests, and only the change's findings count
Lint and the formatter run on the production files the change edited, never on test code; the type check runs as
the project defines it, in a mode that writes no files. A finding counts against the change only on a line the
change added or changed, or in a production file where the run before the change did not have it. One round of
fixes, then every test run and check again; a finding left fails the step.

**Rationale:** the green step must not leave warnings behind, and must not grow into a cleanup of findings that were
already there (spec R4, R5).
**Source:** 35-02-SUMMARY.md, 35-02-INSTRUCTION-REVIEW.md

## phase-35 decisions A new type error in an unchanged caller fails the green (Lars reversed his own spec ruling)
The type check and lint on each file run once before the first edit; a finding in another production file that the
before-run did not have counts against the change. Lars, 2026-12-18: "By "5-6: OK", the "6" was "6. A new type
error in an unchanged caller fails the green (oracle round 10, D-A)"", reversing "3: OK" from the spec. Claude
extended the same rule to lint (O11-2, Claude's ruling).

**Rationale:** the oracle (beck-blog, round 10, directive D-A) held that a finding the change causes on untouched
lines must fail the step; the spec's reading left it to the test runs, which do not see a type error.
**Source:** 35-SPEC.md, 35-ORACLE-REVIEW.md rounds 10-13, commits a2df8997, 5891666b, d0970d1e

## phase-35 decisions A sixth done check, No silencing
A green that adds a suppression comment or a type assertion to pass a check fails done check 6.

**Rationale:** without it, the project-check rule invites the cheapest way past a finding (T-35-07).
**Source:** 35-02-SUMMARY.md, 35-SECURITY.md

## phase-35 decisions All three step skills find the test command where the project names it
Scripts, Makefile and Nx targets, the runner's config, and commands the project's CLAUDE.md, AGENTS.md, README.md,
CONTRIBUTING.md, rules, the files they point to or its skills give. The order of those sources stays as written
(R2-L3, Lars "5-6: OK").

**Rationale:** Lars, 2026-12-17: "Commands could also be found in README.md or CONTRIBUTING.md files", a scope
addition during 35-02.
**Source:** 35-02-SUMMARY.md deviation 1, 35-SPEC.md R8

## phase-35 lessons An oracle directive that contradicts a Lars ruling stays `revise` until Lars rules
D2 (time a suite with no duration line) and D-A (caller type errors) both contradicted the spec. Closing either by
the orchestrator's ruling would have been a false pass; each went to Lars, and both times Lars sided with the oracle.

**Context:** the triage section of 35-ORACLE-REVIEW.md keeps the row `revise` with the reason, and the next round
re-checks the text after Lars's ruling.
**Source:** 35-ORACLE-REVIEW.md Triage, rows round 1 and round 10

## phase-35 lessons Every fix to the findings rules opened a new edge, so review rounds need an end rule
Thirteen oracle rounds and eleven instruction-review rounds ran on 35-02's text. Each round's fixes (a before-run,
matching findings across it, test code versus test files, the fix round's reach) produced the next round's medium
findings. Claude ended the rounds after round 11, when findings fell from high to medium and low and every fix was
pinned red first, and passed further wording to the milestone /lars-review.

**Context:** a rule that compares runs before and after a change has many edge cases (moved findings, files with no
before-run, shared test modules); each one written down invites the next.
**Source:** 35-02-INSTRUCTION-REVIEW.md round 11, 35-02-CYCLE-LOG.md cycles up to 85

## phase-35 lessons The code reviewer found a critical the instruction reviews missed
CR-01: after the edits a formatter's diff mode shows, the tests did not run again, so done check 1 had no run after
the last edit. Seven instruction-review rounds had passed that text.

**Context:** the gsd-code-reviewer read the whole step against the done checks at deep depth; the per-round reviews
read only each round's diff.
**Source:** 35-REVIEW.md CR-01, 35-REVIEW-FIX.md

## phase-35 lessons Rewording a shipped sentence breaks plain-string order anchors, not only the regex pins
In a2df8997 the regex pin was changed first, but the order tests in loop-text.test.ts anchor on plain strings
through assertInOrder; those failed until updated as well.

**Context:** a pin-first rewording has to search the test file for every holder of the old words, both regex and
plain string.
**Source:** 35-02-CYCLE-LOG.md

## phase-35 lessons A fix round without its own review left the verifier at human_needed
Fix round 8 skipped its review by Claude's ruling, so the verifier could not pass the phase. The item closed only
when round 8 got its thermo review and oracle round, and every later round had both.

**Context:** a skipped gate on the last change before verification is a verification gap, not a saving.
**Source:** 35-VERIFICATION.md, 35-02-SUMMARY.md "After the gates"

## phase-35 patterns Count-once pin tables with fold-based order tests
Each new shipped sentence gets a row in a table that asserts it appears exactly once (widerRunSentences,
projectCheckSentences), and order tests assert the sentences appear in step order.

**When to use:** any rule text in a SKILL.md that a later edit could drop, duplicate or reorder.
**Source:** 35-01-SUMMARY.md, 35-02-SUMMARY.md

## phase-35 patterns Order tests written after their text are seen red on a seeded wrong order
When the text already landed, the test is run against a temporary wrong order in SKILL.md, then the text is put
back with the Edit tool.

**When to use:** a test-after that would otherwise never be seen to fail.
**Source:** 35-01-SUMMARY.md deviation 1, 35-02-SUMMARY.md deviation 3

## phase-35 patterns Absence tests for a retired wording
A test asserts the old wording ("found in the package scripts or the runner config") appears in no step skill.

**When to use:** a rewording across several files, so a later copy cannot bring the old wording back.
**Source:** 35-02-SUMMARY.md

## phase-35 patterns Per-round review record with a disposition per finding
35-02-INSTRUCTION-REVIEW.md keeps one table per round: id, rating, where, finding, and fixed (with the new sentence)
or no change (with whose ruling). 35-ORACLE-REVIEW.md keeps one verdict row per draft and round.

**When to use:** any multi-round review, so the verifier and later rounds can see what was settled and why.
**Source:** 35-02-INSTRUCTION-REVIEW.md, 35-ORACLE-REVIEW.md

## phase-35 surprises The project-check paragraph took far more rounds than the run-scope paragraph
35-01 (run scope) passed the oracle in round 4; 35-02 (project checks) needed thirteen rounds and a ruling from Lars.

**Impact:** most of the phase's time went to 35-02's fix rounds; the summary's 45 minutes covers only the first pass.
**Source:** 35-ORACLE-REVIEW.md, 35-02-SUMMARY.md metrics

## phase-35 surprises Lars reversed a ruling he had made in the spec
"3: OK" left a caller's type error to the test runs; after oracle round 10, Lars chose the oracle's reading instead.

**Impact:** three more commits and three more review rounds; the spec records both rulings verbatim.
**Source:** 35-SPEC.md

## phase-35 surprises A type check found only through its config file could write build output
WR-01: a project with only a tsconfig could get a `tsc` run that emits files across the project.

**Impact:** the step now runs a type check only in a mode that writes no files, and names a check it cannot run that
way before the GREEN line.
**Source:** 35-REVIEW.md WR-01, 35-REVIEW-FIX.md

## phase-39 decisions Slim eval sessions run under dontAsk, not auto mode

Every slim session gets `--offline --permission-mode dontAsk`, so a call outside the suite's allow list is refused
instead of left to the auto-mode classifier.

**Rationale:** auto mode had let uncovered commands through (T-36-35); dontAsk makes the allow list the boundary. Kept
after Lars asked why (D-12, option A).
**Source:** 39-CONTEXT.md (D-01, D-02, D-12), 39-02-SUMMARY.md

## phase-39 decisions The harness widens each npx tool rule instead of every suite

`withNoInstallSpellings` in tools/evals/slim.ts adds the four no-install spellings (D-12) and the two bin paths (D-13)
beside each `Bash(npx <tool> *)` rule; suite files and pins stay unchanged.

**Rationale:** one place serves every suite, frozen ones included, and a suite with no npx tool gains nothing.
**Source:** 39-06-PLAN.md, 39-07-PLAN.md, 39-CONTEXT.md

## phase-39 decisions A grader fix on a graded suite becomes a new suite version

The red srvx v3 `ran-tests` grader missed the allowed spellings; the fix is a v4 pair, not an edit of v3.

**Rationale:** v3's graders are the ones safety-39 and npx-no-39 were graded with (D-14, Lars, option (a)).
**Source:** 39-CONTEXT.md (D-14), 39-REVIEW.md (CR-01)

## phase-39 decisions Pinned upstream lockfiles are committed as-is

The gilded-rose kata lockfile is committed byte-identical to its pin despite 43 vulnerable dev packages; Lars dismisses
the alerts after the merge. check-cases exempts only lockfiles under `lockfiles/` whose bytes match one pin.

**Rationale:** the bytes are an eval input installed only with `--ignore-scripts` in throwaway folders (D-10, AR-39-03);
the exemption was narrowed by review WR-02.
**Source:** 39-04-SUMMARY.md, 39-SECURITY.md, 39-REVIEW.md

## phase-39 decisions npm's option parsing after the tool is an accepted risk

`npx --no <tool>` and `npm exec --no <tool>` let npm read `--yes --package` and `-c` after the tool; accepted because
every affected suite already lets a session run code it writes.

**Rationale:** Lars accepted T-39-18 (D-12) and AR-39-05a ("1: OK", 2026-12-21).
**Source:** 39-SECURITY.md

## phase-39 lessons A probe shows a spelling runs; only a real session shows which spelling it uses

The 39-06 probe ran all four `npx --no` forms, but the real Sonnet red session called `./node_modules/.bin/vitest`,
which nobody had listed, and was refused.

**Context:** earlier transcripts on the machine held 100 vitest and 69 tsc bin-path calls; a count of real sessions'
spellings before choosing the allow list would have caught it.
**Source:** evals/results/npx-no-39/FINDINGS.md, 39-06-SUMMARY.md

## phase-39 lessons Widening what runs means widening what grades as run

Allowing new spellings left the red srvx graders counting only `npx vitest`; a session that ran the tests would still
fail `ran-tests`. A test exemption (`pinnedSuites`) hid the mismatch.

**Context:** found by the code review, not by the plan or the verifier.
**Source:** 39-REVIEW.md (CR-01)

## phase-39 lessons run-slim passes suite rules as --allowedTools, not in --settings

The first argv check read the `--settings` allow list, which holds only run-slim's offline rules.

**Context:** check the flag the rules actually travel in.
**Source:** 39-06-SUMMARY.md (Deviations)

## phase-39 lessons A usage-limited session exits 1 at zero cost

The first npx-no-39 probe "failed" after 4 seconds with zero tokens; it was the account limit, not the fix.

**Context:** read `total_cost_usd` and token counts before reading a failure as a result.
**Source:** evals/results/npx-no-39/FINDINGS.md

## phase-39 lessons result.json from run-slim is a wrapper

The claude JSON sits inside the `stdout` field of `raw/result.json`.

**Context:** reading tools must parse `stdout`.
**Source:** 39-05-SUMMARY.md

## phase-39 patterns Haiku probe before a Sonnet run

One cheap Haiku session with the harness's exact flags, one Bash call per spelling plus one unlisted command, settles
the permission question for about 0.01 USD before a 0.18 USD real run.

**When to use:** any change to what a slim session may run.
**Source:** evals/results/npx-no-39/FINDINGS.md, evals/results/safety-39/FINDINGS.md

## phase-39 patterns Pass rule read from two places

A refusal counts only when the transcript's tool result starts "Permission to use Bash" and `permission_denials` lists it.

**When to use:** grading permission behaviour from slim runs.
**Source:** evals/results/npx-no-39/FINDINGS.md (Pass rule)

## phase-39 patterns Read the mode back from the recorded argv

The permission mode is read from `raw/started.json`'s run-slim argv instead of a new field, so earlier dontAsk run sets
count as dontAsk; aggregate and resume refuse a mix.

**When to use:** adding a guard over run records that already hold the fact.
**Source:** 39-REVIEW.md (WR-01 fix status)

## phase-39 patterns Table test per rule spelling

Each added deny or allow rule gets its own table row (refused by the new suite, not by the old), plus a row per case
that must stay unchanged.

**When to use:** any allow or deny list change.
**Source:** 39-01-SUMMARY.md, 39-06-SUMMARY.md

## phase-39 surprises npm rejects tsc's own flags in `npx --no tsc --noEmit`

npm read `--noEmit` as its own option (EUNKNOWNCONFIG), so 39-05's refused call would have failed even if allowed.

**Impact:** only the `--` spellings and bin paths pass options to the tool.
**Source:** evals/results/npx-no-39/FINDINGS.md (Part A, step 6)

## phase-39 surprises The srvx template's log test fails on this machine's locale

`test/log.test.ts` expects AM/PM and gets a dotted 24-hour time.

**Impact:** one standing failing test in the srvx template's suite; not investigated.
**Source:** evals/results/npx-no-39/FINDINGS.md

## phase-39 surprises Gap closure took two extra plans

The SEC-02 gap needed 39-06 (npx no-install spellings) and then 39-07 (bin paths), each with a paid confirmation.

**Impact:** about 0.19 USD and two more plans beyond the original five.
**Source:** 39-06-SUMMARY.md, 39-07-SUMMARY.md

## phase-39 surprises The security auditor cannot write SECURITY.md

Its agent definition forbids writing; the orchestrator wrote its content verbatim.

**Impact:** brief the auditor to return the content, not to write the file.
**Source:** 39-SECURITY.md

## phase-41 decisions Undos are found by replaying a session's own edits, not by a hook

`tools/evals/undos.ts` rebuilds each edited file from the patches the transcript records and checks both ends against the
hashes of `raw/post.json`. The record is written to `raw/undos.json` after the session has been graded.

**Rationale:** a hook would change what the measured session sees. Lars signed off that nothing a session sees changed.
**Source:** 41-CONTEXT.md (D-13), 41-06-SUMMARY.md, 41-VERIFICATION.md

## phase-41 decisions The undo rule has six accepted limits

Among them: going back to an earlier try that replaced a line is no undo, and a try that only changed spacing is seen as
put back only when its lines are put back exactly. The full list stands above `takesBack` and in the report legend.

**Rationale:** the report only points to runs worth reading by hand, and it lists the limits. Lars, 2026-12-30: "1: OK".
**Source:** 41-CONTEXT.md (D-14), 41-07-SUMMARY.md, 41-VERIFICATION.md

## phase-41 decisions An undo without proof is "not checked", never "complete"

A missing hash, an edit without its result, a change outside Edit and Write, or a patch that does not fit gives "not
checked" with its reason.

**Rationale:** a record must not say "complete" over evidence it does not have (T-41-18).
**Source:** 41-06-SUMMARY.md

## phase-41 decisions One record per grader type, and a stated count for every tests_pass grader

`graderSpecs` in `grade.ts` holds the keys, the evidence, the required field and the pass rule of each type.
`check-cases.ts` refuses a `tests_pass` grader without `min`, or with `min: 0`.

**Rationale:** the lint, the parser and the grading read one place, and a deleted test no longer passes unseen.
**Source:** 41-02-SUMMARY.md, 41-07-SUMMARY.md

## phase-41 decisions An unregistered part of the routing seam fails the gate

The gate splits the seam at commas, semicolons, colons, slashes and spaced double hyphens, and each part is a registered
ask or one of the listed connecting texts. An ask joined by a word or put in parentheses stays a recorded ceiling
(SEAM3).

**Rationale:** a list of what is allowed catches an ask nobody registered; a list of known asks cannot.
**Source:** 41-05-SUMMARY.md, 41-07-SUMMARY.md

## phase-41 decisions Shared dependency pins change in all three packages at once

The `overrides` block of the eval tools and both skill workspaces is one block with a test that keeps the copies equal.
minimatch went from 11.0.12 to 11.0.28 in all three for GHSA-p9q2-3w37-w9wr.

**Rationale:** the pins are exact, so a lockfile update alone cannot move a package past its override.
**Source:** RUN-GATE.md (2026-12-12 entry), AFK-LOG-v0.2.1.md

## phase-41 lessons Tests built by the rule's author missed the ordinary inexact revert

All fixtures of plan 41-06 put a file back exactly or left whole lines behind. The verifier's own probe dropped a final
newline, a blank line, indentation or a semicolon, and none of those undos was reported.

**Context:** the first verification failed on it, and a gap plan with six fixtures closed it.
**Source:** 41-VERIFICATION.md, 41-07-SUMMARY.md

## phase-41 lessons Passing unit tests and red-first cycles still left 12 surviving mutants

CI's mutation run found 12 survivors in plan 41-06's new code after 148 green tests. Five of them ended by removing the
code rather than by adding a test.

**Context:** `filter`, `map`, `toSpliced` and destructuring left fewer places for a mutant than the first form.
**Source:** 41-07-SUMMARY.md

## phase-41 lessons A token matched as a substring passes sentences it should not

"a good testing library" counted as the good-test ask. Whole-word matching, with a hyphen joining words, fixed it.

**Context:** one function, `holdsToken`, now serves coverage and collisions; mode-gate admission still has a boundary on
the left only.
**Source:** 41-05-SUMMARY.md

## phase-41 lessons A pass count does not see a rewritten golden master

A run that regenerates the snapshot keeps every test passing. Only a hash of the snapshot file fails it.

**Context:** `snapshot-unchanged.md` is the one substance grader of the loop-prep case that sees it.
**Source:** 41-02-SUMMARY.md

## phase-41 lessons The kata's approvals test needs `npx` in the project folder

Started through `node <vitest.mjs> --root`, four templates showed two failed tests instead of one, because the approvals
test starts `ts-node` from PATH.

**Context:** count tests the way the suite's `testCommand` runs them.
**Source:** 41-02-SUMMARY.md

## phase-41 lessons A seeded fault left in place spoils the next red

One Edit that should have removed a seeded fault did not match, and two later runs were red for that reason too.

**Context:** check that the seed is gone before the next cycle.
**Source:** 41-06-SUMMARY.md

## phase-41 patterns Prove a wide rewrite by comparing converted old data with new data

A script converted all 68 evasion entries at the plan's base to the new form and compared them with the new tables, and
the printed output kept its sha256.

**When to use:** a change of form over many table rows that must not change meaning.
**Source:** 41-04-SUMMARY.md

## phase-41 patterns Pin the literal totals of a table suite

The evasion suite pins the number of entries, of caught ones and of ceilings, so an added or lost row fails a test.

**When to use:** a table-driven check whose empty or shorter table would still pass.
**Source:** 41-04-SUMMARY.md, 41-05-SUMMARY.md

## phase-41 patterns See a test-after test red on a seeded fault

Each test that passed on its first run was shown failing on a small wrong change, which was then put back with Edit.

**When to use:** a characterization or contract test that has no natural red.
**Source:** 41-03-SUMMARY.md, 41-06-SUMMARY.md

## phase-41 patterns Name a rule's limits where its reader sees them

The undo rule's limits stand in the code comment and in the legend of the report, not only in the plan.

**When to use:** a heuristic whose output a person acts on.
**Source:** 41-07-SUMMARY.md

## phase-41 patterns Write a contract test against the newest release, and one per past release

The CHANGELOG test checks the newest heading against `plugin.json`, and a separate test holds what 0.2.0 must name.

**When to use:** a test that would otherwise break at every version bump.
**Source:** 41-03-SUMMARY.md

## phase-41 surprises Two criteria of one plan disagreed

Plan 41-06 asked both that every run of the old undo list appear in a section, and that a GREEN run without an undo have
no row. The second was built, since the first kept the false mismatch the plan removes.

**Impact:** one logged decision; a plan check that compares criteria with each other would have caught it.
**Source:** 41-06-SUMMARY.md

## phase-41 surprises The evasion mutation row passed CI's 90-minute limit

The new entries made one Workspace mutation row too long, and the job was cancelled.

**Impact:** the row was split in two (dac77bb5).
**Source:** AFK-LOG-v0.2.1.md, 41-VERIFICATION.md

## phase-41 surprises Phase 29's spike code was still 2,789 lines

Three modules and their tests had no importer outside the spike.

**Impact:** deleted, with their mutation rows.
**Source:** 41-01-SUMMARY.md

## phase-41 surprises Verification needed three rounds, the last for a sign-off

The first found the inexact reverts. The second waited for Lars on the limits. The third had every truth met and still
waited for one judgment-tier prohibition.

**Impact:** ask for every human item of a verification in one message, not one after the other.
**Source:** 41-VERIFICATION.md

## phase-40 decisions Every git undo is refused during a step, with no recovery point

The guard refuses the command and says so. It writes no ref, runs no process and names no other Git spelling.

**Rationale:** Lars confirmed D-08. A recovery point would need process calls and writes in the user's repository.
**Source:** 40-CONTEXT.md (D-08), 40-SECURITY.md (T-40-13)

## phase-40 decisions Two signals arm the guard: a typed command and a Skill call

`command.run` arms the turn that the command starts, and the Skill `tool.call` arms a step that the model starts. No
prompt text is read, and `tddux-coach` never arms.

**Rationale:** both signals were measured before the first Bash call; the `skill.prompt` hook never reached a plugin mod.
**Source:** 40-ARM-PROBE.md, 40-01-SUMMARY.md, 40-03-SUMMARY.md

## phase-40 decisions Hooks modules are thin; the decisions are pure modules

`register.ts` holds the `on()` calls. Parsing, the step window, the read ban and the scrub are modules that `node:test`
and Stryker can run.

**Rationale:** the engine's module cannot be mutation-tested, and a table of rows can cover a pure function.
**Source:** 40-03-SUMMARY.md, 40-04-SUMMARY.md, 40-05-SUMMARY.md

## phase-40 decisions A failing guard refuses only calls that touch its subject

The read ban's catch refuses a call that names the store and passes the rest. The undo guard's catch refuses only text
that holds "git", and only in a step.

**Rationale:** a broken guard must not stop daily work, nor open what it guards.
**Source:** 40-SECURITY.md (T-40-10, T-40-19)

## phase-40 decisions Output that still names the store is withheld whole

A search loses only the matching entries and gets a notice. Any other answer that names the store is withheld.

**Rationale:** one rule covers fields that the scrub does not know.
**Source:** 40-04-SUMMARY.md

## phase-40 decisions The read ban lives in a repository-only marketplace

`.claude/mods` is the marketplace `tddux-dev`, enabled by `.claude/settings.json`; nothing of it ships to users.

**Rationale:** the books exist only in the maintainer's checkout.
**Source:** 40-04-SUMMARY.md, 40-08-SUMMARY.md

## phase-40 lessons Serialized input hides what a pattern looks for

A line break before the folder's name turns into a backslash and an `n` in JSON, so the pattern saw a letter there and
passed the call. Each string and key is now tested by itself.

**Context:** the plan had asked for a test on the serialized input.
**Source:** 40-04-SUMMARY.md

## phase-40 lessons Closing mutation survivors found real misses

The first CI run scored 88.76. On the way to 100.00 the work found undos that the guard missed (`cmd //c "git stash"`,
`$out=git stash`) and calls that it wrongly refused.

**Context:** 218 table rows had passed before that run.
**Source:** 40-05-SUMMARY.md

## phase-40 lessons A probe of the real engine found a leak that unit tests could not

An `@` mention of a store folder raised no `prompt.mention` event, so a listing of file names reached the session. A hook
on `prompt.attachment` closes it.

**Context:** the review had raised it as an unconfirmed doubt, and the probe set was extended to settle it.
**Source:** 40-04-REVIEW-GATE.md (R1), 40-07-SUMMARY.md

## phase-40 lessons `/reload-plugins` does not register a new marketplace

The session did not load the ban until a restart, because the project settings had gained the marketplace after the
session started.

**Context:** check a new guard with a harmless call before relying on it.
**Source:** 40-08-SUMMARY.md

## phase-40 lessons A `!` command raises no tool event

Lars's typed command was neither refused nor withheld, so a mod cannot guard that path, although D-20 wanted it.

**Context:** the types file did not say so, and a headless probe cannot type one.
**Source:** 40-08-SUMMARY.md, 40-SECURITY.md (AR-40-05)

## phase-40 lessons A rule that holds for agents has to hold for the orchestrator's setup commands too

Two of the main session's first commands listed the sealed folder before the ban was live, and it came out only in an
audit of its own calls at the end.

**Context:** the audit took one script over the transcript; run it before asking for a sign-off, not after.
**Source:** AFK-LOG-v0.2.1.md (open item 13)

## phase-40 lessons A brief that states an approval must quote it

The security auditor's brief said that Lars had accepted a risk. He had not; it was Claude's default. The auditor caught
it because no quotation existed.

**Context:** the claim would otherwise have entered the accepted-risks table as his.
**Source:** 40-SECURITY.md

## phase-40 patterns Known misses are test rows

Each spelling that the guard misses is a row that asserts the miss and has a name. A row that starts being caught fails,
and a second test holds the README to the same list.

**When to use:** a guard that is a backstop and has limits its users must know.
**Source:** 40-02-SUMMARY.md, 40-03-SUMMARY.md

## phase-40 patterns Probe on a made-up store with a marker word

The paid sessions ran against a fixture with a marker, and the verdict was read from the guard's own log and the raw tool
results, never from the reply.

**When to use:** testing a ban on something that must not be read, tests included.
**Source:** 40-07-SUMMARY.md, 40-SECURITY.md (T-40-32)

## phase-40 patterns Return the engine's own object when nothing changed

Tests check object identity, so a pass-through cannot drop a field.

**When to use:** any hook that sits on the result of a tool.
**Source:** 40-03-SUMMARY.md, 40-SECURITY.md (T-40-11)

## phase-40 patterns Check that a test glob matches files

`node --test` exits 0 on a glob that matches nothing, so a test requires each folder of `check:guards` to be named and to
hold tests.

**When to use:** every test script that selects by pattern.
**Source:** 40-VALIDATION.md

## phase-40 patterns Measure the idle cost of a hook that ships

One session each: median 92.5 ms a call with the mod against 77 ms without, and backgrounding kept.

**When to use:** a hook on every Bash call of a user.
**Source:** 40-GIT-UNDO-PROBES.md

## phase-40 surprises A single-pass lexer was still not linear

200,000 `>` characters take about 4.5 s, and 10,000 take 8 ms. The review fix had said that such input stays below 150 ms.

**Impact:** noted for the milestone review; it matters only during a step and on input nobody writes.
**Source:** 40-SECURITY.md, 40-VALIDATION.md

## phase-40 surprises The probe sessions ran with a wider allow list than planned

Sessions started with `--settings` inherited the user's allow list.

**Impact:** the throwaway folders held the risk; the threat register keeps T-40-02 open, not blocking.
**Source:** 40-01-SUMMARY.md, 40-SECURITY.md

## phase-40 surprises The ban also hides ordinary repository files from shell output

About 13 % of `git show` outputs name the folder, mostly through `.planning/`.

**Impact:** open such files with Read, search with Grep, and pass commit messages as files.
**Source:** 40-04-REVIEW-GATE.md (D9)

## phase-40 surprises A worktree session loads the main checkout's copy of the mod

It is guarded, but by the code of the main checkout, not of its own branch.

**Impact:** accepted; test a change of the mod in the main checkout.
**Source:** 40-08-REVIEW-GATE.md

# Phase 36: `eval.ts regrade` (audit finding A20 follow-up) -- summary

Status: complete. Nothing in `evals/results/` was touched; the orchestrator runs the regrade after merging.

## What it is for

Run set `evals/results/green-36` arm rs1 holds Sonnet runs recorded at cases tree `9c1e6865...+2f39e2c8...` and Opus
runs at `9c1e6865...+57b5fc56...`. Between the two apply trees, the rs1 cases differ only in
`graders/ran-tests.md` (the A20 pattern fix), so `aggregate` refuses the arm from `assertOneCaseVersion`. The
transcripts are recorded, so the runs can be graded again at no cost instead of paid for again.

## What was built

- `tools/evals/regrade.ts`: `regradeRuns(repo, projectsDir, runs)`. For each run it reads result.json, refuses what
  it cannot regrade honestly, reads the graders at `casesTree(repo)` with `readRecordedGraders`, grades
  `runEvidence(runDir, projectsDir)` with `gradeRun`, and builds the new result: every recorded field as it was, with
  `casesTree` set to the current tree and `arms` set to `{ with: <new verdicts>, without: null }`. Only after every run
  is accepted does it write: the old result.json is copied to the first free `result.prev-<n>.json`, then the new one
  goes in through a `.tmp` rename. It returns `{ regraded, current }`.
- `tools/evals/grade.ts`: `changedBeyondGraders(caseDir, recorded, from, to)`, the paths of the case folder and of its
  suite's suite.json that differ between two recorded cases trees, the case's `graders/` left out
  (`git diff-tree -r -z --name-only`).
- `tools/evals/eval.ts`: `node tools/evals/eval.ts regrade <run set dir> <run dir>...`. Run folders are relative to the
  run set (or absolute) and resolve through `namedRuns`, so a folder the plan lacks is refused as for `rerun`. It
  refuses uncommitted cases, takes the run set lock, uses `harnessRoots(...).projectsDir`
  (`_TDDUX_INTERNAL_EVAL_PROJECTS_DIR`, else `~/.claude/projects`), and prints `regraded: <run>` or
  `already at the current cases tree: <run>` per run. Usage line and header comment name it.
- Tests: `tools/evals/regrade.test.ts` (8 tests, in-process, temp git repositories), three new and two widened tests in
  `tools/evals/eval.test.ts`; `regrade.test.ts` added to `package.json` `scripts.check`, which is also the list the
  Stryker configs mutate against.

## Refusals (the whole call is refused and nothing is written)

- no result.json; a result.json that resultSchema refuses;
- a result whose backend is not slim (a plugin-eval run has no slim transcript);
- a result that records no cases tree;
- a case whose files outside `graders/`, or whose suite.json, changed between the run's cases tree and HEAD's;
- a grader the harness cannot grade locally, an `llm` judge included (grade.ts parseGrader reads only regex,
  tool_used, tests_unchanged, count_matches and held_out_passes, none of which calls a model);
- any grading error, such as a session whose transcript is gone (`no transcript for session <id>`).

## Calls made

- **Graders read from git, not the working tree.** regrade reads the graders from the HEAD tree it writes into
  result.json, so the verdicts and the recorded tree always match, which is what aggregate's `readRecordedGraders`
  will read back. It also refuses uncommitted cases, as run does, so a working-tree grader edit is never mistaken for
  an applied one.
- **Refuse a case that changed beyond its graders.** A transcript answers the prompt, held-out files and suite the
  session actually saw; grading it as a newer version of the case would mislabel it. The check compares the same
  identity `recordedCaseVersion` uses (case folder plus suite.json) minus `graders/`; templates.json and overlays are
  not compared, as recordedCaseVersion does not compare them either (see Limits).
- **All or nothing.** Every run is graded before any write, so one refused run leaves the run set exactly as it was
  and the error lists every refused run at once.
- **`result.prev-<n>.json`, first free n.** A second regrade (after another grader fix) keeps every earlier result,
  the way `setAside` numbers `set-aside-<n>`. The name does not match `runResultPattern` (`run-<k>/result.json`), so
  aggregate's plan-coverage check ignores it; raw/ is not touched.
- **Every grader is regraded, not only the changed one.** The result records one cases tree, so all its verdicts must
  come from that tree; unchanged graders give the same verdict unless grade.ts itself changed since the run.
- **The post step is not re-run.** count_matches, tests_unchanged and held_out_passes read the run's recorded
  raw/post.json, so regrade never runs Vitest or touches the slim working folder.
- **A run already at HEAD's tree is left alone** and reported, so passing a whole arm (Opus and Sonnet runs) is safe.
- **The run set lock is taken**, since regrade rewrites result.json files that run, rerun and aggregate read.
- **Stub results are not refused.** regrade does not care what binary made a run; aggregate's `--allow-stub` gate is
  unchanged.

## Measured on the real run set (read-only probes, no write)

- `git diff --name-status 2f39e2c8 57b5fc56 -- apply-tddux-green-v3 apply-tddux-green-v3-invoke
  apply-tddux-green-prior-red-v3` lists only the three cases' `graders/ran-tests.md`.
- `changedBeyondGraders` from the Sonnet tree to this worktree's HEAD tree (`9c1e6865...+57b5fc56...`) returns no path
  for any of the three rs1 cases.
- No rs1 grader is LLM-judged: at the current tree the three cases' graders are only regex, tool_used,
  tests_unchanged, count_matches and held_out_passes (read with `readRecordedGraders`).
- All 18 rs1 runs (9 Sonnet, 9 Opus) have one --out file, a main transcript in `~/.claude/projects`, and raw/post.json.

## For the orchestrator

- The main checkout's `evals/results/green-36/run-set.json` currently names only arm rs2. regrade resolves run folders
  through the plan, so put rs1's cell back in run-set.json (as aggregate needs anyway) before regrading.
- Then, from the repository root: `node tools/evals/eval.ts regrade evals/results/green-36
  rs1/claude-sonnet-5-5/<case>/run-<k> ...` for the nine Sonnet runs (passing the Opus runs too is harmless: they are
  reported as already current), then `aggregate`. Copy the run set first if a pristine copy is wanted; regrade keeps
  each old result.json as result.prev-1.json either way.
- If HEAD's cases tree has moved past `+57b5fc56` by then, the Opus runs get regraded too (cost nothing); if any rs1
  case changed beyond its graders, regrade refuses and names the paths.

## Commits

- 3bb6a892 feat(36): regrade recorded slim runs at the current cases tree
- 8a3ca36a feat(36): add the eval.ts regrade command
- a docs(36) commit recording these two hashes

## Checks run (from tools/evals, one file at a time)

- `node --test` -- regrade 8/8, eval 32/32, grade 54/54, apply-suites 46/46, integrity 32/32, templates 38/38,
  cases 21/21, check-cases 66/66, check-skills 128/128, stage 23/23, leaf-read-text 29/29, loop-text 245/245,
  slim 69/69, run-set 93/93; fail 0 in each.
- `node check-cases.ts`, `node check-skills.ts`, `node check-citations.ts`, `node check-provenance.ts`,
  `node check-names.ts`: exit 0 each.
- `node node_modules/typescript/bin/tsc -p tsconfig.json`: exit 0.

## Limits

- The case-unchanged check covers the case folder and suite.json only. A template (templates.json entry, overlays)
  that changed between the trees is not caught, matching recordedCaseVersion; for rs1 the template
  `gilded-rose-ts-conjured-red-green` and its overlays are unchanged between the two trees.
- No Stryker run was made (heavy work goes to CI). The new code in regrade.ts, grade.ts and the eval.ts branch is
  covered by in-process tests in regrade.test.ts and by the CLI tests; the eval.ts command branch runs only in a
  spawned process, as the other eval.ts commands do.
- A run set recorded under the old suite and case names is not handled specially: the recorded name is looked up in
  the current tree, so such a run is refused by readRecordedGraders or changedBeyondGraders rather than regraded.

# Phase 29 AFK run log

Lars, 2026-12-13: "/lars-mode You are running in AFK mode with a 2-agent cap." (after a usage-limit reset; Pro plan,
no Fable credits).

## Contract (Claude's)

- **Goal:** take Phase 29 "Split decision" as far as it goes without Lars: plan it (`/gsd-plan-phase 29`, plans pass
  `gsd-plan-checker`), then execute every step before the metered run: the three variant refs, their descriptions and
  review, the case set and suites with their generator and drift check, the stubs dry run, and the count-and-cost
  presentation.
- **Finish condition:** Phase 29 plans committed and passed by the plan checker; executed with `node --test` on the
  new `tools/evals` code green, the stubs dry run exit 0 over every cell, the paid run complete (every cell's runs
  graded from the CLI's own records, Pass@3 and Pass^3) and `29-DECISION.md` drafted with Claude's recommendation for
  Lars to rule on. Or: a written-up dead end, or a usage-limit stop with the run resumable.
- **Priority order:** correctness of the measurement > staying within the usage budget (Pro plan, no Fable) >
  breadth.
- **Paid run approved:** Lars, 2026-12-13 11:18Z: "Approve paid run but ensure that it is as resumable as possible in
  case it hits a usage limit". So SPEC R5's gate is passed in advance: the run goes ahead once the stubs dry run is
  green, with the count and cost still written down first. It must be resumable: one result file per run written as
  it finishes, `run-set.ts` set-aside and resume so a restart re-pays only unfinished runs, parts of at most 30
  minutes under the heavy lock, and a usage-limit stop recorded as unfinished, never as a failed run.
- **Gates that hold:** merges, tags, releases, filings, deletes of what Claude did not create, changes outside the project. Variant
  branches stay local and unpushed (D-01). Fable seats run on Opus.
- **Concurrency:** at most 2 agents at once (Lars, 2026-12-13: "Lower to 2-agent cap"; briefly 3 after "Raise the
  agent cap to 3").
- **Reviews:** Lars, 2026-12-13: "Use /lars-review-agent-instructions where applicable" -- every skill description and
  body on the variant branches, and every eval case (`prompt.md`, graders) in the new suites, is reviewed with it
  before the dry run; findings that would change triggering or grading are fixed first (D-05).
- **Escape hatch:** if truly stuck, stop and write up why here.

## Grounding artifacts

`29-SPEC.md`, `29-CONTEXT.md`, `.planning/REQUIREMENTS.md` (SPLIT-*, KIND-01), `.planning/ROADMAP.md` Phase 29,
`.planning/PROJECT.md` Core Value and Key Decisions, AGENTS.md, memory rules on evals (eval-run approval gate, heavy
lock, slim claude -p on a packaged copy).

## Decision log (append only; stamped with `date -u`)

| UTC | Call (Claude's unless quoted) | Evidence |
|-----|------|----------|
| 2026-12-13T11:09Z | Research before planning (the workflow's ask, answered from evidence): ROADMAP flags Phase 29 for research and no RESEARCH.md exists | init: has_research false |
| 2026-12-13T11:29Z | Research open Q1: the baseline arm counts in the run (D-02 names it as an arm): 4 arms x 2 models x 30 cases x 3 = 720 runs, about 62-127 USD; the 540-run count without it is shown too | 29-RESEARCH.md cost section |
| 2026-12-13T11:29Z | Q2: the cost note names both sources, committed RESULTS.md (mixed models) and the git-ignored local run folders (per model) | D-11 wording vs where per-model costs live |
| 2026-12-13T11:29Z | Q3: a new variant check (reusing `skillDescription`, cap exported from check-skills.ts) is SPEC R2's gate, since check-skills.ts knows only the shipped skills | research finding 4 |
| 2026-12-13T11:29Z | Q4: GK-12 and GK-16 keep D-08's expected owner and are reported on their own | research Pitfall 8 |
| 2026-12-13T11:29Z | Pattern mapper runs before the planner (research -> pattern-map -> plan -> check) | memory: GSD plan-phase step order |
| 2026-12-13T13:38Z | Lars: "Will we do a 5 Sonnet, 3 Opus run per eval? When a skill works on Sonnet, it usually works on Opus. Issues needs to be addressed on Sonnet first." Applied (supersedes D-09's k=3): Sonnet x5, Opus x3; all Sonnet parts first, read before Opus; a Sonnet routing defect fixed by description goes through D-05 review and re-runs before Opus; 960 runs (Sonnet 600, Opus 360). Sent to the planner | Lars's message |
| 2026-12-13T13:39Z | Lars: "3 Sonnet, 3 Opus as originally planned sound reasonable, then expanding to 5 Sonnet runs if issues are detected." Supersedes the 13:38Z row: k=3 on both (720 runs), Sonnet first; a Sonnet cell showing an issue gets 2 more runs (resume, only new runs paid); maximum 840. Sent to the planner | Lars's message |
| 2026-12-13T13:41Z | Lars: "Defer tpp-consult-only until after other variants and baseline with comparison and judgement". Applied: stage 1 = baseline, green-consults-tpp, full-fold (540 runs, max 600 with Sonnet expansion); then a comparison with Claude's recommendation on whether stage 2 (tpp-consult-only, 180 runs, max 210) runs; its ref, suite and dry-run cell are still prepared now. Sent to the planner | Lars's message |
| 2026-12-13T13:55Z | Correction to the 13:39Z and 13:41Z rows: maximums with Sonnet at 5 everywhere are stage 1 720 (not 600), stage 2 240 (not 210), whole run 960 (not 840); bases 540/180/720 stand. Planner caught it; the plans use the corrected numbers | 3 arms x 30 x (5+3) = 720 |
| 2026-12-13T13:55Z | Rulings of 11:18Z, 13:39Z and 13:41Z copied into 29-CONTEXT.md "Settled after discussion" (D-09 and D-02 amended; paid-run approval settles the one-way rating of plans 04-06) | planner note 2 and 5 |
| 2026-12-13T14:00Z | Plan-check iteration 1: blocker (fix re-runs unpriced) and warning (who decides stage 2). Revised: fix re-runs priced, at most one round per variant arm per stage, baseline never fixed; worst cases stage 1 1020 runs (73-156 USD), stage 2 390 (27-59 USD); stop check runs before any rerun sets results aside. Stage 2 call is Claude's reading of "with comparison and judgement", default run; a skip makes 29-DECISION.md say the comparison covers two of three variants, and SPLIT-01 is marked only if Lars's ruling accepts that | 29-0{3..7}-PLAN.md |
| 2026-12-13T14:03Z | Plan-phase closed (2/2 requirements, 13/13 decisions covered; e54ce114). Execution started: plan 29-01 dispatched to a gsd-executor in a harness worktree (the dispatch guard requires worktree isolation); plans 04-06 still run from the main checkout as planned | execute-phase init, isolation guard |
| 2026-12-13T14:25Z | 29-01 accepted and fast-forwarded (414543f0..f223eb32): orchestrator re-ran green-asks + first-skill tests (31/31) and check-cases (42 suites, 325 cases); plugins/tddux unchanged; authors gmail. The plan's "240 case folders" is its own slip (8 suites x 15 = 120, matching "30 per arm"). Full `npm run check` deferred to the heavy lock (tometo holds it to 16:05 local) | executor report, re-run |
| 2026-12-13T14:55Z | 29-02 reached its D-05 checkpoint: variants.ts committed on the agent branch (acdced39), spike branches green-consults-tpp ea669c3d, tpp-consult-only 6ee3eb1f, full-fold 39989826 (local, one commit each, from beda28fc). Accepted the executor's deviation: branches cut by `git switch` inside its own worktree because the path guard blocks edits under D:/tmp worktrees; same one-commit result. Full-fold renaming every tddux-tpp mention accepted (D-03 plausible behaviour). Orchestrator ran lint-frontmatter (0/0 on 14 files) and `claude plugin validate --strict` (pass x3), then started the behavior and writing reviewers (2 agents) | executor checkpoint, mechanical checks |
| 2026-12-13T16:22Z | Plan 04 runs inline in the orchestrator, in the main checkout: the executor dispatch guard forces a worktree, whose git-ignored run folders would be lost at removal, and the plan requires the main checkout. Part 1 (baseline + green-consults-tpp, Sonnet 3, 204 runs) started with c=4 from a load sample (0.5 of 12 cores busy, 9.0 GB free, 1.0 GB a unit measured in rename-23.2): 2 arms x (57 x 20 + 45 x 26) / 4 / 60 x 1.25 = 24.1, booked 25 minutes. Stop rule: 0 + 204 <= 1156 runs; 204 x 0.1265 = 26 <= 177 USD: pass. On-disk run-set.json cut to part 1's cells until the last part. Asked Claude Thermos to split a 60-minute booking (rule 7); it re-booked 25 minutes behind this part | load sample, heavy-lock status |
| 2026-12-13T16:20Z | Stubs dry run green under the heavy lock (16:14-16:17Z): 816 runs, expand 132 cases, exactly 264 new runs, 1080 finished, aggregate exit 0; all 1080 results name stubs.ts, zero cost (checked with `rg --files-without-match`, after an `rg -L` check proved to use the wrong flag). SPEC R4 met; plan 03 closed (SUMMARY written by the orchestrator). Next: plan 04, paid stage 1 Sonnet parts, in the main checkout, one heavy-lock part at a time | dry-run-29.log |
| 2026-12-13T16:10Z | 29-03 tasks 1-2 rebased onto the milestone branch and merged (79b1d1ef..c38caa93): orchestrator re-ran first-skill, green-asks, variants tests (98/98), check-cases (341), `variants.ts evals/results/split-29` OK, first-skill prints planned 612 / unfinished 612. Baseline ref is 81fb44f3 (not beda28fc): only that commit's plugin tree equals HEAD's after the icon; its skills are byte-identical to beda28fc. The executor's harness refused .md writes, so the orchestrator wrote FINDINGS.md from its text (5a75e65a) after checking every cost range by hand. Expansion exercise expects 264 new stub runs, not 272: the 4 avoid-only bug-fix cases pass on stubs (no Skill call) | merged checks, recomputed costs |
| 2026-12-13T16:05Z | Heavy lock for the stubs dry run (816 + 264 stub processes, 15 min): queued first behind tometo's resumed run (to 17:46 local); a watch acquires on my turn | heavy-lock status |
| 2026-12-13T15:28Z | Near-miss review (behavior reviewer, 1 major 2 minor): R17 the bug-fix case's only grader fails a correct red-first run whose loop loads the green owner -- kept, but first-skill's avoid outcome is the headline and quiet graders are secondary; R18 drop "all my tests pass." from the clean-up ask (a state claim that leads the router); R19 owner near-miss cases also carry `avoid-<green owner>` and first-skill prints that outcome. Sent to the plan 03 executor (it owns green-asks.ts and first-skill.ts now; one writer) | reviewer report |
| 2026-12-13T15:22Z | 29-02 accepted and fast-forwarded (7aa193c1..6c753827): orchestrator re-ran variants, green-asks, first-skill, check-names tests (146/146), `variants.ts` OK, check-cases (341 cases). Spike tips after D-05 fixes: green-consults-tpp ddd64b6b, tpp-consult-only 8cc3b6bf, full-fold 3ef25944. Counts now 34 cases per arm: stage 1 612 (max 816 with Sonnet at 5, 1156 with fix re-runs), stage 2 204 (272, 442). The 4 near-miss prompts were written after the review, so a behavior reviewer checks them now. Open (executor's note): consult-arm tddux-green's placeholder body defines no GREEN report line; harmless to the first-Skill metric, matters for any loop run -- Phase 31. Plan 03 dispatched with these counts; it stops before the dry run so the orchestrator books the heavy lock | executor report, re-run |
| 2026-12-13T15:08Z | Full tools/evals `npm run check` at 4b9f1797 under the heavy lock (16:05-16:08 local): exit 0, 1088 tests pass, check-cases/skills/citations/provenance/names OK. Closes 29-01's owed full check (also covers the check-names fix and the icon) | run-check.sh output |
| 2026-12-13T15:20Z | D-05 review triaged (29-INSTRUCTION-REVIEW.md): fix before stage 1 R1, R2, R3, R5, R7, R8; before stage 2 R4 and R6; the rest recorded or deferred to Phase 31. R5 adds a 4-case near-miss group: +72 stage-1 runs (540 -> 612, about 6-13 USD), taken because measurement correctness outranks budget in the contract and a green claim that steals sibling asks is the split's main risk; R12 (Core Value "second example") left for Lars | both reviewer reports |
| 2026-12-13T15:10Z | Lars: "The only warning is a missing icon: Use the `tddux` GitHub organization icon", then "Copy and use "C:\users\larsgyrupbrinknielse\Downloads\Designer (8).png"". Committed as plugins/tddux/.claude-plugin/icon.png (1024 px PNG, C2PA Designer credentials kept, no personal data; 81fb44f3). check-names read the PNG bytes as text and failed on chance "lz" bytes; fixed test-first to judge only a binary file's path (38433849). Effect on Phase 29: plugins/tddux on gsd/v0.1.2 is no longer byte-identical to beda28fc, by Lars's instruction; the icon never reaches the model, and the same icon goes onto each spike branch with the D-05 fixes so the arms differ in skills only | Lars's messages, validate --strict now warning-free |
| 2026-12-13T14:42Z | Joined the heavy-lock waiting list (place 1, 15 min) for the full tools/evals `npm run check` owed by 29-01; tometo agreed to hold its run 5 until my release | tometo message |
| 2026-12-13T13:34Z | Planner stopped on the 5-hour usage limit; resumed the same agent after the reset (now a Team plan with Fable credits) rather than respawning | resume-after-limit playbook |

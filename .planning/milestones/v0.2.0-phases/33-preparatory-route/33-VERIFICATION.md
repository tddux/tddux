---
phase: 33-preparatory-route
verified: 2026-12-14T23:45:32Z
status: human_needed
score: 5/5 roadmap success criteria verified; 4/4 requirements (PREP-01..04) satisfied; 9/9 SPEC requirements verified at the text and repository-check level
covered_files:
  - ".claude/skills/tddux-red-workspace/tools/check-rgr-routing.evasions.test.ts"
  - ".claude/skills/tddux-red-workspace/tools/evasions/handoff-entries.test.ts"
  - ".claude/skills/tddux-red-workspace/tools/evasions/handoff-entries.ts"
  - ".claude/skills/tddux-red-workspace/tools/loop-table/check-loop-table.test.ts"
  - ".claude/skills/tddux-red-workspace/tools/loop-table/check-loop-table.ts"
  - ".claude/skills/tddux-red-workspace/tools/loop-table/loop-table.test.ts"
  - ".claude/skills/tddux-red-workspace/tools/loop-table/loop-table.ts"
  - ".claude/skills/tddux-red-workspace/tools/routing-gate/handoffs.test.ts"
  - ".claude/skills/tddux-red-workspace/tools/routing-gate/handoffs.ts"
  - ".claude/skills/tddux-refactor-workspace/tools/check-hygiene.test.ts"
  - ".claude/skills/tddux-refactor-workspace/tools/check-hygiene.ts"
  - ".planning/phases/33-preparatory-route/33-01-PLAN.md"
  - ".planning/phases/33-preparatory-route/33-01-SUMMARY.md"
  - ".planning/phases/33-preparatory-route/33-02-PLAN.md"
  - ".planning/phases/33-preparatory-route/33-02-SUMMARY.md"
  - ".planning/phases/33-preparatory-route/33-03-PLAN.md"
  - ".planning/phases/33-preparatory-route/33-03-SUMMARY.md"
  - "CHANGELOG.md"
  - "README.md"
  - "plugins/tddux/references/green-done.md"
  - "plugins/tddux/references/seam-order.md"
  - "plugins/tddux/skills/tddux-green/SKILL.md"
  - "plugins/tddux/skills/tddux-red/SKILL.md"
  - "plugins/tddux/skills/tddux-refactor/SKILL.md"
  - "tools/evals/green-asks.test.ts"
  - "tools/evals/green-asks.ts"
  - "tools/evals/loop-text.test.ts"
  - "tools/evals/parity-0-1-1.test.ts"
  - "tools/evals/shipped-contract.test.ts"
covered_digest: "v4:sha256:4691a3956da1836560828fa8a64774e1d05e3c99ba7f92c2e18079bd03970d06"
behavior_unverified: 0
overrides_applied: 0
deferred:
  - truth: "An agent following the shipped text actually runs the preparatory route at run time: the open check before the edit, the set-aside and return, the skip budget, the spent-budget undo and the stop after a pass right after a preparation (measured, not read)"
    addressed_in: "Phase 36"
    evidence: "33-SPEC.md Out of scope: 'evals of the route (apply and routing suites) -- Phase 36'; 33-02-INSTRUCTION-REVIEW.md and 33-03-INSTRUCTION-REVIEW.md 'Not fixed here' assign the seam-needed cases and the three route cases (impasse then the simpler test's refactor step with the hard test skipped; a pass right after a preparation; a preparation with the budget spent) to Phase 36. Caveat: Phase 36's ROADMAP success criteria name 'each green kind', not the preparatory route, so the route is not yet in Phase 36's roadmap contract."
human_verification:
  - test: "Read tddux-refactor's preparatory entry (plugins/tddux/skills/tddux-refactor/SKILL.md lines 79-92) and confirm it forbids tidying or behaviour beyond the named preparation"
    expected: "The entry applies only the refactorings tddux-red named, with no other tidying; it skips the smell scan (steps 2-3) and step 5's loop audit; step 4's net-cost verdict may decline it with REFACTOR: none; no behaviour change is allowed (the only behaviour change in the skill is the after-GREEN undo, which the entry excludes)"
    why_human: "SPEC prohibition 'tddux-refactor's preparatory entry MUST NOT add tidying or behaviour beyond the named preparation' is judgment-tier (verification: judgment). The verifier's own reading and the 33-03 instruction review (G5) both find the text sufficient, but both are Claude's rulings, not Lars's; flagged as unverified-prohibition, human review recommended."
audit_acknowledged:
  milestone: v0.2.0
  at: 2026-12-20
  status: human_needed
---

# Phase 33: Preparatory route Verification Report

**Phase Goal:** When the code is not open to the change, the green step gets it opened by a preparatory refactoring on
a green bar, with the new test set aside and restored, and the loop still ends.
**Verified:** 2026-12-14T23:45:32Z
**Status:** human_needed (one flagged judgment-tier prohibition; no gaps)
**Re-verification:** No -- initial verification

Judged against 33-SPEC.md and the rulings of 33-02-INSTRUCTION-REVIEW.md and 33-03-INSTRUCTION-REVIEW.md (both
fixed), at HEAD 0660da78. SUMMARY claims were not used as evidence; every verdict below rests on the shipped text read
at HEAD or a check run in this verification.

## Goal Achievement

### Observable Truths (ROADMAP success criteria)

| # | Truth | Status | Evidence |
|---|-------|--------|----------|
| 1 | Before the green, the owner asks whether the code is open; when not, it hands back for a preparatory refactoring: test set aside with the runner's skip, refactoring on a green bar, test returns | VERIFIED | tddux-green SKILL.md:235-240 (step 4: not open when no candidate is left and at least one is dropped by done check 5 alone; goes to the not-open paragraph before any production edit); SKILL.md:87-100 (no production edit, no GREEN line; "hand back to tddux-red, naming the preparatory refactoring by its catalog name ... and the test"; outside the loop a one-sentence stop; never skip, edit or delete the test; prepared once at most; step 8's check 5 failure routes here). tddux-red SKILL.md:178-192 (**Preparation**: runner's own skip, kept on the list, load tddux-refactor, remove the skip right after the REFACTOR line, run the test alone). loop-text.test.ts 140/140 pass |
| 2 | At most one test set aside per cycle across both routes; restored right after the child test or the preparation; undo chosen over a second skip | VERIFIED | tddux-red SKILL.md:201-207 (**The skip budget**: one set-aside at a time and one per test, across impasse and preparation; a group counts as one); :170-176 (impasse restore "Right after that simpler test's cycle ends, at its REFACTOR or PIN line"); :184-185 (preparation restore right after the REFACTOR line); :209-215 (**Preparation with the budget spent**: set nothing aside, undo by hand your own writing of the test, prepare, write it again). tddux-green step 7(b) SKILL.md:254-256 takes "the skip budget is spent". The loop table enforces it (truth 5) |
| 3 | tddux-refactor has a preparatory entry that runs with the new test skipped; a `PIN:` after a preparation is a stop that undoes it and names the refactoring and the test | VERIFIED | tddux-refactor SKILL.md:79-92 (entry: named refactorings only, no other tidying, smell scan and loop audit skipped, net-cost verdict kept, set-aside test stays skipped, seam-order pointer, after-GREEN check excluded, returns to tddux-red for that test); :103-105 (a skipped test is not a failing one, in every refactor step, per the G1 ruling); :184-185 (step 1 routes the preparation through branch (d)). tddux-red SKILL.md:187-192 (a pass right after a preparation writes no PIN line, undoes tddux-refactor's edits by hand, stops naming the refactoring, the test, what the run shows and any skip in place). The loop table allows only `prepared-red -> stopped` for that case |
| 4 | A collaborator or seam is introduced only through this route, never in a green, in the seven-level order | VERIFIED | plugins/tddux/references/seam-order.md:16-28 holds the seven levels in the roadmap order (real thing; framework injection point; parameter or factory with default dependencies; interception at a protocol boundary; runner globals; refactor to a seam; module mock last); `rg` finds "parameter or factory with default" in that one shipped file only. green-done.md:45-53 (done check 5: a new parameter, factory, injection point, collaborator or seam the test does not call or pass is structure-only; "A collaborator or seam is never exempt"; pointer to seam-order.md). Pointers in tddux-green SKILL.md:92, :286-287 and tddux-refactor SKILL.md:87. shipped-contract.test.ts 62/62 pass (order, one-file, pointers, check 5 words) |
| 5 | The state table, extended with the preparation and skip flags, still has no endless path | VERIFIED | loop-table.ts: `budget` (free/spent) and `setAside` (take/restore) on the impasse and preparation edges, new step `unwritten-preparation` with the spent guard. `node check-loop-table.ts`: "LOOP-TABLE GREEN -- 81 states reachable ... with no other test set aside or with one, no cycle, no dead end, no second set-aside, every edge used", exit 0. loop-table.test.ts 9/9 and check-loop-table.test.ts 27/27 pass, including the seeded tables with the free guard removed (two-set-asides and set-aside-twice findings) and the CLI seeded-edge self-test |

**Score:** 5/5 truths verified (0 present, behavior-unverified)

These truths are contracts on shipped instruction text; the SPEC's acceptance criteria are pins and repository
checks, and those pass. Whether an agent following the text does the route at run time is not measured here; that is
the deferred item below, following the Phase 32 precedent.

### SPEC requirements (R1-R9)

| Req | Verdict | Evidence |
|-----|---------|----------|
| R1 open check | VERIFIED | tddux-green step 4 (:235-240), not-open paragraph (:87-100), stop list (:124-126); mixed cases per review F7 |
| R2 set aside and return | VERIFIED | tddux-red :178-192, flag phrase "already prepared once" with impasse/expectation flags carried |
| R3 once per test | VERIFIED | tddux-green :97-99; table `green -> stopped`; the second preparation edge carries the same once flag |
| R4 skip budget | VERIFIED | tddux-red :201-215; impasse with spent budget -> 7(b) (green :254-256); the loop-table test for impasse then preparation now goes through `unwritten-preparation` |
| R5 PIN after preparation is a stop | VERIFIED | tddux-red :187-192, wording per G3 (reports what the run shows) |
| R6 preparatory entry | VERIFIED | tddux-refactor :79-92, :103-105 (G1 widened skipped-is-not-failing to every refactor step, a deliberate review ruling) |
| R7 seams through the route only | VERIFIED | seam-order.md; done check 5; the two pointers plus done check 5's pointer and the Reference material line |
| R8 loop table with the skip flag | VERIFIED | both starts explored; no state with two set-asides; seeded second-skip tables fail |
| R9 routing gate, pins, docs | VERIFIED | handoffs.ts hand-back floor tddux-green 2 -> 3; `check-rgr-routing.ts` RGR-ROUTING GREEN; evasions 57 CAUGHT, 0 OPEN (fixture handoff-entries.ts:62-66 rewords the preparation hand-back); README.md:100-107, :160, :212; CHANGELOG.md [Unreleased] :30-40, :62-66 |

### Deferred Items

| # | Item | Addressed In | Evidence |
|---|------|-------------|----------|
| 1 | Run-time conformance of an agent to the route (apply and routing evals, seam-needed cases, the three route cases from the 33-03 review) | Phase 36 | SPEC Out of scope; both review records. Caveat: Phase 36's ROADMAP criteria name "each green kind" only, so the orchestrator should add the preparatory route to Phase 36's scope when it plans it |

### Required Artifacts

| Artifact | Expected | Status | Details |
|----------|----------|--------|---------|
| plugins/tddux/skills/tddux-green/SKILL.md | open check, not-open paragraph, widened 7(b) | VERIFIED | 287 lines (cap 500) |
| plugins/tddux/skills/tddux-red/SKILL.md | `### Setting a test aside` with six labelled parts | VERIFIED | :166-220; pointers at :96-97, :129-130, :135-136 |
| plugins/tddux/skills/tddux-refactor/SKILL.md | preparatory entry, step 1 routing | VERIFIED | :79-92, :184-185 |
| plugins/tddux/references/seam-order.md | seven levels, framework-neutral, own words | VERIFIED | no framework names, no planning ids, ASCII only |
| plugins/tddux/references/green-done.md | check 5 seam and collaborator words | VERIFIED | :45-54 |
| loop-table.ts / check-loop-table.ts | skip flag, aside count, second start | VERIFIED | CLI GREEN, 81 states |
| routing-gate/handoffs.ts | floor 3 | VERIFIED | handoffs.test.ts 25/25 |
| evasions/handoff-entries.ts | preparation-phrase evasion | VERIFIED | evasions CLI 0 OPEN |
| refactor workspace check-hygiene.ts | covers the new reference | VERIFIED | check-hygiene.test.ts 19/19 (a test removes seam-order.md from a copy) |

### Key Link Verification

| From | To | Via | Status |
|------|----|-----|--------|
| tddux-green not-open paragraph | tddux-red **Preparation** | "hand back to tddux-red, naming the preparatory refactoring" (the gate reads it; floor 3) | CONNECTED |
| tddux-red **Preparation** | tddux-refactor preparatory entry | Skill load naming the preparation; the entry returns to "Setting a test aside" | CONNECTED |
| tddux-red restore | tddux-green | "already prepared once" and "the skip budget is spent" phrases, both sides present (cross-skill phrase test in loop-text.test.ts) | CONNECTED |
| tddux-green, tddux-refactor, green-done.md | seam-order.md | `${CLAUDE_PLUGIN_ROOT}/references/seam-order.md` | CONNECTED |
| loop-table.ts | skill text | header comment and pins state the same budget; the text follows the table's edges | CONNECTED |

### Behavioral Spot-Checks

| Behavior | Command | Result | Status |
|----------|---------|--------|--------|
| Loop table ends on every path from both starts | `node .claude/skills/tddux-red-workspace/tools/loop-table/check-loop-table.ts` | LOOP-TABLE GREEN, 81 states, exit 0 | PASS |
| Routing gate | `node .claude/skills/tddux-red-workspace/tools/check-rgr-routing.ts` | RGR-ROUTING GREEN, exit 0 | PASS |
| Evasions | `node .claude/skills/tddux-red-workspace/tools/check-rgr-routing.evasions.ts` | 57 CAUGHT, 0 OPEN, 11 CEILING, 0 unexplained; final gate after restores exit 0; tree clean afterwards | PASS |
| Skill structure | `node tools/evals/check-skills.ts` | OK - 4 skills | PASS |
| Pins | `node --test` on loop-text (140), shipped-contract (62), loop-table (9), check-loop-table (27), handoffs (25), context-edits (10), handoff-entries, green-asks, parity-0-1-1, refactor check-hygiene (19) | every file `fail 0` | PASS |

### Probe Execution

Step 7c: no probes declared or conventional for this phase.

### Requirements Coverage

| Requirement | Source Plan | Status | Evidence |
|-------------|-------------|--------|----------|
| PREP-01 | 33-02, 33-03 | SATISFIED | truth 1 |
| PREP-02 | 33-01, 33-03 | SATISFIED | truths 2 and 5 |
| PREP-03 | 33-01, 33-03 | SATISFIED | truth 3 |
| PREP-04 | 33-02, 33-03 | SATISFIED | truth 4 |

No orphaned requirements. REQUIREMENTS.md still marks PREP-01..04 "Pending" in its traceability table; the
orchestrator updates that at phase close.

### Prohibitions (SPEC must-NOT)

| Prohibition | Tier | Disposition |
|-------------|------|-------------|
| tddux-green makes no structure-only edit, seam or collaborator in a green | test | Enforced at text level: done check 5 and step 4 pins (shipped-contract, loop-text) pass |
| tddux-green never skips, edits or deletes the failing test | test | Pinned ("Never skip, edit or delete the test to get past it") |
| No two tests set aside at once, no test skipped twice | test | Enforced by the loop-table state check from both starts plus seeded failures |
| No undo through git | test | check-skills no-git rule passes; it guards the instruction's presence, not run-time conduct (note below) |
| Preparatory entry adds no tidying or behaviour beyond the named preparation | judgment | Non-authoritative verifier reading: the text holds it (tddux-refactor :81-86, loop audit skipped per G5). Flagged: unverified-prohibition, human review recommended |

### Anti-Patterns Found

None. No TBD, FIXME, XXX, TODO or HACK on any line the phase added (`git diff 70014889~1 HEAD`, rg exit 1). No
planning ids, phase numbers or non-ASCII characters in the shipped files.

### Human Verification Required

### 1. Preparatory entry scope (judgment-tier prohibition)

**Test:** Read tddux-refactor SKILL.md lines 79-92.
**Expected:** Only the named refactorings are applied, with no other tidying and no behaviour change; the smell scan
and loop audit are skipped; a declined preparation writes `REFACTOR: none -- <why>`.
**Why human:** the SPEC marks this prohibition as judgment-tier; the instruction review's ruling and this reading are
Claude's, not Lars's.

### Notes (not gaps)

- **Behavioural evals of the route** are owed to Phase 36 (deferred item above). Phase 36's roadmap criteria do not yet
  name the route.
- **The git-undo guard is an instruction only** (33-03 review LB F1): the two new multi-file hand-undo paths rely on
  "Never undo through git" in prose, and README.md:105-107 says so. A PreToolUse hook was not added (skill-only plugin);
  for Lars's milestone review.
- **Routing-gate floor design** (33-02 review CQ 3): the floor counts hand-back sentences, so the three tddux-green
  hand-backs cannot merge into one sentence without lowering the floor; for the milestone review.
- **Mutation runs pending in CI** for the changed gate and loop-table code (GATE-04; mutation 100 is required at
  milestone end). Not run here, by Lars's targeted-runs rule; the orchestrator reads the CI result. CI's Evals check
  and Names check passed on 2b4aaed4.
- **Open questions left to Lars** (CONTEXT notes, unchanged): the nested set-aside (undo versus the oracle's 55/100
  second skip), the narrow meaning of "open" against the 99 Bottles open/closed flow, and counting a group as one
  set-aside.

### Gaps Summary

No gaps. Every roadmap criterion and SPEC requirement holds in the shipped text at HEAD, and the loop table, routing
gate, evasions and pins pass when run. The status is human_needed only because one SPEC prohibition is judgment-tier
and must not pass silently.

---

_Verified: 2026-12-14T23:45:32Z_
_Verifier: Claude (gsd-verifier)_

---
phase: 30-routing-gate-for-the-green-owner
verified: 2026-12-14T04:45:29Z
status: human_needed
score: 4/5 roadmap success criteria verified (SC4 mutation half pending CI); SPEC acceptance 10/11 (AC 9 pending CI)
covered_files:
  - ".claude/skills/tddux-red-workspace/package.json"
  - ".claude/skills/tddux-red-workspace/tools/check-rgr-routing.evasions.test.ts"
  - ".claude/skills/tddux-red-workspace/tools/check-rgr-routing.test.ts"
  - ".claude/skills/tddux-red-workspace/tools/check-rgr-routing.ts"
  - ".claude/skills/tddux-red-workspace/tools/evasions/attack-entries.test.ts"
  - ".claude/skills/tddux-red-workspace/tools/evasions/attack-entries.ts"
  - ".claude/skills/tddux-red-workspace/tools/evasions/run.test.ts"
  - ".claude/skills/tddux-red-workspace/tools/evasions/run.ts"
  - ".claude/skills/tddux-red-workspace/tools/evasions/shape.test.ts"
  - ".claude/skills/tddux-red-workspace/tools/evasions/shape.ts"
  - ".claude/skills/tddux-red-workspace/tools/evasions/surface-entries.test.ts"
  - ".claude/skills/tddux-red-workspace/tools/evasions/surface-entries.ts"
  - ".claude/skills/tddux-red-workspace/tools/evasions/targets.test.ts"
  - ".claude/skills/tddux-red-workspace/tools/evasions/targets.ts"
  - ".claude/skills/tddux-red-workspace/tools/lib/routing/regions.test.ts"
  - ".claude/skills/tddux-red-workspace/tools/lib/routing/regions.ts"
  - ".claude/skills/tddux-red-workspace/tools/routing-gate/ask-classes.test.ts"
  - ".claude/skills/tddux-red-workspace/tools/routing-gate/ask-classes.ts"
  - ".claude/skills/tddux-red-workspace/tools/routing-gate/bindings.test.ts"
  - ".claude/skills/tddux-red-workspace/tools/routing-gate/citations.test.ts"
  - ".claude/skills/tddux-red-workspace/tools/routing-gate/claims.test.ts"
  - ".claude/skills/tddux-red-workspace/tools/routing-gate/collisions.test.ts"
  - ".claude/skills/tddux-red-workspace/tools/routing-gate/collisions.ts"
  - ".claude/skills/tddux-red-workspace/tools/routing-gate/context-edits.test.ts"
  - ".claude/skills/tddux-red-workspace/tools/routing-gate/context.test.ts"
  - ".claude/skills/tddux-red-workspace/tools/routing-gate/context.ts"
  - ".claude/skills/tddux-red-workspace/tools/routing-gate/contradictions.test.ts"
  - ".claude/skills/tddux-red-workspace/tools/routing-gate/coverage.test.ts"
  - ".claude/skills/tddux-red-workspace/tools/routing-gate/coverage.ts"
  - ".claude/skills/tddux-red-workspace/tools/routing-gate/descriptions.test.ts"
  - ".claude/skills/tddux-red-workspace/tools/routing-gate/drift.test.ts"
  - ".claude/skills/tddux-red-workspace/tools/routing-gate/drift.ts"
  - ".claude/skills/tddux-red-workspace/tools/routing-gate/exhaustive.test.ts"
  - ".claude/skills/tddux-red-workspace/tools/routing-gate/floors.test.ts"
  - ".claude/skills/tddux-red-workspace/tools/routing-gate/floors.ts"
  - ".claude/skills/tddux-red-workspace/tools/routing-gate/handoffs.test.ts"
  - ".claude/skills/tddux-red-workspace/tools/routing-gate/handoffs.ts"
  - ".claude/skills/tddux-red-workspace/tools/routing-gate/intro.test.ts"
  - ".claude/skills/tddux-red-workspace/tools/routing-gate/mode-gates.test.ts"
  - ".claude/skills/tddux-red-workspace/tools/routing-gate/single-axis.test.ts"
  - ".claude/skills/tddux-red-workspace/tools/routing-gate/skill-list.test.ts"
  - ".claude/skills/tddux-red-workspace/tools/routing-gate/skill-list.ts"
  - ".claude/skills/tddux-red-workspace/tools/routing-gate/tie-break.test.ts"
  - ".claude/skills/tddux-refactor-workspace/tools/check-hygiene.test.ts"
  - ".claude/skills/tddux-refactor-workspace/tools/check-hygiene.ts"
  - ".github/workflows/evals-mutation.yml"
  - ".github/workflows/workspace-mutation.yml"
  - ".planning/phases/30-routing-gate-for-the-green-owner/30-01-PLAN.md"
  - ".planning/phases/30-routing-gate-for-the-green-owner/30-01-SUMMARY.md"
  - ".planning/phases/30-routing-gate-for-the-green-owner/30-02-PLAN.md"
  - ".planning/phases/30-routing-gate-for-the-green-owner/30-02-SUMMARY.md"
  - ".planning/phases/30-routing-gate-for-the-green-owner/30-03-PLAN.md"
  - ".planning/phases/30-routing-gate-for-the-green-owner/30-03-SUMMARY.md"
  - ".planning/phases/30-routing-gate-for-the-green-owner/30-04-PLAN.md"
  - ".planning/phases/30-routing-gate-for-the-green-owner/30-04-SUMMARY.md"
  - ".planning/phases/30-routing-gate-for-the-green-owner/30-05-PLAN.md"
  - ".planning/phases/30-routing-gate-for-the-green-owner/30-05-SUMMARY.md"
  - "tools/evals/check-skills.test.ts"
  - "tools/evals/check-skills.ts"
  - "tools/evals/guard-controls.test.ts"
  - "tools/evals/package.json"
  - "tools/evals/step-skills.test.ts"
  - "tools/evals/step-skills.ts"
covered_digest: "v4:sha256:ac5683e803f01ed0c338249f16b8c0b4b0e95439cff56a89e6fa3d5940333774"
behavior_unverified: 0
overrides_applied: 0
deferred:
  - truth: "GATE-03 / roadmap SC3 name the green owner tddux-green; the edge set is keyed on tddux-tpp today"
    addressed_in: "Phase 31"
    evidence: "Phase 31 SC2: 'Branch (b) of every router copy, the seam, the routing corpus and the hand-off tables name tddux-green ... and the routing gate passes on the new text'; SPEC Boundaries put the rename out of scope"
human_verification:
  - test: "Read the forced Workspace mutation run 49213976560 and Evals mutation run 49213976221 on fc89ddf7 when they finish"
    expected: "Every row reports mutation score 100 with break 100 for the changed gate files (step-skills.ts under Evals mutation; routing-gate/*.ts, lib/routing/regions.ts and evasions/*.ts under Workspace mutation); 99 on any row fails SPEC AC 9; Evals check and Names check conclude success on that commit"
    why_human: "CI runs were in_progress / queued at verification time (measured with gh run view); plan 30-05 makes closing them the orchestrator's step; Stryker is heavy-lock work and was not run locally"
  - test: "Judgment-tier prohibition 'MUST NOT loosen an existing gate rule or floor to make a new rule pass' -- confirm the verifier's non-authoritative reading"
    expected: "Lars agrees no 0.1.1 rule or floor was loosened (see Prohibitions table)"
    why_human: "unverified-prohibition -- human review recommended; judgment-tier items are never passed by the verifier alone"
  - test: "Decide whether the places where shipped behaviour is narrower than the SPEC acceptance text (findings N1-N6 below) are accepted for this phase"
    expected: "Each narrowing is accepted as recorded (ceiling entries, D-13 ledger, D-14, D-15) or sent to a gap-closure plan"
    why_human: "D-13 and the other narrowings are Claude's AFK choices, not Lars's rulings; the brief asks for them to be reported to Lars"
audit_acknowledged:
  milestone: v0.2.0
  at: 2026-12-20
  status: human_needed
---

# Phase 30: Routing gate for the green owner Verification Report

**Phase Goal:** The routing gate can see a renamed or removed step skill, a new ask class, a shared trigger token and
every hand-back edge, so routing text changed in later phases fails the gate when it drifts instead of passing
silently.
**Verified:** 2026-12-14T04:45:29Z (HEAD fc89ddf7)
**Status:** human_needed
**Re-verification:** No -- initial verification

## Goal Achievement

### Observable Truths (roadmap success criteria)

| # | Truth | Status | Evidence |
|---|-------|--------|----------|
| 1 | Routing text that names an unregistered ask class fails the gate (IR-13 reverse check), and two classes claiming the same trigger token fail the gate | VERIFIED (narrowed, see N1-N3) | `coverage.ts` `askCoverage` and `collisions.ts` `askClassCollisions` joined in `check-rgr-routing.ts` (lines 66-67). Evasion run: `[CAUGHT] COV1 -- ask-class coverage`, `COV2`, `CLS6`, `M16b`, `COL1 -- token collision -- beck-seam sentences`. Registry check (a): node:test 275 "a class token inside another class token is a collision", 277 "once per pair whatever the registry order", 278 "case-insensitive", 285 "a registry with a token inside another fails the registry row". Shipped tree: 8 coverage rows and 2 collision rows PASS. |
| 2 | Skill folders and `skillNames`, `doingSkills`, hygiene scan trees match both ways | VERIFIED | `tools/evals/step-skills.ts` (`skillFoldersIn`, `stepSkillExemptions` with tddux-coach and its reason, `skillListFindings`) imported by `skill-list.ts`, `check-skills.ts:325` and `check-hygiene.ts:96`. Evasions `DIR1` (extra folder) and `DIR2` (renamed folder) CAUGHT on `skill list -- skillNames`. node:test 477/478 (gate), 626/627 (doingSkills), 513/514 (hygiene), 654/655/657 (backstops). Hygiene scan now holds tddux-coach: `wide 200 / verbatim 197`, row `skill trees -- the scan list matches the skill folders` PASS. |
| 3 | Hand-offs read as a set of allowed edges, forward and hand-back, with the hand-back phrase read; an edge outside the set fails | VERIFIED (keyed on tddux-tpp, deferred rename; narrowed, see N4) | `handoffs.ts` `allowedEdges`: forward red->tpp, tpp->refactor, refactor->red; handback tpp->red, tpp->refactor; `nextSkill` gone. Phrase regexes for both kinds. Gate: `[PASS] hand-back -- tddux-tpp -- hands back to [tddux-red]`. Evasions `EDG1` (hand-back outside set), `EDG2` (forward to hand-back-only target), `M11d` CAUGHT. node:test 417, 429-435. |
| 4 | Each new gate rule has evasion fixtures recorded as caught, and Workspace mutation CI reports 100 for the changed gate code | PARTIAL: evasions VERIFIED; mutation PENDING (human/CI) | Evasion suite exit 0: `SUMMARY: EVASIONS GREEN -- 50 CAUGHT, 0 OPEN, 11 unclosable CEILING, 0 unexplained`; `--list`: `61 entries -- 50 caught, 0 open, 11 ceiling.` CI: Workspace mutation 49213976560 `in_progress`, Evals mutation 49213976221 `queued`, both on fc89ddf7 (= HEAD). Not failed; not yet measured. |
| 5 | The gate passes on shipped 0.1.1 text and no shipped text changes | VERIFIED | `check-rgr-routing.ts` exit 0, 229 PASS rows, 0 FAIL rows, `SUMMARY: RGR-ROUTING GREEN`. `git diff --quiet 06a5f9b6..HEAD -- plugins/tddux` exit 0, and from the spec commit's parent `181223dc^` exit 0; no uncommitted change under plugins/tddux. |

**Score:** 4/5 roadmap criteria verified; SC4's mutation half is pending CI (0 present-but-behavior-unverified).

### SPEC acceptance criteria

| # | Criterion | Status | Evidence |
|---|-----------|--------|----------|
| 1 | Seam sentence with an unregistered ask and a destination fails (evasion caught) | VERIFIED | COV1 CAUGHT |
| 2 | Two ask classes sharing a trigger token fail (evasion caught) | VERIFIED (narrowed, N3) | COL1 CAUGHT (seam-sentence check); registry check by node:test only |
| 3 | Folder missing from skillNames, doingSkills or hygiene trees fails | VERIFIED (N5) | DIR1; node:test 626, 513 |
| 4 | List entry with no folder fails | VERIFIED | DIR2; node:test 477, 627, 514 |
| 5 | Exemption list defined once, names tddux-coach with reason | VERIFIED | `stepSkillExemptions` in step-skills.ts; node:test 630, 649 |
| 6 | Hand-off or hand-back outside the edge set fails | VERIFIED | EDG1, EDG2, M11d |
| 7 | Shipped impasse hand-back read as allowed edge | VERIFIED | gate row `hand-back -- tddux-tpp -- hands back to [tddux-red]` PASS; handbackFloor tpp 1 |
| 8 | Every new rule's evasion entries reported caught | VERIFIED | 50 caught, 0 open, 0 unexplained |
| 9 | CI mutation for changed gate files reports 100 | PENDING (human/CI) | runs in progress |
| 10 | `git diff <base>..HEAD -- plugins/tddux` empty | VERIFIED | exit 0 |
| 11 | check-rgr-routing, check-skills, check-hygiene exit 0 | VERIFIED | all three exit 0 (measured) |

### Findings: shipped behaviour narrower than the SPEC acceptance text

None of these is a gap by itself; each is recorded so Lars sees it. All are Claude's choices in an AFK run.

- **N1 (D-13, R1).** SPEC R1 says every destination-affirming sentence belongs to a registered class. The gate exempts
  9 measured role sentences through `roleSentences` in `ask-classes.ts` (red-narrative 2, refactor-narrative 2,
  tpp-narrative 2, laws-classify 3). Mitigation: an entry that no longer matches fails as STALE (COV2 caught; node:test
  325, 337). Shipped text unchanged.
- **N2 (R1 scope).** Coverage reads only the parsed branches of the 8 surfaces `omits` names plus `beck-seam`, not
  "every sentence in a routing surface". Recorded ceilings: M16 (OPEN-5, catch-all wording), M16c (slug-naming
  catch-all in item 1's lead-in), M16d (catch-all appended to step 2), CLS6b (catch-all that holds a class token and
  names that class's owner passes).
- **N3 (R2, D-14).** The sentence collision check (b) reads `beck-seam` sentences only, not sentences on every surface
  owned by another class, and cannot fire for a one-token class (COL2 ceiling). The registry check (a) has no evasion
  entry because the registry is gate code, not shipped text; it is proved by node:test fixtures.
- **N4 (R4, D-08/D-09).** The impasse and superseded-expectation hand-backs share one `tddux-tpp -> tddux-red` edge;
  the reason is not read. Only the shapes "hand(s) back to" / "hands it back to" are read; other hand-back wordings
  are not (node:test 421 pins this), and unlike the forward shape (M11c) there is no ceiling evasion entry recording
  that limit.
- **N5 (R3 AC 3, D-15).** "An evasion fixture that adds a step-skill folder fails" holds as an evasion entry for
  `skillNames` only (DIR1, DIR2); `doingSkills` and the hygiene list are proved by node:test temporary-tree fixtures,
  because the evasion suite runs only the routing gate.
- **N6 (check-skills).** The `doingSkills` comparison runs only in a full `check-skills.ts` run; a run filtered to
  named skills skips it (planned, plan 30-02 truth 1).

### Deferred Items

| # | Item | Addressed In | Evidence |
|---|------|-------------|----------|
| 1 | Edge set and lists name tddux-green instead of tddux-tpp | Phase 31 | Phase 31 SC1/SC2; SPEC out of scope "Renaming tddux-tpp ... Phase 31 (the both-ways check forces it there)" |

### Required Artifacts

| Artifact | Expected | Status | Details |
|----------|----------|--------|---------|
| `tools/evals/step-skills.ts` | folder reader, exemption map, both-ways comparison | VERIFIED | node: builtins only; 45 lines; imported by 3 checkers |
| `routing-gate/skill-list.ts` | skillNames row | VERIFIED | joined in runGate |
| `routing-gate/context.ts` | `GateInputs.skillFolders` read in readContext | VERIFIED | `skillFoldersIn(repoRoot)` line 141 |
| `tools/evals/check-skills.ts` | doingSkills comparison, exported coachSkill | VERIFIED | line 325; line 36 |
| `tddux-refactor-workspace/tools/check-hygiene.ts` | `hygieneSkillTrees` with coach, both-ways row, floor 200/197 | VERIFIED | lines 27, 29, 96 |
| `routing-gate/handoffs.ts` | `allowedEdges`, `handbackFloor`, `handBacksIn`, rows | VERIFIED | forward floor unchanged {1,0,0} vs 06a5f9b6 |
| `routing-gate/coverage.ts` | reverse coverage check and ledger | VERIFIED (relocated) | `verify.artifacts` flags "Missing pattern: export const roleSentences": the W3 S2 review fix moved `roleSentences` to `ask-classes.ts`, which coverage.ts imports; intent met |
| `routing-gate/collisions.ts` | registry and seam collision checks | VERIFIED | `tokenCollisions`, `sentenceCollisions` |
| `evasions/shape.ts`, `run.ts`, `attack-entries.ts`, `surface-entries.ts` | folder-operation kind, 8 entries | VERIFIED | DIR1/DIR2 in attack-entries.ts; COV/COL/EDG in surface-entries.ts (500-line limit, 30-05 deviation 1) |

### Key Link Verification

| From | To | Via | Status | Details |
|------|----|----|--------|---------|
| context.ts | step-skills.ts | `skillFoldersIn(repoRoot)` | CONNECTED | |
| check-rgr-routing.ts | skill-list.ts, handoffs.ts, coverage.ts, collisions.ts | runGate spreads | CONNECTED | lines 56-67 |
| check-skills.ts / check-hygiene.ts | step-skills.ts | `skillFoldersIn(repo)` / `(repoRoot)` | CONNECTED | |
| coverage.ts | drift registry | `omits.keys()` | CONNECTED (relocated) | tool reports pattern missing; now `classSurfaces = [...omits.keys(), sourceSurface]` in ask-classes.ts, imported by coverage.ts (W3 S2) |
| guard-controls.test.ts / check-hygiene.test.ts | step-skills.ts | staged copies | CONNECTED | their tests pass |
| attack-entries.ts | skill-list.ts | DIR1/DIR2 expect label | CONNECTED | both CAUGHT on that label |

### Behavioral Spot-Checks

| Behavior | Command | Result | Status |
|----------|---------|--------|--------|
| Gate green on shipped text | `node .claude/skills/tddux-red-workspace/tools/check-rgr-routing.ts` | exit 0; 229 PASS, 0 FAIL | PASS |
| Evasion suite | `node .../check-rgr-routing.evasions.ts` (and `--list`) | exit 0; 50 caught, 0 open, 11 ceiling, 61 entries | PASS |
| doingSkills check | `node tools/evals/check-skills.ts` | exit 0; `OK - 4 skills, 9 example lines, 6 grader definitions` | PASS |
| Hygiene | `node .claude/skills/tddux-refactor-workspace/tools/check-hygiene.ts` | exit 0; `hygiene GREEN`, 200/197 | PASS |
| Targeted tests | `node --test` over routing-gate, lib/routing, evasions, check-rgr-routing(.evasions).test, workspace-layout, step-skills, check-skills, guard-controls, check-hygiene tests | tests 659, pass 659, fail 0 | PASS |
| Shipped text unchanged | `git diff --quiet 06a5f9b6..HEAD -- plugins/tddux` | exit 0 | PASS |
| No early tddux-green | `rg -c tddux-green` over surfaces.ts, step-skills.ts, check-skills.ts, check-hygiene.ts, handoffs.ts | exit 1 (no match) | PASS |
| Commit identities | unique author/committer emails over `181223dc^..HEAD` | only the approved public address | PASS |

Not run (heavy-lock work, per brief): Stryker, `claude`, the full tools/evals `npm run check`.

### Probe Execution

Step 7c: no `probe-*.sh` declared or present for this phase; the evasion suite is the gate's own probe and was run above.

### Requirements Coverage

| Requirement | Source Plan | Description | Status | Evidence |
|-------------|-------------|-------------|--------|----------|
| GATE-01 | 30-04 | Unregistered ask class fails; token collision fails | SATISFIED (narrowed N1-N3) | SC1 |
| GATE-02 | 30-01, 30-02 | Three lists checked both ways against folders | SATISFIED | SC2 |
| GATE-03 | 30-03 | Allowed-edge set with hand-backs, hand-back phrase read | SATISFIED (keyed on tddux-tpp until Phase 31; N4) | SC3 |
| GATE-04 | 30-05 | Evasion fixtures and mutation 100 in CI | NEEDS HUMAN (CI pending) | evasions verified; mutation runs in progress |

No orphaned requirements: REQUIREMENTS.md maps exactly GATE-01..04 to Phase 30, and every one is claimed by a plan.

### Prohibitions

| Prohibition | Tier | Status | Evidence |
|-------------|------|--------|----------|
| MUST NOT change any file under plugins/tddux/ | test | VERIFIED | git diff exit 0 |
| MUST NOT hard-code tddux-green ahead of the rename | test | VERIFIED | rg exit 1; DIR2 caught |
| MUST NOT resolve a token collision by editing shipped text | test | VERIFIED | R6 diff empty; collision rows PASS with the registry unchanged |
| MUST NOT loosen an existing gate rule or floor | judgment | FLAGGED -- non-authoritative pass, human review recommended | `handoffFloor` {1,0,0} and the forward edges equal 0.1.1's `nextSkill`; forward phrase only widened to read a slug in backticks/asterisks (reads more); `scopeFloor` rose 199/196 -> 200/197; the role ledger exempts sentences from a new rule only; 4 next-line Stryker disables are the existing ceiling-claim pattern |

### Anti-Patterns Found

| File | Line | Pattern | Severity | Impact |
|------|------|---------|----------|--------|
| (phase diff) | - | TBD/FIXME/XXX/TODO/HACK | none found | - |
| evasions/*-entries.ts | 4 places | `Stryker disable next-line StringLiteral` | Info | existing ceiling-claim pattern, reason given on each line |

### Human Verification Required

1. **CI mutation at 100** -- read runs 49213976560 (Workspace mutation) and 49213976221 (Evals mutation) on fc89ddf7.
   Expected: score 100, break 100 on every row; Evals check and Names check succeed.
2. **Judgment prohibition** -- confirm no 0.1.1 rule or floor was loosened (table above).
3. **Narrowings N1-N6** -- accept as recorded or route to gap closure. N1 is the D-13 role-sentence ledger.

### Gaps Summary

No failed truth, missing artifact or broken link. The four new gate rules exist, are connected into the gate and the
two other checkers, behave as specified under their named tests and evasion entries, and the gate stays green on the
unchanged 0.1.1 text. The phase cannot be marked passed yet because the CI mutation runs that SPEC AC 9 and GATE-04
depend on had not finished, and because the judgment-tier prohibition and the six narrowings need Lars's reading.

---

_Verified: 2026-12-14T04:45:29Z_
_Verifier: Claude (gsd-verifier)_

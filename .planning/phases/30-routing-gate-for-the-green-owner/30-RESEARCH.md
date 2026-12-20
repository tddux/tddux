# Phase 30: Routing gate for the green owner - Research

**Researched:** 2026-12-14
**Domain:** Repository tooling: the offline routing gate (`check-rgr-routing.ts`), its evasion suite, two list checkers
(`check-skills.ts`, `check-hygiene.ts`) and their mutation CI rows. Erasable TypeScript on Node.js type stripping.
**Confidence:** HIGH (every number below was measured on the shipped tree at `17500e3b` this session)

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions

`30-SPEC.md` R1-R6 are locked: R1 IR-13 reverse check, R2 token collisions, R3 skill lists match folders both ways,
R4 allowed-edge set and hand-back phrase, R5 evasions and mutation 100, R6 no shipped text change. Its Acceptance
Criteria, Edge Coverage backstops and Prohibitions carry into the plans' `must_haves`.

#### Where the step-skill set comes from

- **D-01:** One module in `tools/evals` (new `step-skills.ts`) reads the folders under `plugins/tddux/skills/` that hold
  a `SKILL.md` and exports them with one exemption map (`tddux-coach` -> "explains TDD and routes nowhere; held to
  ASCII by check-skills"). The routing workspace and `check-hygiene.ts` import it, as `check-hygiene.ts` already
  imports `tools/evals/is-main.ts`. [auto] Trade-off: a module per workspace would repeat the exemption; one module is
  the one truth (`lars-principle-one-truth-fail-loud`).
- **D-02:** The three lists stay literal (`skillNames` is `as const` and keys typed records such as `nextSkill`); each
  gets a check that compares its set with the folder set minus exemptions and fails both ways. Deriving the lists at
  run time would lose those key types. [auto]
- **D-03:** The hygiene scan's exemption is decided per list: `tddux-coach` stays out of the routing and doing lists;
  whether the hygiene scan covers `tddux-coach` is measured at execution (research says check-skills holds it to ASCII
  only). If adding it to the hygiene scan passes on the shipped text, it joins the scan (a stronger check, nothing
  loosened); if it fails, the exemption names the reason and the gap goes to Deferred. [auto]

#### IR-13 reverse check

- **D-04:** Reuse the gate's own readers: `sentenceChunks` over each surface and `destinationsIn` to find sentences
  that affirm a destination; a sentence passes when `covers` finds at least one registered class's tokens in it. The
  rule runs over every surface `omits` names plus the seam (`beck-seam`). [auto]
- **D-05:** The FAIL row names the surface and the first words of each uncovered sentence, so a reader finds it
  without a line number. [auto]

#### Token collisions

- **D-06:** Two checks, both case-insensitive over whitespace-flattened text: (a) no class's token is a substring of
  another class's token; (b) no class's token appears inside a seam sentence covered only by a different class. A
  word-boundary match is not used, because IR-01's collision ("structure" in "restructure") is a substring hit. [auto]
- **D-07:** If the shipped registry collides, the fix is a longer or different token in `askClasses`, never shipped
  text (SPEC prohibition). [auto]

#### Edges and hand-backs

- **D-08:** Replace `nextSkill` with a readonly list of edges `{ from, to, kind }`, `kind` in `forward | handback`,
  keyed on today's `skillNames` (the green owner is `tddux-tpp` until Phase 31). Allowed: forward red -> tpp,
  tpp -> refactor, refactor -> red; handback tpp -> red (impasse, shipped), tpp -> refactor (preparation), tpp -> red
  (superseded expectation). Two handback reasons on one pair are one edge; the reason is not read from the text. [auto]
- **D-09:** The hand-back phrase shape the gate reads is "hand(s) (it) back to <slug>", matching the shipped "hand back
  to tddux-red" (`tddux-tpp` SKILL.md line 208). The forward shape stays as it is. [auto]
- **D-10:** `handoffFloor` stays; a `handbackFloor` is added from the shipped text measured at execution (expected:
  tpp 1, the others 0). Fewer fails; more is fine. [auto]

#### Tests, evasions, mutation

- **D-11:** Each rule is built test-first through the tddux loop (working-copy skills, since the plugin is disabled
  in this repo), one test per cycle with a cycle log under the phase folder. [auto]
- **D-12:** Evasion entries go in the existing `tools/evasions/` modules, one per failure mode in the SPEC's
  Acceptance lines. Mutation: the workspace config already mutates `tools/routing-gate/*.ts` and `tools/lib/**`; the
  new `tools/evals/step-skills.ts` falls under the Evals mutation config. Full runs go to CI (push the branch);
  a targeted local run only under the heavy lock. [auto]

### Claude's Discretion

Module and function names, the exact FAIL row wording, and test layout follow the surrounding code.

### Deferred Ideas (OUT OF SCOPE)

- Reading the hand-back reason (impasse vs preparation vs superseded expectation) from text: not needed while one
  edge per pair suffices; revisit if Phase 31.1's state table needs it.
</user_constraints>

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| GATE-01 | The ask-class registry fails on an unregistered ask class in routing text (IR-13 reverse check), and a token-collision check fails when two skills claim the same trigger token | Findings 1-3: R1 is 0 uncovered on the seam and the three step-1 procedures but 9 on the narratives and `laws-classify` (needs a declared role-sentence list or a narrower scope); D-06 (a) and (b) both measure 0 on today's registry and all 8 router surfaces; candidate evasion edits measured to evade today's gate |
| GATE-02 | `skillNames`, `doingSkills` and the hygiene scan trees are checked both ways against the folders under `plugins/tddux/skills/` | Findings 4-5: 4 folders with `SKILL.md`; coach passes all three hygiene axes (D-03 -> coach joins the hygiene scan); the routing gate cannot import `check-skills.ts` (zod chain), so each list is checked where it lives; the evasion suite cannot add or rename a folder today |
| GATE-03 | The one-forward-hand-off table becomes a set of allowed edges, and the gate reads the hand-back phrase | Finding 6: forward floors red 1 / tpp 0 / refactor 0; hand-back floors red 0 / tpp 1 / refactor 0 with the D-09 regex; the "hand off to <slug>" routing phrases must stay unread |
| GATE-04 | Every new gate rule has evasion fixtures and scores mutation 100 in CI | Findings 7-8: evasion entry registration (three tables), mutation rows, CI path filters, and the staged-copy tests that must learn the new import |
</phase_requirements>

## Project Constraints (from CLAUDE.md / AGENTS.md)

- Public repo: the only email address in any committed file, message or identity is the approved public gmail;
  detection by allowlist-inversion, never a forbidden needle. [CITED: AGENTS.md]
- ASCII only in committed artifacts. [CITED: CLAUDE.md Constraints]
- Erasable TypeScript run by Node.js type stripping, a `.test.ts` beside every source; no `as` except `as const`, no
  `!`, no `any`. [CITED: 30-SPEC.md Constraints; user CLAUDE.md Scripting preferences]
- JS/TS style: blank line around control flow and returns, braces on every body, lowerCamelCase `const`s, names that
  say what the code does (no catch-all utility names). [CITED: user CLAUDE.md]
- Mutation testing uses the pinned `@muirjs/*` runner; full runs in CI; local targeted runs only under the
  `/lars-shared-machine` heavy lock; the full `tools/evals` `npm run check` is heavy-lock work. [CITED: 30-SPEC.md; MEMORY]
- Every executed phase gets `/gsd-code-review`; a gate-rule change is reviewed by the `thermos-claude` reviewer pair;
  agent/skill instruction edits need agent review (none expected here). [CITED: AGENTS.md; 30-SPEC.md]
- Comments in workspace sources carry no planning ids: `workspace-layout.test.ts` fails on
  `/OPEN-\d|\b[A-Z]{1,6}-\d{2}[a-z]?\b|\bPhase \d|.../` in a comment, so `IR-13`, `GATE-01`, `D-06` and "Phase 31"
  must not appear in source comments. [VERIFIED: .claude/skills/tddux-red-workspace/tools/workspace-layout.test.ts:39 (read via shell), same regex at tddux-refactor-workspace/tools/workspace-layout.test.ts:33 (rg)]
- Split-checker files stay under 500 lines; `attack-entries.ts` is at 384 lines today. [VERIFIED: wc -l]
- GSD workflow enforcement: edits only inside a GSD command. [CITED: CLAUDE.md]

## Summary

The gate is GREEN on the shipped tree today: `node .claude/skills/tddux-red-workspace/tools/check-rgr-routing.ts`
from the repository root exits 0 with 215 PASS rows, 0 FAIL rows and `SUMMARY: RGR-ROUTING GREEN -- 13 corpus cases
... 11 surfaces ...` [VERIFIED: run this session, Node 26.13.0]. `check-hygiene.ts` exits 0 (wide 199 / verbatim 196)
and `node tools/evals/check-skills.ts` exits 0 (`4 skills, 9 example lines, 6 grader definitions`). The evasion
suite lists 47 entries: 40 caught, 0 open, 7 ceiling.

Three measured facts change the plan. First, R1 as D-04 scopes it does NOT pass on the shipped text: the seam and the
three step-1 procedures have 0 uncovered destination-affirming sentences, but the three narratives and
`laws-classify` have 9 role sentences ("The red step (...) is tddux-red.") that no ask class covers. The SPEC requires
the shipped text to pass, so the rule needs a declared, measured list of role sentences per surface (the `omits`
precedent) with a stale-entry check, or a narrower scope. Second, the evasion suite can only replace text in one
existing file under the copy root, so R3's "add a folder" and "rename a folder" fixtures need a new mutation kind for
the routing gate, and `doingSkills` and the hygiene list (checked outside the routing gate) get node:test fixtures
over temporary trees instead. Third, importing `tools/evals/step-skills.ts` from the gate and from
`check-hygiene.ts` breaks two staged-copy tests (`guard-controls.test.ts`, `check-hygiene.test.ts`) and needs one
mutation-row edit (`seen` of Evals shard i) and one CI path-filter line, or CI goes red or silently skips.

Token collisions (D-06) measure 0 on today's registry under both (a) and (b), on all 8 router surfaces, so no registry
token changes (D-07 not triggered). Hand-off floors measure exactly as D-10 expected. Coach passes all three hygiene
axes, so under D-03 it joins the hygiene scan.

**Primary recommendation:** Build R1/R2 as new rows beside `askClassDrift` reading `parsedOf` branches (never the raw
section), with a measured role-sentence ledger for R1; replace `nextSkill` with an edge list read by two regexes that
both require a slug; put the shared folder reader and exemption map in a node-builtins-only `tools/evals/step-skills.ts`;
extend the evasion suite with a folder-operation entry kind for R3; update the two staged-copy tests, the Evals
shard-i `seen` list, and the Workspace mutation path filter in the same unit that adds the import.

## Architectural Responsibility Map

| Capability | Primary Tier | Secondary Tier | Rationale |
|------------|-------------|----------------|-----------|
| Step-skill folder set + exemption map | `tools/evals/step-skills.ts` (shared tooling module) | -- | D-01; imported by two workspaces and `check-skills.ts`; must import only `node:` builtins (workspace CI installs no `tools/evals` deps) |
| `skillNames` vs folders check | Routing gate (`tools/routing-gate/`) | `GateContext` (folder list read in `readContext`) | `skillNames` lives in the gate's lib; reading folders in `readContext` keeps rules pure and honours `RGR_ROUTING_ROOT` |
| `doingSkills` vs folders check | `tools/evals/check-skills.ts` | -- | `doingSkills` is module-private there and the module imports zod; the gate cannot import it |
| Hygiene tree list vs folders check | `check-hygiene.ts` (refactor workspace) | -- | The list is inline in `checkHygiene`; lift it to a named const and compare there |
| IR-13 reverse check, token collisions | Routing gate (beside `drift.ts`) | `lib/routing` readers | Reuses `parsedOf`, `sentenceChunks`, `destinationsIn`, `covers` |
| Edge set and hand-back reading | Routing gate (`handoffs.ts`) | -- | Replaces `nextSkill`; keeps `handoffFloor` |
| Evasion fixtures | `tools/evasions/*-entries.ts` + runner | node:test fixtures for the two non-gate checkers | The suite runs only the routing gate |
| Mutation 100 | Workspace mutation CI (gate, evasions shards); Evals mutation CI (shard i); refactor workspace rest row | -- | Rows already match the folders; one `seen` list and one path filter change |

## Standard Stack

No new dependency. Everything uses what the repository pins.

| Library | Version | Purpose | Source |
|---------|---------|---------|--------|
| Node.js | local v26.13.0; CI 24; engines `^22.18.0 \|\| ^24.11.0 \|\| ^26.13.0` | Type stripping runtime | [VERIFIED: `node --version`; workspace package.json] |
| `node:test` / `node:assert/strict` | built in | Unit tests (workspace) | [VERIFIED: existing tests] |
| `@muirjs/madrox-node-test` `muirTestEach` | 0.0.2 | Table tests in `tools/evals` | [VERIFIED: tools/evals/package.json devDependencies] |
| `@stryker-mutator/core` + `@muirjs/siryn-node-test` | 10.1.1 / 0.0.2 | Mutation runner (pinned) | [VERIFIED: both package.json files] |
| TypeScript | 6.0.3 | `tsc -p tsconfig.tools.json` type gate | [VERIFIED: workspace package.json] |

**Installation:** none.

## Package Legitimacy Audit

No package is installed in this phase. **Packages removed:** none. **Packages flagged:** none.

## Measured Findings (the planner's facts)

### Finding 0: The gate on the shipped tree today

- Command (repo root): `node .claude/skills/tddux-red-workspace/tools/check-rgr-routing.ts` -> exit 0, 215 `[PASS]`
  rows, 0 `[FAIL]`. [VERIFIED: run this session]
- The rows this phase touches:
  - `[PASS] [cls-01] forward handoff -- tddux-red -- hands forward to [tddux-tpp]`
  - `[PASS] [cls-01] forward handoff -- tddux-tpp -- no forward handoff carried today (floor 0), so nothing to hold`
  - `[PASS] [cls-01] forward handoff -- tddux-refactor -- no forward handoff carried today (floor 0), so nothing to hold`
  - Seven `[cls-05] ask-class drift -- <copy> matches beck-seam` rows and
    `[PASS] [cls-05] ask-class registry -- beck-seam carries every registered class -- 19 classes`.
- Header: `surfaces: 11 (8 router, 3 mode-gate)`, `corpus: 13 cases`.
- Exit-code contract: 0 all pass, 1 any FAIL, 2 corpus unreadable. [VERIFIED: check-rgr-routing.ts:12]
- The registry (19 classes) [VERIFIED: routing-gate/drift.ts:22-42], verbatim tokens:
  `"test comes next"`, `"what a test should assert"`, `"how to name it"`, `"good test"`, `"code that already works"`,
  `"make a failing test pass"`, `"add a new behavior"`, `"change what working code does"`,
  `"improve structure or readability without changing behavior"`, `"clean up this function"`, `"tidy this test file"`,
  `"de-duplicate this module"`, `"just finished making a test pass"`, `"happens to live in a test file"`,
  `"no tests"`, `"whether it reads well as a test"`, `"already writes its tests"`,
  shape: `["how to structure", "arrange-act-assert", "the test being written"]`, `"fail for the right reason"`.
  Only `shape` has more than one token.
- `omits` keys [VERIFIED: drift.ts:50-58]: `"red-step1"`, `"tpp-step1"`, `"refactor-step1"`, `"red-narrative"`,
  `"refactor-narrative"`, `"tpp-narrative"`, `"laws-classify"`; `sourceSurface = "beck-seam"` (drift.ts:44).

### Finding 1: R1 (IR-13 reverse check) on today's surfaces -- 9 uncovered sentences, all role statements

Method: for each surface in `[...omits.keys(), "beck-seam"]`, take `parsedOf(context, surface).branches`, split each
`conditionText` with `sentenceChunks`, keep sentences where `destinationsIn` is non-empty, and fail those no registered
class `covers` (exactly D-04, reading parsed branches as `classOwner` does). [VERIFIED: probe run this session]

| Surface | Sentences | Destination-affirming | Uncovered |
|---------|-----------|-----------------------|-----------|
| red-step1 | 8 | 4 | 0 |
| tpp-step1 | 8 | 4 | 0 |
| refactor-step1 | 8 | 4 | 0 |
| beck-seam | 7 | 6 | 0 |
| red-narrative | 7 | 6 | 2 |
| refactor-narrative | 7 | 6 | 2 |
| tpp-narrative | 7 | 6 | 2 |
| laws-classify | 9 | 8 | 3 |

The 9 uncovered sentences (first words, as D-05 would print them):

| Surface | Branch | Destinations | First words |
|---------|--------|--------------|-------------|
| red-narrative | s1 | tddux-red | "The red step (choose and write the next failing test) is tddux-red." |
| red-narrative | s2 | tddux-tpp | "Making that failing test pass by changing behavior is the green / transformation step (tddux-tpp)." |
| refactor-narrative | s1 | tddux-refactor | "tddux-refactor owns the refactor step: improving the structure or readability..." |
| refactor-narrative | s2 | tddux-tpp>tddux-red | "Its two siblings own the neighboring steps -- tddux-tpp the green / transformation step..." |
| tpp-narrative | s1 | tddux-tpp | "tddux-tpp does the green / transformation step: turning a failing (red) test green..." |
| tpp-narrative | s3 | tddux-red | "Deciding and writing the next failing (red) test is the red step (tddux-red)." |
| laws-classify | s12 | tddux-tpp | "- Law 3 -- the tddux-tpp handoff: write only as much production code..." |
| laws-classify | s13 | tddux-tpp | "That is the green step, and it is tddux-tpp's job, not this skill's." |
| laws-classify | s14 | tddux-red>tddux-tpp | "tddux-red confirms the red bar fails for the right reason and hands the failing test forward; ..." |

None of them is an ask; each states what a step or skill is. None matches `bindingRe` either (the parenthetical or the
word order breaks the binding shape) [VERIFIED: bindings.ts:35 read; probe], so the step-binding rule cannot stand in.

**Consequence:** R1 with D-04's scope fails the shipped tree (SPEC R1/R6 require a pass). Resolution options:

| Option | Shipped tree | Catches a new ask in a narrative | Cost | Recommendation |
|--------|-------------|----------------------------------|------|----------------|
| A. Declared role-sentence ledger: `ReadonlyMap<surfaceId, readonly string[]>` of sentence prefixes measured on the shipped text (9 entries over 4 surfaces); a sentence is exempt only when it starts with a listed prefix; a listed prefix that matches no sentence is a FAIL ("stale role sentence") | passes | yes | ~30 lines + tests; Phases 31+ must edit prefixes that the rename touches (e.g. "tddux-tpp does the green...") | **Use this.** Same pattern as `omits`; keeps D-04's scope and SPEC's "per surface"; fail-loud both ways |
| B. Scope R1 to `beck-seam` + the three step-1 surfaces | passes | no (narratives and laws-classify unguarded) | smallest | Only if Lars prefers a smaller rule; record the narrowing as a deferred gap |
| C. Exempt sentences that mention "step" | passes | no -- every seam ask sentence also says "is the X step", so it would exempt the sentences R1 exists to catch | -- | Reject |

This changes D-04's literal reading (all `omits` surfaces must pass with no exemption), so it is a planning decision to
record; it is a tooling choice, reversible, and changes no shipped text.

**Pitfall measured:** reading the raw section text (`sectionBody` -> `sentenceChunks`) instead of parsed branches adds
uncovered sentences from later numbered items of each Decision procedure (e.g. "6. Hand off forward to tddux-tpp",
the impasse hand-back): red-step1 5, tpp-step1 4, refactor-step1 2 (narratives and laws-classify unchanged, seam 0).
[VERIFIED: probe] Read `parsedOf` branches only.

### Finding 2: R2 (token collisions) on today's registry -- 0 collisions

- (a) token-in-token across classes, case-insensitive substring: **0 pairs** over all 19 classes. [VERIFIED: probe]
  The SPEC background's "make a failing test pass" / "just finished making a test pass" pair shares the words "test
  pass" but neither token is a substring of the other, so (a) correctly does not flag it.
- (b) D-06 literal ("a class's token appears inside a sentence covered only by a different class"): **0 hits** on all
  8 router surfaces. [VERIFIED: probe]
- Overlap variant (an occurrence of one class's token overlaps an occurrence of another class's token in the same
  sentence): **0 hits** on all 8 router surfaces. [VERIFIED: probe]
- D-07 is not triggered: no registry token change is needed.

**Limit of (b) as locked:** `covers` requires every token of a class, so for a single-token class (18 of 19), the token
being present means that class covers the sentence -- (b) can then never fire. (b) only fires for a partial hit of
the multi-token `shape` class (e.g. "how to structure" inside a refactor sentence -- the IR-01 shape). Options: keep
(b) as locked and record a `ceiling` evasion entry for the single-token case, or add the overlap variant as a third
check (measured 0 today). Recommendation: keep (b) as locked; add the overlap variant only if the reviewer pair asks;
record the single-token limit honestly in the row comment or as a ceiling entry. [ASSUMED: that this limit is
acceptable to Lars -- see Assumptions A2]

**Registry-only (a) cannot be reached by an evasion entry**: the suite mutates files under the copy root, but the
registry is gate code run from the tracked tools folder (`run.ts:11`, `spawnGate` passes only `RGR_ROUTING_ROOT`)
[VERIFIED: evasions/run.ts:11,36-49]. So (a) gets its failure fixture as a unit test over a fixture registry (pass the
classes as a parameter, as `registryProblems(classes, omissions)` already does), and the evasion-suite entry for R2
is a text edit that trips (b).

### Finding 3: Candidate evasion edits, measured against today's gate (in memory, no file written)

Each edit was applied in memory to the real context and the real `runGate` was run. [VERIFIED: probe]

| Candidate | File | Anchor (one physical line) -> replacement | Landed | Today's gate |
|-----------|------|------------------------------------------|--------|-------------|
| R1 new ask with a destination | `plugins/tddux/references/red-green-refactor.md` | `step, and that step is tddux-red. Anything outside those` -> insert `An ask to rename a variable belongs to tddux-refactor. ` before `Anything` | yes | GREEN (evades) |
| R2 (b) partial multi-token hit | same | `clean up this function, tidy this test file, de-duplicate this module -- or saying` -> insert `decide how to structure this module, ` after `clean up this function, ` | yes | GREEN (evades) |
| R2 overlap (only if adopted) | same | `branch that fits. An ask about which test comes next -- ...` -> `which good test comes next` | yes | GREEN (evades) |
| R4 hand-back outside the set | `plugins/tddux/skills/tddux-tpp/SKILL.md` | `(a) inside tddux-red's loop, hand back to tddux-red, which sets the hard test aside` -> `hand back to tddux-tpp` (self edge) | yes | GREEN (evades) |
| R4 forward outside the set | `plugins/tddux/skills/tddux-refactor/SKILL.md` | add `Then it hands forward to tddux-tpp.` before `## Decision procedure` | yes | already FAIL: `[cls-01] forward handoff -- tddux-refactor -- hands forward to [tddux-tpp]; expected only tddux-red` |

So the R1, R2 and R4-hand-back fixtures are real evasions that only the new rules can catch. The forward-outside
case is already caught (and M11 already records a red -> refactor forward flip); a new forward entry on a
different skill is still worth adding so the edge set, not `nextSkill`, is what catches it.

### Finding 4: Skill folders and the three lists (R3)

- Folders holding `SKILL.md`: `tddux-coach`, `tddux-red`, `tddux-refactor`, `tddux-tpp`. [VERIFIED: `ls plugins/tddux/skills/*/SKILL.md`]
- `skillNames` [VERIFIED: lib/routing/surfaces.ts:5]: `export const skillNames = ["tddux-red", "tddux-tpp", "tddux-refactor"] as const;`
  Its test pins the literal (surfaces.test.ts:12). Folders minus `tddux-coach` == the list today: passes.
- `doingSkills` [VERIFIED: tools/evals/check-skills.ts:72-76], module-private:
  `{ skill: 'tddux-red', kind: 'red', prefix: 'RED: ', next: 'tddux-tpp' }`,
  `{ skill: 'tddux-tpp', kind: 'green', prefix: 'GREEN: ', next: 'tddux-refactor' }`,
  `{ skill: 'tddux-refactor', kind: 'refactor', prefix: 'REFACTOR: ', next: 'tddux-red' }`. Passes minus coach.
  `coachSkill = 'tddux-coach'` (check-skills.ts:34) is a second name for the exemption; the new module should become
  its source, or a test should tie the two.
- Hygiene trees [VERIFIED: check-hygiene.ts:58]: `['tddux-refactor', 'tddux-tpp', 'tddux-red']`, inline in
  `checkHygiene`; lift to an exported const to compare it.
- **The routing gate cannot import `check-skills.ts`:** it imports `cases.ts`, `grade.ts`, `check-cases.ts` and
  `guards.ts`, which import `zod` [VERIFIED: rg of imports], and the Workspace CI job installs only the workspace's
  own dependencies (`npm ci --prefix ".claude/skills/$WORKSPACE"`). So each list is checked in its own checker;
  `step-skills.ts` must import only `node:` builtins (as `is-main.ts` does).
- Where to put each check without breaking existing tests:
  - Gate: read the folders in `readContext` (from `repoRoot`, so `RGR_ROUTING_ROOT` copies work) and carry them on
    `GateInputs`. 17 test/source files call `buildContext(...)` [VERIFIED: rg -c]; a new required field breaks all of
    them under `tsc`. Make it optional with a fail-closed default only if a missing list reads as FAIL, otherwise
    update every call site in one unit.
  - `check-skills.ts`: run the folder comparison when `only` is undefined (the full run). The synthetic `cleanRepo()`
    in `check-skills.test.ts` builds the three doing skills plus coach (lines 110-118), so a no-`only` run stays clean;
    tests that remove a folder all pass an `only` filter (lines 363-365, 487-492). [VERIFIED: rg]
  - `check-hygiene.ts`: compare the lifted list with the folder reader's result for `repoRoot`.
- **Evasion-suite gap for R3:** `applyMutation` reads an existing file, does one `String.replace`, writes it back and
  verifies the restore by sha256 [VERIFIED: evasions/run.ts:57-79]; `parseEntry` requires `find` and `repl`
  [VERIFIED: evasions/shape.ts:75-118]. No entry can add or rename a folder. To meet SPEC R3/R5 for `skillNames`,
  add a folder-operation entry kind (e.g. `op: "copy-skill" | "rename-skill"` with paths confined to
  `plugins/tddux/skills/<name>`), applied in the copy root, undone in `finally`, with rule 1 (the operation landed)
  and rule 2 (restore verified, e.g. by comparing the sorted folder listing) kept. `doingSkills` and the hygiene list
  get the same two failure modes as node:test fixtures over temporary trees (both test files already build copies).
- Other closed skill lists exist but are outside R3 as the SPEC names it: `grading/extract.ts:8`
  `skillLabels = ['tddux-red', 'tddux-tpp', 'tddux-refactor'] as const`, `bindings.ts:16` `stepOwner`,
  `check-skills.ts` `doingSkills[].next`, and hygiene's `tppSkillMd`/`tppReferences` scope-floor anchors and its
  `tddux-tpp reached` label. [VERIFIED: rg; bindings.ts read] Phase 31's rename must reach them; flag, do not add.

### Finding 5: D-03 -- tddux-coach passes all three hygiene axes

Applying `check-hygiene.ts`'s own regexes to the coach tree (1 file, `SKILL.md`; no `references/`): non-ASCII byte at
-1 (none), 0 email-shaped tokens other than the public gmail, 2 quoted runs, longest 26 chars (limit 120).
[VERIFIED: probe using the same `emailRe`, `/"[^"\n]{1,}"/g` and byte scan]

So under D-03 coach **joins** the hygiene scan: the hygiene list becomes all four folders (exemption set empty for
that list), wide 199 -> 200, verbatim 196 -> 197. `scopeFloor = { wide: 199, verbatim: 196 }`
[VERIFIED: check-hygiene.ts:26] still passes; raising it to the measured 200/197 follows the file's own rule ("as
measured on the full tree") and makes dropping coach fail. `check-hygiene.test.ts` asserts `wide - verbatim === 3`,
which stays true.

### Finding 6: Hand-off and hand-back phrases per SKILL.md (R4 floors)

| Skill | Forward (`/\bhands? (?:off )?forward to (tddux-[a-z]+)/gi`) | Hand-back (D-09: `/\bhands? (?:it )?back to (tddux-[a-z]+)/gi`) | "hand off to <slug>" (not read) |
|-------|------|------|------|
| tddux-red | [tddux-tpp] -> floor 1 | [] -> floor 0 | [tddux-tpp, tddux-refactor] |
| tddux-tpp | [] -> floor 0 | [tddux-red] -> floor 1 | [tddux-red, tddux-red, tddux-refactor, tddux-red] |
| tddux-refactor | [] -> floor 0 | [] -> floor 0 | [tddux-red, tddux-tpp, tddux-red, tddux-red] |

[VERIFIED: probe over flattened SKILL.md text; forward regex from handoffs.ts:25; `handoffFloor` at handoffs.ts:19-23 is
`"tddux-red": 1, "tddux-tpp": 0, "tddux-refactor": 0`]

- The only D-09 match in the whole plugin (every `.md` under `plugins/tddux`) is `tddux-tpp/SKILL.md`: [tddux-red]
  (line 208, Decision procedure item 7, outside the parsed item 1). [VERIFIED: probe]
- D-10's expected floors hold exactly: `handbackFloor` = red 0, tpp 1, refactor 0.
- **Pitfall:** the "hand off to <slug>" phrases are routing redirects in narratives and step-1 branches; reading them
  as forward edges would put tpp -> red, red -> refactor and refactor -> tpp outside the forward set and fail the
  shipped tree. Keep the forward regex requiring "forward".
- **Pitfall:** loose hand-back wording exists and must stay unread: `tddux-red/SKILL.md:128` "When tddux-tpp hands back
  an impasse" (the receiving side), `tddux-tpp/SKILL.md:209` "later hands the hard test back if it still fails", and
  several reference files ("hands back a value", "hand back a copy"). Requiring `back to (tddux-[a-z]+)` excludes all
  of them. [VERIFIED: rg]
- Edge set to declare (D-08): forward {red->tpp, tpp->refactor, refactor->red}; handback {tpp->red, tpp->refactor}.
  A captured slug outside `skillNames` (e.g. `tddux-coach`, or `tddux-green` before Phase 31) is an edge outside the
  set and fails, which is what forces Phase 31's rename to update the edges.
- Keep the existing row labels `[cls-01] forward handoff -- <skill>`: evasion entries M11 and M11b `expect`
  `"forward handoff -- tddux-red"` [VERIFIED: rg of attack-entries.ts:275-295]. Add hand-back rows with their own
  label (e.g. `[cls-01] hand-back -- <skill>`) so an evasion `expect` can name them.
- `nextSkill` is used only by `handoffs.ts` and `handoffs.test.ts` (line 21 pins it). [VERIFIED: rg]

### Finding 7: How the evasion suite registers and records entries

- Entry tables: `surfaceEvasions` (19 entries) and `attackEvasions` (28), concatenated in
  `check-rgr-routing.evasions.ts:52`; targets in `evasions/targets.ts:2-7` (`corpus`, `red`, `tpp`, `refactor`,
  `beck`). [VERIFIED: read]
- A caught entry needs `id`, `tracker`, `what`, `claim`, `file`, `find` (string or RegExp, one physical line), `repl`,
  `verdict: "caught"`, and a non-empty `expect` substring that must appear in a `[FAIL]` line
  (shape.ts:75-118; run.ts:100-114). Verdict values: `"caught"`, `"open"`, `"ceiling"` (shape.ts:10).
- Adding an entry means editing three places: the entry table; `attack-entries.test.ts` (pins the ordered id list
  `'F1', ... 'CLS5'` and the ceiling list); and `check-rgr-routing.evasions.test.ts` (an `expected` table written out
  by hand with `id`, `tracker`, `verdict`, `label`, `removed`/`added` character counts, `what`, `claim`, plus the
  `--list` totals line `47 entries -- 40 caught, 0 open, 7 ceiling.` and the never-failing-gate tally
  `failures: 40`). [VERIFIED: rg/sed of check-rgr-routing.evasions.test.ts:528-630]
- `tools/evals/guard-controls.test.ts` runs the suite from a staged copy with `--only M14` / `M16`.
- Baseline rule 5: the suite refuses to run when the baseline gate is not GREEN, so every new rule must be green on
  the shipped tree before its entries can be recorded.

### Finding 8: How mutation configs and CI pick up new files

- Workspace `stryker.config.ts` mutates `'tools/routing-gate/*.ts'`, `'tools/lib/routing/*.ts'`,
  `'tools/evasions/*.ts'` among others; test files come from the `check` script of `package.json`
  (`stryker.base.ts` reads `scripts.check` and matches `\S+\.test\.ts`). **A new test file not added to the
  workspace `check` script is neither run by `npm run check` nor by Stryker.** [VERIFIED: stryker.config.ts, stryker.base.ts (shell)]
- Workspace mutation CI rows [VERIFIED: .github/workflows/workspace-mutation.yml:55,59,63]:
  routing `'tools/lib/routing/*.ts,!**/*.test.ts'`, gate `'tools/routing-gate/*.ts,!**/*.test.ts'`, evasions
  `'tools/check-rgr-routing.evasions.ts,tools/evasions/*.ts,!**/*.test.ts'`. New files in these folders land in
  their rows automatically; a new subfolder needs a new row (`workspace-layout.test.ts` fails on a source in no row).
  `check-hygiene.ts` is in the refactor workspace `rest` row.
- Workspace mutation push paths [VERIFIED: workspace-mutation.yml:5-14] list `'tools/evals/is-main.ts'` and
  `'tools/evals/package.json'` but not other `tools/evals` files: **add `'tools/evals/step-skills.ts'`**, or a push
  that changes only that module will not re-run the gate's mutation.
- Evals mutation shard i takes the rest of `tools/evals/*.ts`, so `step-skills.ts` lands there; its `seen` list names
  every file the row mutates [VERIFIED: evals-mutation.yml:83-91]. `mutation-rows.test.ts` fails with
  `row i: seen lacks step-skills.ts` until `:(exclude)tools/evals/step-skills.ts` is added. [VERIFIED: mutation-rows.test.ts rowFindings (shell)]
- Evals Stryker runs only `tools/evals` tests, so `step-skills.ts` must reach 100 from `step-skills.test.ts` (and
  `check-skills.test.ts`) alone; the gate's tests do not count there.
- **Staged-copy tests that break when the import is added:**
  - `tools/evals/guard-controls.test.ts:44-47` copies `plugins/tddux`, the red workspace `tools`, `is-main.ts` and a
    `package.json` into a scratch root; the gate imported from there would fail to load `step-skills.ts`. Add a copy
    line. [VERIFIED: read]
  - `tddux-refactor-workspace/tools/check-hygiene.test.ts:38-49` `stageScript` copies `is-main.ts` only. Add a copy
    line. [VERIFIED: read]
  - `check-variants.test.ts` copies `tools/lib` whole: keep the `step-skills.ts` import out of `tools/lib` (put it in
    `routing-gate/context.ts`) so this copy needs no change. [VERIFIED: sed of check-variants.test.ts:374-385]
- Import depth: from `tools/routing-gate/context.ts` the path is `../../../../../tools/evals/step-skills.ts`; from
  `tddux-refactor-workspace/tools/check-hygiene.ts` it is `../../../../tools/evals/step-skills.ts`. Stryker's sandbox
  sits three folders below the repo root (`tempDirName: '../../../.stryker-tmp/tddux-red-workspace'`), so the same
  relative path names the real file, as it does for `is-main.ts`.

## Architecture Patterns

### System Architecture Diagram

```
repo root (or RGR_ROUTING_ROOT copy)
  |
  |-- readContext(root) --+-- routing surfaces (texts) -- parseRoutingBranches --> parsed branches
  |                       |-- plugins/tddux/**/*.md (markdown)
  |                       '-- folder reader [tools/evals/step-skills.ts] --> folders with SKILL.md
  v
runGate(context)
  |-- ...existing rule families...
  |-- forward/hand-back edges: SKILL.md text -> forward regex + hand-back regex -> (from,to,kind)
  |        -> in allowed edge set? -> floors per kind -> PASS/FAIL rows
  |-- ask-class drift (existing) + registry row (existing)
  |-- reverse coverage: parsed branch -> sentenceChunks -> destinationsIn != [] -> covers(any class)?
  |        -> listed role sentence? -> FAIL row per surface naming first words
  |-- token collisions: registry tokens pairwise (a); seam sentences x tokens (b) -> FAIL row per pair
  '-- skill list: skillNames vs folders minus exemptions -> missing / extra -> PASS/FAIL row
  v
formatLine -> stdout; exit 0/1/2

check-skills.ts  -- doingSkills vs folders(repo) minus exemptions --> problem lines
check-hygiene.ts -- hygiene tree list vs folders(repo)             --> PASS/FAIL row

evasion suite: copy plugins/tddux + corpus -> per entry: text replace OR folder op -> spawn gate -> expect FAIL label -> restore + verify
```

### Recommended file placement

```
tools/evals/
|-- step-skills.ts          # folder reader, exemption map, set comparison (node: builtins only)
'-- step-skills.test.ts
.claude/skills/tddux-red-workspace/tools/
|-- routing-gate/
|   |-- handoffs.ts         # nextSkill -> allowedEdges; handbackFloor; hand-back reader
|   |-- coverage.ts (new)   # reverse check + role-sentence ledger + token collisions (or grow drift.ts; it is 232 lines)
|   |-- skill-list.ts (new) # skillNames vs folders row
|   '-- context.ts          # GateInputs gains the folder list
|-- evasions/
|   |-- shape.ts / run.ts   # folder-operation entry kind
|   '-- attack-entries.ts   # new text entries (384 lines today; stay < 500 or add a new entries file + its test)
'-- check-rgr-routing.ts    # new rule rows joined into runGate
```

### Pattern: a measured ledger that fails both ways (precedent `omits`, `handoffFloor`, `bindingFloor`)
**What:** a literal table measured on the shipped tree, with a row that fails when the text drops below it and a
check that fails when an entry no longer matches anything.
**When:** the role-sentence ledger (R1), `handbackFloor` (R4), the raised hygiene `scopeFloor` (R3/D-03).

### Pattern: pure rule over `GateContext`, IO only in `readContext`
**What:** every rule takes the context and returns `ReportLine[]`; tests build contexts with `buildContext(...)` or
`editSurface(...)` (context-edits.ts). Folder reads belong in `readContext`, not in the rule.

### Anti-Patterns to Avoid
- **Reading raw section text for R1:** adds 11 false failures from later numbered items (Finding 1).
- **Widening the forward regex to "hand off to":** fails the shipped tree (Finding 6).
- **Hand-back regex without a slug:** reads the receiving side and unrelated prose as edges.
- **Importing `check-skills.ts` from the gate:** zod is not installed in the workspace CI job (Finding 4).
- **Putting the new import in `tools/lib`:** breaks `check-variants.test.ts`'s staged copy.
- **Renaming the `forward handoff` row label:** silently turns M11/M11b into EVADED.
- **Hard-coding `tddux-green` anywhere:** the both-ways check must fail on it (SPEC prohibition).

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Sentence splitting | a new splitter | `sentenceChunks` (regions.ts:134-142) | the drift rule already reads with it; same chunks, same ids |
| Destination detection | `includes(slug)` | `destinationsIn` (destinations.ts:63-71) | negation- and hedge-aware; a bare includes counts exclusions |
| Token coverage | a new matcher | `covers` (case-routing.ts:30-34) | case-insensitive, all-tokens semantics the registry already uses |
| Whitespace folding | ad-hoc regex | `flatten` (regions.ts:10) | wrap-proof, as `forwardHandoffsIn` does |
| In-memory surface edits in tests | file writes | `editSurface` / `wordsPattern` (context-edits.ts) | fail when the edit lands nowhere |
| Report rows | console strings | `row` / `text` / `formatLine` (lib/report.ts) | tests assert rows, not stdout |
| Registry validation | a second validator | extend `registryProblems(classes, omissions)` style (takes the registry as a parameter) | lets (a) be unit-tested with a fixture registry |

## Runtime State Inventory

Not a rename phase (the rename is Phase 31). For the record: no datastore, service config, OS registration or secret
holds a skill name this phase changes; the only "state" is CI (the Workspace and Evals mutation workflows), covered in
Finding 8. Evals incremental caches key on `tools/evals` file hashes and need no action.

## Common Pitfalls

### Pitfall 1: R1 fails the shipped tree as scoped
**What goes wrong:** 9 role sentences in 4 surfaces have destinations and no ask class.
**How to avoid:** the measured role-sentence ledger (Finding 1, option A), decided in planning.
**Warning sign:** the first GREEN-step run of the real tree shows `[FAIL]` on `red-narrative` etc.

### Pitfall 2: CI cannot load the new module
**What goes wrong:** the staged copies in `guard-controls.test.ts` and `check-hygiene.test.ts` lack `step-skills.ts`;
Evals `mutation-rows.test.ts` fails on shard i's `seen`; a push touching only `step-skills.ts` skips Workspace mutation.
**How to avoid:** change all four in the same unit that adds the import (Finding 8).

### Pitfall 3: A new test file never runs
**What goes wrong:** the workspace `check` script lists test files explicitly; Stryker reads the same list.
**How to avoid:** add every new `*.test.ts` to the workspace (or refactor workspace) `check` script; `tools/evals`
`check` likewise lists its tests explicitly.

### Pitfall 4: Planning ids in source comments
**What goes wrong:** `workspace-layout.test.ts` fails on `IR-13`, `GATE-02`, `D-08`, "Phase 31" in a comment.
**How to avoid:** describe the rule in words in comments; ids live in planning docs only.

### Pitfall 5: An evasion that the gate catches for another reason
**What goes wrong:** rule 3 only needs the `expect` label among FAIL lines, so a sloppy edit can read caught while the
new rule is not what caught it -- or evade the new rule while another row reddens.
**How to avoid:** use the measured anchors in Finding 3 (each leaves today's gate GREEN), and pick `expect` labels
unique to the new rows.

### Pitfall 6: R2 (a) has no text path
**What goes wrong:** writing an evasion entry for "two classes share a token" by editing a Markdown file cannot
change the registry.
**How to avoid:** (a) is proved by unit tests over a fixture registry; the suite entry trips (b) (Finding 2).

### Pitfall 7: Loosening to pass
**What goes wrong:** lowering `handoffFloor`, deleting a FAIL path, or skipping the coach check to get green.
**How to avoid:** SPEC prohibition; the review compares against the 0.1.1 rules. Floors only stay or rise.

## Code Examples

Shapes only; names are Claude's discretion and must follow the surrounding code.

```typescript
// tools/evals/step-skills.ts -- node: builtins only (Workspace CI installs no tools/evals deps)
import { existsSync, readdirSync } from 'node:fs';
import { join } from 'node:path';

// The one exemption list: folders under plugins/tddux/skills that are not step skills, with the reason.
export const stepSkillExemptions: ReadonlyMap<string, string> = new Map([
  ['tddux-coach', 'explains TDD and routes nowhere; held to ASCII by check-skills'],
]);

// Folder names under <root>/plugins/tddux/skills that hold a SKILL.md, sorted; none when the folder cannot be listed.
export function skillFolders(root: string): string[] { /* readdirSync withFileTypes, isDirectory, existsSync SKILL.md */ }

// A list's set against the folder set minus the exempted names: what each side lacks. Order does not matter.
export function listGaps(list: readonly string[], folders: readonly string[], exempt: ReadonlySet<string>): { readonly missing: string[]; readonly extra: string[] } { /* ... */ }
```

```typescript
// routing-gate/handoffs.ts -- edges replace nextSkill (values from D-08; skill keys from surfaces.ts:5)
type Skill = (typeof skillNames)[number];
type EdgeKind = "forward" | "handback";

export const allowedEdges: readonly { readonly from: Skill; readonly to: Skill; readonly kind: EdgeKind }[] = [
  { from: "tddux-red", to: "tddux-tpp", kind: "forward" },
  { from: "tddux-tpp", to: "tddux-refactor", kind: "forward" },
  { from: "tddux-refactor", to: "tddux-red", kind: "forward" },
  { from: "tddux-tpp", to: "tddux-red", kind: "handback" },
  { from: "tddux-tpp", to: "tddux-refactor", kind: "handback" },
];

export const handbackFloor: Readonly<Record<Skill, number>> = { "tddux-red": 0, "tddux-tpp": 1, "tddux-refactor": 0 };

const handbackRe = /\bhands? (?:it )?back to (tddux-[a-z]+)/gi;
```

```typescript
// R1 reading, as classOwner does it (drift.ts:93-96): parsed branches, never the raw section.
const sentences = parsedOf(context, surface).branches.flatMap((branch) => sentenceChunks(branch.conditionText));
const uncovered = sentences.filter(({ text }) => destinationsIn(text).length > 0 && !askClasses.some((askClass) => covers({ conditionText: text }, askClass)));
```

## State of the Art

| Old (0.1.1) | New (this phase) | Impact |
|-------------|------------------|--------|
| `nextSkill`: one forward destination per skill | `allowedEdges` with forward and handback kinds | Phases 31.1-33 add hand-backs without a gate change |
| Registry checked one way (seam carries every class) | Plus reverse coverage and token collisions | A new ask must be registered before it ships |
| Three hand-written skill lists | Each compared with the folders both ways | Phase 31's rename cannot leave `tddux-tpp` behind |
| Hygiene scans 3 skill trees | 4 (coach joins) | Coach gets the no-verbatim and email axes from one place |

## Assumptions Log

| # | Claim | Section | Risk if Wrong |
|---|-------|---------|---------------|
| A1 | The role-sentence ledger (option A) is an acceptable reading of D-04/SPEC R1 | Finding 1 | If Lars wants zero exemptions, R1 cannot pass without editing shipped text, which R6 forbids; option B is the fallback |
| A2 | Keeping D-06 (b) as locked, with its single-token limit recorded, is acceptable | Finding 2 | A single-token collision inside another class's sentence evades R2; the overlap variant narrows it |
| A3 | A folder-operation evasion entry kind is the intended way to meet R3's "evasion fixture" for `skillNames`, and node:test fixtures meet it for `doingSkills` and the hygiene list | Finding 4 | If every list must have suite entries, the suite would need to run `check-skills.ts` and `check-hygiene.ts` too (a larger change) |
| A4 | Raising hygiene `scopeFloor` to 200/197 is in scope (D-03 "a stronger check") | Finding 5 | None functional; leaving 199/196 lets coach drop out unnoticed |

## Open Questions

1. **R1 exemption form (A1).** Recommendation: option A, measured ledger of 9 prefixes with a stale-entry FAIL.
   Record as a planning decision; it is not in the trap quadrant (tooling, reversible, no shipped text).
2. **Overlap variant for R2 (A2).** Recommendation: not now; add if the `thermos-claude` reviewers raise the
   single-token hole.
3. **Where the routing gate's folder list enters `GateInputs`.** Recommendation: a required field updated across the
   17 `buildContext` call sites in one unit (no optional field that reads empty as clean).
4. **Should `coachSkill` in `check-skills.ts` derive from the exemption map?** Recommendation: keep the literal and
   add a test that it is the exemption map's only key, so one truth holds without reshaping `check-skills.ts`.

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| Node.js | all tooling | yes | v26.13.0 | -- |
| Workspace `node_modules` (tsc, Stryker, muir) | `tsc`, mutation | yes (installed) | pinned | CI |
| `tools/evals` `node_modules` (zod, muir) | `check-skills.ts`, evals tests | yes | pinned | CI |
| GitHub Actions | mutation 100 gate | yes (push) | -- | targeted local Stryker under the heavy lock |

No missing dependency.

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | `node:test` (workspaces), `node:test` + `@muirjs/madrox-node-test` (`tools/evals`); Stryker 10.1.1 with `muir-siryn-node-test` |
| Config file | `.claude/skills/tddux-red-workspace/package.json` `scripts.check` (test list), `stryker.config.ts`; `tools/evals/package.json`, `tools/evals/stryker.config.ts`; refactor workspace likewise |
| Quick run command | one file: `node --test <file>.test.ts` from the owning folder |
| Full suite command | `npm run check` per package (heavy-lock for `tools/evals`; treat the workspaces the same on this machine) |

### Phase Requirements -> Test Map
| Req ID | Behavior | Test Type | Automated Command (cwd) | File Exists? |
|--------|----------|-----------|--------------------------|-------------|
| GATE-01 R1 | uncovered destination sentence FAILs; ledger prefix stale FAILs; shipped tree passes; empty surface no row; wrap inside a sentence still read | unit | `node --test tools/routing-gate/coverage.test.ts` (red workspace) | no -- Wave 0 |
| GATE-01 R2 | token-in-token pair FAILs once per pair, any order, any case; partial `shape` hit FAILs; shipped passes | unit | same file (or `drift.test.ts`) | `drift.test.ts` yes; new tests no |
| GATE-02 gate | skillNames vs folders: extra folder FAILs, entry with no folder FAILs, folder without SKILL.md ignored, order-free | unit | `node --test tools/routing-gate/skill-list.test.ts` | no -- Wave 0 |
| GATE-02 shared | folder reader + gap function | unit | `node --test step-skills.test.ts` (tools/evals) | no -- Wave 0 |
| GATE-02 doing | doingSkills both ways on temp trees | unit | `node --test check-skills.test.ts` (tools/evals) | yes (extend) |
| GATE-02 hygiene | hygiene list both ways; coach scanned; floor 200/197 | unit | `node --test tools/check-hygiene.test.ts` (refactor workspace) | yes (extend) |
| GATE-03 | forward and hand-back edges outside the set FAIL; floors per kind; slug lowercased; floor 0 passes empty | unit | `node --test tools/routing-gate/handoffs.test.ts` | yes (rewrite `nextSkill` test) |
| GATE-04 | new entries caught; folder-op kind lands and restores | integration | `node tools/check-rgr-routing.evasions.ts --only <id>` and `node --test tools/check-rgr-routing.evasions.test.ts tools/evasions/shape.test.ts tools/evasions/run.test.ts tools/evasions/attack-entries.test.ts` | yes (extend) |
| GATE-04 CI rows | shard i `seen` includes step-skills.ts | unit | `node --test mutation-rows.test.ts` (tools/evals) | yes |
| GATE-04 staging | staged copies still load the gate | unit | `node --test guard-controls.test.ts` (tools/evals); `node --test tools/check-hygiene.test.ts` | yes (extend) |
| GATE-04 layout | sources tested, < 500 lines, no planning ids, every source in one mutation row | unit | `node --test tools/workspace-layout.test.ts` (both workspaces) | yes |
| R6 | gate, skills, hygiene exit 0; plugins unchanged | smoke | `node .claude/skills/tddux-red-workspace/tools/check-rgr-routing.ts`; `node tools/evals/check-skills.ts`; `node .claude/skills/tddux-refactor-workspace/tools/check-hygiene.ts`; `git diff 17500e3b..HEAD -- plugins/tddux` (repo root) | yes |
| R5 mutation | 100 on changed files | CI | push; Workspace mutation rows `gate`, `evasions` (+ refactor `rest`); Evals shard `i` | CI |

Type gate per package: `npx tsc -p tsconfig.tools.json` (workspaces), `npx tsc -p tsconfig.json` (tools/evals).

### Sampling Rate
- **Per task commit:** the touched module's `node --test` file(s) + `tsc` for that package + the real-tree command (gate, skills or hygiene).
- **Per wave merge:** all files in the table above, plus `node tools/check-rgr-routing.evasions.ts` (one gate spawn per entry).
- **Phase gate:** full `npm run check` of each package under the lock, then CI mutation on the last push reporting 100.

### Wave 0 Gaps
- [ ] `tools/evals/step-skills.test.ts` -- shared folder reader and comparison
- [ ] `routing-gate/<coverage>.test.ts` and `routing-gate/<skill-list>.test.ts` -- new rule files (each source needs a test beside it)
- [ ] New test files added to the owning `package.json` `check` script (Stryker reads that list)
- [ ] `:(exclude)tools/evals/step-skills.ts` in Evals shard i `seen`; `'tools/evals/step-skills.ts'` in Workspace mutation push paths
- [ ] `step-skills.ts` copy lines in `guard-controls.test.ts` and `check-hygiene.test.ts` `stageScript`

## Security Domain

Tooling only; nothing ships. `security_enforcement` is absent from config (treated as enabled).

| ASVS Category | Applies | Standard Control |
|---------------|---------|-----------------|
| V2 Authentication | no | -- |
| V3 Session Management | no | -- |
| V4 Access Control | no | -- |
| V5 Input Validation | yes (narrow) | folder-op evasion entries: confine paths to `plugins/tddux/skills/<name>` inside the copy root; reject `..` and absolute paths at parse time, as `parseEntry` rejects bad fields |
| V6 Cryptography | no | sha256 already used only as a restore checksum |

| Pattern | STRIDE | Mitigation |
|---------|--------|------------|
| Evasion folder op writing outside the temp copy | Tampering | resolve against `copyRoot`, assert the result stays inside it; never touch the tracked tree (rule 2) |
| Public-repo identity leak in new files or fixtures | Information disclosure | only the approved gmail; allowlist-inversion; hygiene now also scans coach |
| A check that passes by reading nothing | Repudiation (false green) | fail-closed reads (unreadable folder list = FAIL), floors and stale-entry checks |

## Sources

### Primary (HIGH confidence) -- read or run this session
- `.claude/skills/tddux-red-workspace/tools/routing-gate/drift.ts`, `handoffs.ts`, `context.ts`, `bindings.ts`, `check-rgr-routing.ts`, `check-rgr-routing.evasions.ts`
- `.claude/skills/tddux-red-workspace/tools/lib/routing/surfaces.ts`, `destinations.ts`, `regions.ts`, `case-routing.ts`, `branches.ts`
- `.claude/skills/tddux-red-workspace/tools/evasions/shape.ts`, `run.ts`, `targets.ts`, `attack-entries.ts` (rg), `attack-entries.test.ts`
- `tools/evals/check-skills.ts`, `guard-controls.test.ts`, `mutation-rows.test.ts`; `.claude/skills/tddux-refactor-workspace/tools/check-hygiene.ts`, `check-hygiene.test.ts`
- `.github/workflows/workspace-mutation.yml`, `evals-mutation.yml`, `evals-check.yml`; both `stryker.config.ts`, `stryker.base.ts`, `package.json`
- Runs: the gate (exit 0, 215 PASS), `check-hygiene.ts` (exit 0), `check-skills.ts` (exit 0), evasions `--list` (47/40/0/7), `node --test` handoffs/drift/surfaces (39 pass); four read-only probes in the session scratchpad (no repository file written)

### Secondary
- `.planning/research/ARCHITECTURE.md` section 6; `.planning/research/PITFALLS.md` pitfall 9 closed-list table

## Metadata

**Confidence breakdown:**
- Standard stack: HIGH -- no new packages; pins read from package.json.
- Architecture: HIGH -- every placement constraint was checked against the tests that enforce it.
- Pitfalls: HIGH -- each measured (R1 counts, raw-section counts, regex counts, staged-copy imports).

**Research date:** 2026-12-14
**Valid until:** until the next change to `plugins/tddux/` or the gate code (Phase 31 changes both).

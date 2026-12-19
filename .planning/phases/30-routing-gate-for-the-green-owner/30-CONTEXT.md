# Phase 30: Routing gate for the green owner - Context

**Gathered:** 2026-12-14 (`/gsd-discuss-phase 30 --analyze --auto`, AFK run; every choice below is Claude's, logged
as `[auto]`, none is a ruling of Lars's)
**Status:** Ready for planning

<domain>
## Phase Boundary

Repository tooling only: four new gate checks (IR-13 reverse check, token collisions, both-ways skill lists, the
allowed-edge set with hand-back reading), their evasion fixtures, and mutation 100 on the changed gate code. No file
under `plugins/tddux/` changes; the gate passes on the shipped 0.1.1 text. The rename to `tddux-green` is Phase 31.
</domain>

<spec_lock>
## Requirements (locked via SPEC.md)

`30-SPEC.md` R1-R6 are locked: R1 IR-13 reverse check, R2 token collisions, R3 skill lists match folders both ways,
R4 allowed-edge set and hand-back phrase, R5 evasions and mutation 100, R6 no shipped text change. Its Acceptance
Criteria, Edge Coverage backstops and Prohibitions carry into the plans' `must_haves`.
</spec_lock>

<decisions>
## Implementation Decisions

### Where the step-skill set comes from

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

### IR-13 reverse check

- **D-04:** Reuse the gate's own readers: `sentenceChunks` over each surface and `destinationsIn` to find sentences
  that affirm a destination; a sentence passes when `covers` finds at least one registered class's tokens in it. The
  rule runs over every surface `omits` names plus the seam (`beck-seam`). [auto]
- **D-05:** The FAIL row names the surface and the first words of each uncovered sentence, so a reader finds it
  without a line number. [auto]

### Token collisions

- **D-06:** Two checks, both case-insensitive over whitespace-flattened text: (a) no class's token is a substring of
  another class's token; (b) no class's token appears inside a seam sentence covered only by a different class. A
  word-boundary match is not used, because IR-01's collision ("structure" in "restructure") is a substring hit. [auto]
- **D-07:** If the shipped registry collides, the fix is a longer or different token in `askClasses`, never shipped
  text (SPEC prohibition). [auto]

### Edges and hand-backs

- **D-08:** Replace `nextSkill` with a readonly list of edges `{ from, to, kind }`, `kind` in `forward | handback`,
  keyed on today's `skillNames` (the green owner is `tddux-tpp` until Phase 31). Allowed: forward red -> tpp,
  tpp -> refactor, refactor -> red; handback tpp -> red (impasse, shipped), tpp -> refactor (preparation), tpp -> red
  (superseded expectation). Two handback reasons on one pair are one edge; the reason is not read from the text. [auto]
- **D-09:** The hand-back phrase shape the gate reads is "hand(s) (it) back to <slug>", matching the shipped "hand back
  to tddux-red" (`tddux-tpp` SKILL.md line 208). The forward shape stays as it is. [auto]
- **D-10:** `handoffFloor` stays; a `handbackFloor` is added from the shipped text measured at execution (expected:
  tpp 1, the others 0). Fewer fails; more is fine. [auto]

### Tests, evasions, mutation

- **D-11:** Each rule is built test-first through the tddux loop (working-copy skills, since the plugin is disabled
  in this repo), one test per cycle with a cycle log under the phase folder. [auto]
- **D-12:** Evasion entries go in the existing `tools/evasions/` modules, one per failure mode in the SPEC's
  Acceptance lines. Mutation: the workspace config already mutates `tools/routing-gate/*.ts` and `tools/lib/**`; the
  new `tools/evals/step-skills.ts` falls under the Evals mutation config. Full runs go to CI (push the branch);
  a targeted local run only under the heavy lock. [auto]

### Decisions after research (2026-12-14, 30-RESEARCH.md)

- **D-13:** D-04 as scoped fails the shipped text: 9 role sentences in the three narratives and `laws-classify`
  ("The red step (...) is tddux-red.") affirm a destination that no ask class covers; the seam and the three step-1
  procedures have 0. The reverse check keeps D-04's scope and reads parsed branches, not raw sections (raw adds 11
  false failures). The 9 sentences go in a measured role-sentence ledger per surface, built like `omits`; an entry
  that no longer matches a sentence FAILs, so the ledger cannot go stale. Shipped text does not change (R6). [auto]
  Trade-off: scoping R1 to the seam and step-1 procedures alone would be shorter but leaves the narratives unchecked.
- **D-14:** D-06 check (b) stays as locked; it can fire only for a multi-token class (`shape` today), and that limit is
  recorded as a ceiling entry in the evasion suite. Check (a) reads the registry only, so it is proved by node:test
  over a fixture registry; R2's evasion entry trips (b). [auto]
- **D-15:** The folder set reaches the gate as a required field on `GateInputs`, with every `buildContext` caller
  updated in one unit. Each list is checked in its own checker: the gate cannot import `check-skills.ts` (its import
  chain needs zod, which the workspace CI job does not install). The `skillNames` fixtures need a folder-operation
  evasion kind; `doingSkills` and the hygiene list get node:test fixtures over temporary trees. [auto]
- **D-16:** `coachSkill` in `check-skills.ts` stays literal, with a test tying it to the exemption map. Coach passes all
  three hygiene checks on the shipped text, so under D-03 it joins the hygiene scan. [auto]

### Claude's Discretion

Module and function names, the exact FAIL row wording, and test layout follow the surrounding code.

### Trap-quadrant check

No gray area here is both high-impact and not high-confidence: every choice is repository tooling, reversible, and
follows the research (ARCHITECTURE section 6, PITFALLS pitfall 3) or the shipped code. The hand-back phrase shape
(D-09) becomes the wording later shipped text must use; it is the shipped text's own wording today, so confidence is
high.
</decisions>

<canonical_refs>
## Canonical References

### Locked scope
- `.planning/phases/30-routing-gate-for-the-green-owner/30-SPEC.md`
- `.planning/REQUIREMENTS.md` GATE-01..04; `.planning/ROADMAP.md` Phase 30

### Research
- `.planning/research/ARCHITECTURE.md` section 6 (IR-13, closed lists)
- `.planning/research/PITFALLS.md` pitfall 3 (closed lists table, warning signs)

### Code
- `.claude/skills/tddux-red-workspace/tools/routing-gate/drift.ts`, `handoffs.ts`, `context.ts`
- `.claude/skills/tddux-red-workspace/tools/lib/routing/surfaces.ts`, `destinations.ts`, `regions.ts`, `case-routing.ts`
- `.claude/skills/tddux-red-workspace/tools/check-rgr-routing.ts`, `check-rgr-routing.evasions.ts`, `tools/evasions/`
- `tools/evals/check-skills.ts` (`doingSkills`); `.claude/skills/tddux-refactor-workspace/tools/check-hygiene.ts`
- `.claude/skills/tddux-red-workspace/stryker.config.ts`; `.github/workflows/workspace-mutation.yml`, `evals-mutation.yml`
</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `destinationsIn`, `sentenceChunks`, `flatten`, `covers`: sentence reading and token coverage already used by drift.
- `row` / `text` report lines; `registryProblems` for registry validation.

### Established Patterns
- Floors measured on the shipped tree; more is fine, fewer fails.
- Each rule has evasion fixtures recorded as caught; repository-only modules say so in their header.

### Integration Points
- `check-rgr-routing.ts` assembles the gate rows; new rules join there.
- `tools/evals` `npm run check` runs check-skills; the hygiene check runs from the refactor workspace.
</code_context>

<deferred>
## Deferred Ideas

- Reading the hand-back reason (impasse vs preparation vs superseded expectation) from text: not needed while one
  edge per pair suffices; revisit if Phase 31.1's state table needs it.
</deferred>

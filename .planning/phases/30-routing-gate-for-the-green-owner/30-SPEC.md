# Phase 30: Routing gate for the green owner -- Specification

**Created:** 2026-12-14
**Ambiguity score:** 0.14 (gate: <= 0.20)
**Requirements:** 6 locked

## Goal

The routing gate fails, instead of passing silently, when routing text names an ask class missing from the registry,
when two ask classes share a trigger token, when a step skill folder and the gate's skill lists disagree in either
direction, or when a skill hands off or hands back along an edge outside a declared set; the gate still passes on the
shipped 0.1.1 text, and no shipped text changes.

## Background

Measured at HEAD (gsd/v0.1.2 after Phase 29):

- **Ask-class registry (IR-13).** `routing-gate/drift.ts` holds `askClasses`; `registryRow` checks one direction only:
  the seam carries every registered class. Nothing checks that every seam sentence affirming a destination belongs to a
  registered class, so a new ask added to the seam passes the drift check in every copy (`driftOf` iterates
  `askClasses` only). Recorded as IR-13 in the archived `28-INSTRUCTION-REVIEW.md` ("loud, not silent, on today's tree"
  because no asks were being added); Phases 31 to 33 add asks.
- **Token collisions.** Class tokens are matched as substrings; "make a failing test pass" (`make-pass`) and "just
  finished making a test pass" (`just-finished`) share "test pass" (research ARCHITECTURE section 6; IR-01 is the
  precedent: "structure this test" inside "restructure this test").
- **Closed skill lists.** `lib/routing/surfaces.ts` pins `skillNames = ["tddux-red", "tddux-tpp", "tddux-refactor"]`
  and its test asserts that literal; `tools/evals/check-skills.ts` holds `doingSkills`;
  `.claude/skills/tddux-refactor-workspace/tools/check-hygiene.ts` scans `['tddux-refactor', 'tddux-tpp', 'tddux-red']`.
  Nothing compares any of them with `plugins/tddux/skills/`. Phase 31 renames `tddux-tpp` to `tddux-green` (Lars's
  full-fold ruling, 29-DECISION.md), so a list left with the old name, or missing the new one, must fail.
- **One forward hand-off.** `routing-gate/handoffs.ts` maps each skill to one `nextSkill` and reads only "hand(s) (off)
  forward to <slug>". The shipped impasse hand-back ("hand back to tddux-red", `tddux-tpp` SKILL.md line 208; handled in
  `tddux-red` SKILL.md line 128) is not read. Phases 31.1 to 33 add preparation and superseded-expectation hand-backs.
- **Evasion and mutation.** `check-rgr-routing.evasions.ts` records each gate rule's evasion fixtures as caught; the
  Workspace mutation CI workflow (`.github/workflows/workspace-mutation.yml`) covers the workspace gate code and the
  Evals mutation workflow (`evals-mutation.yml`) covers `tools/evals`.

## Requirements

1. **IR-13 reverse check (GATE-01)**: every sentence in a routing surface that affirms a destination skill belongs to at
   least one registered ask class.
   - Current: `registryRow` checks only that the seam carries every registered class.
   - Target: a FAIL row names each destination-affirming sentence that no registered class covers, per surface.
   - Acceptance: an evasion fixture that adds a seam sentence with a new ask and a destination fails the gate; the
     shipped 0.1.1 text passes.

2. **Token-collision check (GATE-01)**: no ask class's trigger token is a substring of another class's token, or of a
   sentence owned by another class.
   - Current: no such check; tokens are matched as substrings.
   - Target: a FAIL row names each colliding pair of classes and the shared text.
   - Acceptance: an evasion fixture with two classes sharing a token fails; the shipped 0.1.1 registry and text pass,
     or a collision found on them is resolved in the registry tokens, never in shipped text.

3. **Skill lists match the folders both ways (GATE-02)**: `skillNames`, `doingSkills` and the hygiene scan trees each
   equal the set of step-skill folders under `plugins/tddux/skills/`, minus the exemptions named once in one place
   (today `tddux-coach` for the routing and doing lists, with its reason).
   - Current: three hand-written lists; nothing compares them with the folders.
   - Target: a check fails when a folder is missing from a list, and when a list entry has no folder.
   - Acceptance: an evasion fixture that adds a step-skill folder fails; one that renames a folder (a list entry with
     no folder) fails; the shipped tree passes.

4. **Allowed-edge set and hand-back phrase (GATE-03)**: the gate reads each forward hand-off and each hand-back as an
   edge between step skills and fails an edge outside a declared set.
   - Current: `nextSkill` allows one forward destination per skill; hand-backs are not read.
   - Target: one declared edge set among `tddux-red`, the green owner (`tddux-tpp` until Phase 31 renames it) and
     `tddux-refactor`: forward red -> green owner, green owner -> refactor, refactor -> red; hand-backs green owner ->
     red (impasse, shipped), green owner -> refactor (preparation) and green owner -> red (superseded expectation). The
     gate reads a hand-back phrase shape as well as the forward one; today's per-skill floors still hold.
   - Acceptance: an evasion fixture with a hand-back to a skill outside the set fails; one with a forward hand-off
     outside the set fails; the shipped impasse hand-back is read as an allowed edge; the shipped text passes.

5. **Evasions and mutation (GATE-04)**: every new rule in R1-R4 has evasion fixtures recorded as caught, and the
   changed gate code scores mutation 100.
   - Current: the evasion suite and mutation configs cover the 0.1.1 rules.
   - Target: each new rule has at least one evasion entry per failure mode named in its Acceptance line; the
     Workspace mutation CI workflow (and the Evals mutation workflow for `check-skills.ts`) reports 100 for the
     changed files.
   - Acceptance: the evasion suite reports every new entry as caught; the CI mutation runs on the phase's last push
     report 100 for the changed files.

6. **No shipped text changes (GATE-01..04 precondition)**: the phase changes repository tooling only.
   - Current: shipped 0.1.1 routing text under `plugins/tddux/`.
   - Target: `plugins/tddux/` is unchanged by this phase, and the full gate passes on it.
   - Acceptance: `git diff <phase base>..HEAD -- plugins/tddux` is empty; `check-rgr-routing.ts` exits 0.

## Boundaries

**In scope:**
- The IR-13 reverse check and the token-collision check, as FAIL rows of the routing gate
- Both-ways list-to-folder checks for `skillNames`, `doingSkills` and the hygiene scan trees, with one named
  exemption list
- The allowed-edge set replacing `nextSkill`, and reading the hand-back phrase
- Evasion fixtures for every new rule; mutation 100 on the changed gate code in CI
- Tests for each new rule, test-first

**Out of scope:**
- Renaming `tddux-tpp` or any list entry to `tddux-green` -- Phase 31 (the both-ways check forces it there)
- New ask classes, new routing sentences, new hand-back sentences in shipped text -- Phases 31 to 33
- The state table of red, green and refactor -- Phase 31.1 (GRN-03)
- The intro two-hop rule (cls-03) and the single-axis test-state blocklist -- touched by the rename and later text
- Any metered eval run -- none is needed; the gate is offline

## Constraints

- Erasable TypeScript run by Node.js type stripping, `node:test` tests beside each module; no `as` except `as const`,
  no `!`, no `any`; the repository's existing report-row shape (`row`, `text` from `lib/report.ts`).
- Mutation testing uses the pinned `@muirjs/*` runner, never Stryker's command runner; full mutation runs go to CI, and
  a local targeted run happens only under the shared-machine heavy lock.
- The full `tools/evals` `npm run check` is heavy-lock work on this machine.
- ASCII only; the only email address in any committed file is the approved public gmail.
- A change to a gate rule is reviewed by the `thermos-claude` reviewer pair (AGENTS.md, Lars 2026-12-14).

## Acceptance Criteria

- [ ] A seam sentence with an unregistered ask and a destination fails the gate (evasion recorded as caught)
- [ ] Two ask classes sharing a trigger token fail the gate (evasion recorded as caught)
- [ ] A step-skill folder missing from `skillNames`, `doingSkills` or the hygiene scan trees fails a check
- [ ] A list entry with no folder fails the same check
- [ ] The exemption list is defined once and names `tddux-coach` with its reason
- [ ] A hand-off or hand-back outside the declared edge set fails the gate
- [ ] The shipped impasse hand-back from the green owner to `tddux-red` is read as an allowed edge
- [ ] Every new rule's evasion entries are reported as caught
- [ ] CI mutation for the changed gate files reports 100
- [ ] `git diff <phase base>..HEAD -- plugins/tddux` is empty
- [ ] `check-rgr-routing.ts`, `check-skills.ts` and `check-hygiene.ts` exit 0 on the shipped tree

## Edge Coverage

**Coverage:** 14/14 applicable edges resolved - 0 unresolved

| Category | Requirement | Status | Resolution / Reason |
|----------|-------------|--------|---------------------|
| empty | R1 | backstop | A surface with no destination-affirming sentence yields no FAIL row: held-out test |
| adjacency | R1 | backstop | A sentence covered by two classes passes R1 (collision is R2's concern): held-out test |
| encoding | R1 | backstop | Sentences are read over whitespace-flattened text (`flatten`), so a line break inside a sentence does not hide it: held-out test |
| adjacency | R2 | covered | A token inside a longer word ("structure" in "restructure") counts as a collision (AC 2) |
| empty | R2 | backstop | A class with no token is a registry error, not a pass: held-out test |
| ordering | R2 | backstop | A collision is reported once per pair, whatever the registry order: held-out test |
| case | R2 | backstop | Matching is case-insensitive, as the drift check reads text: held-out test |
| empty | R3 | covered | A list entry with no folder fails (AC 4) |
| adjacency | R3 | backstop | A folder that is not a skill (no `SKILL.md`) is not a step skill: held-out test |
| ordering | R3 | backstop | List order does not matter; sets are compared: held-out test |
| adjacency | R4 | covered | A forward hand-off phrased as a hand-back (or the reverse) is checked against the edge set of its own kind (AC 6) |
| empty | R4 | backstop | A skill with no hand-off still meets its floor of 0: held-out test |
| case | R4 | backstop | Slugs are lowercased before the edge lookup, as `forwardHandoffsIn` does: held-out test |
| boundary | R5 | covered | Mutation score 100 exactly; 99 fails the criterion (AC 9) |

## Prohibitions (must-NOT)

**Coverage:** 4/4 applicable prohibitions resolved - 0 unresolved

| Prohibition (must-NOT statement) | Requirement | Status | Verification / Reason |
|----------------------------------|-------------|--------|------------------------|
| MUST NOT change any file under `plugins/tddux/` | R6 | resolved | test: `git diff <phase base>..HEAD -- plugins/tddux` empty |
| MUST NOT hard-code `tddux-green` into a skill list ahead of the rename | R3 | resolved | test: the both-ways folder check fails on a list entry with no folder |
| MUST NOT resolve a token collision by editing shipped text | R2 | resolved | test: the R6 diff check |
| MUST NOT loosen an existing gate rule or floor to make a new rule pass | R4 | resolved | judgment: code review of the diff against the 0.1.1 rules and `handoffFloor` |

## Ambiguity Report

| Dimension          | Score | Min  | Status | Notes |
|--------------------|-------|------|--------|-------|
| Goal Clarity       | 0.90  | 0.75 | met    | Four named failure modes, gate green on 0.1.1 |
| Boundary Clarity   | 0.88  | 0.70 | met    | Rename and new text explicitly in Phases 31-33 |
| Constraint Clarity | 0.80  | 0.65 | met    | Tooling, mutation runner, lock and review rules named |
| Acceptance Criteria| 0.85  | 0.70 | met    | 11 pass/fail criteria |
| **Ambiguity**      | 0.14  | <=0.20 | met  | |

## Interview Log

| Round | Perspective | Question summary | Decision locked |
|-------|-------------|------------------|-----------------|
| 1 | Researcher | What does the gate read today? | Closed registry, three closed lists, one forward phrase (measured at HEAD) [auto] |
| 2 | Simplifier | Does the fold remove any Phase 30 work? | Only the green-to-TPP consult edge; the both-ways list check is added so the removed name cannot linger (Lars 2026-12-14, "1-4: OK") [auto] |
| 3 | Boundary Keeper | Which green owner name do the edges use in Phase 30? | `tddux-tpp` until Phase 31 renames it; the edge set is declared by role, keyed on today's names [auto] |
| 3 | Boundary Keeper | Are future hand-backs declared now? | Yes: an allowed but unused edge fails nothing, and Phases 31.1-33 then add text without a gate change [auto] |
| 4 | Failure Analyst | What if the shipped registry already collides? | Resolve in registry tokens only; shipped text stays unchanged [auto] |

---

*Phase: 30-routing-gate-for-the-green-owner*
*Spec created: 2026-12-14*
*Next step: /gsd-discuss-phase 30 --analyze --auto -- implementation decisions (how to build what's specified above)*

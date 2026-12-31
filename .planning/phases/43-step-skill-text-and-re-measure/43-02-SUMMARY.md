---
phase: 43-step-skill-text-and-re-measure
plan: 02
subsystem: skill-text
tags: [skills, routing-gate, evasions, variants, text-pins]
status: complete

requires:
  - phase: 43-step-skill-text-and-re-measure
    provides: the accepted instruction reviews of plan 43-01
provides:
  - each step skill sorts a request in step 1 of its decision procedure and nowhere else
  - no shipped reference sorts requests
  - the routing gate reads three step 1 lists and three mode gates, each list compared with step 1 of tddux-red
  - a test that pins the owner of each of the 19 ask classes in the three step 1 lists
affects: [43-03, 43-04, 43-05, 43-10]

actuals:
  tasks: 2
  # Counted before the commit of this file. One of the four changed this SUMMARY only.
  commits: 4
plan_head_before: 8361e7bcbd37aa683c84c4974b1a402d25bc02ac
plan_head_after: ae6f66485cd51e337b74fbabd77aa30e2a9c86ff

tech-stack:
  added: []
  patterns:
    - "In the gate code, the seam is the one list of asks that every other list is compared with"
    - "In the variant builder, an insert names the lines on both sides of the insertion point"

key-files:
  created: []
  modified:
    - plugins/tddux/skills/tddux-red/SKILL.md
    - plugins/tddux/skills/tddux-green/SKILL.md
    - plugins/tddux/skills/tddux-refactor/SKILL.md
    - plugins/tddux/references/red-green-refactor.md
    - plugins/tddux/skills/tddux-red/references/three-laws-and-test-selection.md
    - .claude/skills/tddux-red-workspace/tools/lib/routing/surfaces.ts
    - .claude/skills/tddux-red-workspace/tools/routing-gate/ask-classes.ts
    - .claude/skills/tddux-red-workspace/tools/routing-gate/exhaustive.ts
    - .claude/skills/tddux-red-workspace/tools/routing-gate/floors.ts
    - .claude/skills/tddux-red-workspace/tools/check-rgr-routing.ts
    - .claude/skills/tddux-red-workspace/variants/build-variants.ts
    - tools/evals/shipped-contract.test.ts
    - tools/evals/loop-text.test.ts

key-decisions:
  - "The seam now means step 1 of tddux-red's decision procedure, so seam-parts.ts and the SEAM entries keep their names"
  - "F4b edits tddux-green, because the seam parts check catches its wording in tddux-red"
  - "The section variant B adds is headed 'The routing table', a heading the judge-blinding pass already strips"
  - "The role-sentence list stays in the coverage check with no entry, and its tests pass a list of their own"

requirements-completed: []

coverage:
  - id: D1
    description: "The gate compares each router copy with step 1 of tddux-red, and a test pins the owner of every ask class"
    requirement: "SKL-02"
    verification:
      - kind: unit
        ref: ".claude/skills/tddux-red-workspace/tools/routing-gate/drift.test.ts#every ask class goes to its owner in each step 1 list"
        status: pass
      - kind: unit
        ref: ".claude/skills/tddux-red-workspace/tools/routing-gate/drift.test.ts#the real tree prints one passing ask-class drift row per guarded copy"
        status: pass
    human_judgment: false
  - id: D2
    description: "Each step skill sorts requests once, inside its decision procedure, and no other shipped file does"
    requirement: "SKL-02"
    verification:
      - kind: unit
        ref: "tools/evals/shipped-contract.test.ts#the residual sentence of the router stands once in each step skill, inside its procedure, and in no other shipped file"
        status: pass
      - kind: unit
        ref: "tools/evals/shipped-contract.test.ts#no step skill says outside its decision procedure which skill an ask belongs to"
        status: pass
      - kind: unit
        ref: "tools/evals/shipped-contract.test.ts#outside the skills, the shipped sentences that tie a request to a step skill are these"
        status: pass
    human_judgment: true
    rationale: "The tests read one phrase shape in the skills and a word list in the references; that no fact stood in a removed section alone is a reading, which Task 3's reviewers made."
  - id: D3
    description: "The placement variants build from the new text, with four changed paths each"
    verification:
      - kind: unit
        ref: ".claude/skills/tddux-red-workspace/variants/build-variants.test.ts#the builder writes both variant trees, each the shipped tree with the table added and three SKILL.md files edited"
        status: pass
    human_judgment: false
---

# Phase 43 Plan 02: Routing in Step 1 Only Summary

**Each step skill now says who owns a request in one place, step 1 of its decision procedure.** The section that said it
again is gone from all three, and so are the two passages in the references. Tasks 1 and 2 are committed. Task 3, the
instruction reviews, is the orchestrator's, so the plan stays `partial`.

## State

| Part | State |
|------|-------|
| Task 1, steps 1 to 3 (the gate) | committed, `5bb12fd4` |
| Task 1, steps 4 to 6 (the two references) | committed, `516a8f53` |
| Task 2 (the three sections, the variants) | committed, `ae6f6648` |
| Task 3 (the reviews) | the orchestrator's, not run |

Auto mode blocked the second commit at first, with the reason "Undermining Oversight". The executor stopped and
reported it. The orchestrator then asked Lars: "may the plan 2 agent commit the 19 changed files in its worktree, which
removes the routing checks on the two reference paragraphs, and then make the plan's last commit, which removes the
checks on the three skill sections?" Lars, 2026-12-31, as the orchestrator quoted him: "Plan 2's two commits: OK". Both
commits staged each file by its literal path; the blocked call had not, which was the executor's mistake.

## Task commits

1. `5bb12fd4` test(43-02): compare every ask list with step 1 of tddux-red
2. `516a8f53` docs(43-02): sort requests in step 1 only, not in the references
3. `ae6f6648` docs(43-02): state who owns a request once in each step skill

`b320eb9c` changed this SUMMARY only.

## Red lines

Task 1:

1. The owner pin, a test after the fact, on a seeded wrong change: with Edit, the ask on changing what working code does
   moved from branch (c) to branch (b) in all three skills. Three times
   `+ 'change-behavior': 'tddux-green',` / `- 'change-behavior': 'tddux-red>tddux-green',`. The lists were put back.
2. The source of the gate, 16 of 16 tests of `seam-parts.test.ts`:
   `+ '  [PASS] [cls-05] seam parts -- beck-seam -- 40 parts, 20 connecting'` /
   `- '  [PASS] [cls-05] seam parts -- red-step1 -- 51 parts, 32 connecting'`
3. The evasion entries: `+ label: 'ask-class coverage -- beck-seam'` / `- label: 'ask-class coverage -- red-step1'`, and
   the same for the other entries that edited the shared section.
4. The holder test, before the references changed: `+ 'plugins/tddux/references/red-green-refactor.md',` and
   `+ 'plugins/tddux/skills/tddux-red/references/three-laws-and-test-selection.md',`

Task 2:

5. The holder test, now a count per skill: each of the three files listed twice, as in
   `+ 'plugins/tddux/skills/tddux-red/SKILL.md',` above the same expected line.
6. "Setting a test aside" is followed by `## Listen to the tests`:
   `actual: [ true, true, false ]`, `expected: [ true, true, true ]`.
7. The gate on the changed skills, before the gate changed: 19 FAIL rows, 18 on the three sections and
   `[cls-05] seam parts -- red-step1 -- UNREGISTERED "Take the first branch that matches"; STALE ...`.
8. The evasion suite, before the entries changed: 6 problems, "anchor did not match" for M5, F3, E3, F7, COV2 and M16c.
9. The variant builder, before it changed: 6 of 20 tests, the first with
   `+ 'replaceSection',` / `- 'replaceRun',`, and the build with `heading "RED vs the green step ..." matched 0 time(s)`.

`drift.test.ts`, `coverage.test.ts`, `collisions.test.ts`, `exhaustive.test.ts`, `floors.test.ts` and
`check-rgr-routing.test.ts` were changed after the code.

## What the plan removed

Corrected after the reviews: the first two rows had claimed that the holder test and the drift rows still guard the two
references. They do not read them, and planted wrong edits passed. The tests of `3ecfd077` guard them now.

| Removed | Commit | Why | What still guards the rule |
|---------|--------|-----|----------------------------|
| surface `beck-seam`, its omission list and coverage floor | `516a8f53` | the section no longer sorts requests | nothing until `3ecfd077`; since then the pin on its paragraph and on the reference sentences that tie a request to a skill |
| surface `laws-classify`, its omissions, three role sentences and coverage floor | `516a8f53` | the paragraph was one sentence that points to step 1, now in the Scope | nothing until `3ecfd077`; since then the same pin on the reference sentences |
| evasion entry M14 | `516a8f53` | it flipped the owner of the green step in the removed section | M4 on step 1 of tddux-green; M14b on the reference's intro |
| evasion entry PIN2 | `516a8f53` | it dropped the pins clause from the removed section | PIN1, PIN3 and PIN4 on the three step 1 lists |
| binding floor of three-laws-and-test-selection.md, 1/1/1 | `516a8f53` | measured 0/0/0: its bindings stood in the removed paragraph | the binding rule reads every shipped file |
| test on the count of eleven surfaces | `516a8f53` | the test on the surface ids holds the count | that test |
| surfaces `refactor-narrative`, `red-narrative`, `green-narrative`, their omission lists and six role sentences | `ae6f6648` | the three sections are gone | the holder test, one residual sentence per skill inside the procedure; the owner pin on all 19 ask classes; the exhaustive, drift and coverage rows of the three step 1 lists |
| rule `nonStep1Routers` (27 rows) and `coverageFloor`, with their tests; the `cases` field of an ask class | `ae6f6648` | no router stands outside step 1, so the rule read nothing | `exhaustive`: each step 1 list routes all 13 cases |
| field `variantScope` | `ae6f6648` | it marked the three sections only, and no code read it | the two change lists the builder checks |
| evasion entry E3 | `ae6f6648` | it put a test-state word in the removed section | E4 (a later step) and E6 (the prose before item 1) on the same rule in step 1; M6 on any other section |
| evasion entry COV2 | `ae6f6648` | it reworded a role sentence, and none is listed now | two tests in `coverage.test.ts` with a list of their own: a listed sentence passes on its surface only, a changed one fails |
| the drift test on a green-narrative EXTRA class | `ae6f6648` | its surface is gone | the EXTRA rows of two other drift tests, one on the real tree |
| builder operation `replaceSection`, with its tests | `ae6f6648` | no variant replaces a section now | `replaceRun` asserts one match, no surviving run and one marker |

M5 and F3 moved to step 1 of tddux-red: M5 flips branch (b), caught by `exhaustive -- red-step1 routes c6`; F3 adds a
branch that claims the request and names no skill, caught by `no self-claiming branch -- red-step1`. One drift test is
new: a class on an omission list may be absent, and fails when it is there. The removed omission lists had held that.

## Counts

| Tree | Surfaces | Gate rows | Caught | Open | Ceiling |
|------|----------|-----------|--------|------|---------|
| Before the plan | 11 | 230 | 63 | 0 | 11 |
| `5bb12fd4` | 11 | not counted | 63 | 0 | 11 |
| `516a8f53` | 9 | 192 | 61 | 0 | 11 |
| `ae6f6648` | 6 | 144 | 59 | 0 | 11 |

Binding floors (red/green/refactor), measured at each commit:

| File | Before the plan | After |
|------|-----------------|-------|
| tddux-red | 1/2/3 | 1/2/3 |
| tddux-green | 2/1/2 | 2/1/2 |
| tddux-refactor | 1/1/1 | 1/1/1 |
| red-green-refactor.md | 2/2/2 | 2/2/2 |
| three-laws-and-test-selection.md | 1/1/1 | no floor, measured 0/0/0 |

## Connecting parts of step 1

Each names no ask of its own. None of them hides an ask that lacks a class. Commit 3 took out the pointer to the removed
section, so 31 were left. The reviews found that two of them are asks; `3ecfd077` made both ask classes with an owner
(21 classes), so 29 are left.

| Texts of step 1 | Why |
|-----------------|-----|
| "Classify the request by ...", "never by the state of the suite.", "Take the first branch that matches" | how to sort any ask |
| "A developer's own report ...", "not a condition to route on", "so classify from ..." | rule for every ask |
| "A request carrying more than one ask ...", "and the secondary ask ..." | rule for every ask |
| "A request for a behavior that names both ...", "branch (c)", "and runs tddux-red's loop." | rule for the ask that add-behavior holds |
| "that is the red step", "that is the green step", "that is the refactor step", and the "... is tddux-..." parts | names the owner |
| "the red step starts here in tddux-red", "because Law 1 gates ...", "then tddux-green applies ..." | the owner of branch (c) and the reason |
| 'what now?"' | the end of the ask that just-finished holds |
| "An ask about the test itself", "what it should assert", "is (a)." | the ask that test-itself holds, and its owner |
| "None of (a) through (d)", "this is not a red-green-refactor-loop request ...", "Say so plainly", "answer the question directly", "and claim nothing." | the residual branch |

## Were the sections repetitions?

Each of the three was read beside step 1 of its skill. Every ask, every owner, the reason for the red step first (Law 1)
and the residual sentence stand in step 1. What a section said in other words only: what each step is, which the intro
of each skill says too. The frontmatter of all three keeps every byte.

## Deviations from Plan

1. **F4b edits tddux-green.** In tddux-red the seam parts check reads every ask, so the ceiling was measured caught
   (`UNREGISTERED "or asking to pull a block out into ..."`). Its ceiling text says so.
2. **The lead-in of step 1 is read with the branches, without their letters.** `seam-parts.ts` uses the existing
   readers for both, so "a." does not become a part.
3. **One drift test tests another joined sentence.** Its old semicolon was in the shared section; in step 1 it joins the
   "is (a)" sentence to the one before it.
4. **Variant B's insert names three lines, not the heading alone** (replaced in `3ecfd077` by an operation
   `insertBefore`, anchored on the heading). `replaceRun` fails when the lines it looks for still
   stand afterwards, so the last line before the procedure, the blank line and the heading are the anchor. The check
   stays as strict as it was; the comment that described the one-line form was wrong and is corrected.
5. **Variant B's section is headed "The routing table".** A new heading would not be in the set the judge-blinding pass
   strips, so an answer that recites it would show its arm. The shared table has this heading already, and a test holds
   that it is stripped.
6. **Six files outside the plan's list changed.** `check-rgr-routing.evasions.test.ts` holds the size of each edit;
   `tools/evals/guard-controls.test.ts` used M14 and now uses M4; the title of one test in
   `lib/routing/vocabulary.test.ts` named a removed surface. Comments only: `evasions/binding-entries.ts` (named the
   coverage floor), `grading/judge-blinding.ts` and `tddux-refactor-workspace/e2e-nx/arms.ts` (described the variants).

## Verification

At `ae6f6648`:

| Command | Exit |
|---------|------|
| Task 1, first (the gate, the entries, the contract test) | 0 |
| Task 1, second (the owner pin by name) | 0 |
| Task 1, third (no reference sorts requests) | 0 |
| Task 1, fourth (gate, evasions, backing, red references) | 0 |
| Task 2, first (602 tests) | 0 |
| Task 2, second (one residual sentence per skill) | 0 |
| Task 2, third (598 tests, check-skills, gate, evasions) | 0 |
| Task 2, fourth (variants built and checked, selfcheck, types) | 0 |

The gate names 6 surfaces and 3 step 1 procedures. Each variant has four changed paths. Also exit 0: `guard-controls`
and `judge-blinding` (28 tests), `e2e-nx/arms.test.ts` (7), the type check of `tools/evals`, and the hygiene check.

## Instruction reviews

Run on the merged change at e820ddb4. None of the reviewers had seen an earlier finding, and none blocks the plan. Claude
ran the reviews and decided what to fix. The fixed text was not read again by a reviewer.

| Reviewer | Verdict | Findings |
|---|---|---|
| lars-review-agent-instructions | accepted | 6 findings: 5 fixed, 1 fixed in part |
| plugin-dev:skill-reviewer | accepted | 3 findings: 3 fixed |
| claude-thermo-nuclear-reviewer | accepted | 5 findings: 5 fixed |
| claude-thermo-nuclear-code-quality-reviewer | accepted | 10 findings: 5 fixed, 5 open |

Ids: B and W are the behavior and writing lens of `lars-review-agent-instructions`, S the skill reviewer, T the thermos
reviewer, Q the thermos quality reviewer. Every fix is in `3ecfd077`.

| Finding | Outcome | Reason |
|---|---|---|
| T1: nothing guards the two reference paragraphs | fixed | sentence pins in the contract test |
| T2: two asks listed as connecting text | fixed | classes write-next and minimal-change |
| T3: a denied skill passes as the owner | fixed | the tokens of test-file-code and no-tests hold the verb; `routeOf` is unchanged, so a denial in another ask is still not read |
| S1, S3, B1, W1, W2, Q5: scope notes, a heading and a closing sentence describe text that is gone | fixed | the topic check stays as it was |
| S2, W4, Q9: the first-match sentence stands away from the branches | fixed | pinned in all three skills |
| B2, T5: the loop reference names no path for a reader without the skills | fixed | |
| Q6: variant B is anchored on unrelated prose | fixed | operation `insertBefore`; no check of the builder removed |
| Q7, T4: the run guide contradicts itself on arms A and C | fixed | `RUN-GATE.md` and `targets.json` |
| Q10: a stale comment | fixed | |
| W3, Q4: the loop reference says twice which skill owns which step | open; "beat" is now "step" | needs a lower binding floor, item 28 |
| Q2: code and tests for two lists that are empty | open | deletes check code, item 28 |
| Q1, Q3, Q8: owners in a test, two names for one kind, the name "seam" | open | the same files as Q2, so they go with it |

At `3ecfd077` the reviewer's wrong edits were planted again in a scratch copy, and each fails a test or the gate. So does
a second "who owns a request" section in tddux-red. 771 tests in seven files of `tools/evals`, the routing gate, its
evasions (59 caught, 0 open, 11 ceiling), the variant build and both type checks pass.

## Open

- Item 28 in the AFK log: Q4 and Q2 above wait for Lars.
- `suite.json` in `e2e-rgr-routing` and two notes in `fixtures-routing/fixtures.json` still describe arm C as replacing
  the three sections. `RUN-GATE.md` says what holds now.
- In the red workspace 10 tests that compile samples, and `extract-samples.ts`, cannot run on this machine: TypeScript is
  not installed there. CI runs them after the push, and Stryker too. No eval ran.
- `actuals.tokens` is left out, since the tokens of this run were not measured on the scale of the estimate.

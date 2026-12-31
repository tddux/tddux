# Requirements: tddux -- v0.2.1 (Debt and hardening)

**Defined:** 2026-12-20
**Core Value:** The green step makes the one failing test pass with the simplest change that is enough, changes
production code only, and runs all the tests; the transformation-priority choice must be correct and usable (see
PROJECT.md).

Scope: option A of Claude's 2026-12-20 options. Lars, 2026-12-20: "1-2: OK" (the milestone summary as written,
research skipped) and "3: Include" (IR-13). Sources: backlog 999.6-999.10 in ROADMAP.md,
`evals/results/green-36/FINDINGS.md`, `.planning/v0.2.0-LARS-REVIEW.md`, the archived v0.2.0 phase files, and
`28-INSTRUCTION-REVIEW.md` (IR-13). Every paid run below waits for Lars's yes on its count and cost.

## v0.2.1 Requirements

### Measure the shipped text (MEAS)

- [ ] **MEAS-01**: The shipped-text fixes that landed after the release run (REL 9c253d50, the D-06 and review-round
  fixes) are measured by one eval run on Opus 5.6 and Sonnet 5.6 against the EVAL-03 pass rule, and the result is
  recorded beside the release run. (Models: Lars, 2026-12-31, "Always use Opus 5.6 and Sonnet 5.6, not 5.5"; the
  release run used 5.5.)

### Undo checks (UNDO)

- [x] **UNDO-01**: Every undo in the green step is checked against the file's before-hash, and a run that leaves a
  file differing from it is reported as an incomplete undo.
- [x] **UNDO-02**: The aggregate's undo list counts only runs that wrote a GREEN line.

### Eval cases (CASE)

- [ ] **CASE-01**: The not-open and loop-prep catalog cases make the code need the collaborator while the new test
  does not pass it, and the loop-prep prompt starts `tddux-red`'s loop with a behaviour request.
  Changed 2026-12-31 (Lars, "Item 14, 18, 22, 23: OK"; D-32 in 43-CONTEXT.md): two blind readers rejected the premise,
  and the green now hands a passed collaborator on. A case measures that in Phase 43 (plan 43-11). The loop twin and a
  test that does not pass the collaborator get no case; CASE-01 is complete once the hand-on case has run (Lars,
  2026-12-31, "Case-01 done: OK").
- [x] **CASE-02**: The Word Wrap spent-budget case is redesigned so its premise holds under the kept reuse rule
  (Lars, 2026-12-19, "1-6: OK" item 6). Changed 2026-12-31 (Lars, same answer): recorded as not provable and closed
  without a case (42-PREMISES.md).
- [x] **CASE-03**: A near-miss routing case checks that a request near the green step but outside it does not load
  `tddux-green`.
- [x] **CASE-04**: A case covers a DI-registered fake, and a case covers a red test that passes a new argument
  (36-13-INSTRUCTION-REVIEW.md V5 and V6).
- [x] **CASE-05**: A coach case covers a next green that is a change kind (37-04 F2), and a trigger eval runs before
  any kind question is added to the `tddux-coach` description (W1).

### Step-skill text (SKL)

- [ ] **SKL-01**: `tddux-green/SKILL.md` holds its decision procedure inside its first 5,000 tokens, with step 4 as
  one ordered list, `kinds.md` split into kinds and situations, and headed "Doing the step" paragraphs; its eval run
  (about 5 USD) shows no pass rate below the release run beyond run noise.
- [ ] **SKL-02**: Each fact in the step skills has one home: no capitals as emphasis, and no copied test-command,
  routing, collaborator or deviation rules.
- [ ] **SKL-03**: The round 7 maintainability findings of 36-13-INSTRUCTION-REVIEW.md (Q1-Q7) are fixed or declined
  with a reason: one home for the passed-or-not routing and for level 3, a shorter check 5 default sentence, one pin
  per rule.
- [ ] **SKL-04**: The coach heading "Transformations are a heuristic" names the classification it holds, or the
  reason it does not is recorded (37-04 S3).
- [ ] **SKL-05**: The cost of a fast-suite run before the change is measured, and the decision to add or not add it is
  recorded with that number (G3-bug m2).

### Eval harness and tooling (HARN)

- [x] **HARN-01**: Grader specs live in one record, spend is computed in one module, and the Phase 29 spike code is
  retired, with every suite green.
- [x] **HARN-02**: The workspace-tool refactors deferred from the milestone review (G2 majors and minors) are done
  with their tests green.
- [x] **HARN-03**: Round 3's Low items are fixed: `min` per case or the snapshot held out (bug R3-1), the red spec's
  fixed API (bug R3-3), and quality R3-1 to R3-4.
- [x] **HARN-04**: The phase 37 review's Info items IN-01 to IN-04 and grader notes G4 F6, W2 and W5 are fixed or
  declined with a reason.
- [x] **HARN-05**: The post step's git calls run with `-c core.fsmonitor=false`.

### Eval session safety (SEC)

- [x] **SEC-02**: A slim eval session refuses a command outside its suite's allow list instead of passing it to the
  auto-mode classifier (AR-36-04, T-36-35).
- [x] **SEC-03**: The command-source deny list refuses the `.exe` and `.cmd` spellings (`npx.exe`, `npm.exe` and the
  rest), each with a table-test row (36-SECURITY.md Residual R1).

### Git-undo guard (GUARD)

- [x] **GUARD-01**: A spike of about 1 USD settles the arm and disarm timing, the snapshot path, and whether a
  marketplace-installed plugin's mod loads without a consent prompt; its verdict is recorded before the guard is
  planned.
- [x] **GUARD-02**: While a tddux step runs, an undo of uncommitted work through git (`checkout -- <path>`, `restore`,
  `stash`, `reset`, `clean`, `switch --discard-changes`) is refused or leaves the work recoverable.
- [x] **GUARD-03**: Git commands outside a tddux step are never checked by the guard.

### Oracle read ban (ORCL)

- [x] **ORCL-01**: The oracle setups of the Nuenen and OOdour projects are studied through their sessions or their
  committed agent and hook files, never their `.oracle/` folders, and the guard choice is recorded with what it took
  from them.
- [x] **ORCL-02**: An agent other than `oracle` and `oracle-reviewer` that reads `.oracle/` through Read, Grep, Glob or
  Bash is refused.
- [x] **ORCL-03**: The `oracle` and `oracle-reviewer` agents still read `.oracle/`.

### Eval inputs (INP)

- [x] **INP-01**: The srvx apply suites run on a template at an upstream srvx commit whose `package.json` allows
  patched `undici`, `cross-spawn` and `minimatch`, as new suite versions under SEC-01's rule, with recorded runs
  keeping their inputs.
- [x] **INP-02**: The 25 Dependabot alerts on the old srvx lockfile are closed.
- [x] **INP-03**: The gilded-rose kata lockfile is committed in this repository, byte-identical with its sha256 pin,
  and the templates' `lockfile.from` points at it, so a fresh clone starts a gilded-rose run.

### Routing registry (REG)

- [x] **REG-01**: An ask added to the seam but not to the ask-class registry is reported, and a registry token does
  not match an unrelated sentence (IR-13).

## Future Requirements

- Backlog 999.1 (`tddux-audit`, `tddux-review`, agent-loop cost), 999.2 (bulk-step mode), 999.3 (`tddux-red` depth),
  999.4 (`tddux-refactor` for test code).
- ADV-01 type-level RED, ADV-02 property-based RED, FUT-OUTSIDE-IN, FUT-02 multi-language examples, FUT-04 Kerievsky
  split, FUT-METZ-REFACTOR.
- A baseline paid run on the new srvx suites beyond what INP-01 needs to show they run.

## Out of Scope

| Feature | Reason |
|---------|--------|
| New skills or new step behaviour | This milestone pays debt; feature work starts in a later milestone (option B onward) |
| npm packaging | The git-based marketplace install is enough |
| Reading `.oracle/` in other projects | ORCL-01 studies their committed agent and hook files only |
| Re-running cases the redesign does not touch | Only changed cases and MEAS-01 spend money |

## Traceability

| Requirement | Phase | Status |
|-------------|-------|--------|
| MEAS-01 | Phase 43 | Pending |
| UNDO-01 | Phase 41 | Complete |
| UNDO-02 | Phase 41 | Complete |
| CASE-01 | Phase 43 (moved from 42) | Pending |
| CASE-02 | Phase 42 | Complete |
| CASE-03 | Phase 42 | Complete |
| CASE-04 | Phase 42 | Complete |
| CASE-05 | Phase 42 | Complete |
| SKL-01 | Phase 43 | Pending |
| SKL-02 | Phase 43 | Pending |
| SKL-03 | Phase 43 | Pending |
| SKL-04 | Phase 43 | Pending |
| SKL-05 | Phase 43 | Pending |
| HARN-01 | Phase 41 | Complete |
| HARN-02 | Phase 41 | Complete |
| HARN-03 | Phase 41 | Complete |
| HARN-04 | Phase 41 | Complete |
| HARN-05 | Phase 39 | Complete |
| SEC-02 | Phase 39 | Complete |
| SEC-03 | Phase 39 | Complete |
| GUARD-01 | Phase 38 | Complete |
| GUARD-02 | Phase 40 | Complete |
| GUARD-03 | Phase 40 | Complete |
| ORCL-01 | Phase 38 | Complete |
| ORCL-02 | Phase 40 | Complete |
| ORCL-03 | Phase 40 | Complete |
| INP-01 | Phase 39 | Complete |
| INP-02 | Phase 39 | Complete |
| INP-03 | Phase 39 | Complete |
| REG-01 | Phase 41 | Complete |

**Coverage:**
- v0.2.1 requirements: 30 total
- Mapped to phases: 30 (Phase 38: 2, Phase 39: 6, Phase 40: 4, Phase 41: 7, Phase 42: 5, Phase 43: 6)
- Unmapped: 0

---
*Requirements defined: 2026-12-20*
*Last updated: 2026-12-20 after the v0.2.1 roadmap (traceability filled, Phases 38-43)*

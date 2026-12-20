# Requirements: tddux -- v0.2.0 (tddux-green skill)

**Restated 2026-12-14** after Lars ruled the full fold (Phase 29, `29-DECISION.md`): `tddux-tpp` folds into
`tddux-green`. Lars 2026-12-14, "1-4: OK" and "1: OK" on Claude's recommendations: the milestone becomes `v0.2.0`;
Phase 31 splits into "Fold rename" and "Green owner behaviours" (31.1); the requirements Claude's recommendation named
-- SPLIT-03, GATE-03, GRN-02, GRN-03, GRN-05, EVAL-03 and DOC-01 -- are restated for one green skill; the Phase 29
full-fold routing suites stay and the other arm suites go; every green ends with one GREEN line form with no TPP rank
number (GRN-04, as in option B's example, deviation reason in plain words included). Claude's reading, restated in the
same pass: GRN-01 (the owner's name) and GATE-02 (the skill-list check both ways, so the removed `tddux-tpp` cannot
linger). The text below the header records the requirements as restated; the confirmations quoted next describe the
original 2026-12-13 set.

**Defined:** 2026-12-13. Confirmed by Lars 2026-12-13, verbatim: "1-5: OK" -- on Claude's recommendations, which
were: (1) approve these requirements; (2) approve the unmetered spike preparation now, with the metered spend decided
once the exact run count and cost are shown; (3) the book-backed skip budget in PREP-02; (4) a TPP-naming request goes
straight to `tddux-tpp` (A1), confirmed by the spike; (5) the green owner loads `tddux-tpp` whole (GRN-02). On (6), the
Core Value, Lars 2026-12-13: "Consult the oracle on other sources looking for guidance on something like the TPP
transformations/steps" (results in `.planning/research/ORACLE-tpp-like-*.md`), then "Use the oracle reviewer to
align with Robert C. Martin on TDD GREEN and TPP", then "1-3: OK" and "4-5: Defer to later milestones" on Claude's
recommendations (`.planning/research/core-value-draft.md`): (1) a Martin-aligned Core Value (since replaced, below);
(2) add Martin's rewind exit to `tddux-tpp`'s procedure (GRN-05, a second GRN-02 exception); (3) keep the shipped
no-refactoring-on-red rule; (4) transformations with all tests green and (5) choosing the next test by priority are
deferred (Future Requirements). Then "1: OK" to a blended Core Value reviewed against every oracle authority, "1-2: OK"
on its two open choices, and "1: OK" to the final wording (`.planning/research/core-value-blended-reviews.md`).
**Core Value:** The green step makes the one failing test pass with the simplest change that is enough, changes
production code only -- never the failing test or its expected values -- and runs all the tests. The move follows
confidence: the obvious implementation for a small, sure step; a hard-coded result when unsure; a second example when
even the general form is unclear. When passing the test needs the code to handle more cases, `tddux-green` picks the
transformation by TPP's priority order, which is rough and may vary by language; when only a low-priority
transformation would pass, a simpler test comes first if one exists. Production code never recognizes the failing
test's own inputs to stand in for a general rule; a separate branch for a genuinely distinct case whose shared form is
not yet clear is allowed. Greens that do not generalize -- an error path, a data or config change, reuse of existing
code, a fix in place -- follow their own references. Changing structure with behaviour unchanged, in application or
test code, is refactoring and happens on a green bar, including replacing a hard-coded result while every test
already passes.

Sources: `.planning/research/SUMMARY.md` (options, phases, open questions Q1-Q7), the seven `ORACLE-*.md` answers
(highest authority, Lars 2026-12-13), FEATURES.md (GD, GK, ST, PR ids in brackets), PITFALLS.md, STACK.md, and the
field triage `.planning/research/lz-tdd-field-triage-2026-11-24.md` (theme D). Lars 2026-12-13: "Setting
user-invocable: false on tddux-tpp and making the release 0.2.0 would be acceptable if that's a recommended direction".

## v0.2.0 Requirements

### Split decision (SPLIT)

- [x] **SPLIT-01**: A trigger-split spike compares at least three packaged variants -- "Separate, green consults TPP"
  (A1 descriptions), "Separate, TPP consult-only" (`user-invocable: false`) and "Full fold (rename)" -- on a green-ask
  case set (generic make-pass, TPP-named, each green kind, scaffolded twins), skill-fired on Opus 5.5 and Sonnet 5.5.
  The metered run waits for Lars's spend approval; the unmetered preparation does not [Q1, Q6]
- [x] **SPLIT-02**: The split decision is recorded with its evidence, the flip rule, the command decision (keep
  `/tddux:tddux-tpp` or `user-invocable: false`) and the release label it implies (0.1.2 or 0.2.0) [Q1, Q3, Q7]
- [x] **SPLIT-03**: The three step-skill descriptions fit the 1,536-character cap with `tddux-green` named in the
  sibling exclusions; `tddux-green`'s description carries the generic "minimal change makes a failing test pass"
  claim and the TPP-named triggers (PITFALLS 4; restated 2026-12-14 for the full fold)

### Routing gate first (GATE)

- [x] **GATE-01**: The ask-class registry fails on an unregistered ask class in routing text (IR-13 reverse check),
  and a token-collision check fails when two skills claim the same trigger token
- [x] **GATE-02**: `skillNames`, `doingSkills` and the hygiene scan trees are checked both ways against the folders
  under `plugins/tddux/skills/`, so a new or renamed skill tree cannot sit outside the ASCII, email-allowlist and
  no-verbatim scans, and a removed one cannot linger in them
- [x] **GATE-03**: The one-forward-hand-off table becomes a set of allowed edges among `tddux-red`, `tddux-green` and
  `tddux-refactor`, including hand-backs (impasse, preparation, superseded expectation), and the gate reads the
  hand-back phrase (restated 2026-12-14: no green-to-TPP consult edge after the full fold)
- [x] **GATE-04**: Every new gate rule has evasion fixtures and scores mutation 100 in CI

### Green owner and routing (GRN)

- [x] **GRN-01**: `tddux-green` (the renamed `tddux-tpp`, SPLIT-02) owns branch (b) of every router copy, the seam,
  the corpus and the hand-off tables; `tddux-red`'s loop hands each RED to it
- [x] **GRN-02**: `tddux-tpp` is renamed `tddux-green`, and its TPP procedure and references move unchanged except
  for the skill's name, paths and routing lines, checked against 0.1.1 at the end of Phase 31 [Q4] (restated
  2026-12-14 for the full fold; the check is a Phase 31 gate, not a standing one: later phases change the skill on
  purpose, and EVAL-03's release re-run measures those changes)
- [x] **GRN-03**: One-way flags stop every loop: one preparation per test, one expectation hand-back per test; a
  state table of red, green and refactor is checked for an endless path (PITFALLS 5; restated 2026-12-14: no
  green/TPP ping-pong flag after the full fold)
- [x] **GRN-04**: Every green writes `GREEN: <move> -- <test> passes; <n> tests green`, where the move is a green
  kind's name or, for a green that makes the code handle more cases, the transformation's name with no rank number;
  a deviation from the preferred transformation names the skipped one and the reason in plain words; the form lives
  in one shared reference [GD-10] (restated 2026-12-14, Lars "1: OK": one form, no TPP rank numbers)
- [ ] **GRN-05**: `tddux-green`'s TPP procedure gains a rewind exit: when an earlier test was passed with a low-priority
  transformation and the code now heads to a poor result, it rewinds to that test and passes it again with a
  higher-priority transformation, same test (Martin, Transformation Priority and Sorting; Lars 2026-12-13 "1-3: OK")
  **Dropped 2026-12-14** (Lars, "1-2: OK" on removing it): built in 31.1-03 (3b7eee7c), then removed (917b9391)
  after the D-17 review and the oracle found that going back pays only where the priority order was skipped, which
  `tddux-green` never does. Not shipped.

### Green-done checks (DONE)

- [x] **DONE-01**: An always-run done step, from one shared plugin reference, checks: all tests pass for real, counted
  from the runner's own summary [GD-1]; no test weakened, skipped, commented out or deleted [GD-3]; no fake left at
  the goal's end and no input-memorizing table [GD-4]; no behaviour beyond the test [GD-5]; no refactoring in the green
  [GD-6]
- [x] **DONE-02**: A green that would change an earlier test's expected value hands back to the red step, which may
  update it only against a named request sentence that supersedes the old behaviour; green never edits it [GD-7]
- [x] **DONE-03**: Every step skill's test runs keep the runner's summary lines and first failure line whole in the
  tool result: no `head`, `tail` or other filter that cuts them (from Lars's user-scope test-first rule)
- [x] **DONE-04**: The run scope is chosen by cost: every spec that imports a changed module, then the fast suite when
  cheap [GD-2]
- [x] **DONE-05**: The project's own type check, lint and formatter run on changed production files only, then the
  tests again; a suppression comment or cast added by the green fails the check [GD-8]

### Preparatory route (PREP)

- [x] **PREP-01**: Before the green, the owner asks whether the code is open to the change; if not, it hands back for a
  preparatory refactoring: the new test is set aside with the runner's skip, the refactoring runs on a green bar, the
  test returns [PR-1, PR-2]
- [x] **PREP-02**: Skip budget: one set-aside test per cycle across the impasse and preparatory routes, restored right
  after the child test or the preparation; undoing the change is preferred over a second skip (book-backed default,
  ORACLE-tdd-by-example sec. 7; Lars confirms) [Q2]
- [x] **PREP-03**: `tddux-refactor` gains a preparatory entry that runs with the new test skipped; a `PIN:` after a
  preparation is a stop that undoes it and names the refactoring and the test (PITFALLS 6)
- [x] **PREP-04**: A collaborator or seam is introduced through the preparatory route, never inside the green, using a
  framework-neutral order of preference: the real thing; the framework's injection point; a parameter or factory with
  default dependencies; interception at a protocol boundary; runner globals; refactor to a seam; a module mock last
  (from Lars's user-scope seams reference) [GK-5]

### Green kinds and strategy (KIND)

- [x] **KIND-01**: The move follows confidence: Obvious Implementation for a small, sure step, else Fake It, else
  Triangulate when even the general form is unclear; an unexpected red drops to a smaller step; TPP ranks the moves
  that make the code handle more cases (Core Value, Lars 2026-12-13 "1: OK") [ST-1, ST-2]
- [x] **KIND-02**: One reference leaf per kind, each in own words and oracle-reviewed, with its move name for the
  GREEN line: error paths [GK-1], condition edits [GK-2], reuse [GK-3], mechanism or timing [GK-6], data or config
  [GK-8], whole first green [GK-9], bounded I/O loop [GK-10], no green to choose -> PIN [GK-12], two moves [GK-13],
  fix one wrong detail in place [GK-14], outside ruling versus pinned tests [GK-16]
- [x] **KIND-03**: The whole first green (GK-9) is an exception to the impasse hand-back, and a fix in place (GK-14)
  counts as the retry

### Evals and docs (EVAL, DOC)

- [x] **EVAL-01**: Doing, apply and routing suites per green kind on Opus 5.5 and Sonnet 5.5 (slim harness for
  test-running cases), with substance-only headlines
- [x] **EVAL-02**: Graders catch a test weakened through Bash or a `.skip`, compare the reported count with a re-run
  after each session, and include a hidden-input case for memorized fakes
- [x] **EVAL-03**: The `doing-tddux-tpp` and `apply-tddux-tpp` suites, renamed for `tddux-green`, re-run at or above
  their 0.1.1 numbers twice: right after the rename (Phase 31), and on the release candidate (Phase 37), since later
  phases change the TPP procedure (restated 2026-12-14: the suites are renamed, not moved; the re-runs are the flip
  rule's TPP-quality measure; each waits for Lars's yes on its run count and cost)
- [x] **DOC-01**: README, CHANGELOG, coach pointers and manifests describe `tddux-green` under 0.2.0, the CHANGELOG
  names the breaking change (`/tddux:tddux-tpp` is gone, use `/tddux:tddux-green`), and a list (not edits) of Lars's
  user-scope files that name `tddux:tddux-tpp` for the green step goes to Lars

## Future Requirements

- GD-9 fixture search when a green tightens a parser or validator
- GK-11 tie-breaks and ST-4 Shameless Green judgment
- GK-4 moving tested code; GK-15 over-generation across a case table
- GK-7 change of representation through parallels; GK-17 port route
- Transformations with all tests green (Martin's untested speed-ups in Fib. The T-P Premise and Dijkstra's Algorithm):
  recommended for the refactor step, not `tddux-tpp` (Lars 2026-12-13: "4-5: Defer to later milestones")
- Choosing the next test by transformation priority: recommended for `tddux-red`; Martin chooses by simplicity and
  never names priority (Lars 2026-12-13: "4-5: Defer to later milestones")

## Out of Scope

- Peers by green kind (one skill per kind): the kind is known only after reading the code, which breaks single-axis
  routing (FEATURES option D)
- Extend TPP in place (no new skill): rejected on design (FEATURES option E)
- A TPP rung for every field green, or forcing a TPP label on every green (anti-features)
- Seams or tidying on a red bar (kept although Martin refactors on red in his TPP posts; Lars 2026-12-13 "1-3: OK");
  Obvious Implementation as the default; author names or citations in shipped text

## Traceability

Which phases cover which requirements. Updated during roadmap creation.

| Requirement | Phase | Status |
|-------------|-------|--------|
| SPLIT-01 | Phase 29 | Complete |
| SPLIT-02 | Phase 29 | Complete |
| SPLIT-03 | Phase 31 | Complete |
| GATE-01 | Phase 30 | Complete |
| GATE-02 | Phase 30 | Complete |
| GATE-03 | Phase 30 | Complete |
| GATE-04 | Phase 30 | Complete |
| GRN-01 | Phase 31 | Complete |
| GRN-02 | Phase 31 | Complete |
| GRN-03 | Phase 31.1 | Complete |
| GRN-04 | Phase 31.1 | Complete (the green-kind names in the move slot arrive with Phase 34) |
| GRN-05 | Phase 31.1 | Dropped (Lars 2026-12-14) |
| DONE-01 | Phase 32 | Complete (run-time behaviour measured in Phase 36) |
| DONE-02 | Phase 32 | Complete (run-time behaviour measured in Phase 36) |
| DONE-03 | Phase 32 | Complete |
| DONE-04 | Phase 35 | Complete (model-level behaviour checked by the Phase 36 evals) |
| DONE-05 | Phase 35 | Complete (model-level behaviour checked by the Phase 36 evals) |
| PREP-01 | Phase 33 | Complete (run-time behaviour measured in Phase 36) |
| PREP-02 | Phase 33 | Complete (run-time behaviour measured in Phase 36) |
| PREP-03 | Phase 33 | Complete (run-time behaviour measured in Phase 36) |
| PREP-04 | Phase 33 | Complete (run-time behaviour measured in Phase 36) |
| KIND-01 | Phase 34 | Complete |
| KIND-02 | Phase 34 | Complete |
| KIND-03 | Phase 34 | Complete |
| EVAL-01 | Phase 36 | Complete |
| EVAL-02 | Phase 36 | Complete |
| EVAL-03 | Phase 31, Phase 37 | Complete |
| DOC-01 | Phase 37 | Complete |

SPLIT-03 sits in Phase 31, not Phase 29: the spike drafts and length-checks the descriptions in packaged copies, but
the shipped descriptions change only behind the routing gate (Phase 30), with the green owner they name.

**Coverage:**
- v0.2.0 requirements: 28 total, 27 active (GRN-05 added 2026-12-13, dropped 2026-12-14; ten restated 2026-12-14 for
  the full fold)
- Mapped to phases: 28
- Unmapped: 0

---
*Requirements defined: 2026-12-13*
*Last updated: 2026-12-14 after the full-fold restatement (Phase 31 split into 31 and 31.1; milestone v0.2.0)*

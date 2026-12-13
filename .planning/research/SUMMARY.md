# Project Research Summary

**Project:** tddux (milestone v0.1.2, the `tddux-green` skill)
**Domain:** the green step of red-green-refactor TDD in a Claude Code plugin whose step skills edit code, run tests,
write one report line and hand off to each other, guarded by a routing gate and eval suites kept in this repository
**Researched:** 2026-12-13
**Confidence:** MEDIUM-HIGH (HIGH on green-done checks and the green/refactor boundary; MEDIUM on the skill split,
which the books do not settle)

Source authority, Lars 2026-12-13, verbatim: "the oracle is the most important researcher and the most authorative
source". The six `ORACLE-*.md` files outrank STACK, FEATURES, ARCHITECTURE and PITFALLS. Where they disagree, this
summary says so and follows the oracle.

Release ruling, Lars 2026-12-13, verbatim: "Setting user-invocable: false on tddux-tpp and making the release 0.2.0
would be acceptable if that's a recommended direction". So a breaking change (removing `/tddux:tddux-tpp`, or a
rename, released as 0.2.0) no longer counts against an option by itself. Options are weighed on design, routing and
measured behaviour. This is acceptance, not a decision for any option. Where the research files list "breaking,
0.2.0" as a cost, this summary treats it as neutral.

## Executive Summary

The milestone widens the green step beyond the 14 TPP transformations: error paths, condition edits, seams,
mechanism and timing changes, data and config greens, a first green that must be whole, bounded I/O loops, ties and
test-after guards, plus the green-done checks the field broke (neighbouring specs, lint, type check, formatter,
earlier expectations). All six oracle answers describe one green activity that draws on several named move families,
with TPP-style generalization as one family inside it, and with preparatory structure work done under the refactoring
hat on a green bar, never while the new test fails. No book ranks all code changes by simplicity, so none gives a
basis for making TPP the umbrella. No book settles how a Claude Code plugin should package this.

The research recommends (a recommendation, not a decision): **"Separate, green consults TPP"**. A new `tddux-green`
owns the green step and is the destination of branch (b) in every router. It decides the green kind and consults
`tddux-tpp` (by Skill load) only for data and control-flow generalizations. `tddux-tpp` keeps its command, its
measured procedure and its numbered GREEN line, narrows its description to TPP vocabulary, and never hands an ask
from `tddux-green` back. This is additive and leaves the Core Value's measured TPP behaviour untouched. Under Lars's
2026-12-13 ruling, being non-breaking is no longer an argument for it: the fold options and a consult-only
`tddux-tpp` (`user-invocable: false`) are viable alternatives, and the trigger-split spike decides between them on
measured routing. Its two costs (a second skill body on generalization greens, and two descriptions that both speak
of making a test pass) can be measured early and reversed.

The main risks are agent gaming (weakened tests, memorized inputs, claimed passes), trigger competition between the
two green-side descriptions, new routing loops (green/tpp ping-pong, preparation loops, a shared skip budget), and a
routing gate whose closed lists (`skillNames`, the ask-class registry IR-13, `nextSkill`, `doingSkills`, the hygiene
scan trees) cannot see a fourth step skill. Mitigation order: measure the trigger split first, close the gate's blind
spots before any routing text changes, and land the anti-gaming done checks with the skeleton rather than last.

## Addendum: *TDD by Example* (ORACLE-tdd-by-example.md, 2026-12-13)

Beck's book reached the oracle store after the synthesis. Its answer (85/100) confirms and sharpens the summary:

- **One green activity, no ranking:** choosing the green move draws on several pattern families by confidence (Obvious
  Implementation, else Fake It, else Triangulate, else step away); no simplicity ranking of all green moves; TPP not
  mentioned. Supports one green owner with TPP as one family inside it.
- **ST-1 is now checked against the book** (was a gap): Fake It, Triangulate, Obvious Implementation and One to Many,
  with the confidence order above; an unexpected red under Obvious Implementation means drop to Fake It.
- **Oracle tension strengthened:** the book counts constants-to-variables as a refactoring, and Fake It relies on the
  refactor step to remove test-code duplication. Much of what TPP calls a green generalization happens in refactor
  after Fake It; only Triangulate forces it in green. Record this for the split decision (Q1) and the Core Value (Q5).
- **Preparatory route (Phase 4):** when the code is not ready, the book's worked case undoes the change to get back to
  green, does the missing step, then retries; it prefers that over keeping a second red. Supports PR-1 and PITFALLS'
  "PIN after preparation is a stop".
- **Skip budget (Q2), now partly settled by the book:** one red test at a time is the ideal; at most two, for minutes,
  with Beck unsure even of that; a set-aside test returns as soon as the child test passes. Recommendation from it:
  one set-aside test per cycle across both routes, restored right after the child test or preparatory step; prefer
  undoing over a second skip. Q2 moves from "oracle first" to "Lars confirms the book-backed default".
- **GD-7 nuance:** the book updates an earlier expected value when the design legitimately supersedes it (Ch.20) and
  forbids only commenting tests out. The research's rule (green hands earlier expectations back to red, never edits
  them) is compatible: the update happens, but in the red step, against a named reason.
- **Seams and error paths:** test doubles (Mock Object, Self Shunt, Log String, Crash Test Dummy) are test-writing
  patterns, not green moves; error-path greens are ordinary Obvious Implementation. Supports GK-5 as a route through
  PR-1 rather than a green move.
- **Still not covered:** config or data greens, editing an existing condition (beyond the Imposter remark), tie-breaks,
  compile warnings and formatting. Sixteen worked-example chapters were not opened.

## Option names used in this summary

The research files use clashing letters. This summary uses descriptive names only:

| Name here | FEATURES.md / STACK.md | ARCHITECTURE.md | Shape |
|-----------|------------------------|-----------------|-------|
| **Separate, green consults TPP** | C | Candidate A (sub-decision A1 or A2) | New `tddux-green` owns branch (b); `tddux-tpp` stays as the TPP specialist it consults |
| **Separate, TPP consult-only** | (new; STACK.md "Do not set user-invocable: false") | (new) | As "Separate, green consults TPP", but `tddux-tpp` gets `user-invocable: false`: no `/tddux:tddux-tpp` command, still in the model's listing, loaded by `tddux-green` through the Skill tool; one user-facing green entry; 0.2.0 |
| **Fold with thin TPP entry** | B | (not a candidate) | TPP procedure moves into `tddux-green`; `tddux-tpp` remains only as a routing entry |
| **Full fold (rename)** | A | Candidate C | `tddux-tpp` removed or renamed to `tddux-green`; breaking, so 0.2.0 |
| **Extend TPP in place** | E | Candidate B | No new skill; `tddux-tpp` widens to cover every green kind |
| **Peers by green kind** | D | (not a candidate) | Separate skills per kind; rejected (the kind is known only after reading the code, which breaks the single-axis routing rule) |

ARCHITECTURE's A1/A2 sub-decision: A1 = an ask that names TPP goes straight to `tddux-tpp`; A2 = every green ask goes
through `tddux-green`. Research recommends A1; this is open question Q3 below.

Effect of the 0.2.0 ruling on the comparison:

- "Fold with thin TPP entry" and "Full fold (rename)" lose their release-label cost. What still counts against them:
  the TPP procedure moves, so EVL-02 and the TPP apply suites must be re-run (metered); the rename sweep (about
  1,190 mentions, `names.ts` chain, suite folders, Lars's user-scope routing text); a single longer description.
- "Full fold (rename)" no longer needs the unmeasured forwarding stub to stay a minor release.
- "Separate, TPP consult-only" is viable. It keeps the TPP body and evals untouched and removes a user-facing
  command. Its description can stay in the listing for model triggering, so it still competes on TPP vocabulary
  unless narrowed; and `disable-model-invocation` must stay unset or the consult breaks. STACK.md's "Do not set
  user-invocable: false" row rested only on the 0.2.0 cost, which the ruling removes.
- "Extend TPP in place" and "Peers by green kind" are unaffected; they were rejected on design.

## Key Findings

### Recommended Stack

No new technology, dependency or Claude Code feature. Everything is Markdown under `plugins/tddux/` plus edits to
TypeScript checkers and eval suites that already exist (see STACK.md for file-by-file cost).

**Core technologies:**

- `plugins/tddux/skills/tddux-green/SKILL.md`: the new step body, Doing section first, kept under about 20 KB so a
  compaction re-attach of its head still holds the step.
- `plugins/tddux/references/` (plugin-wide): one shared reference for the green-done checks and both GREEN line forms,
  read through `${CLAUDE_PLUGIN_ROOT}` by every skill that writes a GREEN line; no copies.
- Routing gate in `.claude/skills/tddux-red-workspace/tools/`: the most expensive part. It models exactly one owner per
  step; "a specialist consulted inside a step" plus the no-ping-pong rule is a new gate rule with evasion fixtures and
  mutation 100.
- Frontmatter: never set `disable-model-invocation` on `tddux-tpp` while `tddux-green` consults it (it blocks the
  Skill-tool load). `user-invocable: false` is now an acceptable option under Lars's 0.2.0 ruling (it removes
  `/tddux:tddux-tpp`); choose it on routing evidence. No `when_to_use`, `context: fork`, `paths`, `hooks`,
  `allowed-tools`.
- Eval fixtures: the `srvx` template (oxlint, oxfmt, tsc, Vitest, many specs) for neighbouring-spec and house-check
  cases; Gilded Rose has no linter or formatter.

**Conflict reconciled (1):** FEATURES.md says every grader that parses `GREEN:` must change. STACK.md corrects this
from the graders themselves: every `green-line` and `loop-lines` grader already accepts any text between `GREEN:` and
` -- <test> passes`, so a non-TPP form passes unchanged as long as it keeps that tail. What changes are the
example-line text tests and the routing gate, not the graders. STACK.md is right; it read the code.

### Expected Features

**Must have (table stakes, v0.1.2):**

- Green-done checks GD-1 to GD-8 and GD-10 in one shared reference: all tests pass for real (GD-1), wider run scope
  chosen by cost (GD-2), no test weakened (GD-3), no fake left at the goal's end and no input-memorizing table (GD-4),
  no unasked behaviour (GD-5), no refactoring in the green (GD-6), earlier expectations handed back to the red step,
  never edited by green (GD-7), the project's own type check, lint and formatter on changed files (GD-8), a report
  line that names the move for non-TPP greens too (GD-10). Every oracle file agrees on GD-1, GD-3 to GD-7.
- Strategy by confidence (ST-1): Fake It by default, a small generalizing step, Obvious Implementation only for small
  certain leaps; TPP ranking for generalizations (ST-2).
- Named green kinds GK-1 (error paths), GK-2 (condition edits), GK-3 (reuse), GK-6 (mechanism or timing), GK-8 (data,
  config), GK-9 (whole first green), GK-10 (bounded I/O loop), GK-12 (no green to choose, route to PIN), GK-13 (two
  moves), GK-14 (fix one wrong detail in place), GK-16 (outside ruling versus pinned tests). No priority rungs between
  kinds.
- Preparatory refactoring route (PR-1, PR-2): "is the code open to this change?" before the green; if not, set the
  test aside with the runner's skip, refactor on a green bar, return. GK-5 (collaborator or seam) is a route through
  PR-1, never a green move.

**Should have (v0.1.x, after validation):**

- GD-9 fixture search when a green tightens a parser or validator.
- GK-11 tie-breaks and ST-4 Shameless Green judgment (oracle-backed through 99 Bottles, judgment-heavy).
- GK-4 moving tested code, GK-15 over-generation across a case table.

**Defer:**

- GK-7 change of representation through parallels; GK-17 port route (one project each).

**Anti-features:** a TPP rung per field green; forcing a TPP label on every green; seams or tidying on a red bar;
Obvious Implementation as default; a tie-break that prefers cases no test named; green editing earlier expected
values; author names or citations in shipped text; per-kind specialist skills; bulk greens.

### Architecture Approach

Under "Separate, green consults TPP", `tddux-red`'s loop hands each RED to `tddux-green`. `tddux-green` runs the
pre-change runs, then the expectation check (GD-7, hand back to red), then the open check (PR-1, hand back for a
preparatory refactoring), then the green kind: a generalization loads `tddux-tpp`, which writes its numbered GREEN
line; any other kind applies a named move and writes `GREEN: <kind/move> -- <test> passes; <n> tests green`. Then the
done checks and the hand-off to `tddux-refactor`. Kind classification stays out of router step 1 (single-axis rule).

**Major components:**

1. `tddux-green` (new): owner of branch (b), kind table, done checks, hand-backs.
2. `tddux-tpp` (routing edits only): narrowed description, "handed over by tddux-green" clause; body outside routing
   lines kept identical to tddux@0.1.1.
3. `tddux-red`: hands RED to green; handles the preparation and expectation hand-backs; owns the skip.
4. `tddux-refactor`: a new preparatory entry that runs with the new test skipped; after-GREEN undo names whichever
   skill wrote the last GREEN line.
5. Routing gate: list-to-folder checks, IR-13 reverse check, token-collision check, an edge set instead of one
   forward hand-off per skill.

### Critical Pitfalls

1. **Test weakening through the new doors** (expectation hand-back, formatter or autofix over specs, a skip left in
   place): hand-back must name the request sentence that replaces the old behaviour, else stop; formatter and linter
   only on changed production files; every skip still in place is named in the last line; Bash-edit and skip graders.
2. **Memorized fakes versus banning Fake It**: judge fakes at the goal's end (GD-4), keep tddux-tpp's per-green "no
   special case for its input" rule; tddux-red writes the triangulating test.
3. **Claimed passes**: one plain run command, count from the runner's summary, never watch mode; re-run tests after
   each slim apply session and compare counts.
4. **Trigger competition**: move the generic make-it-pass clause from `tddux-tpp` to `tddux-green`; red and refactor
   descriptions are at 1,509 and 1,512 of 1,536 characters, so budget the cuts first; measure on Opus 5.5 and Sonnet
   5.5 before writing bodies.
5. **Routing loops and the gate's blind spots**: one-way flags in hand-off sentences ("handed over by tddux-green",
   "already prepared once", "expectations handed back once"); a state table of red/green/tpp/refactor checked for an
   endless path; close IR-13 and derive `skillNames`, `doingSkills` and the hygiene trees from the skills folder.

**Conflict reconciled (3):** ARCHITECTURE section 5's preparatory route lists "or PIN: when the preparation made it
pass" as a normal outcome. PITFALLS (Pitfall 6) corrects it: a pure structure change cannot make a failing behaviour
assertion pass, so a PIN after preparation means the refactoring changed behaviour or the test checks structure; it
is a stop (undo the preparation, name the refactoring and the test). The oracle backs PITFALLS: refactoring adds no
behaviour and changes structure only (talks sec. 5; refactoring-2e sec. 1; 99-bottles sec. 5).

**Oracle point the research files under-weight:** the beck-blog and talks answers note that a generalization keeping
the same tests passing is, by Beck's own split, a structure change, and Beck's podcast places "generalize to more
cases" after green. FEATURES.md treats this as unsettled and keeps TPP generalization in green. The oracle does not
settle it either (the key post is paywalled), so the shipped placement stands, but it should be recorded as an open
oracle tension, not as settled.

## Implications for Roadmap

### Phase 1: Trigger-split spike and the split decision

**Rationale:** the riskiest unknown, and it decides between the packaging options before any body is written.
**Delivers:** drafted descriptions for all four changed skills, length-checked by `check-skills.ts`; a packaged
variant; a green-ask case set (generic make-pass, TPP-named, each kind, with scaffolded twins); then the metered
skill-fired run on both models; a recorded decision with its flip rule. The spike compares at least three packaged
variants: "Separate, green consults TPP" (A1 descriptions), "Separate, TPP consult-only", and "Full fold (rename)".
Release label is not a criterion (Lars 2026-12-13).
**Addresses:** the central question; Q1, Q3, Q5, Q7 below.
**Avoids:** Pitfalls 4 and 8. The metered run waits for Lars; do the unmetered prep first and ask for the spend at
milestone start (a metered wait stalled 0.1.0 for months).

### Phase 2: Guard first

**Rationale:** routing text edits must land behind a gate that can see them.
**Delivers:** IR-13 reverse check and token-collision check as FAIL rows; `skillNames`, `doingSkills` and hygiene
scan trees checked against `plugins/tddux/skills/`; `nextSkill` turned into an edge set plus a hand-back phrase the
gate reads; mutation 100 in CI.
**Avoids:** Pitfalls 9 and 10 (a new skill tree outside the ASCII, email-allowlist and no-verbatim scan).

### Phase 3: Routing skeleton plus the core done checks

**Rationale:** changing the owner of branch (b) is the single riskiest text edit (about 1,190 mentions of
`tddux-tpp`); behaviour then equals today's plus one load, which gives a cost baseline.
**Delivers:** `tddux-green` with step 1, hand-offs and an always-run done step (GD-1, GD-3, GD-4, GD-5, GD-6, GD-7) in
the shared reference; all router copies, seam, corpus, hand-off tables, evasion entries; `tddux-tpp` routing edits
with the "handed over" flag and a byte-identity check on the rest of its body; consult by Skill load.
**Avoids:** Pitfalls 1, 2, 5 (ping-pong), 7, 12.

**Conflict reconciled (2):** ARCHITECTURE puts the green-done checks at build step 6, after the kinds. FEATURES
("green-done checks first") and PITFALLS (Pitfall 12) put the anti-gaming checks with the skeleton (step 3). This
summary follows FEATURES and PITFALLS: the checks every oracle file agrees on are the agent's guard and must exist
before any kind is written; GD-2 scope and GD-8 house checks stay later. The oracle supports the earlier placement
(talks sec. 6, beck-blog sec. 5 on agent gaming).

### Phase 4: Preparatory route

**Rationale:** crosses three skills and the loop rules; GK-2 and GK-5 depend on the open check.
**Delivers:** state table of the loop with flags (checked for endless paths) at the start; open check in
`tddux-green`; hand-back to red; red's skip reuse with an explicit skip budget; `tddux-refactor`'s preparatory entry;
PIN-after-preparation as a stop; outside the loop, a stop that names the preparation.
**Avoids:** Pitfalls 5 (preparation loop, skip collision) and 6. Oracle: 99-bottles sec. 3 and 6 (open/closed flow;
after opening, make the red by editing an existing expected output), refactoring-2e sec. 2 and 5.

### Phase 5: Green kinds and strategy

**Delivers:** ST-1; one reference leaf per v0.1.2 kind, each in own words, with its move name for the second GREEN
form; GK-9 exception to the impasse hand-back; GK-14 fix-in-place counted as the retry.
**Avoids:** Pitfall 10 (oracle-reviewer per leaf, run by the orchestrator, not the executor).

### Phase 6: Wider done checks

**Delivers:** GD-2 run scope by cost (every spec importing a changed module, then the fast suite when cheap); GD-8
house checks on changed production files with tests re-run; suppression comments or casts added by the green fail the
check.
**Candidate requirements from user scope (to include):**

- Keep the test runner's summary and first failure line whole in every step's runs: no head or tail filtering of runner
  output, in red, green, tpp and refactor alike. (Supports Pitfall 3; the GREEN count must come from a summary the
  agent actually saw.)
- A framework-neutral seam order of preference for the collaborator-or-seam green: the real thing; the framework's
  injection point; a parameter or factory with default dependencies; interception at a protocol boundary; runner
  globals; refactor to a seam; a module mock last. Note the boundary: "refactor to a seam" goes through the PR-1
  preparatory route on a green bar, never inside the green.

### Phase 7: Evals and docs

**Delivers:** doing, apply and routing suites per kind on Opus 5.5 and Sonnet 5.5 (slim harness for test-running
cases); Bash-edit and skip graders; post-session re-run of counts; hidden-input case for GD-4; re-run of
doing-tddux-tpp and apply-tddux-tpp at or above 0.1.1 numbers; substance-only headlines; README, CHANGELOG, coach
pointers, manifests; a list (not edits) of Lars's user-scope files that name `tddux:tddux-tpp` for the green step.
**Avoids:** Pitfall 11. Split if it plans past about ten plans.

### Phase Ordering Rationale

- Spike before bodies because the split decision changes every later file list.
- Gate before text because the gate's closed lists would pass drifted text silently.
- Done checks with the skeleton because every kind leaf must be written against them.
- Preparatory route before kinds because GK-2 and GK-5 route through it.

### Research Flags

Needs deeper research during planning:

- **Phase 1:** trigger behaviour of two green-side descriptions on Sonnet 5.5 is unmeasured; only a metered spike
  settles it.
- **Phase 4:** the route is a design on paper; the skip budget and loop termination need the state table.
- **Phase 5:** kinds with thin oracle coverage (GK-6, GK-8, GK-10 have none); ST-1 wording cannot be checked against
  *TDD by Example*.

Standard patterns (skip research-phase):

- **Phase 2:** repository-internal checker work with existing test and mutation patterns.
- **Phase 7:** eval suite patterns are established (with the known traps in PITFALLS Pitfall 11).

## Open Questions for Lars or a Paid Spike

Per AGENTS.md, a question that is high-impact and not settled by the books goes to the oracle or Lars.

| # | Question | Research recommendation | High-impact? | Settled by the books? | Route |
|---|----------|-------------------------|--------------|-----------------------|-------|
| Q1 | Keep `tddux-tpp` separate or combine? (Lars's central question) | "Separate, green consults TPP" on design and measured-behaviour grounds; the fold options and "Separate, TPP consult-only" are viable under the 0.2.0 ruling and go into the spike | Yes | No (books settle one green authority, not packaging; 99 Bottles allows both) | Lars, after the metered trigger-split spike |
| Q2 | Skip budget across the impasse and preparatory routes: one skip per test across both, or separate budgets? | Not chosen; either must be written into red's loop and a corpus case | Yes (undefined loop behaviour otherwise) | No | Oracle first, then Lars |
| Q3 | Does a TPP-naming request go straight to `tddux-tpp` (A1) or through `tddux-green` (A2)? | A1 | Medium-high (routing gate shape, trigger suite meaning) | No | Lars, informed by the spike |
| Q4 | Does `tddux-green` load `tddux-tpp` or only read its transformation list? | Load it; reading the list skips the measured procedure | Yes (Core Value) | No | Lars; reading-only needs an A/B first |
| Q5 | Core Value rewording (it names `tddux-tpp` as the skill that makes the test pass) | Any ownership change rewrites it | Yes | No | Lars owns the text |
| Q6 | The metered trigger-split spike itself | Run it before bodies | Yes (spend) | n/a | Lars's approval |
| Q7 | Keep `/tddux:tddux-tpp` as a user command, or set `user-invocable: false` (0.2.0)? | Decide from the spike: keep it if TPP-named asks route cleanly to it (A1); consult-only if the command adds trigger competition with no routing gain | Medium-high | No | Lars (ruling allows either) |

Lower-impact questions for requirements: outside the loop, does a closed design stop or take the direct green
(recommendation: stop)? Does B12 (seam before the red) join this milestone through the same preparatory entry? The
GREEN move vocabulary for non-TPP kinds.

## Confidence Assessment

| Area | Confidence | Notes |
|------|------------|-------|
| Stack | HIGH | Read directly from checkers, graders and suites; one docs-only cost claim (re-invocation note) marked "measure" |
| Features | MEDIUM-HIGH | Done checks and boundary HIGH (oracle agreement); non-TPP kinds MEDIUM (field triage plus partial oracle) |
| Architecture | HIGH for the map, MEDIUM for the recommendation | Recommendation is Claude's synthesis; packaging not settled by the books |
| Pitfalls | MEDIUM-HIGH | Agent gaming and gate gaps HIGH; routing-loop pitfalls MEDIUM (route not yet run) |

**Overall confidence:** MEDIUM-HIGH

### Gaps to Address

- **Beck's *TDD by Example*** is now in the store (see the addendum); ST-1 is checked against it. Its worked-example
  chapters 6-9, 12-16, 18, 19 and 23 were not read.
- **No Martin TPP talk is in the store.** Martin's position (the list is not exhaustive) comes from his blog post via
  WebFetch, MEDIUM.
- **Formatting after green has no oracle coverage.** GD-8 rests on Beck's linter-warning clause and the field record.
- Unread parts: Clean Code Ch.2-6, 10, 11; 99 Bottles Ch.5, Ch.7; Refactoring Ch.1, Ch.3 and the catalog; about 640
  Beck posts.
- Whether a test-preserving generalization is a green move or a structure step (oracle tension above); the shipped
  placement stands.
- GK-4, GK-7, GK-15, GK-17 rest on one field project.
- The forwarding stub is no longer needed for a minor release (0.2.0 accepted). How a `user-invocable: false` skill
  triggers and consults on Opus 5.5 and Sonnet 5.5 is unmeasured.

## Sources

### Primary (HIGH confidence)

- Oracle answers, 2026-12-13 (highest authority): ORACLE-beck-written.md (55/100), ORACLE-beck-blog.md (75/100),
  ORACLE-talks.md (75/100), ORACLE-clean-code.md (80/100), ORACLE-99-bottles.md (85/100),
  ORACLE-refactoring-2e.md (80/100).
- Repository at `gsd/v0.1.2` (e3b42b2b): shipped SKILL.md files, `red-green-refactor.md`, routing gate, `check-skills.ts`,
  graders, suites, `check-hygiene.ts`, `28-INSTRUCTION-REVIEW.md`.
- `.planning/PROJECT.md` (Current Milestone, Core Value, SemVer ruling, 0.2.0 ruling); `.planning/RETROSPECTIVE.md`.

### Secondary (MEDIUM confidence)

- `.planning/research/lz-tdd-field-triage-2026-11-24.md` and the field ledgers it cites.
- `.planning/research/sonnet-trigger-lift-2026-12-01.md` (measured trigger rates).
- Claude Code docs, "Extend Claude with skills" and plugin marketplace pages, fetched 2026-12-13.

### Tertiary (LOW confidence)

- Martin, "The Transformation Priority Premise" (blog, via WebFetch summary).
- Absence of a skill-level rename alias (one docs search).

---
*Research completed: 2026-12-13*
*Ready for roadmap: yes*

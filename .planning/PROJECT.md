# tddux

## What This Is

The public `tddux/tddux` repository, dedicated to one Claude Code plugin: `tddux`, a
test-driven-development plugin, installed from the repository's own marketplace and shipped
as v0.2.0. Three skills cover the
steps of the red-green-refactor loop: `tddux-red` (`/tddux:tddux-red`) writes and runs the
next failing unit test, `tddux-green` (`/tddux:tddux-green`) operationalizes Robert C. Martin's
Transformation Priority Premise for the green step, and `tddux-refactor`
(`/tddux:tddux-refactor`) operationalizes Martin Fowler's *Refactoring* (2nd ed) and Joshua
Kerievsky's *Refactoring to Patterns* for the refactor step. Each one does its step: it
edits the code, runs the tests and ends with one report line, and the three hand off to
each other until the request is done. A fourth skill, `tddux-coach` (`/tddux:tddux-coach`),
explains TDD ideas and guides a person through the cycle without editing. It is for
software engineers who use Claude Code and practice TDD.

## Core Value

The green step makes the one failing test pass with the simplest change that is enough,
changes production code only -- never the failing test or its expected values -- and runs
all the tests. The move follows confidence: the obvious implementation for a small, sure
step; a hard-coded result when unsure; a second example when even the general form is
unclear. When passing the test needs the code to handle more cases, `tddux-green` picks the
transformation by TPP's priority order, which is rough and may vary by language; when only
a low-priority transformation would pass, a simpler test comes first if one exists. A plain
expression or a call to existing code needs no simpler test first.
Production code never recognizes the failing test's own inputs to stand in for a general
rule; a separate branch for a genuinely distinct case whose shared form is not yet clear is
allowed. Greens that do not generalize -- an error path, a data or config change, reuse of
existing code, a fix in place -- follow their own references. Changing structure with
behaviour unchanged, in application or test code, is refactoring and happens on a green
bar, including replacing a hard-coded result while every test already passes. Inside
`tddux-red`'s loop, a further example test drives out a hard-coded result still standing
before the loop reports its goal met. Explaining
TPP lives in `tddux-coach`. If everything else fails, this transformation-priority
choice must be correct and usable.

## Current State: v0.2.0 SHIPPED (2026-12-20)

**Shipped:** `tddux-tpp` folded into `tddux-green`, which owns the whole green step; `/tddux:tddux-tpp` is removed, a
breaking change. PR #9 merged to `main` (b78d476e), tagged `v0.2.0` with a GitHub Release. 27 of 28 requirements
complete, GRN-05 (the rewind exit) dropped by Lars; the close acknowledged three verification items whose human checks
later gates settled. Full detail archived at `.planning/milestones/v0.2.0-{ROADMAP,REQUIREMENTS}.md`.

**Delivered:**

- `tddux-green` chooses its step size by confidence, ranks transformations by TPP, and follows its own reference for
  each green kind TPP has no transformation for (error path, condition edit, reuse, mechanism, data, whole first
  green, bounded wait).
- Six done checks and the project's own type check, lint and formatter run before every GREEN line, which names the
  move without a rank number.
- The preparatory route: a test the code is not open to goes back to `tddux-red`, and `tddux-refactor` makes the named
  preparation on a green bar, following the seam order.
- Doing, apply and routing evals per green kind on Opus 5.5 and Sonnet 5.5; the EVAL-03 release run met its pass rule.

**Next milestone:** v0.2.1 Debt and hardening (below).

## Current Milestone: v0.2.1 Debt and hardening

**Goal:** Close the risks v0.2.0 left before new feature work: measure the shipped text no eval has measured, guard
the two rules that today live only in prose, repair the eval inputs that are broken or carry alerts, and pay down the
review debt deferred with its price. Scope: option A of Claude's 2026-12-20 options, Lars, 2026-12-20: "1-2: OK" (the
summary as written, research skipped) and "3: Include" (IR-13).

**Target features:**
- Re-measure the shipped-text fixes that landed after the release run (REL 9c253d50); a paid run.
- Backlog 999.10: hash-checked undos, the Phase 36 eval-case redesign, the `tddux-green/SKILL.md` restructure with
  its decision procedure inside the first 5,000 tokens (eval about 5 USD), the one-home-per-fact pass, the tooling
  refactors, the deferred review items, and slim eval sessions out of auto mode with the `.exe`/`.cmd` deny rows.
- Backlog 999.8: a git-undo guard that is on only while a tddux step runs, after a spike of about 1 USD.
- Backlog 999.9: a hook for the `.oracle` read ban, designed after studying the Nuenen and OOdour setups.
- Backlog 999.6: the srvx eval input moved to a commit that allows patched dependencies, closing the 25 Dependabot
  alerts, with new suite versions.
- Backlog 999.7: the gilded-rose kata lockfile committed, so a fresh clone runs those evals.
- IR-13 (0.1.1): the closed ask-class registry reports an ask missing from it.

Each paid run needs Lars's yes on count and cost when it comes up. If 999.8 ships a guard inside the plugin, semver
would call the release 0.3.0; the version is settled at release.

## Earlier release: tddux@0.1.1 (2026-12-13)

**Shipped:** the debt tddux@0.1.0 deferred, paid down so the `tddux-green` milestone starts on checkers and an eval
harness that are safe to change. PR #5 merged to `main` (d8d0def5), tagged `tddux@0.1.1` with a GitHub Release. All
30 milestone requirements complete; the close acknowledged three verification items whose human checks the milestone
itself settled. Full detail archived at `.planning/milestones/tddux@0.1.1-{ROADMAP,REQUIREMENTS}.md`.

**Delivered:**

- Shipped text: three more red-step asks (test structure, right-reason checks, fitting the house test style) route
  to `tddux-red`, whose right-reason verdicts have their own rules; the README gained an install section. RED-01
  measured the routing on Opus 5.5 and Sonnet 5.5.
- Guards that fail when the evasion record, a copied file, an e2e prompt or the skill list goes stale.
- Both skill workspaces' scripts ported from `.mjs` to erasable TypeScript, mutation score 100 in CI.
- The `tools/evals` maintainability and bug fixes, the three low security findings, and every open Dependabot and
  code scanning alert fixed or dismissed with a recorded reason.

**Next milestone:** `v0.1.2`, the `tddux-green` skill (shipped as v0.2.0 2026-12-20, see Current State).

## Earlier release: tddux@0.1.0 (2026-12-09)

**Shipped:** the `tddux-red` skill for the red step and the `tddux-coach` skill, with
`tddux-tpp` and `tddux-refactor` changed so all three step skills do their step and hand off
to each other; the plugin, skills and marketplace renamed from lz-tdd to TDDux. PR #3
merged to `main` (1e7b19af), the repository moved to `tddux/tddux`, and the release is
tagged `tddux@0.1.0` with a GitHub Release. All 57 milestone requirements complete; the
milestone audit reads `tech_debt` (debt placed, none blocking), and the close acknowledged
13 open artifacts as deferred (STATE.md Deferred Items). Full detail archived at
`.planning/milestones/tddux@0.1.0-{ROADMAP,REQUIREMENTS,MILESTONE-AUDIT}.md`.

**Delivered:**

- `tddux-red` on the Three Laws spine: picks the next test (test list, one small step,
  starter case, triangulation), structures and names it, writes it, runs it alone and
  confirms it fails in the code under test; reports `RED:` or `PIN:`.
- Adaptive testing-stance router: matches the house idiom and routes by structural control
  and seams to functional core, message matrix, or seams and legacy leaves.
- Agent as developer: `tddux-tpp` reports `GREEN:` and `tddux-refactor` reports
  `REFACTOR:`; asked for a behavior, `tddux-red` runs the whole loop until the goal's tests
  pass. Explaining and guiding live in `tddux-coach`, which never edits.
- A request classifier shared by the three step skills, held by the routing gate in the
  tddux-red workspace, and the `tools/evals` harness (`claude plugin eval` and slim
  `claude -p` runs on both supported models) with 100% mutation score in CI.
- The TDDux rename across the plugin, skills, marketplace, environment variables and eval
  suites, with a README section for moving an existing install.

**Next milestone:** tddux@0.1.1, debt paydown (shipped 2026-12-13, see Current State).

## Earlier release: lz-tdd@0.0.2 (2026-07-17)

**Shipped:** A single `/lz-tdd:lz-refactor` agent skill -- a dual-mode refactoring
coach + reference that operationalizes Martin Fowler's *Refactoring* (2nd ed) and
Joshua Kerievsky's *Refactoring to Patterns* -- completing the red-green-refactor
seam alongside `lz-tpp` (lz-tpp drives the green step; lz-refactor drives the
refactor step). All 36 milestone requirements satisfied; milestone audit passed;
Nyquist 11/11 compliant. Full detail archived at
`.planning/milestones/lz-tdd@0.0.2-{ROADMAP,REQUIREMENTS,MILESTONE-AUDIT}.md`.

**Delivered:**

- Single `lz-refactor` skill built on progressive disclosure: a lean router
  `SKILL.md` plus lazy-loaded `references/` docs, modeled on the `angular-developer`
  skill and the skill-creator / plugin-dev authoring guidelines.
- Dual-mode: an auto-triggering refactor-step coach (smell -> named refactoring,
  including "refactor away from a pattern" de-patterning) and an on-demand catalog
  reference.
- Fowler layer at full grain: all 62 2nd-ed refactorings (mechanics + original TS/JS), a
  unified smell taxonomy, and Ch.2 principles; provenance-labeled (Return Modified Value
  `[web-only]` + Split Phase's online-only examples). (4 web-only 1st-ed relics cut.)
- Kerievsky layer at full grain: all 27 pattern-directed refactorings (mechanics +
  original TS/JS re-rendered from Java), the To/Towards/Away directions, and the
  Ch.4 smells; cross-mapped to the Fowler primitives each composes.
- Oracle-access convention (how copyrighted book content is sourced across phases): books
  present as Markdown under git-ignored `.oracle/` (Fowler 2nd ed; Kerievsky; GoF, in
  `.oracle/design-patterns/`; since 0.0.3 also RCM *Clean Code* and Metz and Owen *99 Bottles*)
  are accessed ONLY via the clean-room `oracle`/`oracle-reviewer` agents -- the main context never
  reads book prose; only own-words answers/verdicts cross back (DST-04). Books with no copy in
  `.oracle/` -- Beck's books (`.oracle/beck-blog/` holds his essays only) and Feathers -- are
  answered by the owner or backed by the high-confidence core only (next bullet).
  See phase `07-ORACLE-MODEL.md`.
- Principle-backing cross-references (no oracle copy owned -- high-confidence core
  only): Beck *TDD by Example* + *Tidy First?* and Feathers *Working Effectively
  with Legacy Code* (refactoring safely without tests).
- Skill-effectiveness evals (trigger recall/specificity + smell->refactoring
  behavior accuracy), as in 0.0.1's Phase 5.

## Requirements

### Validated

<!-- Shipped and confirmed valuable. -->

Marketplace + plugin scaffold (Phase 1: Marketplace & Plugin Scaffold, 2026-07-02):

- [x] Repo is a valid Claude Code marketplace (root `.claude-plugin/marketplace.json`) named `lz-engineering-claude-plugins`
- [x] Marketplace lists the `lz-tdd` plugin via a relative `./plugins/lz-tdd` source
- [x] `lz-tdd` plugin has a valid `.claude-plugin/plugin.json` (name `lz-tdd`, version `0.0.1`, MIT)
- [x] Structure stays extensible (skills auto-discovery; adding a second skill/plugin needs no edits to existing manifests)
- [x] Placeholder `lz-tpp` skill exists at `plugins/lz-tdd/skills/lz-tpp/SKILL.md`; repo passes `claude plugin validate .` (local marketplace add/list loop verified; remote name resolution deferred to ship-time)

Canonical TPP source reference (Phase 2: TPP Source Distillation, 2026-07-02):

- [x] `plugins/lz-tdd/skills/lz-tpp/references/transformations.md` locks the canonical 14-item FibTPP transformation priority list -- verbatim-faithful and cited -- with the 12-vs-14 discrepancy resolved and the original 12-item list + secondary-source drift documented for provenance (TPP-01, TPP-02)
- [x] The NDC 2011 talk (`B93QezwTQpI`) is transcribed via the local `youtube-to-markdown` tool, retained as source material under `.planning/`, and reconciled against the blog list with discrepancies noted rather than silently resolved (TPP-03)
- [x] The reference states the transformations-vs-refactorings distinction and frames TPP as a provisional heuristic with the author's own hedges, not rigid law (TPP-04)
- [x] Bundles the full transformation priority list as reference material, grounded in the authoritative sources (2 Clean Code blog posts + NDC 2011 talk transcript)

lz-tpp dual-mode skill (Phase 3: lz-tpp Skill Authoring, 2026-07-02):

- [x] `lz-tpp` lives at `plugins/lz-tdd/skills/lz-tpp/SKILL.md`, invocable as `/lz-tdd:lz-tpp`, with default dual-mode frontmatter (SKILL-01, SKILL-02)
- [x] Coach behavior: a 7-step decision procedure recommends the next NAMED transformation by TPP priority during red-green-refactor, with impasse/backtrack (pose a simpler test) guidance (SKILL-03)
- [x] Reference behavior: on-demand explanation of the transformations and their priority ordering, routed to the locked `references/transformations.md` (SKILL-04)
- [x] Lean `SKILL.md` (87 lines / 702 words; 750-char scoped description) via progressive disclosure, heavy material in bundled `references/` (SKILL-05, SKILL-06); empirical trigger/coaching tuning deferred to Phase 5 (EVAL-01/02)
- [x] Paired functional/imperative TypeScript examples (Kata 1 sum, Kata 2 flatten) showing how transformation-priority choices shift by paradigm, plus the Fibonacci worked example test-by-test in monotonic priority order (TPP-05, TPP-06)
- [x] TS/JS TCO-alternative guidance (trampoline, generator-as-state-machine, CPS-with-trampoline, fold) + when to prefer the iterative transformation; tsc --strict-clean (TPP-07)

Distribution & hygiene (Phase 4: Distribution & Hygiene, 2026-07-02):

- [x] `README.md` documents install via `/plugin marketplace add LayZeeDK/lz-engineering-claude-plugins` then `/plugin install lz-tdd@lz-engineering-claude-plugins`, plus what the skill does and how to invoke it (`/lz-tdd:lz-tpp`) (DIST-01)
- [x] MIT `LICENSE` at repo root with public contact `larsbrinknielsen@gmail.com`; the work email is absent from the shippable tree (DIST-02)
- [x] Passes first-party authoring review -- plugin-validator + skill-reviewer both PASS, `claude plugin validate . --strict` exits 0, findings triaged per D-06 (DIST-03)

Skill effectiveness evals (Phase 5: Skill Effectiveness Evals, 2026-07-03):

- [x] EVAL-01 trigger eval: the `description` fires on in-scope TDD / red-green-refactor / TPP / transformation-priority prompts and stays quiet on near-misses -- 100% recall (13/13) and 100% specificity (14/14) on the shipped description, run natively (EVAL-01)
- [x] EVAL-02 behavior eval: the coach recommends the correct next transformation -- with_skill 29/30 (Pass@1 0.97, Pass@3 1.00) vs 15/30 baseline; no tuning applied, shipped skill unchanged (EVAL-02)

lz-refactor skill scaffold (Phase 6: lz-refactor Skill Scaffold & Progressive Disclosure, 2026-07-04):

- [x] SKEL-01: `/lz-tdd:lz-refactor` invocable; skill at `plugins/lz-tdd/skills/lz-refactor/SKILL.md` with dual-mode-by-omission frontmatter (name + description only; `name` == dir)
- [x] SKEL-02: lean 69-line router (< 500) lazy-loading five `references/` task-area groups (Fowler catalog, smell taxonomy, principles, Kerievsky patterns, refactoring-without-tests), each a one-level-deep pointer -- modeled on angular-developer sectioning + lz-tpp dual-mode framing
- [x] SKEL-03: 774-char seam-aware `description` (should-be-used + Do-not-use near-miss + lz-tpp green/refactor seam), within the char cap; empirical trigger tuning deferred to Phase 11 (EVL-01)
- [x] SKEL-04: heavy catalog material bundled, not inlined -- two splittable catalog subdirs behind thin index stubs; every `references/` stub carries its per-entry content contract; catalog stubs carry the D-09 Phase 7/8 oracle-access checkpoint note. Verified: Wave-0 checker + `claude plugin validate .` both exit 0

lz-refactor catalogs, coach, distribution & evals (Phases 7-14, shipped lz-tdd@0.0.2 2026-07-17) -- all 36 requirements satisfied (full per-requirement traceability archived at `.planning/milestones/lz-tdd@0.0.2-REQUIREMENTS.md`):

- [x] Fowler catalog (FWL-01..04) -- 62 refactorings + 24 smells + Ch.2 principles, clean-room-oracle-verified, tsc --strict-clean
- [x] Kerievsky catalog (KRV-01..04) -- 27 pattern-directed refactorings, To/Towards/Away directions, Fowler-primitive composition, Ch.4 smells folded
- [x] GoF + extra catalog (GOF-01..04, XTR-01) -- 23 GoF + 5 Tier-1 extra patterns on the 5-section contract, modern-status caveats, Away links
- [x] Functional catalog (FUN-01..04) -- 19 idiom leaves + N:1 pattern->idiom map + 55 mutual OO<->FP cross-links
- [x] Coach behavior (CCH-01..06) -- inline decision procedure; smell->named-refactoring routing, de-patterning, behavior-preservation, lz-tpp seam, functional-alternative surfacing
- [x] Principle-backing (PRIN-01..03) -- no-oracle Beck *TDD by Example* / *Tidy First?* / Feathers refs
- [x] Distribution & hygiene (DST-01..04) -- 0.0.2 bump, README + CHANGELOG, validate + `--strict`, plugin-validator + skill-reviewer PASS, no verbatim book prose, ASCII-only, work-email absent
- [x] Skill-effectiveness evals (EVL-01, EVL-02) -- trigger recall/specificity + smell->refactoring behavior vs baseline, both PASS (native harness)

tddux-red, agent as developer and the TDDux rename (Phases 15-23.2, shipped tddux@0.1.0 2026-12-09) -- all 57 requirements complete (full per-requirement traceability archived at `.planning/milestones/tddux@0.1.0-REQUIREMENTS.md`):

- [x] Skill scaffold and boundary (SKL), test selection (SEL), structure (STR), assertion design (ASRT) and naming (NAME) -- `tddux-red` at `plugins/tddux/skills/tddux-red/` with lean `SKILL.md` and lazy `references/`
- [x] Three Laws spine and fail-for-the-right-reason (LAW), adaptive testing-stance router (RTR), TypeScript and Vitest mechanics (VIT)
- [x] tddux-tpp seam (SEAM) in both directions, anti-pattern and Test Desiderata references (ANTI)
- [x] Distribution and hygiene (DST) and skill-effectiveness evals (EVL) -- EVL-01 recall 92% vs a 100% target, closed on a held-out A/B; EVL-02 substance-only 0.97 vs 0.87
- [x] Request classifier correctness (CLS) across the three step skills, held by the routing gate
- [x] Eval harness (EVH) -- `tools/evals` on `claude plugin eval` and slim `claude -p`, both supported models, mutation 100 in CI
- [x] Agent as developer (AGD) -- the step skills edit, run tests and report; `tddux-coach` explains and guides

tddux@0.1.1 (Debt paydown, 2026-12-13; archived at `.planning/milestones/tddux@0.1.1-REQUIREMENTS.md`):

- [x] Workspace ports to erasable TypeScript at mutation 100 (PORT-01 to PORT-09) and the routing gate (GATE-01 to GATE-03)
- [x] Eval harness fixes (HRN-01 to HRN-07), security findings and the Dependabot and code scanning alerts (SEC-01 to SEC-07)
- [x] One source for repeated text (SRC-01 to SRC-03); three red-step asks routed to `tddux-red`, measured by RED-01

v0.2.0 (tddux-green skill, 2026-12-20; archived at `.planning/milestones/v0.2.0-REQUIREMENTS.md`):

- [x] Split decision and descriptions (SPLIT-01 to SPLIT-03), routing gate (GATE-01 to GATE-04), the rename and the
  GREEN line (GRN-01 to GRN-04; GRN-05 dropped)
- [x] Done checks and run scope (DONE-01 to DONE-05), preparatory route (PREP-01 to PREP-04), strategy and green kinds
  (KIND-01 to KIND-03)
- [x] Evals (EVAL-01 to EVAL-03) and release docs (DOC-01)

### Active

<!-- Current scope. Hypotheses until shipped and validated. -->

Milestone v0.2.1 (Debt and hardening): the requirements live in `.planning/REQUIREMENTS.md`. In scope: the
post-release re-measure, backlog 999.10, 999.8, 999.9, 999.6 and 999.7, and IR-13. Longer-term candidates: the Future Requirements in the archived REQUIREMENTS (ADV-01 type-level RED, ADV-02 property-based RED, FUT-OUTSIDE-IN, FUT-02 multi-language examples, FUT-04 Kerievsky split, FUT-METZ-REFACTOR), backlog 999.1-999.4, and npm packaging.

### Out of Scope

<!-- Explicit boundaries. Includes reasoning to prevent re-adding. -->

- Additional plugins beyond `lz-tdd` in 0.0.1 -- start with one plugin, keep structure extensible
- Commands / agents / hooks inside `lz-tdd` for 0.0.1 -- skill-first; add later if a real need appears
- npm packaging/distribution -- git-based marketplace install is sufficient for 0.0.1
- Deep language-specific guides beyond TypeScript examples -- agnostic principles + TS examples cover 0.0.1
- Additional TDD skills under `lz-tdd` (e.g., test naming, triangulation) -- future skills, not 0.0.1
- Outside-in / acceptance / double-loop TDD in `tddux-red` (tddux@0.1.0) -- deferred to a later milestone; unit RED first
- DHH's "TDD is dead" / test-induced design damage as a `tddux-red` source -- excluded by maintainer decision (hard ban)

## Context

- **Current release (tddux@0.1.0, shipped 2026-12-09):** `tddux-red`, `tddux-tpp` and `tddux-refactor` each do their step (edit the code, run the tests, end with a `RED:` or `PIN:`, `GREEN:` or `REFACTOR:` line), and the three hand off to each other until the request is done. `tddux-coach` explains the ideas and guides a person through the cycle without editing. Known debt: the milestone audit's TD items and the open routing-gate evasions (see Active).
- **Last release (lz-tdd@0.0.2, shipped 2026-07-17):** the `lz-tdd` plugin shipped two dual-mode skills -- `lz-tpp` (green step) and `lz-refactor` (refactor step). lz-refactor bundles five reference catalogs (Fowler 62 refactorings + 24 smells + Ch.2 principles; Kerievsky 27; GoF 23 + 5 extra; Functional 19 idioms) with a unified smell taxonomy, a coach decision procedure, and no-oracle principle backing -- 178 Markdown files, `tsc --strict`-clean TS samples, `claude plugin validate . --strict` clean. All 36 milestone requirements satisfied; audit passed; Nyquist 11/11. Books present under git-ignored `.oracle/` (Fowler 2nd ed, Kerievsky, GoF) were sourced ONLY via the clean-room oracle/oracle-reviewer agents (DST-04).
- **Prior state (lz-tdd@0.0.1 shipped 2026-07-04):** first public release -- marketplace + `lz-tdd` plugin + dual-mode `lz-tpp` skill, ~909 LOC under `plugins/`, MIT-licensed. All 24 requirements satisfied; evals 100%/100% trigger recall/specificity, 29/30 coaching.
- Authoritative sources (from the brief):
  - The Transformation Priority Premise -- https://blog.cleancoder.com/uncle-bob/2013/05/27/TheTransformationPriorityPremise.html
  - Fib. The T-P Premise. -- https://blog.cleancoder.com/uncle-bob/2013/05/27/FibTPP.html
  - Robert C Martin -- The Transformation Priority Premise, NDC 2011 -- https://youtu.be/B93QezwTQpI (video id `B93QezwTQpI`)
- JS/TS tail-call caveat: ES6 proper tail calls are implemented only in JavaScriptCore (Safari); V8 (Node/Chrome) and SpiderMonkey (Firefox) do not optimize tail recursion. Recursion-based transformations therefore need stack-safe alternatives in JS/TS -- trampolines, generators-as-state-machines, Continuation-Passing Style (CPS) -- or a switch to the iterative transformation. The skill must teach this explicitly.
- TPP subject matter: an ordered list of "transformations" (for example `{}->nil`, `nil->constant`, `constant->variable`, `statement->statements`, `unconditional->if`, `...->recursion`, `...->while`) applied simplest-first during TDD. Higher-priority (simpler) transformations are preferred to avoid premature complexity and to escape local maxima where a test forces a large leap.
- Build tooling already installed: `skill-creator` plugin (create/optimize the skill and run evals), `plugin-dev` plugin (scaffold marketplace/plugin, validate structure).
- 0.0.1 research artifacts archived to `.planning/milestones/lz-tdd@0.0.1-research/`: STACK, FEATURES (incl. canonical transformation list), ARCHITECTURE, PITFALLS, SUMMARY, and TPP-TYPESCRIPT.md (verified TCO status + trampoline/generator/CPS patterns + functional-vs-imperative decision guide for TPP-05/TPP-07). Fresh tddux@0.1.0 research lands in `.planning/research/`.
- Transcription tooling (local):
  - Primary: `node D:\projects\github\LayZeeDK\lz-cybernetics-ai-plugins\tools\youtube-to-markdown\youtube-to-markdown.mjs B93QezwTQpI --output <prefix>`
  - Fallback (if transcript quality is poor): markitdown CLI at `C:\Users\LarsGyrupBrinkNielse\AppData\Local\Temp\markitdown-mcp-npx\venv\Scripts\markitdown`
- Naming (finalized 2026-07-02): repo `lz-engineering-claude-plugins` (plural), first plugin `lz-tdd`, first skill `lz-tpp` (`/lz-tdd:lz-tpp`). The physical folder rename and GitHub repo creation are complete; the working directory and `origin` remote both use `lz-engineering-claude-plugins`.
- Renamed to TDDux (Phase 23.2, 2026-12-08): marketplace and plugin `tddux`, skills `tddux-red`, `tddux-tpp`,
  `tddux-refactor` and `tddux-coach` (`/tddux:tddux-red` and so on), milestone label `tddux@0.1.0`; the published tags
  keep their names. The repository moved to `tddux/tddux` on 2026-12-09, after PR #3 merged; the local folder name
  stays.
- Remote: https://github.com/tddux/tddux (public; `origin` points there since the 2026-12-09 transfer, and GitHub
  redirects the old `LayZeeDK/lz-engineering-claude-plugins` URL). Install with `/plugin marketplace add tddux/tddux`
  and `/plugin install tddux@tddux`.

## Constraints

- **Tech stack**: Claude Code plugin format -- root `.claude-plugin/marketplace.json`, per-plugin `.claude-plugin/plugin.json`, skills as `SKILL.md` with YAML frontmatter and progressive disclosure. Skills are namespaced by plugin (`/tddux:tddux-green`).
- **Tooling**: Build the skill with `skill-creator`; scaffold and validate the plugin/marketplace with `plugin-dev`.
- **Source authority precedence**: Anthropic News / Claude Code Blog > frontier labs > community resources > Claude Code Docs > skill-creator > plugin-dev. Note: some Anthropic domains block AI fetchers -- use the fetch fallback chain (markdown.new, WebFetch, url-to-markdown, playwright-cli).
- **Public repo hygiene**: MIT license; public contact `larsbrinknielsen@gmail.com`; never use the work email in this repo.
- **Local system**: Windows 11 x64, PowerShell Core + Git Bash; ASCII-only output (no Unicode/emojis); the Grep tool for search; `npm` default package manager.

## Key Decisions

<!-- Decisions that constrain future work. -->

| Decision | Rationale | Outcome |
|----------|-----------|---------|
| Repo is a marketplace named `lz-engineering-claude-plugins` (plural) | Hosts multiple engineering plugins over time; name matches intent | Good -- shipped lz-tdd@0.0.1; marketplace resolves + validates from the public repo |
| First plugin is `lz-tdd` (TDD-focused) | Groups TDD skills; `lz-tpp` is its first skill | Good -- `lz-tdd` ships with `lz-tpp`; additive layout ready for more TDD skills |
| First skill is `lz-tpp` (`/lz-tdd:lz-tpp`) | TPP is the initial high-value TDD capability | Good -- shipped; evals confirm strong triggering + coaching accuracy |
| Skill is coach + reference | Drives next-transformation choice during TDD and explains the premise on demand | Good -- dual-mode verified: auto-triggers as coach, answers on demand as reference. Superseded in Phase 23 |
| Language-agnostic principles with TypeScript examples (functional + imperative) | Broad applicability, grounded in the user's primary stack; paradigm pairing shows how transformation priority shifts (recursion/expressions vs iteration/assignment), per Martin's language-specificity note | Good -- paired FP/imperative TS examples + Fibonacci walk + TCO guidance shipped, tsc-clean |
| Public GitHub, MIT license | Open-source distribution via `/plugin marketplace add` | Good -- MIT LICENSE + public repo; marketplace-add install loop verified |
| Build via `skill-creator` + `plugin-dev` | Follow first-party authoring workflows and guidelines | Good -- passed plugin-validator + skill-reviewer + `validate --strict` (exit 0) |
| First milestone is version 0.0.1 (pre-1.0) | Signals early/experimental status; `plugin.json` version 0.0.1 | Good -- shipped as 0.0.1; GSD milestone id reconciled to v0.0.1 then plugin-scoped to lz-tdd@0.0.1 at complete-milestone |
| Second skill `lz-refactor` under the same `lz-tdd` plugin (one skill, two reference layers -- not a separate `lz-refactor-to-patterns` skill) | Completes the red-green-refactor loop alongside lz-tpp; keeps TDD skills grouped; avoids premature skill split | Good -- shipped lz-tdd@0.0.2; both skills discoverable and namespaced; split deferred to FUT-04 |
| Clean-room oracle model for copyrighted books in `.oracle/` (oracle/oracle-reviewer agents only; main context never reads book prose; own-words only crosses back) | DST-04 / copyright: ship original prose + code + names + facts, never verbatim source | Good -- Fowler/Kerievsky/GoF catalogs authored + verified this way; no-verbatim hygiene gate GREEN; skill-reviewer PASS |
| Plugin-scoped milestone id (`<plugin>@<semver>`) from the start of 0.0.2 | 0.0.1's late relabel churn (v1.0 -> v0.0.1 -> lz-tdd@0.0.1); the marketplace hosts multiple plugins | Good -- lz-tdd@0.0.2 used the scoped id throughout; no rename sweep at close |
| Skill-level loop-audit forcing-function (SKILL.md AUDIT+DECIDE step), shipped post-Phase-14 | Five prior passive-content probes were null on the output-warrant axis; an active enumeration step reproduced skill-alone recall while staying precise | Pending -- first non-null + safe lever; held-out A/B recall 5/5 vs 0/3 control, 0/5 over-conversions; needs `/reload-plugins` to go live in-session |
| Third skill `lz-red` (`/lz-tdd:lz-red`) under `lz-tdd` for the RED step (lz-tdd@0.0.3) | Completes red-green-refactor alongside lz-tpp (green) + lz-refactor (refactor); keeps TDD skills grouped | Good -- shipped as `tddux-red` in tddux@0.1.0 |
| `lz-red` testing stance = adaptive auto-detect (match house idiom; route by structural control/seams -> Bernhardt FCIS / Metz Magic-Tricks matrix / Feathers no-seam legacy; "listen to the tests"), not one fixed school | Brownfield cannot assume functional core-imperative shell; Metz's message matrix is design-agnostic; Feathers creates a seam first | Good -- shipped in tddux@0.1.0 (RTR requirements complete) |
| `lz-red` source access model: owned sources live git-ignored in `.oracle/` clean-room (own-words only, DST-04) -- books (RCM *Clean Code*; Metz + Owen *99 Bottles JS Ed*, for test naming) plus a transcribed-talk + written-content library under `.oracle/videos/` and `.oracle/written-content/` (Metz *The Magic Tricks of Testing* for the message matrix, *The Design of Tests*, and other Metz talks; Gary Bernhardt *Boundaries*; Kent Beck *Test Desiderata* + essays; Ian Cooper); remaining unowned refs = no-oracle high-confidence core; DHH hard-banned | Copyright hygiene: never commit verbatim copyrighted transcripts/prose; ship own-words synthesis | Good -- 0.0.3 Phase 17 uses these owned sources (message-matrix source corrected 99 Bottles -> Magic Tricks 2026-07-19) |
| Verbatim transcripts of copyrighted talks are never committed to this public repo (git-ignored `.oracle/` only) | Open-source copyright hygiene; recorded talks are all-rights-reserved by default | Good -- NDC-2011 TPP transcript removed from HEAD (b79adef), no history rewrite |
| lz-tdd@0.0.3 scope = unit RED only; outside-in / acceptance / double-loop deferred | Keep `lz-red` lz-tpp-sized; avoid premature scope | Good -- held through tddux@0.1.0; outside-in stays FUT-OUTSIDE-IN |
| Skills perform their step; explaining and guiding move to `lz-tdd-coach` | Lars 2026-11-24 (D-01, D-14): "an agent using the skill makes the red/green/refactor step/changes automatically and keeps progressing between the TDD phases and cycles"; `lz-red`, `lz-tpp` and `lz-refactor` edit the code, run the tests and end with a `RED:` / `GREEN:` / `REFACTOR:` line, and `lz-tdd-coach` explains and guides without editing | Good -- shipped in tddux@0.1.0 (Phase 23 verification passed); the loop re-measure items from the 23.1.1 overrides carry into 0.1.1 |
| Rename to TDDux: plugin and marketplace `tddux`, skills `tddux-red` / `tddux-tpp` / `tddux-refactor` / `tddux-coach`, `TDDUX_` public and `_TDDUX_INTERNAL_` internal environment variables, milestone label `tddux@0.0.3` | Lars 2026-11-26 (the name mapping) and 2026-12-07 (answers to the Phase 23.2 research questions, recorded verbatim in 23.2-RULINGS.md); published tags, frozen history and other repositories' names keep their names | Good -- shipped in tddux@0.1.0 (Phase 23.2); the milestone label became `tddux@0.1.0` (next row) |
| Move the repository to `tddux/tddux` right after the milestone PR merges | Lars 2026-12-07, verbatim: "I pre-approve the repo transfer"; the marketplace and plugin names match the owner and repository | Done 2026-12-09 -- transferred after PR #3 merged; tags `lz-tdd@0.0.1` and `lz-tdd@0.0.2` kept; `tddux@0.1.0` tagged and released there |
| Milestone and plugin version `tddux@0.1.0`, not 0.0.3 | Lars 2026-12-09, verbatim: "Rename the `tddux@0.0.3` milestone to `tddux@0.1.0` sine renaming the plugin and skills should definitely be considered a pre-release breaking change according to SemVer". `plugin.json`, CHANGELOG and the live planning labels say 0.1.0; phase records written before the ruling keep 0.0.3 | Done 2026-12-09 |
| Next milestone `tddux@0.1.1`, not 0.0.4 | Lars 2026-12-09, verbatim: "1: No, pre-release SemVer calls for tddux@0.1.1 for features/patches/bugfixes. It would be tddux@0.2.0 only for breaking changes." Deferred items and backlog 999.1 now say 0.1.1; earlier records keep 0.0.4 | Done 2026-12-09 |

| tddux@0.1.1 is a debt milestone; the `tddux-green` skill follows it | Lars 2026-12-09, verbatim: "Scope for tddux@0.1.1: Candidate D, then Candidate E 999.5 tddux-green skill in the milestone following it" (Candidate D = the debt deferred from 0.1.0; 999.5 = the tddux-green backlog phase) | Good -- tddux@0.1.1 shipped 2026-12-13 with no new skill behaviour beyond the routing its deferred items required; tddux-green is next |
| The repository serves only the `tddux` plugin; milestones use a `v` prefix from the next one on | Lars 2026-12-13, verbatim: "We can lose the `tddux@` prefix from future milestones and use a `v` prefix instead if that's better for GSD Core, for example for milestone close. The repo is no longer intended as a multi-plugin marketplace repo, only dedicated for the `tddux` plugin". GSD Core's `milestone.complete` refuses `@` in a label, so 0.1.0 and 0.1.1 were archived by hand; a `v` label lets the workflow run. This supersedes the plural-marketplace and plugin-scoped-label rows above; published tags keep their names | Good -- `v0.2.0` closed through GSD Core's `milestone.complete` with no hand archiving |
| Release tags and GitHub Releases use the `v` prefix from `v0.1.2` on | Lars 2026-12-13, "1: OK" to Claude's recommendation: tag and release `v0.1.2` the same as the milestone label; published tags (`lz-tdd@0.0.1`, `lz-tdd@0.0.2`, `tddux@0.1.0`, `tddux@0.1.1`) keep their names | Good -- tag and Release `v0.2.0` on b78d476e, 2026-12-20 |
| Each phase runs `/gsd-spec-phase <N> --auto` before `/gsd-discuss-phase <N> --analyze --auto` | Lars 2026-12-13, verbatim: "Use /gsd-spec-phase <phase-number> --auto instead of/before /gsd-discuss-phase <phase-number> --analyze --auto for this and future milestones"; rule in `AGENTS.md` | Used in Phase 29 and 30; replaced 2026-12-14 by the next row |
| Each phase starts with spec, discuss or both, chosen per phase and recorded in ROADMAP.md | Lars 2026-12-14, verbatim: "Decide whether to use /gsd-spec-phase <phase-number> --auto or /gsd-discuss-phase <phase-number> --analyze --auto for each phase", then "...and/or"; rule in `AGENTS.md` | Good -- each of Phases 30-37 recorded its choice in ROADMAP.md and planned from it |
| A breaking change to `tddux-tpp` (for example `user-invocable: false`) is acceptable, released as 0.2.0, if the research recommends that direction | Lars 2026-12-13, verbatim: "Setting user-invocable: false on tddux-tpp and making the release 0.2.0 would be acceptable if that's a recommended direction". Acceptance of a cost, not a choice between the split options | Good -- used: the full fold removed `/tddux:tddux-tpp`, released as 0.2.0 |
| Core Value blends the oracle authorities: green is the simplest sufficient production-code change, the move follows confidence (Beck), TPP's rough priority order ranks the moves that make code handle more cases (Martin), non-generalizing greens follow their own references, and structure changes (including replacing a fake's constant on a green bar) are refactoring | Lars 2026-12-13: "Use the oracle reviewer to align with Robert C. Martin on TDD GREEN and TPP"; "1-3: OK" (Martin-aligned text, GRN-05 rewind, no refactoring on red) and "4-5: Defer to later milestones"; then, after asking whether that limited green to TPP, "1: OK" to a blended version reviewed against every authority; "1-2: OK" on Q1 (a fake's constant replaced on a green bar is application-code refactoring; Martin disagrees) and Q2 (only production code recognizing the test's inputs to fake a general rule is banned; a distinct-case branch is allowed); "1: OK" to the final wording. Evidence: `.planning/research/core-value-draft.md`, `core-value-blended-reviews.md` (seven sources plus a final check) | Good -- shipped in v0.2.0's `tddux-green` text and reviewed by the oracles phase by phase |
| Full fold: `tddux-tpp` folds into a `tddux-green` skill that owns the whole green step, TPP included; `/tddux:tddux-tpp` goes, so the release is 0.2.0; the Core Value now names `tddux-green` as the skill that picks the transformation | Lars 2026-12-13 23:44 CET, verbatim: "1-2: I would prefer the green and tpp skills folded since there is no measurable difference and "TPP" isn't a TDD phase. By folding it into the green skill, consumers get its benefits without having to know about "Transformation Priority". Adapt the Core Value as/if necessary." Against Claude's recommendation (green-consults-tpp); record and evidence in `.planning/phases/29-split-decision/29-DECISION.md` | Good -- Phase 31 applied it with TPP parity at the 0.1.1 numbers; shipped in v0.2.0 |
| After the full fold, the milestone, tag and GitHub Release are `v0.2.0` (branch `gsd/v0.1.2` keeps its name); Phase 31 splits into "Fold rename" (with the TPP-parity re-run) and 31.1 "Green owner behaviours"; eight requirements are restated for one green skill; only the full-fold routing suites from Phase 29 stay | Lars 2026-12-14, "1-4: OK" to Claude's recommendations after the post-fold roadmap analysis (`29-AFK-LOG.md`) | Applied 2026-12-14 to ROADMAP.md and REQUIREMENTS.md |
| Every green ends with one GREEN line form; a green that makes the code handle more cases names its transformation with no TPP rank number (GRN-04) | Lars 2026-12-14, "1: OK" to Claude's recommendation (option B): the fold keeps users from needing TPP's vocabulary, so the report drops the rank list position | Good -- the GREEN line form lives once in `green-done.md`, shipped in v0.2.0 |
| High-impact, not-high-confidence questions go to the `oracle` agent first throughout `v0.1.2` (now `v0.2.0`) | Lars 2026-12-13, verbatim: "Consult the oracle on questions in the auto-trap quadrant", then "...throughout this milestone"; rule in `AGENTS.md` | Good -- used throughout v0.2.0; questions the books did not settle stayed UNRESOLVED for Lars |

## Evolution

This document evolves at phase transitions and milestone boundaries.

**After each phase transition** (via `/gsd-transition`):
1. Requirements invalidated? -> Move to Out of Scope with reason
2. Requirements validated? -> Move to Validated with phase reference
3. New requirements emerged? -> Add to Active
4. Decisions to log? -> Add to Key Decisions
5. "What This Is" still accurate? -> Update if drifted

**After each milestone** (via `/gsd:complete-milestone`):
1. Full review of all sections
2. Core Value check -- still the right priority?
3. Audit Out of Scope -- reasons still valid?
4. Update Context with current state

---
*Last updated: 2026-12-20 -- started milestone v0.2.1 (Debt and hardening): Current Milestone and Active. Previous: 2026-12-20 after the v0.2.0 milestone -- What This Is, Current State, Validated, Active and the outcomes of the v0.2.0 Key Decisions. Previous: 2026-12-14 -- milestone relabelled v0.2.0 after the full fold; Key Decisions for the roadmap restatement and the one-form GREEN line. Previous: 2026-12-13 -- started milestone v0.1.2 (tddux-green skill): Current Milestone, Active, and Key Decisions (`v` tags, spec before discuss, oracle on trap-quadrant questions). Previous: 2026-12-13 after the tddux@0.1.1 milestone -- What This Is (one-plugin repository), Current State, Validated, Active and Key Decisions (outcome of the 0.1.1 scope ruling; the `v` milestone prefix). Previous: 2026-12-09 -- started milestone tddux@0.1.1 (debt paydown): Current Milestone, Active and the scope ruling. Previous: 2026-12-09 after the tddux@0.1.0 milestone -- What This Is, Current State, Validated, Active, Context and Key Decisions updated for the shipped release and the move to `tddux/tddux`. Previous: 2026-12-08 -- Phase 23.2 carried the TDDux names into the live sections (What This Is, Core Value, Current Milestone, Active, Context, Constraints) and added the rename decision; shipped and dated records keep the names they had. Previous: 2026-07-18 -- started milestone lz-tdd@0.0.3 (`lz-red` skill, RED phase): added the Current Milestone section, reset Active scope to lz-red, added Out of Scope boundaries (outside-in deferred; DHH banned), and logged Key Decisions (adaptive testing-stance router, source access model, talk-transcript copyright rule + NDC-2011 removal). Previous: 2026-07-17 after shipping lz-tdd@0.0.2 (lz-refactor Skill).*

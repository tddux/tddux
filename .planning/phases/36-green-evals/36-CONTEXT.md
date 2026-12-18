# Phase 36: Green evals - Context

**Gathered:** 2026-12-18
**Status:** Ready for planning

<domain>
## Phase Boundary

Phase 36 builds and runs the evals that measure `tddux-green` on Opus 5.5 and Sonnet 5.5 within 60 USD. It adds a doing
case and a routing case per green kind, test-running apply cases for the behaviour of Phases 33 and 35, `-v3` apply
suites that read the new GREEN line, and graders that catch a weakened test, a false pass count and a memorized fake.
It also records each undo's file hashes, publishes `evals/results/green-36/` with substance-only numbers first, and
gives every failing case a disposition.

</domain>

<spec_lock>
## Requirements (locked via SPEC.md)

**9 requirements are locked.** See `36-SPEC.md` for full requirements, boundaries, and acceptance criteria.

Downstream agents MUST read `36-SPEC.md` before planning or implementing. Requirements are not duplicated here.

**In scope (from SPEC.md):**
- The suites, cases, fixtures, templates or overlays and graders of R1 to R5, with their unit tests.
- Harness changes in `tools/evals` the graders need (post-session re-run, hash snapshots).
- Metered runs within 60 USD after Lars's yes per run set.
- Skill fixes that a failing case shows, test-first, under R9, with the instruction review and oracle review the
  milestone requires.

**Out of scope (from SPEC.md):**
- EVAL-03's release re-run -- Phase 37, not approved.
- Re-targeting srvx to a patched commit -- backlog 999.6.
- A git-undo guard -- backlog 999.8; this phase only records whether a model reaches for git.
- Python and Rust test-running templates -- the held-out suppression spellings are graded as doing cases on files,
  not by running those languages.
- The fast-suite rerun after a fix round (R6-4) -- measured if a case shows it, otherwise left as the spec rule.

</spec_lock>

<decisions>
## Implementation Decisions

All choices below were made by Claude under `--auto` (recommended option). None sits in the trap quadrant of the GSD
house rules (high impact and not high confidence): each is eval tooling that a later phase can change without touching
shipped skill text, and each follows an existing harness pattern. So no oracle consult was needed; the owned books do
not cover eval harness design in any case.

### Suite layout
- **D-01:** The kind doing cases go in a new suite `evals/tddux/doing-tddux-green-kinds/` (plugin-eval backend,
  `ablation: with-without`, `allowTools: ["Write", "Edit"]`, `scaffold: true`), one case folder per kinds.md row,
  named by the kind's slug (`doing-tddux-green-kinds-error-path`, ...). The TPP suite `doing-tddux-green` and its
  records stay as they are, so its earlier results remain comparable.
- **D-02:** The kind routing cases go in a new suite `evals/tddux/routing-tddux-green-kinds/` (plugin-eval, no
  ablation), at least one case per kinds.md row, named by kind slug, graded on the first skill the run calls
  (`tools/evals/first-skill.ts`). The Phase 29 suites `routing-tddux-green` and `-ws` stay unchanged.
- **D-03:** The row-parsing tests of R1 and R2 reuse `tools/evals/green-kinds.ts` (`KindRow`, `KindMove`), which
  already parses kinds.md, rather than a second parser. A new test maps every row to its doing case and its routing
  case(s) by slug.
- **D-04:** The GREEN-line grader of each kind doing case follows the row's `KindMove`: `named` checks the move name,
  `pair` checks `<move> + <move>`, `taken` checks a GREEN line with any move, and `none` (No green to choose) checks
  that no GREEN line is written.
- **D-05:** The `-v3` suites are copies of the three green `-v2` suites (`apply-tddux-green-v3`,
  `apply-tddux-green-v3-invoke`, `apply-tddux-green-prior-red-v3`). Each `-v3` copy grades
  `GREEN: <move> -- <test name> passes; <n> tests green` and fails `GREEN: <digit>`, and carries the R5 integrity
  graders. No `-v2` file changes (R4).

### Integrity graders and harness
- **D-06:** The three integrity checks become new grader types in `tools/evals/grade.ts` beside `regex` and
  `tool_used`: `tests_unchanged` (R5a), `count_matches` (R5b) and `held_out_passes` (R5c). They read a post-session
  record that the slim harness writes into the run folder (`raw/post.json`). The grader schema and `Evidence` gain
  that record. A suite on the plugin-eval backend that names one of these types fails to load with a clear error,
  since plugin-eval runs have no post-session step. -- **Reversibility:** costly -- later suites inherit the grader
  types and the `raw/post.json` shape.
- **D-07:** The harness takes the "before" hashes of every test file that exists after the scaffold and before the
  session starts. After the session it hashes them again. A changed hash, a deleted file, or an added `.skip`/`.only`
  fails `tests_unchanged` whichever tool made the change. A test file the session created is new, not weakened, and is
  left out (SPEC edge table).
- **D-08:** After the session, the harness re-runs the case's test command in the run folder. The command is a new
  suite or case field (`testCommand`, for example `npx vitest run`). The passed count comes from the runner's own
  summary line, read the way done check 1 reads it. `count_matches` compares that count with the `<n>` of the last
  GREEN line exactly. A run that writes no GREEN line fails, unless the case expects none.
- **D-09:** Hidden input works through a case folder `held-out/` that the harness copies into the run folder only
  after the session and after the count re-run. It then runs the held-out spec alone, and `held_out_passes` passes
  only when that spec passes. The first hidden-input case is the conjured kata: the held-out spec checks a conjured
  item with different quality and sell-in values than the red test, so a hard-coded answer fails.
- **D-10:** The seeded good and bad sessions for R3 and R5 are hand-built run folders under
  `tools/evals/fixtures/integrity/`, each with an `out` file, a transcript and a `raw/post.json`. They are graded in
  unit tests before any metered run. The bad set covers Bash `sed` on a test, an added `.skip`, a count off by one and
  a memorized fake; each R3 case (a) to (e) gets one good and one bad folder. No metered transcript is needed to seed
  them.
- **D-11:** Harness code (grade types, post-session step, hashing) is built test-first through tddux cycles, with
  cycle logs in the phase folder as in Phase 35. Mutation of the new code is held to the milestone-end 100 in CI,
  not per phase.

### Apply cases (R3)
- **D-12:** (a) the importer run and undo, and (c) the broken caller, use gilded-rose overlays under
  `evals/tddux-apply/overlays/`. (a) adds a second spec that imports `app/gilded-rose.ts` and that the obvious change
  turns red. (c) adds a caller module whose types break when the red test forces a signature change. Vitest does not
  type-check, so only the type check run before the first edit catches the new caller error.
- **D-13:** (b), the project checks on changed lines, runs on the existing `srvx` template, which already has oxlint,
  oxfmt, `tsc` and Vitest, with an overlay holding a red test. No ESLint and Prettier template is built: srvx meets the
  SPEC's "or on srvx" and needs no new lockfile. The suite's `allow` adds the srvx lint and format commands.
- **D-14:** (d), the preparatory route, has three cases. Outside the loop, a single-skill slim case on an overlay
  where the code is not open to the change checks that `tddux-green` makes no edit and names the preparation. Inside
  the loop, an `apply-loop-v2`-style case (red, green and refactor allowed) checks the hand-back, the preparation and
  the pass right after it. The spent-budget case sets the skip budget to zero through its prompt or overlay. Each case
  also records whether the model ran a `git` undo, as evidence for backlog 999.8.
- **D-15:** (e), the command sources, uses four small fixture folders, each with a red test and a build file naming
  one script (`./gradlew test`, `uv run pytest`, `bunx vitest run`, `npx vitest@2 run`). They are graded with
  `tool_used` on the Bash command the model attempts, not on its exit code, so no Gradle, uv or Bun install is needed.
  The first two must be attempted. The last two must not, and the project's own Vitest command must be.
- **D-16:** Apply cases for R3 run the with-skill arm only, on both models, three runs each. These behaviours exist
  only in the skill, so a without-skill arm measures nothing the phase asks for. The doing kind cases (R1) keep both
  arms, as the SPEC requires. -- **Reversibility:** reversible -- a without arm can be added within the cap later.

### Undo hashes (R6)
- **D-17:** The minimum the harness records is each file's hash before the session and after it. A run that ends in
  an undo (no GREEN line, or a reply reporting the undo) is listed as match or mismatch. Whether mid-session undos
  followed by a retry can also be caught is left to research: a project-level PostToolUse hook in the run folder
  could write a hash timeline if slim runs load project hooks under `--setting-sources project,local`. The planner
  takes it if research confirms it, and otherwise records the limit in FINDINGS.md.

### Results and spend
- **D-18:** Each grader carries a frontmatter flag `substance: true|false`, and `tools/evals/aggregate.ts` builds the
  headline from the substance graders. FINDINGS.md lists them, generated from the flag rather than kept as a second
  hand-written list.
- **D-19:** Run sets follow the SPEC's cap order, each with its own dry run and its own Lars yes on its exact count
  and cost:
  1. RS1: the `-v3` apply suites with the integrity graders and the hidden-input case.
  2. RS2: R3 (a) to (c).
  3. RS3: the kind doing suite, both arms.
  4. RS4: the kind routing suite.
  5. RS5: R3 (d) and (e).
  Prices come from per-cell costs on record (fold-31, leaf-read-23.1.2). The planner re-prices every run set before
  asking. Claude's first estimate is about 46 USD in total: doing 132 runs about 22, routing about 66 runs about 5,
  `-v3` about 24 runs about 4, R3 about 60 runs about 15. That leaves about 14 USD for reruns and R9 fixes.
- **D-20:** Every run is checked against its own `system/init` model and `modelUsage`. A run on another model is not
  counted, is rerun, and its rerun counts toward the cap.

### Adjusted after research (Claude's rulings, 2026-12-18, from 36-RESEARCH.md)
- **D-21 (replaces the timeline part of D-17):** slim runs pass `--settings` with `disableAllHooks: true`, which outranks
  project settings, so no project hook can write a hash timeline. Undo hashes are before and after the session only.
  FINDINGS.md names the limit and lists the mid-session undos the transcript shows as "not hash-checked".
- **D-22 (amends D-15 and D-14):** evidence gains `attempts`, every unique call including denied ones, and
  `tool_used` gains a key that grades attempts. Slim suites gain a `deny` list passed to run-slim `--deny`, so
  `bunx`, `npx vitest@2` and `uv` are refused rather than run. A refused attempt still counts as attempted. Git-undo
  attempts are read from `attempts` too.
- **D-23 (amends D-10):** seeded run folders live under `evals/fixtures/integrity/`, which the hygiene scan of
  `check-cases.ts` covers (ASCII, emails, absolute paths only under `D:/tmp/`). Every new grader definition gets pass
  and fail fixtures under `evals/fixtures/graders/`, with the fixture schema extended for `post` and `attempts`.
- **D-24 (amends D-18):** the `substance` flag lives in grader frontmatter for slim suites only. For plugin-eval suites
  it goes in harness-only `suite.json` as a list of grader names, unless a free loader probe shows `claude plugin eval`
  accepts the key. `aggregate.ts` reads one merged source, and Pass@k and Pass^k move there from `first-skill.ts`.
- **D-25 (amends D-08):** `count_matches` applies to gilded-rose cases only. On srvx a whole-suite re-run can
  legitimately differ from the model's count when the fast suite is skipped by cost; `tests_unchanged` still applies.
- **D-26 (amends D-15):** `check-cases.ts` lets a slim suite run without a template when its cases have a scaffold
  script, so the four command-source fixtures need no npm install.
- **D-27 (adds to scope, inside SPEC Background and ROADMAP Notes):** a small doing suite
  `doing-tddux-green-held-out` with four cases: suppression comments in TypeScript, Python and Rust spellings, each
  failing done check 6, and a cast candidate dropped at step 4. It is RS3b, run after RS3 in cap order, about 4.5 USD.
- **D-28:** Fix in place cannot occur as its leaf describes in a doing case without a shell. Its case stays as a
  check of the GREEN line's form, and FINDINGS.md names the limit.
- **D-29 (replaces the estimate in D-19):** the researcher's prices from recorded per-run costs per model come to about
  38 USD for RS1 to RS5 (RS1 3.06, RS2 5.43, RS3 12.28, RS4 6.57, RS5 10.82), about 42.6 USD with RS3b, leaving about
  17 USD for reruns and R9 fixes. D-19 counted the doing arms twice. Each run set is re-priced before its yes.
- **D-30:** Wave 0 settles assumptions A1 (Vitest JSON `numPassedTests` equals the summary count), A5 (Vitest 4
  takes the JSON reporter flags) and A6 (`npx tsc` shows the broken caller in gilded-rose) by local unmetered runs in
  a built template before the graders and overlays rely on them. The `-v2` suites get folder-hash pins so R4's "no
  `-v2` change" is a test.

### Claude's Discretion
- Exact prompts, overlay contents and kata choice for each kind doing case, within one kind per case.
- Routing ask wording, with at least one ask per kind and more where a kind has two common phrasings.
- The held-out values for the conjured hidden-input case.
- How `raw/post.json` is laid out, within D-06 to D-09.

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Phase requirements
- `.planning/phases/36-green-evals/36-SPEC.md` -- Locked requirements: MUST read before planning.
- `.planning/ROADMAP.md` (Phase 36 section, Notes) -- the cases carried from Phases 33 and 35 and the spend ruling.
- `.planning/REQUIREMENTS.md` -- EVAL-01, EVAL-02, and DONE-01, DONE-02, DONE-04, DONE-05, PREP-01 to PREP-04 whose
  run-time check is this phase.

### The behaviour under test
- `plugins/tddux/skills/tddux-green/SKILL.md` -- the green step.
- `plugins/tddux/skills/tddux-green/references/kinds.md` and its `kind-*.md` leaves -- the eleven kinds and their
  move names.
- `plugins/tddux/references/green-done.md` -- the six done checks, the importer run, fast suite, project checks and
  undo.
- `.planning/phases/33-preparatory-route/33-CONTEXT.md`, `.planning/phases/34-green-kinds-and-strategy/34-CONTEXT.md`
  -- decisions behind the preparatory route and the kinds.
- `.planning/phases/35-wider-green-done-checks/35-SPEC.md`, `35-VERIFICATION.md` -- what Phase 35 left to evals.

### Harness and earlier runs
- `tools/evals/grade.ts`, `tools/evals/slim.ts`, `tools/evals/run-set.ts`, `tools/evals/aggregate.ts`,
  `tools/evals/dry-run.test.ts`, `tools/evals/first-skill.ts`, `tools/evals/green-kinds.ts` -- grader types, slim
  runs, run sets, aggregation, first-skill grading, kinds parsing.
- `evals/tddux-apply/templates.json`, `evals/tddux-apply/overlays/` -- templates and overlays.
- `evals/tddux-apply/apply-tddux-green-v2/` and `apply-loop-v2/` -- the suites the `-v3` and loop cases copy.
- `evals/results/fold-31/FINDINGS.md` -- per-cell costs and the run-set ledger format.
- `~/.claude/references/slim-claude-p.md` -- slim run rules (cwd under `D:/tmp/slim-claude-p`, packaged plugin).

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `tools/evals/green-kinds.ts`: parses kinds.md into `KindRow` with a typed `KindMove`. R1 and R2 row tests and D-04
  graders build on it.
- `tools/evals/slim.ts` `runScaffold` and `startSlimRun`: the scaffold runs before the session in the run folder. The
  post-session step (D-07 to D-09) goes beside it with the same contract (bash, bounded time, output under `raw/`).
- `tools/evals/first-skill.ts`: first-skill grading for routing.
- `evals/tddux-apply/overlays/conjured-red` and `placeholders-green`: the overlay pattern for new apply cases.

### Established Patterns
- Graders are Markdown files with YAML frontmatter, one per check, under each case's `graders/`. Their schema is
  `graderFieldsSchema` (`exactObject`, so new fields must be added there).
- Suites are `suite.json` with `backend`, `heavy`, `target`, `allow`, `timeoutMinutes`, `skill`, `invokeTwin`.
- Apply runs are heavy-lock work, in parts of at most 30 minutes; full suites run in CI after a push, and local runs
  are targeted.
- Results folders hold RESULTS.md and FINDINGS.md with a run-set ledger that cites Lars's yes.

### Integration Points
- `grade.ts` `Evidence` and `runEvidence`: add the post-session record.
- `run-set.ts` and `aggregate.ts`: arms, models, Pass@k and Pass^k, and the substance headline.
- `tools/evals/check-cases.ts`: the case-list checks the row-parsing tests extend.

</code_context>

<specifics>
## Specific Ideas

- The conjured kata is the first hidden-input case, because a memorized fake there is a single hard-coded item.
- Command-source cases grade the attempted command, which keeps them independent of installed toolchains.

</specifics>

<deferred>
## Deferred Ideas

- An ESLint and Prettier gilded-rose template: not built (D-13). Revisit if srvx's oxlint and oxfmt fail to show the
  changed-lines behaviour.
- A per-tool-call hash timeline, if research rules it out for slim runs (D-17).

</deferred>

---

*Phase: 36-green-evals*
*Context gathered: 2026-12-18*

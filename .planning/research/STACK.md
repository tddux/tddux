# Stack Research

**Domain:** the green step of the `tddux` Claude Code plugin (milestone v0.1.2, the `tddux-green` skill)
**Researched:** 2026-12-13
**Confidence:** HIGH for what the repository's checkers, graders and eval suites do (read directly, file and line
named). MEDIUM for the Claude Code skill mechanics (current first-party docs page, fetched through markdown.new on
2026-12-13; the GSD `classify-confidence` seam rates the fetch provider LOW, so nothing below rests on the docs alone
where the repository can show it, and the one cost claim that rests only on the docs is marked "measure").

Scope: only what the green-step work adds to or changes in the validated stack (plugin and marketplace format,
SKILL.md with progressive disclosure, `claude plugin validate --strict`, erasable TypeScript checkers, `claude plugin
eval` and slim `claude -p` harnesses, StrykerJS in CI). Read with `FEATURES.md` (options A to E, checks GD-1 to GD-10).

## Headline

1. **No new technology, dependency or Claude Code feature is needed.** Every option is Markdown under
   `plugins/tddux/` plus edits to TypeScript checkers and eval suites that already exist. The toolchain versions stay
   as pinned (table below).
2. **The GREEN report-line graders do not parse the TPP number.** Every committed `green-line` and `loop-lines` grader
   is a regex of the form `GREEN: <anything> -- <anything> passes[; N tests green]`. A non-TPP form such as
   `GREEN: error path (catch and rethrow) -- <test> passes; 4 tests green` passes all of them unchanged. GD-10 costs
   no grader change as long as the new form keeps ` -- <test> passes` and, with a shell, `; N tests green`. (This
   corrects FEATURES.md's "every grader that parses `GREEN:` is touched": the graders are not touched; the text tests
   that pin example lines and the routing gate are.)
3. **The expensive part is the routing gate, not the graders.** The gate in
   `.claude/skills/tddux-red-workspace/tools/` models the plugin as a three-skill cycle with exactly one owner per step
   (`red -> tddux-red`, `green -> tddux-tpp`, `refactor -> tddux-refactor`). Option C (FEATURES.md's recommendation)
   needs a concept the gate does not have: a specialist skill consulted inside a step, plus the no-ping-pong rule. That
   is a new gate rule with evasion fixtures and mutation 100, not a constant change.
4. **No Claude Code skill feature lets two skills share a step.** Sharing works through what the plugin already uses:
   one reference under `plugins/tddux/references/` read through `${CLAUDE_PLUGIN_ROOT}`, and one skill loading the other
   by name through the Skill tool. The invocation-control fields (`disable-model-invocation`, `user-invocable`) would
   break option C if set on `tddux-tpp`; leave both at their defaults.

## Recommended Stack

### Core Technologies (unchanged; what the green work touches in each)

| Technology | Version | Purpose | What the green step adds or changes |
|------------|---------|---------|-------------------------------------|
| `plugins/tddux/skills/<skill>/SKILL.md` | Agent Skills format, Claude Code current line | The skill bodies | A new `tddux-green/SKILL.md` (options A, B, C) with the `## Doing the step` section before `## Decision procedure`, as `check-skills.ts` enforces. Option E grows `tddux-tpp/SKILL.md` instead. |
| `plugins/tddux/references/` (plugin-wide) | n/a | Text shared by several skills, loaded through `${CLAUDE_PLUGIN_ROOT}/references/...` | A new shared file for the green-done checks (GD-1 to GD-10) and both GREEN line forms, cited by every skill that writes a GREEN line. The docs name `${CLAUDE_PLUGIN_ROOT}` as the way to reach "resources shared between the plugin's skills"; `red-green-refactor.md` already works this way. |
| `.claude-plugin/plugin.json`, `.claude-plugin/marketplace.json` | plugin `0.1.1` today | Plugin identity and catalog | `version` `0.1.2` for options B, C, E; `0.2.0` for option A (it removes `/tddux:tddux-tpp`; Lars 2026-12-09: "It would be tddux@0.2.0 only for breaking changes."). Both descriptions say `tddux-tpp` "makes it pass"; rewrite them to name `tddux-green`. `shipped-contract.test.ts` requires both to keep naming `tddux-coach`. |
| `claude plugin validate . --strict` | Claude Code current line | Structural gate | Nothing to configure: `skills/` is auto-discovered, so a new skill folder needs no manifest path. |

### Supporting Libraries (repository-only; versions as pinned in `tools/evals/package.json`)

| Library | Version | Purpose | Change for the green work |
|---------|---------|---------|---------------------------|
| Node.js | `^22.18.0 \|\| ^24.11.0 \|\| ^26.13.0` (engines) | Runs the erasable TypeScript checkers by type stripping | None. |
| TypeScript | 6.0.3 | `tsc -p` in `npm run check` | None. Useful lever: the gate's tables are typed `Record<(typeof skillNames)[number], ...>`, so adding `"tddux-green"` to `skillNames` makes `tsc` list every table that lacks an entry. Use that instead of hunting by hand. |
| zod | 4.6.7 | Parses suites, graders, corpora | None. |
| @stryker-mutator/core, api, typescript-checker | 10.1.1 | Mutation testing in CI (`evals-mutation.yml`, `workspace-mutation.yml`) | None. Every changed checker must reach mutation 100 by milestone end (house rule since 2026-11-28; heavy runs go to CI). |
| @muirjs/siryn-node-test, madrox-node-test, proteus-* | 0.0.2 | Pinned Stryker runner and table tests for `node:test` | None. |

### Development Tools (existing; how each is used for this milestone)

| Tool | Purpose | Notes |
|------|---------|-------|
| `claude plugin eval` (`tools/evals/plugin-eval.ts`) | Trigger, routing and doing suites, with-without ablation | Grader types in the local grader are only `regex` and `tool_used` (`tools/evals/grade.ts`). An ordering check ("`tddux-green` fired before `tddux-tpp`") is expressible only as `regex` with `target: trace` and `flags: s`, and only on the plugin-eval backend: a slim run has no trace. |
| slim `claude -p` (`tools/evals/slim.ts`, `run-slim.ts`) | Apply suites on real code (`evals/tddux-apply/`) | GD-2 and GD-8 need a fixture with neighbouring specs, a linter and a formatter. See "Eval fixtures" below. |
| `tools/evals/port-cases.ts` | Generates the trigger suites and the routing suite byte for byte from recorded sets | Adding a skill means extending its `skills` tuple, which regenerates `sibling-quiet-tddux-green` graders in every trigger case. Relabel generic make-it-pass fire cases with a list shaped like the existing `coachFlips`, not by hand-editing generated files (the byte-for-byte test would fail). |

## What Each Option Touches (tooling cost)

Measured on 2026-12-13 with `rg` over the tracked tree (excluding `node_modules`, frozen `evals/results/` and
`reports/`). "Text edit" means a string literal or heading the checker reads; "model change" means new logic.

### Shared by every option that adds `tddux-green` (A, B, C)

| Area | Files | Change |
|------|-------|--------|
| Skill contract | `tools/evals/check-skills.ts` (`doingSkills`, lines 72-76) | Add `{ skill: 'tddux-green', kind: 'green', prefix: 'GREEN: ', next: 'tddux-refactor' }`; change `tddux-red`'s `next` to `tddux-green`. The new SKILL.md must then show a shell and a no-shell GREEN example in a `text` fence, say "never undo through git" if it says undo, name `tddux-coach` in its Doing section, and carry the Explain-mode hand-off phrase. `checkCoach` requires `tddux-coach` to link a file in every doing skill's `references/`, so `tddux-green` needs a `references/` folder and the coach a link into it. |
| No-install rule | `tools/evals/shipped-contract.test.ts` (`muirTestEach([...])`) | Add `tddux-green`; its SKILL.md must say "Never install a dependency". This also binds GD-8: the green step runs the project's own lint, type check and formatter, and never installs one. |
| Example-line text tests | `tools/evals/loop-text.test.ts`, `leaf-read-text.test.ts` | These pin TPP example lines in `tddux-tpp` (for example `GREEN: 6 (unconditional -> if)`). Under C they stay; add pins for `tddux-green`'s lines in both forms. |
| Trigger and routing suites | `tools/evals/port-cases.ts` (`skills`, `fireGraders`), `evals/tddux/trigger-*/`, `evals/tddux/routing/` | Regenerate with `tddux-green` in `skills`. 14 routing cases gain a `quiet-tddux-green` grader; cases whose owner is the green step move from `tddux-tpp` to `tddux-green`; add cases for TPP-vocabulary asks owned by `tddux-tpp`. A new hand-authored `evals/tddux/trigger-tddux-green/` suite (not ported: there is no recorded set). |
| Hygiene | `.claude/skills/tddux-refactor-workspace/tools/check-hygiene.ts` (line 58) | The ASCII, email-allowlist and no-verbatim scan lists the skill trees by hand: `['tddux-refactor', 'tddux-tpp', 'tddux-red']`. **A new skill is outside the hygiene scan until it is added here.** Then re-measure the hand literal `scopeFloor` (`{ wide: 199, verbatim: 196 }`). |
| Citations | `tools/evals/check-citations.ts` | Scans all of `plugins/tddux`, so the new skill is covered with no change. Watch the text: titles listed in `ATTRIBUTION.md` (for example "Canon TDD", "TDD is Kanban for Code") are needles; technique names (Fake It, Obvious Implementation, Triangulate, Shameless Green) are not titles there and pass. |
| Refactor workspace | `verify-scaffold.ts` (SC3 requires `tddux-tpp` in `tddux-refactor`'s description), `check-backing.ts` (requires `tddux-tpp` in `red-green-refactor.md`) | Text edits: point both at `tddux-green`, or require both names under C. |
| Routing gate surfaces | `lib/routing/surfaces.ts` | Add `"tddux-green"` to `skillNames`; add `green-step1`, `green-modes`, `green-narrative` surfaces. Three existing surfaces are keyed by headings that name `tddux-tpp` (for example "RED vs the green step (tddux-tpp) and the refactor step (tddux-refactor)"); a renamed heading makes the parse fail by design, so headings and surface entries change together. |
| Step bindings | `routing-gate/bindings.ts` | `stepOwner.green` becomes `tddux-green`; re-measure `bindingFloor` per file and add the new SKILL.md. Under C, sentences such as "the green step is tddux-tpp" become wrong bindings and fail the gate until rewritten. |
| Forward hand-offs | `routing-gate/handoffs.ts`, `routing-gate/intro.ts` | `nextSkill`: red -> green, green -> refactor; `intro.ts`'s two-hop rule ("tddux-red before tddux-tpp") becomes "before tddux-green". |
| Routing corpus | `rgr-cases.json` | `expectedOwner` / `expectedSecondHop` `tddux-tpp` -> `tddux-green` for make-it-pass asks; new cases for TPP-vocabulary asks. |
| Evasion fixtures | `evasions/attack-entries.ts` (14 mentions), `surface-entries.ts` (12), `targets.ts` | Each entry edits a literal `find` string in shipped text; every sentence the green work rewrites breaks the entries that quote it. Rewrite them to the new text, and add entries that attack the new rules. |
| Grading label set | `grading/extract.ts` (`skillLabels`), `grading/grade.ts` (judge prompt names the three skills) | Add `tddux-green`. `extract.ts` deliberately copies the routing parser rather than importing it; change both copies. |
| Red-reference roster | `red-references/files.ts`, `cross-skill.ts`, `roster.ts` (`expectedChecks = 120`, hand literal), `lib/row-guards.ts` | Pointer checks name `tddux-tpp`; under C add the `tddux-green` pointers and predict the new `expectedChecks` before running (the file says never to set it from a measurement). |
| CI paths | `.github/workflows/evals-check.yml` | Already covers `plugins/tddux/**`, `evals/**` and both workspaces; no change. |

### Per option, on top of the shared set

| Option | Extra tooling cost | Verdict |
|--------|-------------------|---------|
| **C. `tddux-green` owns the step, `tddux-tpp` is its TPP specialist** (FEATURES.md's recommendation) | (1) A new gate rule, for example `routing-gate/consults.ts`: `tddux-tpp` is a consulted specialist, not a step owner; its step-1 classifier routes a generic make-it-pass ask to `tddux-green` once, and an ask handed over by `tddux-green` is never handed back. The current `handoffs.ts` only reads "hand(s) off forward to <slug>"; a consult needs its own phrase shape and floor. (2) Evasion entries for that rule. (3) `doing-tddux-tpp` and its invoke twin: their prompts are generic make-it-pass asks (for example `doing-tddux-tpp-00`: "make it pass with the smallest change"), so under C they reach `tddux-green` first. Either reword them into TPP vocabulary or move them to a `doing-tddux-green` suite with an order grader (`regex`, `target: trace`, plugin-eval only). (4) `check-skills.ts` keeps `tddux-tpp` as a green doing skill: it still writes GREEN lines when consulted. | Highest gate cost of the non-breaking options, but it is model work in one workspace, guarded by tests that already exist. Recommended stack for the recommended option. |
| **B. Combine, keep `tddux-tpp` as a thin entry** | `tddux-tpp` stops being a doing skill: `check-skills.ts` would demand a Doing section, GREEN examples and the undo rule from a skill that only routes. Needs a new `kind` (a router entry) in `check-skills.ts`, and `leaf-read-text.test.ts` / `loop-text.test.ts` pins move to the green references. TPP behaviour evals (EVL-02) must be re-run, which is spend-gated. | More checker change than C for less behaviour; only if C's trigger overlap measures badly. |
| **A. Fold TPP in, remove `tddux-tpp`** | A rename-sized sweep like Phase 23.2: `tools/evals/names.ts` (`renamedSkills` reads old run sets by mapping old names; a removed name has no current target), `check-names.ts` and the `names-check.yml` workflow (no paths filter) must treat `tddux-tpp` as an old name with exceptions for published history, every routing surface and corpus entry, 9 frozen files in `evals/results/` that recorded run sets name, the README migration section, and `0.2.0`. | Most tooling cost; a 0.2.0 milestone by Lars's ruling. |
| **D. Peers split by green kind** | A new routing axis the gate's single-axis rule (`routing-gate/single-axis.ts`) forbids: the kind is a property of the code, not of the ask. | Rejected in FEATURES.md; the gate would have to be loosened, which the house rule ("never get to green by loosening a gate") rules out. |
| **E. Extend `tddux-tpp` in place** | Almost none: new GREEN examples in `tddux-tpp`'s Doing section (they pass the existing graders), longer `loop-text` / `leaf-read-text` pins, evasion `find` strings for any rewritten sentence. No gate model change. | Cheapest, but keeps the name FEATURES.md rejects. |

### Green-done checks: tooling each one needs

| Check | Shipped tooling | Eval tooling |
|-------|-----------------|--------------|
| GD-1, GD-3, GD-5, GD-6 | Text only (exist in `tddux-tpp` today) | Existing `test-untouched-edit` / `test-untouched-write` graders cover GD-3. |
| GD-2 wider run scope | Text only: find and run neighbouring specs with the project's runner | Needs a fixture where a neighbouring spec breaks: an overlay under `evals/tddux-apply/overlays/` on an existing template. |
| GD-4 no fake at the end | Text only | Loop suites (`apply-loop*`) already end-to-end; a grader would be a judge, not a regex. |
| GD-7 hand back to red | Text only; `tddux-red` step 5 owns the edit | `loop-lines` regex already lets extra RED lines appear between steps. |
| GD-8 type check, lint, formatter | Text only: find the house commands as the test command is found today. **Do not ship a script, hook or `allowed-tools` grant.** | The Gilded Rose template (`emilybache/GildedRose-Refactoring-Kata` at `3e0085bf`, `TypeScript/`) has `tsc` but no linter and no formatter, and its lockfile is SHA-pinned in `templates.json`, so GD-8 cannot be measured there without a new lockfile. The `srvx` template (`h3js/srvx` at `55d90b39`, lockfile in `evals/tddux-apply/lockfiles/srvx/`) has `oxlint`, `oxfmt --check`, `tsc --noEmit` and Vitest 4 with many spec files: use it for GD-2 and GD-8 apply cases. Its suite `allow` list must add the lint and format commands. This overlaps backlog 999.6 (srvx re-target). |
| GD-9 fixture search | Text only (deferred to v0.1.x in FEATURES.md) | None now. |
| GD-10 report form | Text only; the shared reference defines both forms | No grader change (Headline 2). `check-skills.ts` grades every new example line against the committed graders, which keeps the new form inside the regex. |
| PR-1 preparatory refactoring before GREEN | Text in `tddux-green`, `tddux-refactor` (runs with the new test skipped), `tddux-red` (loop accounting) | `loop-lines` (`RED ... GREEN ... REFACTOR`, flag `s`) already passes a reply with a preparatory REFACTOR line between RED and GREEN, as long as a REFACTOR line still ends the reply. Add a positive fixture for that order to `evals/fixtures/graders/loop-lines.json` so the grader is proved on it. |

## Claude Code Skill Features That Bear on Two Skills Sharing a Step

From the current "Extend Claude with skills" page (code.claude.com/docs/en/skills), fetched 2026-12-13.

| Feature | What the docs say | Use for the green step |
|---------|-------------------|------------------------|
| `description` + `when_to_use` | Combined text is cut at 1,536 characters in the skill listing; `when_to_use` is appended to the description and counts toward the same cap. | Two skills that both talk about making a test pass must split on words in their descriptions: `tddux-green` takes "make this failing test pass"; `tddux-tpp` narrows to TPP vocabulary (TPP, transformation priority, the next transformation). Keep trigger text in `description` only: `check-skills.ts` rejects `when_to_use` and measures the cap on the description alone. The docs now support the key, but allowing it would mean changing the cap check to measure the combined text, for no gain. |
| Skill listing budget | The listing scales at 1% of the context window; when it overflows, descriptions of the least-invoked skills are dropped first; names always stay. | A fifth tddux skill adds one more description to every turn. Under C, if `tddux-tpp` becomes rarely invoked on its own, its description is the first dropped on an overflowing listing; that is harmless for the consult route, because `tddux-green` loads it by name, and the listing keeps every name. |
| Shared resources | `${CLAUDE_PLUGIN_ROOT}` reaches "files bundled anywhere in the plugin, including resources shared between the plugin's skills". | Put GD-1 to GD-10 and both GREEN forms in `plugins/tddux/references/` (one source). A cheaper consult variant under C: `tddux-green` reads `${CLAUDE_PLUGIN_ROOT}/skills/tddux-tpp/references/transformations.md` directly instead of loading the whole `tddux-tpp` body, at the price of the procedure in `tddux-tpp`'s SKILL.md (steps 3 to 7) not loading. Decide in the design phase; it changes what EVL-02 measured. |
| Re-invocation | Re-invoking a skill whose rendered content is already in context adds a short "already loaded" note, not a second copy. | The extra body under C is paid about once per session (and again after compaction), not once per cycle. FEATURES.md's "one more body per reply" is the upper bound. **Measure** before relying on it: this rests on the docs only. |
| Compaction | After a summary, the most recent invocation of each skill is re-attached, first 5,000 tokens each, 25,000 tokens combined, filled from the most recently invoked. | Current SKILL.md sizes: `tddux-red` 23.7 KB, `tddux-refactor` 24.6 KB, `tddux-tpp` 17.8 KB, `tddux-coach` 9.2 KB (about 4 characters per token, so red and refactor already pass 5,000 tokens). A loop that invokes red, green, tpp and refactor fills the 25,000-token budget. Keep `tddux-green/SKILL.md` under about 20 KB and keep the Doing section first (which `check-skills.ts` already enforces), so a re-attached head still holds the step. |
| `disable-model-invocation: true` | Claude cannot invoke the skill on its own; its description leaves the listing. | Do not set on `tddux-tpp`: under C `tddux-green` loads it through the Skill tool, which this field blocks. |
| `user-invocable: false` | Hides the skill from the `/` menu; only Claude invokes it. | Do not set on `tddux-tpp`: it removes `/tddux:tddux-tpp`, a published entry point, which makes the release a 0.2.0. |
| `context: fork` + `agent` | Runs the skill in a subagent that does not see the conversation. | Do not use: the green step needs the red step's test and the loop's history, and must hand off in the same conversation. |
| `paths` | Activates a skill by file glob. | Do not use: the routing house rule keys on the ask, never on files or suite state. |
| `hooks`, `allowed-tools`, `model`, `effort` | Per-skill hooks, pre-approved tools, model and effort. | Do not use (see What NOT to Use). |

## Installation

```bash
# Nothing new to install. Existing checks, as CI runs them:
npm ci --ignore-scripts --prefix tools/evals
npm --prefix tools/evals run check
npm ci --ignore-scripts --prefix .claude/skills/tddux-red-workspace
npm --prefix .claude/skills/tddux-red-workspace run check
npm ci --ignore-scripts --prefix .claude/skills/tddux-refactor-workspace
npm --prefix .claude/skills/tddux-refactor-workspace run check
claude plugin validate . --strict
```

## Alternatives Considered

| Recommended | Alternative | When to Use Alternative |
|-------------|-------------|-------------------------|
| Green-done checks and GREEN line forms in one plugin-wide reference | A copy in each skill that writes GREEN lines, guarded by the 0.1.1 copies test (`tools/evals/copies.test.ts`) | Only if a measured eval shows the skills skip the reference read; a guarded copy still costs a second place to edit. |
| Consult `tddux-tpp` through the Skill tool (C as written) | `tddux-green` reads `tddux-tpp/references/transformations.md` directly | If a cost measurement shows the extra body matters; it drops `tddux-tpp`'s procedure from the consult, so re-run EVL-02 first. |
| An order check as a `regex` grader with `target: trace` | A new `tool_order` grader type in `tools/evals/grade.ts` | If order must be graded on slim runs too (they have no trace); a new type also needs `check-cases.ts` and mutation 100. |
| GD-2 and GD-8 apply cases on the `srvx` template | A new overlay plus lockfile adding ESLint and Prettier to Gilded Rose | If `srvx` stays unusable (backlog 999.6); the overlay route needs a new pinned lockfile and its SHA in `templates.json`. |
| New suites authored directly under `evals/tddux/` | A `.claude/skills/tddux-green-workspace/` with a skill-creator harness | Never: Lars's 2026-11-24 ruling moved evals to `claude plugin eval` and slim `claude -p`, and retired the workspace harnesses. |

## What NOT to Use

| Avoid | Why | Use Instead |
|-------|-----|-------------|
| A bundled lint, type-check or format script, or a skill `hooks:` entry that runs a formatter after edits (GD-8) | House commands differ per project; the doing skills forbid installing a dependency (`shipped-contract.test.ts`); hooks are out of scope for the plugin by decision ("skill-first"); a formatter hook would also fire outside the green step | Skill text that finds and runs the project's own commands, as the test command is found today |
| `allowed-tools` on `tddux-green` (for example `Bash(npx vitest *)`) | Runners differ per project; the grant clears after the turn; the other doing skills ship without it | Leave it out, as the shipped skills do |
| `disable-model-invocation` or `user-invocable: false` on `tddux-tpp` | Blocks the consult under C, or removes a published command (0.2.0) | Defaults; split the two skills by description wording |
| `when_to_use` in the new skill | `check-skills.ts` rejects it and caps the description alone | All trigger text in `description`, 1,536 characters at most |
| `context: fork`, `paths`, `model`, `effort` frontmatter | Fork loses the loop's history; `paths` keys routing on files; the skills run on the session's model | Defaults |
| Hand-edited generated trigger or routing suites | `port-cases.test.ts` compares generator output with the committed suites byte for byte | Extend `port-cases.ts` (`skills`, a relabel list like `coachFlips`) and regenerate |
| A new TPP rung list or a per-kind skill | FEATURES.md anti-features; a per-kind skill also breaks the gate's single-axis rule | Named green kinds in `tddux-green`'s references |
| Loosening a gate to get the new text through (dropping a floor, widening `find` strings, lowering `expectedChecks` after the fact) | House rule: never get to green by loosening a gate; the roster file says to predict `expectedChecks` before measuring | Re-measure floors from the new tree and predict hand literals |
| Author names or book titles from `ATTRIBUTION.md` in the new skill text | `check-citations.ts` fails on them; the shipped text is names-free by Lars's 2026-12-03 ruling | Technique names only |

## Stack Patterns by Variant

**If option C (recommended in FEATURES.md):**
- Add `tddux-green` to every closed skill list (`surfaces.ts`, `extract.ts`, `port-cases.ts`, `check-skills.ts`,
  `check-hygiene.ts`, `shipped-contract.test.ts`), let `tsc` find the typed tables, then write the consult rule.
- Order the work so the routing gate is green on the new owner of branch (b) before the green kinds are written:
  every sentence the kinds add is text the gate and the evasion fixtures read.

**If option E (no new skill):**
- Only text, example-line pins and evasion `find` strings change; the gate model and the suites stay.
- Because it is the cheapest, it is the fallback if the milestone has to shrink.

**If option A (0.2.0):**
- Plan a rename phase in the shape of 23.2 first, with `check-names.ts` treating `tddux-tpp` as an old name, before
  any behaviour work.

## Version Compatibility

| Package A | Compatible With | Notes |
|-----------|-----------------|-------|
| `tddux` plugin 0.1.2 | Claude Code current 2.1.x line | No feature newer than what 0.1.1 uses; `${CLAUDE_PLUGIN_ROOT}` in skill text and Skill-tool loading by name are already in use. |
| `srvx` template at `55d90b39` | Vitest ^4.1.10, oxlint ^1.73.0, TypeScript ^7.0.2 | Its `test` script runs `pnpm lint && pnpm typecheck && vitest run --coverage`; the repository pins an npm `package-lock.json` for it, so suite `allow` lists name the tools directly (`npx oxlint`, `npx oxfmt --check`, `npx tsc --noEmit`, `npx vitest`). |
| Gilded Rose template at `3e0085bf` | Vitest ^0.28.5, TypeScript ^4.4.4 | No linter, no formatter; fine for GD-1, GD-3 to GD-7, not for GD-8. |

## Sources

- Repository, read 2026-12-13 (HIGH): `tools/evals/check-skills.ts`, `grade.ts`, `port-cases.ts`, `names.ts`,
  `shipped-text.ts`, `check-citations.ts`, `shipped-contract.test.ts`, `copies.test.ts`, `package.json`;
  `.claude/skills/tddux-red-workspace/tools/lib/routing/{surfaces,destinations,branches}.ts`,
  `routing-gate/{bindings,handoffs,intro}.ts`, `grading/extract.ts`, `red-references/roster.ts`, `evasions/targets.ts`,
  `rgr-cases.json`; `.claude/skills/tddux-refactor-workspace/tools/check-hygiene.ts`, `verify-scaffold.ts`,
  `check-backing.ts`; `evals/fixtures/graders/*.json`; `evals/tddux/doing-tddux-tpp/*`, `evals/tddux/routing/*`;
  `evals/tddux-apply/templates.json` and `apply-tddux-tpp/suite.json`; `.github/workflows/*.yml`;
  `plugins/tddux/.claude-plugin/plugin.json`, `.claude-plugin/marketplace.json`, `plugins/tddux/ATTRIBUTION.md`.
- Template repositories at the pinned commits, read through `git show` in local clones (HIGH):
  `emilybache/GildedRose-Refactoring-Kata` `3e0085bf:TypeScript/package.json`; `h3js/srvx` `55d90b39:package.json`.
- Claude Code docs, "Extend Claude with skills", https://code.claude.com/docs/en/skills, fetched through markdown.new
  2026-12-13: frontmatter reference (`when_to_use`, invocation control, `context`, `paths`, `hooks`), string
  substitutions (`${CLAUDE_PLUGIN_ROOT}` for shared resources), skill content lifecycle (re-invocation note,
  compaction budget), skill listing budget. First-party page; GSD seam tier for the fetch provider: LOW; used only for
  mechanics the repository does not contradict.
- `.planning/research/FEATURES.md` (options A to E, GD-1 to GD-10, PR-1) and `.planning/PROJECT.md` (version rulings,
  Core Value).
- Oracle answers `.planning/research/ORACLE-*.md`, skimmed for tooling: Beck's prompt runs all tests except
  long-running ones every time and resolves compiler and linter warnings before commit; test speed under a second is
  best and a minute breaks flow (ORACLE-beck-blog.md); run the tests for the code at hand every few minutes and the
  whole suite at least daily (ORACLE-refactoring-2e.md); formatting is not covered in any oracle file. These back
  GD-2 choosing run scope by cost and GD-8 as skill text, not as a shipped tool.

---
*Stack research for: the green step of the tddux plugin (milestone v0.1.2)*
*Researched: 2026-12-13*

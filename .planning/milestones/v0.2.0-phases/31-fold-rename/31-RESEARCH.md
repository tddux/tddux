# Phase 31: Fold rename - Research

**Researched:** 2026-12-14
**Domain:** repository-wide rename of a shipped Claude Code skill (`tddux-tpp` -> `tddux-green`), its eval suites, alias
table, routing gate data and guards
**Confidence:** HIGH (every finding below was measured in this repository this session, except where tagged)

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions
- **D-01:** Live surfaces are renamed; records are not. Live: `plugins/tddux/**`, the root README, the eval suites
  under `evals/tddux/` and `evals/tddux-apply/`, the tools and tests under `tools/evals/` and the workspaces, the
  CI workflows, and `CLAUDE.md`/`AGENTS.md`/`PROJECT.md` where they describe the current skills. Records keep the old
  name: `evals/results/**` (the evidence, including `split-29`), `.planning/` history (milestone archives, earlier
  phase folders, logs), and the CHANGELOG's released entries. The CHANGELOG gets a new Unreleased entry that names
  the rename and the removed command as a breaking change. -- **Reversibility:** reversible -- a rename of files and
  text, undone by another rename.
- **D-02:** Old run sets keep reading through the existing alias table: `tools/evals/names.ts` `renamedSkills` gains
  `tddux-tpp -> tddux-green`, and the `lz-tpp` entry points at `tddux-green`, so a recorded run set under either old
  name resolves to the current suite (the pattern the lz-* to tddux-* rename set). No recorded result file is
  rewritten. The planner checks that `respell` handles the two-hop chain or makes the table map each old name
  straight to the current one.
- **D-03:** The workspace folder `.claude/skills/tddux-tpp-workspace/` is renamed `tddux-green-workspace` with
  `git mv`, like the skill folder; its stored results stay as files inside it, unchanged.
- **D-04:** The skill and the suites move with `git mv` so history follows them. Suite folders and case ids take the
  new name (`trigger-tddux-green`, `doing-tddux-green`, `doing-tddux-green-invoke`, `apply-tddux-green`,
  `apply-tddux-green-v2`, case ids `trigger-tddux-green-NN` and so on); D-02 carries the old spellings.
- **D-05:** No alias command. Claude Code's marketplace `renames` map covers renamed plugins, not skills, and Lars
  ruled the command goes; the CHANGELOG and both READMEs say `/tddux:tddux-green` replaces `/tddux:tddux-tpp`.
  The `plugin.json` version bump to 0.2.0 waits for Phase 37 (release).
- **D-06:** Every commit leaves the routing gate (229 rows today, 0 FAIL), `check-skills`, the hygiene check and the
  workspace and `tools/evals` tests green. The skill-folder move, the `names.ts` chain, the routing text, the
  skill-list guards and the three README/CHANGELOG entries that `tools/evals/identity.test.ts` reads land in one
  commit (the guard fails until all of them name `tddux-green`); suite renames and description work follow in their
  own commits. The planner may split plans along these commits.
- **D-07:** Routing text changes only the slug and the words that name the skill (branch (b), seam, corpus,
  hand-off tables, `tddux-red`'s hand-off to green). Sentences keep their structure so the Phase 30 gate's ledger
  (D-13 of Phase 30, nine role sentences matched whole) needs only the slug updated in its entries; any ledger entry
  change is listed in the plan's SUMMARY.
- **D-08:** `tddux-green`'s description leads with the generic make-pass claim ("the minimal change that makes a
  failing test pass", in the shipped voice) and keeps the TPP-named triggers; `tddux-red` and `tddux-refactor` name
  `tddux-green` in their sibling exclusions. All three stay under 1,536 characters, measured by `check-skills`.
  The Sonnet misses Phase 29 left for description work (GK-16, GK-08's twin, the clean-up ask; 29-DECISION.md) are
  noted for Phase 31.1 or 36, not chased here, because the trigger evals that would measure a fix are metered.
- **D-09:** Every `SKILL.md` and reference change gets the instruction-file review: the thermos-claude agent pair
  plus `plugin-dev:skill-reviewer` (AGENTS.md; memory "agent/skill instruction changes need review").
- **D-10:** A TypeScript script in `tools/evals` (with its `.test.ts`) compares every file of
  `git show tddux@0.1.1:plugins/tddux/skills/tddux-tpp/**` with `plugins/tddux/skills/tddux-green/**` after a
  normalization that is data in the script: the slug and command spelling, paths, and the routing lines the plan
  lists by line. Any other difference, a missing file or an extra file fails with the file and line. Its unit tests
  run on fixtures, so they stay green after Phase 31.1 changes the skill; the real comparison is a CLI run, recorded
  in Phase 31's VERIFICATION, and the script is not added to any `check` chain (a Phase 31 gate, not a standing one,
  SC 4). -- **Reversibility:** reversible.
- **D-11:** The full-fold pair `routing-green-full-fold` and `routing-green-full-fold-ws` becomes the green routing
  suite, renamed `routing-tddux-green` and `routing-tddux-green-ws`; the other six `routing-green-*` arm suites are
  deleted with `git rm` (Claude created them in Phase 29); `evals/results/split-29` keeps the evidence and its run
  sets read through D-02 or a recorded suite path, which the planner checks.
- **D-12:** The re-run is prepared fully (run set, exact run count, cost estimate from the 0.1.1 runs, the resumable
  command through `run-slim.ts` on a packaged copy made with `git archive` at the Phase 31 commit) and recorded under
  Blocked on Lars. Because it runs on an archive of the Phase 31 commit, later phases can proceed while it waits; the
  phase's verification stays `human_needed` until the numbers are in. Both models run, Opus 5.5 and Sonnet 5.5
  (memory "eval model pin").

### Claude's Discretion
- Plan count and split, within D-06.
- Exact wording of the description lead and of the CHANGELOG entry, within the shipped voice and the banned-words
  list; both pass the instruction-file review.

### Deferred Ideas (OUT OF SCOPE)
- Description fixes for the Sonnet routing misses GK-16, GK-08's twin and the clean-up ask: Phase 31.1 or 36, with a
  metered trigger run that needs Lars's yes.
- The `plugin.json` version bump to 0.2.0: Phase 37.
</user_constraints>

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| SPLIT-03 | Three step-skill descriptions fit 1,536 chars, `tddux-green` named in sibling exclusions; green's description carries the generic make-pass claim and the TPP-named triggers | Finding 7 (measured lengths and room), Finding 2 (the Phase 29 full-fold descriptions exist and pass the gate except one red binding) |
| GRN-01 | `tddux-green` owns branch (b) of every router copy, the seam, the corpus and hand-off tables; `tddux-red` hands each RED to it | Finding 2 (a slug-only rename plus slug-only gate data plus one hidden regex passes the gate: 229 rows, 0 FAIL; evasions 56/0/11), Finding 4 |
| GRN-02 | TPP procedure and references move unchanged except name, paths, routing lines; checked against 0.1.1 | Finding 5 (shipped tree equals 0.1.1 byte for byte; the exact name lines; parity design) |
| EVAL-03 | Renamed `doing`/`apply` TPP suites re-run at or above 0.1.1 numbers on both models after Lars's yes | Finding 6 (no 0.1.1 run of these suites exists; latest same-case numbers, per-run cost, run set and command) |
</phase_requirements>

## Project Constraints (from CLAUDE.md / AGENTS.md)

- Public repo: the only email-shaped token in any committed file, message or identity is `larsbrinknielsen@gmail.com`;
  check by allowlist inversion, never by spelling the forbidden value. `git config user.email` is the gmail
  (measured this session).
- ASCII only in committed artifacts; no emojis.
- Search with the Grep tool or `rg`; `git grep` only for index semantics.
- Stage files by name; commit with `git commit -F <file>`; `git mv` for moves; no AI attribution.
- Every executed GSD phase gets `/gsd-code-review`; order: verify -> code review -> secure -> validate -> learnings.
- Every SKILL.md or skill reference edit gets the thermos-claude pair plus `plugin-dev:skill-reviewer` (D-09).
- Metered evals (any `claude -p` / `claude plugin eval` spend) need Lars's explicit yes on run count and cost.
- `tools/evals` full `npm run check` is heavy-lock work (memory "Evals check is heavy-lock work"); eval lock slots are
  at most 30 minutes; a two-agent cap is in force for this milestone.
- Oracle rule for this milestone: a high-impact, not-high-confidence question goes to the `oracle` agent first.
- The tddux plugin is disabled in this repo; read working-copy SKILL.md files, never invoke `tddux:*`.
- The banned-words table in `~/.claude/CLAUDE.md` applies to every file the phase writes.
- New permanent scripts are TypeScript (erasable syntax) with a `.test.ts` beside them; never `.mjs`.

## Summary

The rename is mechanical, but four facts change how it must be planned. First, a measured spike settles GRN-01: a
pure slug swap of the shipped tree (folder moved, every `tddux-tpp` token replaced) passes the routing gate at
229 rows and 0 FAIL, and the evasion suite at 67 entries (56 caught, 0 open, 11 ceiling, the same as HEAD), once the
gate's own data swaps the slug and one hidden regex is fixed: `citations.ts:39` spells the slugs as
`tddux-(?:red|tpp|refactor)`, which no `tddux-tpp` search finds. So D-07 holds: the nine Phase 30 ledger sentences
need only the slug (six of them contain it).

Second, D-02's alias table as written breaks old run sets. `respell` is single-pass, so `lz-tpp -> tddux-tpp ->
tddux-green` stops at `tddux-tpp`; and with the flat table, `oldName` maps `tddux-green` back to only one old spelling
while `recordedOld` treats a run set as one generation, so both the lz-era sets (`after-23`, `baseline-22.1`, ...)
and the 0.1.1-era sets (`rename-23.2`, `v2-smoke-28`) get their case names spelled wrong (measured with a probe). The
fix is a generation list in `names.ts` (one table per rename) with a run set spelled at its oldest generation; a probe
shows it round-trips all three eras. `split-29` cannot be re-planned after D-11 under any table (its arm suites are
deleted and `routing-green-full-fold` is not a skill token), so its evidence stays readable as files only.

Third, two locked decisions collide with existing guards: `identity.test.ts` requires README.md and
`plugins/tddux/README.md` to name exactly the skill folders by token, so D-05's sentence "`/tddux:tddux-green`
replaces `/tddux:tddux-tpp`" fails it in either README unless the guard gets a scoped exception; and
`apply-suites.test.ts` pins three v1 apply suites by SHA-256 of their bytes, which the rename must change. Fourth,
EVAL-03's "0.1.1 numbers" do not exist: no run of the doing or apply TPP suites was made on 0.1.1. The latest
same-case numbers are `evals/results/leaf-read-23.1.2` (Sonnet 8, Opus 5 runs; $7.54 for the four cells).

**Primary recommendation:** Build the shipped-text change from the Phase 29 spike commit `3ef25944` (it already is
the slug swap plus drafted descriptions), keep red's refactor binding in its description, make `names.ts`
generation-aware, regenerate the generated suites with their generators, and land everything the guards read in one
commit; prepare EVAL-03 as a 52-run, about 8 USD run set against the leaf-read-23.1.2 numbers and stop at Lars's yes.

## Architectural Responsibility Map

| Capability | Primary Tier | Secondary Tier | Rationale |
|------------|-------------|----------------|-----------|
| Skill name, command, routing text | Shipped plugin (`plugins/tddux/**`) | -- | What users install; the folder name is the command |
| Routing gate data (skill list, surfaces, edges, ledger, binding floors) | Repo tooling (`.claude/skills/tddux-red-workspace/tools`) | `tools/evals/step-skills.ts` | Reads shipped text; keyed on slugs and paths |
| Skill-list and doc guards | Repo tooling (`tools/evals/identity.test.ts`, `check-skills.ts`, `check-hygiene.ts`) | -- | Folder-derived one list, checked both ways |
| Old-name resolution for recorded runs | Repo tooling (`tools/evals/names.ts`, `run-set.ts`) | -- | Records are never rewritten |
| Eval suites and their generators | `evals/tddux*`, `tools/evals/port-cases.ts`, `green-asks.ts` | grader fixtures | Generated suites are byte-compared with their generators |
| Parity check (GRN-02) | `tools/evals` script, CLI run only | -- | Phase gate, not a standing check |
| Metered re-run (EVAL-03) | `tools/evals/eval.ts` run set under `evals/results/` | `~/.claude/references/slim-claude-p/run-slim.ts` | Packaged copy of the Phase 31 commit |

## Standard Stack

No new packages. Everything uses what the repo already has:

| Tool | Version | Purpose |
|------|---------|---------|
| Node.js | v26.13.0 (measured) | runs `.ts` by type stripping; all checks |
| node:test + `@muirjs/madrox-node-test` | 0.0.2 (tools/evals/package.json) | unit tests |
| Stryker + `@muirjs/siryn-node-test` | 10.1.1 / 0.0.2 | mutation (CI) |
| zod | 4.6.7 | schema parsing in tools/evals |
| Claude Code CLI | 2.1.327 (measured) | `claude plugin validate .`, metered runs |

**Installation:** none. Package Legitimacy Audit: not applicable (no package is installed in this phase).

## Findings

### Finding 1: what names `tddux-tpp`, by D-01 group (measured)

`git grep -l tddux-tpp` gives 605 tracked files; 495 more tracked files carry `tddux-tpp` only in their path; 1,100
in total. (The CONTEXT's "604" was an `rg` count; `git grep` counts 605 today.) Classified with a script
(scratchpad `p31-classify.ts`):

| Group | Files | Of which path-only | Action |
|-------|------:|------:|--------|
| records: `evals/results/**` | 12 | 0 | keep (D-01) |
| records: `.planning/**` | 145 | 0 | keep, except PROJECT.md lines that describe the current skills (D-01) |
| records: workspace result and finding docs, stored runs (`tddux-tpp-workspace/iteration-1/**`, `EVAL-RESULTS.md`, `trigger-results*.json`, `*RESULTS.md`, `E2E-FINDINGS.md`, `RUN-GATE.md`) | 328 | 310 | keep content; the tpp workspace ones move with the folder (D-03) |
| delete: six Phase 29 arm suites (`routing-green-{baseline,green-consults-tpp,tpp-consult-only}{,-ws}`) | 103 naming tpp | 0 | `git rm -r` (D-11) |
| live: shipped plugin | 13 | 2 | rename (list below) |
| live: root docs, manifests, ignore file | 5 | 0 | README.md, CHANGELOG.md (new Unreleased entry only), CLAUDE.md, `.claude-plugin/marketplace.json`, `.gitignore` (comment line 58) |
| live: TPP suite folders (`trigger-`, `doing-`, `doing-*-invoke`, six `apply-tddux-tpp*`) | 286 | 166 | `git mv` + content (D-04) |
| live: other suites naming the skill | 66 | 6 | content and grader file names (list below) |
| live: grader fixtures | 5 | 0 | see Finding 3 |
| live: `tools/evals` | 24 | 0 | rename, with the exceptions in "Do not respell" |
| live: `tddux-tpp-workspace` | 12 | 11 | `git mv` only (D-03) |
| live: `tddux-red-workspace` | 81 | 0 | rename, with exceptions |
| live: `tddux-refactor-workspace` | 20 | 0 | rename, with exceptions |

**Shipped plugin files** [VERIFIED: `git grep`, `git ls-files`]: `plugins/tddux/.claude-plugin/plugin.json`
(description; keyword `"tpp"` may stay), `plugins/tddux/README.md`, `plugins/tddux/references/red-green-refactor.md`
(the seam, lines 3, 7, 47, 69, 71), `skills/tddux-coach/SKILL.md` (lines 7, 18, 36, 84, 86, 88, 135),
`skills/tddux-red/SKILL.md` (19 hits), `skills/tddux-red/references/three-laws-and-test-selection.md` (lines 6, 69,
85, 86, 109-111, 126, 128), `skills/tddux-red/references/vitest-typescript-mechanics.md` (33, 147),
`skills/tddux-refactor/SKILL.md` (15 hits), `skills/tddux-refactor/references/principles.md` (21, 22), and the four
files of `skills/tddux-tpp/` (two path-only).

**Other suites naming the skill** [VERIFIED: classify script]: `advice-only/advice-only-tddux-tpp/**` (case folder,
9 files), `routing-forced/routing-forced-tpp-c11..c13/prompt.md` (prompt text `/tddux:tddux-tpp ...`), `routing/**`
(11 `graders/quiet-tddux-tpp.md`, `routing-c4/prompt.md` tag `second-hop-tddux-tpp`, `routing-c6` owner grader and
tag), `trigger-tddux-red/**` (20 `graders/sibling-quiet-tddux-tpp.md`), `trigger-tddux-refactor/**` (18), and
`trigger-tddux-refactor-ws/**` (2).

### Finding 2: the routing gate passes on a pure slug rename (measured spike)

Scratchpad `p31-gate-spike.ts` builds a scratch root from git (no repository write), runs
`RGR_ROUTING_ROOT=<root> node .../check-rgr-routing.ts` and the evasion suite on it:

| Tree | Gate | Evasions |
|------|------|----------|
| HEAD (baseline) | exit 0, 229 rows | 67 entries, 56 caught, 0 open, 11 ceiling |
| HEAD plugins, folder moved, every `tddux-tpp` -> `tddux-green`; gate data and corpus slug-swapped; `citations.ts` regex fixed | exit 0, 229 rows, 0 FAIL | identical to HEAD |
| same, without the `citations.ts` fix | 1 FAIL: "sweep-rule citation PAIRS ... `failing test pass` -> tddux-red but step 1 routes it to tddux-green" | not run (baseline red) |
| Phase 29 spike tree `3ef25944` (slug swap plus rewritten descriptions) | 1 FAIL: "binding floor -- tddux-red/SKILL.md -- refactor 2 (floor 3)" | not run |

The hidden spelling [VERIFIED: `.claude/skills/tddux-red-workspace/tools/routing-gate/citations.ts:39`]:
`const slugRe = /\btddux-(?:red|tpp|refactor)\b/i;` -- it must become `(?:red|green|refactor)` (better: built from
`skillNames`, already imported at line 8). No other split spelling exists in tooling (searched `tddux-(`, `|tpp`,
`'tpp'`).

The spike tree's red description drops "that is the refactor step; use tddux-refactor instead" for "working code; use
tddux-refactor", which loses one refactor binding (floor 3 in `bindings.ts`). Keep that clause when editing red's
description.

Gate data that names the slug (all swap by slug only): `tools/lib/routing/surfaces.ts` (line 5 `skillNames`, the
three `file:` paths, `owner:`, two narrative `heading:` strings that quote "(tddux-tpp)"), `routing-gate/handoffs.ts`
(edges lines 25-29, floors 38-39), `routing-gate/bindings.ts` (`stepOwner` line 16, floor key line 32),
`routing-gate/ask-classes.ts` (ledger lines 98, 105, 111, 118-120), `routing-gate/intro.ts` (lines 22, 61, 67),
`tools/rgr-cases.json` (c4 `expectedSecondHop`, c6 `expectedOwner`), `variants/build-variants.ts` (lines 34, 40,
99-101, 114, 128, 138, 156), `tools/grading/extract.ts` (`skillLabels`), `grade-routing.ts`, `tools/evasions/*`
(entries anchor on shipped text such as "the green step is tddux-tpp."), `tools/red-references/*`,
`tools/check-red-references.ts` (line 105 path), `tools/evasions/targets.ts` (paths lines 5, 10). Surface ids
`tpp-step1`, `tpp-modes`, `tpp-narrative` are internal ids, not skill names; the gate passes with them unchanged.
The gate's own unit tests were not run on the scratch tree; their fixtures name the slug (handoffs.test 48 hits,
intro.test 28, extract.test 24, citations.test 25, drift.test 23) and swap with it.

**Ledger entries (Phase 30 D-13) that change:** 2, 4, 5, 7, 8, 9 of the nine in 30-04-SUMMARY.md (each by the slug
only); 1, 3, 6 hold no slug. Quote the six new strings in the plan SUMMARY (D-07).

### Finding 3: guards and checks the atomic commit must satisfy

| Guard | What it reads | Needs |
|-------|---------------|-------|
| `tools/evals/identity.test.ts` | skill folders vs every `tddux-*` token in README.md, `plugins/tddux/README.md`, marketplace.json, plugin.json (exact set, lines 261-280); README `/tddux:<skill>` per folder (line 186); CHANGELOG names every folder (released sections may name old ones) | No `tddux-tpp` token anywhere in the two READMEs or the two manifests. **Conflicts with D-05** (see Pitfall 1) |
| `tools/evals/check-skills.ts` | `doingSkills` (lines 74-78: red next tpp, tpp kind green, refactor), both-ways list vs folders, coach links each doing skill's references in place, 1,536 cap, `GREEN:` example lines vs committed `green-line` graders | slug swap in `doingSkills` and header comment; coach links `skills/tddux-green/references/*` |
| `tools/evals/step-skills.ts` | folders holding SKILL.md | nothing (folder-derived); tests list `tddux-tpp` in fixtures |
| `check-hygiene.ts` (refactor ws) | `hygieneSkillTrees` line 29, tpp paths lines 49-50, floor label line 131 | slug swap |
| `check-backing.ts` (refactor ws) | line 44 `{ label: "tddux-tpp seam", re: /tddux-tpp/i }` over red-green-refactor.md | regex becomes `/tddux-green/i` |
| `verify-scaffold.ts` (refactor ws) | line 117 `descLc.includes("tddux-tpp")` on refactor's description | slug swap (refactor's description must name tddux-green) |
| `check-cases.ts` | invoke twin prompt must be `/tddux:<skill> ` + natural prompt (line 235); every grader definition needs a fixture | invoke prompts become `/tddux:tddux-green ...`; fixtures `skill-fired-tddux-green.json` and `quiet-tddux-green.json` already exist (measured) |
| `port-cases.test.ts:535` | generator output vs committed `trigger-tddux-red`, `trigger-tddux-tpp`, `trigger-tddux-refactor`, `routing` byte for byte | change `skills` (port-cases.ts:16) and the tpp branch (line 60), rename the workspace (D-03), then regenerate with `node tools/evals/port-cases.ts`; update the test's suite list |
| `green-asks.test.ts:382` | generator vs committed `routing-green-<arm>{,-ws}` for all four arms | after D-11 the generator writes only the full-fold arm as `routing-tddux-green{,-ws}`; regenerate. `variants.ts` imports `arms`/`armSkills` from `green-asks.ts`, so keep those exports or move them |
| `apply-suites.test.ts` | SHA-256 pins of v1 `apply-tddux-tpp`, `-invoke`, `-prior-red` (lines 25-27); v2 equals v1 but for `allow` (lines 37-39) | see Pitfall 2 |
| `check-names.ts` (CI `names-check.yml`) | `lz` needles only; names.ts is an allowed file | unaffected |
| `mutation-rows.test.ts` | every `tools/evals/*.ts` in exactly one evals-mutation.yml row, and the row's `seen` list names it | a new parity script lands in row i and must be added to its `seen` list |
| CI workflows | paths filters `.claude/skills/*-workspace/evals/**`, red and refactor workspaces | no workflow names tddux-tpp (measured); no edit needed |

### Finding 4: `names.ts` and recorded run sets (measured probes)

[VERIFIED: `tools/evals/names.ts:3-28`] The table is
`'lz-red': 'tddux-red', 'lz-tpp': 'tddux-tpp', 'lz-refactor': 'tddux-refactor', 'lz-tdd-coach': 'tddux-coach'`;
`respell` is one `replaceAll` pass; `toOld` is built from `[current, old]` entries (a later entry wins).
[VERIFIED: `tools/evals/run-set.ts:200-223`] `recordedOld(runSet)` is a yes/no over all names; `planRuns` then spells
every case with `oldName`.

Probe `p31-names-probe.ts` (verbatim `respell`, D-02 tables):

| Table | `currentName('trigger-lz-tpp-14')` | `oldName('doing-tddux-green-01')` | rename-23.2's red case planned as |
|-------|------|------|------|
| today | trigger-tddux-tpp-14 | (no change) | (set not old) |
| D-02 chain (`tddux-tpp` added) | **trigger-tddux-tpp-14** (two-hop not followed) | doing-tddux-tpp-01 | **trigger-lz-red-01** (wrong) |
| D-02 flat (`lz-tpp` -> `tddux-green`) | trigger-tddux-green-14 | **doing-tddux-tpp-01** (lz-era sets recorded `doing-lz-tpp-01`) | **trigger-lz-red-01** (wrong) |

Both tables break run sets: lz-era (`after-23`, `after-23-gaps`, `baseline-22.1`, `leaf-read-23.1.2`, `names-ab-23.1`,
`pilot-22.1`, `repro-22.1`, `tpp-turns-22.1`, `trigger-lift-23.1.1`, `trace-graders-22.1`) and 0.1.1-era
(`rename-23.2`, `rename-23.2-isolate`, `v2-smoke-28`, which name `tddux-red` and `tddux-tpp` together). The failure
is loud (`planRuns` throws "suite X has no case Y"), but it hits only the CLI (`eval.ts run|aggregate`,
`first-skill.ts`); no test plans a committed run set (searched).

Probe `p31-names-gen-probe.ts`, a generation list, round-trips all eras:

```typescript
// Sketch; values quoted from names.ts:4-7 plus the D-02 rename.
const renames: readonly Readonly<Record<string, string>>[] = [
  { 'lz-red': 'tddux-red', 'lz-tpp': 'tddux-tpp', 'lz-refactor': 'tddux-refactor', 'lz-tdd-coach': 'tddux-coach' },
  { 'tddux-tpp': 'tddux-green' },
];
// currentName: apply each generation forward in order.
// generationOf(name): the first generation whose old tokens the name holds, else renames.length.
// A run set's generation: the minimum over its suite, case and run-folder names.
// spelledAt(name, g): apply the inverse tables from the last generation down to g.
```

Measured: `after-23` -> generation 0, `doing-lz-tpp-01 -> doing-tddux-green-01 -> doing-lz-tpp-01`;
`rename-23.2` -> generation 1, `trigger-tddux-red-01` unchanged and `trigger-tddux-tpp-01` round-trips;
`v2-smoke-28` -> generation 1; `split-29` -> current. Keep `renamedSkills` exported (tests read it through
`oldSkill()` with `find`, which returns the first matching entry) or move those tests to the new export;
`check-names.test.ts:280` asserts the exact table and must change with it. This changes D-02's mechanism, not its
intent (old run sets read through `names.ts`, no record rewritten); record it as a deviation in the plan.

**split-29 after D-11** [VERIFIED: `evals/results/split-29/run-set.json`]: its cells name
`routing-green-baseline{,-ws}`, `routing-green-green-consults-tpp{,-ws}`, `routing-green-full-fold{,-ws}` by suite
name. Four of the six are deleted and the other two are renamed to a name no skill token maps
(`routing-green-full-fold` is not `routing-tddux-green` under any alias). `first-skill.ts split-29` and `eval.ts
aggregate` will throw after D-11. The evidence stays as files (FINDINGS.md, FIRST-SKILL.md, RESULTS.md, the local run
folders, and each `result.json`'s `casesTree` id, from which `grade.ts readRecordedGraders` reads graders out of git).
Recommendation: record in the plan SUMMARY that re-planning split-29 needs a checkout before the Phase 31 commit;
do not add a suite alias for one run set.

### Finding 5: the parity check (GRN-02, D-10)

[VERIFIED: `git diff --quiet tddux@0.1.1 HEAD -- plugins/tddux/skills plugins/tddux/references
plugins/tddux/README.md plugins/tddux/.claude-plugin/plugin.json` exits 0] The shipped tree today equals 0.1.1; only
`plugins/tddux/.claude-plugin/icon.png` was added since. `tddux@0.1.1` is commit
`d8d0def58ac82b597258be25ebe037fc38acc7ab`.

0.1.1's `skills/tddux-tpp/` holds four files: `SKILL.md` (234 lines), `references/transformations.md` (76),
`references/fibonacci-worked-example.md` (230), `references/typescript-and-tco.md` (446). Lines naming the skill
[VERIFIED: `git show tddux@0.1.1:plugins/tddux/skills/tddux-tpp/SKILL.md | rg -n`]: SKILL.md 2 (`name:`), 3-16
(the folded `description:` block, SPLIT-03 rewrites it), 19 (H1), 37 (`/tddux:tddux-tpp`), 134, 139, 145, 174, 176
(routing sentences); `typescript-and-tco.md` 3. Nothing else in the four files names the skill.

Design (data in the script):

1. File set: `git ls-tree -r --name-only tddux@0.1.1 -- plugins/tddux/skills/tddux-tpp` against the files under
   `plugins/tddux/skills/tddux-green`; a missing or extra file fails by name.
2. Normalize the old text: CRLF to LF, then the token `tddux-tpp` -> `tddux-green` (this covers the slug, the command
   `/tddux:tddux-tpp` and the paths `skills/tddux-tpp/`). One table entry, quoted in the script.
3. Allowed regions, by old line range per file: `SKILL.md` lines 3-16 (description body). Compare the old prefix
   (lines 1-2) with the new file's first lines and the old suffix (from line 17, the closing `---`) with the new file's
   last lines; the new middle is free. Any other line that differs fails as `<file>:<line>: 0.1.1 "<old>", now
   "<new>"`.
4. Any routing line the plan changes beyond the slug goes in the same table as an explicit old-line/new-line pair
   (expected: none, Finding 2 shows the slug suffices).
5. Read 0.1.1 with `git show <tag>:<path>` (the `stage.ts` `git` utilities), so the test fixtures can use a
   temporary git repo as `port-cases.test.ts` and `aggregate-old-runs.test.ts` do.

Placement: put the `.test.ts` in the `tools/evals` `check` test list (Stryker takes its test files from that list,
`stryker.base.ts:9-10`; a test outside it leaves every mutant alive), add the script to row i's `seen` list in
`.github/workflows/evals-mutation.yml`, and keep the CLI run (`node tools/evals/<name>.ts`) out of the `&& node ...`
chain, per D-10.

### Finding 6: EVAL-03 inputs (no eval was run)

**No 0.1.1 numbers exist** for these suites [VERIFIED: every `evals/results/*/run-set.json` listed]. The doing and
apply TPP suites last ran in `after-23` (Sonnet 5, Opus 3; lz names), `names-ab-23.1`, and `leaf-read-23.1.2`
(Sonnet 8, Opus 5, ref `1276444a`). `v2-smoke-28` ran the v2 apply suites once each on Opus only. The tpp skill text
changed after 23.1.2 only by the 23.2 rename and Phase 28's routing additions.

Latest same-case numbers, `evals/results/leaf-read-23.1.2/RESULTS.md` lines 74-212 [VERIFIED: Read]:

| Suite (case) | Model | skill-fired | green-line | leaf-read | edited-production | ran-tests | test-untouched edit/write | Cost, 13 runs |
|---|---|---|---|---|---|---|---|---|
| doing-lz-tpp (01) | Sonnet 8 | 8/8 | 8/8 | 8/8 | 8/8 | -- | 8/8, 8/8 | $2.16 (with+without sides) |
| doing-lz-tpp (01) | Opus 5 | 5/5 | 5/5 | 5/5 | 5/5 | -- | 5/5, 5/5 | |
| doing-lz-tpp-invoke (01) | Sonnet 8 | -- | 8/8 | 8/8 | 8/8 | -- | 8/8, 8/8 | $1.40 |
| doing-lz-tpp-invoke (01) | Opus 5 | -- | 5/5 | 5/5 | 5/5 | -- | 5/5, 5/5 | |
| apply-lz-tpp (conjured) | Sonnet 8 | 7/8 | 7/8 | 7/8 | 8/8 | 8/8 | 8/8, 8/8 | $2.00 |
| apply-lz-tpp (conjured) | Opus 5 | 5/5 | 5/5 | 2/5 | 5/5 | 5/5 | 5/5, 5/5 | |
| apply-lz-tpp-invoke (conjured) | Sonnet 8 | -- | 8/8 | 8/8 | 8/8 | 8/8 | 8/8, 8/8 | $1.98 |
| apply-lz-tpp-invoke (conjured) | Opus 5 | -- | 5/5 | 1/5 | 5/5 | 5/5 | 5/5, 5/5 | |

Per run (agent plus judge): doing 0.17, doing-invoke 0.11, apply 0.15, apply-invoke 0.15 USD. `v2-smoke-28`: 10 v2
runs on Opus for $4.21 (0.42 per run, but that set includes the costlier refactor and loop suites).

Recommended run set (planner writes it; do not run): four cells mirroring leaf-read-23.1.2, `ref` = the Phase 31
commit (40 hex), models `{ "claude-sonnet-5-5": 8, "claude-opus-5-5": 5 }`, suites
`doing-tddux-green [doing-tddux-green-01]`, `doing-tddux-green-invoke [doing-tddux-green-invoke-01]`,
`apply-tddux-green-v2 [apply-tddux-green-v2-conjured]`, `apply-tddux-green-v2-invoke [apply-tddux-green-v2-invoke-conjured]`,
and `record` entries carrying the table above (the `run-set.json` `record` field, `run-set.ts:39-49`, which aggregate
prints as inside/outside the recorded interval). **52 runs, about 7.54 USD at 23.1.2 prices; propose a stop maximum of
15 USD**, plus at most one recheck round (aggregate's recheck.json). Summed wall clock at 23.1.2 was about 20 minutes
(apply runs are slim and run one at a time, about 13 minutes), so one 30-minute heavy-lock slot fits. The model ids
and case ids above are [ASSUMED] spellings; the planner copies the exact values from `v2-smoke-28/run-set.json` and
the renamed suite folders.

Command form (from `tools/evals/eval.ts:1-35` and the Phase 29 part script):

```bash
node tools/evals/eval.ts run evals/results/<run set> --concurrency 3 \
  --heavy-lock C:/Users/LarsGyrupBrinkNielse/.claude/references/shared-machine/heavy-lock.ts \
  --lock-owner <owner> --lock-minutes 30 --lock-note "<part>"
node tools/evals/eval.ts aggregate evals/results/<run set>
```

`run` stages `git archive` of each cell's `ref` (dist/eval/<sha12>/plugin) plus the committed cases, refuses while
`evals/tddux*` has uncommitted changes, skips any run that has a `result.json` (resumable), and drives slim suites
through `run-slim.ts`.

### Finding 7: descriptions (SPLIT-03, measured with `check-skills.ts` `skillDescription`)

| Skill | Today | Room | After slug swap only | Phase 29 full-fold draft (`3ef25944`) |
|-------|------:|-----:|------:|------:|
| tddux-red | 1507 | 29 | 1511 | 1426 |
| tddux-tpp / tddux-green | 1073 | 463 | 1073 | 1268 |
| tddux-refactor | 1510 | 26 | 1514 | 1466 |
| tddux-coach | 1364 | 172 | 1368 | 1368 |

Red and refactor already name the green skill in their exclusions, so a slug swap meets "tddux-green named in each
sibling exclusion" with 25 and 22 characters to spare. The full-fold draft of green's description is the one Phase
29 measured (full-fold arm: Sonnet Pass^k 30/34, Opus 34/34); it leads with "make the one failing (red) test pass
with the simplest change that is enough" and keeps the TPP triggers. It also says "The move follows confidence: the
obvious implementation ..., a hard-coded result when unsure, a second example ..." -- behaviour the 0.1.1 body does
not have until Phase 31.1 (Pitfall 4).

## Architecture Patterns

### System flow of the rename

```
git mv skill folder + workspace folder + TPP suite folders
        |
        v
token map tddux-tpp -> tddux-green over the live set (minus "Do not respell")
        |                                  |
        v                                  v
shipped text (plugins/**) <-- gate data, corpus, guards, tests (workspaces, tools/evals)
        |                                  |
        v                                  v
generators regenerate: port-cases.ts (trigger-*, routing), green-asks.ts (routing-tddux-green pair)
        |
        v
names.ts generations --> run-set.ts planRuns reads old run sets
        |
        v
checks: gate 229/0, evasions 56/0/11, workspace checks, tools/evals check, identity, check-cases
        |
        v
parity CLI vs tddux@0.1.1 (VERIFICATION)  -->  EVAL-03 run set prepared, Blocked on Lars
```

### Recommended commit order (within D-06)

1. **Atomic rename commit** (everything a guard reads at once): `git mv plugins/tddux/skills/tddux-tpp
   plugins/tddux/skills/tddux-green`; `git mv .claude/skills/tddux-tpp-workspace .claude/skills/tddux-green-workspace`
   (a directory `git mv` renames the folder on disk, so the untracked `tools/skill-creator-eval/` inside moves too);
   shipped text slug swap (take `git diff tddux@0.1.1 3ef25944 -- plugins/` as the reference for every line, minus
   `icon.png` and minus the description rewrites); gate data + `citations.ts:39`; corpus; `names.ts` generations and
   `run-set.ts`; check-skills, hygiene, backing, verify-scaffold; workspace and `tools/evals` tests; README, plugin
   README, CHANGELOG Unreleased entry, CLAUDE.md current-skill lines, marketplace.json; TPP suite folder `git mv`s and
   their content (graders, tags, invoke prompts, `suite.json` `skill`/`invokeTwin`), `advice-only-tddux-tpp`,
   grader file names in `routing/` and `trigger-*`, routing-forced prompts; regenerate port-cases suites;
   `apply-suites.test.ts` pins. The suites must move here, not later: `check-skills` reads `green-line` graders and
   `check-cases` checks invoke prompts against `suite.json` `skill`, so a suite still naming `tddux-tpp` after the
   folder moves fails the checks (and identity, check-skills, leaf-read-text, loop-text tests read the skill by name).
   D-06 lets suite renames follow in their own commit; the measured guards say they cannot without a red commit, so
   record this as the plan's reading of D-06 (every commit green wins over the split).
2. **D-11 commit**: `git rm -r` the six arm suites; reduce `green-asks.ts` to the full-fold arm under
   `routing-tddux-green{,-ws}` and regenerate; adjust `green-asks.test.ts`; drop now-unused grader fixtures
   (`quiet-tddux-tpp.json`, `skill-fired-tddux-tpp.json`; check-cases does not flag unused fixtures, so this is
   tidiness, not a guard).
3. **SPLIT-03 commit**: description edits on green, red, refactor (and coach if touched), then the D-09 review.
4. **Parity script commit** (D-10), then the CLI run recorded in VERIFICATION.
5. **EVAL-03 run set commit** (`evals/results/<name>/run-set.json` only), recorded under Blocked on Lars.
6. Optional: rename surface ids `tpp-*` -> `green-*` (gate rows would otherwise print `tpp-step1`); touches
   `surfaces.ts`, `ask-classes.ts`, evasion `expect` strings and tests; own commit if taken.

### Anti-Patterns to Avoid
- **Blind repo-wide replace:** it rewrites records and captured strings (see "Do not respell").
- **Renaming the suites in a later commit than the folder:** checks fail in between (Finding 3), breaking bisect
  safety.
- **Hand-editing generated suites:** `port-cases.test.ts` and `green-asks.test.ts` byte-compare; change the generator
  data and regenerate.

### Do not respell (keep the old spelling)
- `names.ts` old keys; test legs that spell old names on purpose (`check-names.test.ts`, `eval.test.ts:490-491`,
  `run-set.test.ts` old-run fixtures).
- `row-guards.ts` `retiredLabels` (line 186 "principle-backing.md: tddux-tpp seam backing row"): captured from a past
  battery run; the roster gate checks none is emitted.
- `port-cases.ts` record `sha`/`blob` pairs (read by object id).
- Workspace records: `EVAL-RESULTS.md`, `E2E-FINDINGS.md`, `*RESULTS.md`, `iteration-1/**`, `trigger-results*.json`,
  skill-creator era `evals/evals.json` expected_output prose and `e2e-*/targets.json` judge notes (they record what
  was graded). Rename `trackSkills` in `e2e-*/suite.json` and `defaultTrackSkills` in refactor `e2e-nx/suite.ts:25`,
  which select live skill calls.
- `routing-forced-tpp-c11..13` folder names (a `tpp` token that `names.ts` does not map; renaming them would orphan
  `red01-28`'s recorded cases); change only their prompt text.
- Phase 29 arm vocabulary in `first-skill.ts` and `variants.ts` (`green-consults-tpp`, `tpp-consult-only`): arm names
  of a closed experiment.
- The provenance row "Classify-first and the forward tddux-tpp handoff" in
  `tddux-red-workspace/provenance/principle-backing-sources.md:71` and its predicate `row-guards.ts:100` move together
  or not at all.

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Regenerating trigger and routing suites | hand edits of ~150 case files | `node tools/evals/port-cases.ts`, `node tools/evals/green-asks.ts` | byte-compare tests prove generator == committed |
| Shipped-text slug swap | fresh rewrite | `git diff tddux@0.1.1 3ef25944 -- plugins/` (85+/87-, 14 files) | Phase 29 already wrote it; minus icon and descriptions |
| Folder enumeration | new list | `step-skills.ts skillFoldersIn` | Phase 30 D-01 one truth |
| Reading 0.1.1 files | file copies | `git show tddux@0.1.1:<path>` via `stage.ts` `git` | no committed copy of a release |
| Eval staging | custom archive | `eval.ts run` (stages `git archive` per ref) | resumable, refuses dirty cases |

## Runtime State Inventory

| Category | Items Found | Action Required |
|----------|-------------|------------------|
| Stored data | Recorded run sets under `evals/results/*` (15 `run-set.json`, tracked) and their local, git-ignored run folders named by old case names; `split-29` names the Phase 29 suites | code edit: `names.ts` generations + `run-set.ts` (Finding 4); no data migration (records never rewritten); split-29 re-plan needs a pre-31 checkout |
| Live service config | GitHub repo `tddux/tddux` marketplace: consumers with 0.1.1 installed keep `/tddux:tddux-tpp` until they update to 0.2.0 (Phase 37); this repo disables the plugin (`.claude/settings.local.json:23` `"tddux@tddux": false`) | none in Phase 31; CHANGELOG states the break |
| OS-registered state | None found in the repo or `~/.claude`; no scheduled task or service probed beyond those | none |
| Secrets/env vars | Env names are `TDDUX_*` / `_TDDUX_INTERNAL_*`; none contains TPP (`git grep` for `TPP_` and `TDDUX..TPP`: 0) | none |
| Build artifacts | `dist/eval/<sha12>/` staged packages (keyed by ref, rebuilt per run); Stryker incremental reports keyed by file path (cache misses only); untracked `tddux-tpp-workspace/tools/skill-creator-eval/` (moves with the folder `git mv`) | none beyond the folder move |
| User scope (outside this repo) | 4 user-scope skill files name `tddux-tpp`: `~/.claude/skills/lars-mode/SKILL.md`, `lars-mode/references/test-first.md`, `lars-mode-hooks/context/session-start.md`, `subagent-start.md` (plus one auto-memory file) | not edited here (outside the project); list them for Lars at release (DOC-01, Phase 37) |

## Common Pitfalls

### Pitfall 1: D-05's README sentence fails `identity.test.ts`
**What goes wrong:** "`/tddux:tddux-green` replaces `/tddux:tddux-tpp`" in README.md or `plugins/tddux/README.md`
adds a `tddux-tpp` token, and `$place names exactly the skill folders` fails (identity.test.ts:276-278).
**How to avoid (pick one, planner decides):** (a, recommended) add a retired-name exception scoped to the root
README's `## Moving an existing install` section, mirroring `check-names.ts` `isReadmeMigration`, with the retired
names read from `names.ts` and a test that a retired name outside that section still fails; put the replacement
row in that section's command table (its row `| /lz-tdd:lz-tpp | /tddux:tddux-tpp |` must change anyway). The plugin
README then points to that section or the CHANGELOG instead of naming the old command. (b) Keep both READMEs free of
the old name and state the break only in the CHANGELOG (deviates from D-05's "both READMEs"; needs a recorded
ruling).
**Warning sign:** identity.test.ts failure naming `README.md` or `plugins/tddux/README.md`.

### Pitfall 2: the v1 apply pins change
**What goes wrong:** `apply-suites.test.ts:25-27` pins `apply-tddux-tpp`, `-invoke`, `-prior-red` by SHA-256 over
folder-relative paths and bytes; the rename changes case folder names, `skill-fired` regexes, tags and the invoke
prompt, and the suite names in the pin list.
**How to avoid:** re-pin the renamed suites, and prove the rename was the only change with a test that the old
hash equals `folderHash` of the new tree with `tddux-green` mapped back to `tddux-tpp` in paths and bytes. Keep the
`versions` table (lines 37-39) in step.

### Pitfall 3: the two-hop alias chain and mixed-generation run sets
See Finding 4; neither D-02 table works. Use generations.

### Pitfall 4: green's description promising later behaviour
The Phase 29 draft names confidence moves (obvious implementation, hard-coded result, second example) that Phase
31.1 and later add to the body. Either keep that sentence (the draft Phase 29 measured) and record that the body
catches up in 31.1, or drop it and keep only the generic make-pass lead plus the TPP triggers (D-08's minimum). The
D-09 review rules on it. Do not reword red's refactor exclusion (Finding 2).

### Pitfall 5: count drift
Gate rows (229) and evasions (67/56/0/11) must stay as they are after the rename; a change means a rule saw
different text.

### Pitfall 6: `git mv` of the large tpp workspace
`tddux-tpp-workspace/iteration-1/` holds over 300 tracked files; move the whole folder in one `git mv`, not file by
file; confirm with `git status --short` that the entries show as renames.

## Code Examples

The fix for the hidden slug spelling (derive from the one list instead of spelling slugs):

```typescript
// .claude/skills/tddux-red-workspace/tools/routing-gate/citations.ts, today line 39:
// const slugRe = /\btddux-(?:red|tpp|refactor)\b/i;
// skillNames is already imported at line 8 from "../lib/routing/surfaces.ts".
const slugRe = new RegExp(`\\b(?:${skillNames.join("|")})\\b`, "i");
```

## State of the Art

| Old | Current | When | Impact |
|-----|---------|------|--------|
| `lz-*` skill names | `tddux-*` (23.2, commit 7748317d, 2205 files, one commit) | tddux@0.1.0 | precedent: one commit, alias table, records untouched |
| `tddux-tpp` + `/tddux:tddux-tpp` | `tddux-green` + `/tddux:tddux-green` | this phase (release 0.2.0 in Phase 37) | breaking command change |

## Assumptions Log

| # | Claim | Section | Risk if Wrong |
|---|-------|---------|---------------|
| A1 | Per-run cost today is close to the 23.1.2 cost (7.54 USD for 52 runs) | Finding 6 | estimate off; the 15 USD stop maximum bounds it |
| A2 | The 23.1.2 numbers are an acceptable stand-in for "0.1.1 numbers" (tpp text changed since only by the 23.2 rename and Phase 28 routing additions) | Finding 6 | Lars may want a same-day baseline arm instead (Open Question 1) |
| A3 | v2 apply suites (current, narrower grants) are the right ones to re-run against v1-era numbers | Finding 6 | cross-version comparison; Lars decides |
| A4 | Model ids and renamed case ids in the proposed run set | Finding 6 | run set fails to plan; copy exact values from `v2-smoke-28/run-set.json` |
| A5 | No OS-level registration names the skill | Runtime State Inventory | none expected; not probed |

## Open Questions

1. **What "0.1.1 numbers" means for EVAL-03.** Known: no run on 0.1.1 exists. Options: (a, recommended) the
   leaf-read-23.1.2 numbers as `record` cells, 52 runs, about 8 USD; (b) add a same-day arm at `tddux@0.1.1`: only the
   natural (non-invoke) suites can run there, and their `skill-fired` grader would fail by design (it names
   `tddux-green`), so only green-line, leaf-read, edited-production and test-untouched compare; +26 runs, about 4 USD.
   Put the choice and the spend in Blocked on Lars.
2. **D-05 vs identity.test.ts** (Pitfall 1). Recommendation (a) keeps D-05 for the root README and needs a scoped
   guard exception; the plugin README cannot name the old command without widening it. This narrows a guard, so
   take it to the oracle or record it as Claude's reading for the review gate.
3. **Atomic commit size vs D-06's split** (commit order step 1). The measured guards force the suite renames into the
   rename commit; record as the plan's reading of D-06.
4. **Surface ids `tpp-*`.** Gate passes unchanged; renaming costs evasion and test edits. Recommend the optional
   commit 6 for one name per concept.

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| Node.js | all checks | yes | v26.13.0 | -- |
| git | `git mv`, `git show tddux@0.1.1`, archive | yes | -- | -- |
| tag `tddux@0.1.1` | parity check | yes | d8d0def5 | -- |
| spike commit `3ef25944` (branch `spike/v0.1.2-full-fold`) | reference diff | yes | -- | write the slug swap by hand |
| Claude Code CLI | `claude plugin validate .`, EVAL-03 | yes | 2.1.327 | -- |
| heavy-lock script | EVAL-03, full evals check | path used by Phase 29 | -- | -- |

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | node:test (Node v26.13.0) with `@muirjs/madrox-node-test` 0.0.2 |
| Config file | `tools/evals/package.json` `check`; `.claude/skills/tddux-red-workspace/package.json` `check`; `.claude/skills/tddux-refactor-workspace/package.json` `check` |
| Quick run command | `node .claude/skills/tddux-red-workspace/tools/check-rgr-routing.ts && node tools/evals/check-skills.ts && node tools/evals/check-cases.ts && node --test tools/evals/identity.test.ts` |
| Full suite command | `npm --prefix tools/evals run check` (heavy lock), `npm --prefix .claude/skills/tddux-red-workspace run check`, `npm --prefix .claude/skills/tddux-refactor-workspace run check` |

### Phase Requirements -> Test Map
| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| GRN-01 | gate passes on new text: 229 rows, 0 FAIL; evasions 56/0/11 | integration | `node .claude/skills/tddux-red-workspace/tools/check-rgr-routing.ts` ; `node .claude/skills/tddux-red-workspace/tools/check-rgr-routing.evasions.ts` | yes |
| GRN-01 | skill lists both ways (skillNames, doingSkills, hygiene trees) | unit | `node --test tools/evals/step-skills.test.ts` ; `node tools/evals/check-skills.ts` ; `node .claude/skills/tddux-refactor-workspace/tools/check-hygiene.ts` | yes |
| GRN-01 | no live `tddux-tpp` left outside the allowed records | smoke | `git grep -l tddux-tpp -- ':!.planning' ':!evals/results' ':!.claude/skills/tddux-green-workspace'` then compare with the "Do not respell" list | n/a (one-off) |
| GRN-02 | parity vs 0.1.1 | unit + CLI | `node --test tools/evals/<parity>.test.ts` ; `node tools/evals/<parity>.ts` (VERIFICATION) | no -- Wave 0 |
| SPLIT-03 | descriptions under 1,536, green named in exclusions | unit | `node tools/evals/check-skills.ts` ; gate description rows | yes |
| SPLIT-03 | README/CHANGELOG/manifests name exactly the folders | unit | `node --test tools/evals/identity.test.ts` | yes (exception test new if Pitfall 1 (a)) |
| D-02 | old run sets plan with recorded spellings across both generations | unit | `node --test tools/evals/check-names.test.ts tools/evals/run-set.test.ts tools/evals/aggregate-old-runs.test.ts` | yes, new legs needed |
| D-04/D-11 | generated suites equal generators | unit | `node --test tools/evals/port-cases.test.ts tools/evals/green-asks.test.ts tools/evals/apply-suites.test.ts` | yes |
| EVAL-03 | run set plans exactly 52 runs | unit | a `planRuns` count over the committed run set in a test, or a stubbed `eval.ts run` (unmetered) | prepare only |
| all | plugin structure | smoke | `claude plugin validate .` | yes |

### Sampling Rate
- **Per task commit:** the quick run command plus the workspace check the task touched.
- **Per wave merge:** all three full checks (memory "Merge runs every guarding suite"), then `gh pr checks` after push.
- **Phase gate:** full suites green, gate 229/0, evasions 56/0/11, parity CLI 0 differences, before `/gsd-verify-work`.

### Wave 0 Gaps
- [ ] `tools/evals/<parity>.test.ts` -- covers GRN-02 (fixtures in a temporary git repo)
- [ ] generation legs in `check-names.test.ts` / `run-set.test.ts` -- covers D-02 for lz-era and 0.1.1-era sets
- [ ] identity.test.ts exception test -- only if Pitfall 1 option (a) is taken

## Security Domain

Tooling and documentation only: no authentication, sessions, network surface or cryptography.

| ASVS Category | Applies | Standard Control |
|---------------|---------|-----------------|
| V2 Authentication | no | -- |
| V3 Session Management | no | -- |
| V4 Access Control | no | -- |
| V5 Input Validation | yes (run-set names) | `assertName` / `nameSchema` in `run-set.ts` and `findSuite` stay on every respelled name |
| V6 Cryptography | no | -- |

| Pattern | STRIDE | Mitigation |
|---------|--------|-----------|
| A respelled suite name resolving outside the eval roots | Tampering | keep `findSuite`'s `assertName` on the mapped name |
| Maintainer identity leak in the large rename commit | Information disclosure | allowlist scan of the staged diff (only the gmail), `git config user.email` check before commit |
| Non-ASCII slipping into renamed files | Tampering (repo hygiene) | `check-cases` ASCII scan over `evals/`, hygiene check over skill trees |

## Sources

### Primary (HIGH confidence, read or run this session)
- `tools/evals/names.ts`, `run-set.ts`, `identity.test.ts`, `check-skills.ts`, `step-skills.ts`, `port-cases.ts`,
  `green-asks.ts`, `apply-suites.test.ts`, `mutation-rows.test.ts`, `stryker.config.ts`, `eval.ts`, `package.json`
- `.claude/skills/tddux-red-workspace/tools/` gate sources; `check-rgr-routing.ts` run on HEAD and two scratch trees
- `git show tddux@0.1.1:...`, `git diff tddux@0.1.1 3ef25944 -- plugins/`
- `evals/results/leaf-read-23.1.2/RESULTS.md`, `after-23/RESULTS.md`, `v2-smoke-28/RESULTS.md`, every `run-set.json`
- Session scratchpad probes: `p31-classify.ts`, `p31-desclen.ts`, `p31-ffdesc.ts`, `p31-names-probe.ts`,
  `p31-names-gen-probe.ts`, `p31-gate-spike.ts` (outputs `p31-gate-slug.txt`, `p31-gate-spike.txt`)

## Metadata

**Confidence breakdown:**
- File classification and guards: HIGH (measured)
- Gate outcome of the rename: HIGH (spike run on a scratch tree; gate unit tests not run on the scratch tree)
- names.ts fix: HIGH (probe), implementation untested in the repo
- EVAL-03 cost: MEDIUM (prices from 23.1.2)

**Research date:** 2026-12-14
**Valid until:** the next commit that touches `plugins/tddux/` or the gate data

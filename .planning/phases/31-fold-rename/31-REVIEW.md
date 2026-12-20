---
phase: 31-fold-rename
reviewed: 2026-12-14T14:28:33Z
depth: standard
files_reviewed: 27
files_reviewed_list:
  - tools/evals/names.ts
  - tools/evals/run-set.ts
  - tools/evals/run-set.test.ts
  - tools/evals/check-names.test.ts
  - tools/evals/aggregate-old-runs.test.ts
  - tools/evals/parity-0-1-1.ts
  - tools/evals/parity-0-1-1.test.ts
  - tools/evals/green-asks.ts
  - tools/evals/green-asks.test.ts
  - tools/evals/apply-suites.test.ts
  - tools/evals/check-skills.ts
  - tools/evals/port-cases.ts
  - tools/evals/check-citations.ts
  - tools/evals/variants.ts
  - tools/evals/package.json
  - .github/workflows/evals-mutation.yml
  - .claude/skills/tddux-red-workspace/tools/routing-gate/citations.ts
  - .claude/skills/tddux-red-workspace/tools/routing-gate/ask-classes.ts
  - .claude/skills/tddux-red-workspace/tools/lib/routing/surfaces.ts
  - .claude/skills/tddux-red-workspace/tools/evasions/binding-entries.ts
  - .claude/skills/tddux-red-workspace/tools/evasions/exhaustive-entries.ts
  - .claude/skills/tddux-red-workspace/tools/red-references/cross-skill.ts
  - .claude/skills/tddux-red-workspace/e2e-red-srvx/suite.json
  - plugins/tddux/skills/tddux-green/SKILL.md
  - CHANGELOG.md
  - README.md
  - .claude-plugin/marketplace.json
findings:
  critical: 0
  warning: 3
  info: 5
  total: 8
  necessity: 2
status: resolved
---

# Phase 31: Code Review Report

**Reviewed:** 2026-12-14T14:28:33Z
**Depth:** standard
**Files Reviewed:** 27
**Status:** issues_found

## Summary

Scope correction: the brief's range `c067599c~1..4977c763` does not isolate Phase 31. `c067599c` is a July quick-task
commit, so that range holds 2,258 commits and 2,483 files, Phases 29, 30 and 31.1 included. This review covers the
Phase 31 source commits on the first-parent history: 3e25e6c3, 9620b690, f2bf27fd, dcaeb6f8, d78a899d, c93d9087,
cd375ecd, 888e8eed, 1642945c, a55eb77b, 194789aa and 8fa77822. The commits d3f18636, 8b78a06d, 4083d1b0 and e741d8fb
touch only `evals/results/fold-31` (data). The Phase 31.1 commits in that window (7074f5db, 6c89e847, the
`loop-table` shard in `workspace-mutation.yml`) are out of scope. In c93d9087, the pure renames (R100) and the
slug-only text swaps were checked by a word-level diff, not line by line: under `plugins/` every changed word is
`tddux-tpp` -> `tddux-green`.

Assessment: the rename itself is clean. No live shipped file names `tddux-tpp`, no `tpp-*` surface id remains, and
`names.ts`/`recordedGeneration` round-trip all three eras correctly. The edge cases I traced (tokenless suites, mixed
folder names, empty tables, gen-1 sets with only red/refactor suites) all resolve correctly. `check-skills` is OK and
the 15 parity tests pass. The defects are three Warnings: the one-time parity gate is weaker than its D-10 claim
(probe below), the CHANGELOG entry understates the change, and the e2e suites are half-renamed (live `trackSkills`,
old-name grading rubric).

Light checks run: `node tools/evals/check-skills.ts` (OK - 4 skills), `node --test parity-0-1-1.test.ts` (15/15 pass),
`node tools/evals/variants.ts` (OK), and a scratch probe of `compareTrees`, quoted in WR-01.

## Warnings

### WR-01: The parity check's free region takes any number of inserted lines, frontmatter keys included

**File:** `tools/evals/parity-0-1-1.ts:53-58`
**Issue:** D-10 says that apart from the slug and the listed description lines, "any other difference ... fails". In
the code, the SKILL.md tail is aligned from the end (`tailStart = newLines.length - oldTail.length`). So every
new-file line between line 2 and `tailStart` is free, however many there are and whatever they say. A new frontmatter
key inserted after the description, such as `disable-model-invocation: true` (the field CLAUDE.md says would "kill the
primary use case") or an `allowed-tools:` line, passes parity. Measured with a scratch probe that calls
`compareTrees` on a fixture with `disable-model-invocation: true` and `allowed-tools: Bash` added before the closing
`---`: it returned `[]`. The free span is also never checked to be a description at all.
The real run on 645dc7d7 printed OK, and the description in that tree has no extra key (checked by reading
lines 1-20). So no false pass happened. But the gate cannot see the class of change most likely to break triggering,
and the fold-31 FINDINGS cite its OK line as an input.
**Fix:** Bound the free span to the description scalar: the first free line must start `description:` and every
later free line must be an indented continuation. Then compare everything after it.
```ts
const free = newLines.slice(head, tailStart);
const notDescription = free.flatMap((line, i) =>
  (i === 0 ? /^description: / : /^ {2}\S/).test(line) ? [] : [`${file}:${String(head + i + 1)}: not part of the description, "${line}"`]);
return [...headProblems, ...notDescription, ...tailProblems];
```
Add a fixture test with an inserted `disable-model-invocation: true` line that must fail.
**Fix status:** fixed in 2cb564ae. The free region must start with `description: ` and continue with lines indented
two spaces; any other line is reported as "not part of the description", and an empty region as "no description".
Three new fixture tests (a key inserted after the description, one inserted before it, no description at all) failed
before the fix. The CLI fixture now carries a real description. A scratch run of the fixed `compareTrees` on the
recorded tree 645dc7d7 still prints OK. Note: on today's tree the CLI already fails at HEAD (211 difference lines,
215 after the fix), because Phase 31.1 changed the skill body; D-10 makes the CLI a one-time Phase 31 gate.

### WR-02: The Unreleased CHANGELOG entry says only the name, command and routing text changed, but the description was rewritten

**File:** `CHANGELOG.md:10-12`
**Issue:** The entry says "The skill does the same green step by the same procedure; only its name, its command and
the routing text that names it change." But 888e8eed and 8fa77822 rewrote `tddux-green`'s description, the text that
decides when the skill loads (`plugins/tddux/skills/tddux-green/SKILL.md:3-19`). It now claims make-pass asks "even
when they never say TDD or green", claims "which transformation fits this failing test", and adds a new exclusion for
regressions and several failing tests at once. It also dropped the 0.1.1 exclusion "Do not use it for generic
write-a-function, write-code, or plain refactoring requests that are not about choosing the next transformation during
TDD". This changes when the skill fires, which a consumer upgrading to 0.2.0 needs to know, and the entry denies it.
**Fix:** Add a `### Changed` bullet:
"**`tddux-green` picks up plain make-pass asks**: it loads when someone asks to make a failing test pass, even without
saying TDD, TPP or green, and no longer excludes generic coding requests by name; a test that broke after an unrelated
change, or several failing tests at once, is left as a regression to diagnose." Then drop "only its name, its command
and the routing text that names it change" from the lead paragraph.
**Fix status:** fixed in 9629edf9 by the orchestrator after 31.1-03 merged: the lead paragraph says the description
changed, and a Changed entry says when the skill now loads (checked against the 0.1.1 and current descriptions).

### WR-03: The e2e suites are half-renamed: live `trackSkills` say `tddux-green`, their grading rubrics still say `tddux-tpp`

**File:** `.claude/skills/tddux-red-workspace/e2e-red-srvx/suite.json:9` and
`.claude/skills/tddux-red-workspace/e2e-red-srvx/targets.json:40,96,155`,
`.claude/skills/tddux-red-workspace/e2e-red-gilded-rose/targets.json:33-34`,
`.claude/skills/tddux-refactor-workspace/e2e-nx/targets.json:63`,
`.claude/skills/tddux-red-workspace/evals/evals.json:102-117`
**Issue:** c93d9087 treats `e2e-*/suite.json` `trackSkills` and `defaultTrackSkills` as live and renames them, so these
suites still run against the renamed plugin. The 31-03 SUMMARY (lines 172-187) classes their `targets.json` and
`evals.json` as "records". But those files are the rubric a run is graded against. The harness itself prints "grade
answer quality by reading answer.md vs targets.json" (`.claude/skills/tddux-refactor-workspace/e2e-nx/output.ts:112`,
`run-loop.ts:317`). Examples: `e2e-nx/targets.json:63` expects "route to tddux-tpp", `e2e-red-srvx/targets.json:96`
expects "hand the production symbol to tddux-tpp", and `evals.json:105` asserts "hands off to tddux-tpp". On the next
run, a correct answer names `tddux-green`, a skill that rubric does not know, and an LLM or human grader applying the
rubric literally can fail it. D-01 lists "the tools and tests under ... the workspaces" as live, so the same suite is
now live in one file and a record in the next.
**Fix:** Rename the slug in the rubric text of the targets and assertions that a future run grades against
(`expected_family`, `DECLINE:`/`coach-don't-drive` targets, `evals.json` `expected_output`/`assertions`). Keep the
old name only in `*-RESULTS.md`/`RUN-GATE.md` narrative. If these files are to stay as records, add a note at the
top of each one that the green skill is now `tddux-green`, and record that in the SUMMARY's table instead of
"record".
**Fix status:** fixed in d688ac6f. Every `tddux-tpp` in the three `targets.json` files named above, plus
`e2e-red-radix-ng/targets.json` and the refactor workspace's `e2e-gilded-rose/targets.json` (constraint notes, discipline traps, `expected_family`, `judgment`, the DECLINE target)
and in the red workspace `evals/evals.json` (`expected_output`, `expectations`) now reads `tddux-green`. No check pins
these files' bytes: the workspace `check-evals.ts` scans them for ASCII and email tokens only, and no hash or test
quotes their text, so none was a protected measurement record. The `*-RESULTS.md`, `RUN-GATE.md` and
`E2E-FINDINGS.md` narratives keep the old name. Left alone: `.claude/skills/tddux-green-workspace/evals/evals.json`
still has `"skill_name": "tddux-tpp"`; that workspace was moved bytes-unchanged under D-03 and this finding does not
name it. The 31-03 SUMMARY table that classes these files as records is left as the record of that plan.

## Info

### IN-01: The parity tail index goes negative and overlaps the head when the new SKILL.md is shorter than the old tail

**File:** `tools/evals/parity-0-1-1.ts:55-58`
**Issue:** When `newLines.length < oldTail.length`, `tailStart` is negative. `newLines.slice(tailStart)` then takes
the last few lines, and the reported line numbers are 0 or negative (probe output: `SKILL.md:-4: ...`,
`SKILL.md:0: ...`). When `tailStart < head`, lines 1-2 are also compared twice. The check still fails, so it is not a
false pass, but the report points at lines that do not exist.
**Fix:** `const tailStart = Math.max(head, newLines.length - oldTail.length);`. The paired-to-longer-side logic then
reports the missing tail lines as `(no line)` at real line numbers.
**Fix status:** fixed in aecc5b78, as suggested. A fixture test with a one-line SKILL.md failed before the fix (lines
-3 to 2) and now reports lines 1 to 8.

### IN-02: Release files are listed with unescaped `ls-tree` output and read with an unchecked `git show`

**File:** `tools/evals/parity-0-1-1.ts:75-79`
**Issue:** `git ls-tree --name-only` C-quotes paths with unusual bytes (`core.quotePath`), and `gitIn(...show...)`
ignores the exit status, so such a path is read as an empty file. Today's four files are plain ASCII, so this does
not trigger, but the failure would show as line differences, not as a read error.
**Fix:** Use `git(repo, ['ls-tree', '-r', '-z', '--name-only', ...]).split('\0')` and `git(...)` (the throwing
variant) for `show`, keeping the untrimmed bytes with `gitIn` only after checking `status === 0`.
**Fix status:** fixed in 25aba68b, as suggested. A CLI fixture test with a non-ASCII file name failed before the fix
(a quoted "missing now" path plus a "not in tddux@0.1.1" path) and now prints the OK line.

### IN-03: Cargo-culted pattern: a WeakMap memo for two tables of at most four entries

**File:** `tools/evals/names.ts:30-46`
**Category:** necessity
**Issue:** `mapsByTable` caches the forward and back maps per table. `renames` has two tables of at most four entries,
and the only production caller, `run-set.ts:207,221`, runs once per run set in a short-lived CLI. The cache changes
nothing a caller can see. It is the reason for the two `names.ts` survivors at lines 35 and 43 in 31-MUTATION.md: no
test can observe it. This rests on judgment about cost, so Info.
**Fix:** Build the maps inline (`new Map(Object.entries(table))` and its reverse) and delete `Maps`, `mapsByTable`
and `mapsOf`. That also removes the two survivors without needing new tests.
**Fix status:** fixed in 1b688d64. The maps are built inline; the names tests (check-names, run-set,
aggregate-old-runs, apply-suites, identity: 267 pass) and `check-names` stay green. The 31-MUTATION.md row that lists
the two survivors is left as the record of that run.

### IN-04: Generality without instantiation: `writeArmSuites`'s default suite name and its header comment describe a caller that does not exist

**File:** `tools/evals/green-asks.ts:1-5,398`
**Category:** necessity
**Issue:** The header says the arm list stays for the split-spike variant check, "which writes each arm's suites
under routing-green-<arm>". `variants.ts` imports only `arms` and `armSkills` (`variants.ts:10`) and writes no suite.
The default `suite = routing-green-${arm}` is reached only from tests (`green-asks.test.ts:67,93,113,129,...`). The
only production call passes `greenSuite` (`green-asks.ts:419`), and the suites that default names were deleted in
9620b690.
**Fix:** Make `suite` a required parameter (tests pass `routing-green-${arm}` explicitly), and correct the header
comment: the arm list stays for `variants.ts` and `first-skill.ts` to read.
**Fix status:** fixed in d923d462. `suite` is required and the tests pass `routing-green-<arm>` explicitly. The header
names only `variants.ts`, since `first-skill.ts` does not import the arm list.

### IN-05: Identifiers still say `tpp` for the renamed skill

**File:** `.claude/skills/tddux-red-workspace/check-evals.ts:123,132`,
`.claude/skills/tddux-red-workspace/tools/evasions/targets.ts:5`,
`.claude/skills/tddux-refactor-workspace/tools/check-hygiene.ts:49-50`
**Issue:** `tppSeamRe`, `tppSeamNegatives`, `export const tpp = "plugins/tddux/skills/tddux-green/SKILL.md"`,
`tppSkillMd` and `tppReferences` name a skill that no longer exists, while their messages already say `tddux-green`.
(`tppHits`/`used_tpp` in `e2e-nx/transcript.ts` and `run-loop.ts` are a persisted meta schema and are rightly kept.)
**Fix:** Rename to `greenSeamRe`, `greenSeamNegatives`, `green`, `greenSkillMd` and `greenReferences` in a
`refactor` commit of their own.
**Fix status:** fixed in 855e7cc3, which also renames `tppTransformations` to `greenTransformations`, every importer
of the two `targets.ts` exports, and the routing-gate tests' local `tpp` path constants and fixture parameters. Test
titles that say "the tpp step-1 table" and the `tddux-tpp` strings in the provenance pair are text, not identifiers,
and stay.

---

_Reviewed: 2026-12-14T14:28:33Z_
_Reviewer: Claude (gsd-code-reviewer)_
_Depth: standard_

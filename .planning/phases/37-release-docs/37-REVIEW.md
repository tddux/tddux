---
phase: 37-release-docs
reviewed: 2026-12-19T23:28:42Z
depth: standard
files_reviewed: 10
files_reviewed_list:
  - CHANGELOG.md
  - README.md
  - plugins/tddux/README.md
  - plugins/tddux/.claude-plugin/plugin.json
  - .claude-plugin/marketplace.json
  - plugins/tddux/skills/tddux-coach/SKILL.md
  - tools/evals/shipped-contract.test.ts
  - tools/evals/loop-text.test.ts
  - tools/evals/eval.test.ts
  - evals/results/release-37/run-set.json
findings:
  critical: 0
  warning: 3
  info: 4
  total: 7
  necessity: 0
status: fixed_critical_warning
fixed: [WR-01, WR-02, WR-03]
open: [IN-01, IN-02, IN-03, IN-04]
---

# Phase 37: Code Review Report

**Reviewed:** 2026-12-19T23:28:42Z
**Depth:** standard
**Files Reviewed:** 10
**Status:** issues_found

## Summary

Scope: the files changed by the phase's commits up to `9ee9ffc1` (7d7e263c, daa02b02, 6757122b, e884a19e, cc72f4f5,
98e49fc4, 9c253d50, 55a010dd, 5813a7ca), as listed in the four SUMMARYs' key-files. Planning Markdown and the
`evals/results/release-37/` FINDINGS.md and RESULTS.md records are excluded. The commits from `43a8c8fc` onward
(milestone review) are not part of this review. Line numbers refer to the files at `9ee9ffc1`.

Checks run: `node --test shipped-contract.test.ts loop-text.test.ts` in `tools/evals` passed, 345 tests, 0 failing.
These ran at the current HEAD, where `shipped-contract.test.ts`, `loop-text.test.ts` and the coach SKILL.md have
changed since `9ee9ffc1`. `eval.test.ts` was not run. The run set was checked against `git rev-parse tddux@0.1.1`
(`d8d0def5...`, matches) and against `git diff 9c253d50 9ee9ffc1 -- plugins evals/tddux evals/tddux-apply` (empty, so
the REL ref is the final shipped tree for the phase).

The version bump, manifest descriptions, both README upgrade sections and the run set are consistent with each other
and with the shipped skill text. The coach text matches tddux-green's step 4, kinds.md and the green-done.md
location. Three warnings: the 0.2.0 release notes leave out the user-visible tddux-coach change from plan 37-04; one
CHANGELOG bullet describes the `npx` rule more loosely than the skill applies it; and the coach's new pointer to
"step 4" of another skill has no check that keeps it true. There are no blockers.

Necessity: the rubric (`necessity-review.md`) was read. No code in scope guards against a state that cannot occur.

## Warnings

### WR-01: The 0.2.0 release notes do not mention the tddux-coach change

**File:** `CHANGELOG.md:99-125` (the `### Changed` list of `[0.2.0]`)
**Issue:** Plan 37-04 (e884a19e, cc72f4f5, 9c253d50) changed what `tddux-coach` teaches and shows. It now classifies a
change kind beside transformations and refactorings, sends the person to tddux-green's step 4 when both pass, names
a green pick in the walk-through as "a transformation or a change kind", and its green reading list now includes
`kinds.md` and `green-done.md` (`plugins/tddux/skills/tddux-coach/SKILL.md:89-93, 127-133, 150-151`). The changelog
was audited in daa02b02, before 37-04 existed, and nobody added the coach change afterwards. The only coach mention
in the 0.2.0 section is line 103 ("`tddux-coach` hand[s] the green step to it"). Someone upgrading from 0.1.x who
uses the coach gets no notice that its green explanation changed. This is still missing at the current HEAD.
**Fix:** Add a Changed bullet, for example:
```markdown
- **`tddux-coach` explains green kinds**: it classifies a change kind beside a transformation and a refactoring,
  points to `tddux-green`'s step 4 for which one a green takes, names a guided green by its move (a transformation
  or a change kind), and its green reading list adds `tddux-green`'s `references/kinds.md` and the shared
  `references/green-done.md`.
```
**Fixed:** 9afec7bd adds a `tddux-coach explains green kinds` bullet to the 0.2.0 Changed list.

### WR-02: The CHANGELOG describes the `npx` and wrapper rules more loosely than the skills apply them

**File:** `CHANGELOG.md:93-97`
**Issue:** The bullet says that `npx` without `--no`/`--no-install` "for a tool not already in a `node_modules/.bin`"
is not the project's command, and that a project's own wrapper "is allowed". The shipped rule
(`plugins/tddux/skills/tddux-green/SKILL.md:69-77`, and the same text in `tddux-red/SKILL.md` from line 95) is
narrower:
- `npx` or `npm exec` without `--no` is allowed only for a tool already in `node_modules/.bin`, *named with no
  version and no `--package` or `-p`*. By the CHANGELOG's wording, `npx vitest@3 run` (with vitest installed) is
  allowed, but the skills refuse it.
- A wrapper such as `./gradlew` or `./mvnw` is not allowed when "the goal, task or an option names or applies a
  plugin the project's build file does not declare". The CHANGELOG leaves this exception out.

The 37-01 SUMMARY says it audited the bullets against the shipped text, but this one does not match it. A user who
reads the release notes to predict which test command the skills accept gets the wrong answer in both cases.
**Fix:** Bring the sentence in line with the skill text, for example: "... `npx` or `npm exec` without `--no` or
`--no-install`, except for a tool already in a `node_modules/.bin` named with no version and no `--package` or `-p`,
`pnpm dlx`, `yarn dlx`, `bunx` or `uvx`. A project's own wrapper that fetches what the project pins, such as
`./gradlew`, `./mvnw`, `cargo test` or `uv run` without `--with`, is allowed unless it names or applies a plugin the
build file does not declare."
**Fixed:** c52998b8 rewrites the sentences in the "Where the test command comes from" bullet of Added, where the
text sits since feb84734, to carry the version and `--package`/`-p` condition, `npm exec`, the workspace root and the
undeclared-plugin exception.

### WR-03: The coach's "step 4" pointer into tddux-green has no check that keeps it true

**File:** `plugins/tddux/skills/tddux-coach/SKILL.md:130-132`; `tools/evals/loop-text.test.ts` (`coachKindSentences`,
`precedence` entry)
**Issue:** The coach now says that "step 4 of the green step's decision procedure (`.../tddux-green/SKILL.md`) decides"
between a transformation and a change kind. The new pin in `loop-text.test.ts` only checks that the coach still
contains this sentence. Nothing checks that tddux-green's step 4 still decides this. `green-kinds.test.ts:624-632`
runs `stepReferenceProblems` on kinds.md and the kind leaves, but not on the coach. If tddux-green's decision
procedure is renumbered, or the transformation-or-kind rule moves to another step, the coach will send people to
the wrong step and every test will still pass. The repository's rule is one owner per fact, with a check that fails
the build on any copy. This sentence is a copy of a fact tddux-green owns, and nothing checks it.
**Fix:** Run the coach's text through the existing step-reference check, and pin the fact that step 4 is where the
choice is made, for example in `green-kinds.test.ts` (step 4 spans several lines, so match it unfolded, line-anchored,
with `\s+` between words):
```ts
test("tddux-coach's step references into tddux-green exist, and step 4 is where a transformation and a kind are weighed", () => {
  const green = skillText('tddux-green');

  assert.deepEqual(stepReferenceProblems(section(skillText('tddux-coach'), '## Transformations are a heuristic'), green), []);
  assert.match(green, /^4\. [\s\S]*?when\s+a\s+transformation\s+and\s+a\s+kind\s+both\s+pass\s+the\s+new\s+test[\s\S]*?^5\. /m);
});
```
**Fixed:** db01b0a0 adds a test to `green-kinds.test.ts` that runs the coach's section through
`stepReferenceProblems` and requires the step number the coach names to equal the list of tddux-green steps holding
the transformation-or-kind rule. Seen red first with the coach changed to "step 5" (actual `'5'`, expected `'4'`).

**Open, all four Info findings:** out of scope for this fix run (critical and warning only); they stay as reported.

## Info

### IN-01: The CHANGELOG contract test mixes a check that holds for every release with one that only holds for 0.2.0

**File:** `tools/evals/shipped-contract.test.ts:313-329`
**Issue:** The test reads the *newest* release section and requires it to name both `/tddux:tddux-tpp` and
`/tddux:tddux-green`. That is only true for 0.2.0. When the next release adds a heading, the "heading carries
plugin.json's version" check still passes, but the command check fails, and the failure message points at the
wrong cause. The same file also hard-codes `"0.2.0"` in `the version lives in plugin.json only` (line 309), so the
version is now recorded in three places.
**Fix:** Keep the newest-heading-matches-plugin.json check generic. Move the two-command check to the
`## [0.2.0]` section, found by its heading, so it stays true after later releases.

### IN-02: The version is turned into a regular expression with only the dots escaped

**File:** `tools/evals/shipped-contract.test.ts:320`
**Issue:** `version.replaceAll('.', '\\.')` escapes dots only. `pluginVersionSchema` accepts any string, so a
SemVer build or pre-release suffix (`0.3.0+build.1`, where `+` is a quantifier) would build a pattern that matches
something other than the version, or fails to match it. This does not happen with `0.2.0`.
**Fix:** Compare strings instead of building a pattern:
```ts
const headingLine = lines[heading] ?? '';

assert.ok(headingLine.startsWith(`## [${version}] - `) && /^## \[[^\]]+\] - \d{4}-\d{2}-\d{2}$/.test(headingLine));
```

### IN-03: The coach walk-through's green line does not cover two moves, a test that already passes, or a preparation

**File:** `plugins/tddux/skills/tddux-coach/SKILL.md:150-152`
**Issue:** For green, the coach presents "the named move, a transformation or a change kind, and the smallest change
that makes the test pass". tddux-green's procedure can also end in a Two moves situation (`<move> + <move>`), which
kinds.md lists as a situation, not a change kind. It can end at No green to choose (no move, no change), or in a
preparatory hand-back with no edit. In those three cases the coach has no instruction for what to present. Most of
this gap was there before the phase; plan 37-04 rewrote the sentence without closing it.
**Fix:** Add one clause, for example: "...; when the green step's procedure ends without a change (the test already
passes, or a preparation comes first), say so and name what comes next".

### IN-04: The new slim-only refusal test drops the "nothing staged" assertion that its sibling test makes

**File:** `tools/evals/eval.test.ts:468-484`
**Issue:** The sibling test (line 446) checks that the refusal happens before staging, with
`existsSync(stageRoot) === false`. The new one-case test computes a stage root (line 477) but never checks it, so
it only proves that nothing was spawned. It still kills the `slimOnly.length > 0` mutant it was written for.
**Fix:** Pull `${root}/slim-only-one-stage` into a `stageRoot` const and add `existsSync(stageRoot)` / `false` to
the asserted tuple, as the sibling test does.

---

_Reviewed: 2026-12-19T23:28:42Z_
_Reviewer: Claude (gsd-code-reviewer)_
_Depth: standard_

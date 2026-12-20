---
phase: 32-core-green-done-checks
reviewed: 2026-12-14T20:08:00Z
depth: standard
files_reviewed: 14
files_reviewed_list:
  - .claude/skills/tddux-red-workspace/tools/routing-gate/handoffs.ts
  - .claude/skills/tddux-red-workspace/tools/routing-gate/handoffs.test.ts
  - .claude/skills/tddux-red-workspace/tools/routing-gate/context-edits.test.ts
  - tools/evals/check-skills.ts
  - tools/evals/check-skills.test.ts
  - tools/evals/leaf-read-text.test.ts
  - tools/evals/loop-text.test.ts
  - tools/evals/shipped-contract.test.ts
  - plugins/tddux/references/green-done.md
  - plugins/tddux/skills/tddux-green/SKILL.md
  - plugins/tddux/skills/tddux-red/SKILL.md
  - plugins/tddux/skills/tddux-refactor/SKILL.md
  - README.md
  - CHANGELOG.md
findings:
  critical: 0
  warning: 3
  info: 6
  total: 9
  necessity: 0
status: issues_found
---

# Phase 32: Code Review Report

**Reviewed:** 2026-12-14T20:08:00Z
**Depth:** standard
**Files Reviewed:** 14
**Status:** issues_found

## Summary

Scope: diff af438d10..f6c37191 over the 14 files above. Measured on HEAD f6c37191: `node --test` passes
check-skills.test.ts (121/121), leaf-read-text.test.ts (27/27), loop-text.test.ts (68/68),
shipped-contract.test.ts (45/45), routing-gate handoffs.test.ts (25/25) and context-edits.test.ts (10/10); the red
workspace `npm run check` is GREEN.

The routing-gate change is correct: slugs are lowercased before the `Set` dedupe, so `TDDUX-RED` and `Tddux-Red`
collapse to one name; the pass verdict still reads the full list; and the floor counts phrase occurrences, as the new
test shows with the merged sentence. The check-skills run-output rule handles case and line wrapping correctly:
the section is whitespace-folded and lowercased, and the rule is stored lowercase. A missing `## Doing the step`
section returns before the rule check, so the rule never reports a second problem for it.

No Critical findings. The three Warnings are guard gaps: a pin or test that misses a change it is meant to catch.
(1) The run-output rule leaves out the pipe, redirect and one-plain-command part of SPEC R9. (2) A shipped-contract
test, which VERIFICATION cites as the drift guard between two copies of the hard-coded-result definition, never reads
the second copy, and the two copies already differ. (3) Step 8's "Read no file" rule, the fix for 32-01 review F1,
has no pin. The recorded rulings (hand-back floor 2, the once-only limit keyed to the cycle's new test) are not
reopened here. Necessity was assessed per `necessity-review.md` scope; no necessity finding.

## Warnings

### WR-01: The run-output rule does not hold "one plain command -- no pipe, no redirect"

**File:** `tools/evals/check-skills.ts:65-66` (test: `tools/evals/check-skills.test.ts:203-209`)
**Issue:** SPEC R9 asks for whole run output with "no `head`, `tail`, `grep` or other filter, pipe or redirect".
`runOutputRule` starts at "no `head`, ...", so it leaves out the clause that bans pipes and redirects. That clause
reads "one plain command -- no pipe, no redirect, no chained `cd`", and all three shipped skills carry it
(tddux-green SKILL.md:62, tddux-red :84, tddux-refactor :69). A skill could delete it and check-skills would still
pass. The test 'the run-output rule wrapped across lines and in another case gives no problem' proves this: its
`wrapped` text starts at "No `head`" with no plain-command clause, and it expects `[]`. A redirect to a file that
the agent then reads in part is exactly the cut output the rule is meant to stop.
**Fix:** Start the rule at the part the three skills share, and update the fixture `runOutputText` and the
`wrapped` text to match:
```ts
export const runOutputRule =
  "one plain command -- no pipe, no redirect, no chained `cd`, no `head`, `tail`, `grep` or other filter, and never watch mode, which does not exit, so the runner's summary lines and first failure line reach you whole. when the tool output is still cut, run again with the runner's own quieter reporter, never a filter";
```

### WR-02: "defines a hard-coded result as tddux-red does" never reads tddux-red, and the two copies already differ

**File:** `tools/evals/shipped-contract.test.ts:175-182`
**Issue:** The test reads only `doneChecks` (green-done.md's section). It never opens tddux-red/SKILL.md, so it cannot
see the two definitions drift apart. 32-VERIFICATION.md (Info row for tddux-red 146-149) cites this test as the guard
that makes drift "fail the build". The drift is already there. green-done.md:33-36 says "would get **it** wrong" and
"A constant the **requirement** itself gives". tddux-red SKILL.md:146-149 says "would get wrong" and "A constant the
**request** itself gives". Each copy is pinned only to its own literal (loop-text.test.ts and this test), so an edit
to one copy plus its own pin passes.
**Fix:** Read both files and assert the shared core once, after folding whitespace and lowercasing. For example:
`['a further example of the requested behavior would get', 'itself gives, such as a base case or a behavior that is constant']`
must appear in both `doneChecks` and the folded tddux-red text. Either align the words (request vs requirement) or
keep only the shared fragments. Then correct the VERIFICATION claim or rename the test.

### WR-03: Step 8's "Read no file between the last run and the GREEN line" has no pin

**File:** `tools/evals/leaf-read-text.test.ts:37-48`; text at `plugins/tddux/skills/tddux-green/SKILL.md:239-240`
**Issue:** 32-01 review F1 moved the green-done.md Read to step 4 so that no Read comes between the last test run and
the GREEN line. The comment over the new test states that intent. The test only counts one wording, "open
`${CLAUDE_PLUGIN_ROOT}/references/green-done.md` with the Read tool". Step 8's actual rule, "Read no file between
the last run and the GREEN line: green-done.md is already open from step 4", is pinned nowhere (no match for
`Read\s+no\s+file` in tools/evals). A reword back to "re-read green-done.md, then run its checks" in step 8 passes
every test.
**Fix:** Add a loop-text or leaf-read-text pin:
```ts
['tddux-green', /Read\s+no\s+file\s+between\s+the\s+last\s+run\s+and\s+the\s+GREEN\s+line:\s+green-done\.md\s+is\s+already\s+open\s+from\s+step\s+4/g],
```

## Info

### IN-01: The hand-back floor counts any matching phrase, whatever its target and even when negated

**File:** `.claude/skills/tddux-red-workspace/tools/routing-gate/handoffs.ts:35-41,110`
**Issue:** `counted = slugsIn(phrases[kind], skillMd).length` counts every match. The comment says the floor holds
"tddux-green's two hand-backs to tddux-red". In fact one "hand back to tddux-red" plus one "hand back to
tddux-refactor" (an allowed edge), or a negated "never hand back to tddux-red", also meets floor 2. The loop-text pin
on "hand back to tddux-red, naming the new test ..." covers the expectation sentence today, so this is a wording
gap in the comment, not an open hole.
**Fix:** Either soften the comment ("counts hand-back phrases of any allowed target") or key the floor per target
(`{ "tddux-green": { "tddux-red": 2 } }`) and count `found.filter((slug) => slug === target)`.

### IN-02: The real-tree run-output test passes when a doing section is missing

**File:** `tools/evals/check-skills.test.ts:297-302`
**Issue:** The test keeps only problems that contain `runOutputRule`. `checkDoingSkill` returns before the rule check
when `## Doing the step` is absent (check-skills.ts:391-395), so a renamed heading gives an empty filtered list and
the test passes. The `node check-skills.ts` step in `npm run check` still catches it, so this matters only when the
test file runs on its own.
**Fix:** Also assert that no "no ## Doing the step section" or "missing" problem exists for the three doing skills,
or assert `lintSkills(repo).problems` is empty.

### IN-03: Two array entries on one line, the first made redundant by the second

**File:** `tools/evals/loop-text.test.ts:54-55`
**Issue:** Line 54 holds two `[name, pattern]` entries. A formatter would split them, which suggests the file was not
formatted. The short `/When\s+tddux-green\s+hands\s+back\s+an\s+expectation/g` pin is a prefix of the line-55
pattern. Both are "exactly once" pins, so the short one only adds "no second mention".
**Fix:** Put each entry on its own line. Keep the short pin only if the no-second-mention guard is intended, and say so
in a comment.

### IN-04: Whitespace folding is written four times

**File:** `tools/evals/shipped-contract.test.ts:21-23`, `tools/evals/loop-text.test.ts:112`, `tools/evals/check-skills.ts:114-116,362`
**Issue:** The new `fold` in shipped-contract, `foldSpace` in check-skills (which also trims), and the inline
`.replace(/\s+/g, ' ')` calls do the same thing. A later change to one (trim, NBSP handling) will not reach the
others.
**Fix:** Export one `fold` from `tools/evals/shipped-text.ts` and import it in the tests and check-skills.

### IN-05: The step-4 test overlaps the read-sentence pin and slices from the first "4. " in the file

**File:** `tools/evals/leaf-read-text.test.ts:21-24,39-48`
**Issue:** The case-insensitive `greenDoneRead` whole-file count of 1 repeats the case-sensitive `readSentences` entry
for the same sentence. `/^4\. [\s\S]*?(?=^5\. )/m` takes the first line in the file that starts with "4. ". A
numbered list added above the Decision procedure would make the test read the wrong block. It would fail loudly,
not pass falsely.
**Fix:** Slice from the `## Decision procedure` heading before matching `^4\. `, and drop the whole-file count or the
duplicate readSentences entry.

### IN-06: "quote ... in step 5 only" does not check step 5

**File:** `tools/evals/loop-text.test.ts:91-93`
**Issue:** The test counts `\bquote\b` across the whole tddux-red SKILL.md. If the sentence moved out of step 5 into
the loop paragraph, the test would still pass.
**Fix:** Count inside the step-5 slice too:
`/^5\. [\s\S]*?(?=^6\. )/m.exec(text)?.[0] ?? ''` must hold 1 and the whole file 1.

---

Markdown note (no finding): tddux-green SKILL.md:92-93 chains two colons in one sentence ("together with the new
test: each is a new test for this step: before the change, run each one alone"), which reads ambiguously. Splitting
it into two sentences would make it clearer. The prose has had two instruction reviews, so this note records it and
does not raise it as a finding.

_Reviewed: 2026-12-14T20:08:00Z_
_Reviewer: Claude (gsd-code-reviewer)_
_Depth: standard_

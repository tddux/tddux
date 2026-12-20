---
phase: 34-green-kinds-and-strategy
verified: 2026-12-15T09:19:00Z
status: passed
score: 6/6 must-haves verified
covered_files: [".claude/skills/tddux-red-workspace/tools/loop-table/loop-table.test.ts", ".claude/skills/tddux-red-workspace/tools/loop-table/loop-table.ts", ".claude/skills/tddux-refactor-workspace/tools/check-hygiene.ts", ".planning/phases/34-green-kinds-and-strategy/34-01-PLAN.md", ".planning/phases/34-green-kinds-and-strategy/34-01-SUMMARY.md", ".planning/phases/34-green-kinds-and-strategy/34-02-PLAN.md", ".planning/phases/34-green-kinds-and-strategy/34-02-SUMMARY.md", ".planning/phases/34-green-kinds-and-strategy/34-03-PLAN.md", ".planning/phases/34-green-kinds-and-strategy/34-03-SUMMARY.md", ".planning/phases/34-green-kinds-and-strategy/34-04-INSTRUCTION-REVIEW.md", ".planning/phases/34-green-kinds-and-strategy/34-04-PLAN.md", ".planning/phases/34-green-kinds-and-strategy/34-04-SUMMARY.md", ".planning/phases/34-green-kinds-and-strategy/34-ORACLE-REVIEW.md", "CHANGELOG.md", "README.md", "plugins/tddux/references/green-done.md", "plugins/tddux/skills/tddux-green/SKILL.md", "plugins/tddux/skills/tddux-green/references/kind-bounded-loop.md", "plugins/tddux/skills/tddux-green/references/kind-condition-edit.md", "plugins/tddux/skills/tddux-green/references/kind-data.md", "plugins/tddux/skills/tddux-green/references/kind-error-path.md", "plugins/tddux/skills/tddux-green/references/kind-fix-in-place.md", "plugins/tddux/skills/tddux-green/references/kind-mechanism.md", "plugins/tddux/skills/tddux-green/references/kind-no-green-to-choose.md", "plugins/tddux/skills/tddux-green/references/kind-outside-ruling.md", "plugins/tddux/skills/tddux-green/references/kind-reuse.md", "plugins/tddux/skills/tddux-green/references/kind-two-moves.md", "plugins/tddux/skills/tddux-green/references/kind-whole-first-green.md", "plugins/tddux/skills/tddux-green/references/kinds.md", "tools/evals/check-skills.test.ts", "tools/evals/check-skills.ts", "tools/evals/green-kinds.test.ts", "tools/evals/green-kinds.ts", "tools/evals/leaf-read-text.test.ts", "tools/evals/loop-text.test.ts", "tools/evals/shipped-contract.test.ts", "tools/evals/shipped-text.test.ts", "tools/evals/shipped-text.ts"]
covered_digest: "v4:sha256:4bf6168368c9285b1d47574f857b509484dcde8660dba50c479ae6294a7d54df"
behavior_unverified: 0
overrides_applied: 0
re_verification:
  previous_status: gaps_found
  previous_score: 4/6
  gaps_closed:
    - "The kinds contract pins (D-12, D-18) hold the shipped text and pass at HEAD"
    - "Each of the eleven kinds has one reference leaf ... and each leaf has passed oracle review (ROADMAP SC2)"
  gaps_remaining: []
  regressions: []
advisory:
  - finding: "The round-3 instruction-review fixes (a80c4685: two majors, R3-1 GREEN line naming every move and R3-2 compile errors kept out of the undo) were applied but no instruction-review round ran on that fix diff"
    category: other
    reason: "Review rounds elsewhere in the phase re-reviewed each fix diff; a80c4685 had only the oracle re-runs (tdd-by-example round 7, beck-blog round 6, both pass) and the pins (green-kinds 127/0). The required gsd-code-review gate next in the chain covers it."
    evidence_status: "none provided"
  - finding: "The branch is 10 commits ahead of origin, so CI's Evals check (whole suite, tsc, mutation row) has not run on ac5cf72b..823442cf"
    category: other
    reason: "Whole-suite runs are left to CI by Lars's ruling; the targeted runs here are green. Push and read the Evals check before the phase closes."
    evidence_status: "none provided"
---

# Phase 34: Green kinds and strategy Verification Report

**Phase Goal:** The green owner chooses its strategy by confidence and names the kind of green it makes, for each
green the Transformation Priority Premise has no transformation for.
**Verified:** 2026-12-15T09:19:00Z (10:19 local)
**Status:** passed
**Re-verification:** Yes -- after gap closure (previous run at f2e6d40b, gaps_found 4/6; this run at HEAD 823442cf)

Both gaps are closed at HEAD. The done-check pin follows check 4's split sentence (ac5cf72b) and
shipped-contract.test.ts passes 67/0. Every leaf's last commit comes before a passing oracle row on each of its
sources (table below), and the two-moves leaf, which changed three more times during gap closure, has passes on both
sources that name its final commit a80c4685.

## Goal Achievement

### Observable Truths

| # | Truth | Status | Evidence |
| --- | --- | --- | --- |
| 1 | SC1: Obvious Implementation when the code is known and quick, else Fake It, else Triangulate; an unexpected red under OI drops to Fake It; TPP ranks generalizations only | VERIFIED | SKILL.md step 3 (lines 239-253): the three strategies with their conditions; "Steps 4 to 7 rank only the listed candidates, so under Obvious Implementation the list ranks only generalizations"; after a red under OI, "Fake It's constant ... is the next candidate". Undo paragraph (line 72) opens kind-fix-in-place.md first for one plain wrong detail. Pinned by loop-text.test.ts 174/0. Agent behaviour in use is Phase 36's evals (EVAL-01). |
| 2 | SC2: each of the eleven kinds has one own-words leaf carrying its GREEN move name, and each leaf has passed oracle review | VERIFIED | kinds.md: eleven alphabetical rows (cue, move name, leaf link). Eleven kind-*.md leaves, 27-49 lines, each with When it applies / The move / The GREEN line / Nearest neighbor and its move name in the GREEN example. Own words: check-hygiene no-verbatim GREEN (211 files); no row flags a too-close draft. Oracle: every leaf's last commit precedes a passing row per source (see "Oracle pass per leaf"). green-kinds.test.ts 127/0 pins each cue equal to its kinds.md row and each move name. |
| 3 | SC3: a whole first green is exempt from the impasse hand-back, and a fix in place counts as the retry | VERIFIED | SKILL.md step 7 (lines 304-307) exempts a whole first green taken under OI and opens its leaf; kind-whole-first-green.md line 16 "exempt from step 7's impasse check". kind-fix-in-place.md line 14 "The fix is the retry of that change, not a new candidate". Loop table: check-loop-table CLI LOOP-TABLE GREEN, 149 states, no cycle; check-loop-table.test 32/0, loop-table.test 13/0. |
| 4 | SC4: no leaf ranks kinds against each other or puts a TPP label on a non-TPP green | VERIFIED | Read all eleven leaves and searched for ranking words: no leaf orders one kind above another; kind-reuse.md line 22 puts reuse before transformations, not before kinds; two moves' "lower-priority" sentence is about two transformations in one change. GREEN examples use a TPP name only where the move is a transformation: fix in place `variable -> assignment`, outside ruling `if -> while`, two moves `condition edit + statement -> statements`; every kind green names its kind (error path, condition edit, reuse, mechanism, data, whole first green, bounded loop). |
| 5 | SC5: tddux-green's SKILL.md holds the TPP procedure and the strategy, stays under 500 lines, kinds in references; a check fails past the limit | VERIFIED | SKILL.md 337 lines; kinds in references/kinds.md and eleven leaves. check-skills.ts fails at 500 lines; check-skills.test.ts 127/0; check-skills CLI "OK - 4 skills". |
| 6 | Plan truth (D-12, D-18): pins hold the strategy, the classification, each move name, the KIND-03 sentences and check 4's bound clause, and they pass | VERIFIED | Previous gap 1 closed by ac5cf72b: the pin now reads 'nor is the outcome the code takes when that bound is reached' (shipped-contract.test.ts line 63). shipped-contract 67/0, green-kinds 127/0, loop-text 174/0, leaf-read-text 29/0, shipped-text 18/0, identity 53/0, check-skills 127/0. |

**Score:** 6/6 truths verified (0 present, behavior-unverified)

### Oracle pass per leaf (gap 2)

Order taken from git: the commit that last changed the leaf against the commit that added the passing row
(git blame of 34-ORACLE-REVIEW.md). Commit times are local.

| Leaf | Last leaf commit | Source | Last passing row | Row commit | Current |
| --- | --- | --- | --- | --- | --- |
| kind-error-path.md | 7656a1fd 04:04 | clean-code / tdd-by-example | round 2 pass / round 2 pass | d9d194e3 04:07 | yes |
| kind-whole-first-green.md | a9eabeb9 08:14 (the D-22 fix round) | tdd-by-example / beck-blog | round 2 pass / round 1 pass | eb22cc02 08:24 | yes |
| kind-fix-in-place.md | 83380a8e 08:15 | tdd-by-example / beck-blog | round 2 pass (6f6757f3 08:26) / round 2 pass (b65a0a1b 10:03) | -- | yes; beck-blog's round-1 revise now closed by a pass, not a ruling |
| kind-no-green-to-choose.md | 83380a8e 08:15 | tdd-by-example | round 2 pass | 6f6757f3 08:26 | yes |
| kind-outside-ruling.md | 0884734e 08:10 | D-19 (no book) | no contradiction | 16c207d9 08:27 | yes |
| kind-condition-edit.md | cb79153a 08:43 | 99-bottles-2e-js | round 4 pass | dae571db 10:00 | yes |
| kind-reuse.md | 5bc6477b 09:24 | 99-bottles-2e-js | round 4 pass | b65a0a1b 10:03 | yes |
| kind-mechanism.md | f7fabe3a 09:48 | D-19 (no book) | round 2 no contradiction | dae571db 10:00 | yes |
| kind-data.md | f7fabe3a 09:48 | D-19 (no book) | round 2 no contradiction | dae571db 10:00 | yes |
| kind-bounded-loop.md | f7fabe3a 09:48 | D-19 (no book) | round 2 no contradiction | dae571db 10:00 | yes |
| kind-two-moves.md | a80c4685 10:10 | tdd-by-example / beck-blog | round 7 pass / round 6 pass, both naming a80c4685 | 823442cf 10:12 | yes |

No leaf file has uncommitted changes (git status at HEAD). Which bytes each oracle run read is inferred from commit
order and the rows' own commit references; the two-moves rows name their commit explicitly.

### Claude's rulings in 34-ORACLE-REVIEW.md (owed to Lars's review gate)

Each is recorded in its row with its evidence; none is the only basis for a pass except where noted.

- kind-two-moves.md beck-blog round 4 (blocked, ambiguity): the compiler-led one-at-a-time rule is only partly in
  the posts; Claude ruled it grounded in TDD by Example (round 5 matched that book's worked example). Beck-blog
  rounds 5 and 6 then passed, judging that rule for contradiction only per this ruling, so the beck-blog pass rests
  on it. Recorded and evidenced.
- D-19 round 2 for data and bounded loop: two tensions (a spec value repeated in data and test; the bound written
  before a test reaches it), ruled no change; the leaves already separate data from Fake It and name the
  outcome's test. Recorded and evidenced.
- Earlier rulings (error path clean-code round 1, two moves tdd-by-example rounds 1-2 and beck-blog round 1
  directive 3, outside ruling moved to D-19, no green's temporary defect, condition edit and reuse round 2) were
  each followed by a later passing row on the changed text. The two-moves "keep the kind at two" ruling (round 2)
  was superseded in round 4, when the count rule was dropped on the book's directive.
- The fix-in-place beck-blog round-1 ruling flagged by the previous verification is superseded by beck-blog round 2
  (pass, confidence 72).

### Required Artifacts

| Artifact | Expected | Status | Details |
| --- | --- | --- | --- |
| `plugins/tddux/skills/tddux-green/SKILL.md` | strategy in step 3, classification in step 4, KIND-03 exemption in step 7 | VERIFIED | 337 lines |
| `plugins/tddux/skills/tddux-green/references/kinds.md` | index of eleven kinds, alphabetical, no ranking | VERIFIED | 11 rows; two moves' cue now "two or more separate edits" with the too-big branch |
| `plugins/tddux/skills/tddux-green/references/kind-*.md` (11) | one own-words, oracle-passed leaf per kind | VERIFIED | see Oracle pass per leaf |
| `plugins/tddux/references/green-done.md` | move slot for kinds, move-plus-move form, check 4 bound clause | VERIFIED | pinned by shipped-contract and green-kinds |
| `tools/evals/check-skills.ts` + test | fails a SKILL.md at 500 lines | VERIFIED | 127/0 |
| `tools/evals/shipped-contract.test.ts` | done-check and leaf pins | VERIFIED | 67/0 (was 66/1) |
| `tools/evals/green-kinds.ts` + test | kinds contract | VERIFIED | 127/0 |
| loop-table.ts | KIND-03 comments on green edges, table GREEN | VERIFIED | 149 states GREEN |
| README.md, CHANGELOG.md | strategy and kinds in reader words | VERIFIED | unchanged since previous run; check-provenance OK (210 files) |

### Key Link Verification

| From | To | Via | Status | Details |
| --- | --- | --- | --- | --- |
| SKILL.md step 4 | references/kinds.md | Read tool once per reply | CONNECTED | line 257; leaf-read-text.test 29/0 |
| kinds.md rows | eleven leaves | Markdown links | CONNECTED | every row links an existing file |
| SKILL.md undo paragraph | kind-fix-in-place.md | Read tool before undo | CONNECTED | line 72 |
| SKILL.md step 7 | kind-whole-first-green.md | Read tool | CONNECTED | lines 305-306 |
| green-done.md GREEN line | kinds.md move names | `<move>` slot rule | CONNECTED | kind-two-moves.md line 38 points to the move-plus-move form |

### Data-Flow Trace (Level 4)

Not applicable: instruction text and repository checks, no rendered data.

### Behavioral Spot-Checks

| Behavior | Command | Result | Status |
| --- | --- | --- | --- |
| done-check pins (gap 1) | `node --test tools/evals/shipped-contract.test.ts` | 67 pass, 0 fail | PASS |
| kinds contract | `node --test green-kinds.test.ts` | 127/0 | PASS |
| strategy and KIND-03 sentences | `node --test loop-text.test.ts` | 174/0 | PASS |
| leaf reads | `node --test leaf-read-text.test.ts` | 29/0 | PASS |
| shipped text utilities | `node --test shipped-text.test.ts`, `identity.test.ts` | 18/0, 53/0 | PASS |
| 500-line rule | `node --test check-skills.test.ts`; `node check-skills.ts` | 127/0; OK - 4 skills | PASS |
| loop table | `node --test check-loop-table.test.ts`, `loop-table.test.ts`; `node check-loop-table.ts` | 32/0, 13/0; LOOP-TABLE GREEN 149 states | PASS |
| citations, provenance | `node check-citations.ts`, `node check-provenance.ts` | no citations / no planning notes in 210 files | PASS |
| hygiene | `node check-hygiene.ts`, `node --test check-hygiene.test.ts` | GREEN (ASCII 214, emails clean, no-verbatim 211); 19/0 | PASS |

Left to CI (not run here, per Lars, 2026-12-14: "You should delegate heavy work to CI while keeping targeted runs
local"): the tools/evals `check` script (whole suite plus tsc), Stryker, every eval, and
check-rgr-routing.evasions.test.ts. No TypeScript changed in this verification, so no tsc ran.

### Probe Execution

No probes declared; none run.

### Requirements Coverage

| Requirement | Source Plan | Description | Status | Evidence |
| --- | --- | --- | --- | --- |
| KIND-01 | 34-01, 34-02, 34-04 | strategy by confidence; unexpected red drops a step; TPP ranks generalizations | SATISFIED | truth 1 |
| KIND-02 | 34-01, 34-03, 34-04 | one own-words, oracle-reviewed leaf per kind with its move name | SATISFIED | truth 2; oracle pass per leaf |
| KIND-03 | 34-02, 34-03, 34-04 | whole first green exempt from impasse hand-back; fix in place is the retry | SATISFIED | truth 3 |

No orphaned requirements: REQUIREMENTS.md maps only KIND-01..03 to Phase 34.

### Anti-Patterns Found

| File | Line | Pattern | Severity | Impact |
| --- | --- | --- | --- | --- |
| -- | -- | -- | -- | none found |

No TBD, FIXME or XXX markers in plugins/tddux or the phase's test and contract files (the only `todo` hits are
the Vitest `it.todo` API in tddux-red's reference, not debt markers).

### Advisory (New Scope, Unevidenced)

| # | Finding | Category | Why Advisory |
| --- | --- | --- | --- |
| 1 | a80c4685's round-3 instruction-review fixes (two majors) had no instruction-review round of their own | other | new-scope, no deterministic evidence; the oracle re-runs passed on that text and gsd-code-review comes next |
| 2 | Branch 10 commits ahead of origin; CI has not run on the gap-closure commits | other | new-scope, no deterministic evidence; targeted runs are green, the whole suite is CI's |

### Notes

- SKILL.md step 4 (not a leaf) orders reuse before any other kind and stops on an unresolved two-kind tie, per D-20
  and D-21 (Claude's rulings); outside SC4's "no leaf" wording. Unchanged from the previous run.
- No instruction-like text in the review, summary or log files asked this verifier to act.
- Process incident in this run: one spot-check loop passed an empty path to `node --test` (a checker test file not
  found under tools/evals), which started a whole-directory test run in tools/evals. The verifier stopped it after
  about three minutes (taskkill on the node process tree). git status afterwards listed the same entries as at the
  start of the run. Its results were discarded; the loop-table tests then ran by explicit path.

### Human Verification Required

None.

### Gaps Summary

None. Gap 1 (stale done-check pin) is closed by ac5cf72b and a green single-file run. Gap 2 (leaves edited after
their oracle verdicts, and fix in place's beck-blog revise closed by a ruling) is closed: every leaf has a passing
row on each source committed after its last change, and fix in place's beck-blog revise is closed by a round-2 pass.

---

_Verified: 2026-12-15T09:19:00Z_
_Verifier: Claude (gsd-verifier)_

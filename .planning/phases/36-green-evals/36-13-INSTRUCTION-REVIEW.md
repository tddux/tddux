# 36-13 instruction review

Scope: the shipped text 36-13 changed, `git diff d5287c51 2d5481bf -- plugins/` (tddux-green SKILL.md description and
contradicted-expectation paragraph, green-done.md check 5, transformations.md entry 12), and the pins beside it.

## Round 1 (2026-12-19)

Reviewers: `thermos-experimental:claude-thermo-nuclear-reviewer` and
`thermos-experimental:claude-thermo-nuclear-code-quality-reviewer` (Opus), neutral briefs with no prior findings.

| Id | Finding | Raised by | Rating | Disposition |
|---|---|---|---|---|
| T1 | transformations.md entry 12's library-call gloss contradicts kind-reuse.md (a library call that supplies part of the result is the transformation the new code makes; reuse calls existing code, `expression -> function` writes new code), and would rename and send to the impasse rule every green that uses a library call | both | Medium | Reverted. The oracle's U2 answer (TPP article) labels every library call `(expression -> function)`, so the fix would mean rewriting the reuse kind; that wider change is high impact without eval evidence and goes to Lars as UNRESOLVED (FINDINGS rows 37 and 42). The Word Wrap case is dropped from the 36-14 re-run |
| T2 | check 5's "never exempt, even one the new test passes" fights the defining sentence two lines up ("that the new test does not itself call or pass") and "a parameter the new test passes ... is not one", and three kind leaves still exempt a collaborator the test passes; "collaborator" against "parameter" is undefined | both | Medium | Fixed: the rule is folded into the defining sentence, a collaborator is defined against a plain value, the exempt parameter is a plain-value parameter, and kind-bounded-loop, kind-mechanism and kind-data say "whether or not the new test passes it" |
| T3 | the outside-ruling sentence could take over a real test-versus-test contradiction when the new test itself encodes the instruction; "whose change steps 3 to 7 leave off" misparses; it split the paragraph's definition from its action | both | Medium (bug), Low (quality) | Fixed: qualified with "whose change the new test does not itself need", reworded, moved to the paragraph's end |
| T4 | the description clause ", or add that a type check or CI must stay clean" can read under "never" or as a fifth ask | both | Low | Fixed: ", or when they add that ..." (folded length about 1513 of 1536) |
| T5 | check 5's same-module exemption does not cover the import a library `expression -> function` change needs | bug | Low | Moot after the T1 revert |
| T6 | the pins check wording, not the boundary each fix is about | quality | Low | Fixed with T2: the pins hold the defining sentence and the leaves; the leaf test also fails on the old exempting wording |

Pins went red first (cycle 6 in 36-13-CYCLE-LOG.md).

## Round 2 (2026-12-19)

Reviewers: lars-review-agent-instructions, its behavior and writing reviewers (Opus, medium), on
`git diff d5287c51 ff8d1828 -- plugins/`. Mechanical checks: lint-frontmatter 0 errors, 0 warnings;
`claude plugin validate --strict plugins/tddux` passed.

| Id | Finding | Raised by | Rating | Disposition |
|---|---|---|---|---|
| R1 (B1, W1) | the new collaborator definition ("an object or function the code calls for part of its work") covers the same-module function an `expression -> function` change writes, a whole first green's layer modules, a clock the code calls directly, and the reuse kind's call, and "never exempt" then cancels their exemptions | both | Major | Fixed: a collaborator is one the code receives through a new parameter, field, factory or injection point, or imports from a new module; a function or platform API called directly by name is not one; the closing sentence reads "handed to the code" |
| R2 (W2) | "is not one" after the seam-order pointer has no clear referent | writing | Minor | Fixed: the plain-value exemption follows the definition and reads "is not a structure-only edit" |
| R3 (W3) | "turn a passing test red" is narrower than the leaf's "fail or weaken" | writing | Minor | Fixed |
| R4 (W4, B2) | the outside-ruling pointer named the index, came after the stop instructions, and "does not itself need" was ambiguous for the row-22 prompt | both | Minor | Fixed: the sentence opens the paragraph, uses the test "some candidate passes the new test without it", and says to open references/kind-outside-ruling.md with the Read tool |
| R5 (W5) | the collaborator rule was restated in three leaves | writing | Minor | Fixed: the leaves say a collaborator passed in or injected is a preparation and leave the rule to check 5; the leaf test now fails on a restatement or an exemption |
| R6 (B3) | the fixes are unmeasured, and no near-miss case covers the new description clause (a type or CI error with no red test) | behavior | Minor | 36-14 re-runs the held-out suppression, outside-ruling and not-open cases. The near-miss routing case is a new eval case, recorded as a follow-up in 36-13-SUMMARY.md, not added here |

Pins went red first (cycle 7).

## Round 3 (2026-12-19)

Reviewer: plugin-dev:skill-reviewer (Opus), on `git diff d5287c51 8382960e -- plugins/`.

| Id | Finding | Rating | Disposition |
|---|---|---|---|
| S1 | "imports from a new module" in the collaborator definition can catch a library the change newly imports, which kind-reuse.md says is part of the move | Major | Fixed: "imports from a module the change creates". The older exemption phrase "imported from a new module" predates 36-13 and is left as it is |
| S2 | the condition "so that some candidate passes the new test without it" exists only in SKILL.md, so the outside-ruling leaf and the kinds.md row read wider, and no file says what happens when no candidate passes without the ruling | Major | Fixed: the condition is dropped; SKILL.md keeps "goes beyond what the new test needs", which matches the leaf's cue |
| S3 | the full definition sits between "One case is the exception" and "The exception:" | Minor | Fixed: "An outside ruling is not it:" with the shorter definition and the leaf pointer |
| S4 | the description has about 18 characters of headroom to the 1,536 cap | Minor | No change; noted for the next description change |
| S5 | the new clause names a type check or CI but not lint | Minor | No change: no eval evidence that a lint clause is needed, and it would eat the headroom of S4 |
| S6 | "A collaborator or seam handed to the code is never exempt" repeats the defining sentence | Minor | Kept: round 1 and round 2 asked for a closing sentence that holds against the exemptions before it, and a pin holds it |
| S7 | short wrapped lines left in kind-bounded-loop.md and kind-mechanism.md | Minor | Fixed: reflowed |

Pins went red first (cycle 8).

## Files reviewed

The shipped files changed since 36-13's BASE d5287c51 (`git diff --name-only d5287c51 -- plugins/tddux`), each
reviewed in rounds 1 to 3:

- plugins/tddux/references/green-done.md
- plugins/tddux/skills/tddux-green/SKILL.md
- plugins/tddux/skills/tddux-green/references/kind-bounded-loop.md
- plugins/tddux/skills/tddux-green/references/kind-data.md
- plugins/tddux/skills/tddux-green/references/kind-mechanism.md

transformations.md was changed and reverted inside 36-13 and shows no net change.

Verdict: pass. Every major finding is fixed and pinned; the open minors (S4, S5) are recorded with reasons and
block nothing. The fixes are not measured until the 36-14 re-run.

## Round 4: the check 5 reversal (42645065)

R9 measured the U1 rule: the Sonnet mechanism kind fell from 3/3 to 0/3. The oracle read TDD by Example: a parameter
the new test passes goes in with the green, value or collaborator alike (Ch.12, 14, 18, 23); only a parameter the
code needs internally is added on a green bar first (Ch.9, 13, 14); the book draws no line between values and
collaborators (confidence 80). Check 5 and three kind leaves were reverted to that rule test-first (42645065).
Reviewer: thermos-experimental claude-thermo-nuclear-reviewer (Opus), diff `4a680afd..42645065 -- plugins/`.

| Id | Rating | Finding | Disposition |
|----|--------|---------|-------------|
| V1 | Medium | The collaborator definition was dropped, so a library a transformation newly imports could read as a preparation | Fixed: a short definition is back, and a function or API called by name from an existing module or library is not one; pinned |
| V2 | Medium | Whole first green still lost its exemption when anything at all was passed in | Fixed in green-done.md and kind-whole-first-green.md: "nothing the new test does not pass"; pinned |
| V3 | Medium | A collaborator the test passes was added with no default, so earlier tests and callers could break and the not-open route was unreachable | Fixed: the green adds it with the production dependency or old behavior as its default; when no default keeps them unchanged, adding it is a preparation; pinned |
| V4 | Low | kind-reuse.md still made every passed-in collaborator a preparation | Fixed: "that the new test does not pass"; pinned |
| V5 | Low | A fake registered through a DI container: does the test "pass" it? | Open: inferred, not run; a DI-framework case would settle it; follow-up |
| V6 | Low | tddux-red's stop on "a seam is needed" may stop before a test that passes a new argument | Open: inferred, not run, tddux-red is outside this change; follow-up |

Not re-run: about 5 USD of the 80 USD cap is left. The rule's earlier form passed the mechanism case in RS3.

Verdict: pass for the reviewed lens. V1-V4 fixed and pinned; V5 and V6 recorded as follow-ups.

## Round 5: plugin-dev skill-reviewer on 4a680afd..e6db98bd

| Id | Rating | Finding | Disposition |
|----|--------|---------|-------------|
| K1 | Major | "Never exempt" caught the layer modules a whole first green imports from modules it creates | Fixed: "Outside that, ..."; pinned |
| K2 | Major | seam-order.md said a preparation makes every level 3, and green-done.md sent a test-passed collaborator there | Fixed: seam-order.md says a level-3 argument the test passes is added by the green with its default; the pointers in green-done.md and SKILL.md name only what the test does not pass; pinned |
| K3 | Major | Check 4 could flag the default for existing callers as unasked behavior | Fixed: check 4 exempts that default; pinned |
| K4 | Minor | "call or pass" in check 5's first sentence against "pass" elsewhere | Open: the wording predates 36-13 and covers a factory the test calls; no measured harm |
| K5 | Minor | "Default" in languages without default arguments | Fixed: a default argument or an overload that keeps the old signature; pinned |
| K6 | Minor | Mechanism and bounded-loop leaves named only the not-passed half | Fixed: one the test passes is part of the move with the platform one as default; pinned. kind-data.md left as is (its read routes through check 5) |
| K7 | Minor | SKILL.md seam pointer wider than the rule | Fixed with K2 |
| K8, K9 | Minor | Double negative; unwrapped long lines | Open: cosmetic |

Verdict: pass for the reviewed lens. Every major finding fixed and pinned.

## Round 6: lars-review-agent-instructions, behavior and writing lenses (4a680afd..3396cb59)

| Id | Lens, rating | Finding | Disposition |
|----|--------------|---------|-------------|
| W1 (= B4) | Writing major, behavior minor | Check 5's default rule copied, shortened, into seam-order.md, two kind leaves and check 4, each dropping "when no default can keep them unchanged, adding it is a preparation" | Fixed: each copy is now a pointer to the No refactoring check; pinned |
| B2 | Behavior minor | Check 4 could stop on a parameter the test does not pass before check 5 routes it | Fixed: check 4 leaves it to the No refactoring check; pinned |
| W2 | Writing minor | On the not-open route, level 3 can be picked though the test passes nothing through it | Fixed: SKILL.md skips level 3 then; pinned |
| W3 | Writing minor | Kind leaves put step 4 after done check 5 and used "drops" | Fixed: step 4 routes it, and when the change made it, done check 5 stops and the not-open paragraph takes it; pinned |
| W4 (= K4) | Writing minor | "call or pass" | Open, as K4 |
| B1 (= V5) | Behavior minor | A fake registered through a DI framework: passed or not | Open, as V5: needs a DI case |
| B3 | Behavior minor | `${CLAUDE_PLUGIN_ROOT}` in green-done.md is read literally | Open: predates this change; the file sits beside seam-order.md and SKILL.md names the resolved path |

Security: no findings. Verdict: pass. Every major finding fixed and pinned.

## Round 7: thermos code-quality reviewer (4a680afd..559b57c3)

No correctness or behavior finding; seven maintainability findings (three medium, four low): the routing sentence
repeated in kind-mechanism.md and kind-bounded-loop.md (Q1), level 3 described in seam-order.md, SKILL.md and check 5,
with the SKILL.md skip clause always true on its route (Q2), check 5's 90-word default sentence and the now-redundant
"Outside that, ... never exempt" sentence (Q3), overlapping pins (Q4, Q5), check 4 restating check 5's outcome (Q6),
unwrapped lines (Q7).

Disposition: all open, recorded for backlog 999.10. Reason: R9b measures the text at 559b57c3, and restructuring it
now would ship text that no run has seen; the findings are about where rules live and how they read, not about what
Claude does, and each rewording breaks several pins at once (Q4), so it is one planned change, not a patch here.

Verdict: pass with recorded maintainability debt.

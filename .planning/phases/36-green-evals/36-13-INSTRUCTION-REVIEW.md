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

Pins went red first (cycle 7). Round 3 (plugin-dev:skill-reviewer) follows.

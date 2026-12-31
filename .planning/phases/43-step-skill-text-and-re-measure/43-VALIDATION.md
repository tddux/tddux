---
phase: "43"
slug: "step-skill-text-and-re-measure"
# status lifecycle: draft (seeded by plan-phase) -> validated (set by validate-phase section 6)
status: draft
nyquist_compliant: false
wave_0_complete: false
created: "2026-12-31"
---

# Phase 43 -- Validation Strategy

> Per-phase validation contract for feedback sampling during execution. Seeded from 43-RESEARCH.md, section
> "Validation Architecture".

---

## Test Infrastructure

| Property | Value |
|----------|-------|
| **Framework** | `node:test` with `@muirjs/madrox-node-test` tables |
| **Config file** | `tools/evals/package.json`, `tools/evals/tsconfig.json`; a new test file is added to the `check` script by name |
| **Quick run command** | `node --test tools/evals/loop-text.test.ts tools/evals/green-kinds.test.ts tools/evals/leaf-read-text.test.ts tools/evals/shipped-contract.test.ts` |
| **Checkers** | `node tools/evals/check-skills.ts`, `node .claude/skills/tddux-red-workspace/tools/check-rgr-routing.ts`, `node .claude/skills/tddux-refactor-workspace/tools/check-hygiene.ts` |
| **Full suite command** | the `check` script of each tool folder, in CI after a push |

---

## Sampling Rate

- **After every task commit:** the quick command, the checkers and the test files changed
- **After every plan wave:** CI green on the pushed commit
- **Before the paid run:** CI green on the exact plugin commit, and a dry run with stand-ins
- **Max feedback latency:** 60 seconds for the quick command

---

## Per-Requirement Verification Map

`/gsd-validate-phase` confirms the tasks.

| Requirement | Behavior | Test Type | Check | File Exists | Status |
|-------------|----------|-----------|-------|-------------|--------|
| SKL-01 | the procedure ends within 13,500 characters of the title | unit | new test | no -- W0 | pending |
| SKL-01 | the green skill has its own section order | unit | `check-skills.test.ts` | change | pending |
| SKL-01 | step 4 keeps today's outcomes, apart from D-26 | review | second reader against 43-RESEARCH.md, Q2 | n/a | pending |
| SKL-01 | `kinds.md` has two tables | unit | `green-kinds.test.ts` | change | pending |
| SKL-01 | every named paragraph has a heading | unit | new test over the shipped Markdown | no -- W0 | pending |
| SKL-02 | each rule has one home | unit | holder tests as in `shipped-contract.test.ts` | no -- W0 | pending |
| SKL-02 | the undo list matches the guard | unit | new test against the guard's table | no -- W0 | pending |
| SKL-02 | no capitals as emphasis | unit | allow-list per skill body | no -- W0 | pending |
| SKL-02 | routing keeps its outcomes | gate | the routing gate of the red workspace | change | pending |
| SKL-03 | Q1 to Q7 each fixed or declined with a reason | record | a table in the plan summary | n/a | pending |
| SKL-04 | the coach heading names the classification | unit | `green-kinds.test.ts` | change | pending |
| SKL-05 | the measured cost and the decision are recorded | record | the findings of the paid run | n/a | pending |
| MEAS-01 | a plain `run` after an aggregate buys nothing | unit | `eval.test.ts` | no -- W0 | pending |
| MEAS-01 | the release rows read against release-37 | eval | `eval.ts aggregate` with record rows | paid | pending |

---

## Wave 0 Requirements

- [ ] The new tests marked W0 above, each seen red before the text or code that makes it pass

---

## Manual-Only Verifications

| Behavior | Requirement | Why Manual |
|----------|-------------|------------|
| The ordered list of step 4 means what the old sentences meant | SKL-01 | A check reads words, not meaning |
| How often a session opened the shared run rules | SKL-02 | Read from the transcripts of the paid run |

---

## Validation Sign-Off

- [ ] Every task has an automated check or a Wave 0 dependency
- [ ] No three tasks in a row without an automated check
- [ ] Wave 0 covers every missing test
- [ ] No watch-mode flags
- [ ] Feedback latency under 60 seconds
- [ ] `nyquist_compliant: true` set in the frontmatter

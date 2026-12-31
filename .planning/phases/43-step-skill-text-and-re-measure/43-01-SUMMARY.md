---
phase: 43-step-skill-text-and-re-measure
plan: 01
subsystem: skill-text
tags: [skills, references, run-rules, git-undo-guard, text-pins]
status: complete

requires:
  - phase: 40-git-undo-guard
    provides: the table of refused forms in plugins/tddux/hooks/git-undo-rules.ts
provides:
  - plugins/tddux/references/run-rules.md, the one home of the run, install and undo rules
  - the RED, GREEN and REFACTOR lines for a step whose every test command was refused
  - undoSubcommands, exported by git-undo-rules.ts
affects: [43-02, 43-03, 43-04, 43-05, 43-08, 43-10]

actuals:
  tasks: 3
  # Counted at 750c2e63, before the three commits of the second reading of Task 3. The count of the range below. It holds four merges and commits of other plans; six commits that change code or shipped
  # text are this plan's, listed under "Task commits".
  commits: 21
plan_head_before: 0971677ed6167763632b500c1142b242c7221698
plan_head_after: 750c2e6378046fef53a41f8dff0d7d72c74459c9

tech-stack:
  added: []
  patterns:
    - "A rule that every step follows stands in a plugin-wide reference; each skill keeps the opening sentence and the limit sentence"
    - "A documented list is compared with the code that enforces it, in both directions"

key-files:
  created:
    - plugins/tddux/references/run-rules.md
  modified:
    - plugins/tddux/skills/tddux-red/SKILL.md
    - plugins/tddux/skills/tddux-green/SKILL.md
    - plugins/tddux/skills/tddux-refactor/SKILL.md
    - plugins/tddux/skills/tddux-green/references/kind-reuse.md
    - plugins/tddux/references/green-done.md
    - plugins/tddux/hooks/git-undo-rules.ts
    - README.md
    - tools/evals/check-skills.ts
    - tools/evals/check-skills.fixtures.ts
    - tools/evals/check-skills.test.ts
    - tools/evals/shipped-contract.test.ts
    - tools/evals/loop-text.test.ts
    - tools/evals/guard-docs.test.ts
    - tools/evals/shipped-text.ts
    - tools/evals/green-kinds.test.ts
    - tools/evals/post-session.ts
    - tools/evals/post-session.test.ts
    - .claude/skills/tddux-refactor-workspace/tools/check-hygiene.ts
    - .claude/skills/tddux-refactor-workspace/tools/check-hygiene.test.ts

key-decisions:
  - "A command refused only for its form is run once more in a form run-rules.md allows; any other refusal covers the run in every form"
  - "run-rules.md defines once when the tests did not run; every other place refers to it"
  - "The opening sentence is the same in all three skills, so one test holds it"

requirements-completed: []

coverage:
  - id: D1
    description: "The run and install rules stand in run-rules.md alone, and each step skill opens it before its first run"
    requirement: "SKL-02"
    verification:
      - kind: unit
        ref: "tools/evals/shipped-contract.test.ts#%s lives only in run-rules.md, once"
        status: pass
      - kind: unit
        ref: "tools/evals/shipped-contract.test.ts#the step skill %s opens run-rules.md with the Read tool once, before \"%s\""
        status: pass
      - kind: unit
        ref: "tools/evals/shipped-contract.test.ts#the step skill $skill holds the limit sentence once: $sentence"
        status: pass
    human_judgment: false
  - id: D2
    description: "The documented undo forms equal the subcommands the guard refuses"
    requirement: "SKL-02"
    verification:
      - kind: unit
        ref: "tools/evals/guard-docs.test.ts#the undo section of run-rules.md names every git subcommand the guard refuses, and no other"
        status: pass
      - kind: unit
        ref: "tools/evals/guard-docs.test.ts#the guard refuses the undo form git ${words.join(' ')} of run-rules.md"
        status: pass
    human_judgment: false
  - id: D3
    description: "A step whose test command is refused has its words, and its RED, GREEN or REFACTOR line gives the reason"
    verification:
      - kind: unit
        ref: "tools/evals/shipped-contract.test.ts#green-done.md gives the GREEN line of a step whose every test command was refused, and the deviation clause may follow it"
        status: pass
      - kind: unit
        ref: "tools/evals/shipped-contract.test.ts#$skill shows its report line of a refused test command and says when it holds"
        status: pass
    human_judgment: true
    rationale: "The reviewers of Task 3 read the first wording as leave to get around a refusal; no session has run with the fixed text"
---

# Phase 43 Plan 01: One home for the run rules Summary

**The rules on finding, limiting and running the project's tests, on installs and on undoing stand once, in
`run-rules.md`, which all three step skills open; a refused test command now has its own words and its own report line.**

All three tasks are done. The record of the four instruction reviews stands under "Instruction reviews".

## Accomplishments

- `plugins/tddux/references/run-rules.md` is the one home of the run, install and undo rules. Each step skill opens it
  with the Read tool before its first run and keeps one sentence with the limits that protect the user.
- Two rules that stood in one skill now hold for every step (D-27): how to run a runner that prints no passed count,
  and stopping when the edits to undo have left the conversation.
- The undo section names the eight subcommands the guard refuses; the skills named four. A test compares the list with
  the guard's table in both directions.
- A command refused only for its form (chained, piped, or not yet allowed by a rule) is run once more, with the same
  tool, in a form the file allows. A refusal by a person, a deny rule, a hook or an automatic check, or for an unclear
  reason, covers the run in every form. This follows D-31 and replaces the first wording, which let a step try every
  form.
- `run-rules.md` says once when the tests did not run, for both reasons: no shell tool, or a refusal that left no test
  run after the last edit. The step keeps its edit, and its RED, GREEN or REFACTOR line gives the reason. The type
  check, formatter and lint still run when only the tests were refused. The `(test command refused)` GREEN line came with item 19 of the AFK log, the other two with
  item 23. Lars: "Item 14, 18, 22, 23: OK", to the recommendation "yes, the same words in all three lines, in plan 43-01".

## Task commits

| Task | Commit | Subject |
|---|---|---|
| 1 | 847c0b0d | feat(43-01): give the run rules one home that each step skill opens |
| 2, steps 1 to 5 | 7ed55c0e | feat(43-01): name every undo through git that the guard refuses |
| 2, step 6 | ee1cd0ef | feat(43-01): say what a step does when its test command is refused |
| 2, item 23 | 993ead2d | feat(43-01): give the RED and REFACTOR lines the refused test command too |
| 3, fixes of the findings | ec5a86bc | fix(43-01): let a refusal end the run, not only the refused form |
| 3, fixes of the findings | 750c2e63 | test(43-01): pin each run rule once and check the undo options |
| 3, main session | 46653a96 | fix(43-01): count a refused run of the new test as not run |
| 3, second reading | 2042269f | fix(43-01): say how far a refusal reaches |
| 3, second reading | 355443b6 | fix(43-01): close three gaps between the rules on a refusal |

## Sizes

| File | Lines before | Lines after | Characters before | Characters after |
|---|---:|---:|---:|---:|
| tddux-red/SKILL.md | 413 | 395 | 32365 | 30775 |
| tddux-green/SKILL.md | 466 | 440 | 39172 | 36847 |
| tddux-refactor/SKILL.md | 371 | 355 | 28969 | 27175 |
| run-rules.md | - | 75 | - | 5336 |

## Red lines

Each was seen before the change that turned it green.

| Test | Red line |
|---|---|
| `<phrase> lives only in run-rules.md`, 9 phrases that stood in all three skills | `actual: [ 'plugins/tddux/skills/tddux-green/SKILL.md', 'plugins/tddux/skills/tddux-red/SKILL.md', 'plugins/tddux/skills/tddux-refactor/SKILL.md' ]`, `expected: [ 'plugins/tddux/references/run-rules.md' ]` |
| the same, 3 phrases that stood in tddux-green alone | `actual: [ 'plugins/tddux/skills/tddux-green/SKILL.md' ]` |
| the same, 3 phrases with new wording | `actual: []` |
| `the step skill <skill> opens run-rules.md ...` and `... holds the limit sentence once`, three rows each | `0 !== 1` |
| `a run-rules.md without the run-output rule gives one problem`, and the one that allows a pipe | actual `plugins/tddux/skills/tddux-red/SKILL.md: ## Doing the step lacks "one plain command ..."`, and the same for the other two skills; expected `plugins/tddux/references/run-rules.md: lacks "one plain command ..."` |
| `a tree without run-rules.md gives one problem`, `a doing section that does not name run-rules.md gives one problem` | red in the same run, with the old `lacks` problem lines |
| the undo section against the guard, before the export | `"message": "Invalid input: expected array, received undefined"` at `undoSubcommands` |
| the same, before the section | `actual: []`, `expected: [ 'checkout', 'checkout-index', 'clean', 'read-tree', 'reset', 'restore', 'stash', 'switch' ]` |
| `undo by reversing the step's own edits with the editing tools lives only in run-rules.md` | `actual: []` |
| `when the edits to reverse are no longer in the conversation, ... lives only in run-rules.md` | `actual: [ 'plugins/tddux/skills/tddux-red/SKILL.md' ]` |
| the three phrases on a refused command in run-rules.md | `actual: []`, `expected: [ 'plugins/tddux/references/run-rules.md' ]` |
| the refused case among the done checks, and the GREEN line of a refused step | `actual: []`, `expected: [ 'plugins/tddux/references/green-done.md' ]` |
| `tddux-green keeps the loop sentence` on when the GREEN line is written | `0 !== 1` |
| item 23: the two phrases in run-rules.md on what every step does when all forms are refused, and where each line stands | `actual: []`, `expected: [ 'plugins/tddux/references/run-rules.md' ]` |
| item 23: `each step gives the report line of a refused test command in one place` | `actual: [ 'plugins/tddux/references/green-done.md' ]`, expected that file and the SKILL.md of tddux-red and tddux-refactor |
| item 23: `tddux-red shows its report line of a refused test command and says when it holds` | `the examples lack: RED: applyDiscount should take ten percent off a total -- fails: not run (test command refused); expected an AssertionError on the returned total` |
| item 23: the same for tddux-refactor | `the examples lack: REFACTOR: Extract Function -- tests not run (test command refused)` |
| item 23: `tddux-red keeps the loop sentence` on when each step writes its line | `0 !== 1` |
| review fixes: 10 phrases that must live only in run-rules.md (when to open it, installs and downloads, the retry, the refusal that covers every form, the refused check, when the tests did not run, the edit it keeps, some runs refused, any other git command, the edits not reversed) | `actual: []`, `expected: [ 'plugins/tddux/references/run-rules.md' ]` |
| review fixes: `the step skill <skill> holds the limit sentence once`, the sentence on plain commands and the one on no shell tool, three skills each | `0 !== 1` |
| review fixes: 2 done-check phrases in green-done.md on tests that did not run | `actual: []` |
| review fixes: the condition of the refused form in tddux-red, tddux-refactor and green-done.md | `the condition is missing` |
| review fixes: `loop-text` sentences on the PIN line, the test brought back, the stop lists of tddux-green and tddux-refactor, when tddux-green runs its checks, when a step writes its line, and the two reordered sentences of run-rules.md | `0 !== 1` |
| review fixes: `kind-reuse.md` ends at "beyond the green step." | `0 !== 1` |
| Q2: only the no-shell example removed while the refused line stays, for RED and for REFACTOR | `actual: []`, expected `... shows no no-shell RED: line (one that says "(no shell tool)")`, and the same for REFACTOR |
| Q4: a SKILL.md that names `git clean`, `git switch` or `git read-tree` | `actual: []`; for `git checkout-index` the problem named `git checkout` |

Removing the run-output clause from the fixture skills also turned most other tests of `check-skills.test.ts` red until
the check read the reference.

`test-after`: these passed on their first run. Each was seen red on a seeded wrong change, which was put back with Edit.

| Test | Seeded change | Red line |
|---|---|---|
| `a lint of tddux-coach alone does not read run-rules.md` | the check runs for every selection | `actual: [ 'plugins/tddux/references/run-rules.md: missing' ]` |
| green-done.md names run-rules.md as its sibling | the old words "tddux-green's run paragraph" | `The expression evaluated to a falsy value` |
| `Undo as run-rules.md says` in tddux-red | the sentence replaced by "Undo by hand." | `0 !== 1` |
| `lastGreenCount` on the refused form | a pattern that also matches the refused form | `+ NaN`, `- null` |
| `kindGreenPattern` on the refused form | a pattern that excludes it | `false !== true` |
| item 23: the condition for the refused form in tddux-red and tddux-refactor, the second assertion of its test | "refused a test command" instead of "every form of the test command that run-rules.md allows" | `the condition is missing`, twice |
| Q4: `the guard refuses the undo form git <form> of run-rules.md` | `git reset --hard` or `--soft` instead of `--merge` | `the guard refuses the undo form git reset --soft of run-rules.md`: `The expression evaluated to a falsy value` |
| Q3: each run rule that had two pins, before the second pin went | one wrong word in each of 8 places in run-rules.md | the `runRulePhrases` row and the second pin failed on all 8 |

For Q3 a throwaway script in the scratchpad wrote the wrong words into run-rules.md and put the file back; no other edit
of this plan was made by a script.

The harness needed no change for item 23: `undos.ts` reads a RED or REFACTOR line by its start, and `check-skills.ts`
grades every line that says "not run" alike. It grades the two new example lines, 11 in all: the RED one passes the
red-line graders, and the REFACTOR one fails the refactor-line graders, as its no-shell form does by design.

## Pins that changed

| Pin | Rule it holds | Where it reads now |
|---|---|---|
| `loop-text` `testCommandSentences`, 6 sentences in 3 skills | where the command is found, which one wins, its allowed form | gone; held by the full sentences in `runRulePhrases` (run-rules.md), which now also counts each once |
| `loop-text` "each found where the test command is found" | the checks are found as the test command is | tddux-green, now pointing to run-rules.md |
| `loop-text` "A check whose tool only a build tool or wrapper provides" | such a check is not run | tddux-green, without its first clause |
| `loop-text` "Nothing is installed to run a check" | no install for a check | tddux-green, the only step that runs checks |
| `loop-text` order: contradiction exception before the git and install bans | the exception follows the two-candidate rule; the bans are stated | tddux-green: the bans come before the first run, the exception after the two-candidate rule |
| `loop-text` order: open check, ended by the git ban | the not-open paragraph follows the exception | tddux-green, without the ban as its last anchor, since that paragraph is gone |
| `loop-text` order: project checks, ended by the install ban | the checks come after the test runs and before the undo paragraph | tddux-green, without the ban as its last anchor |
| `loop-text` "Never undo through git" in tddux-red | the undo ban | gone; held by the limit sentence rows for all three skills. `Undo as run-rules.md says` holds the pointer |
| `loop-text` "stop and report instead of reconstructing them" in tddux-red | stop when the edits have left the conversation | gone; held by the row in `runRulePhrases`. tddux-red keeps the pin on what the stop sentence names |
| `shipped-contract` "Never install a dependency", 3 skills | the install ban in each skill | gone; held by the limit sentence rows |
| `shipped-contract` review rule "beyond what the project's own build tool or wrapper fetches", tddux-green | pinned dependencies are no install | gone; held by the limit sentence rows |
| `shipped-contract` review rule "running the tests runs the project's own code", 3 rows | the limits guard against a slip only | gone; held by the row in `runRulePhrases` (run-rules.md) |
| `shipped-contract` review rules on the verbose flag, 2 rows | a runner without a passed count | gone; held by two rows in `runRulePhrases` (run-rules.md) |
| `shipped-contract` sibling named without the plugin variable | a reference is read without substitution | green-done.md and run-rules.md |
| `green-kinds` `kind-reuse.md`, "says of installs" | reuse installs nothing | the same leaf, without a pointer |
| `check-skills` run-output rule in each doing section | the runner's output stays whole | gone; held by a row in `runRulePhrases` (run-rules.md). `check-skills` still wants the file and each doing section to name it |
| `check-skills` no-shell line, any line that says "not run" | each step shows its no-shell line | the line that says `(no shell tool)` |
| `check-skills` ban on five git subcommands in a step skill | no undo form stands outside run-rules.md | the same files; the list is the guard's own table plus `revert` |
| `guard-docs` undo section, subcommands only | the documented forms are the refused ones | the subcommands, and each form with its option asked of the guard |
| `check-skills.test.ts` "outside the doing section" | the clause stands in the right section of a skill | gone: that rule no longer exists, since no skill holds the clause |
| `check-hygiene` `scopeCounts` | no shipped file drops out of the scan | 215 and 212 |
| `check-hygiene.test.ts` every plugin-wide reference removed | an emptied references folder fails the scan floor | removes run-rules.md as well; 7 and 5 files fewer |

## Deviations from Plan

1. **`tddux-green/SKILL.md` is 26 lines shorter, not at least 35.** The moved text was about 36 lines, and the opening
   sentence, the limit sentence, the entry in the reference list and the review fixes take some of them back. The rest
   of the shortfall could come only from rewrapping paragraphs this plan does not touch, which was not done. The criterion is not met.
2. **Two files outside `files_modified` or the task's list.** `tools/evals/check-skills.fixtures.ts` holds the fixture
   tree that the plan asks to give a run-rules file. `tools/evals/green-kinds.test.ts` is in the plan's frontmatter but
   not in Task 1's list; the pin on `kind-reuse.md` line 18 stands there.
3. **`tddux-refactor` has no reference list.** Its references stand under headings of their own, so run-rules.md got
   the heading `## Run rules` at the end.
4. **The bans in parentheses went in Task 2.** At the commit of Task 1, tddux-green and tddux-refactor still held their
   four git subcommands, so no commit loses them.
5. **`leaf-read-text.test.ts` did not change.** None of its pins reads a moved sentence.
6. **The clause "never a form that can download it" stays in tddux-green's checks paragraph.** It speaks of lint and
   the formatter run as an installed binary, which only that step does.
7. **Item 23 changed neither README.md, `plugins/tddux/README.md` nor tddux-coach.** None of them gives the
   `(no shell tool)` form of the RED or the REFACTOR line.

## Verification at 750c2e63

| Command | Exit |
|---|---:|
| Task 1: `node --test` on shipped-contract, loop-text, leaf-read-text, green-kinds and check-skills (726 tests) | 0 |
| Task 2: `node --test` on guard-docs, shipped-contract, loop-text, leaf-read-text, green-kinds and post-session (637 tests) | 0 |
| `node --test` on step-skills, undos and check-hygiene (115 tests) | 0 |
| `git grep -lF 'pnpm dlx'` gives run-rules.md alone | 0 |
| `git grep -lF 'read-tree'` gives run-rules.md alone | 0 |
| `node tools/evals/check-skills.ts`, `check-hygiene.ts` (215 and 212 files), `check-rgr-routing.ts` | 0 |
| the refused form in green-done.md and README.md, `node tools/evals/check-names.ts` | 0 |
| `npm --prefix tools/evals run check:guards` (810 tests) | 0 |
| `tsc -p tools/evals/tsconfig.json` | 0 |

The whole `check` scripts, Stryker and evals were not run; CI runs the first after the push.

## Instruction reviews

Run on the merged change at 8f3b1827, each asked whether the refusal text can be read as leave to get around a refusal.
The two thermos reviewers and the skill reviewer had seen no earlier finding. The fixed text was then read again by a
fresh behavior reviewer of `lars-review-agent-instructions`, who walked it through seven sessions and accepted it at
2042269f; its last three notes are fixed in 355443b6. Claude ran the reviews and decided what to fix.

| Reviewer | Verdict | Findings |
|---|---|---|
| lars-review-agent-instructions | accepted | 18 findings: 18 fixed, 0 declined |
| plugin-dev:skill-reviewer | accepted | 8 findings: 8 fixed, 0 declined |
| claude-thermo-nuclear-reviewer | accepted | 7 findings: 6 fixed, 1 declined |
| claude-thermo-nuclear-code-quality-reviewer | accepted | 9 findings: 9 fixed, 0 declined |

Ids: B and W are the behavior and writing lens of `lars-review-agent-instructions`, R and N its second reading, S the
skill reviewer, T the thermos reviewer, Q the thermos quality reviewer. Findings with one cause share a row.

| Finding | Outcome | Commit or reason |
|---|---|---|
| B1, T1, S1: the refusal paragraph lets a denied run go on in another spelling | fixed | ec5a86bc; one retry for a refused form stays, as Lars accepted in D-31, where S1 wanted none |
| B2, W4, T2, S2, Q1: a session without a shell never opens the rule written for it | fixed | ec5a86bc |
| B3, S4: nothing to keep when the refusal comes before the edit | fixed | ec5a86bc |
| B4, T6, S6: the undo list reads as complete | fixed | ec5a86bc |
| B5: the stop no longer names the edits not reversed | fixed | ec5a86bc |
| W1, T3, S5: do the checks run when the tests were refused | fixed | ec5a86bc; they run, as the only evidence left, where S5 wanted them skipped |
| W2: no rule for a refused check | fixed | ec5a86bc |
| W3: "another form" cannot be worked out | fixed | ec5a86bc; by allowing one retry, and only for a refused form |
| W5, S8: two statements of when to open the file | fixed | ec5a86bc |
| T4: some runs refused, others not | fixed | ec5a86bc, 46653a96 |
| T5: PIN lines and set-aside tests without a run | fixed | ec5a86bc |
| T7: the verbose-flag rule now binds all three steps | declined | D-27 merges to the fuller rule on purpose |
| S3: the plain-command rule is lost when the file is not opened | fixed | ec5a86bc |
| S7: the compaction stop is missing from two stop lists | fixed | ec5a86bc |
| Q2: the check for the no-shell example line could not fail | fixed | 750c2e63 |
| Q3: seven rules pinned twice | fixed | 750c2e63 |
| Q4: the undo test compares names, not options | fixed | 750c2e63 |
| Q5: the `npx` rule and its exception stand apart | fixed | ec5a86bc; only the exception moved, the paragraph keeps its form |
| Q6: "the tests did not run" has no name | fixed | ec5a86bc |
| Q7, Q8, Q9: a green-only clause, a narrower install ban, a pointer to nothing | fixed | ec5a86bc |
| R1: no legal GREEN line when only the new test could run | fixed | 2042269f |
| R2: how far a refusal reaches | fixed | 2042269f; a person's refusal covers every test run, Claude's choice |
| R3: the two refusal rules overlap | fixed | 2042269f; "no rule allows that form yet" stays, as Lars accepted in D-31 |
| R4: the GREEN timing waits for a refused check | fixed | 2042269f |
| R5: does a refactor step go on without its tests | fixed | 2042269f |
| N1, N2, N3: refusal of the form by a person, runs never made, the ending of a sweep | fixed | 355443b6 |

At 355443b6: 747 tests in guard-docs, shipped-contract, loop-text, leaf-read-text, green-kinds and check-skills pass,
and `check-skills.ts` and `check-hygiene.ts` exit 0. Sizes there: red 395 lines, green 440, refactor 356, run-rules.md 79.

## Open

- The graders under `evals/` that say a refused test command is not a missing shell describe the text before this plan.
- `actuals.tokens` is left out, since the tokens of this run were not measured on the scale of the estimate.
- CHANGELOG.md has no entry for this change; no task of this plan asks for one.

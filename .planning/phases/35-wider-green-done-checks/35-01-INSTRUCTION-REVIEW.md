# 35-01 instruction review

Diff: 1fdfbd67..fdd5dc92, plugins/tddux/skills/tddux-green/SKILL.md and plugins/tddux/references/green-done.md.
Reviewers run at most two at a time (Lars's two-agent cap).

## Round 1, reviewer 1: thermos-experimental:claude-thermo-nuclear-reviewer (opus, medium, neutral brief)

No blocker or high finding; no path writes a GREEN line while a run that ran has a failing test.

| Id | Rating | Where | Finding | Disposition |
|----|--------|-------|---------|-------------|
| M1 | medium | SKILL.md:80-85; green-done.md:17-19 | The fix-in-place route is not tied to the wider runs: after a wider-run red it is unclear whether to undo or fix in place, and after a fix in place only that run reruns, so check 1 has no module run from after the last edit | accept: after a fix in place, every run runs again from the module runs on |
| L1 | low | SKILL.md:81-83 | "run that test alone again" assumes one failing test; with several, the verdict rule is missing | accept the short form: each failing test alone; any still red decides |
| L2 | low | SKILL.md:68-69 | "When it passes" has no referent when there is no importer run | accept: "When the importer run passes, or there is none" |
| L3 | low | SKILL.md:83-87 | "Green, the change broke it" leads into a sentence that undoes the change again | accept: say it is already undone |
| L4 | low | green-done.md:39-40 | Done check 4 still names only the module runs | accept: "the runs after the change" |
| L5 | low | green-done.md:17-19 | The widest-run count assumes the fast suite holds the module runs | accept: add module-run tests the fast suite leaves out |
| L6 | low | SKILL.md:67-68 | "module runs together" misreads as one phrase | accept: move "together" |

## Round 1, reviewer 2: thermos-experimental:claude-thermo-nuclear-code-quality-reviewer (opus, medium)

Not approved yet; nothing blocks the merge.

| Id | Rating | Where | Finding | Disposition |
|----|--------|-------|---------|-------------|
| Q1 | medium | SKILL.md:80-85 | Wider-run undo comes before the fix-in-place sentence, so that route is unreachable for a wider-run red, and "Green, the change broke it" has no action | accept, merged with M1 and L3: fix in place is for module-run reds only (R3 says a wider-run red undoes and tries the next candidate); "Green" says the change is already undone and takes the next-candidate route |
| Q2 | medium | SKILL.md:57-75 | The run paragraph is a wall covering ten topics; R4 lands in the same section | accept: start a new paragraph at "When every test in those module runs passes, widen the run." |
| Q3 | medium | loop-text.test.ts:345-372 | A seventh and eighth copy of the anchor-order assertion | accept: one `assertInOrder` in shipped-text.ts, used by the two new tests and the existing copies in loop-text.test.ts and leaf-read-text.test.ts |
| Q4 | low | green-done.md:17-21 | Check 1 states "each test once" twice | accept: drop ", with no test file counted twice", pins kept or replaced at the same count |
| Q5 | low | green-done.md:39-40 | Check 4 names only the module runs | duplicate of L4 |
| Q6 | low | SKILL.md:67-68 | "together" far from its verb | duplicate of L6 |

## Round 1, reviewer 3: plugin-dev:skill-reviewer

Rating "Needs Improvement", nothing critical; SKILL.md 350 lines.

| Id | Rating | Where | Finding | Disposition |
|----|--------|-------|---------|-------------|
| F1 | major | SKILL.md:66-69 | The importer run takes slow tests the project keeps apart, which can block every cycle on a machine without their services | accept, same as oracle D1 |
| F2 | minor | SKILL.md:68-69 | "When it passes" with no importer run | duplicate of L2 |
| F3 | minor | green-done.md:17-21 | (a) the fast suite may leave out a module-run test; (b) runs sharing a test file force a hand count | (a) duplicate of L5; (b) accept: runs that share a test file run together as one command and that summary is read |
| F4 | minor | SKILL.md:80-86 | Fix in place and the wider runs | duplicate of M1, settled as in Q1 |
| F5 | minor | SKILL.md:81-87 | Several failing tests; double undo | duplicate of L1 and L3 |
| F6 | minor | SKILL.md:69-71 | In a workspace the fast suite can mean the whole workspace's tests | accept: the fast suite is the test command of the project or package that holds the changed module; the importer run still reaches other packages |
| F7 | minor | SKILL.md:57-75 | Overloaded run paragraph | duplicate of Q2 |
| F8 | note | SKILL.md:74 | The skip sentence does not reach tddux-red's closing summary | no change: acceptable under the spec |

## Round 1, reviewers 4 and 5: lars-review-agent-instructions (behavior and writing lenses, opus, medium, neutral briefs)

Mechanical checks: lint-frontmatter "0 errors, 0 warnings in 1 file"; `claude plugin validate --strict
plugins/tddux` passed. Behavior: 1 major, 3 minor, no security finding. Writing: 1 major, 5 minor.

| Id | Lens | Rating | Where | Finding | Disposition |
|----|------|--------|-------|---------|-------------|
| B1 / W1 | both | major | SKILL.md:80-83 | Rerunning a wider-run failure alone, with the change undone, compares two settings at once; a test that fails only with the others is blamed on the change | accept, replaces L1: undo the change and run the same command again (the importer run, or the fast suite); spec R3 says "run that test again" and the shipped text added "alone" |
| B2 / W4 | both | minor | SKILL.md:80-86; kind-fix-in-place.md | Undo first leaves the fix-in-place route unreachable for a wider-run red | accept, and it changes the Q1 disposition: the fix-in-place leaf covers any run after the change, so its check comes before the wider-run undo; after a fix in place every run runs again from the module runs on (M1) |
| B3 | behavior | minor | SKILL.md:77-83 | A wider test still red after the undo skips the leftover-edits check the module runs get | accept: compare and reverse remaining edits first, then the already-red stop |
| B4 / W2 | both | minor | SKILL.md:68-69 | "When it passes" with no importer run | duplicate of L2 |
| W3 | writing | minor | green-done.md:18-19 | The fast suite may not hold every module-run and importer test file | duplicate of L5 |
| W5 | writing | minor | SKILL.md:67-68 | "together" | duplicate of L6 |
| W6 | writing | minor | green-done.md:17-19 | "No test file counted twice" against "never counted by hand"; "the widest of them" against a sum | accept with F3(b) and Q4: runs that share a test file run together as one command; wording made consistent |

## Fix-round scope (all accepted findings)

Oracle D1 (with F1); oracle D2 by Lars's ruling (option c: timestamp commands around a fast suite whose runner
prints no duration line); M1 with B2, W4 and the corrected Q1; B1/W1 (replaces L1); B3; L2; L3; L4; L5 with W3;
L6; Q2; Q3; Q4 with F3(b) and W6; F6. After the fix round: its own review, and the oracle re-run on SKILL.md.

# 35-01 instruction review

## Fix round 3 review (round 4): thermos-experimental:claude-thermo-nuclear-reviewer on a6caa34c..2d1d089b

No blocker, high or medium. No path to a GREEN line with a failing or unseen test; no path for a fix in place to
pass a test red before the change; no pin weaker. Oracle round 4: pass, with the same wording note as R4-1.

| Id | Rating | Where | Finding | Disposition |
|----|--------|-------|---------|-------------|
| R4-1 | low | SKILL.md:89-91 | "before you undo it" and "once the rerun below is green" give opposite orders for the wider runs; "instead" points at the undo, not the next candidate | fixed by Claude in the main checkout, test-first: the pin in loop-text.test.ts `firstGreenAndFixSentences` changed first (red: tests 193, fail 1), then the sentence: "open references/kind-fix-in-place.md with the Read tool: in the module runs, before you undo the change; in the importer run or the fast suite, after the undo, once the rerun below is green. It says when to fix that detail in place once instead of the next candidate." (green: 193/193). The long line at the end of the undo paragraph re-wrapped, no word changed. |
| R4-2 | low, unconfirmed | SKILL.md:80-81 | Three separate timestamp calls can count the model's thinking time between calls | no change: within Lars's D2 ruling, errs toward skipping with a sentence, and a red suite is never skipped; Phase 36 evals can measure the drift |

Review rounds on 35-01 end here: round 4's findings are low and cosmetic.

## Fix round 2 review (round 3): thermos-experimental:claude-thermo-nuclear-reviewer on bc0c8731..1b489bf4

No pin weaker; the moved rule is pinned in the leaf. 1 high, 1 medium, 2 low. All accepted.

| Id | Rating | Where | Finding | Disposition |
|----|--------|-------|---------|-------------|
| R3-1 | high | SKILL.md:76-80; kind-fix-in-place.md; green-done.md check 1 | A fast suite that took a minute or more and was red in this step is skipped on the rerun after a fix in place or the next candidate, so a GREEN line follows with the red test never seen passing | accept: a fast suite with a red run in this step is never skipped; after a fix in place or the next candidate it runs again whatever its last run took |
| R3-2 | medium | kind-fix-in-place.md "When it applies" | In the importer run or the fast suite, the fix in place comes before the undo-and-rerun that tells a broken test from one already red, so production code can be changed to pass an old red | accept: in those runs, undo and run the same command first; only when that run is green (the change broke the test) redo the change with that one detail fixed; replaces the R2-F2 line-pointing test |
| R3-3 | low | SKILL.md:79-80 | "back to back" can be read as one chained command | accept: three separate commands, one right after another, with no other command between them |
| R3-4 | low | SKILL.md:80 | an over-long line | accept: re-wrap |

## Fix round 3 scope

R3-1, R3-2, R3-3, R3-4. Then oracle round 4 on SKILL.md with the leaf (cost line and integrity change) and a review of this round's diff.

## Fix round 3 result

Commit 8f9951ab. Pins and their red runs: 35-01-CYCLE-LOG.md, "Fix round 3", cycles H1 to H4.

- R3-1: fixed. Right after the cheap rule: "A fast suite with a red run in this step is never skipped: after a fix in
  place or the next candidate, it runs again whatever its last run took." Lars's D2 sentence is unchanged.
- R3-2: fixed. The leaf: "In the importer run or the fast suite, undo the change and run the same command first, as
  the undo paragraph says for those runs; only when that run is green, so the change broke the test, redo the change
  with that one detail fixed." The line-pointing sentence is gone. SKILL.md's pointer now opens the leaf "before you
  undo it (in the importer run or the fast suite, once the rerun below is green)", so it agrees with the new order.
- R3-3: fixed. "Run the time command, the fast suite and the second time command as three separate commands, one
  right after another, with no other command between them."
- R3-4: fixed. The fast-suite paragraph is rewrapped to the file's usual width; the undo-paragraph lines the R3-2
  pointer edit lengthened are rewrapped too, words unchanged.

## Fix round review (round 2): thermos-experimental:claude-thermo-nuclear-reviewer on bd09057d..3fed4e31

No path to a GREEN line with a failing test; `assertInOrder` asserts what the copies did; no pin weaker.

| Id | Rating | Where | Finding | Disposition |
|----|--------|-------|---------|-------------|
| R2-F1 | medium | kind-fix-in-place.md:9-17 vs SKILL.md:86-90 | The leaf still says "the run that follows the change", "run the same tests again", and a second red goes straight to the next candidate | accept: the leaf takes the rule (any run after the change; after the fix, every run again from the module runs on; a second red in the importer run or fast suite goes through the undo and rerun first); SKILL.md keeps only the pointer, as the pin "leaves the fix-in-place procedure to its leaf" asks |
| R2-F2 | low | SKILL.md:86-90 | Fix in place can be applied to an importer or fast-suite test that was already red | accept: in those runs, only when the failure points at a line the change added or changed |
| R2-F3 | medium | green-done.md:17-20 | Count with a per-package fast suite and a mixed importer run | resolved by reverting F6 (oracle round 2, D3): the fast suite is the project's test command again, so it holds every importer file |
| R2-F4 | low | SKILL.md:77-79 | The timestamp gap includes turn time between calls | accept as wording inside Lars's D2 ruling: run the three commands back to back with nothing between them |
| R2-F5 | low | SKILL.md:93-97 | "go on to the next candidate" after the second candidate | accept: "go on as the next sentences say, with no second undo (after the second candidate, that means stop)" |

## Fix round 2 scope

Revert F6 (oracle D3); R2-F1; R2-F2; R2-F4; R2-F5. Then the oracle's round 3 on SKILL.md and a review of this round's diff.

## Fix round 2 result

Commit 0fa8d161. Pins and their red runs: 35-01-CYCLE-LOG.md, "Fix round 2", cycles G1 to G6.

- Oracle D3 (reverts F6): fixed. The fast suite is again the project's test command without the tests the project
  keeps apart as slow; "The importer run reaches test files in other packages too." is its own sentence.
- R2-F1: fixed. kind-fix-in-place.md says it applies in any run after the change, that after the fix every run after
  the change is made again from the module runs on, and that a second red in the importer run or the fast suite goes
  through the undo paragraph's rerun before any next candidate; SKILL.md keeps only the pointer, and the "after such a
  fix" clause is gone from it (guarded at zero).
- R2-F2: fixed. The leaf: in the importer run or the fast suite, it applies only when the failure points at a line the
  change added or changed.
- R2-F3: resolved by the D3 revert, as its disposition says; no edit of its own.
- R2-F4: fixed. "Run the time command, the fast suite and the second time command back to back, with nothing between
  them."
- R2-F5: fixed. "go on as the next sentences say, with no second undo (after the second candidate, that means stop)."

Status: fixed (fix round 1, commits ba1719f6 and 20bdc726; fix round 2, commit 0fa8d161; fix round 3 applied, commit
8f9951ab); the oracle's round 4 on SKILL.md with the leaf and a review of fix round 3's diff are still to run.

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

## Fix round result

Commits ba1719f6 (Q3) and 20bdc726 (the rest). Pins and their red runs: 35-01-CYCLE-LOG.md, "Fix round (instruction
review)", cycles F1 to F11.

- Oracle D1 (F1): fixed. The importer run leaves out the tests the project itself keeps apart as slow.
- Oracle D2: fixed per Lars's ruling. With no duration line, the step runs one plain command that prints the time
  right before the fast suite and one right after it (`date +%s`, `Get-Date`); the cheap-by-default clause is gone.
- M1 with B2, W4 and the corrected Q1: fixed. The fix-in-place sentence now comes before the wider-run sentences,
  applies to any run after the change, and says that after such a fix every run after the change is made again
  from the module runs on. kind-fix-in-place.md is unchanged; it already says "in the run that follows the change".
- B1/W1 (replaces L1): fixed. A wider-run failure is undone and the same command runs again.
- B3: fixed. Still red after the undo: compare the code with your edits, reverse what remains, run it again, and
  only then take the already-red stop.
- L2 (F2, B4/W2): fixed. "When the importer run passes, or there is none".
- L3 (F5): fixed. "Green, the change broke it and is already undone: go on to the next candidate as the next
  sentence says, with no second undo."
- L4 (Q5): fixed. Done check 4 reads "that no test in the runs after the change takes".
- L5 with W3 (F3(a)): fixed. Done check 1 adds the count of each module run or importer run whose test files the
  fast suite leaves out.
- L6 (Q6, W5): fixed. "run together every test file that imports one, ...".
- Q2 (F7): fixed. "When every test in those module runs passes, widen the run." opens its own paragraph.
- Q3: fixed. `assertInOrder` in tools/evals/shipped-text.ts, with its own test; the seven order tests in
  loop-text.test.ts and the one in leaf-read-text.test.ts call it and assert the same anchors as before.
- Q4 with F3(b) and W6: fixed. ", with no test file counted twice" and "from the widest of them" are gone; runs
  that share a test file run together as one command and that one summary is read; "never counted by hand" is now
  its own sentence. The two reworded pins were replaced and one pin was added.
- F6: fixed. The fast suite is the test command of the project or package that holds the changed module; the
  importer run still reaches test files in other packages.
- F8: no change, per the disposition.

Checks after the round: loop-text.test.ts 192/192, shipped-contract.test.ts 69/69, leaf-read-text.test.ts 29/29,
green-kinds.test.ts 135/135, shipped-text.test.ts 21/21; check-skills, check-provenance, check-citations, hygiene,
loop-table and routing gate at their base results; tsc on tools/evals exits 0; ASCII scan of plugins/tddux clean.

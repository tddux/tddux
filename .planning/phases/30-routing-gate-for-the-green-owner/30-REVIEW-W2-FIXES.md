# Phase 30 wave 2 review fixes

Fixes for four review findings in the repository check tools, on branch gsd/v0.1.2 from c287ead6. Cycles are logged
in 30-REVIEW-W2-CYCLE-LOG.md. Nothing under plugins/tddux/ changed; no floor value changed; no check was loosened.

## Commits

| Finding | Commit | Kind |
|---------|--------|------|
| 1. Duplicate edge rules | 94e4e62b refactor(routing-gate): make the edge kind the parameter of the handoff rule | refactor on green |
| 2. Markup before the slug | e1b55b90 fix(routing-gate): read a handoff slug inside code or emphasis markup | red-green, plus evasion M11d |
| 3. Wrong noun in skillListFindings | d0081cc0 fix(evals): let the caller name the folders in skill-list findings | red-green |
| 4. Exemption parameter | a3e19a2f refactor(evals): take the skill-list exemptions as any iterable of names | refactor on green |

## What changed

1. handoffs.ts holds one `phrases` record and one `floors` record keyed by `EdgeKind`, one `wording` record (verb,
   noun, rule text), one `detail` formatter and one `handoffRows(kind, context)`; `forwardHandoffs` and `handBacks`
   call it. `SkillName` names `(typeof skillNames)[number]` once and `targetsOf` returns it. `handoffFloor` and
   `handbackFloor` stay exported with the same numbers. Row labels and header lines are byte-identical; the forward
   detail now reads `allowed only [..]` / `allowed none` (three pins in handoffs.test.ts updated).
2. Both phrase regexes take optional backticks or asterisks before the slug; markup after the slug already ends the
   `[a-z]+` slug. New evasion M11d (tracker closed) writes "When stuck, hand back to `tddux-refactor`." after
   tddux-red's step 6 in the copied SKILL.md and expects the `hand-back -- tddux-red` FAIL row. With the hand-back
   regex temporarily reverted, `--only M11d` printed "EVASIONS RED -- 1 problem(s)", so the entry depends on the fix.
3. `skillListFindings` takes a `noun` argument: "skill folder" from check-hygiene, "step-skill folder" from
   check-skills and the gate's skill-list row. Hygiene test pins now say "skill folder".
4. `skillListFindings` takes `exempt: Iterable<string>` and builds the Set itself. Callers pass
   `stepSkillExemptions.keys()`, `[]`, and the gate's existing `exempt` array.

## Running notes

- The first commit of finding 1 picked up a stale `msg1.txt` of the same name in the shared scratchpad, so it carried
  another commit's message. It held only this fix's two files and was not pushed; reworded with
  `git commit --amend -F` to 94e4e62b. Later message files use unique names.
- `.planning/AFK-LOG-v0.2.0.md` appeared modified in the working tree during the run; not touched or committed here.

## Results on the final tree (measured)

- `node .claude/skills/tddux-red-workspace/tools/check-rgr-routing.ts`: exit 0, 219 rows, 0 FAIL rows,
  "SUMMARY: RGR-ROUTING GREEN".
- `node .claude/skills/tddux-red-workspace/tools/check-rgr-routing.evasions.ts`: exit 0,
  "[CAUGHT  ] M11d (closed) -- hand-back -- tddux-red",
  "SUMMARY: EVASIONS GREEN -- 41 CAUGHT, 0 OPEN, 7 unclosable CEILING, 0 unexplained".
- `node --test` over routing-gate/*.test.ts, check-rgr-routing.test.ts, check-rgr-routing.evasions.test.ts,
  workspace-layout.test.ts, evasions/attack-entries.test.ts, tools/evals/step-skills.test.ts,
  tools/evals/check-skills.test.ts, tddux-refactor-workspace/tools/check-hygiene.test.ts: tests 395, pass 395, fail 0.
- `node tools/evals/check-skills.ts`: exit 0, "check-skills: OK - 4 skills, 9 example lines, 6 grader definitions".
- `node .claude/skills/tddux-refactor-workspace/tools/check-hygiene.ts`: exit 0, "SUMMARY: hygiene GREEN".
- `tsc -p tools/evals/tsconfig.json`: exit 0. `tsc -p .claude/skills/tddux-red-workspace/tsconfig.tools.json`: exit 0.
- `git diff --quiet c287ead6 -- plugins/tddux`: exit 0.

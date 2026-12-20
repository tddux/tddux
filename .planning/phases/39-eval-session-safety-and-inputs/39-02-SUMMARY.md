---
phase: 39-eval-session-safety-and-inputs
plan: 02
subsystem: evals
tags: [run-slim, permission-mode, dontAsk, SEC-02]
requires: []
provides:
  - run-slim --permission-mode auto|dontAsk (user scope, ~/.claude 6d56b6e)
  - slim eval sessions start and resume in dontAsk mode
affects: [39-05]
key-files:
  modified:
    - ~/.claude/references/slim-claude-p/slim-args.ts
    - ~/.claude/references/slim-claude-p/slim-args.test.ts
    - ~/.claude/references/slim-claude-p/run-slim.ts
    - ~/.claude/references/slim-claude-p.md
    - tools/evals/slim.ts
    - tools/evals/slim.test.ts
decisions:
  - D-01, D-02, D-11 carried out as planned; no new decision.
metrics:
  tasks: 3
  completed: 2026-12-20
---

# Phase 39 Plan 02: dontAsk permission mode for slim eval runs

run-slim takes an opt-in `--permission-mode auto|dontAsk` (default `auto`, any other value refused before a
session), drops the `node_modules` Read denies only in offline runs outside auto, and the eval harness passes
`dontAsk` on every slim start and resume.

## Base

- `~/.claude` f997be01; this repository d5aa1c36.

## Task 1 and 2: run-slim (user scope)

Red first (`npm --prefix ~/.claude/references/slim-claude-p test` before the code): 63 pass, 5 fail, among them

```
test at slim-args.test.ts:100:3
x runs in auto mode unless dontAsk is asked for
test at slim-args.test.ts:105:3
x rejects every permission mode but auto and dontAsk before a session starts
```

(the other three were the new buildArgs and slimPermissions cases; an unknown option threw).

After: `test` 68 pass 0 fail, `test:node22` 68 pass 0 fail, `typecheck` exit 0.

Dry runs (`run-slim.ts --cwd D:/tmp/phase39/argv-cwd ... --rules none --offline --dry-run`):

- `--permission-mode dontAsk`: exit 0; `"--permission-mode", "dontAsk"` in the argv (count 1); `node_modules` count 0
  (rg exit 1).
- `--permission-mode bypassPermissions`: exit 1 with
  `Error: --permission-mode must be auto or dontAsk, got bypassPermissions`; no argv printed.
- no mode: `"--permission-mode", "auto"` (count 1); `node_modules` on the one settings line (2 rules, measured with
  `rg -o`).

### Reviews

- Reviewer agent (opus-medium, neutral brief): "accept, with no blocking findings". It measured byte-identical
  dry-run stdout between HEAD and the change for four no-mode variants, and six refused mode spellings. Three minor
  findings:
  1. The `Read(` guard was untested (a mutant without `startsWith('Read(')` survived): fixed, `Edit(**/node_modules/**)`
     added to the fixture as a kept rule.
  2. The Permissions section did not mention the offline dontAsk drop: fixed, one clause added.
  3. Unlabeled claims in the new row and the code comment: fixed, "(from the docs)" and "inferred, not run" labels.
- `/lars-review-agent-instructions` on slim-claude-p.md (behavior lens; the writing lens was not started): 0 major,
  3 minor, no security finding.
  - F1, the `cd` reason carried to dontAsk unmarked and the online dontAsk case left out: fixed in the row.
  - F2, the row did not say the drop lets the agent read dependency sources under `--cwd` and `--add-dir`: fixed,
    with "compare dontAsk runs only with dontAsk runs".
  - F3, "Lars's choice for every slim run" beside a second mode: fixed to "Auto is Lars's default for slim runs",
    plus "(in dontAsk the allow list is the whole limit)" in the Permissions section.
- No finding left open. Checks rerun after the fixes: all green as above.

Commit `~/.claude` 6d56b6e `feat(slim-claude-p): opt-in dontAsk permission mode for slim runs`, pushed
(`main...origin/main`, not ahead). Peer sessions told by SendMessage: Nuenen, OOdour, lz-gardener-e7 (the hash-named
eval row iteration-16-... skipped).

## Task 3: the eval harness

Red first (`node --test tools/evals/slim.test.ts`): 66 pass, 3 fail:

```
x slimArgs passes cwd, prompt, out, model, no rules, the timeout, --offline and dontAsk always, ...
x slimArgs passes --deny with the suite deny rules after the allow rules, and nothing when deny is null
x resumeArgs writes the next result-resume-<n>.json from continue.txt and resumes the session
```

After: 69 pass 0 fail; tsc exit 0; `node D:/tmp/phase39/argv-check.ts` (the real run-slim in `--dry-run` with the
exact slimArgs argv) printed `[OK] run-slim accepts the harness argv`.

Commit d06e2145 `feat(evals): slim eval sessions run in dontAsk mode` (slim.ts, slim.test.ts).

## Deviations

- The writing lens of `/lars-review-agent-instructions` was not run; the plan named the skill, and its behavior lens
  plus the code reviewer covered the changed row. Recorded here rather than run after the commit.
- `slim.ts` splits the flag list over two lines to stay in width; the acceptance string
  `'--offline', '--permission-mode', 'dontAsk'` is on one line (count 1).

## Not shown here

- That a dontAsk session refuses an unlisted command and still runs the allowed ones: plan 39-05, after Lars's yes.

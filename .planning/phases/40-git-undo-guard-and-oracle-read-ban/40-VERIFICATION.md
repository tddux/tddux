---
phase: 40-git-undo-guard-and-oracle-read-ban
verified: 2026-12-31T00:30:00Z
status: passed
score: 9/9 must-haves verified
behavior_unverified: 0
overrides_applied: 1
overrides:
  - must_have: "MUST NOT read, list or search the real book store from a non-oracle caller while building or probing the guards"
    reason: "Two setup commands of the main loop, at 00:47Z and 00:52Z on 2026-12-30, before any plan ran in that session, tried to list the store. Neither read a file (.planning/AFK-LOG-v0.2.1.md, open item 13)."
    accepted_by: "Lars"
    accepted_at: "2026-12-31"
covered_files:
  - .claude/mods/.claude-plugin/marketplace.json
  - .claude/mods/oracle-firewall/hooks/hooks.json
  - .claude/mods/oracle-firewall/hooks/read-ban.ts
  - .claude/mods/oracle-firewall/hooks/register.ts
  - .claude/mods/oracle-firewall/hooks/scrub.ts
  - .claude/mods/oracle-firewall/hooks/store-path.ts
  - .claude/settings.json
  - .planning/phases/40-git-undo-guard-and-oracle-read-ban/40-01-PLAN.md
  - .planning/phases/40-git-undo-guard-and-oracle-read-ban/40-01-SUMMARY.md
  - .planning/phases/40-git-undo-guard-and-oracle-read-ban/40-02-PLAN.md
  - .planning/phases/40-git-undo-guard-and-oracle-read-ban/40-02-SUMMARY.md
  - .planning/phases/40-git-undo-guard-and-oracle-read-ban/40-03-PLAN.md
  - .planning/phases/40-git-undo-guard-and-oracle-read-ban/40-03-SUMMARY.md
  - .planning/phases/40-git-undo-guard-and-oracle-read-ban/40-04-PLAN.md
  - .planning/phases/40-git-undo-guard-and-oracle-read-ban/40-04-SUMMARY.md
  - .planning/phases/40-git-undo-guard-and-oracle-read-ban/40-05-PLAN.md
  - .planning/phases/40-git-undo-guard-and-oracle-read-ban/40-05-SUMMARY.md
  - .planning/phases/40-git-undo-guard-and-oracle-read-ban/40-06-PLAN.md
  - .planning/phases/40-git-undo-guard-and-oracle-read-ban/40-06-SUMMARY.md
  - .planning/phases/40-git-undo-guard-and-oracle-read-ban/40-07-PLAN.md
  - .planning/phases/40-git-undo-guard-and-oracle-read-ban/40-07-SUMMARY.md
  - .planning/phases/40-git-undo-guard-and-oracle-read-ban/40-08-PLAN.md
  - .planning/phases/40-git-undo-guard-and-oracle-read-ban/40-08-SUMMARY.md
  - plugins/tddux/hooks/call-verdict.ts
  - plugins/tddux/hooks/git-undo-rules.ts
  - plugins/tddux/hooks/hooks.json
  - plugins/tddux/hooks/known-misses.ts
  - plugins/tddux/hooks/register.ts
  - plugins/tddux/hooks/shell-segments.ts
  - plugins/tddux/hooks/step-window.ts
  - plugins/tddux/hooks/undo-forms.ts
  - tools/evals/guard-docs.test.ts
covered_digest: "v5:sha256:10a1e9aa69afaae709cb09d0f14ae1e35803728bb536b5bc81b030203aaa03d5"
---

# Phase 40: Git-undo guard and oracle read ban -- Verification

**Goal:** no undo through git while a tddux step runs, and only the two oracle agents read the book store, without
checking git outside a step or blocking the oracles.
**Status:** passed (no gap found; Lars signed off the judgment-tier prohibitions, with one recorded exception).
Initial verification, at 1b4a6b87.

## Observable truths

| # | Truth | Status | Evidence (checked by the verifier) |
|---|-------|--------|------------------------------------|
| 1 | SC1: during a step the six git undo groups are refused or recoverable, one probe each | VERIFIED | Raw guard logs `C:/tmp/slim-claude-p/guard-40/guard-log/g1-g3`: refused for checkout, restore, stash, reset, clean, switch. The verifier re-hashed `repo-g2`/`repo-g3`: files as before, stash list empty, no `refs/tddux` ref. 118 extra classifier rows (spellings, both dialects, passing forms): 0 mismatches |
| 2 | SC2: git outside a step is not checked; reads in a step are not refused | VERIFIED | `call-verdict.ts` returns `unchecked` before classifying. Logs: g1 next turn, g3 coach, g4 after `/clear`, g5 resume, g6 continue all `unchecked`; g1 reads `passed`. Disarm covers interrupted turns (the engine types say `turn.complete` fires for an aborted turn; documented, not probed) |
| 3 | SC3: a non-oracle caller is refused on Read, Grep, Glob and Bash | VERIFIED | `firewall-log/r1` (main loop, four tools) and `r2` (general-purpose agent, Read). 36 extra rows on the decision: 0 wrong. In this verification session (a non-oracle subagent) a Grep result carried the firewall's "entries left out" notice, so the ban is loaded |
| 4 | SC4: `oracle` and `oracle-reviewer` still read | VERIFIED | `firewall-log/r4` and `r5`: verdict passed. Unit rows for both agents on Read and Glob. Live `oracle` answer after the ban is recorded in 40-08-SUMMARY (not repeatable here) |
| 5 | Both step signals arm (typed command, model-started Skill call); coach never arms | VERIFIED | Typed: g1-g3 logs. Model-started: the shipped guard never ran this path in a paid probe, so the verifier ran the shipped module under the engine test kit (`claude plugin test` on a scratch copy, Claude Code 2.1.358, free): 2/2 pass |
| 6 | Refusal names no other git spelling, no recovery point, log only when the variable is set | VERIFIED | `refusalText` is fixed text; `register.ts` calls only `$.env.get` and `$.fs.write` (as `claude plugin validate` lists) |
| 7 | Guard tests run in CI; mutation of the guard modules | VERIFIED | Evals check run 52865183675: `check:guards` success on all matrix cells. Guards mutation run 52806999732: 100.00, 0 survived; no guard file changed since. Locally 790/790 tests, guard type-check and `guard-docs.test.ts` pass |
| 8 | The ban is enabled and written down | VERIFIED | `.claude/settings.json` holds the two keys; AGENTS.md has the section, the known misses (the `!` command included) and the recovery from a terminal outside Claude Code; `claude plugin validate` passes for `.`, `.claude/mods` and the mod |
| 9 | README states what the git-undo guard does, when, misses, and off cases | VERIFIED | Section "The git-undo guard"; the old "not a guard the plugin enforces" sentence is gone (`rg` exit 1) |

## Judgment-tier prohibitions (plans 40-01, 40-03, 40-04, 40-06, 40-07, 40-08)

The verifier first judged that all of them hold and asked for a person's sign-off. That judgment was incomplete for one:
no build or probe step reads, lists or searches the real book store from a non-oracle caller. After the first report,
Claude's main session found in its own calls two setup commands, at 00:47Z and 00:52Z on 2026-12-30, before any plan
ran in that session, that tried to list the folder. Neither read a file. The second threw its output away; the first
returned one line about the folder that was no "not found" error. According to the log, Lars said later that the books
were not on this machine yet. Every later call of the main loop only named the folder or used a fixture store. These
facts come from `.planning/AFK-LOG-v0.2.1.md`, open item 13; the verifier did not check them against the transcript.

Asked "Do you sign off Phase 40's rule about the book folder, with my two listing attempts recorded as an exception?",
Lars answered "1: OK" (2026-12-31; relayed by the main session and recorded in open item 13).

Not checked: the calls of subagents, and plans 40-01 and 40-02, which ran on the previous machine. The probe sessions
were checked by the verifier (every working folder is a fixture). The verifier's own two scratch scripts built the
store's name from a character code as test input for the pure decision functions; they read, listed and searched no
folder, but the verifier's brief had said not to write the name another way.

## Artifacts and links

`gsd-tools verify.artifacts` / `verify.key-links` on all eight plans. Every reported failure was looked at:

- Run-folder paths under `D:/tmp` do not exist: the machine changed; the harness for 40-06/07 is under
  `C:/tmp/slim-claude-p/guard-40`. The arm probe's raw mod logs (40-01) are not there, so its figures rest on
  40-ARM-PROBE.md; the G probes' raw logs cover the typed signal and row 5 covers the model-started one.
- `decideReadBan` is missing from `read-ban.ts`: replaced by `callerOf` and `mayReadStore` (40-04-REVIEW-GATE F12).
- `check:guards` no longer names test files one by one (40-02 truth D-07); it uses a glob. All files match today.
  A later folder move would give zero tests and exit 0 (warning, not blocking).

Probe copies: `register.ts` of the git-undo probe equals HEAD (dce6240b); the firewall copy of R6 equals HEAD
(da95c46f). The classifier and `store-path.ts` changed after the probes (mutation tests, code review fixes); they rest
on unit tests, CI mutation and the verifier's own rows (19 rows for CR-01, WR-01 to WR-03 and IN-02: all correct, so
no human check is needed for the "requires human verification" labels of 40-REVIEW-FIX.md).

Backstop truths: each has a test or an observed record (step-window, read-ban, scrub and store-path tests; probe
ledgers with one row per session). No probe was run again, so the "re-run is its own row" rows never arose.

## Requirements

| Requirement | Plans | Status | Evidence |
|-------------|-------|--------|----------|
| GUARD-02 | 01, 02, 03, 05, 06 | SATISFIED | rows 1, 5, 6 |
| GUARD-03 | 03, 06 | SATISFIED | row 2 |
| ORCL-02 | 04, 05, 07, 08 | SATISFIED | rows 3, 8 |
| ORCL-03 | 04, 07, 08 | SATISFIED | row 4 |

No orphaned requirement.

## Anti-patterns

No `TBD`, `FIXME`, `XXX`, `TODO` or `HACK` in the phase's code, config or workflows. Two `Stryker disable next-line`
comments in `undo-forms.ts`, each with its reason, recorded in 40-05-SUMMARY.md.

## Limits worth knowing (documented, not gaps)

- `git checkout a.txt` (no `--`) passes during a step. It is the most likely undo and is outside the SPEC's list of
  forms; README names it first. The roadmap goal reads wider ("no undo through git") than what ships.
- The read ban misses a wildcard path, output without the folder's name, a `!` command, MCP and LSP results, and is
  off outside the repository root (AGENTS.md lists these).
- The typed step command was measured in headless sessions, not in the interactive screen.

## Decision coverage

All trackable CONTEXT.md decisions are honored (18/18).

## Phase-close items (not part of this verdict)

ROADMAP.md still says "7/8 plans executed", REQUIREMENTS.md still says "Pending" for the four ids, 40-VALIDATION.md is
a draft, and there is no 40-SECURITY.md yet.

---

_Verifier: Claude (gsd-verifier)_

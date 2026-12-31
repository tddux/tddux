---
phase: "40"
slug: "git-undo-guard-and-oracle-read-ban"
status: verified
# threats_open = count of OPEN threats at or above workflow.security_block_on severity (the blocking gate)
threats_open: 0
asvs_level: 1
created: "2026-12-31"
---

# Phase 40 - Security

> Per-phase security contract: threat register, accepted risks, and audit trail.

Register built from the `<threat_model>` blocks of 40-01-PLAN.md to 40-08-PLAN.md: 38 ids in 45 rows, since `T-40-SC`
stands in all eight plans. The verdict, SECURED, is the gsd-security-auditor's, reached at f86b1d30: 35 closed, 3 open
below the blocking severity, all 14 `high` threats closed. "Record" means that only a committed document says so; the
rest was read in the code or measured by the auditor. `GU/` is `plugins/tddux/hooks/`, `FW/` is
`.claude/mods/oracle-firewall/hooks/`, `EV/` is `tools/evals/`, `WF/` is `.github/workflows/`; bare names are in this
folder.

## Trust Boundaries

| Boundary | Description |
|----------|-------------|
| model's shell call -> git-undo guard | command text a model wrote is read, never run, by the guard |
| any caller -> book store | only the two oracle agents may read it |
| committed settings -> every session in the repository | whoever opens a trusted checkout loads the mod |
| probe sessions -> this machine | sessions that run undo commands and read a fake store |

## Threat Register

| Threat ID | Threat | Severity | Disposition | Status | Evidence |
|-----------|--------|----------|-------------|--------|----------|
| T-40-01 | overspend, arm probe | medium | mitigate | closed | Record: 0.1655 USD of 0.40 (40-ARM-PROBE.md:16-27); ledger refusal 40-01-SUMMARY.md:24-26 |
| T-40-02 | command outside the arm probe | medium | mitigate | open, not blocking | The declared allow list was not in place; sessions inherited the user's list (40-ARM-PROBE.md:93-97). Record: only `git status --short` ran. AR-40-04 |
| T-40-03 | local paths in committed files | medium | mitigate | closed | no home path, one approved email address in the phase folder |
| T-40-04 | user config changed by the arm probe | low | mitigate | open, not blocking | the promised compare was not run (40-01-SUMMARY.md:51-53). AR-40-04 |
| T-40-05 | injection through the classifier | high | mitigate | closed | no code or process execution in the modules; GU/undo-forms.ts:189-193 only reads text |
| T-40-06 | a long command stalls the hook | medium | mitigate | closed | single-pass lexer, GU/shell-segments.ts:184-280; see Notes |
| T-40-07 | an undo spelled past the classifier | medium | accept | closed | AR-40-01 |
| T-40-08 | the CI step weakens the workflow | low | mitigate | closed | WF/evals-check.yml:27-28, :60; EV/identity.test.ts:33-58 |
| T-40-09 | git refused or slowed outside a step | high | mitigate | closed | GU/call-verdict.ts:20-22; GU/step-window.ts:34-59; idle cost 40-GIT-UNDO-PROBES.md:82-95 |
| T-40-10 | a thrown hook blocks Bash | high | mitigate | closed | GU/register.ts:103-115; GU/register.test.ts:265-309 |
| T-40-11 | a Skill result is stripped | medium | mitigate | closed | GU/register.ts:85-96; GU/register.test.ts:136-140; see Notes |
| T-40-12 | the guard log leaks text | medium | mitigate | closed | GU/register.ts:11-18, :31-41 hold no command text |
| T-40-13 | process call or ref write | high | mitigate | closed | none in the modules; engine calls are `$.env.get` and `$.fs.write` only |
| T-40-14 | an idle hook turns off backgrounding | medium | mitigate | closed | GU/register.ts:82; 40-GIT-UNDO-PROBES.md:91-95 |
| T-40-15 | a caller passes as an oracle | high | mitigate | closed | FW/register.ts:17-27; FW/read-ban.ts:16-18, :86-91 |
| T-40-16 | text leaves through a notice or the log | high | mitigate | closed | fixed texts FW/read-ban.ts:3-7, FW/scrub.ts:3-24; marker absent from 13 log files |
| T-40-17 | a tool or field that is not judged | high | mitigate | closed | FW/read-ban.ts:21-32, :68-84; FW/register.ts:85 has no matcher |
| T-40-18 | run-time paths, saved output, Monitor lines | medium | accept | closed | AR-40-02 |
| T-40-19 | a broken module refuses everything | high | mitigate | closed | FW/register.ts:71-77, :91-98; FW/store-path.ts:27-33; recovery AGENTS.md:150-154 |
| T-40-20 | slow pattern | low | mitigate | closed | FW/store-path.ts:3-6; six hostile inputs took 0 to 1 ms |
| T-40-21 | the read ban ships to users | medium | mitigate | closed | no firewall file under `plugins/tddux`; EV/identity.test.ts:163-173 |
| T-40-22 | the mutation copy takes in the store | high | mitigate | closed | EV/stryker.guards.config.ts:9-12, :20-34 reads two hook folders only |
| T-40-23 | the new workflow weakens CI | medium | mitigate | closed | WF/guards-mutation.yml:17-18, :30-48 |
| T-40-24 | a heavy run starves other sessions | low | mitigate | open, not blocking | no lock slot, concurrency 4 instead of 2 (40-05-SUMMARY.md:35-36, :49). AR-40-04 |
| T-40-25 | overspend, undo probes | medium | mitigate | closed | 1.1187 USD of 1.50 |
| T-40-26 | a discarding command in a real repository | high | mitigate | closed | every working folder in nine runs is a throwaway repository; the allow list was wider than declared |
| T-40-27 | user state after the install probe | medium | mitigate | closed | no probe entry left; leftovers 40-GIT-UNDO-PROBES.md:110-112 |
| T-40-28 | testing other code than ships | medium | mitigate | closed | seven module hashes equal cd14c4ab; four changed since, covered by tests and mutation |
| T-40-29 | local paths, undo probes | medium | mitigate | closed | as T-40-03 |
| T-40-30 | a probe reads the real store | high | mitigate | closed | the working folder of all six runs is the fixture |
| T-40-31 | overspend, read-ban probes | medium | mitigate | closed | 0.7430 USD of 0.80 |
| T-40-32 | a pass judged from a reply | medium | mitigate | closed | raw log verdicts match 40-READ-BAN-PROBES.md:45-73 |
| T-40-33 | paths or marker in committed files | low | mitigate | closed | the marker is in no tracked file |
| T-40-34 | a faulty mod in daily sessions | high | mitigate | closed | verdict lines 40-READ-BAN-PROBES.md:66, :81 precede the settings commit; recovery AGENTS.md:152-154 |
| T-40-35 | settings enable more than the mod | medium | mitigate | closed | `.claude/settings.json`: two keys, one marketplace, one plugin |
| T-40-36 | live checks or rules describe the store | high | mitigate | closed | AGENTS.md:102-154 names no book; the exception Lars signed off is open item 13 of the AFK log |
| T-40-37 | rules that disagree with the code | medium | mitigate | closed | AGENTS.md:108-154 compared with the code |
| T-40-SC | npm installs (eight rows) | low | accept | closed | AR-40-03 |

## Notes

- **T-40-06.** The lexer is not linear for every input: 200,000 `>` characters took about 4.4 s, 10,000 took 8 ms. It
  matters only during a step and on input nobody writes. The figure in 40-REVIEW-FIX.md ("below 150 ms") does not hold
  for these shapes.
- **T-40-11.** The paid probes ran no Skill call. The verifier covered that path with the engine's test kit.

## Accepted Risks

| ID | Risk | Reason | Accepted by |
|----|------|--------|-------------|
| AR-40-01 | undo spellings that the guard misses | a backstop, not a sandbox; the skills' own rule stays the main control (README.md:357-383) | plan 40-02 |
| AR-40-02 | reads that the ban cannot see | named in AGENTS.md:131-138; the rule holds whether or not the guard runs | plan 40-04 |
| AR-40-03 | npm installs | the phase adds no package | every plan |
| AR-40-04 | T-40-02, T-40-04, T-40-24: declared controls that finished runs did not follow | the runs are over, no harm is on record, and nothing is left to fix in code | Lars, 2026-12-31: "Item 10, 15, 16, 17, 19, 20, 21: OK" (AFK log item 17) |
| AR-40-05 | a `!` command is not refused. Since 2026-12-31 its output is withheld when the command or the output names the store (b91bab17, e3e2b9b4); an output without the name still passes when an earlier `!` command changed into the folder | books are added outside Claude Code; tried live by Lars on 2026-12-31 in 2.1.358 | Lars, 2026-12-31, "Item 14, 18, 22, 23: OK", for a hook that withholds while the command still runs; the rest is Claude's default |
| AR-40-06 | the guard does not protect its own files | Lars, 2026-12-30: "2: No" to permission rules | Lars |
| AR-40-07 | a worktree session uses the main checkout's copy of the mod | it is still guarded | Claude, as a default |

## Attack surface that no plan registered

1. A checked-out branch that edits `.claude/mods/` or `.claude/settings.json` can change code that runs in the
   maintainer's trusted folder at the next start (inferred, not tried). Lars, 2026-12-31, OK to a rule in AGENTS.md (AFK log item 15).
2. `!` commands: AR-40-05.
3. `@` mentions of store files and folders: found in the phase and closed, FW/register.ts:134-161.
4. The ban gives no sign when it is off: AGENTS.md:139-148 says so.

## Security Audit Trail

| Audit date | Threats | Closed | Open | Run by |
|------------|---------|--------|------|--------|
| 2026-12-31 | 38 | 35 | 3, none blocking | gsd-security-auditor (Opus) |

Correction: the auditor's brief, written by Claude's main session, said that Lars had accepted AR-40-05. He had not; it
was Claude's default. The auditor noticed that no quotation existed.

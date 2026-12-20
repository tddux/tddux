---
phase: "39"
slug: "eval-session-safety-and-inputs"
status: verified
# threats_open = count of OPEN threats at or above workflow.security_block_on severity (the blocking gate)
threats_open: 0
asvs_level: 1
created: "2026-12-20"
---

# Phase 39 - Security

> Per-phase security contract: threat register, accepted risks, and audit trail.

Register built from the `<threat_model>` blocks of 39-01-PLAN.md to 39-07-PLAN.md: 30 rows. `T-39-SC` appears in six
plans with different dispositions and is listed once per plan. ASVS L1, block_on high (config defaults: `.planning/config.json` sets
neither `workflow.security_asvs_level` nor `workflow.security_block_on`). Code read at HEAD a68195ed; the run-slim
change read at `~/.claude` commit 6d56b6e, folder `references/slim-claude-p/`, unchanged since.

---

## Trust Boundaries

| Boundary | Description | Data Crossing |
|----------|-------------|---------------|
| eval session -> run folder `.git/config` | a session can write the run folder's git config, which the post step's git call reads next | git configuration, including command strings |
| eval session (model) -> shell and tools | the model asks for calls; `dontAsk`, the suite allow and deny lists and run-slim's offline rules decide | commands run on Lars's machine |
| suite.json -> harness -> run-slim -> claude | a suite's pinned allow string, expanded by the harness, becomes the session's `--allowedTools` | permission rules |
| caller -> run-slim | any session on the machine passes run-slim options, which become claude.exe flags | permission mode, rule strings, paths |
| this session -> peer sessions | run-slim is a shared user-scope tool | the defaults of every slim run |
| npm registry -> lockfile | versions resolved on the day of generation become a pinned eval input | third-party versions and integrity hashes |
| upstream archive or kata clone -> D:/tmp and this repository | extracted third-party trees where npm runs; upstream bytes become a committed, pinned file | third-party source and lockfiles |
| this repository -> GitHub Dependabot | a committed lockfile is a manifest Dependabot reports on | alert state on the public repository |
| Claude -> GitHub alert state | dismissing alerts is Lars's action only | alert state |
| this session -> Lars's budget | metered sessions spend his plan | money |
| run records -> public repository | result files and transcripts hold local paths | local paths |

---

## Threat Register

| Threat ID | Category | Component | Severity | Disposition | Mitigation | Status |
|-----------|----------|-----------|----------|-------------|------------|--------|
| T-39-01 | Elevation of privilege | `listedFiles` in tools/evals/post-session.ts running a planted `core.fsmonitor` command | high | mitigate | `runFolderGit` (post-session.ts:26-28) puts `-c core.fsmonitor=false` before the git call; `listedFiles` (:33) is its only caller and the only harness git call into a run folder (every other `git(` call in tools/evals targets the repository, a template build folder or a kata clone). post-session.test.ts:89 and :168 plant a hook and assert its marker never appears; 25/25 pass. | closed |
| T-39-02 | Elevation of privilege | command-source deny list missing `.exe` and `.cmd` spellings (36-SECURITY Residual R1) | medium | mitigate | apply-tddux-green-command-source-v2/suite.json is the v1 deny string plus 56 rules (119 rules against 63, counted); apply-suites.test.ts:500 has one row per added rule (v2 refuses, v1 does not); :507-517 checks that each of the 38 bare runner rules has both spellings; second layer: the suite allows no Bash rule and slim.ts:80 passes `dontAsk`. | closed |
| T-39-03 | Tampering | first command-source suite changed after its recorded runs | medium | mitigate | folder-hash pin apply-suites.test.ts:40 (`d3f01fe5...`), checked by the `pinned` rows (:109); `git diff --quiet cbc76f4f HEAD -- evals/tddux-apply/apply-tddux-green-command-source` exits 0 (rerun at audit). | closed |
| T-39-SC (39-01) | Tampering | npm/pip/cargo installs | low | accept | AR-39-01 | closed |
| T-39-04 | Elevation of privilege | slim session running an uncovered command because the auto-mode classifier approved it (T-36-35, AR-36-04) | high | mitigate | slim.ts:80 passes `--offline --permission-mode dontAsk` on every start; `resumeArgs` (:97-103) derives from `slimArgs`, and `resumeSlimRun` (:557-568) refuses a resume under a different recorded mode; run-slim passes the mode to claude (slim-args.ts:323-324, slim-args.test.ts:297). Sessions b2c08f4a, 4aeb657a, 91bfb94f: argv mode `dontAsk`, `permission_denials` hold only the unlisted commands (raw output read at audit). | closed |
| T-39-05 | Elevation of privilege | `--permission-mode bypassPermissions` or another mode passed through run-slim | high | mitigate | `parseCli` (slim-args.ts:230-234) accepts only `auto` and `dontAsk` and throws before any session; `parseArgs` is strict and values starting with `-` are refused (:220-224); slim-args.test.ts:105 covers seven refused values (bypassPermissions, manual, default, acceptEdits, plan, DontAsk, empty); 58/58 pass; the bypassPermissions dry run printed run-slim's own refusal (39-02-SUMMARY). | closed |
| T-39-06 | Tampering | the filter dropping more than the `node_modules` Read denies, or dropping them online or in auto mode | medium | mitigate | slim-args.ts:102-104 drops a rule only when offline, mode not `auto`, rule starts `Read(` and names `node_modules`; slim-args.test.ts:305 has a row for each part (Edit rule kept, `Read(**/.env)` kept, auto offline kept, dontAsk online kept); 39-02-SUMMARY records the auto offline dry run keeping both rules and the reviewer agent's scope check. Residual: Notes, IN-04. | closed |
| T-39-07 | Denial of service | the repository passing the flag before run-slim accepts it | low | mitigate | `~/.claude` 6d56b6e (2026-12-20 18:26 +0100) precedes d06e2145 (18:27 +0100); 39-02-SUMMARY records the argv check against the real run-slim (`[OK] run-slim accepts the harness argv`). | closed |
| T-39-SC (39-02) | Tampering | npm/pip/cargo installs | low | accept | AR-39-02 | closed |
| T-39-08 | Tampering | the new srvx lockfile resolving a vulnerable or swapped package | high | mitigate | `npm audit --package-lock-only` reported `found 0 vulnerabilities` before commit (39-03-SUMMARY; 39-RESEARCH.md Package Legitimacy Audit; not rerun at audit); pin `cb766dfb...` in templates.json:124 and :233; templates.test.ts:542-551 ties the pin to the committed bytes; buildTemplate reads the bytes from HEAD (templates.ts:386-387) and checks the sha256 on every build (:403-408). | closed |
| T-39-09 | Elevation of privilege | npm running code from the extracted srvx tree or its dependencies | high | mitigate | template builds install with `npm ci --ignore-scripts --no-audit --no-fund` (templates.ts:172) in a throwaway folder; the lockfile was generated with `--ignore-scripts` and the a961c16 archive had no `.npmrc` (39-03-SUMMARY). `npm run build` (templates.ts:200) and vitest run the upstream srvx code by design, as the earlier srvx recipe already did: that is the eval's input, not an install script. | closed |
| T-39-10 | Repudiation | recorded srvx runs losing their inputs when the lockfile goes | medium | mitigate | the frozen recipes keep `from: lockfiles/srvx/package-lock.json` (templates.json:109-110, :159-160); apply-suites.test.ts:159-172 proves all 5 suites naming the deleted file are hash-pinned; templates.ts:389-391 throws `lockfile missing` before any install (templates.test.ts:639); the file stays in history before 387c0588. Residual: Notes, IN-06. | closed |
| T-39-SC (39-03) | Tampering | npm installs | medium | mitigate | 39-RESEARCH.md Package Legitimacy Audit approves srvx a961c16 with TypeScript 7.0.2 (0 vulnerabilities), rerun before commit (39-03-SUMMARY); `git diff cbc76f4f HEAD` changes no package.json or package-lock.json outside evals/tddux-apply/lockfiles/. | closed |
| T-39-11 | Tampering | the committed kata lockfile holding 43 vulnerable development packages | medium | accept | AR-39-03 | closed |
| T-39-12 | Tampering | committed bytes differing from the pin | medium | mitigate | templates.test.ts:563-578 hashes the committed file against the literal pin `6257d845...` and checks that all 10 gilded-rose recipes read it; buildTemplate checks it from HEAD on every build; `git ls-files --eol` shows `i/lf w/lf attr/text=auto eol=lf`. | closed |
| T-39-13 | Elevation of privilege | Claude changing GitHub alert state on Lars's behalf | medium | mitigate | the dismissal command is written and argv-checked, marked "not run", in 39-04-SUMMARY, which records that no GitHub state was changed; origin/main holds no gilded-rose lockfile (`git ls-tree origin/main`), so its alerts cannot exist before the merge. GitHub alert state itself not read at audit. | closed |
| T-39-SC (39-04) | Tampering | npm installs | low | mitigate | no package manifest changed outside the lockfiles (diff from cbc76f4f); plan 39-04 ran only `npm audit --package-lock-only` and the harness build (39-04-SUMMARY). | closed |
| T-39-14 | Elevation of privilege | a session running an unlisted command | high | mitigate | slim.ts:80 `--offline --permission-mode dontAsk` with the suite allow list; probe b2c08f4a refused `npm run typecheck` and `node -e "1"` (raw output read at audit; evals/results/safety-39/FINDINGS.md). | closed |
| T-39-15 | Denial of service | spend beyond what Lars approved | medium | mitigate | the ruling is quoted in evals/results/safety-39/FINDINGS.md ("1: OK", about 0.45 USD, hard stop 1.00 USD); probe 0.0058 USD under the 0.20 USD stop before part B; total 0.39 USD. | closed |
| T-39-16 | Information disclosure | local paths in result.json and transcripts reaching the public repository | medium | mitigate | `git ls-files` lists only run-set.json, FINDINGS.md and RESULTS.md in safety-39 and npx-no-39; `.gitignore:111` (`evals/results/*/*/`) ignores the run folders (`git check-ignore` confirms); no home-folder path in the committed records; check-cases flags drive and rooted paths outside D:/tmp (check-cases.ts:42-43, :167-173). History note: Notes. | closed |
| T-39-17 | Repudiation | a refusal claimed from an empty or partial `permission_denials` list | low | mitigate | safety-39 and npx-no-39 FINDINGS.md quote each tool result's first line ("Permission to use Bash has been denied because Claude Code is running in don't ask mode.") beside `permission_denials`. | closed |
| T-39-SC (39-05) | Tampering | npm installs | low | accept | AR-39-04 | closed |
| T-39-18 | Elevation of privilege | the added `npx --no <tool> *` and `npm exec --no <tool> *` rules: npm parses options after the tool there | medium | accept | AR-39-05, with AR-39-05a for `-c` / `--call` (review IN-03) | closed |
| T-39-19 | Elevation of privilege | the expansion matching more than the npx tool rule | medium | mitigate | slim.ts:62-70 expands only whole `Bash(npx <tool> *)` or `Bash(npx <tool>:*)` rules with a one-token tool not starting with `-`; slim.test.ts:169-171 rows pin no change for a suite with no npx tool, `Bash(npm test)` and `Bash(npx --no vitest *)`; the deny list passes unchanged (slim.ts:83); 77/77 pass. | closed |
| T-39-20 | Repudiation | comparing a later run with safety-39 or earlier runs without knowing their allow lists differ | low | mitigate | evals/results/npx-no-39/run-set.json uses safety-39's ref 3b48f921; its FINDINGS.md has a Comparability section; aggregate now also refuses a run set with mixed permission modes (2ba5881a, review WR-01). | closed |
| T-39-21 | Denial of service | spend beyond what Lars approved | medium | mitigate | the ruling is quoted in evals/results/npx-no-39/FINDINGS.md ("1: OK"; "2: I'm happy with both, whatever gives the best feedback"); one probe and one Sonnet run, combined stop 0.60 USD (Claude's reading of "both": the offered stops 0.20 and 0.40 USD); spend 0.19 USD. | closed |
| T-39-22 | Information disclosure | local paths in committed run records | low | mitigate | the same three-file rule as T-39-16; `node tools/evals/check-cases.ts` OK at HEAD (55 suites, 287 cases), scanning every file under evals/. | closed |
| T-39-SC (39-06) | Tampering | npm installs | low | accept | AR-39-06 | closed |
| T-39-23 | Elevation of privilege | the added bin-path rules | low | mitigate | slim.ts:67 adds `./node_modules/.bin/<tool>` and `node_modules/.bin/<tool>` only beside an npx tool the suite allows; slim.test.ts:169 shows that a suite with no npx tool gains nothing; probe 91bfb94f ran both bin paths and refused `node -e "1"` (raw output read at audit). | closed |
| T-39-24 | Denial of service | spend beyond what Lars approved | low | mitigate | one Haiku probe, stop 0.10 USD, spent 0.0038 USD; D-13 "1: OK" quoted in evals/results/npx-no-39/FINDINGS.md part C. | closed |

*Status: open, closed, open - below high threshold (non-blocking)*
*Severity: critical > high > medium > low - only open threats at or above workflow.security_block_on count toward threats_open*
*Disposition: mitigate (implementation required), accept (documented risk), transfer (third-party)*

---

## Accepted Risks Log

| Risk ID | Threat Ref | Rationale | Accepted By | Date |
|---------|------------|-----------|-------------|------|
| AR-39-01 | T-39-SC (39-01) | Plan 39-01 installs no package; the worktree's tools/evals/node_modules was a junction to the existing install (39-01-SUMMARY: "No install ran"). | plan-time register (planner, Claude); low severity | 2026-12-20 |
| AR-39-02 | T-39-SC (39-02) | No package is installed; run-slim's existing devDependencies are only run; commit 6d56b6e changes no package manifest. | plan-time register (planner, Claude); low severity | 2026-12-20 |
| AR-39-03 | T-39-11 | The GildedRose kata lockfile is committed byte-identical to its pin although `npm audit` reports 43 vulnerable development packages (1 low, 29 moderate, 7 high, 6 critical). It is installed only by the harness, with `--ignore-scripts`, in throwaway folders under D:/tmp, and nothing ships from it. After the merge to main, Lars dismisses the about 47 resulting alerts as tolerable_risk with the command in 39-04-SUMMARY.md; Claude does not. | Lars (D-10, 2026-12-20, "1-2: OK" to Claude's recommendation) | 2026-12-20 |
| AR-39-04 | T-39-SC (39-05) | No package is installed; the templates were built and audited in plans 39-03 and 39-04. | plan-time register (planner, Claude); low severity | 2026-12-20 |
| AR-39-05 | T-39-18 | In `npx --no <tool> ...` and `npm exec --no <tool> ...` npm parses options after the tool (measured, npm 12.2.0), so a trailing `--yes --package=<pkg>` would fetch another package. Accepted because D-12 names these spellings and the 39-05 refusals were in exactly this form; an honest session has no reason to add `--yes` after `--no`; the shipped skills forbid any form that can download a tool (tddux-red, tddux-green and tddux-refactor SKILL.md); and every suite that gets the expansion already lets the session run code it writes through the allowed test runner, so no new capability is added. No Bash call in the safety-39 or npx-no-39 run folders carries `--yes`, `--package` or `--call` (searched at audit). | Lars (D-12; evals/results/npx-no-39/FINDINGS.md, Ruling: "1: OK" to option (a), "all four, accepting T-39-18") | 2026-12-20 |
| AR-39-05a | T-39-18 (review IN-03) | The same npm option parsing means `-c` / `--call` after the tool, in the two spellings without `--`, would run a shell string outside Claude Code's Bash rule matching, so the `--offline` network deny rules would not see it (inferred, not run). AR-39-05's rationale covers it: all 34 suites whose allow list gets the expansion allow `npx vitest` together with an Edit of code vitest runs (test, app or src files), and all have an empty deny list, so a session can already run any code, network calls included, from a file it writes. The `--` spellings and the bin paths are not affected. | Claude (gsd-security-auditor), reading Lars's T-39-18 acceptance as covering this vector; Lars's "1: OK" named T-39-18 as worded (`--yes --package`), not `-c`; awaiting Lars's confirmation | 2026-12-20 |
| AR-39-06 | T-39-SC (39-06) | No package is installed; the template was built and audited in plans 39-03 and 39-04. | plan-time register (planner, Claude); low severity | 2026-12-20 |

*Accepted risks do not resurface in future audit runs.*

---

## Notes

- Unregistered flag (warning, non-blocking): the check-cases email exemption for pinned upstream lockfiles (39-04-SUMMARY,
  Deviations, Claude's decision) loosens the maintainer-identity check and is not in 39-04's register. Review WR-02
  narrowed it in e6b51701. It now covers only `from` paths starting `lockfiles/` whose bytes match a single pin, and a path
  pinned two ways is reported (check-cases.ts:118-150; check-cases.test.ts:232, :253, :269; 70/70 pass).
- IN-04 (T-39-06 residual): `includes('node_modules')` would also drop a narrower user Read deny that names node_modules.
  Today `~/.claude/settings.json` holds only `Read(**/node_modules/**)` and `Read(//**/node_modules/**)`, so the filter
  drops exactly the two rules D-11 names.
- IN-06 (T-39-10 residual): a frozen srvx suite run at HEAD fails with "lockfile missing: commit
  evals/tddux-apply/lockfiles/srvx/package-lock.json"; following that message would bring back the deleted lockfile and
  its 25 alerts. Open info finding about the message wording only.
- T-39-16 history: fcfefb55 (pushed) held one FINDINGS.md line with an abbreviated POSIX-form project path
  (`//d/projects/.../<staged plugin folder>`), with no user name or home folder; fc55d9ef removed it; it stays in the
  branch history.
- T-39-21: the first npx-no-39 probe try hit the account usage limit before the session started (zero tokens, zero
  cost) and was rerun without a new yes; nothing was spent beyond the approval.
- Records not rerun at audit: the `npm audit` results (T-39-08, T-39-SC 39-03, T-39-11), since the lockfiles were not to be
  read; GitHub alert state (T-39-13).
- After the merge (39-VERIFICATION.md human items, not threats): read the old srvx lockfile's alerts as `fixed`; Lars
  dismisses the gilded-rose alerts per D-10.

Checks run at audit (HEAD a68195ed): `node --test` post-session 25/25, slim 77/77, apply-suites 115/115, check-cases
70/70, grader-patterns 14/14, templates 41/41, aggregate 47/47; run-slim slim-args.test.ts 58/58; `check-cases.ts` OK
(55 suites, 287 cases, 202 grader definitions, 203 fixtures); `tsc -p tools/evals/tsconfig.json` exit 0; frozen suites
unchanged since cbc76f4f.

---

## Security Audit Trail

| Audit Date | Threats Total | Closed | Open | Run By |
|------------|---------------|--------|------|--------|
| 2026-12-20 | 30 | 30 | 0 | Claude (gsd-security-auditor), ASVS L1, block_on high |

---

## Sign-Off

- [x] All threats have a disposition (mitigate / accept / transfer)
- [x] Accepted risks documented in Accepted Risks Log
- [x] `threats_open: 0` confirmed
- [x] `status: verified` set in frontmatter

**Approval:** verified 2026-12-20

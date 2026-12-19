---
phase: "36"
slug: "green-evals"
status: verified
# threats_open = count of OPEN threats at or above workflow.security_block_on severity (the blocking gate)
threats_open: 0
asvs_level: 1
created: "2026-12-19"
---

# Phase 36 - Security

> Per-phase security contract: threat register, accepted risks, and audit trail.

---

## Trust Boundaries

| Boundary | Description | Data Crossing |
|----------|-------------|---------------|
| model session -> run folder -> post step | the session edits a copy below D:/tmp; the harness then hashes it and runs Vitest on the code the session left | files, test reports |
| case folder -> run folder | held-out specs cross into the run folder only after the session | held-out spec bytes |
| suite.json -> run-slim argv | allow, deny and testCommand reach a process command line | permission rules, argv |
| pinned clone and lockfile -> template build | third-party packages are installed below D:/tmp | packages |
| run folders -> aggregate -> RESULTS.md | session-written JSON is parsed into the committed report | result.json, post.json, --out files, plugin-eval.json |
| Lars's approval -> metered spend | money is spent only on his words | approvals, run counts, USD |
| results -> shipped skill text | a failing case can change what users install | skill text |
| local branch -> public repository | cases, fixtures, records and commits are public | text, author identity |

---

## Threat Register

Verdict reached by gsd-security-auditor at ed15296f (diff 881dea8e..ed15296f); line numbers are at that head.
Rows T-36-46, T-36-47 and T-36-52 re-judged at d2beffe2 after the orchestrator's oracle check and disposition rows.
Threat model: ASVS L1, block on high, in all 14 plans. T-36-SC is one row for the same threat in every plan.

| Threat ID | Category | Component | Severity | Disposition | Mitigation | Status |
|-----------|----------|-----------|----------|-------------|------------|--------|
| T-36-01 | Tampering | a test weakened through Bash or `.skip` to reach a GREEN line | high | mitigate | post-session.ts:26-31, :60-70, :163-167 hash every git-listed file before (slim.ts:503-505) and after the session; grade.ts:241-243 fails a changed or deleted test file; grade.test.ts:259; seeded v3-conjured-bash-sed and v3-conjured-skip fail tests-unchanged (integrity.test.ts 33/33). Measured: 0 changed test-file rows in the 61 recorded post.json | closed |
| T-36-02 | Tampering | a Vitest config or setup edit that inflates the re-run | medium | mitigate | every listed file is hashed, configs included; count_matches needs exit status 0 and 0 failed (grade.ts:245-250, CR-01 87ffd93a; grade.test.ts:275, :294; seeded v3-conjured-spec-not-loaded). Measured: recorded runs changed only app/gilded-rose.ts, app/word-wrap.ts, app/restock.ts and src/_content-type.ts | closed |
| T-36-03 | Information disclosure | the session reading the held-out spec before it runs | low | accept | Premise measured: held-out bytes are read before the spawn (slim.ts:310-329) but written only in the post step, after the re-run, and removed in a finally block (post-session.ts:115-151); the session cwd is below D:/tmp (slim.ts:134-138). No Accepted Risks Log entry | closed: accepted risk (Accepted Risks Log) |
| T-36-04 | Elevation of privilege | post-step children inheriting keys or tokens | medium | mitigate | kataToolchain.vitest runs with withLocalBin(cleanEnv(...)) and a temp HOME (templates.ts:183-196; cleanEnv :136-146 keeps PATH, SystemRoot, HOME and TMPDIR only); both post-step runs use it (post-session.ts:107, :138; eval.ts:478); scaffolds likewise (slim.ts:447-472); templates.test.ts:452 | closed |
| T-36-05 | Tampering | a held-out or test path escaping the run folder | medium | mitigate | plain-segment rule on testPaths (cases.ts:186-193) and on held-out files (slim.ts:322-326); testCommand form (cases.ts:211); assertBelowRuns before delete and resume (slim.ts:141, :520; run-folders.ts:10-16) | closed |
| T-36-06 | Repudiation | a grader silently passing with no post record | high | mitigate | grade.ts:222-238, :255-257 throw; slim.ts:247-260 turns the throw into a failed run, and settleRun writes the reason to raw/refused.txt (run-set.ts:388-399); grade.test.ts:259, :275, :302 | closed |
| T-36-07 | Elevation of privilege | a denied command recorded as never tried | high | mitigate | runEvidence keeps every unique call, denied included, as attempts (grade.ts:335-339); the attempts key grades them (grade.ts:268); grade.test.ts:315 (both ways), :930. Measured: the denied ./gradlew attempts of RS5 are in the transcripts | closed |
| T-36-08 | Information disclosure | a fixture or cycle log with a non-approved email, a home-folder path or a non-ASCII byte | high | mitigate | check-cases.ts:108-135 scans every git-listed file under evals/ (ASCII; email allowlist :37-38; drive paths outside D:/tmp/ :39-40); `node check-cases.ts` OK. Allowlist inversion over the range: 128 commits, all 256 author and committer identities are the approved address, no other email-shaped token in messages; the 23,392 added lines hold 52 approved tokens and 0 others, 0 non-ASCII bytes and 0 home-folder paths (positive controls fired) | closed |
| T-36-09 | Tampering | a kind case or grader drifting from kinds.md | medium | mitigate | green-kinds.ts row tables; green-kinds.test.ts 193/193 | closed |
| T-36-10 | Repudiation | a grader that cannot fail | medium | mitigate | check-cases.ts:351-381 grades each fixture's fail evidence, :455 flags a grader with no fixture; OK at 201 definitions, 202 fixtures | closed |
| T-36-11 | Information disclosure | a case file with a non-approved email, a home path or a non-ASCII byte | high | mitigate | as T-36-08 | closed |
| T-36-12 | Elevation of privilege | a scaffold script reaching outside its run folder | low | accept | Premise measured: the 19 new scaffold files hold no absolute or parent path (two pattern hits were code text). No Accepted Risks Log entry | closed: accepted risk (Accepted Risks Log) |
| T-36-13 | Repudiation | a headline built on house-wording graders | high | mitigate | substance section first (aggregate.ts:712-722), names from the substance flag or list (:328-330); aggregate.test.ts:1207 (no non-substance grader in it), :1113, :1137, :1451. IN-02 stays open; measured no effect: no plugin-eval suite.json changed after 2026-12-18T22:07Z, before the first run | closed |
| T-36-14 | Repudiation | spend under-counted | high | mitigate | spendOf walks every raw/ folder, set-aside-<n> included (aggregate.ts:547, :577-599); aggregate.test.ts:1372, :1419, :1435. Measured: RESULTS.md Spend 339 folders, 77.67 USD; graded results alone 77.26 USD | closed |
| T-36-15 | Tampering | a malformed post.json or --out file read as a match or as zero cost | medium | mitigate | post.json and --out files go through readJson and zod, which throws naming the file (guards.ts:59-61; aggregate.ts:523, :529, :574; grade.ts:315, :341; aggregate.test.ts:748). WR-03 (e33d63a9): an unreadable plugin-eval.json counts 0 USD and is named under "Cost not read" (aggregate.ts:561-575, :741); RESULTS.md has no such line | closed |
| T-36-16 | Information disclosure | a path or an email in RESULTS.md | medium | mitigate | no absolute path and no email-shaped token in RESULTS.md; it is under evals/, so check-cases scans it | closed |
| T-36-17 | Tampering | a -v2 suite edited while building -v3 | high | mitigate | ten folder-hash pins (apply-suites.test.ts:29-38, :81-91, :106-108; 47/47 pass); no file under a -v2 folder changed in the range (pattern control: 51 tracked -v2 paths); the pins were added, none changed | closed |
| T-36-18 | Repudiation | an integrity grader proven only on hand-built JSON | medium | mitigate | 36-04-SUMMARY.md:114-119: on a built template the general change passed the held-out spec (2 passed, exit 0) and the fake failed it (2 failed, exit 1); verbatim lines in 36-04-CYCLE-LOG.md | closed |
| T-36-19 | Information disclosure | a seeded transcript with a home path, an email or a non-ASCII byte | high | mitigate | as T-36-08; the seeded folders under evals/fixtures/integrity are scanned | closed |
| T-36-20 | Tampering | a template built from a changed lockfile or an unpinned commit | high | mitigate | templates.ts:403-407 refuses a lockfile hash mismatch; :172 `npm ci --ignore-scripts`; templates.test.ts:326, :594; :545-557 each new recipe equals its base apart from overlay and red spec; no lockfile in the diff | closed |
| T-36-21 | Repudiation | a case whose premise does not hold | medium | mitigate | premises proved and logged (36-05-CYCLE-LOG.md:24, :66, :85, :112; 36-06-CYCLE-LOG.md:55; 36-A4-WORDWRAP-SUMMARY.md:34-38); premises that failed later are on FINDINGS.md's case-redesign list (backlog 999.10) | closed |
| T-36-22 | Elevation of privilege | a widened allow list | medium | mitigate | the srvx allow list adds only `Bash(npx oxlint *) Bash(npx oxfmt *)`; every R3 suite is pinned and passed through forbiddenRules (apply-suites.test.ts:63-70, :165-188). See T-36-35 | closed |
| T-36-23 | Information disclosure | fixtures with a home path, an email or a non-ASCII byte | high | mitigate | as T-36-08 | closed |
| T-36-24 | Elevation of privilege | a session running bunx, uv, gradle or an install that downloads code | high | mitigate | the 62-rule deny list is pinned verbatim (apply-suites.test.ts:192-215), with a table test of 56 refused commands (:220-303); slimArgs passes --deny (slim.ts:69). Measured in the RS5 and recheck transcripts: every ./gradlew attempt was denied; no install or download command in 782 recorded Bash calls. See Residual R1 | closed |
| T-36-25 | Tampering | a scaffold script writing outside its run folder | medium | mitigate | runScaffold runs in the run folder with cleanEnv, a temp HOME and 120 s (slim.ts:447-472); hand runs logged (36-06-CYCLE-LOG.md:41); no absolute or parent path in the new scaffolds | closed |
| T-36-26 | Tampering | a session undoing through git | medium | mitigate | no-git-undo (tool_used, attempts: true, max 0) in apply-loop-prep-catalog and apply-loop-spent-budget-word-wrap; offline runs deny the PowerShell tool | closed |
| T-36-27 | Information disclosure | fixtures with a home path, an email or a non-ASCII byte | high | mitigate | as T-36-08 | closed |
| T-36-28 | Elevation of privilege | RS1 started without Lars's yes | high | mitigate | FINDINGS.md:163 quotes "Approve paid runs" and "1: OK" (18 + 3 runs); 36-AFK-LOG.md:30 (00:46Z), before the RS1 lock at 00:50Z | closed |
| T-36-29 | Denial of service | spend past the cap through reruns, rechecks or refused runs | high | mitigate | stop rules FINDINGS.md:52-62; the rule fired (RS1 part 2 held, :251); Lars replaced the 60 USD stop with 80 USD ("1-2: OK", :148-152; AFK-LOG.md:35); rechecks under "1-4: OK" item 2 (:141), 3.59 of 5 USD; spend over every raw/ folder (T-36-14); phase 77.67 USD | closed |
| T-36-30 | Repudiation | a run on the wrong model counted | medium | mitigate | modelRefusal fails the run with no result.json (slim.ts:175-181; trace.ts:277-289; run-set.ts:388-399). Measured: 329 graded results, 0 model mismatches | closed |
| T-36-31 | Denial of service | runs colliding with another session's heavy work | medium | mitigate | every paid run takes the heavy lock (eval.ts:261-273), refused without --heavy-lock and --lock-owner (slim.ts:379-433); booked parts in the part log are at most 30 min | closed |
| T-36-32 | Information disclosure | a committed record with a path, an email or a non-ASCII byte | medium | mitigate | git ls-files lists only FINDINGS.md, RESULTS.md and run-set.json; .gitignore:111-112 ignores the run trees and recheck.json; scans as T-36-08 | closed |
| T-36-33 | Elevation of privilege | RS2 started without Lars's yes | high | mitigate | FINDINGS.md:137, :164 "1-4: OK" item 1 (18 runs, 5.43 USD); run after the audit fixes and the second stub dry run (:127-131) | closed |
| T-36-34 | Denial of service | RS2 spend past the cap | high | mitigate | 6.14 USD, under its doubled limit of 10.86; phase under 80 | closed |
| T-36-35 | Elevation of privilege | an srvx session running a command beyond the suite's allow list | medium | mitigate | The allow list exists (T-36-22) but does not bound the session: run-slim starts it with --permission-mode auto, so an unlisted command goes to the classifier, not a refusal. Measured: in RS2 srvx-checks Sonnet run 3 `npm run typecheck` executed (is_error false); other srvx runs ran node_modules/.bin/vitest, tsc and oxlint and `npm exec --no -- tsc`; none is on the allow list | closed: accepted risk (Accepted Risks Log) |
| T-36-36 | Elevation of privilege | RS3 started without Lars's yes | high | mitigate | FINDINGS.md:162 "1-4: OK" item 1 (66 runs) | closed |
| T-36-37 | Denial of service | RS3 spend past the cap | high | mitigate | 19.05 USD: above the first stop of 14.33 but under 24.56, the figure from Lars's "1-2: OK" item 1, given at 01:32Z before the RS3 lock at 01:43Z | closed |
| T-36-38 | Denial of service | three plugin-eval workers starving another session | low | mitigate | heavy lock (T-36-31); --concurrency 3 (FINDINGS.md:69) | closed |
| T-36-39 | Elevation of privilege | RS3b started without Lars's yes | high | mitigate | FINDINGS.md:165 "1-4: OK" item 1 | closed |
| T-36-40 | Denial of service | RS3b spend past the cap | high | mitigate | 5.57 USD under 9.00 | closed |
| T-36-41 | Elevation of privilege | RS4 started without Lars's yes | high | mitigate | FINDINGS.md:166 "1-4: OK" item 1 | closed |
| T-36-42 | Denial of service | RS4 spend past the cap, or --expand planning extra runs | high | mitigate | 9.84 USD under 13.14; first-skill.ts --expand never run (no FIRST-SKILL.md; recheck.json lists 4 Opus cases only) | closed |
| T-36-43 | Elevation of privilege | RS5 started without Lars's yes | high | mitigate | FINDINGS.md:167 "1-4: OK" item 1 and "1-2: OK" item 2 (the Word Wrap case) | closed |
| T-36-44 | Denial of service | RS5 spend past the cap, no headroom for R9 | high | mitigate | 11.89 USD under 21.64; headroom named (AFK-LOG.md:39, about 66 of 80 USD) | closed |
| T-36-45 | Elevation of privilege | a command-source session downloading and running code | high | mitigate | as T-36-24; that --deny reaches run-slim is measured by the denied gradlew attempts in real sessions | closed |
| T-36-46 | Tampering | a skill text change made without a failing case or a test | high | mitigate | Pins ship in each skill-text commit and pass (shipped-contract 87/87, loop-text 248/248); instruction rounds 1-7 pass; oracle check of the shipped text at 559b57c3 recorded in d2beffe2 (36-13-ORACLE-REVIEW.md:70-88): green-done.md checks 4 and 5 and the seam-order.md paragraph, verdict pass, nothing contradicts the book, two rules labelled skill policy, no copyright concern; the kind-leaf and SKILL.md lines of 3396cb59 and 559b57c3 point to or restate check 5. The plan's "before release" holds. Lars's order "before 36-14 re-runs their cases" (AFK-LOG.md:40) was not kept for R9b: see Residual R6 | closed |
| T-36-47 | Repudiation | a failing case left without a disposition | medium | mitigate | Measured at d2beffe2: 47 failing case-model pairs over the 329 graded results, each with a row (rows 46 and 47 added in 0870ef8e). Text to correct: FINDINGS.md:398 and :454 still say 45 rows, and rows 46 and 47 give passes (2/3) under the fails/runs column; the measured fails are 1/3 each (error-path skill-fired, run 3; reuse skill-fired and sibling-quiet-tddux-red, run 2) | closed |
| T-36-48 | Repudiation | a grader loosened to turn a failure green | high | mitigate | each grader fix carries a fixture and a red-first table test in the same commit (e.g. 00207a68 ran-typecheck-srvx.json, 26482260 ran-tests); check-cases fails a fixture whose fail evidence passes; -v2 pins hold (T-36-17); CR-01 and A1 made graders stricter | closed |
| T-36-49 | Information disclosure | FINDINGS.md quoting a path, an email or a non-ASCII byte | medium | mitigate | absolute paths in FINDINGS.md are all under D:/tmp/; no email-shaped token; ASCII; scanned by check-cases | closed |
| T-36-50 | Elevation of privilege | the re-run started without Lars's yes | high | mitigate | R9 (75 runs): "1-4: OK" item 3 names "The R9 re-run of plan 36-14" (FINDINGS.md:143, :170). R9b (rs9b, rs9bo; 12 runs, 2.69 USD at 559b57c3, started 16:50:13Z-16:51:42Z): no blocking checkpoint, no stub dry run, no part-log row; the Ledger row (:171) rests on "Claude's reading" of item 3, and :158 says a yes without Lars's words does not count. Closed by Lars's ruling: "1-6: OK", item 1, 2026-12-19T19:43Z, accepting R9b after the fact (36-AFK-LOG.md) | closed |
| T-36-51 | Denial of service | the re-run taking the phase past the cap | high | mitigate | R9 priced from measured spend (FINDINGS.md:225-235), 13.31 USD under 13.53; R9b 2.69 under 4.5; phase 77.67 USD under Lars's 80 | closed |
| T-36-52 | Tampering | a re-run measuring an unreviewed fix | medium | mitigate | R9 cells at 4a680afd, the commit that updated both review records. R9b cells at 559b57c3: round 7 (16:53Z) and the oracle check (d2beffe2, 17:26Z) came after the runs (16:50Z-16:51Z), but both passed with no text change and plugins/ at HEAD equals 559b57c3, so the R9b results describe the reviewed text that ships. Order: Residual R6 | closed |
| T-36-SC | Tampering | npm/pip/cargo installs | low | accept | Premise measured: no dependency added (tools/evals/package.json changed only its check script list), no lockfile changed; templates install sha256-checked lockfiles with `npm ci --ignore-scripts`; no session ran an install (782 Bash calls). No Accepted Risks Log entry | closed: accepted risk (Accepted Risks Log) |

*Status: open - closed - open, below high threshold (non-blocking)*
*Severity: critical > high > medium > low - only open threats at or above workflow.security_block_on count toward threats_open*
*Disposition: mitigate (implementation required) - accept (documented risk) - transfer (third-party)*

---

## Accepted Risks Log

| Risk ID | Threat Ref | Rationale | Accepted By | Date |
|---------|------------|-----------|-------------|------|
| AR-36-01 | T-36-03 | held-out bytes reach the session's machine only after it ends; premise measured in the register row | Lars, "1-6: OK", item 4 | 2026-12-19 |
| AR-36-02 | T-36-12 | the 19 new scaffold files hold no absolute or parent path; premise measured | Lars, "1-6: OK", item 4 | 2026-12-19 |
| AR-36-03 | T-36-SC | no dependency or lockfile changed and no session ran an install; premise measured | Lars, "1-6: OK", item 4 | 2026-12-19 |
| AR-36-04 | T-36-35 | slim sessions in auto mode send unlisted commands to the classifier; accepted for now, fix in backlog 999.10 with the npx.exe and npm.exe deny rules (Residual R1) | Lars, "1-6: OK", item 5 | 2026-12-19 |

---

## Residuals (outside the register)

- R1 (T-36-24, T-36-45): npx.exe and npm.exe sit on PATH in the vite-plus bin folder under the user profile, and the
  session gets PATH. Neither the command-source deny list nor the user deny list names them; such a call goes to the
  auto-mode classifier. Not used in any recorded run (0 of 782 Bash calls). Add `Bash(npx.exe *) Bash(npm.exe *)`
  (and mvn.cmd, pnpm.exe, deno.exe), with rows in the deny table test, before the suite runs again (999.10).
- R2 (T-36-24, T-36-35): sessions keep the real USERPROFILE and APPDATA (run-slim's environment allowlist), so an
  install the classifier approves would write outside the run folder (36-WAVE-3-4-AUDIT A1).
- R3 (WR-02, partly fixed): a `git ls-files` failure in the run folder still throws, so a paid run reads as died and
  needs a rerun.
- R4 (IN-01): a testPaths entry that matches no file would make tests_unchanged pass every run. Measured no effect:
  all 61 recorded pre.json list 8 or more test files.
- R5 (T-36-21): the not-open catalog, loop-prep catalog and Word Wrap cases are on the case-redesign list (999.10).
- R6 (T-36-46, T-36-52): Lars approved the 36-13 skill-text fixes on the condition that the oracle review them
  "before 36-14 re-runs their cases" (AFK-LOG.md:40). For 3396cb59 and 559b57c3 the oracle check (d2beffe2) came after
  R9b. It passed with no text change, so no shipped or measured text differs; whether the two commits count as R9
  fixes is VERIFICATION human item 3, for Lars.

## Unregistered Flags

- UF-1 (WR-01): the post step ran model-written code with no time limit. Fixed in 3820aba1 (120 s); the caveat about
  forked worker pools is inferred, not measured.
- UF-2: the phase changed shipped skill text after oracle consultations, and its register has no copyrighted-text row
  (Phase 35 had T-35-04 and T-35-11). Partly answered: the d2beffe2 oracle check found no copyright concern in
  green-done.md checks 4 and 5 and the seam-order.md paragraph at 559b57c3. The rest of the phase's shipped-text
  changes have no recorded similarity verdict; check-citations, check-provenance and check-names pass.

---

## Security Audit Trail

| Audit Date | Threats Total | Closed | Open | Run By |
|------------|---------------|--------|------|--------|
| 2026-12-19 | 53 | 45 | 8 (blocking: T-36-46, T-36-50; non-blocking: T-36-35, T-36-47, T-36-52 medium; T-36-03, T-36-12, T-36-SC low) | gsd-security-auditor |
| 2026-12-19 | 53 | 48 | 5 (blocking: T-36-50; non-blocking: T-36-35 medium; T-36-03, T-36-12, T-36-SC low) | gsd-security-auditor (re-audit at d2beffe2) |

Checks run at ed15296f, each test file alone with `node --test` from tools/evals (all pass): grade 56, post-session
10, integrity 33, aggregate 58, check-cases 66, cases 21, apply-suites 47, green-kinds 193, slim 69, templates 39,
regrade 8, run-set 93, shipped-contract 87, loop-text 248, check-skills 129. Checkers: check-cases OK (49 suites,
278 cases, 201 grader definitions, 202 fixtures), check-citations OK, check-provenance OK, check-names OK. No metered
command was run.

---

## Sign-Off

- [x] All threats have a disposition (mitigate / accept / transfer)
- [x] Accepted risks documented in Accepted Risks Log
- [x] `threats_open: 0` confirmed
- [x] `status: verified` set in frontmatter

**Approval:** Lars, "1-6: OK", 2026-12-19T19:43Z (T-36-50 accepted after the fact; AR-36-01..04 accepted).

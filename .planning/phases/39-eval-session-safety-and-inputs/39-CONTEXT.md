# Phase 39: Eval session safety and inputs - Context

**Gathered:** 2026-12-20 (`/gsd-discuss-phase 39 --analyze --auto`, Claude; no human in the loop)
**Status:** Ready for planning. D-02 and D-06 were UNRESOLVED; Lars, 2026-12-20, "1-2: OK" to Claude's recommendation
for both (D-02 Option A, D-06 option (a)).

<domain>
## Phase Boundary

Slim eval sessions refuse a command their suite does not allow (SEC-02), the command-source deny list refuses the
`.exe` and `.cmd` spellings (SEC-03), the post step's git calls run with `-c core.fsmonitor=false` (HARN-05), the srvx
apply suites move to a patched upstream srvx as new suite versions (INP-01) so the old lockfile's 25 Dependabot alerts
close (INP-02), and the gilded-rose kata lockfile is committed so a fresh clone stages a gilded-rose run (INP-03). All
of it lands before any eval in this milestone spends money. New capabilities belong in other phases.

</domain>

<decisions>
## Implementation Decisions

Every choice below was made by Claude under `--auto`. Each was rated for impact and confidence (GSD house rules,
`--auto` trap quadrant); the two in the trap quadrant stay UNRESOLVED and are not settled.

### SEC-02: which permission mode refuses

Trade-off (measured: `run-slim`'s `buildArgs` passes `--permission-mode auto` as a fixed value,
`~/.claude/references/slim-claude-p/slim-args.ts` lines 300-301; documented: Claude Code's modes include `dontAsk`,
which denies a call no allow rule covers instead of asking or classifying):

| Option | Pros | Cons |
|--------|------|------|
| A. `run-slim` takes an opt-in permission mode, default `auto`; this repo's eval runner passes `dontAsk` | Refusal by Claude Code itself; other callers of run-slim unchanged | Changes a user-scope tool (needs Lars's yes and its own document review, 2026-11-07 ruling); a run Lars approves must show the refusal |
| B. `run-slim` switches every session to `dontAsk` | One line | Changes every slim run on the machine, including runs that depend on the classifier |
| C. A catch-all deny rule built in this repo from the inverse of each suite's allow list | No user-scope change | A deny list cannot name every command; the same gap Residual R1 shows |

- **D-01:** The refusal comes from Claude Code's permission mode, not from more deny rules: Option C is declined,
  since a deny list is an enumerated set and SEC-02 is about the commands nobody listed.
- **D-02 (decided by Lars, 2026-12-20, "1-2: OK" to Claude's recommendation):** Option A. `run-slim` gains an opt-in
  permission mode, default `auto`; this repo's eval runner passes `dontAsk`. The run-slim change gets its own
  document review before it is accepted; the paid run that shows the refusal still waits for Lars's yes on count and
  cost. Background as recorded before the ruling: Option A (recommended) or B. Impact high: it changes the user-scope `run-slim.ts`,
  which every slim session on the machine uses. Confidence not high: `dontAsk` with `-p` has not been run here, and
  whether a slim session with `dontAsk` still runs every allowed command and still fires the plugin's skills is
  inferred. The roadmap already gates this: the run-slim change waits for Lars's yes and gets its own document
  review, and any session run that proves the refusal waits for his yes on count and cost. The planner plans Option A
  behind a `checkpoint:decision` before the run-slim edit. **Reversibility:** costly -- run-slim is shared by every
  slim caller and its tests.

### SEC-03: the `.exe` and `.cmd` spellings

- **D-03:** Add a deny rule and a table-test row for each executable the command-source list already refuses, in its
  `.exe` and `.cmd` forms where one exists (`npx.exe`, `npm.exe`, `pnpm.exe`, `yarn.exe`, `npx.cmd` and the rest the
  list lacks), in the existing deny list and its table test (`tools/evals/apply-suites.test.ts`, the refused list
  near lines 270-300). The pinned verbatim list grows; the test that pins it changes with it. Changing a pinned list
  changes the suites that pass it, so the affected suites get new versions under SEC-01's rule (D-05) unless the deny
  list is applied by the runner rather than stored in each suite -- the researcher checks which. Impact medium,
  confidence high (Residual R1 names the gap and the fix).

### HARN-05: post-step git calls

- **D-04:** Every git call in the post step gets `-c core.fsmonitor=false`, through one shared argument list so a new
  call cannot leave it out, with a test that fails when a post-step git call lacks it. Impact low, confidence high.

### INP-01: srvx re-target and suite versions

- **D-05:** New suite versions follow the repository's existing `-vN` convention (for example
  `apply-tddux-red-srvx-v2` becomes a new `-v3`, and `apply-tddux-green-srvx-checks` a new `-v2`), each pointing at a
  new template (`srvx-<commit>` style) with its own committed lockfile under `evals/tddux-apply/lockfiles/`. Old
  suites and their templates stay unchanged, so recorded runs keep their inputs (SEC-01). Impact medium, confidence
  high (it is the repository's own pattern).
- **D-07:** The upstream srvx commit is chosen by criteria, not fixed here: the earliest upstream commit at or after
  `a961c16` (the backlog's note: `undici ^8.12.3`) whose `package.json` admits patched `undici`, `cross-spawn` and
  `minimatch`, and whose fresh `npm install` lockfile has no open advisory for them (`npm audit`). The overlays
  (`overlays/srvx-checks-red`) must still apply and the suite's tests still run at that commit; the researcher
  checks both. Impact medium; confidence medium, but research settles it before planning, so it is not a trap.

### INP-02: closing the 25 alerts

Measured 2026-12-20 (`gh api .../dependabot/alerts`): no alert is open; the 25 on
`evals/tddux-apply/lockfiles/srvx/package-lock.json` are `dismissed` (the 28.1 audit's `tolerable_risk`), and 6 on
the rules-ab kata lockfile are `dismissed`. A dismissed alert is not a fixed one: it closes as fixed only when the
default branch no longer carries the vulnerable lockfile entries.

- **D-06 (decided by Lars, 2026-12-20, "1-2: OK" to Claude's recommendation):** option (a). Delete
  `lockfiles/srvx/package-lock.json` once no current suite uses it; old suites rerun only from a checkout of their
  commit. Background as recorded before the ruling: how the old lockfile leaves `main` while recorded runs keep their
  inputs. Options:
  (a) delete `lockfiles/srvx/package-lock.json` once no current suite uses it; the old suites' runs stay recorded,
  and the old lockfile stays in git history at its commit, so an old suite reruns only from a checkout of that
  commit; (b) keep it and treat "dismissed" as closed, which meets the letter of criterion 4 only if Lars reads
  dismissed as closed; (c) store eval-input lockfiles under a name Dependabot does not scan, which removes the alerts
  without fixing anything and hides real signals. Claude recommends (a). Impact high: it decides whether old suites
  still run from HEAD and how every eval-input lockfile is kept. Confidence not high: the reading of "recorded runs
  keep their inputs" (SEC-01) for a deleted input is Claude's, not Lars's.

### INP-03: gilded-rose lockfile

- **D-08:** Commit the kata's `TypeScript/package-lock.json` from emilybache/GildedRose-Refactoring-Kata at the pinned
  commit `3e0085bf`, byte-identical to sha256 `6257d845...388f15`, at
  `evals/tddux-apply/lockfiles/gilded-rose-ts/package-lock.json`, and set `lockfile.from` on every gilded-rose
  template in `evals/tddux-apply/templates.json`. The harness already supports `from` (`tools/evals/templates.ts`
  line 40, used by the srvx templates). A dry run from a fresh clone stages a gilded-rose case. Impact low, confidence
  high.
- **D-09:** Before committing that lockfile, run `npm audit` on it: a committed lockfile with vulnerable entries opens
  new Dependabot alerts, which this phase exists to avoid. Any it would open go to Lars under D-06's rule, not
  dismissed by Claude. Adding `from` may change a template's derived folder name (`templates.ts` line 111 hashes the
  template key); the researcher checks whether recorded runs refer to that name.

### After research (Lars, 2026-12-20, "1-2: OK" to Claude's recommendations)

- **D-10:** INP-03 goes ahead: commit the gilded-rose kata lockfile byte-identical to its pin, although `npm audit`
  finds 43 vulnerable packages in it and it will open about 47 Dependabot alerts after the merge to `main`
  (39-RESEARCH.md). Claude then hands Lars the exact `gh api` command to dismiss those alerts as `tolerable_risk`
  with the comment "Pinned eval input (sha256), installed only in throwaway folders under D:/tmp; nothing ships from
  it"; Lars runs the dismissal, Claude does not. This settles D-09's checkpoint.
- **D-11:** The run-slim change (D-02) also drops the `node_modules` Read-deny rules from offline sessions that are
  not in auto mode, and nothing else, because outside auto mode those rules refused harmless `cd sub && wc -l`
  commands (measured in `~/.claude` commit 6e1d9d2, 39-RESEARCH.md). The change gets its own document review before
  it is accepted (2026-11-07 ruling).

### After the paid run (Lars, 2026-12-20, "1: OK" to Claude's recommendation)

- **D-12:** Plan 39-05's red srvx runs had `npx --no vitest ...` and `npx --no tsc ...` refused under `dontAsk`, since
  the suites allow `Bash(npx vitest *)` and `Bash(npx tsc *)` only (evals/results/safety-39/FINDINGS.md). Option A:
  keep `dontAsk`, and the eval harness, not the suite files, also allows the equivalent spellings of each
  `Bash(npx <tool> *)` rule: `npx --no <tool>`, `npx --no -- <tool>`, `npm exec --no <tool>` and
  `npm exec --no -- <tool>`. Suite files and their pins stay as they are. A gap-closure plan in Phase 39, tested
  locally; a real session that shows it needs Lars's own yes on count and cost. Options B (new suite versions with
  wider allow lists) and C (back to auto mode) declined.
- **D-13 (Lars, 2026-12-20, "1: OK" to Claude's recommendation):** plan 39-06's Sonnet run called
  `./node_modules/.bin/vitest run ...`, which D-12 does not name, and was refused (evals/results/npx-no-39/FINDINGS.md).
  The harness also allows `./node_modules/.bin/<tool> *` and `node_modules/.bin/<tool> *` beside each
  `Bash(npx <tool> *)` rule: the same installed binary, with no npm option parsing. A small plan in Phase 39, test
  first, confirmed by one Haiku probe (about 0.01 USD, hard stop 0.10 USD).
- **D-14 (Lars, 2026-12-20, "1: OK" to Claude's recommendation (a) on review finding CR-01):** the red srvx v3 suites'
  `ran-tests` grader counts only `npx vitest` and `npm run vitest|dev`, not the spellings D-12 and D-13 allow. A v4
  pair, `apply-tddux-red-srvx-v4` and `apply-tddux-red-srvx-v4-invoke`, copies v3 byte for byte except a `ran-tests`
  grader with the pattern of `apply-tddux-green-srvx-checks-v2`; v3 stays frozen as graded (safety-39, npx-no-39), and
  v4 is held to the grader-pattern skill rows. Option (b), editing v3 in place, declined.

### Claude's Discretion

- Test names, file layout of new tests, and the order of plans, within the repository's conventions.
- Whether HARN-05 and SEC-03 share a plan.

</decisions>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Requirements and roadmap
- `.planning/REQUIREMENTS.md` -- SEC-02, SEC-03, HARN-05, INP-01, INP-02, INP-03
- `.planning/ROADMAP.md` Phase 39 (Spend and Outside-the-repository notes) and backlog 999.6, 999.7

### Earlier phases
- `.planning/milestones/v0.2.0-phases/36-green-evals/36-SECURITY.md` -- T-36-24, T-36-35, AR-36-04, Residual R1
- `.planning/milestones/tddux@0.1.1-phases/28.1-dependency-and-code-scanning-alerts/28.1-ALERTS-AUDIT.md` -- G7 (srvx
  alerts) and G8 (rules-ab kata)
- `.planning/milestones/tddux@0.1.1-REQUIREMENTS.md` -- SEC-01 (new suite versions keep recorded inputs)

### Code
- `tools/evals/apply-suites.test.ts` -- deny list pin and the refused-command table test
- `tools/evals/templates.ts` -- template schema, `lockfile.from`, the sha256 check, the template folder name
- `evals/tddux-apply/templates.json` -- srvx and gilded-rose templates
- `evals/tddux-apply/lockfiles/srvx/package-lock.json` -- the lockfile behind the 25 alerts
- `~/.claude/references/slim-claude-p/slim-args.ts` (user scope, outside the repo) -- `buildArgs`, fixed
  `--permission-mode auto`; `~/.claude/references/slim-claude-p.md` -- its rules (changes need their own review)

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- `lockfile.from` in `templates.ts`: copies a committed lockfile into the checkout and checks its sha256; INP-01 and
  INP-03 reuse it.
- The deny list table test in `apply-suites.test.ts`: SEC-03 adds rows to it.

### Established Patterns
- Suite versions as `-vN` folders; old versions are never edited (SEC-01).
- Templates keyed by kata and commit, lockfiles pinned by sha256.

### Integration Points
- `run-slim.ts` `buildArgs` (user scope) for SEC-02.
- The post step's git calls in `tools/evals/` for HARN-05.

</code_context>

<specifics>
## Specific Ideas

- Spend: INP-01's run and any run proving SEC-02's refusal wait for Lars's yes on count and cost (ROADMAP Phase 39).
- Free checks first: `--dry-run` staging, `npm audit`, the table tests.

</specifics>

<deferred>
## Deferred Ideas

- A baseline paid run on the new srvx suites beyond what INP-01 needs (Future Requirement, ROADMAP Phase 39).
- The 6 dismissed alerts on the rules-ab kata lockfile: outside this phase's requirements; D-06's ruling may apply to
  them later.

</deferred>

# Phase 40: Git-undo guard and oracle read ban - Context

**Gathered:** 2026-12-21 (`/gsd-discuss-phase 40 --analyze --auto`, Claude; no human in the loop)
**Status:** Ready for planning. Lars ruled on 2026-12-21: U2 (D-19) option (a), U5 (D-20) option (a), U3 (D-08)
confirmed, D-16 confirmed, and the arm probe's count and cost (D-01).

<domain>
## Phase Boundary

Two rules that live only in prose become enforced. The git-undo guard refuses a git command that discards uncommitted
work while a tddux doing step (`tddux-red`, `tddux-green`, `tddux-refactor`) runs, and never checks git outside a
step. The read ban refuses every caller other than `oracle` and `oracle-reviewer` when a tool call reaches `.oracle/`,
scrubs store paths from root-level searches, and leaves the two oracles reading with Read and Glob. Probes on
throwaway fixtures show both at work. New capabilities belong in other phases.

</domain>

<spec_lock>
## Requirements (locked via SPEC.md)

**12 requirements are locked.** See `40-SPEC.md` for full requirements, boundaries, and acceptance criteria.

Downstream agents MUST read `40-SPEC.md` before planning or implementing. Requirements are not duplicated here.

**In scope (from SPEC.md):**
- A git-undo guard active only inside a tddux doing step, its decision module with table tests, and its recovery
  point and message.
- A read-ban guard for `.oracle/` with the root-level search scrub, its decision module with table tests.
- The `turn.start` arm probe Lars approved in principle (2-3 Sonnet sessions, about 0.15-0.30 USD, after his yes on
  count and cost), and the probes for roadmap success criteria 1-4 on fixtures.
- README and agent-rule text that states what each guard does and misses.

**Out of scope (from SPEC.md):**
- An oracle hand-back overlap check, transcript rules and a curator agent.
- Changing the `oracle`/`oracle-reviewer` tool lists or prose.
- A permissions deny rule for `.oracle`.
- Running the guards through the eval harness or changing user-scope `run-slim.ts`.
- Changing the skills' undo instruction.
- The interactive consent screen and the user-scope install check (Phase 38 questions 7 and 8), unless the chosen
  load route needs them (see D-19).
- Deciding the release version.

</spec_lock>

<decisions>
## Implementation Decisions

Every choice below was made by Claude under `--auto` unless it quotes Lars. Each was rated for impact and confidence
(GSD house rules, trap quadrant). No question went to the `oracle` agent: hooks, mods and git behaviour are not in the
owned books (AGENTS.md rule, Lars 2026-12-20, "1-2: OK"). Evidence labels: measured (Phase 38 runs and files),
documented (the Claude Code 2.1.327 mod types file `D:/tmp/slim-claude-p/guard-spike-38/types/claude-code.d.ts`),
inferred (reasoning).

### Arm signal (U1)

Trade-off (documented in the types file; Phase 38 measured only that `skill.prompt` never reaches a user-tier mod):

| Signal | Pros | Cons |
|--------|------|------|
| `turn.start` `text` (main loop: no `agentId`) | Approved for the probe; reached the spike mod in every session (measured) | Raw text; whether a typed slash command's line or its expanded body arrives is unmeasured |
| `prompt.submit` `command.name` / `command.run` `command` | Structured skill name for a typed slash command (documented) | Whether `cc-plugin-sec-default` passes these on to a user-tier mod, as it did not for `skill.prompt`, is unmeasured |
| `tool.call` of the Skill tool | Only signal for a step the model starts itself; `tool.call` reached the mod every time (measured) | Never exercised: no Phase 38 session used the Skill tool |

- **D-01:** Plan 40-01 is the arm probe Lars approved: Lars, 2026-12-20, "1: OK" to Claude's recommendation that
  Phase 40's first plan probes arming on `turn.start` text, 2-3 Sonnet sessions, about 0.15-0.30 USD, run only after
  Lars's yes on count and cost when the phase reaches it. The probe's result picks the signal. No guard probe that
  depends on the arm starts before it (SPEC edge criterion). Count and cost approved: Lars, 2026-12-21, "5: OK" to
  "Plan 40-01, the arm probe: may it run once planned?" (2-3 Sonnet sessions, about 0.15-0.30 USD, hard stop
  0.40 USD; Claude posts the exact run plan before it starts).
- **D-02:** Claude's reading. The probe mod logs, in the same 2-3 sessions and at no added count or cost, the
  `turn.start` text, the `prompt.submit` `command` and the `command.run` `command` of each turn, and every Skill
  `tool.call` with its input. One session types `/tddux:tddux-green`; one asks the model to use the green skill without
  a slash, so a Skill tool call can appear. The arm then takes, for a typed command, the first of: a structured command
  name that reaches the mod, else the `turn.start` text; and for a model-started step, the Skill `tool.call`. Impact
  medium, confidence high (the logging costs no extra session).
- **D-03:** Disarm at the main-loop `turn.complete` (no `agentId`) and at `session.end` of any reason (measured
  placement, Phase 38). Arm state lives only in the mod's memory, never in a file: `--resume` and `--continue` start a
  new process with a fresh `session.start` (measured), so a resumed or continued session starts unarmed with no extra
  code. A git call earlier in the same turn than the skill's invocation runs unarmed; once armed, red, green and
  refactor handing off in that turn keep it armed. `tddux-coach` never arms.
- **D-04:** Claude's reading on U4 (a step inside a subagent). The arm state is a set keyed by loop. A main-loop step
  checks every git call of the session, subagents included, until the main-loop `turn.complete`. A Skill call for a
  doing skill made inside a subagent arms that `agentId` only, cleared at that agent's own `turn.complete` (documented:
  every hook hears an agent's end with `e.agentId`) or at `session.end`. This keeps R5 (nothing checked outside a step)
  and costs a set instead of a boolean. Covered by table tests on the step-window state, no dedicated paid probe. If
  the plan's free check of the types file shows a subagent's Skill call or `turn.complete` lacks its `agentId`, the
  subagent step goes into the README known-miss list instead. Impact medium, confidence medium-high.

### Mechanism and module layout

- **D-05:** Both guards are mods (`tool.call` hooks), not registered PreToolUse command hooks: a command hook costs a
  Node.js process per call (1162 ms median against 36 ms for a mod, measured in lz-oop), and the skill-frontmatter
  hook shape is ruled out by Lars, 2026-12-15: "If Git commands were denied whenever a tddux skill has been loaded,
  that would affect all other actions". No command-hook twin is written now; the decision modules stay free of the mod
  engine so one can be added later. Consequence: where the mod engine is off, neither guard runs; README and AGENTS.md
  say so.
- **D-06:** Each guard keeps its decision in a pure TypeScript module (erasable syntax) with a `node:test` `.test.ts`
  beside it; the hooks module only reads the event, calls the decision and returns `{ deny }` or `next(e)`. The
  decision parses command text and never runs it (SPEC canon breadcrumb).
- **D-07:** The guards' tests run in CI: a step in the existing `evals-check.yml` workflow runs `node --test` over the
  guard test files. The decision modules enter mutation testing under the milestone rule (100% at milestone end,
  heavy Stryker runs in the CI mutation workflow, the pinned Muir `node:test` runner). Claude's reading; reversible.

### Undo handling (U3)

Trade-off:

| Option | Pros | Cons |
|--------|------|------|
| A. Refuse every R2 form during a step | Files stay byte-identical (the cleanest R2 verdict); matches the skills' own "undo by hand" rule; no snapshot code, refs, timing or ignored-file gap | The model is blocked and may try a known-miss spelling; SPEC acceptance rows about a recovery message and two recovery points have no case |
| B. Snapshot then let it run (Phase 38 recipe, `refs/tddux/snapshots/<ms>-<seq>`) | Never blocks the model; recipe recovers four forms in the selftest (measured outside a mod) | A snapshot inside a `tool.call` hook was never exercised (38 Q5); unmeasured cost in large repositories; refs may hold uncommitted secrets; loses the staged split; `clean -x`/`-X` must still be refused |
| C. Mixed: refuse `stash` and `clean`, snapshot the rest | Model keeps the common undos | Both code paths, both test sets, still carries every cost of B |

- **D-08:** Option A, confirmed by Lars, 2026-12-21, "U3: OK" to Claude's recommendation. During a step the guard refuses every form R2
  names and takes no recovery point. The refusal text says to put the files back by hand, as the step's own rule says,
  and names no other spelling to try. R3 then holds as written: no undo is let run, and an undo the guard cannot make
  recoverable is refused. The SPEC acceptance rows that presume an undo let run (the recovery command in the message,
  two recovery points in one step) are recorded as not applicable in verification, with this decision as the reason.
  Impact high (shipped behaviour if U2 picks the plugin), confidence medium-high. **Reversibility:** reversible --
  Option B adds the Phase 38 snapshot module behind the same decision; nothing shipped depends on A.
- **D-09:** The undo set is R2's list. The classifier also catches `git checkout-index` with `-f` or `-a` and
  `git read-tree -u` (a subcommand rule each); it leaves as named known misses a variable holding git, a git alias, a
  wrapper script, a string-built command, `git show ... > file`, a Monitor command's streamed output, and a subagent
  that outlives the main turn after a main-loop step. Claude's reading.
- **D-10:** Command parsing: split on `;`, `&&`, `||`, `|` and newlines; recognise git as `git` or `git.exe` in any
  case, a full path ending in either, after `env`, `command`, `rtk` or `NAME=value` prefixes, with `-C`, `--git-dir`,
  `--work-tree` and `-c k=v` before the subcommand, and quote-split names; descend into the payload of `bash -c`,
  `sh -c`, `pwsh -c`/`-Command`, `node -e` and `$(...)` only. A quoted argument of any other command (a
  `git commit -m "do not git reset"` message) is never read as a command, which fixes the 2026-12-15 false catch. The
  same parser runs on the PowerShell tool's `command`. Start from the 2026-12-15 `findUndo`
  (`D:/tmp/slim-claude-p/skill-hook-spike/`) and Phase 38's `undo-forms.ts`, copied in and rewritten under D-06.
- **D-11:** The guard writes its log (one JSON line per hooked event: event, loop, armed, verdict, tool) only when a
  log folder is configured; the shipped default is no log. The probes turn it on, so R1's verdicts come from that log,
  never from the model's report. The planner picks the switch from the mod API (`$.fs`, `$.config`). The log never
  holds file content.

### Read ban

- **D-12:** One plugin in this repository, `.claude/mods/oracle-firewall/`, registers two hooks: the guard on every
  `tool.call` of every loop, and the scrub after Glob, Grep, Bash, PowerShell and Monitor run. One plugin instead of
  the peers' two, since both hooks share the store-path module and this repository has one store. Claude's reading.
- **D-13:** The guard follows the Phase 38 study's choice: caller type from `$.agent.list()` by the event's `agentId`;
  the main loop (no id), an id the list does not name, and an empty or failed list are non-oracle callers; `oracle`
  and `oracle-reviewer` pass only with Read and Glob; path fields of file tools, the command of Bash, PowerShell and
  Monitor, and every string of other tools' input are judged; message tools (Agent, SendMessage, SubagentHandback and
  the rest of the peers' message-tool list) are not inspected. The store pattern is `.oracle` with no letter, digit,
  `-` or `_` on either side, case-insensitive, with `/` or `\` separators. The refusal text names the routes: ask
  `oracle` with a question and one book's index path, or gate a draft with `oracle-reviewer`; it carries no store text.
- **D-14:** Fail closed for store-naming calls only (R10): the `.catch` denies when the store pattern matches the
  serialized tool input, and passes the call otherwise, so a broken decision module does not lock out every call. No
  exempt paths: this repository has no store listing file known here and no store tools.
- **D-15:** The scrub uses OOdour's wider line rule: a Glob or Grep line naming a store path anywhere is dropped; a
  shell call's whole output is withheld when any line names a store path. It skips calls that named the store (those
  were already refused for non-oracles, and the oracles' own Globs stay whole). Store text printed with no path
  (`rg --no-filename`, `cat` of a copied file) and streamed Monitor lines are named known misses.
- **D-16:** Enabled through a new committed `.claude/settings.json`: `extraKnownMarketplaces` with a `directory`
  source at `.claude/mods`, a marketplace named `tddux-dev` (never `tddux`, Phase 38 Pitfall 5), and `enabledPlugins`
  `oracle-firewall@tddux-dev`. A project-scope directory marketplace loads only in a trusted folder and then installs
  headlessly with no consent question (measured, Phase 38 s5 and s6); this repository's folder is trusted (inferred:
  Lars works in it daily). `claude plugin validate .` must still pass. Lars, 2026-12-21, "1. D-16: OK" to Claude's
  recommendation of the committed settings file over his untracked `.claude/settings.local.json`.
- **D-17:** The read ban is written down in `AGENTS.md` (a short section: what it refuses, the routes, the known
  misses, and the recovery when the guard itself is broken: Lars restores the guard's file from a terminal outside the
  session). The two oracle agent files are not edited (ORCL-03, SPEC out of scope). Consequence for this repository's
  own work: any Bash or PowerShell command naming `.oracle` is refused once the ban is on, so plans and checks search
  with the Grep tool from a path outside the store; the auto-memory note that `ls -l` on the store is safe becomes
  wrong and is updated when the ban lands.

### Probes

- **D-18:** Probes run on a copy of the Phase 38 harness (`D:/tmp/slim-claude-p/guard-spike-38/`: `run-spike.ts`,
  `readout.ts`, `user-state.ts`, `slot-guard.ps1`) in a new run folder `D:/tmp/slim-claude-p/guard-40/`, not through
  `run-slim` (it disables hooks). Each guard loads with `--plugin-dir` (it loaded headlessly with no trust step in
  Phase 38 s1-s4, measured), so no trust key is set. Sonnet 5.5, one session at a time in a heavy-lock slot of at most
  30 minutes, cost from each run's own usage record, a ledger with a running sum and a hard stop. Three probe sets, in
  order, each priced in its plan and started only after Lars's yes on its count and cost: (1) the arm probe (D-01);
  (2) git-undo probes on throwaway repositories (arm and disarm with `/clear`, `--resume` and `--continue`, one probe
  per undo group, reads inside a step, `checkout --` after a step); (3) read-ban probes in a fixture repository whose
  `.oracle/` holds only a canary file, with copies of the two oracle agent files (one probe per tool for a non-oracle
  caller, a root `Glob` and `rg -uu`, and one read each by `oracle` and `oracle-reviewer`). A declined set leaves its
  success criterion "not verified".

### Claude's Discretion

- File names inside each guard folder, the log line schema, test layout, and the refusal wording beyond the routes it
  must name.
- Whether the git-undo decision module and the read-ban store-path module share a command splitter (they live apart;
  sharing is allowed only if U2 puts both in this repository).

</decisions>

<for_lars>
## For Lars

### U2: where the git-undo guard ships -- decided by Lars (D-19)

- **D-19:** Option (a), the git-undo guard ships in `plugins/tddux` as a plugin mod, idle until a step arms it, with
  one user-scope install check and an idle-overhead measurement in the git-undo probe set. Lars, 2026-12-21, "1. U2:
  OK" to Claude's recommendation (a), after asking how the guard is built and noting that plugin hooks are active in
  every user session. Earlier options: (a) inside `plugins/tddux` as a plugin mod, which makes the next release 0.3.0 by
  semver, puts the guard in Phase 43's measured text, and needs a user-scope marketplace load that is still only
  inferred (Phase 38 question 8); (b) in this repository's `.claude/mods/` only, which protects sessions here, where
  the tddux plugin is disabled and run-slim drops hooks, so it protects almost nothing; (c) at user scope under
  `~/.claude`, which protects Lars's sessions only and needs a user-scope change with its own review. Claude's
  recommendation: (a), since the rule exists to protect users' uncommitted work and only (a) reaches users; add one
  user-scope install check to the git-undo probe set so the load route is measured before release. **Reversibility:**
  one-way for (a) once released (a published plugin surface); reversible for (b) and (c).

### U5: whether the read ban also refuses Lars's own `!` commands -- decided by Lars (D-20)

- **D-20:** Option (a), a `!` command is treated like any main-loop call; store upkeep happens in a terminal outside
  Claude Code. Lars, 2026-12-21, "U5: OK" to Claude's recommendation (a). Background: the 2.1.327 types file does not say whether a `!` command passes through `tool.call`, and a
  headless probe cannot type one. Options: (a) treat a `!` command like any main-loop call (refused if it names the
  store), and keep store upkeep in a terminal outside Claude Code; (b) exempt `!` commands, only if a field on the
  event tells them apart from the model's calls, which needs code and a check that a model cannot set that field;
  (c) leave it open and document whatever happens. Claude's recommendation: (a), the fail-safe default that needs no
  code; Lars runs `! ls .oracle` once in an interactive session after the ban lands, and AGENTS.md records the result
  and where store upkeep happens.

### U3: refuse or snapshot -- decided as Claude's reading, for Lars to confirm (D-08)

- Options: (A) refuse every undo form during a step; (B) snapshot with Phase 38's recipe and let the undo run;
  (C) refuse some forms and snapshot the rest. Claude's recommendation: (A). It keeps files byte-identical, matches the
  skills' own "undo by hand" rule, and avoids the never-exercised snapshot inside a hook, its cost in large
  repositories and refs that can hold secrets; the price is that the SPEC's recovery-message rows have no case.
  Planning proceeds on (A) unless Lars picks otherwise.

</for_lars>

<canonical_refs>
## Canonical References

**Downstream agents MUST read these before planning or implementing.**

### Phase specification
- `.planning/phases/40-git-undo-guard-and-oracle-read-ban/40-SPEC.md` -- Locked requirements -- MUST read before
  planning; the UNRESOLVED list U1-U5 this context answers.
- `.planning/ROADMAP.md` Phase 40 -- goal, success criteria, First plan (Lars's "1: OK"), Spend.
- `.planning/REQUIREMENTS.md` -- GUARD-02, GUARD-03, ORCL-02, ORCL-03.

### Phase 38 evidence
- `.planning/phases/38-guard-spike-and-oracle-study/38-SPIKE-FINDINGS.md` -- arm and disarm placement, `skill.prompt`
  skip, snapshot recipe and limits, marketplace load, questions for Phase 40.
- `.planning/phases/38-guard-spike-and-oracle-study/38-ORACLE-STUDY.md` -- "What this repository takes" and "Read-ban
  guard choice".
- `.planning/phases/38-guard-spike-and-oracle-study/38-RESEARCH.md` -- Pitfall 1 (trust), Pitfall 5 (name collision),
  Pattern 5 (snapshot).
- `D:/tmp/slim-claude-p/guard-spike-38/` -- harness to copy (D-18), spike mod `plugin/hooks/register.ts` as a mod
  format source, `types/claude-code.d.ts` (events `turn.start`, `prompt.submit`, `command.run`, `turn.complete`,
  `tool.call`), `undo-forms.ts`.
- `D:/tmp/slim-claude-p/skill-hook-spike/` -- `FINDINGS.md` (2026-12-15 catch and miss lists), `evasions.ts`.

### Files the phase changes
- `README.md` line 115 -- the statement R11 replaces.
- `AGENTS.md` -- where the read-ban section goes (D-17).
- `.claude/agents/oracle.md`, `.claude/agents/oracle-reviewer.md` -- read only; not edited.
- `.github/workflows/evals-check.yml` -- the CI step for the guard tests (D-07).
- `evals/results/green-36/FINDINGS.md` section Undo hashes -- why probes do not use run-slim.

</canonical_refs>

<code_context>
## Existing Code Insights

### Reusable Assets
- Phase 38 spike mod (`plugin/hooks/register.ts`, `hooks.json` with `{ "modules": ["./register.ts"] }`): event
  logging through `$.fs.write`, `$.process.run`, the plugin layout a mod needs.
- 2026-12-15 `findUndo` and its evasion list: the starting classifier and the first table-test rows.
- Phase 38 `readout.ts`, `user-state.ts`, `slot-guard.ps1`: probe ledger, user-state compare, heavy-lock slot.

### Established Patterns
- TypeScript in erasable syntax run by Node.js with `.test.ts` beside it (`tools/evals`); CI runs
  `npm --prefix tools/evals run check`.
- Nuenen and OOdour `oracle-guard`/`oracle-scrub` mods (read only through the study record, never their stores).

### Integration Points
- New `.claude/settings.json` and `.claude/mods/` (none committed today; `git ls-files .claude` lists only the two
  agent files).
- `plugins/tddux/` gains `hooks/` only if U2 picks (a); `claude plugin validate .` must pass either way.
- `.worktreeinclude` copies `.oracle/` into worktrees; the store pattern matches those copies.

</code_context>

<specifics>
## Specific Ideas

- The arm probe's typed-command session and model-started session are the two shapes that pick the signal; `/clear`,
  `--resume` and `--continue` belong to the git-undo probe set, which proves the disarm on a real armed state.
- A typed command submitted while a turn runs fires `prompt.submit` at Enter with the running turn's id (documented);
  the arm must take effect for the turn that runs the skill, not the one already running.

</specifics>

<deferred>
## Deferred Ideas

- Command-hook twin of either guard, for sessions without the mod engine (D-05).
- Oracle hand-back overlap check, transcript rule, curator agent (SPEC out of scope; 38-ORACLE-STUDY.md items 9-10).
- Phase 38 question 7 (interactive consent screen), unless U2 (a) makes it needed for the release.

</deferred>

---

*Phase: 40-git-undo-guard-and-oracle-read-ban*
*Context gathered: 2026-12-21*

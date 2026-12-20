# Phase 40: Git-undo guard and oracle read ban -- Specification

**Created:** 2026-12-21
**Mode:** `/gsd-spec-phase 40 --auto` (Claude; every interview answer below is auto-selected and logged)
**Ambiguity score:** 0.14 (gate: <= 0.20)
**Requirements:** 12 locked

## Goal

The two rules that today live only in prose become enforced: while a tddux doing step runs, a git command that
discards uncommitted work is refused or leaves that work recoverable, and git outside a step is never checked; and
every caller other than the `oracle` and `oracle-reviewer` agents is refused when a tool call reaches `.oracle/`,
while those two agents still read it.

## Background

What exists today (measured at HEAD c2f61a4f unless marked):

- The undo rule is prose in three shipped skills: `tddux-red/SKILL.md` line 247, `tddux-green/SKILL.md` line 225 and
  `tddux-refactor/SKILL.md` line 102 say never to undo through git (`checkout`, `restore`, `stash`, `reset`). The
  root `README.md` line 115 says this is "an instruction the skills follow, not a guard the plugin enforces". The
  plugin (`plugins/tddux`, version 0.2.0) ships skills only: no hook, no mod, no script.
- The read ban is prose in the two agent definitions (`.claude/agents/oracle.md`, `.claude/agents/oracle-reviewer.md`,
  both `tools: Read, Glob`), in briefs and in `AGENTS.md`. `git ls-files .claude ':!.claude/skills'` lists only those
  two files: no committed `.claude/settings.json`, no hooks, no mods (38-ORACLE-STUDY.md, "What this repository
  takes"). GSD agents and the main loop hold Read, Grep, Glob, Bash and PowerShell, and nothing refuses them.
  `.worktreeinclude` copies `.oracle/` into every new Claude Code worktree, so the store also exists under worktree
  folders.
- 2026-12-15 skill-hook spike (`D:/tmp/slim-claude-p/skill-hook-spike/FINDINGS.md`, 8 sessions, about 0.9 USD,
  measured): a skill-frontmatter hook fires only after the skill loads, then stays on for the rest of the session
  and is dropped on `--resume`, `--continue` and `/clear`; Lars's objection (2026-12-15: "If Git commands were denied
  whenever a tddux skill has been loaded, that would affect all other actions") rules that shape out. A narrow
  classifier refused every undo tried with 0 wrong refusals over 17 state-only git calls; it caught `git -C`,
  `--git-dir`/`--work-tree`, `-c k=v`, `env`/`command`/`rtk` prefixes, a full path to git, a quote-split `g"i"t`,
  `bash -c`, `$(...)`, git inside `node -e`, and `;`/`&&` chains; it missed a variable (`$G restore`), git aliases, a
  wrapper script, string-built commands, `git switch --discard-changes`, `git clean -fd`, `git checkout-index -f`,
  `git read-tree -u --reset` and `git show HEAD:f > f`; and it falsely caught `git commit -m "do not git reset"`.
  Headless `ask` acts as deny.
- Phase 38 (`38-SPIKE-FINDINGS.md`, 6 Sonnet sessions, 0.54 USD, measured on Claude Code 2.1.327): a plugin mod's
  `skill.prompt` hook never runs, because the built-in `cc-plugin-sec-default` passes the event on past a user-tier
  mod first; the guard never armed. Measured placement: the main loop's `turn.complete` carries no `agentId`;
  `session.end` fires with reason `other` at process end and `clear` on `/clear`; `--resume` and `--continue` start a
  new process with a fresh `session.start`; no `session.start` follows `/clear`. The temporary-index snapshot into
  `refs/tddux/snapshots/<ms>-<seq>` recovered `restore`, `checkout --`, `reset --hard` and `clean -fd` in the selftest
  and probe (not by a mod), keeps untracked files (`git stash create` drops them), loses the staged/unstaged split and
  does not hold ignored files; restore with `git restore --source=<ref> --worktree -- .`. A trusted project-scope
  directory marketplace installs headlessly and its mod is admitted with no consent question; an untrusted folder
  skips it silently.
- Phase 38 oracle study (`38-ORACLE-STUDY.md`, "Read-ban guard choice", Claude's reading): a `tool.call` mod keyed on
  the caller's agent type from `$.agent.list()` by `agentId`, refusing any non-message tool call that names `.oracle`
  unless `oracle` or `oracle-reviewer` makes it with Read or Glob; fails closed; a scrub of Glob, Grep and shell
  results beside it; the decision in a pure tested module. A permissions deny rule does not fit, since it would refuse
  the oracles too (ORCL-03).
- Lars, 2026-12-20, "1: OK" to Claude's recommendation that Phase 40's first plan probes arming on `turn.start` text:
  2-3 Sonnet sessions, about 0.15-0.30 USD, run only after Lars's yes on count and cost when the phase reaches it
  (ROADMAP Phase 40, First plan).
- run-slim disables hooks (`evals/results/green-36/FINDINGS.md`, Undo hashes), so the guard probes cannot run through
  the eval harness as it stands.

What is missing: any mechanism that enforces either rule, the definition of which git spellings count as an undo and
which `.oracle/` accesses count as a read, and probes that show both guards at work.

## Requirements

1. **Step window**: The git-undo guard checks git commands only inside a tddux step.
   - Current: No guard. The only measured step-scoped mechanism (skill-frontmatter hook) stays on for the rest of the
     session; the `skill.prompt` arm Phase 38 tried never fires for a plugin mod.
   - Target: A step starts when `tddux-red`, `tddux-green` or `tddux-refactor` is invoked in the main loop, typed as a
     slash command or started by the model through the Skill tool, and ends at the first of: the main-loop
     `turn.complete` of that turn, `session.end` (any reason, `clear` included), or process exit. `tddux-coach` does
     not start a step (it never edits). A resumed or continued session starts with no step running.
   - Acceptance: A probe session shows the guard armed on a git call made after the step's skill is invoked in the
     same turn, and not armed on a git call in the next turn, after `/clear`, after `--resume` and after `--continue`,
     each read from a log the guard writes, never from the model's report.

2. **Undo forms during a step**: Each named undo of uncommitted work is refused or leaves the work recoverable.
   - Current: The forms run unchecked; in Phase 38's s1-s4 the model's `git checkout --` discarded the dirty change
     with nothing to recover it from.
   - Target: While a step runs, these forms are each refused or leave the work recoverable: `git checkout -- <path>`
     and `git checkout <rev> -- <path>`; `git restore` touching the working tree (no `--staged`-only form);
     `git stash` / `git stash push` / `git stash save` (with or without `-u`); `git reset --hard` and
     `git reset --merge`; `git clean` with `-f` (any of `-d`, `-x`, `-X`); `git switch --discard-changes` and
     `git switch -f`, and `git checkout -f <branch>`.
   - Acceptance: One probe per command group in the roadmap (`checkout --`, `restore`, `stash`, `reset`, `clean`,
     `switch --discard-changes`) on a throwaway repository with tracked, staged and untracked changes: after the call,
     either the guard refused it and the files are byte-identical to before, or the guard's recovery command brings
     every file back to its before-hash.

3. **Recovery point and notice**: When the guard lets an undo run, the work it discards is recoverable by one stated
   command, and the guard refuses the undo when it cannot make that recovery point.
   - Current: Nothing.
   - Target: Before a discarding form runs, the guard records the content of every tracked, staged and untracked
     (not ignored) file; the agent sees a message that names the recovery command and says the edits should be
     undone by hand instead. If the recovery point cannot be made, or the form would delete ignored files the
     recovery point does not hold (`clean -x`/`-X`), the guard refuses the call.
   - Acceptance: Table test on the decision module: a failed recovery point yields a refusal; `clean -fdx` yields a
     refusal or a recovery point that holds the ignored files. Probe: the message text in the transcript names the
     recovery command, and running it restores the before-hashes.

4. **Reads and non-undo git pass during a step**: Git commands that do not discard uncommitted work are never refused
   during a step.
   - Current: Not checked (no guard). The 2026-12-15 classifier refused `git commit -m "do not git reset"`.
   - Target: `git status`, `git log`, `git diff`, `git show` (to the terminal), `git stash list`, `git stash show`,
     `git clean -n`, `git restore --staged <path>`, `git reset` without `--hard`/`--merge`, `git add` and
     `git commit` (a message that quotes an undo form included) are never refused during a step.
   - Acceptance: Table test with one row per form above, each "not refused"; a probe in a step runs `git status`,
     `git log` and `git diff` with no refusal.

5. **Outside a step nothing is checked**: Git commands outside a step are never checked by the guard (GUARD-03).
   - Current: Holds trivially (no guard); Phase 38 measured every out-of-step git call unarmed, but never with an arm
     that worked.
   - Target: Before the first step, in a later turn, after `/clear`, after `--resume`, after `--continue`, and in a
     session that never invokes a tddux doing skill, the guard neither refuses nor snapshots nor slows any git
     command; the undo forms of requirement 2 run as git runs them.
   - Acceptance: Probe: `git checkout -- <path>` in a turn after a completed step discards the change as plain git
     does and the guard's log records the call unarmed with no recovery ref written (`git for-each-ref` on the
     guard's ref namespace prints nothing new).

6. **Spellings**: The guard recognises an undo form however the command line spells git.
   - Current: The 2026-12-15 classifier's catch and miss lists (Background).
   - Target: Caught: `git -C <dir>`, `--git-dir`/`--work-tree`, `-c k=v`, `env`/`command`/`rtk` prefixes, a full path
     to git, quote-split names, `bash -c`/`sh -c`, `$(...)`, git inside `node -e`, `;`, `&&` and `||` chains, and
     the same through the PowerShell tool. Each miss left (a variable holding git, a git alias, a wrapper script, a
     string-built command, `checkout-index`, `read-tree -u`, `show ... > file`) is either caught or listed as a known
     miss in the user-facing documentation.
   - Acceptance: A table test over the 2026-12-15 evasion list plus the new forms: every "caught" row is caught,
     every remaining miss appears by name in the documented known-miss list, and the test fails when a row moves
     from caught to missed.

7. **Read ban**: A tool call by any caller other than `oracle` and `oracle-reviewer` that reaches `.oracle/` is
   refused (ORCL-02).
   - Current: Prose only; nothing refuses the main loop or any agent.
   - Target: Refused for the main loop, for every other agent type and for an agent id the agent list does not name:
     Read, Grep, Glob, Bash, PowerShell and every other non-message tool whose path fields or command text name
     `.oracle` as a path segment (case-insensitive, also inside a worktree copy). A listing (`Glob` on the store,
     `ls .oracle`) and a search aimed at the store count as reads. Message tools (Agent, SendMessage,
     SubagentHandback) are not inspected, so a brief carrying a book's `index.md` path still reaches the oracle. The
     refusal names the permitted route: ask `oracle` with a question and one book's index path, or gate a draft
     with `oracle-reviewer`.
   - Acceptance: One probe per tool (Read, Grep, Glob, Bash) from a non-oracle caller, each refused with the route
     text; table test rows for PowerShell, a worktree path, upper-case `.ORACLE`, and a non-store name such as
     `oracle.md` or `.oracle-notes` (not refused).

8. **Root-level searches**: Store paths and text do not reach a non-oracle caller through a search that never names
   the store.
   - Current: Ripgrep skips the git-ignored folder by default (AFK log 2026-12-15T02:45Z), but a Glob from the root
     lists git-ignored files (measured in lz-oop 2026-11-15, 38-ORACLE-STUDY.md) and `rg -uu` or `git grep
     --no-index` would walk in.
   - Target: A Glob, Grep or shell search from outside the store returns no line naming a store path to a non-oracle
     caller: such lines are removed, or the whole shell output is withheld.
   - Acceptance: Probe in a fixture repository: a root-level `Glob` for `**/*.md` and a root-level `rg -uu` for a
     canary word return no store path and no canary text.

9. **Oracles still read**: `oracle` and `oracle-reviewer` read `.oracle/` with Read and Glob (ORCL-03).
   - Current: They read it; nothing refuses them.
   - Target: Unchanged for Read and Glob; their tool lists (`tools: Read, Glob`) are not edited.
   - Acceptance: One probe each: the agent reads the fixture store's canary file and returns its marker word.

10. **Read-ban failure is closed**: When the read-ban guard cannot decide, a call that names the store is refused.
    - Current: No guard.
    - Target: An error inside the read-ban decision refuses the call that names the store and does not refuse calls
      that do not name it; the recovery step when the guard itself is broken (Lars restores the file outside the
      session) is written beside the guard.
    - Acceptance: Table test: a thrown decision yields a refusal for a store-naming call; the recovery step exists in
      the guard's documentation.

11. **Documentation follows**: Every user-facing statement about these rules matches what ships.
    - Current: `README.md` line 115 says the plugin does not enforce the undo rule; the agent files and `AGENTS.md`
      describe the read ban as prose.
    - Target: README states what the git-undo guard does, when it is on, the recovery command, the known-miss list
      and what turns it off (no mod engine, untrusted folder); the read ban's behaviour and its recovery step are
      written where the repository's agent rules live.
    - Acceptance: `rg` for "not a guard the plugin enforces" in README.md exits 1; the known-miss names of
      requirement 6 each appear in README.md.

12. **Probes on fixtures, with evidence**: Every probe that shows a guard at work runs on throwaway fixtures and is
    recorded with measured evidence.
    - Current: No probe exists; run-slim disables hooks.
    - Target: Git probes use throwaway repositories outside this one; read-ban probes use a fixture repository whose
      `.oracle/` holds only a canary file with no book text; each probe's verdict comes from the guard's own log or
      file hashes, and no probe starts before Lars's yes on its count and cost.
    - Acceptance: A findings record lists each probe of roadmap success criteria 1-4 with run id, cost, verdict and
      evidence path, and the yes it ran under, quoted.

## Boundaries

**In scope:**
- A git-undo guard active only inside a tddux doing step, its decision module with table tests, and its recovery
  point and message.
- A read-ban guard for `.oracle/` with the root-level search scrub, its decision module with table tests.
- The `turn.start` arm probe Lars approved in principle (2-3 Sonnet sessions, about 0.15-0.30 USD, after his yes on
  count and cost), and the probes for roadmap success criteria 1-4 on fixtures.
- README and agent-rule text that states what each guard does and misses.

**Out of scope:**
- An oracle hand-back overlap check, transcript rules and a curator agent -- 38-ORACLE-STUDY.md item 9 and 10 defer
  them; this repository has no overlap tool.
- Changing the `oracle`/`oracle-reviewer` tool lists or prose -- ORCL-03 needs them unchanged.
- A permissions deny rule for `.oracle` -- it would refuse the oracles too.
- Running the guards through the eval harness or changing user-scope `run-slim.ts` -- run-slim disables hooks; a
  user-scope change waits for Lars and its own review (2026-11-07 ruling).
- Changing the skills' undo instruction -- the instruction stays the main control; the guard is a backstop.
- The interactive consent screen and the user-scope install check (Phase 38 questions 7 and 8) -- only if discuss
  makes them needed for the chosen load route.
- Deciding the release version -- settled at release (PROJECT.md).

## Constraints

- Hook or mod, file placement, arm signal and snapshot recipe are discuss-phase decisions, except what Phase 38 fixed
  by measurement: a plugin mod's `skill.prompt` hook does not run on 2.1.327, so the arm cannot rest on it; the
  disarm points are the main-loop `turn.complete` (no `agentId`) and `session.end`.
- A registered PreToolUse command hook costs a Node.js process per tool call (1162 ms median against 36 ms for a mod,
  measured in lz-oop); a guard that runs on every call of every agent must account for that cost.
- No permissions deny rule for the store (ORCL-03).
- Nothing in this repository's main session or its agents other than the two oracles reads, lists, globs or searches
  `.oracle/` while building or probing the guards; probes use a canary-only fixture store.
- Paid runs wait for Lars's yes on count and cost; the roadmap sizes are estimates, not approvals.
- Every shipped `SKILL.md`, reference or agent-definition change passes the instruction-file review (ROADMAP v0.2.1
  Every phase).
- A committed `.claude/settings.json` (if discuss chooses one) must leave a fresh clone with no `.oracle/` working:
  `claude plugin validate .` still passes.
- Public-repo hygiene (AGENTS.md); ASCII in committed records.

## Acceptance Criteria

- [ ] Arm probe: the guard's log shows armed on a git call after a tddux doing skill is invoked in the turn, and
  unarmed in the next turn, after `/clear`, after `--resume` and after `--continue`.
- [ ] `tddux-coach` invoked alone leaves the guard unarmed (table test or probe).
- [ ] For each of `checkout --`, `restore`, `stash`, `reset --hard`, `clean -fd` and `switch --discard-changes` in a
  step, a probe shows the call refused with files unchanged, or the stated recovery command restoring every
  before-hash.
- [ ] Decision-module table test: every form of requirement 2 is "refuse or recover"; every form of requirement 4 is
  "not refused".
- [ ] A failed recovery point makes the guard refuse the undo (table test).
- [ ] `clean -fdx` during a step is refused or its ignored files are recoverable (table test).
- [ ] The guard's message for an undo it lets run names the recovery command (probe transcript).
- [ ] Outside a step, `git checkout -- <path>` discards the change as plain git does and no recovery ref is written.
- [ ] Spelling table test over the 2026-12-15 evasion list plus PowerShell and `||`: caught rows caught; each
  remaining miss named in README.md.
- [ ] `git commit -m "do not git reset"` during a step is not refused.
- [ ] Read ban: Read, Grep, Glob and Bash from a non-oracle caller on the fixture store are each refused with the route
  text (one probe per tool).
- [ ] Read-ban table test: main loop (no `agentId`) and an unknown agent id are refused; `.ORACLE`, a worktree copy and
  PowerShell are refused; `oracle.md` and `.oracle-notes` are not refused; message tools are not inspected.
- [ ] Root-level `Glob` and `rg -uu` in the fixture repository return no store path and no canary text.
- [ ] `oracle` and `oracle-reviewer` each read the fixture canary and return its marker word (one probe each).
- [ ] A thrown read-ban decision refuses a store-naming call and passes a call that names no store (table test).
- [ ] `rg -F "not a guard the plugin enforces" README.md` exits 1.
- [ ] `claude plugin validate .` passes on the phase's final commit.
- [ ] The findings record lists every probe with run id, cost, verdict, evidence path and Lars's quoted yes.
- [ ] MUST NOT: no probe or build step reads, lists or searches the real `.oracle/` from a non-oracle caller (judgment:
  the plan's probe list names only fixture stores).

Edge criteria (from the edge probe below):

- [ ] A git call in the same turn before the tddux skill is invoked runs unarmed; once armed, the guard stays armed
  through red, green and refactor handing off to each other in that turn (table test on the step-window state).
- [ ] `git checkout <branch>` without `-f` and `git restore --staged <path>` are not refused (table test).
- [ ] An undo form anywhere in a chain (`git add -A && git stash`, `git status; git checkout -- a.txt`, a
  newline-separated command) is handled as an undo (table test).
- [ ] Two undos in one step leave two recovery points, each restoring its own before-state (table test or probe).
- [ ] Bare `git` and an empty or whitespace-only command are not refused and do not throw (table test).
- [ ] `git.exe`, `GIT`, and a full Windows path to `git.exe` are recognised as git (table test).
- [ ] A read-ban decision on a tool input with no path field or an empty path does not refuse it (table test).
- [ ] A Windows path with backslashes (`D:\x\.oracle\y`) and a `./.oracle/` prefix are refused for a non-oracle caller
  and scrubbed from search output (table test).
- [ ] Two callers deciding at once are each judged by their own `agentId` (table test with an oracle id and a
  non-oracle id).
- [ ] An empty or unavailable agent list makes every caller a non-oracle caller for store-naming calls (table test).
- [ ] Lines a Monitor command streams after its call returns are scrubbed or appear by name in the known-miss list.
- [ ] Each probe set stops at the cost cap Lars approved; a probe set Lars declines leaves its success criterion
  recorded as not verified, never as passed.
- [ ] The `turn.start` arm probe runs before any guard probe that depends on the arm (first plan).
- [ ] Probes run one at a time in a heavy-lock slot of at most 30 minutes, and each run's cost is read from its own
  usage record.

## Edge Coverage

**Coverage:** 36/38 applicable edges resolved (24 explicit, 12 backstop) -- 2 unresolved (the engine's two
`unclassified` rows, left for review as the `--auto` rule requires). Floor: the edge-probe engine's 34 rows; Claude
added 4 the engine missed (R1 boundary, R1 concurrency, R5 boundary, R3 boundary).

| Category | Requirement | Status | Resolution / Reason |
|----------|-------------|--------|---------------------|
| unclassified | R1 | UNRESOLVED | Engine matched no shape cue; planner treats as assumption. Claude's own rows for R1 follow. |
| boundary (added) | R1 | covered | Edge criterion: a git call before the skill is invoked in the same turn runs unarmed; armed through the red-green-refactor hand-offs of that turn |
| concurrency (added) | R1 | backstop | Held-out edge test: a tddux skill invoked inside a subagent (Phase 38 question 6); in-scope status is UNRESOLVED for discuss (U4) |
| adjacency | R2 | covered | Edge criterion: `checkout <branch>` without `-f` and `restore --staged` are not refused |
| empty | R2 | backstop | Held-out edge test: an undo form on a clean working tree (nothing to lose) is not required to make a recovery point |
| ordering | R2 | covered | Edge criterion: an undo anywhere in a chain or newline list is handled as an undo |
| concurrency | R3 | covered | Edge criterion: two undos in one step leave two recovery points; a failed recovery point refuses the undo (R3 acceptance) |
| adjacency | R4 | covered | R4 table test pairs: `stash list` vs `stash`, `clean -n` vs `clean -f`, `restore --staged` vs `restore` |
| empty | R4 | covered | Edge criterion: bare `git` and an empty command are not refused and do not throw |
| ordering | R4 | covered | Same chain criterion as R2: a read chained with an undo is an undo |
| unclassified | R5 | UNRESOLVED | Engine matched no shape cue; planner treats as assumption. Claude's own row for R5 follows. |
| boundary (added) | R5 | covered | Arm probe criterion: `/clear` mid-session, `--resume` and `--continue` leave the guard unarmed |
| empty | R6 | covered | Edge criterion: empty or whitespace command does not throw |
| encoding | R6 | covered | Edge criterion: `git.exe`, `GIT`, full Windows path recognised |
| empty | R7 | covered | Edge criterion: no path field or empty path is not refused |
| encoding | R7 | covered | Edge criterion: backslash paths, `./.oracle/`, `.ORACLE` refused; `oracle.md`, `.oracle-notes` not refused (R7 table test) |
| idempotency | R7 | backstop | Held-out edge test: the same refused call repeated stays refused and changes no guard state |
| concurrency | R7 | covered | Edge criterion: two callers judged by their own `agentId` |
| empty | R8 | backstop | Held-out edge test: a search with zero results passes through unchanged |
| encoding | R8 | covered | Edge criterion: backslash and `./` store paths are scrubbed |
| idempotency | R8 | backstop | Held-out edge test: scrubbing already-scrubbed output changes nothing |
| concurrency | R8 | covered | Edge criterion: Monitor's streamed lines scrubbed or named as a known miss |
| concurrency | R9 | backstop | Held-out edge test: `oracle` and `oracle-reviewer` reading in parallel both pass |
| empty | R10 | covered | Edge criterion: empty or unavailable agent list -> non-oracle caller |
| encoding | R10 | backstop | Held-out edge test: a malformed tool input (non-string path) makes the decision throw, and the store-naming call is refused |
| idempotency | R10 | covered | R10 acceptance: a thrown decision does not refuse a call that names no store, so a broken module does not lock every later call |
| concurrency | R10 | backstop | Held-out edge test: the fixing edit to the guard's own files is not refused while the module is broken |
| adjacency | R11 | covered | AC: README no longer says the plugin does not enforce the rule; the skills keep their instruction (out of scope to change) |
| empty | R11 | backstop | Instruction-file review checks that a known-miss section exists even when it lists nothing |
| ordering | R11 | backstop | Instruction-file review checks README and agent-rule text agree on when each guard is on |
| boundary | R12 | covered | Edge criterion: each probe set stops at the approved cost cap |
| adjacency | R12 | covered | R12 target: the probe store is a fixture, never this repository's `.oracle/` |
| empty | R12 | covered | Edge criterion: a declined probe set leaves its criterion "not verified" |
| ordering | R12 | covered | Edge criterion: the arm probe runs first |
| precision | R12 | covered | Edge criterion: cost read from each run's own usage record |
| idempotency | R12 | backstop | Held-out edge test: a re-run probe is recorded as its own row and not counted twice in the total |
| concurrency | R12 | covered | Edge criterion: one probe at a time in a heavy-lock slot of at most 30 minutes |
| boundary | R3 | backstop | Held-out edge test: the recovery point in a repository with many or large files (Phase 38 measured 0.37 s on four files only) |

`backstop` rows are carried into plan-phase `must_haves` as held-out edge tests. The two UNRESOLVED rows are
planner assumptions.

## Prohibitions (must-NOT)

**Coverage:** 8/8 applicable prohibitions resolved -- 0 unresolved. Recall pass over R1-R12 raised 19 candidates;
routine-engineering items (input mutation, throw on empty, and the like) went to the edge probe; canon items were
dropped with a breadcrumb below.

| Prohibition (must-NOT statement) | Requirement | Status | Verification / Reason |
|----------------------------------|-------------|--------|------------------------|
| MUST NOT change the working tree or the real index by making a recovery point (the guard itself never loses the developer's work) | R3 | resolved | verification: test -- before-hashes and `git status --porcelain` equal before and after the recovery point, with the undo refused |
| MUST NOT refuse, snapshot or delay any git command outside a tddux step (Lars, 2026-12-15: "If Git commands were denied whenever a tddux skill has been loaded, that would affect all other actions") | R5 | resolved | verification: test -- R5 acceptance and the step-window table test |
| MUST NOT refuse `oracle` or `oracle-reviewer` on Read or Glob of the store | R9 | resolved | verification: test -- R9 probes and a decision-module row per agent |
| MUST NOT carry store text into a non-oracle context through the guard's own refusal message, log or scrub notice | R7, R8 | resolved | verification: test -- the canary word is absent from every refusal text, guard log and scrub notice in the fixture probes |
| MUST NOT ship the `.oracle/` read ban inside `plugins/tddux` (a user's own `.oracle/` folder is not this repository's store) | R7 | resolved | verification: judgment -- plan review checks the read-ban files sit outside `plugins/tddux` |
| MUST NOT restore from a recovery point on its own; restoring is the user's or the agent's explicit act | R3 | resolved | verification: judgment -- review of the guard's code paths |
| MUST NOT publish recovery points through an ordinary `git push` (they may hold uncommitted secrets) | R3 | resolved | verification: judgment -- the recovery refs live outside `refs/heads` and `refs/tags`; README names the `--mirror` exception |
| MUST NOT read, list or search the real `.oracle/` from a non-oracle caller while building or probing the guards | R12 | resolved | verification: judgment -- the probe list names only fixture stores |

Canon breadcrumbs (not minted here): command injection through the guard's shell-command parsing (the decision must
never run the command text it inspects) is canon -- owned by `/gsd-secure-phase` and the code review; path
traversal in fixture-store paths is canon -- owned by `/gsd-secure-phase`.

No `check_kind` descriptor is captured: no check exists yet to name without inventing a path.

## Ambiguity Report

| Dimension          | Score | Min  | Status | Notes |
|--------------------|-------|------|--------|-------|
| Goal Clarity       | 0.90  | 0.75 | met    | Roadmap goal plus four success criteria; the step window is defined in R1 |
| Boundary Clarity   | 0.85  | 0.70 | met    | Undo forms, non-undo forms and read accesses listed; deferred oracle layers named |
| Constraint Clarity | 0.80  | 0.65 | met    | Phase 38 closes the `skill.prompt` arm and fixes the disarm points; spend gate; the arm signal itself stays open (U1) |
| Acceptance Criteria| 0.85  | 0.70 | met    | Probe per command and per tool, free table tests, edge and must-NOT rows |
| **Ambiguity**      | 0.14  | <=0.20 | met  | 1 - (0.35 x 0.90 + 0.25 x 0.85 + 0.20 x 0.80 + 0.20 x 0.85) = 0.1425 |

Initial assessment from ROADMAP.md and REQUIREMENTS.md alone: goal 0.75, boundary 0.55, constraint 0.60, acceptance
0.70, ambiguity 0.34 (boundary below its minimum: which spellings count as an undo and which accesses count as a
read were open, as the roadmap's Pre-planning line says).

## Interview Log

`--auto`: every answer is Claude's auto-selected recommendation; none came from Lars. No question went to the
`oracle` agent: the owned books (Fowler, Kerievsky, GoF, *Clean Code*, *99 Bottles*) do not cover Claude Code hooks,
mods or git behaviour, so the AGENTS.md trap-quadrant rule (Lars, 2026-12-20, "1-2: OK") sends no question there;
high-impact questions the evidence does not settle are listed as UNRESOLVED below for discuss-phase.

| Round | Perspective | Question summary | Decision locked (auto-selected) |
|-------|-------------|------------------|---------------------------------|
| 1 | Researcher | What exists today? | Prose rules only (3 skills, 2 agent files, README line 115); no hook, mod or settings file; Phase 38 closed the `skill.prompt` arm |
| 1 | Researcher | What is a "tddux step"? | A1: `tddux-red`, `tddux-green` or `tddux-refactor` invoked in the main loop (slash command or Skill tool) until that turn's main-loop `turn.complete`, `session.end` or exit; `tddux-coach` is not a step |
| 2 | Researcher + Simplifier | Which git forms count as an undo? | A2: the six roadmap groups widened to the forms that discard working-tree content: `checkout <rev> -- path`, `reset --merge`, any `clean -f`, `switch -f`, `checkout -f <branch>`; mixed or soft `reset` and `restore --staged` are not undos |
| 2 | Simplifier | Does `git stash` count, since the stash holds the work? | A3: yes; the guard's recovery must not depend on the agent not dropping the stash afterwards |
| 2 | Simplifier | Must every evasion spelling be caught? | A5: the 2026-12-15 caught list is required; each remaining miss may stay if named in README (a backstop, not a sandbox) |
| 3 | Boundary Keeper | Which `.oracle/` accesses count as a read? | A6: any non-message tool call naming `.oracle` as a path segment, listings, searches and writes included; main loop and unknown agent ids refused; message tools not inspected |
| 3 | Boundary Keeper | Root-level searches that never name the store? | A7: in scope (scrub), because ORCL-02 names Glob and Bash and a root Glob lists git-ignored files |
| 3 | Boundary Keeper | Hand-back overlap check, transcript rule, curator? | A10: out of scope (38-ORACLE-STUDY.md items 9-10; no overlap tool here) |
| 4 | Failure Analyst | What if the recovery point cannot be made, or the form deletes ignored files? | A4: refuse the undo; GUARD-02 allows only "refused" or "recoverable" |
| 4 | Failure Analyst | What if the read-ban decision throws? | A8: closed for store-naming calls, open for all others (38-ORACLE-STUDY.md; OOdour's lock-out warning) |
| 4 | Failure Analyst | How do probes avoid leaking book text or losing work? | A9: throwaway git repositories and a canary-only fixture store; verdicts from guard logs and hashes |

Gate: round 3 reached 0.15 with every dimension at its minimum or above; round 4's answers and the two probes took it
to 0.14. Scores per round: R1 0.25, R2 0.21 (boundary 0.70, constraint 0.78), R3 0.15, R4 0.14.

### UNRESOLVED for discuss-phase (Claude Code or git behaviour, not book questions)

- **U1 Arm signal.** Which event sees a tddux step start: `turn.start` text for a typed slash command, a `tool.call`
  on the Skill tool for a model-started step, or both. Phase 38 measured only that `skill.prompt` is closed to a
  user-tier mod. Lars's "1: OK" (2026-12-20) makes the first plan a `turn.start` probe of 2-3 Sonnet sessions,
  about 0.15-0.30 USD, after his yes on count and cost.
- **U2 Where the git-undo guard lives.** Inside `plugins/tddux` (protects every user; semver calls the release
  0.3.0), in this repository only, or at user scope. Claude's recommendation: inside the plugin, since the rule
  protects users' uncommitted work; this decides the release number and the load route (Phase 38 questions 7 and 8).
- **U3 Refuse or snapshot, per form.** GUARD-02 accepts either; R2 and R3 hold for both. Headless `ask` acts as deny
  (2026-12-15 spike), so a snapshot-and-continue design is the one that never blocks the model.
- **U4 A tddux step inside a subagent.** Whether R1 covers it; `skill.prompt` carries no `agentId` and the six Phase
  38 shapes did not cover it. Claude's recommendation: cover it if the chosen arm signal sees it at no extra
  mechanism, otherwise name it in the known-miss list.
- **U5 Commands Lars runs with `!`.** Whether they pass through `tool.call`; if so, the read ban refuses Lars's own
  store maintenance from inside a session (38-ORACLE-STUDY.md, Not checked).

---

*Phase: 40-git-undo-guard-and-oracle-read-ban*
*Spec created: 2026-12-21*
*Next step: /gsd-discuss-phase 40 -- implementation decisions (hook or mod, placement, arm signal, recovery recipe)*

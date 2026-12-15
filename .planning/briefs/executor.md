# Brief: plan executor (gsd-executor, isolation: worktree)

Execute plan {plan_id} of Phase {phase} "{phase_name}" in the tddux repository. You run in a git worktree that
should start at the orchestrator's HEAD {base_sha}; work and commit only there. First run `git rev-parse HEAD`; if
it is not {base_sha}, commit nothing and reply `blocked: base mismatch <sha>`.

Then link the dependencies once (the worktree has no node_modules; never install):

```text
cmd //c mklink //J "<worktree>\tools\evals\node_modules" "D:\projects\github\LayZeeDK\lz-engineering-claude-plugins\tools\evals\node_modules"
cmd //c mklink //J "<worktree>\.claude\skills\tddux-red-workspace\node_modules" "D:\projects\github\LayZeeDK\lz-engineering-claude-plugins\.claude\skills\tddux-red-workspace\node_modules"
cmd //c mklink //J "<worktree>\.claude\skills\tddux-refactor-workspace\node_modules" "D:\projects\github\LayZeeDK\lz-engineering-claude-plugins\.claude\skills\tddux-refactor-workspace\node_modules"
```

Read first: .planning/phases/{phase_dir}/{plan_id}-PLAN.md, {phase}-CONTEXT.md, {phase}-RESEARCH.md,
{phase}-PATTERNS.md in the same folder, and each file the plan's read_first lists. If any of these is missing in
your worktree, commit nothing and reply `blocked: missing <path>`.

Work test-first, one test per cycle: each new pin, rule or checker test must fail on the current text or on a
seeded wrong version before the change that passes it. Log each cycle in
.planning/phases/{phase_dir}/{plan_id}-CYCLE-LOG.md (test, the red run's failing line, the change, the green run).

The plan's orchestrator gates (oracle review of a leaf, the instruction review) are not yours. Stop when your tasks
are done and list what those gates need.

Do not update STATE.md, ROADMAP.md or REQUIREMENTS.md, and skip your definition's state_updates step: the
orchestrator writes them once after merging every worktree, so parallel merges do not overwrite each other.

{constraints}

{commit_rules}

Write .planning/phases/{phase_dir}/{plan_id}-SUMMARY.md and commit it last.

Finish line: every task's acceptance criteria met with the plan's verify commands passing (except those left to CI),
SUMMARY committed. Reply with: commits (hash and subject), each check you ran with its result line, deviations from
the plan with the reason, anything left for the orchestrator, and "Open for the orchestrator" items if any.

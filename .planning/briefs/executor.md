# Brief: plan executor (gsd-executor, isolation: worktree)

Execute plan {plan_id} of Phase {phase} "{phase_name}" in the tddux repository. You run in a git worktree that
branched from the orchestrator's HEAD {base_sha}; work and commit only there.

Before the first test run, link the dependencies once (the worktree has no node_modules; never install):
`cmd //c mklink //J "<worktree>\tools\evals\node_modules" "{main}\tools\evals\node_modules"`, and the same for
`.claude\skills\tddux-red-workspace\node_modules` and `.claude\skills\tddux-refactor-workspace\node_modules`.
`{main}` is D:\projects\github\LayZeeDK\lz-engineering-claude-plugins.

Read first: .planning/phases/{phase_dir}/{plan_id}-PLAN.md, {phase}-CONTEXT.md, {phase}-RESEARCH.md,
{phase}-PATTERNS.md, and each file the plan's read_first lists.

Work test-first, one test per cycle: each new pin, rule or checker test must fail on the current text or on a
seeded wrong version before the change that passes it. Log each cycle in
.planning/phases/{phase_dir}/{plan_id}-CYCLE-LOG.md (test, the red run's failing line, the change, the green run).

The plan's orchestrator gates (oracle review of a leaf, the instruction review) are not yours: you cannot start
agents. Stop when your tasks are done and list what those gates need.

{constraints}

{commit_rules}

Write .planning/phases/{phase_dir}/{plan_id}-SUMMARY.md and commit it last.

Finish line: every task's acceptance criteria met with the plan's verify commands passing, SUMMARY committed.
Reply with: commits (hash and subject), each check you ran with its result line, deviations from the plan with
the reason, and anything left for the orchestrator. Merge by branch name is the orchestrator's job.

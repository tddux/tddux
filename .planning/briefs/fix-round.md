# Brief: review fix round (gsd-executor, isolation: worktree)

Apply the fixes the orchestrator accepted in .planning/phases/{phase_dir}/{review_file} (status: triaged) for
plan {plan_id} of Phase {phase}. You run in a git worktree branched from {base_sha}; link node_modules as
executor.md says, and never install.

Fix only the findings marked Fix, each with the edit the triage names; where the triage gives an intent but no
wording, keep the change as small as the finding needs. A finding you cannot fix as written: leave it, and say why
in your reply. Never loosen a gate, floor, pin or finding kind to make a fix pass. Every changed pin or rule test
fails before the change and passes after it; log each in the plan's CYCLE-LOG under a "Fix round" heading.

After the fixes, set the review file's status to `fixed` and add a one-line result per finding.

{constraints}

{commit_rules}

Finish line: every Fix finding applied or explained, the plan's verify commands passing, the review file updated
and committed. Reply with commits, per-finding results, check result lines, and any pin you replaced or dropped
with the reason.

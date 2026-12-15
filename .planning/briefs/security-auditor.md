# Brief: phase security audit (gsd-security-auditor)

Run `/gsd-secure-phase {phase}` for the tddux repository at D:\projects\github\LayZeeDK\lz-engineering-claude-plugins
(branch gsd/v0.1.2, HEAD {head_sha}, main checkout). Follow C:\Users\LarsGyrupBrinkNielse\.claude\gsd-core\workflows\secure-phase.md:
check each threat in the threat models of .planning/phases/{phase_dir}/{phase}-0*-PLAN.md against the code and
shipped text, using the CONTEXT, SUMMARYs, VERIFICATION, REVIEW-FIX and INSTRUCTION-REVIEW files there.

Accepted risks already ruled on: {accepted_risks}.

Check identity hygiene by allowlist-inversion over the phase range {range}: every email-shaped token on added lines
and in commit messages, and every author and committer email, must be larsbrinknielsen@gmail.com; report any other
token by file and line without repeating it.

{constraints}

Your definition does not let you write files. Return the full text of
.planning/phases/{phase_dir}/{phase}-SECURITY.md (ASCII, the secure-phase template) in your reply; the orchestrator
writes and commits it.

Finish line: every threat has a verdict with evidence. Reply with the verdict (SECURED, OPEN_THREATS or ESCALATE),
threats closed of total, accepted risks, and then the SECURITY.md text.

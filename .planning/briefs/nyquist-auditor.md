# Brief: phase validation (gsd-nyquist-auditor)

Run `/gsd-validate-phase {phase}` for the tddux repository at D:\projects\github\LayZeeDK\lz-engineering-claude-plugins
(branch gsd/v0.1.2, HEAD {head_sha}, main checkout; no other agent edits it now). Follow
C:\Users\LarsGyrupBrinkNielse\.claude\gsd-core\workflows\validate-phase.md. Build or update
.planning/phases/{phase_dir}/{phase}-VALIDATION.md from that folder's files, mapping each requirement ({req_ids}
and the SPEC's, if any) to the automated check that proves it.

Fill a gap with a test only where a requirement has no automated check. Items deferred by ruling are manual or
deferred, not gaps: {deferred_items}. A new test fails against a seeded wrong version before it passes; never loosen
a gate, floor, pin or finding kind; never edit shipped text under plugins/tddux.

{constraints}

{commit_rules} (commit test files only; leave VALIDATION.md uncommitted for the orchestrator).

Finish line: VALIDATION.md written. Reply with nyquist_compliant, requirements covered of total, gaps filled with
commits, and items left manual.

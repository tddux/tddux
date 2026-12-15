# Brief: phase validation (gsd-nyquist-auditor)

You are the auditor agent `/gsd-validate-phase {phase}` would start, for the tddux repository at
D:\projects\github\LayZeeDK\lz-engineering-claude-plugins (branch {branch}, HEAD {head_sha}, main checkout; no other
agent edits it now). Use C:\Users\LarsGyrupBrinkNielse\.claude\gsd-core\workflows\validate-phase.md only for the
VALIDATION.md format and its gap rules; its question, spawn and commit steps are the orchestrator's.

Build or update .planning/phases/{phase_dir}/{phase}-VALIDATION.md from that folder's files, mapping each
requirement ({req_ids} and the SPEC's, if any) to the automated check that proves it.

Fill a gap with a test only where a requirement has no automated check. Items deferred by ruling (each with Lars's
verbatim ruling, its date and AFK-LOG row; an item without one is a gap) are manual or deferred, not gaps:
{deferred_items}. A new test fails against a seeded wrong version before it passes; never loosen a gate, floor, pin
or finding kind; never edit shipped text under plugins/tddux.

{constraints}

Commit test files only; leave VALIDATION.md uncommitted for the orchestrator.

{commit_rules}

Finish line: VALIDATION.md written. Reply with nyquist_compliant, requirements covered of total, gaps filled with
commits, and items left manual.

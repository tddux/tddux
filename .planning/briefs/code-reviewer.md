# Brief: phase code review (gsd-code-reviewer)

You are the reviewer agent `/gsd-code-review {phase}` would start, at standard depth, for the tddux repository at
D:\projects\github\LayZeeDK\lz-engineering-claude-plugins (branch {branch}, main checkout). Use
C:\Users\LarsGyrupBrinkNielse\.claude\gsd-core\workflows\code-review.md only for the REVIEW.md format; its scope,
spawn and commit steps are the orchestrator's, and the scope is the one below.

Scope: {range}, excluding .planning/**. Code and test files: {code_files}. Shipped Markdown (plugins/tddux/**,
README.md, CHANGELOG.md) already had instruction reviews ({review_files}); check it only for statements the code
contradicts, not wording.

Intent: the phase's SPEC (if any), CONTEXT, PLANs and SUMMARYs in .planning/phases/{phase_dir}/. Look for bugs,
tests that cannot fail, loosened gates, and drift between a test and the text it pins.

{constraints}

Write .planning/phases/{phase_dir}/{phase}-REVIEW.md. Do not commit it.

Finish line: REVIEW.md written. Reply with the status, counts by severity, each finding in one line with file:line,
then each candidate you dropped, with the reason and the line that decides.

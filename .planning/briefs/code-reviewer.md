# Brief: phase code review (gsd-code-reviewer)

This is `/gsd-code-review {phase}` at standard depth for the tddux repository at
D:\projects\github\LayZeeDK\lz-engineering-claude-plugins (branch gsd/v0.1.2, main checkout). Follow
C:\Users\LarsGyrupBrinkNielse\.claude\gsd-core\workflows\code-review.md for scope and the REVIEW.md format.

Scope: {range}, excluding .planning/**. Code and test files: {code_files}. Shipped Markdown (plugins/tddux/**,
README.md, CHANGELOG.md) already had instruction reviews ({review_files}); check it only for statements the code
contradicts, not wording.

Intent: the phase's SPEC (if any), CONTEXT, PLANs and SUMMARYs in .planning/phases/{phase_dir}/. Look for bugs,
tests that cannot fail, loosened gates, and drift between a test and the text it pins.

{constraints}

Write .planning/phases/{phase_dir}/{phase}-REVIEW.md. Do not commit it.

Finish line: REVIEW.md written. Reply with the status, counts by severity, and each finding in one line with
file:line.

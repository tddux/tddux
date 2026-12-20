# AGENTS.md

Agent-agnostic behavioral rules for this repository. `CLAUDE.md` imports this file.

## Public-repo hygiene (maintainer identity / PII)

This is a PUBLIC repository. The rules below constrain the MAINTAINER's identity and authored
content ONLY. They do NOT restrict outside contributors, who commit under their own name and
email address.

### Maintainer identity

When committing as the maintainer (Lars Gyrup Brink Nielsen), the author AND committer email
must be the public contact `larsbrinknielsen@gmail.com`
(`git config user.email larsbrinknielsen@gmail.com`).

The maintainer's employer email address, and that address's bare email domain, must never appear:

- in any committed file authored for this project,
- in any commit message,
- in the author or committer identity of any commit made by the maintainer.

This holds in plain, split, or otherwise obfuscated form. Do not write the forbidden value even
as a search needle -- the needle is itself a leak.

### Detection: allowlist-inversion

Detect by ALLOWLIST-INVERSION, never by encoding the forbidden value. For the project's own
contact metadata (manifests, docs), assert that the only email-shaped token present is the
approved gmail and flag anything else. Never hardcode the forbidden address or domain in order
to detect it.

Detecting a bare domain that has no `@local-part` is out of scope by design: ordinary URLs make
a domain allowlist impractical. Reference such a domain only in escaped form -- a backslash
before the dot -- in private, uncommitted notes.

### Contributors

Outside contributors are NOT bound by the maintainer identity rule and must never be blocked by
a hygiene check. Their commit author and committer emails are their own. Any identity check must
be maintainer-scoped (gate on the maintainer's name), not a blanket allowlist over every commit.

### Before committing

Re-run the allowlist scan before committing meta-docs, audit reports, or agent-generated content.
"Absent earlier" goes stale the moment a later doc quotes the rule.

## GSD phases: code review is required

Every executed GSD phase gets `/gsd-code-review <phase>` before it closes. GSD Core runs code review after execution
only as an advisory step that never blocks, so treat it as a required gate here. Run order after execute: verify ->
code review -> secure -> validate -> extract learnings. The `gsd-code-reviewer` agent reaches the verdict, not the
orchestrator. Fix findings that would block a merge through `/gsd-code-review <phase> --fix` (the `gsd-code-fixer`
agent) before the chain moves on; record any finding left open, with its reason, in the phase's REVIEW.md.

## GSD phases: spec or discuss, chosen per phase

Lars, 2026-12-13: "Use /gsd-spec-phase <phase-number> --auto instead of/before /gsd-discuss-phase <phase-number>
--analyze --auto for this and future milestones". Then Lars, 2026-12-14: "Decide whether to use /gsd-spec-phase
<phase-number> --auto or /gsd-discuss-phase <phase-number> --analyze --auto for each phase", then "...and/or". So each phase starts with
spec, discuss, or spec then discuss, chosen per phase and recorded in ROADMAP.md. The conditions for each choice and
the GSD Core behaviour behind them live in the user-scope GSD house rules
(`~/.claude/references/gsd-house-rules.md`, section "Spec, discuss, or both: chosen per phase").

Lars, 2026-12-13: "Consult the oracle on questions in the auto-trap quadrant", then "...throughout this milestone".
Throughout milestone v0.2.0 (started as v0.1.2), at every step (research, requirements, roadmap, spec, discuss, plan, execute, review),
a question that is high-impact and not high-confidence (the trap quadrant in GSD house rules) goes to the `oracle`
agent (the owned books in `.oracle/`) before it is decided. An answer the books settle becomes the decision, cited as
the oracle's; a question the books do not settle stays UNRESOLVED in CONTEXT.md as before (Claude's reading).

Lars, 2026-12-20, "1-2: OK" to Claude's recommendation to extend this rule to milestone v0.2.1 for Phases 40, 42 and
43 (the git-undo forms, the eval-case premises, the `tddux-green` restructure). The same rule applies at every step of
those three phases.

## Milestones merge to main through a PR

Lars, 2026-11-29: "Every Milestone should be merged to `main` via a PR with a PR description created by combining
the GSD template with the /mattpocock-skills:pr skill. `.planning/` artifacts also go into the merge to `main`."

- The milestone branch merges to `main` through one pull request; nothing lands on `main` another way.
- The PR description combines the GSD template (the `generate_pr_body` step of GSD Core's `ship` workflow) with the
  `/mattpocock-skills:pr` skill.
- The PR carries `.planning/` artifacts, so do not build it with `/gsd-pr-branch`, which filters them out.
- Lars, 2026-11-30: "I approve you changing PR descriptions and opening draft PRs. Block on me before merging a
  PR." So agents may open a milestone PR as a draft and edit any PR's description; merging a PR waits for Lars's
  explicit yes every time.

Lars, 2026-11-29: "Every milestone should receive a /lars-review round before being closed and merge with /thermos,
/open-code-review:delegate-review for code review with /security-review and /security-audit:security-audit for
security review"

- Before a milestone closes and merges, run a `/lars-review` round over the milestone's changes.
- Its code review uses `/thermos-experimental:thermos-claude` and `/open-code-review:delegate-review`; its security
  review uses `/security-review` and `/security-audit:security-audit`.
- Lars, 2026-12-14: "Use the experimental /thermos-claude instead of /thermos for /lars-review rounds and anywhere
  else you would use /thermos". So every review that would run `/thermos` or its two agent types runs
  `/thermos-experimental:thermos-claude` or its agent types (`thermos-experimental:claude-thermo-nuclear-reviewer`,
  `thermos-experimental:claude-thermo-nuclear-code-quality-reviewer`) instead, including the instruction-file review
  of `SKILL.md` and reference changes.
- Resolve or record every finding before the milestone closes.

---
phase: 29
phase_name: "Split decision"
project: "tddux"
generated: "2026-12-14"
counts:
  decisions: 4
  lessons: 4
  patterns: 4
  surprises: 4
missing_artifacts:
  - "29-UAT.md"
---

# Phase 29 Learnings: Split decision

## Decisions

### Full fold: tddux-tpp folds into tddux-green
Lars ruled the full fold against Claude's green-consults-tpp recommendation; `/tddux:tddux-tpp` goes and the release is
0.2.0.

**Rationale:** Lars: no measurable routing difference between the split variants, and "TPP" is not a TDD phase, so
users get TPP's benefit without knowing the term.
**Source:** 29-DECISION.md, 29-07-SUMMARY.md

### Stage 2 (tpp-consult-only) deferred on a probe instead of 180 paid runs
Five single-turn probes showed `user-invocable: false` leaves the model's skill listing unchanged, so the arm would
re-sample green-consults-tpp.

**Rationale:** the plan's run-by-default rule rested on routing being unmeasured; R6 measured it for 0.11 USD.
**Source:** 29-05-SUMMARY.md, FINDINGS.md "Stage 2"

### Reword one ambiguous ask mid-stage rather than discard the arm results
GK-03 ("red test for X") read as a red-step ask; its plain prompt was reworded, the old runs set aside and rerun, and a
guard test bans the opening.

**Rationale:** the ambiguity was in the case, not the skills; every arm got the same new wording.
**Source:** 29-04-SUMMARY.md, 29-AFK-LOG.md

### Narrow aggregate's cases-tree guard instead of rerunning 294 runs
The guard compared the whole evals/tddux tree; it now compares each case's own folder and its suite.json.

**Rationale:** the trees differed only in GK-03's prompts; a rerun would have cost about 29 USD and replaced read
results.
**Source:** 29-06-SUMMARY.md, 29-REVIEW-FIX.md (WR-03)

---

## Lessons

### The split helps Sonnet, not Opus
Baseline Sonnet loaded no skill in 65 of 138 runs; Opus baseline missed only 2 of 102.

**Context:** the routing gain of a dedicated green skill is a Sonnet gain; Opus already routes the shipped skills.
**Source:** 29-DECISION.md "Stage 1 comparison"

### A guard that hashes a whole folder is stricter than its purpose
One reworded case made every later run of every case look like a different version.

**Context:** the version key must be per case (folder plus suite.json), and the same guard must serve every reader of
the results (first-skill.ts and aggregate.ts).
**Source:** 29-06-SUMMARY.md, 29-REVIEW.md WR-01, WR-03

### The init `skills` field is not the model's skill list
`user-invocable: false` drops a skill from system/init's `skills` and `slash_commands`, yet the model still lists it.

**Context:** measure what the model sees by asking it, not by reading init metadata.
**Source:** FINDINGS.md "Stage 2 cell" (R6)

### A recommendation that rests on structure alone can be overruled on product grounds
With routing tied, Claude chose by Core Value structure; Lars chose by what users must know.

**Context:** when evidence ties, name the tie plainly and let the product owner weigh user-facing vocabulary.
**Source:** 29-DECISION.md

---

## Patterns

### Staged paid evals with written stop rules
Count, cost range and stop maximum committed before part 1; each part booked at most 30 minutes under the heavy lock;
stop arithmetic logged before each part.

**When to use:** any metered eval run on a shared machine with usage limits.
**Source:** FINDINGS.md "Stop rules", 29-04-PLAN.md

### Resume a usage-limit stop by setting runs aside, then `run`
Limit-stopped runs go to `set-aside-<n>/` through the harness's `setAside`; one `run` restarts them with the
never-started ones.

**When to use:** after a usage-limit stop leaves started runs without results.
**Source:** 29-05-SUMMARY.md, FINDINGS.md part log

### Cheap probe before a paid arm
Settle whether an arm can differ (same model-facing input) before paying to measure it.

**When to use:** an eval arm whose difference is a metadata flag.
**Source:** FINDINGS.md R6

### Re-run the verifier after Lars answers its human items
A gaps_found report with human items closes by recording Lars's verbatim answers, then a fresh verifier pass.

**When to use:** any GSD verification that returns human_needed or uncertain items.
**Source:** 29-VERIFICATION.md

---

## Surprises

### The usage limit reset earlier than its message said
The refusal said it reset at 22:00; runs resumed at 20:10.

**Impact:** parts can be retried before the stated reset; the refused runs still need a rerun.
**Source:** 29-AFK-LOG.md

### Near-miss precision held in every arm
No run in any arm or model fired a wrong skill first; near-miss asks were avoided 14 of 14 (Sonnet) and 12 of 12
(Opus).

**Impact:** adding a green skill cost no precision; the remaining misses are under-triggering (Phase 31 work).
**Source:** 29-DECISION.md

### Opus ran faster per run than estimated
204 Opus runs took 19 minutes and 102 took 10 at c = 4, well inside their 25 and 13 booked minutes.

**Impact:** future Opus parts can be booked shorter.
**Source:** FINDINGS.md part log

### Spend landed at the low end
666 runs cost 64.16 USD against a 64-134 USD written range and a 177 USD stop maximum.

**Impact:** the per-run maxima used for stop rules are conservative; keep them as the safety margin.
**Source:** FINDINGS.md "Results"

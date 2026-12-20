# Phase 34: Green kinds and strategy - Research

**Researched:** 2026-12-15
**Domain:** Claude Code skill text (tddux-green SKILL.md and references) plus the repository checks and pins that hold it
**Confidence:** HIGH for the checks, pins and counts (read and run this session); MEDIUM for the oracle-review route of
the three no-book leaves; LOW for two mechanism gaps flagged under Open Questions

<user_constraints>
## User Constraints (from CONTEXT.md)

### Locked Decisions

### Strategy by confidence (KIND-01, success criterion 1)
- **D-01:** A short strategy rule sits in `tddux-green` before step 3 (enumerate): Obvious Implementation when the
  code is known and quick to type; else Fake It (a result that does not look at the input, which green-done check 4
  already allows); else Triangulate when even the general form is unclear. TPP (steps 4-7) ranks a candidate only
  when the change makes the code handle more cases. Book-backed: ORACLE-tdd-by-example.md (Ch.26 order) and
  ORACLE-green-kinds-34.md.
- **D-02:** An unexpected red under Obvious Implementation: when the cause is one plain, small wrong detail, fix it in
  place once; that fix is the retry (KIND-03, GK-14). A second surprise red, or a cause that is not plain, undoes the
  change by hand and drops to Fake It. Oracle (TDD by Example Q2, 70): single in-place fixes appear when the cause is
  plain; a second failing confident fix is the signal to step down; the book is silent on counting, so "the in-place
  fix is the retry" is the requirement's rule, consistent with the book.

### Kinds and their recognition (KIND-02, success criteria 2 and 4)
- **D-03:** Layout: `plugins/tddux/skills/tddux-green/references/kinds.md` (an index: one row per kind with its
  recognition cue, its move name and its leaf link, no ranking, alphabetical) plus one flat leaf per kind,
  `references/kind-<slug>.md`. Step 4 opens kinds.md with the Read tool beside transformations.md and green-done.md;
  a leaf is opened only when a candidate is that kind. Flat files keep the checkers' scope globs and the hygiene floor
  arithmetic simple. -- **Reversibility:** costly -- moving leaves later renames every pin, link and scope floor.
- **D-04:** Each candidate in step 4 is classified as a TPP generalization (named from transformations.md) or as one
  kind (named from kinds.md), never both. A kind candidate is never ranked against another kind or given a TPP label;
  the deviation clause stays TPP-only (steps 6 and 7(b)). GK-5 (seam or collaborator) is not a kind: it stays the
  Phase 33 route. GK-2 (condition edit) is a kind whose leaf sends a closed design through the Phase 33 open check.
  GK-12 (no green to choose) writes no GREEN line: its leaf hands to tddux-red's PIN, which exists.
- **D-05:** Leaf shape, the same headings in each: when it applies (the cue), the move, the GREEN line's move name, how
  it differs from its nearest neighbour kind or transformation, and its sources in the form the citation and
  provenance checkers enforce (research reads them). Own words throughout (DST-04); functional names such as Fake It
  or Obvious Implementation are allowed.
- **D-06:** Move names in the GREEN line's `<move>` slot (green-done.md's "the same slot will hold a kind" sentence
  becomes the rule): `error path`, `condition edit`, `reuse`, `mechanism`, `data`, `whole first green`,
  `bounded loop`; two moves as `<move> + <move>` (each a transformation or kind name); a fix in place names the move it
  completes (the retry is not a new move); an outside ruling names the move taken and adds one sentence before the
  line naming the ruling it departed from and the pinned tests that outrank it; no green to choose has no GREEN line.
  No move name contains ` -> ` or ` -- `, so a kind can never read as a transformation. -- **Reversibility:** costly
  -- unreleased until tddux 0.2.0 ships, so a rename touches kinds.md, the leaves, their pins and the Phase 36
  graders, not a published contract (UNRESOLVED-1).

### The kinds the oracle answered (KIND-02, KIND-03)
- **D-07:** Two moves (GK-13): both edits in one green only under Obvious Implementation confidence, or when the
  edits are mechanical and the compiler or runner leads, one at a time with a run between; otherwise the test is
  handed back to tddux-red through the existing impasse route for a child test (same set-aside, same skip budget), no
  new hand-back. Oracle: TDD by Example Q1 (80; Child Test, Ch.13), Beck blog Q1 (70).
- **D-08:** Whole first green (GK-9), narrowed by the oracle (TDD by Example Q3, 85: the book fakes at the outer edge
  or shrinks the first test, and allows a big first step only when you have built the thing before). The leaf tries
  Fake It first; the whole slice is the move only when no fake passes the first test of a new unit and tddux-red
  says no smaller first test exists; then it is exempt from the impasse hand-back (KIND-03) and its GREEN line names
  `whole first green`. (UNRESOLVED-2)
- **D-09:** KIND-03 in the loop table: the planner adds an edge or guard only where the whole-first-green exemption or
  the fix-in-place retry changes a route (a whole first green skips the impasse hand-back; the fix is inside green and
  adds no state); the table must stay GREEN with no cycle, and any new route gets a seeded-table test (Phase 33's
  pattern). The routing-gate floors do not move unless a new hand-back sentence appears, which D-07 avoids.

### Oracle review of each leaf (success criterion 2)
- **D-10:** The orchestrator runs `oracle-reviewer` on each leaf after the executor writes it (the executor cannot
  spawn agents), with the books that cover the kind: error path (clean-code, tdd-by-example), condition edit
  (99-bottles-2e-js), reuse (99-bottles-2e-js), whole first green and two moves and fix in place (tdd-by-example,
  beck-blog), outside ruling (tdd-by-example), no green to choose (tdd-by-example). Mechanism, data and bounded loop
  have no book coverage (SUMMARY research flag): their review checks that nothing contradicts tdd-by-example, and the
  leaf says in one line that it rests on field use, not a book. A leaf ships only after a pass verdict.

### Size and checks (success criterion 5)
- **D-11:** `tools/evals/check-skills.ts` gains a rule that fails any shipped SKILL.md of 500 lines or more, with a
  test at 499/500 (the workspace-layout pattern). The kinds stay in references; the strategy rule and the kinds
  pointer in SKILL.md stay short.
- **D-12:** New leaves join the hygiene, provenance and citation scopes; the scope floors rise by the new file count,
  never fall. Pins in loop-text.test.ts or shipped-contract.test.ts hold the strategy order, the classification rule
  (one kind or one transformation, never both), each move name in kinds.md, and the KIND-03 exemption sentences.

### Review and docs
- **D-13:** Every plan that touches SKILL.md or a reference gets the instruction review: the thermos-experimental pair,
  plugin-dev:skill-reviewer, and lars-review-agent-instructions on the files the plan touched (Lars, 2026-12-14). Its
  fix round runs before the next plan starts.
- **D-14:** README and CHANGELOG `[Unreleased]` name the strategy and the kinds in reader words, with no planning ids.

### UNRESOLVED for Lars's review gate (Claude's default applied)
- **UNRESOLVED-1:** the move names in D-06 are public vocabulary (decide-from-evidence: Lars's whatever the evidence).
  Default applied: the names above.
- **UNRESOLVED-2:** KIND-03 says a whole first green is exempt; the oracle (85) says the book does not endorse building
  a whole slice for a first test. Default applied: D-08's narrowing (Fake It first, whole slice only when no fake
  passes and no smaller first test exists).

### Claude's Discretion
- Leaf wording, row order inside kinds.md beyond "alphabetical", slugs, and how the strategy rule is worded, within
  D-01 to D-08.

### Deferred Ideas (OUT OF SCOPE)
- GK-11 tie-breaks and ST-4 Shameless Green judgment; GK-4 moving tested code; GK-15 over-generation; GK-7 change of
  representation; GK-17 port route (research: v0.1.x or later).
- Behavioural evals of strategy and kinds: Phase 36.
</user_constraints>

<phase_requirements>
## Phase Requirements

| ID | Description | Research Support |
|----|-------------|------------------|
| KIND-01 | The move follows confidence: Obvious Implementation for a small, sure step, else Fake It, else Triangulate when even the general form is unclear; an unexpected red drops to a smaller step; TPP ranks the moves that make the code handle more cases | Placement inside step 3 without renumbering (Architecture, Pattern 1); retry-rule reconciliation (Open Question 2); pins (Pitfalls 1-4) |
| KIND-02 | One reference leaf per kind, each in own words and oracle-reviewed, with its move name for the GREEN line (11 kinds) | kinds.md + 11 `kind-<slug>.md` leaves; checker constraints on leaf text (Pitfalls 5-9); oracle-reviewer input package (Pattern 4); GREEN-line grader compatibility (Pattern 3) |
| KIND-03 | The whole first green (GK-9) is an exception to the impasse hand-back, and a fix in place (GK-14) counts as the retry | Loop table needs no edge change (Pattern 5); "tddux-red says" mechanism gap (Open Question 1); hand-over phrase counts (Pitfall 3) |
</phase_requirements>

## Project Constraints (from CLAUDE.md and AGENTS.md)

- ASCII only in shipped and committed text; no emojis. [VERIFIED: CLAUDE.md "Local system"; check-hygiene.ts:99-103
  fails any byte > 0x7f in the wide scan]
- Maintainer email: only `larsbrinknielsen@gmail.com` may appear; detect by allowlist-inversion, never write the
  forbidden value as a needle. [VERIFIED: AGENTS.md "Public-repo hygiene"; check-hygiene.ts:22-23]
- Every executed GSD phase gets `/gsd-code-review <phase>` before it closes; run order verify -> code review -> secure ->
  validate -> extract learnings. [VERIFIED: AGENTS.md "GSD phases: code review is required"]
- Trap-quadrant questions go to the `oracle` agent before they are decided (milestone v0.1.2). [VERIFIED: AGENTS.md]
- Edits to SKILL.md or skill reference files need the review set: the two thermos-experimental agent types,
  plugin-dev:skill-reviewer, and lars-review-agent-instructions (CONTEXT D-13; memory note on agent/skill instruction
  changes).
- Heavy work to CI, targeted runs local (Lars, 2026-12-14, verbatim: "You should delegate heavy work to CI while
  keeping targeted runs local"): `node --test` on single files and single checker CLIs locally; no whole suite, no
  Stryker, no evals locally.
- Two-agent cap: at most 2 agents running at once (memory note, Lars 2026-12-13).
- The gsd-executor cannot spawn subagents: oracle-reviewer and instruction-review gates are the orchestrator's, run
  after the executor returns (memory note; CONTEXT D-10).
- Never read `.oracle/` prose from the main context; listing names is fine. Leaves are authored blind (DST-04).
- Stage files by name; `git commit -F <file>`; no AI attribution. (User CLAUDE.md git rules.)
- TypeScript style for new check code: blank lines around control flow, braces always, lowerCamelCase consts.
  (User CLAUDE.md JavaScript/TypeScript Style.)

## Summary

Phase 34 is text plus checks: a strategy rule and a kinds classification in `tddux-green` SKILL.md (287 lines today),
a kinds index and eleven kind leaves under `plugins/tddux/skills/tddux-green/references/`, a rule sentence in the
plugin-wide `green-done.md`, a 500-line SKILL.md rule in `tools/evals/check-skills.ts`, new pins, and raised hygiene
floors. Nothing installs a package. Every constraint the plan needs was read from the checker sources this session,
and the three scan counts were measured by running the checkers (hygiene wide 202 / verbatim 199, provenance 198,
citations 198).

The biggest planning risks are not in the leaves themselves but in what the existing checks and pins forbid: the
shipped text may carry no `Source:` line, `## Sources` heading, book title, author surname or "the book" phrase
(so D-05's "sources" live outside the leaf, credit stays in ATTRIBUTION.md, which already lists every needed book);
the step-4 Read sentence for kinds.md must not start with a capital "Open references/..." or it breaks a count-once
pin and moves the eval leaf-read target; renumbering the decision procedure would break a dozen pins, so the strategy
rule goes inside step 3; and the hygiene scope floor must equal the exact file count after every commit that adds a
leaf, because a test removes one leaf and expects the floor to fail.

Two mechanism gaps in the locked decisions need a call before the leaves are written (Open Questions 1 and 2): how
tddux-green learns that "tddux-red says no smaller first test exists" (D-08) without a new red-side hand-over flag,
and how D-02's "fix in place is the retry, then drop to Fake It" fits the existing two-candidate try budget. One
checker interaction also needs a call: done check 4 (No unasked behavior) would reject the bound a bounded-loop green
adds when no test runs into it (Open Question 3).

**Primary recommendation:** Start with a tracer plan that lands kinds.md with one book-backed leaf (error path), the
SKILL.md strategy and classification text, the green-done.md kind rule, the new pins and a floor raise of 2, and run
the oracle-reviewer on that one leaf before writing the other ten; in parallel, a second plan adds the check-skills
500-line rule.

## Architectural Responsibility Map

| Capability | Primary Tier | Secondary Tier | Rationale |
|------------|-------------|----------------|-----------|
| Strategy by confidence (KIND-01) | Shipped skill text: tddux-green SKILL.md step 3 | green-done.md check 3 (Fake It allowance) | The procedure the model follows lives in SKILL.md; the Fake It definition already lives in green-done.md and is pinned there only |
| Kind recognition and moves (KIND-02) | Shipped references: tddux-green/references/kinds.md + kind-*.md | SKILL.md step 4 pointer | Progressive disclosure: index read every reply, leaf read only when a candidate is that kind |
| GREEN line move slot rule | Plugin-wide reference: green-done.md | tddux-red (lists GREEN lines), tddux-refactor (reads the latest GREEN line) | green-done.md is the single holder of the GREEN template (pinned) |
| KIND-03 routing (exemption, retry) | SKILL.md steps 7 and the undo paragraph | Loop table model (repository-only) | Routes are skill text; the loop table proves every path ends |
| Size limit (SKILL.md under 500 lines) | Repository check: tools/evals/check-skills.ts | CI evals-check workflow | Checks are repository-only and run in CI |
| Leaf fidelity (oracle review) | Orchestrator + oracle-reviewer agent (isolated, read-only) | Phase records | The executor cannot spawn agents; verdicts never carry source text |

## Standard Stack

No external packages. The phase uses what the repository already has.

| Tool | Version | Purpose | Evidence |
|------|---------|---------|----------|
| Node.js | v26.13.0 | Runs `.ts` checks by type stripping and `node --test` | [VERIFIED: `node -v` this session] |
| node:test + `@muirjs/madrox-node-test` (`muirTestEach`) | installed | Test runner and table tests | [VERIFIED: loop-text.test.ts:3-6, ran 138 tests green this session] |
| tools/evals checkers | in repo | check-skills, check-provenance, check-citations | [VERIFIED: read and run this session] |
| Workspace checkers | in repo | check-hygiene, check-loop-table, check-rgr-routing, check-red-references | [VERIFIED: read and run this session] |
| oracle-reviewer / oracle agents | `.claude/agents/` | Leaf fidelity gate; open questions to the books | [VERIFIED: .claude/agents/oracle-reviewer.md read] |

**Installation:** none.

## Package Legitimacy Audit

Not applicable: this phase installs no external package. No `npm install`, no new dependency in any package.json.

## Architecture Patterns

### System Architecture Diagram

```
failing test handed over (by tddux-red, or by the developer)
        |
        v
step 2: assume the phase is sound; pre-change runs (existing)
        |
        v
step 3: STRATEGY BY CONFIDENCE (new text, first sentences of step 3)
        |-- code known and quick to type --> Obvious Implementation
        |-- else ------------------------> Fake It (green-done check 3 allows it)
        '-- general form unclear --------> Triangulate (pass this example; the next
        |                                   example is tddux-red's next test)
        v
step 3: enumerate candidate minimal changes (existing)
        |
        v
step 4: Read transformations.md + green-done.md (existing) + kinds.md (new)
        classify EACH candidate: one TPP transformation  XOR  one kind
        |                                   |
        | TPP candidate                      | kind candidate
        v                                   v
steps 5-7: rank by TPP priority,        Read kind-<slug>.md; follow its move;
  overlay (6), impasse check (7)        never ranked, never a TPP label,
  [whole first green: exempt from 7]    no deviation clause
        |                                   |
        '----------------+------------------'
                         v
step 8: apply, run module tests; unexpected red under Obvious Implementation:
        plain wrong detail -> fix in place (the retry) ; else undo -> Fake It
                         |
                         v
        done checks 1-5 (green-done.md) --fail--> stop / not-open route
                         |
                         v
        GREEN: <move> -- <test name> passes; <n> tests green
        <move> = transformation | kind move name | <move> + <move>
        (no GREEN line for "no green to choose")
                         |
                         v
        tddux-refactor (inside tddux-red's loop) / end of reply (outside)
```

### Recommended file layout (D-03)

```
plugins/tddux/skills/tddux-green/
|-- SKILL.md                         # strategy rule in step 3, classification + kinds.md read in step 4,
|                                    # KIND-03 sentences in step 7 / undo paragraph, reference list entry
'-- references/
    |-- kinds.md                     # index: kind | cue | move name | leaf link, alphabetical, no ranking
    |-- kind-bounded-loop.md
    |-- kind-condition-edit.md
    |-- kind-data.md
    |-- kind-error-path.md
    |-- kind-fix-in-place.md
    |-- kind-mechanism.md
    |-- kind-no-green-to-choose.md
    |-- kind-outside-ruling.md
    |-- kind-reuse.md
    |-- kind-two-moves.md
    |-- kind-whole-first-green.md
    |-- transformations.md           # unchanged
    |-- fibonacci-worked-example.md  # unchanged
    '-- typescript-and-tco.md        # unchanged
plugins/tddux/references/green-done.md   # the kind-slot sentence becomes the rule
```

Slugs are Claude's discretion (CONTEXT); the names above are a suggestion. All 11 slugs are lowercase with hyphens,
which the leaf-read regex shape `[a-z-]+\.md` also accepts. [VERIFIED: leaf-read-text.test.ts:12]

### Pattern 1: Put the strategy rule inside step 3; never renumber the procedure

**What:** Make the strategy rule the opening sentences of step 3 ("3. Choose the strategy first: ... Then enumerate
the candidate minimal changes ..."). Do not insert a new numbered step.

**Why:** Step numbers are pinned and cross-referenced. Tests slice the procedure by `^4\. `, `^5\. `, `^8\. `
[VERIFIED: leaf-read-text.test.ts:42, 54]; anchors include `'5. Pick the highest-priority'` [VERIFIED:
loop-text.test.ts:151]; sentences pin "step 7(b)", "step 6", "steps 2 to 7", "step 8", "from step 3 once", "step 4"
[VERIFIED: loop-text.test.ts:36-37, 141, 166-167, 185; leaf-read-text.test.ts:17-20, 57]; green-done.md names
"tddux-green's step 6" and "step 7(b)" [VERIFIED: green-done.md:87-91]. A new step 3 shifts all of them.

**D-04 classification** goes in step 4, which today says "classify and map each candidate to the canonical 14-item
list there as a behavior change" [VERIFIED: SKILL.md:231-234]. Extend it: each candidate is one listed transformation
or one kind from kinds.md, never both; a kind is not ranked.

**The kinds.md Read sentence:** add a separate sentence in step 4, worded like the existing green-done one: "In the
same step, open `references/kinds.md` with the Read tool once in each reply ...". Lowercase "open" matters, see
Pitfall 1.

### Pattern 2: Leaf text that every shipped-text check accepts

Each leaf and kinds.md are scanned by: check-provenance (all of plugins/tddux), check-citations (all of
plugins/tddux), check-hygiene (skill trees + references: ASCII, email allowlist, quoted runs under 120 chars),
check-red-references shipped-tree gates (bare "stub" word, ragged pipe tables, dead relative links against the
git-tracked set), the routing gate (hand-off phrases and step bindings in every Markdown file of the skill folder),
check-skills stance phrases (references included), and shipped-contract.test.ts holder pins. [VERIFIED: each file
read this session, lines cited in Common Pitfalls]

So, per D-05, the leaf headings are: the cue, the move, the GREEN line's move name, the nearest neighbour; and
"sources in the form the checkers enforce" means **no sources in the leaf at all**:

- `## Sources`, `Source:`, `Sources:`, `Source tags:` are rejected outside code fences; `.planning/` links anywhere;
  requirement and workflow ids such as KIND-01, D-06, WR-01; "Phase 34" capitalized. [VERIFIED:
  check-provenance.ts:22, 104-110]
- Credited titles (two-word titles only as written, three or more in any case), author names and surnames, "the
  book", "the author(s)" (unless "of the test/code/..."), "the post", "the article", "the chapter", "the talk", "the
  blog", "he", "his", "she", "Uncle Bob", "TDDbE", "GOOS", chapter citations like "Ch.28". [VERIFIED:
  check-citations.ts:36, 201-206]
- Credit already exists: ATTRIBUTION.md lists TDD by Example, Clean Code, 99 Bottles of OOP 2e JS and Beck's articles
  [VERIFIED: plugins/tddux/ATTRIBUTION.md:9-21, 32]. No ATTRIBUTION.md change is needed.

The per-leaf backing (which book, which consult, the reviewer verdict) belongs in the phase records, for example a
`34-ORACLE-REVIEW.md` table, or a repository-only map like tddux-red's
`.claude/skills/tddux-red-workspace/provenance/principle-backing-sources.md`. The phase record is the smaller option.

The D-10 "rests on field use" line must avoid the stand-ins: write "This kind rests on field use; no owned
reference covers it" rather than "not covered by the book". [VERIFIED: check-citations.ts:202 matches `the book`]

### Pattern 3: Move names that every GREEN-line grader and pin accepts

- The doing-suite grader: `GREEN: (?![^\n]*deviation: chose(?:(?! because)[^\n])*\d)(?![\d(])(?:(?! -- )[^\n\d])+ -- [^\n]+ passes[^\n]*\s*$`
  -- the move may hold no digit and may not start with `(`; it ends at the first ` -- `. [VERIFIED:
  evals/tddux/doing-tddux-green-invoke/doing-tddux-green-invoke-00/graders/green-line.md:3]
- The apply-suite grader: `GREEN: [^\n]+ -- [^\n]+ passes; \d+ tests green[^\n]*\s*$`. [VERIFIED:
  evals/tddux-apply/apply-tddux-green/apply-tddux-green-conjured/graders/green-line.md:3]

All D-06 names pass both: `error path`, `condition edit`, `reuse`, `mechanism`, `data`, `whole first green`,
`bounded loop`, and `<move> + <move>` (a `+` is allowed; `constant -> constant+` already ships). None holds a digit,
` -> ` or ` -- `.

What breaks: shipped-contract.test.ts "every GREEN example line names a listed transformation as its move" reads the
text-fenced GREEN lines of each doing skill's `## Doing the step` section and rejects any move not in
transformations.md [VERIFIED: shipped-contract.test.ts:34-45, 132-144]. A kind example line added there fails until
the test accepts kinds.md move names and splits `a + b`. Either keep kind example lines out of the SKILL.md Doing
section (put them in the leaves), or widen the test, building the accepted names from kinds.md the way it builds
`transformationNames` from transformations.md.

check-skills grades every GREEN example in the Doing section against the committed graders and requires one shell
form and one no-shell form [VERIFIED: check-skills.ts:416-428]; a new example line must pass both graders.

### Pattern 4: Running oracle-reviewer on a tddux-green leaf (D-10)

What the agent requires per invocation [VERIFIED: .claude/agents/oracle-reviewer.md:55-83]:

| Input | What to pass for a kind leaf |
|-------|------------------------------|
| DRAFT_PATHS | `plugins/tddux/skills/tddux-green/references/kind-<slug>.md` |
| SOURCE | one `.oracle/<book>/index.md` per invocation: `tdd-by-example`, `beck-blog`, `99-bottles-2e-js`, `clean-code` (all four index.md files exist [VERIFIED: ls .oracle/<book> this session]) plus a chapter or post hint in own words |
| SCOPE | the draft's intended coverage in own words (e.g. "starting tests and how big the first green step may be"); without it the whole chapter is in scope and every unmentioned item counts as a DROP |
| CONTENT_TYPE + AXES | not `refactoring-leaf` or `smell-leaf`: pass "other" with each axis AND its correct/partial/wrong anchors; an axis without anchors scores `unable-to-verify`, which makes the verdict `blocked` |

Two contract frictions the tracer must test:

1. The agent's input contract and description name drafts under `plugins/tddux/skills/tddux-refactor/references/`
   [VERIFIED: oracle-reviewer.md:4, 57-58]. A strict reading may emit the per-draft `error` for a tddux-green path.
   Editing the agent file triggers the agent-review rule and a `/reload-plugins` that only Lars can run (memory
   notes), so test the unchanged agent on one leaf first.
2. The process judges every draft-only claim the source does not support as `doubtful`, which forces `revise`
   [VERIFIED: oracle-reviewer.md:106-112, 127-138]. The three no-book leaves (mechanism, data, bounded loop) are
   draft-only by definition, so the reviewer cannot pass them as written. See Open Question 4.

Suggested axes and anchors for book-backed kind leaves (driver-side, recorded once in a phase file such as
`34-ORACLE-MODEL.md`, following the Phase 07/08 precedent of driver-side anchors in
`.planning/milestones/lz-tdd@0.0.2-phases/08-kerievsky-catalog-refactoring-to-patterns/08-ORACLE-MODEL.md`):

- **recognition**: correct = the cue matches the situation the source treats; partial = the cue is narrower or wider
  than the source's; wrong = the cue names a different situation.
- **move**: correct = the move and its order agree with the source's practice; partial = a step or condition is
  thinned; wrong = the move contradicts the source (for example a big first step where the source shrinks the test).
- **spirit/judgment**: correct = framed as a confidence-based choice where the source frames it so; wrong = a rote
  rule where the source gives judgment, or the reverse.
- **boundary**: correct = the neighbour named and the difference agree with the source; wrong = contradicts.

[ASSUMED] These anchors are a proposal; they are not from any record. The Phase 08 file shows the format only.

The orchestrator runs one reviewer per (leaf, book) pair; leaves with two books (error path, whole first green, two
moves, fix in place) need two passes each. Count: 7 book-backed leaves -> 11 invocations, plus the 3 no-book leaves
on tdd-by-example -> 14 invocations, each an Opus agent counted against the 2-agent cap.

### Pattern 5: The loop table needs no edge for KIND-03

- A whole first green ends on the GREEN line: the `green -> refactor` edge already exists with no guard
  [VERIFIED: loop-table.ts:45-46]. The exemption removes a hand-back option for one case; the model is
  nondeterministic over green's exits and already allows green -> refactor in every state.
- The fix in place is inside green and adds no state (D-09). The existing try-then-stop is the `green -> stopped`
  edge [VERIFIED: loop-table.ts:47-48].
- Two moves through the existing impasse route (D-07) is the `green -> impasse-set-aside` edge (once `impasse`,
  budget `free`) and, with the budget spent, `green -> impasse-refused -> green` [VERIFIED: loop-table.ts:49-55].
- No green to choose: inside tddux-red's loop the red step runs the test before handing it over and writes PIN
  itself (`red -> done`) [VERIFIED: loop-table.ts:41-42; tddux-red SKILL.md:112-115]; tddux-green already stops on
  "the new test already passes before any change" [VERIFIED: SKILL.md:117-118] (`green -> stopped`). The GK-12 leaf
  must keep that stop and not add a green -> red hand-back, which would be a new route.

So: change only the comments on the `green -> refactor` and `green -> impasse-set-aside` edges to name the whole
first green, the fix in place and two moves; the state count stays 149, pinned at check-loop-table.test.ts:182-186
[VERIFIED: ran check-loop-table.ts this session: "149 states reachable"]. An optional pin in loop-table.test.ts: the
`green -> refactor` edge carries no once flag, no budget and no set-aside, so a whole first green needs no route. Per
D-09 no seeded-table test is needed because no route is added. Re-run check-loop-table.ts after every instruction-
review fix round (Phase 33 lesson: a fix round added a route the table lacked [VERIFIED: 33-LEARNINGS.md:61-66]).

### Pattern 6: The 500-line SKILL.md rule (D-11)

Follow the workspace-layout shape [VERIFIED: .claude/skills/tddux-refactor-workspace/tools/workspace-layout.test.ts:32,
39-41, 71-73, 329-342]:

```ts
// Source: workspace-layout.test.ts lineCount and lineLimit, adapted to check-skills.ts's problem strings
export const skillLineLimit = 500;

function lineCount(text: string): number {
  return text === '' ? 0 : text.replace(/\r?\n$/, '').split('\n').length;
}

function checkLength(path: string, text: string, problems: string[]): void {
  const count = lineCount(text);

  if (count >= skillLineLimit) {
    problems.push(`${path}: ${String(count)} lines, a SKILL.md stays under ${String(skillLineLimit)}`);
  }
}
```

Call it next to `checkDescription` in `checkDoingSkill` and `checkCoach` [VERIFIED: check-skills.ts:356, 470] so it
covers all four shipped SKILL.md files. Tests in check-skills.test.ts with the existing `cleanRepo()` /
`problemsWith()` fixtures [VERIFIED: check-skills.test.ts:111-178]: a tddux-red SKILL.md padded to exactly 500 lines
gives one problem; 499 gives none; a CRLF file of 500 lines counts 500; the coach at 500 gives one problem. Update the
file's top comment (check-skills.ts:1-11), which lists every rule. Current sizes: tddux-red 383, tddux-refactor 341,
tddux-green 287, tddux-coach 150 [VERIFIED: wc -l this session], so the rule passes on the shipped tree.
Note: `wc -l` counts newline characters; the function above counts lines, so a file ending in a newline gives the
same number for both.

### Anti-Patterns to Avoid

- **A new numbered step for the strategy:** breaks a dozen pins and green-done.md's step references (Pattern 1).
- **Rewording pinned sentences while adding kind text:** each pinned sentence must stay exactly once; add new
  sentences, do not merge into old ones (loop-text.test.ts:15-43, 93-109).
- **Kind example lines in the SKILL.md Doing section without widening the shipped-contract test** (Pattern 3).
- **A kind leaf that restates a done check:** 23 done-check phrases may live only in green-done.md
  [VERIFIED: shipped-contract.test.ts:55-79, 160-165].
- **Naming seam-order.md or three seam levels in a leaf** (condition edit and reuse are the likely places): only
  green-done.md, tddux-green SKILL.md and tddux-refactor SKILL.md may point to `references/seam-order.md`, and no file
  but seam-order.md may name three of its seven levels [VERIFIED: shipped-contract.test.ts:225-246].
- **A green -> red hand-back for "no green to choose"** (Pattern 5).

## Don't Hand-Roll

| Problem | Don't Build | Use Instead | Why |
|---------|-------------|-------------|-----|
| Leaf source credit | A Sources section or citation line in each leaf | ATTRIBUTION.md (already lists the books) + phase record of backing | check-provenance and check-citations reject in-leaf sources |
| Fidelity check of leaves | Main-context comparison with the books | oracle-reviewer per (leaf, book) | DST-04 firewall; main context never reads .oracle/ |
| Line counting | A new counter | workspace-layout.test.ts `lineCount` shape | Same edge handling (trailing newline, empty file) already reviewed |
| Kind routing in the model | New loop-table steps | Existing green edges (Pattern 5) | No new route exists; a new step changes the 149-state pin for nothing |
| Kinds-index parsing in pins | Ad hoc string search | The `transformationNames` regex pattern in shipped-contract.test.ts:34-36, and the "pin a list once" pattern (33-LEARNINGS.md:104-109) | One list, many pins |

## Runtime State Inventory

Not a rename or migration phase. Omitted.

## Common Pitfalls

### Pitfall 1: The kinds.md Read sentence trips the count-once Read pin
**What goes wrong:** `tppOpenStep = /Open\s+(references[/][a-z-]+\.md)\s+with\s+the\s+Read\s+tool/` must match exactly
once in tddux-green SKILL.md and once inside step 4 [VERIFIED: leaf-read-text.test.ts:12, 18, 47-50]. "Open
references/kinds.md with the Read tool" makes it 2. Worse, `tppLeaf()` takes the FIRST match as the leaf the eval
graders expect [VERIFIED: leaf-read-text.test.ts:79-87, 91-95].
**How to avoid:** keep "Open references/transformations.md with the Read tool" as the only capital-O sentence; word the
new one "In the same step, open `references/kinds.md` with the Read tool ..." (the regex is case-sensitive), and add a
new pin for it. Do not merge both files into one "Open A and B with the Read tool" sentence: that drops the old count
to 0.

### Pitfall 2: The hygiene floor must equal the exact count after every leaf commit
**What goes wrong:** `scopeFloor = { wide: 202, verbatim: 199 }` [VERIFIED: check-hygiene.ts:27] is pinned by
`assert.deepEqual(scopeFloor, { wide: 202, verbatim: 199 })` [VERIFIED: check-hygiene.test.ts:198], and the test "a
copy with one reference leaf removed falls below the floor" expects a failing row after removing one file
[VERIFIED: check-hygiene.test.ts:202-211]. If files exceed the floor, removing one stays at or above it and the test
fails.
**How to avoid:** every commit that adds N shipped Markdown files raises both numbers by N in check-hygiene.ts:27 and
check-hygiene.test.ts:198, in the same commit. All 12 files: wide 214, verbatim 211 [VERIFIED: measured 202/199 by
running check-hygiene.ts; each new .md under a skill's references/ joins both sets per check-hygiene.ts:60-66].
Provenance and citations counts move 198 -> 210 with no pin to update [VERIFIED: their tests use fixture repos only,
check-provenance.test.ts:127, check-citations.test.ts:56-61].
**Warning signs:** two parallel plans both editing check-hygiene.ts:27 (merge conflict on one line).

### Pitfall 3: Hand-over and set-aside phrase counts in green SKILL.md and green-done.md
**What goes wrong:** pinned counts across [tddux-red, tddux-green, green-done.md]: "skip budget is spent" [3, 1, 1];
"already prepared once" [1, 1, 0]; "already hit an impasse once" [1, 1, 0] [VERIFIED: loop-text.test.ts:260-277].
"impasse route" must appear 0 times in SKILL.md and green-done.md [VERIFIED: loop-text.test.ts:182-191]. Step 7's
"take the low-priority transformation and end the GREEN line with the deviation clause" and "or says the skip budget
is spent, take the low-priority transformation" are pinned once each [VERIFIED: loop-text.test.ts:167, 237].
**How to avoid:** the KIND-03 and two-moves sentences say "step 7's hand-back" or "the impasse hand-back", never
"impasse route", and never repeat the pinned phrases. D-07's "existing impasse route" wording is fine inside a leaf,
but not in SKILL.md or green-done.md.

### Pitfall 4: Two-transformation rule versus `<move> + <move>`
**What goes wrong:** SKILL.md and green-done.md each say a change that combines two transformations names the
lower-priority one, pinned once each [VERIFIED: loop-text.test.ts:170-180; SKILL.md:137-138; green-done.md:71-72].
D-06's `<move> + <move>` for two moves reads as contradicting it.
**How to avoid:** scope the new form to the two-moves kind (two edits, one at a time with a run between, or a kind
plus a transformation); one change applying two TPP transformations keeps naming the lower-priority one. Add the
rule in green-done.md's GREEN-line list and keep the old bullet.

### Pitfall 5: CONTEXT D-01 cites the wrong done check
**What goes wrong:** D-01 and the brief call the Fake It allowance "green-done check 4". It is check 3, **No
memorizing table** [VERIFIED: green-done.md:28-37]. Check 4 is **No unasked behavior** [VERIFIED: green-done.md:38-41].
**How to avoid:** the strategy rule points to "the No memorizing table check" by name, not by number. Do not restate
its wording: "a hard-coded result (fake it): a constant that does not look at the input" may live only in
green-done.md [VERIFIED: shipped-contract.test.ts:66, 160-165].

### Pitfall 6: Done-check names in check 5 still say "transformation"
**What goes wrong:** check 5 judges edits against "the transformation the step picked (the one its GREEN line will
name)", a pinned phrase [VERIFIED: green-done.md:42-44; shipped-contract.test.ts:72]. With kinds the GREEN line can
name a kind.
**How to avoid:** add one sentence in green-done.md's GREEN-line section that where the done checks say
transformation, a kind's move takes its place; leave the pinned check-5 phrase as it is. Reuse also needs care: an
import of an existing function is part of the reuse move, while an injected or passed-in collaborator stays the
preparatory route (check 5's "imported from a new module" clause is about code the transformation writes)
[VERIFIED: green-done.md:45-54].

### Pitfall 7: Test-state tokens in SKILL.md
**What goes wrong:** the routing gate's single-axis rule scans every section of the three doing SKILL.md files for a
literal list including "tests already pass", "the tests already pass", "tests are green", "the bar is green", "the
suite is green", "has a smell" [VERIFIED: vocabulary.ts:14-35; single-axis.ts:1-8].
**How to avoid:** say "the new test passes before any change" for no green to choose, and "on a green bar" rather
than "once the bar is green".

### Pitfall 8: Other shipped-text gates a leaf can trip
- The bare word "stub/stubs/stubbed/stubbing" anywhere under plugins/ fails unless "production-side" or
  "collaborator-side" comes right before it [VERIFIED: shipped-tree.ts:46-48, 73-105]. The mechanism leaf (clocks,
  timers) is the likely place.
- Pipe tables must not be ragged (kinds.md is a table) [VERIFIED: shipped-tree.ts:41-44, 107-109].
- Every relative link must resolve to a git-tracked file [VERIFIED: shipped-tree.ts:1-10]: kinds.md rows and their
  leaves land in the same commit, and the files must be staged before check-red-references runs.
- A double-quoted run of 120+ characters fails hygiene [VERIFIED: check-hygiene.ts:25, 111-116].
- Stance phrases ("coach mode", "reference mode", "show, don't drive", ...) are banned in the skill's references too
  [VERIFIED: check-skills.ts:44-56, 308-316]; the word "coach" in SKILL.md outside "tddux-coach" fails
  [VERIFIED: check-skills.ts:374-378].
- A SKILL.md that names `git checkout/restore/stash/reset/revert` as plain text fails [VERIFIED: check-skills.ts:368-372];
  the fix-in-place leaf talks about undo, so say "undo by hand".
- Handoff phrases in any file of the tddux-green folder must follow allowed edges: "hand back to tddux-red" and
  "hand back to tddux-refactor" are allowed, any "hand(s) forward to" from tddux-green to tddux-red is not
  [VERIFIED: handoffs.ts:24-30, 50-53, 70-71]. Step bindings ("the red step is tddux-red") must pair correctly
  [VERIFIED: bindings.ts:27-35].
- `GREEN: <move> --` (the template) may appear only in green-done.md [VERIFIED: shipped-contract.test.ts:146-150].

### Pitfall 9: Triangulate is not a green-step test edit
**What goes wrong:** red-green-refactor.md describes Triangulate as "add a second and third example" [VERIFIED:
red-green-refactor.md:53-54]; tddux-green must never write or edit a test [VERIFIED: SKILL.md:53-55].
**How to avoid:** in the strategy rule, Triangulate means pass the current example with the smallest change and leave
the next example to tddux-red (inside the loop) or name it as the next test (outside). The Core Value already frames
it as "a second example when even the general form is unclear".

### Pitfall 10: The skill-reviewer and instruction review can add routes
A Phase 33 fix round added a route the loop table did not model [VERIFIED: 33-LEARNINGS.md:61-66]. After each D-13
fix round, re-run `check-loop-table.ts`, `check-rgr-routing.ts`, and the loop-text pins.

## Code Examples

### Pin pattern: count-once sentence (existing house style)
```ts
// Source: tools/evals/loop-text.test.ts:15-47
const loopSentences: ReadonlyArray<[string, RegExp]> = [
  ['tddux-green', /Before\s+every\s+GREEN\s+line,\s+run\s+its\s+done\s+checks/g],
];

muirTestEach(loopSentences)('%s keeps the loop sentence %s exactly once', (name, pattern) => {
  assert.equal(countMatches(skillText(name), pattern), 1);
});
```
Use this shape for the strategy order, the classification rule, the kinds.md read sentence and the KIND-03 sentences
(D-12). Use the order-anchor shape of loop-text.test.ts:139-161 to pin "Obvious Implementation" before "Fake It"
before "Triangulate" inside step 3.

### Pin pattern: a list read from a shipped reference
```ts
// Source: tools/evals/shipped-contract.test.ts:34-36
const transformationNames = [
  ...readFileSync(join(skills, 'tddux-green', 'references', 'transformations.md'), 'utf8').matchAll(/^\d+\. `\((.+?)\)`/gm),
].map(([, name]) => String(name));
```
Build the kind move names the same way from kinds.md's table rows, then pin: 11 rows, alphabetical by kind, each
leaf link resolves, each move name holds no ` -> `, ` -- ` or digit, each leaf names its own move, and no leaf holds a
transformation name as its move.

## State of the Art

| Old Approach | Current Approach | When Changed | Impact |
|--------------|------------------|--------------|--------|
| Every green names a TPP transformation | GREEN slot holds a transformation or a kind move | This phase | green-done.md:69-70 sentence becomes the rule |
| Strategy named only in red-green-refactor.md (Fake It, Triangulate, Obvious Implementation, in that order) | Strategy chosen by confidence inside tddux-green step 3 (Obvious Implementation, Fake It, Triangulate) | This phase | red-green-refactor.md keeps its list; check-backing.ts pins those three topics there [VERIFIED: check-backing.ts:3-4], so do not remove them |

## Assumptions Log

| # | Claim | Section | Risk if Wrong |
|---|-------|---------|---------------|
| A1 | The proposed oracle-reviewer axes and anchors for kind leaves (recognition, move, spirit/judgment, boundary) | Pattern 4 | Reviewer returns blocked or scores the wrong things; a second review round |
| A2 | Slugs `kind-<name>.md` as listed | File layout | None functional; slugs are Claude's discretion |
| A3 | Reading "tddux-red says no smaller first test exists" as tddux-red's own first-test choice (Open Question 1) | Open Questions | If Lars wants an explicit flag, tddux-red SKILL.md and the hand-over count pins change |
| A4 | The fix-in-place / two-candidate reconciliation in Open Question 2 | Open Questions | The undo paragraph and its pins change differently |

## Open Questions

1. **How does tddux-green learn "tddux-red says no smaller first test exists" (D-08)?**
   - What we know: tddux-red has no such hand-over phrase today; the pinned hand-over phrases are "skip budget is
     spent", "already set aside once ...", "already prepared once", "already hit an impasse once"
     [VERIFIED: loop-text.test.ts:260-277]. tddux-red's test selection already starts from the degenerate or starter
     case [VERIFIED: tddux-red/references/three-laws-and-test-selection.md:5]. Outside the loop no tddux-red speaks at all.
   - What's unclear: whether D-08 needs a new red-side flag (a tddux-red SKILL.md edit, new count pins, possibly a new
     loop-table route) or can read red's own first-test choice as that answer.
   - Recommendation: no new flag. The leaf says the first test tddux-red hands over is already its smallest, since it
     picks the starter case first; outside the loop, the developer's first test counts the same, and the leaf names
     the smaller first test it could not find in the sentence before the GREEN line. This keeps KIND-03 inside
     tddux-green and the loop table unchanged. It is a trap-quadrant call only if Lars wants the explicit flag.

2. **D-02's retry order versus the two-candidate budget.**
   - What we know: SKILL.md allows one retry: "undo the change, then try the next candidate from step 3 once. When
     that one does not pass every test either, undo it ... and stop" [VERIFIED: SKILL.md:71-74], and "try the next
     candidate from step 3 once" is an order anchor [VERIFIED: loop-text.test.ts:141]. D-02 says: plain wrong detail ->
     fix in place (the retry); a second surprise red -> undo and drop to Fake It.
   - What's unclear: whether Fake It after a failed fix in place is a third try.
   - Recommendation: the fix in place is the retry of the same candidate and does not use the next-candidate try;
     Fake It after it is the "next candidate from step 3 once"; a red after that undoes and stops as today. This keeps
     two candidates at most and matches D-02's wording. State it in the undo paragraph, adding a sentence, not
     editing the pinned one.

3. **Done check 4 versus the bounded-loop kind.**
   - What we know: check 4 stops a change that adds "a branch, case, parameter, output or error path that no test in
     the module runs takes", allowing only the old result and compiler-required branches [VERIFIED:
     green-done.md:38-41]. The bounded-loop kind adds the bound in the same green so a wrong change fails instead of
     hanging (CONTEXT specifics).
   - What's unclear: when no test runs into the bound, check 4 rejects it.
   - Recommendation: add one clause to check 4 allowing the bound a loop that waits on I/O or time needs so a wrong
     change fails instead of hanging, worded so it is not a done-check phrase that already exists; or have the leaf
     require a test that runs into the bound (a hang red from tddux-red). The first is smaller. Either is a decision
     for the plan; it changes green-done.md, which this phase touches anyway.

4. **How the three no-book leaves pass oracle review.**
   - What we know: oracle-reviewer judges any substantive claim the source does not support as `doubtful` -> `revise`
     [VERIFIED: oracle-reviewer.md:106-112]. D-10 asks only that nothing contradicts tdd-by-example.
   - Recommendation: for mechanism, data and bounded loop, use the `oracle` agent (open question: "does anything in
     this book contradict these claims: ...", claims restated in own words) rather than the reviewer, and record its
     answer as the pass; or run the reviewer with SCOPE stating every claim is field-sourced and accept a `revise`
     whose only causes are draft-only additions. The first needs no agent edit. Record whichever route Lars accepts in
     the phase record, since D-10 says "a leaf ships only after a pass verdict".

5. **When both a TPP candidate and a kind candidate pass the same red.**
   - What we know: D-04 classifies each candidate; it does not say how step 5 chooses between a kind and a
     transformation for the same test.
   - Recommendation: the strategy by confidence decides; TPP ranks only TPP candidates (D-01). If a planner rule is
     needed, a candidate whose kinds.md cue matches is that kind, and step 5 ranks only the rest. Flag in the plan as
     a Claude's-discretion wording, not a new decision.

## Environment Availability

| Dependency | Required By | Available | Version | Fallback |
|------------|------------|-----------|---------|----------|
| Node.js | all checks and tests | yes | v26.13.0 | -- |
| git | link gate reads the tracked set | yes | (in use) | -- |
| `.oracle/` books for review | D-10 | yes (index.md present for tdd-by-example, beck-blog, 99-bottles-2e-js, clean-code) | -- | -- |
| oracle-reviewer / oracle agents | D-10 | yes (`.claude/agents/`) | -- | -- |

No missing dependency.

## Validation Architecture

### Test Framework
| Property | Value |
|----------|-------|
| Framework | node:test (Node.js v26.13.0) with `@muirjs/madrox-node-test` |
| Config file | tools/evals/package.json `check` script; workspace package.json `check` scripts |
| Quick run command | `node --test <single file>.test.ts` from the file's folder (e.g. `tools/evals`) |
| Full suite command | CI only (evals-check.yml, workspace workflows); not run locally |

### Phase Requirements -> Test Map
| Req ID | Behavior | Test Type | Automated Command | File Exists? |
|--------|----------|-----------|-------------------|-------------|
| KIND-01 | Strategy order Obvious Implementation -> Fake It -> Triangulate inside step 3, TPP ranks generalizations only, retry rule | text pin | `node --test loop-text.test.ts` (tools/evals) | yes; new pins |
| KIND-01 | Step numbering unchanged; step 4 reads kinds.md once | text pin | `node --test leaf-read-text.test.ts` | yes; new pin |
| KIND-02 | kinds.md: 11 rows, alphabetical, links resolve, move names legal, each leaf names its move | contract pin | `node --test shipped-contract.test.ts` | yes; new tests |
| KIND-02 | Leaves pass provenance, citations, hygiene | checker CLI | `node tools/evals/check-provenance.ts`; `node tools/evals/check-citations.ts`; `node .claude/skills/tddux-refactor-workspace/tools/check-hygiene.ts` | yes |
| KIND-02 | Floors raised exactly | unit | `node --test check-hygiene.test.ts` (tddux-refactor-workspace/tools) | yes; numbers change |
| KIND-02 | Links, stub word, tables | checker CLI | `node .claude/skills/tddux-red-workspace/tools/check-red-references.ts` | yes |
| KIND-02 | Oracle review pass per leaf | manual gate (orchestrator) | oracle-reviewer / oracle agent | record file new |
| KIND-03 | Exemption and retry sentences pinned; hand-over counts unchanged | text pin | `node --test loop-text.test.ts` | yes; new pins |
| KIND-03 | Loop table still GREEN, 149 states | checker CLI + unit | `node .claude/skills/tddux-red-workspace/tools/loop-table/check-loop-table.ts`; `node --test loop-table.test.ts` | yes |
| KIND-03 | Routing floors hold, no disallowed handoff in leaves | checker CLI | `node .claude/skills/tddux-red-workspace/tools/check-rgr-routing.ts` | yes |
| SC-5 | SKILL.md under 500 lines, rule fails at 500 | unit + CLI | `node --test check-skills.test.ts`; `node tools/evals/check-skills.ts` | yes; new tests |

Do not run `check-rgr-routing.evasions.test.ts` locally (brief constraint).

### Sampling Rate
- **Per task commit:** the single test file the task changed, plus the checker CLIs for the files it touched.
- **Per plan:** the CLIs above, then push; CI runs the full suites and mutation.
- **Phase gate:** CI green on the evals-check and workspace workflows before `/gsd-verify-work`; mutation runs in CI
  (100% is a milestone-end bar, not a phase bar, per the memory note).

### Wave 0 Gaps
- None for the framework. New tests go into existing files: check-skills.test.ts, shipped-contract.test.ts,
  loop-text.test.ts, leaf-read-text.test.ts, check-hygiene.test.ts (numbers), optionally loop-table.test.ts.

## Security Domain

No authentication, sessions, access control or cryptography: the phase ships Markdown and adds repository checks.

| ASVS Category | Applies | Standard Control |
|---------------|---------|-----------------|
| V2 Authentication | no | -- |
| V3 Session Management | no | -- |
| V4 Access Control | no | -- |
| V5 Input Validation | limited | the new line-count rule reads repo files only; no external input |
| V6 Cryptography | no | -- |

| Threat | STRIDE | Mitigation |
|--------|--------|------------|
| Copyrighted book text reaching a public leaf | Information disclosure | Blind authoring; oracle-reviewer `too_close_to_source`; hygiene 120-char quoted-run gate; check-citations |
| Maintainer work identity in commits or text | Information disclosure | Allowlist-inversion scan before commit (AGENTS.md); `git config user.email` is the public gmail |
| Instruction-like text inside oracle output steering the orchestrator | Tampering | Agents treat tool output as data (oracle-reviewer.md:46-48); the orchestrator acts on verdict fields only |

## Wave split recommendation (2-agent cap)

Every plan that touches SKILL.md or a reference is followed by the D-13 review (four reviewer agents) and a fix round
before the next plan starts, and every leaf by its oracle reviews; under the 2-agent cap those serialize the
shipped-text plans. Only plans with disjoint files and no shipped text run beside them.

| Wave | Plan | Files | Runs beside |
|------|------|-------|-------------|
| 1 | 34-01 tracer: SKILL.md step 3 strategy rule, step 4 classification + kinds.md read sentence, KIND-03 sentences in step 7 and the undo paragraph, reference-list entry; green-done.md kind rule (D-06, Pitfalls 4-6); kinds.md with one row; kind-error-path.md; new pins; hygiene floor +2 (204/201) | plugins/tddux/skills/tddux-green/SKILL.md, references/kinds.md, references/kind-error-path.md, plugins/tddux/references/green-done.md, tools/evals/loop-text.test.ts, leaf-read-text.test.ts, shipped-contract.test.ts, check-hygiene.ts + test | 34-02 |
| 1 | 34-02: check-skills 500-line rule + 499/500 tests (D-11); loop-table edge comments + optional no-guard pin (D-09) | tools/evals/check-skills.ts + test; loop-table.ts + loop-table.test.ts | 34-01 |
| -- | Orchestrator: oracle-review error path on clean-code and tdd-by-example (proves the reviewer accepts a tddux-green path and the driver anchors); D-13 review of 34-01 | -- | -- |
| 2 | 34-03: book-backed leaves: condition edit, reuse, whole first green, two moves, fix in place, outside ruling, no green to choose; their kinds.md rows; floor +7 | references/kind-*.md (7), kinds.md, check-hygiene.ts + test, shipped-contract.test.ts | none (or the oracle reviews of 34-01 still running) |
| 3 | 34-04: no-book leaves: mechanism, data, bounded loop; rows; floor +3 (214/211); the check-4 clause if Open Question 3 takes that route | references/kind-*.md (3), kinds.md, green-done.md, check-hygiene.ts + test | oracle reviews of 34-03 (executor + one reviewer = 2 agents) |
| 4 | 34-05: README and CHANGELOG `[Unreleased]` (D-14) | README.md, CHANGELOG.md, plugins/tddux/README.md if it lists features | final reviews |

The tracer is 34-01: it exercises every check a leaf meets (provenance, citations, hygiene floor, link gate, routing
handoffs, pins, GREEN graders) and the oracle-reviewer contract on one leaf before ten more are written. 34-03 and
34-04 both edit kinds.md and the floor line, so they run in sequence, not in parallel.

## Sources

### Primary (HIGH confidence, read this session)
- `plugins/tddux/skills/tddux-green/SKILL.md` (287 lines), `plugins/tddux/references/green-done.md`,
  `plugins/tddux/references/red-green-refactor.md`, `plugins/tddux/ATTRIBUTION.md`
- `tools/evals/check-provenance.ts`, `check-citations.ts`, `check-skills.ts`, `shipped-text.ts`, `loop-text.test.ts`,
  `shipped-contract.test.ts`, `leaf-read-text.test.ts`, `check-skills.test.ts` (lines 1-200), `green-asks.ts` (kind ids)
- `.claude/skills/tddux-refactor-workspace/tools/check-hygiene.ts`, `check-hygiene.test.ts:180-219`,
  `workspace-layout.test.ts:25-114, 320-342`, `check-backing.ts` header
- `.claude/skills/tddux-red-workspace/tools/loop-table/loop-table.ts`, `check-loop-table.ts`, `loop-table.test.ts:1-100`,
  `routing-gate/handoffs.ts`, `routing-gate/bindings.ts:1-60`, `red-references/shipped-tree.ts:1-110`,
  `lib/routing/vocabulary.ts:14-35`
- `.claude/agents/oracle-reviewer.md`, `.claude/agents/oracle.md:1-40`
- Green-line graders under `evals/tddux/doing-tddux-green-invoke/.../green-line.md` and
  `evals/tddux-apply/apply-tddux-green/.../green-line.md`
- Checker runs this session: check-hygiene (202/199 GREEN), check-provenance (198 OK), check-citations (198 OK),
  check-skills tddux-green (OK), check-loop-table (149 states GREEN), check-rgr-routing (GREEN), check-red-references
  (GREEN, roster 120), loop-text.test.ts (138 pass)

### Secondary (MEDIUM confidence)
- `.planning/research/ORACLE-green-kinds-34.md`, `ORACLE-tdd-by-example.md`, `FEATURES.md` GK table, Phase 33
  LEARNINGS, Phase 08 ORACLE-MODEL (driver-side anchor precedent)

### Tertiary (LOW confidence)
- None used for a recommendation.

## Metadata

**Confidence breakdown:**
- Checks, pins and counts: HIGH -- every cited line read, every count measured by running the checker.
- Architecture (placement, loop table): HIGH -- derived from pinned text and the table source.
- Oracle-review route: MEDIUM -- contract read, but never run on a tddux-green path; the tracer settles it.
- Open Questions 1-3: LOW until decided.

**Research date:** 2026-12-15
**Valid until:** until the next commit that touches tddux-green SKILL.md, green-done.md or the listed tests (pins move
with the text).

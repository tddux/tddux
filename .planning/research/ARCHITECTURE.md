# Architecture Research: the green step in milestone v0.1.2

**Domain:** a Claude Code plugin (`tddux`) whose step skills route a request to the skill that owns its
red-green-refactor step; this milestone adds greens that the Transformation Priority Premise (TPP) has no
transformation for.
**Researched:** 2026-12-13
**Confidence:** HIGH for the map of what exists (read from the repository); HIGH for the direction the oracle
answers give (five of six answers agree); MEDIUM for the recommendation, which is Claude's synthesis and is
decided later in the milestone.

Source labels used below:

- `[repo]` -- read from this repository at `gsd/v0.1.2` (HEAD e3b42b2b), measured.
- `[oracle: <file>]` -- one of the six oracle answers in `.planning/research/ORACLE-*.md`. These outrank every
  other source (Lars 2026-12-13: "the oracle is the most important researcher and the most authorative source").
  Where an oracle file marks a point as the oracle's own inference, this file says so.
- `[triage]` -- `.planning/research/lz-tdd-field-triage-2026-11-24.md` (theme D and the `lz-green` milestone
  section; `lz-*` are the old names of the `tddux-*` skills).
- `[docs]` -- Claude Code documentation, read 2026-12-13 through the docs search endpoint. HIGH.
- `[inferred]` -- Claude's reasoning from the above, not measured.

---

## 1. What exists today

### System overview

```
                         user request / parent agent
                                     |
              +----------------------+-----------------------+
              |  skill descriptions (the listing decides     |
              |  which SKILL.md loads first)                 |
              +----------------------+-----------------------+
                                     |
   +----------------+   +------------+-----+   +------------------+   +--------------+
   | tddux-red      |   | tddux-tpp        |   | tddux-refactor   |   | tddux-coach  |
   | step 1 router  |   | step 1 router    |   | step 1 router    |   | explains,    |
   | (a)-(e)        |   | (a)-(e)          |   | (a)-(e)          |   | never edits  |
   | RED: / PIN:    |   | GREEN: n (name)  |   | REFACTOR:        |   | no line      |
   +-------+--------+   +--------+---------+   +---------+--------+   +--------------+
           |   loop: red -> tpp -> refactor -> red (tddux-red holds the goal)  |
           +---------------------------+---------------------------------------+
                                       |
            plugins/tddux/references/red-green-refactor.md
            ("The seam across the three steps" = the source restatement of the router)

   repository-only guards (nothing ships):
     .claude/skills/tddux-red-workspace/tools/   routing gate, evasion corpus, ask-class registry
     tools/evals/                                skill contract, eval harness, report-line graders
     evals/tddux/, evals/tddux-apply/            trigger, doing, routing and apply suites
```

### Component responsibilities

| Component | File | Owns today | Evidence |
|-----------|------|------------|----------|
| tddux-red | `plugins/tddux/skills/tddux-red/SKILL.md` (307 lines) | The red step; holds the loop's goal; owns skips (impasse set-aside, "a test that has been skipped once is never skipped again"); edits earlier tests' expected results when a request changes behavior they assert (step 5); stops when "a seam is needed first" | [repo] |
| tddux-tpp | `plugins/tddux/skills/tddux-tpp/SKILL.md` (234 lines) + `references/transformations.md`, `fibonacci-worked-example.md`, `typescript-and-tco.md` | The whole green step: branch (b) of every router names it; picks the highest-priority transformation, runs the module tests, writes `GREEN: <number> (<transformation>) -- ...`; step 7 impasse hands back to tddux-red or takes the low-priority transformation and names a refactoring for after the green | [repo] |
| tddux-refactor | `plugins/tddux/skills/tddux-refactor/SKILL.md` (321 lines) + catalogs | The refactor step; refuses to start on a failing test; inside the loop, undoes tddux-tpp's change when the first run after a GREEN line fails | [repo] |
| tddux-coach | `plugins/tddux/skills/tddux-coach/SKILL.md` (150 lines) | Explains; its "Green step" list points only at tddux-tpp's three references; its walk-through reads tddux-tpp's SKILL.md for the green pick | [repo] |
| Shared seam | `plugins/tddux/references/red-green-refactor.md` (78 lines) | "Green-bar strategies" (Fake It, Triangulate, Obvious Implementation) "belong to the green step, and tddux-tpp is the skill that owns that step"; the five-step refactor-before-green variant is presented "as one position among these" | [repo] |
| Routing gate | `.claude/skills/tddux-red-workspace/tools/check-rgr-routing.ts` + `routing-gate/*.ts` (about 4,100 lines with tests) + `lib/routing/*.ts` | Exhaustive, disjoint, single-axis classifier over 11 declared surfaces; ask-class drift between the seam and each copy (`drift.ts`); forward hand-off rule (`handoffs.ts`); coverage floors (`floors.ts`) | [repo] |
| Corpus | `.claude/skills/tddux-red-workspace/tools/rgr-cases.json` (c1-c13) | One source for the gate's match tokens and the routing eval prompts; c6 is the make-pass case | [repo] |
| Skill contract | `tools/evals/check-skills.ts` | `doingSkills` table: red -> tpp -> refactor, report-line prefixes, Doing sections, fenced report-line examples, description cap | [repo] |
| Evals | `evals/tddux/{trigger,doing,doing-*-invoke}-tddux-tpp/`, `routing/`, `routing-forced/`; `evals/tddux-apply/apply-tddux-tpp*` | Trigger, doing and apply suites per skill; apply graders read the GREEN line with `GREEN: [^\n]+ -- [^\n]+ passes; \d+ tests green` | [repo] |

### Where the green step is named (every place a design must reach)

Measured with `rg -l tddux-tpp` outside `.planning/` [repo]:

| Area | Files naming tddux-tpp | What they hold |
|------|------------------------|----------------|
| `plugins/tddux/` | 10 | The four SKILL.md files, the seam, `three-laws-and-test-selection.md` (the `laws-classify` surface), `vitest-typescript-mechanics.md`, `principles.md`, `typescript-and-tco.md`, the plugin README |
| `.claude/skills/` (workspaces) | 111 | Routing gate, evasion corpus, variants builder, e2e fixtures, `tddux-tpp-workspace/` |
| `tools/evals/` | 17 | Skill contract, names table (`renamedSkills`), apply and port tests |
| `evals/` | 193 | Case folders and graders |
| Root | README.md, CHANGELOG.md, CLAUDE.md, `.claude-plugin/marketplace.json` description, `plugin.json` description | Install docs and listing text |

About 1,190 occurrences in all. Outside the repository, Lars's user-scope `~/.claude/skills/lars-mode/references/test-first.md`
and the subagent routing text name `tddux:tddux-tpp` for every green step [repo: read of test-first.md lines 9-33].

---

## 2. What the oracle answers say about the shape

| Question | Answer across the oracle files | Source |
|----------|--------------------------------|--------|
| One green skill or several specialists? | One green activity that draws on several named move families; TPP-style generalization is one family inside it. Nothing ranks all code changes by simplicity, so the sources give "no basis for making TPP the umbrella". | [oracle: beck-written, sec. 6, oracle's inference]; [oracle: beck-blog, sec. 6, oracle's inference]; [oracle: clean-code, sec. 6, oracle's inference: "TPP becomes one strategy inside the green skill"] |
| Separate green from refactor? | Yes: different phases with different rules; no refactoring while making the test pass ("two hats"). | [oracle: clean-code, sec. 5]; [oracle: refactoring-2e, sec. 1]; [oracle: beck-blog, sec. 2] |
| A TPP skill beside a green skill? | Fits, and so would one green skill that replaces it, provided an "is the code open?" check runs first. | [oracle: 99-bottles, sec. 6, oracle's inference] |
| Preparatory refactoring (opening the code before green) | Belongs to the structure/refactoring hat, done with every test passing, before the behavior change; "set the failing test aside, or prepare before writing it" is the oracle's reconciliation, not the book's words. Beck's kanban essay places "refactor, if necessary, to prepare" after the failing test and before the logic change; Tidy First and TDD order conflict and are left to judgment. Metz: is the code open? no -> refactor first, then make the red by editing an existing expected output. | [oracle: refactoring-2e, sec. 2 and 5]; [oracle: beck-written, sec. 5]; [oracle: 99-bottles, sec. 3 and 6]; [oracle: beck-blog, sec. 2] |
| Who changes earlier tests' expectations? | Change expected values before the program, never after; an agent never edits or deletes a test that states an expected value; a changed requirement's red edits the expected output of an existing test. | [oracle: talks, sec. 4]; [oracle: 99-bottles, sec. 4]; [oracle: beck-blog, sec. 4] |
| Checks a green needs in an agent | All tests pass (not a fraction), no test edited or deleted, no input-memorizing lookup table, small steps; Beck's augmented-coding prompt adds "every compiler and linter warning resolved" before commit. | [oracle: talks, sec. 4 and 6, the checks list is the oracle's inference]; [oracle: beck-blog, sec. 4 and 5] |
| Non-TPP move families with a source | Error paths: try/catch scaffold first, then fill the handler (Clean Code Ch.7); wished-for interface with a fake, adapter later (Ch.8); Fake It / Obvious Implementation / Triangulate (99 Bottles Ch.2, as Beck's); make the hard change easy first (TCR); First One Then Many successions and parallels; ties judged by hidden concepts and metrics (99 Bottles Ch.2, Ch.6). | [oracle: clean-code, sec. 2]; [oracle: 99-bottles, sec. 1 and 3]; [oracle: beck-blog, sec. 1] |

Reading for the architecture [inferred from the rows above]: the books want **one owner of the green step** whose
procedure chooses among move families, with the TPP list as the family for data and control-flow generalization,
and with **preparatory refactoring routed to the refactor step under a green bar**. They do not settle whether the
TPP family lives in its own skill or in a reference of the green skill; 99 Bottles explicitly allows both.

---

## 3. Candidate architectures

All three keep tddux-red, tddux-refactor and tddux-coach as they are in role. They differ in who owns branch (b)
and where the TPP procedure lives.

### Candidate A: new `tddux-green` owns the green step; `tddux-tpp` stays a separate TPP specialist

**Shape.** `plugins/tddux/skills/tddux-green/SKILL.md` becomes the destination of branch (b) in every router. Its
procedure: (1) classify the ask (the same (a)-(e) router as its siblings); (2) assume the phase is sound and make
the pre-change runs (moved from tddux-tpp's step 2 and "Doing the step"); (3) the open check: does the green need
the code opened first? if so, hand back for a preparatory refactoring (section 5); (4) name the green kind (data or
control-flow generalization, error path, editing an existing condition, collaborator or seam, mechanism or timing,
data or config, whole first component, bounded loop over I/O, tie-break; triage D1-D8); (5) for generalization,
hand the test to tddux-tpp (load it through the Skill tool and follow it), which writes its numbered GREEN line as
today; for every other kind, apply the named move from a `references/` leaf and write its own GREEN line;
(6) the green-done checks (all module runs pass, no test edited or deleted, no input-memorizing special case,
neighbouring specs and the project's lint and formatter where it has them).

**tddux-tpp** keeps its command, its transformation list, its numbered GREEN line and its evals. Its step 1 gains
the clause the repository already uses for loop hand-overs: "A failing test that tddux-red hands over inside its loop
is branch (b)" [repo: tddux-tpp step 1] becomes "a failing test that tddux-green hands over is tddux-tpp's". Its
description narrows to the TPP-named asks (TPP, transformation priority, the next transformation) and sends a
generic make-this-test-pass ask to tddux-green.

**Sub-decision A1 vs A2 (who owns a TPP-named ask).** A1: an ask that names TPP or "the next transformation"
stays tddux-tpp's in every router (two green-side ask classes, two owners, disjoint by token). A2: every green ask
goes to tddux-green and tddux-tpp is reached only from it or by its explicit `/tddux:tddux-tpp` command. A1 keeps the
`trigger-tddux-tpp` suite meaningful; A2 keeps one green owner in the gate. Recommendation inside A: A1, because the
command and its trigger words already have users and evals [inferred].

**Routing changes.** Branch (b) owner `tddux-tpp` -> `tddux-green` in the seam, the three step-1 copies, the three
narratives, `laws-classify`, and a fourth step-1 copy in tddux-green. Branch (c) ("then tddux-tpp applies the
transformation") -> "then tddux-green makes it pass". tddux-red step 6 "Hand off forward to tddux-tpp" -> tddux-green.
tddux-tpp's "load the tddux-refactor skill next" stays; tddux-green gains the same sentence for its own kinds.
Under A1, one new ask class (`next-transformation`, owner tddux-tpp) joins the registry.

**Files and guards touched** [repo]:

- New: `plugins/tddux/skills/tddux-green/SKILL.md`, `tddux-green/references/` (green-kind leaves, green-done checks);
  `.claude/skills/tddux-green-workspace/` if it gets its own evals workspace; `evals/tddux/{trigger,doing,doing-*-invoke}-tddux-green/`;
  `evals/tddux-apply/apply-tddux-green*`.
- Modified shipped text: tddux-red (step 1 (b)/(c), narrative, step 6, loop paragraph "load the tddux-tpp skill"),
  tddux-refactor (step 1, narrative, the after-GREEN undo paragraph names "tddux-tpp's change"), tddux-tpp (step 1,
  narrative, description, Two modes, "Where you stop"), tddux-coach (description, hand-off list, Green step
  references, walk-through pointer), `red-green-refactor.md` (seam, "Green-bar strategies" owner, scope line),
  `three-laws-and-test-selection.md`, `plugin.json` and `marketplace.json` descriptions, README, CHANGELOG.
- Routing gate: `lib/routing/surfaces.ts` (`skillNames` gains `tddux-green`; three new surfaces green-step1,
  green-modes, green-narrative; its pinned test of eleven surfaces), `routing-gate/handoffs.ts` (`nextSkill`: red ->
  green, green -> refactor, tpp -> refactor; `handoffFloor`), `routing-gate/drift.ts` (`omits` rows for the new
  surfaces; new ask classes), `routing-gate/floors.ts` (owner vocabulary is `skillNames` + NONE), `intro.ts`,
  `single-axis.ts` (now scans four SKILL.md files), `rgr-cases.json` (c6 owner; new green cases), the evasion
  entries in `tools/evasions/`, `variants/build-variants.ts` (variant C collapses narratives; a fourth narrative).
- Eval contract: `tools/evals/check-skills.ts` `doingSkills` (a second `green` row), `names.ts` unchanged.

**Migration cost for installed users.** None breaking: `/tddux:tddux-tpp` keeps working and keeps its meaning for
TPP asks; `/tddux:tddux-green` is new. Under Lars's SemVer ruling (2026-12-09, verbatim in PROJECT.md: "pre-release
SemVer calls for tddux@0.1.1 for features/patches/bugfixes. It would be tddux@0.2.0 only for breaking changes") this
fits the `v0.1.2` label. Lars's user-scope test-first.md should name tddux-green for the green step; that edit is
outside the project and waits for Lars to ask for it.

**Costs.** A second Skill load per generalization green inside the loop (tddux-green, then tddux-tpp), against the
field's top cost theme A3 (whole SKILL.md re-sent per call) [triage A3]. Two descriptions that both speak of making
a failing test pass compete for triggering; the repository's Sonnet trigger history shows misses on short asks
[repo: `sonnet-trigger-lift-2026-12-01.md`]. Four lettered router copies instead of three.

**Oracle fit.** One green owner, TPP one family inside it reached by consultation: matches [oracle: beck-written],
[oracle: beck-blog], [oracle: clean-code] directly and [oracle: 99-bottles]'s "a green skill beside a TPP skill
that runs the open/closed check first fits".

### Candidate B: widen `tddux-tpp` into the whole green step, keep its name

**Shape.** tddux-tpp's procedure gains the open check and the green-kind step; non-TPP moves go into new
`tddux-tpp/references/` leaves; the GREEN line gets a second form for non-numbered moves.

**Routing changes.** None to ownership: branch (b) already names tddux-tpp. New green-side ask classes (open the
code first, an earlier test contradicts) still enter the seam and the registry.

**Files and guards touched.** tddux-tpp SKILL.md and references, `red-green-refactor.md`, tddux-coach's green list,
new ask classes in `drift.ts` and `rgr-cases.json`, `check-skills.ts` fenced GREEN examples, new eval cases. No
`skillNames`, surface or hand-off change.

**Migration cost.** None.

**Costs.** The skill named for the premise becomes the umbrella the oracle finds no basis for [oracle: beck-written,
sec. 6]; the description must say "TPP" and "error paths, conditions, seams, config" at once, inside the 1,536-char
listing cap [repo: check-skills.ts description cap; CLAUDE.md]. The body grows past its 234 lines on every green call
(A3). The Core Value in PROJECT.md ("this transformation-priority choice must be correct and usable") then rides in
the same body as nine new kinds, so a regression in either shows in the same evals [inferred].

**Oracle fit.** Weak on naming, fine on behavior: the procedure would be the one green owner the books describe, under
a name that says the opposite.

### Candidate C: rename `tddux-tpp` to `tddux-green` and widen it (combined)

**Shape.** `git mv plugins/tddux/skills/tddux-tpp plugins/tddux/skills/tddux-green`; the TPP list, Fibonacci walk and
TCO notes stay as references of tddux-green; the procedure is Candidate A's tddux-green with the TPP steps inline or
in a `references/tpp.md` leaf.

**Routing changes.** Every `tddux-tpp` destination becomes `tddux-green`; ask classes as in B.

**Files and guards touched.** Everything in A's list as a rename rather than an addition, plus
`.claude/skills/tddux-tpp-workspace/` -> `tddux-green-workspace/`, eval suite and case folder names
(`doing-tddux-tpp*`, `trigger-tddux-tpp`, `apply-tddux-tpp*`), `tools/evals/names.ts` `renamedSkills` (it maps
`lz-tpp` to `tddux-tpp` today, so it needs a chain `lz-tpp` -> `tddux-tpp` -> `tddux-green` that `respell` does not
follow in one pass), and the about 1,190 occurrences listed in section 1. Recorded run sets keep their old names and
are read through that table [repo: names.ts header].

**Migration cost.** `/tddux:tddux-tpp` disappears. The marketplace `renames` map migrates plugin names only, not
skills [docs: "Migrate users with a renames map", plugins/host-marketplace]; no skill-level alias is documented
[docs: one search, MEDIUM]. A user's typed command, a project's CLAUDE.md or a user-scope rule that names it breaks
silently. Lars ruled the earlier skill rename "a pre-release breaking change according to SemVer" (2026-12-09,
PROJECT.md Key Decisions), so C makes this release `0.2.0`, not `v0.1.2`, unless a forwarding stub keeps the old
command: a `skills/tddux-tpp/SKILL.md` with `disable-model-invocation: true` (stays off the model's listing, still
user-invocable) whose body says to load tddux-green [inferred from the frontmatter fields in CLAUDE.md's stack
table; the stub's behavior is unmeasured].

**Oracle fit.** Same as A on behavior (one owner, TPP one family); the books do not care about names.

### Comparison

| Criterion | A (green owns, tpp consulted) | B (widen tpp) | C (rename and widen) |
|-----------|-------------------------------|---------------|----------------------|
| Oracle fit | Direct match (5 of 6 files) | Name contradicts "TPP not the umbrella" | Direct match |
| Core Value protection (tddux-tpp's choice correct) | tddux-tpp body and evals unchanged | Same body carries nine new kinds | TPP steps move into a larger body |
| Installed-user break | None | None | Command removed; 0.2.0 unless a stub |
| Fits `v0.1.2` label | Yes | Yes | Only with a stub |
| Router copies | 4 lettered + 4 narratives | 3 + 3 | 3 + 3 |
| Gate changes | `skillNames`, 3 surfaces, hand-offs, ask classes | Ask classes only | Renames throughout, ask classes |
| Per-cycle cost (A3) | Two loads on a generalization green | One larger load | One larger load |
| Trigger risk | Two green-side descriptions compete | One description over-long | One description over-long |
| Repo churn | Additive | Smallest | Largest (rename of ~1,190 mentions, suite folders) |

### Recommendation (a recommendation; the decision is made later in the milestone)

**Candidate A, sub-decision A1:** a new `tddux-green` skill owns the green step and is the destination of branch (b);
`tddux-tpp` stays a separate skill with its command, list and numbered GREEN line, reached from tddux-green for data
and control-flow generalization greens and directly for TPP-named asks.

Why, in three sentences. The oracle answers agree on one green owner with TPP as one family inside it, and A is the
only shape that gets that without either naming the umbrella after TPP (B) or breaking an installed command (C).
It keeps the Core Value's skill and its measured evals untouched while the new kinds land beside it, so a regression
in one does not hide in the other. Its two real costs, a second load per generalization green and two competing
green-side descriptions, are measurable early and reversible, which puts them first in the build order (section 8).

What would flip it [inferred]: if the trigger spike shows tddux-green and tddux-tpp cannot be told apart on Sonnet
5.5 at the recall the routing suites hold today, prefer C with a `disable-model-invocation` stub for the old
command, which leaves one green description in the listing.

---

## 4. Data flow with tddux-green (Candidate A)

### The loop, one cycle

```
tddux-red  RED: <test> -- fails: <reason>
    |  hand off forward to tddux-green ("the test belongs to tddux-red's loop")
    v
tddux-green
    1 classify (branch b, handed over)
    2 pre-change runs: new test alone (red), its module's tests
    3 open check -----------------------------+  not open: hand back (section 5)
    4 green kind                              |
        generalization --> tddux-tpp          |
                            ranks, applies,   |
                            GREEN: n (name)   |
        other kind -----> apply named move,   |
                            GREEN: <move> --  |
    5 green-done checks (all module runs,     |
      no test edited, no memorized input,     |
      lint/format where the project has them) |
    |                                         |
    v                                         |
tddux-refactor  REFACTOR: <names> | none      |
    |                                         |
    v                                         |
tddux-red  next test  <-----------------------+
```

### Report-line contract

- tddux-tpp keeps `GREEN: <number> (<transformation>) -- <test> passes; <n> tests green` [repo].
- tddux-green's own kinds write `GREEN: <move> -- <test> passes; <n> tests green`, the same tail, so the apply grader
  regex `GREEN: [^\n]+ -- [^\n]+ passes; \d+ tests green` and the loop's line list keep working unchanged [repo:
  `evals/tddux-apply/apply-tddux-tpp/*/graders`; inferred for the new form]. The `<move>` vocabulary (one named move
  per green kind) is a requirements item, not settled here.
- `check-skills.ts` reads report lines from fenced `text` blocks; a second green skill needs its own fenced examples
  and a second `kind: 'green'` row [repo].

### Expectation changes (triage B7, green side)

tddux-red step 5 already edits existing tests whose expected result the requested behavior replaces, "so the green
step never meets an old test asserting the replaced behavior" [repo]. The green-side gap is a test that red did not
edit and the correct green turns red. Today tddux-tpp undoes, tries one more candidate, and stops [repo]. With the
oracle's rule (expected values change before the program, never after; the green step never edits a test)
[oracle: talks, sec. 4; oracle: 99-bottles, sec. 4], tddux-green's route is: undo, then hand back to tddux-red naming
the contradicted test, so the red step edits its expectation and the green runs again. Inside the loop that is a
hand-back like the impasse one; outside it, a stop that names the test [inferred].

---

## 5. Preparatory refactoring (opening the code before green)

### Where it is routed today [repo]

| Place | What it does with a needed preparation |
|-------|----------------------------------------|
| tddux-red "Doing the step" | Stops "when a seam is needed first (making it is the refactor step's work, for the tddux-refactor skill)". No hand-off and no return: the loop ends. |
| tddux-red `testing-stance/seams-and-legacy.md` | Same: the red step "stops and names the seam as what is needed, and a later red step starts at the characterization test once the seam is in". |
| tddux-tpp step 7(b) | Takes the low-priority transformation and names "a structure-only refactoring [that] would have opened a higher-priority path ... for the refactor step that follows on the green bar". Preparation after the fact, never before; "You never edit the test or refactor on a red bar here." |
| tddux-refactor "Doing the step" | Stops "when a test fails before the first refactoring". Inside the loop, a failing first run right after a GREEN line undoes tddux-tpp's change. So a preparatory refactoring requested while the new test is red cannot run there. |
| tddux-refactor `principles.md`, `tidying.md` | Name "Preparatory" and "Before" as concepts; no procedure step reaches them from a red test. |
| `red-green-refactor.md` | Presents the five-step refactor-before-green variant "as one position among these, never as the settled rule". |

So no route exists from a red test to a preparatory refactoring and back. The field logged this as C6 (single
project) and B12 (seam needed before the red, confirmed in two projects) [triage].

### Where the oracle puts it

Under the refactoring hat, with every test passing, before the behavior change; the failing test set aside or the
preparation done before the test is written [oracle: refactoring-2e, sec. 5, the set-aside step is the oracle's
inference]; "is the code open?" decided before the easy change [oracle: 99-bottles, sec. 3]; a structure step before
the behavior step, never both in one commit [oracle: beck-blog, sec. 2].

### Proposed route [inferred, built from mechanisms the repository already has]

The repository already has the set-aside: tddux-red's impasse hand-back marks the hard test skipped with the runner's
own skip, keeps it on the test list, and later removes the skip and runs it alone [repo: tddux-red loop paragraph].
Reuse it:

```
tddux-green  open check: not open, preparation <named refactoring> needed
    |  hand back to tddux-red: "needs preparation: <refactoring>"
    v
tddux-red    skip the red test (runner's skip; counts as its one skip)
    |  load tddux-refactor with the named preparatory target
    v
tddux-refactor  every test passing -> apply the preparatory refactoring
               REFACTOR: <names> -- tests green
    |  back to tddux-red
    v
tddux-red    remove the skip, run the test alone -> RED: ... (or PIN: when the preparation made it pass)
    |  hand off forward to tddux-green, "already prepared once"
    v
tddux-green  the easy green; a second open-check failure takes the direct green and names the refactoring (today's 7(b))
```

Outside tddux-red's loop (a bare "make this test pass"), tddux-green may not skip or edit the test (tddux-tpp's rule
"leave the failing test as written", carried over), and undoing through git is forbidden [repo]. Two options for
requirements: stop and name the preparatory refactoring as what is needed, or take the direct green and name the
refactoring for after (today's 7(b)). Recommendation: the stop, because it matches "refactor on a green bar" and the
stop form already exists [inferred].

The red-side twin, B12 (a seam needed before the red can be written), is the same move one step earlier: tddux-red's
stop could become the same hand-off to tddux-refactor and back, with no test to skip. Requirements may scope it into
this milestone or leave it with the red-depth backlog; it shares the tddux-refactor entry point either way.

tddux-refactor needs one change for either route: an entry for "a preparatory refactoring named by the step that
handed over", so its step 1 treats it as branch (d) and its first-run check does not mistake the skipped test's
history for a broken green [inferred].

---

## 6. Routing guard impact, and IR-13

### IR-13, as recorded

"The ask-class registry is closed: an ask added to the seam but not to the registry is never reported; substring
tokens can match an unrelated sentence. Why not now: loud, not silent, on today's tree; the IR-11 merge removes the
closed list." [repo: `.planning/milestones/tddux@0.1.1-phases/28-*/28-INSTRUCTION-REVIEW.md`, row IR-13]

### Where it stands at HEAD [repo: `routing-gate/drift.ts`]

The IR-11 merge happened: `askClasses` now carries each class's corpus cases, and the coverage floors derive from it
("the registry is the one list of asks every rule reads"). The list is still closed. `registryRow` checks one
direction only, that the seam carries every registered class; nothing checks that every ask the seam routes is a
registered class. A sentence added to the seam with a new ask and a destination passes the drift check in every copy,
because `driftOf` iterates `askClasses` only.

### What this milestone does to it

Any of the three candidates adds green-side asks to the seam: at least "make a failing test pass" changes owner
(A, C), and every candidate adds asks such as "open the code first" (preparation), "an earlier test contradicts the
new behavior", and under A1 "the next transformation". On 0.1.1's tree IR-13 was dormant because no asks were being
added; in this milestone it is active: forget one registry entry and the gate stays green while a copy drifts.

The substring half bites too: green-side tokens sit near existing ones. "make a failing test pass" (class
`make-pass`) and "just finished making a test pass" (class `just-finished`, owner tddux-refactor) share "test pass";
IR-01 is the precedent ("structure this test" inside "restructure this test") [repo].

### The same closed-list problem in `skillNames`

`lib/routing/surfaces.ts` pins `skillNames = ["tddux-red", "tddux-tpp", "tddux-refactor"]` and its test asserts that
exact list [repo]. `destinationsIn` recognizes only those names, `floors.ts` builds its owner vocabulary from them,
and `handoffs.ts` keys its tables on them. Nothing compares the list with `plugins/tddux/skills/`. Under A, a branch
routing to `tddux-green` before `skillNames` learns the name affirms no destination: the gate would read a green ask
as routing nowhere [inferred from destinations.ts].

### Recommended guard work, before any routing text changes

1. Close IR-13: add the reverse check, every seam sentence that affirms a destination is covered by at least one
   registered class, as a FAIL row; and a token-collision check, no class's token is a substring of another class's
   token or of a sentence owned by a different class.
2. Derive or check `skillNames` against the plugin's `skills/` folder (minus tddux-coach, which routes nowhere), so a
   fourth step skill cannot be invisible to the gate.
3. Then extend: new surfaces, ask classes, corpus cases, hand-off table, evasion entries.

Under B, steps 1 and 3 still apply; under C, step 2 becomes a rename of one entry.

---

## 7. New versus modified components (Candidate A)

| Component | New / Modified | Change |
|-----------|----------------|--------|
| `plugins/tddux/skills/tddux-green/SKILL.md` | New | Router step 1, open check, green kind, consult tddux-tpp, green-done checks, GREEN line, loop and stop rules |
| `plugins/tddux/skills/tddux-green/references/*.md` | New | One leaf per non-TPP green kind (D1-D8), green-done checks, move names; oracle-sourced in own words (DST-04) |
| `plugins/tddux/skills/tddux-tpp/SKILL.md` | Modified | Description narrowed to TPP asks; step 1 (b) owner and the "handed over by tddux-green" clause; Two modes; Where you stop |
| `plugins/tddux/skills/tddux-red/SKILL.md` | Modified | Branches (b)/(c), narrative, step 6 hand-off, loop paragraph, preparation hand-back handling, expectation hand-back |
| `plugins/tddux/skills/tddux-refactor/SKILL.md` | Modified | Branches (b)/(c), narrative, the after-GREEN undo paragraph, preparatory entry |
| `plugins/tddux/skills/tddux-coach/SKILL.md` | Modified | Description, hand-off list, "Green step" references, walk-through green pointer |
| `plugins/tddux/references/red-green-refactor.md` | Modified | Seam (branch b owner, new asks), "Green-bar strategies" owner, scope line, preparation position |
| `plugins/tddux/skills/tddux-red/references/three-laws-and-test-selection.md` | Modified | `laws-classify` surface |
| `plugin.json`, `marketplace.json`, README.md, plugin README, CHANGELOG.md, ATTRIBUTION.md | Modified | Descriptions, skill list, install commands, sources |
| `tools/lib/routing/surfaces.ts` (+ test) | Modified | `skillNames`, three surfaces |
| `tools/routing-gate/drift.ts`, `floors.ts`, `handoffs.ts`, `intro.ts` (+ tests) | Modified | Registry (and the IR-13 reverse check), omits, hand-off table and floors |
| `tools/rgr-cases.json`, `e2e-rgr-routing/prompts/` | Modified | c6 owner, new green cases (one source for gate and eval prompts) |
| `tools/evasions/*` | Modified | Entries targeting the new surfaces |
| `variants/build-variants.ts` | Modified | Fourth narrative in variant C |
| `tools/evals/check-skills.ts` | Modified | `doingSkills` green row for tddux-green |
| `evals/tddux/*-tddux-green/`, `evals/tddux-apply/apply-tddux-green*` | New | Trigger, doing, invoke and apply suites; a routing case set for green kinds and preparation |

---

## 8. Build order (riskiest unknown first)

1. **Trigger split spike.** Draft the tddux-green and narrowed tddux-tpp descriptions only, package a variant, and
   measure skill-fired on a green-ask set (generic make-pass, TPP-named, each D kind) on Opus 5.5 and Sonnet 5.5.
   This settles A against C before any body is written. It is a metered `claude plugin eval` run, so it waits for
   Lars's approval [repo memory: eval-run approval gate]. Unmetered prep (case set, variant build) can go first.
2. **Guard first.** Close IR-13 (reverse registry check, token-collision check) and make `skillNames` follow the
   skills folder, test-first, at mutation 100 in CI, before any routing text changes, so the routing edits land
   behind a gate that can see them.
3. **Routing skeleton.** tddux-green SKILL.md with step 1 and the hand-offs only (generalization -> tddux-tpp for
   every green), plus all router copies, the seam, corpus cases and hand-off tables; the gate green. At this point
   behavior equals today's, with one more load: a measurable baseline for the per-cycle cost.
4. **Preparatory route.** Open check in tddux-green, the hand-back, tddux-red's skip reuse, tddux-refactor's
   preparatory entry. It crosses three skills and the loop rules, so it goes before the per-kind leaves that depend on
   the open check.
5. **Green kinds.** One reference leaf per D kind, each sourced from the oracle in own words, with the GREEN move
   name; expectation hand-back (B7 green side).
6. **Green-done checks.** Neighbouring specs, lint and formatter where the project has them, no edited tests, no
   memorized inputs (triage green-step entries; [oracle: talks]).
7. **Evals and docs.** Doing, apply and routing suites per kind on both models; README, CHANGELOG, coach pointers.

---

## 9. Anti-patterns

### Making tddux-tpp the umbrella by name
**What people do:** put error paths, seams and config greens under a skill named for the premise.
**Why it's wrong:** the oracle finds no basis for TPP as the umbrella, and the description cap forces trigger words
for two different things into one listing entry [oracle: beck-written, sec. 6].
**Do this instead:** one green owner named for the step; TPP as one family it consults.

### Preparing the code on a red bar
**What people do:** refactor to make room for the green while the new test fails, or mix the structure change into
the green edit.
**Why it's wrong:** every oracle file on the question puts refactoring under a green bar; tddux-refactor's own stop
rule refuses it; a failed preparation cannot be told apart from a broken green [oracle: refactoring-2e; repo].
**Do this instead:** set the test aside with tddux-red's skip, refactor on green, bring the test back.

### Adding asks to the seam without registering them
**What people do:** widen a router sentence and its copies, trusting the drift check.
**Why it's wrong:** `driftOf` reads only registered classes (IR-13), so the new ask is never compared [repo].
**Do this instead:** register the class in the same commit, behind the reverse check from section 6.

### Classifying the green kind inside a router surface
**What people do:** put "if the tests already pass ..." style kind rules in step 1.
**Why it's wrong:** the single-axis rule scans every section of the step SKILL.md files for test-state phrases;
ownership is decided by the ask, and the kind choice comes after it, like tddux-tpp's step 2 precondition [repo:
single-axis.ts, vocabulary.ts].
**Do this instead:** keep the kind table in a procedure step after step 1 or in a reference, worded on the code and
the test, clear of the test-state blocklist.

---

## 10. Integration points

### Internal boundaries

| Boundary | Communication | Notes |
|----------|---------------|-------|
| tddux-red -> tddux-green | Skill load, "the test belongs to tddux-red's loop" | Replaces red -> tpp; `handoffs.ts` floor for red stays 1 |
| tddux-green -> tddux-tpp | Skill load, "handed over by tddux-green" | New; tddux-tpp writes its own numbered GREEN line |
| tddux-green / tddux-tpp -> tddux-refactor | Skill load after the GREEN line | tddux-refactor's after-GREEN undo must name whichever skill made the change |
| tddux-green -> tddux-red (hand-back) | Impasse, preparation needed, contradicted earlier test | Reuses the impasse hand-back and its one-skip rule |
| tddux-red -> tddux-refactor (preparation) | Skill load with a named preparatory target, test skipped | New entry into branch (d) |
| tddux-coach -> green references | `${CLAUDE_PLUGIN_ROOT}` paths | Coach explains both TPP and the new kinds; never edits |
| Seam -> copies | `drift.ts` ask classes | The seam stays the source restatement; registry must cover it (IR-13) |

### External

| Service | Integration | Notes |
|---------|-------------|-------|
| Claude Code skill listing | `description` per skill, 1,536-char listing cap | A fourth step-skill description competes with tddux-tpp's [repo; docs] |
| Marketplace `renames` | Plugin names only | No help for a skill rename (Candidate C) [docs] |
| `claude plugin eval` | Trigger and doing suites | Metered; Bash-running cases need WSL2 or slim `claude -p` [triage] |

---

## 11. Open questions for requirements

- A1 or A2: does a TPP-named ask go straight to tddux-tpp, or through tddux-green? (Recommendation A1.)
- Outside the loop, does a green that finds the code closed stop, or take the direct green and name the refactoring?
  (Recommendation: stop.)
- Does B12 (seam before the red) join this milestone through the same tddux-refactor preparatory entry?
- The GREEN move vocabulary for non-TPP kinds, and whether a tie-break (D8) and a test-after guard (D9) produce a
  GREEN line at all (D9 is green by construction; the triage routes it to tddux-red's pin or guard red [triage B1]).
- Whether tddux-green consults tddux-tpp by Skill load or by reading `tddux-tpp/references/transformations.md` the way
  tddux-coach does (one load fewer per cycle, but tddux-tpp's procedure would then be duplicated or skipped).

## Sources

- Repository at `gsd/v0.1.2` (e3b42b2b): the four SKILL.md files, `plugins/tddux/references/red-green-refactor.md`,
  `tddux-refactor/references/principles.md` and `tidying.md`, `tddux-red/references/testing-stance/seams-and-legacy.md`,
  `.claude/skills/tddux-red-workspace/tools/` (`lib/routing/surfaces.ts`, `destinations.ts`, `vocabulary.ts`;
  `routing-gate/drift.ts`, `handoffs.ts`, `single-axis.ts`; `rgr-cases.json`), `variants/build-variants.ts`,
  `tools/evals/check-skills.ts`, `tools/evals/names.ts`, `evals/`, README.md, `.claude-plugin/marketplace.json`,
  `.planning/PROJECT.md`, `28-INSTRUCTION-REVIEW.md`. HIGH.
- Oracle answers: `ORACLE-beck-written.md`, `ORACLE-beck-blog.md`, `ORACLE-talks.md`, `ORACLE-clean-code.md`,
  `ORACLE-99-bottles.md`, `ORACLE-refactoring-2e.md` (2026-12-13). Highest authority; self-rated 55-85/100 per file.
- Field triage: `lz-tdd-field-triage-2026-11-24.md`, theme D, A3, B1, B7, B12, C6 and the `lz-green` milestone section.
- Claude Code docs, "Migrate users with a renames map" and "Rename or remove a plugin"
  (code.claude.com/docs/en/plugins/host-marketplace, /plugins/publish), via the docs search endpoint, 2026-12-13. HIGH
  for plugin-level renames; MEDIUM for the absence of a skill-level alias (one search).

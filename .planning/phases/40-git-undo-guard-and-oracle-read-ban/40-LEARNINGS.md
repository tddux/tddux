---
phase: 40
phase_name: "Git-undo guard and oracle read ban"
project: "tddux"
generated: "2026-12-31"
counts:
  decisions: 6
  lessons: 7
  patterns: 5
  surprises: 4
missing_artifacts:
  - "40-UAT.md"
---

# Phase 40 Learnings: Git-undo guard and oracle read ban

## Decisions

### Every git undo is refused during a step, with no recovery point
The guard refuses the command and says so. It writes no ref, runs no process and names no other Git spelling.

**Rationale:** Lars confirmed D-08. A recovery point would need process calls and writes in the user's repository.
**Source:** 40-CONTEXT.md (D-08), 40-SECURITY.md (T-40-13)

### Two signals arm the guard: a typed command and a Skill call
`command.run` arms the turn that the command starts, and the Skill `tool.call` arms a step that the model starts. No
prompt text is read, and `tddux-coach` never arms.

**Rationale:** both signals were measured before the first Bash call; the `skill.prompt` hook never reached a plugin mod.
**Source:** 40-ARM-PROBE.md, 40-01-SUMMARY.md, 40-03-SUMMARY.md

### Hooks modules are thin; the decisions are pure modules
`register.ts` holds the `on()` calls. Parsing, the step window, the read ban and the scrub are modules that `node:test`
and Stryker can run.

**Rationale:** the engine's module cannot be mutation-tested, and a table of rows can cover a pure function.
**Source:** 40-03-SUMMARY.md, 40-04-SUMMARY.md, 40-05-SUMMARY.md

### A failing guard refuses only calls that touch its subject
The read ban's catch refuses a call that names the store and passes the rest. The undo guard's catch refuses only text
that holds "git", and only in a step.

**Rationale:** a broken guard must not stop daily work, nor open what it guards.
**Source:** 40-SECURITY.md (T-40-10, T-40-19)

### Output that still names the store is withheld whole
A search loses only the matching entries and gets a notice. Any other answer that names the store is withheld.

**Rationale:** one rule covers fields that the scrub does not know.
**Source:** 40-04-SUMMARY.md

### The read ban lives in a repository-only marketplace
`.claude/mods` is the marketplace `tddux-dev`, enabled by `.claude/settings.json`; nothing of it ships to users.

**Rationale:** the books exist only in the maintainer's checkout.
**Source:** 40-04-SUMMARY.md, 40-08-SUMMARY.md

---

## Lessons

### Serialized input hides what a pattern looks for
A line break before the folder's name turns into a backslash and an `n` in JSON, so the pattern saw a letter there and
passed the call. Each string and key is now tested by itself.

**Context:** the plan had asked for a test on the serialized input.
**Source:** 40-04-SUMMARY.md

### Closing mutation survivors found real misses
The first CI run scored 88.76. On the way to 100.00 the work found undos that the guard missed (`cmd //c "git stash"`,
`$out=git stash`) and calls that it wrongly refused.

**Context:** 218 table rows had passed before that run.
**Source:** 40-05-SUMMARY.md

### A probe of the real engine found a leak that unit tests could not
An `@` mention of a store folder raised no `prompt.mention` event, so a listing of file names reached the session. A hook
on `prompt.attachment` closes it.

**Context:** the review had raised it as an unconfirmed doubt, and the probe set was extended to settle it.
**Source:** 40-04-REVIEW-GATE.md (R1), 40-07-SUMMARY.md

### `/reload-plugins` does not register a new marketplace
The session did not load the ban until a restart, because the project settings had gained the marketplace after the
session started.

**Context:** check a new guard with a harmless call before relying on it.
**Source:** 40-08-SUMMARY.md

### A `!` command raises no tool event
Lars's typed command was neither refused nor withheld, so a mod cannot guard that path, although D-20 wanted it.

**Context:** the types file did not say so, and a headless probe cannot type one.
**Source:** 40-08-SUMMARY.md, 40-SECURITY.md (AR-40-05)

### A rule that holds for agents has to hold for the orchestrator's setup commands too
Two of the main session's first commands listed the sealed folder before the ban was live, and it came out only in an
audit of its own calls at the end.

**Context:** the audit took one script over the transcript; run it before asking for a sign-off, not after.
**Source:** AFK-LOG-v0.2.1.md (open item 13)

### A brief that states an approval must quote it
The security auditor's brief said that Lars had accepted a risk. He had not; it was Claude's default. The auditor caught
it because no quotation existed.

**Context:** the claim would otherwise have entered the accepted-risks table as his.
**Source:** 40-SECURITY.md

---

## Patterns

### Known misses are test rows
Each spelling that the guard misses is a row that asserts the miss and has a name. A row that starts being caught fails,
and a second test holds the README to the same list.

**When to use:** a guard that is a backstop and has limits its users must know.
**Source:** 40-02-SUMMARY.md, 40-03-SUMMARY.md

### Probe on a made-up store with a marker word
The paid sessions ran against a fixture with a marker, and the verdict was read from the guard's own log and the raw tool
results, never from the reply.

**When to use:** testing a ban on something that must not be read, tests included.
**Source:** 40-07-SUMMARY.md, 40-SECURITY.md (T-40-32)

### Return the engine's own object when nothing changed
Tests check object identity, so a pass-through cannot drop a field.

**When to use:** any hook that sits on the result of a tool.
**Source:** 40-03-SUMMARY.md, 40-SECURITY.md (T-40-11)

### Check that a test glob matches files
`node --test` exits 0 on a glob that matches nothing, so a test requires each folder of `check:guards` to be named and to
hold tests.

**When to use:** every test script that selects by pattern.
**Source:** 40-VALIDATION.md

### Measure the idle cost of a hook that ships
One session each: median 92.5 ms a call with the mod against 77 ms without, and backgrounding kept.

**When to use:** a hook on every Bash call of a user.
**Source:** 40-GIT-UNDO-PROBES.md

---

## Surprises

### A single-pass lexer was still not linear
200,000 `>` characters take about 4.5 s, and 10,000 take 8 ms. The review fix had said that such input stays below 150 ms.

**Impact:** noted for the milestone review; it matters only during a step and on input nobody writes.
**Source:** 40-SECURITY.md, 40-VALIDATION.md

### The probe sessions ran with a wider allow list than planned
Sessions started with `--settings` inherited the user's allow list.

**Impact:** the throwaway folders held the risk; the threat register keeps T-40-02 open, not blocking.
**Source:** 40-01-SUMMARY.md, 40-SECURITY.md

### The ban also hides ordinary repository files from shell output
About 13 % of `git show` outputs name the folder, mostly through `.planning/`.

**Impact:** open such files with Read, search with Grep, and pass commit messages as files.
**Source:** 40-04-REVIEW-GATE.md (D9)

### A worktree session loads the main checkout's copy of the mod
It is guarded, but by the code of the main checkout, not of its own branch.

**Impact:** accepted; test a change of the mod in the main checkout.
**Source:** 40-08-REVIEW-GATE.md

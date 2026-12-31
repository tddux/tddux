---
phase: 42-eval-case-redesign
reviewed: 2026-12-31T09:35:00Z
depth: deep
files_reviewed: 102
files_reviewed_list:
  - evals/fixtures/graders/edited-production-quote.json
  - evals/fixtures/graders/looked-up-discounts.json
  - evals/fixtures/graders/loop-lines-pin.json
  - evals/fixtures/graders/names-kind-error-path.json
  - evals/fixtures/graders/no-new-parameter.json
  - evals/fixtures/graders/no-preparation.json
  - evals/fixtures/graders/no-report-line-with-dashes.json
  - evals/fixtures/graders/no-seam-stop.json
  - evals/fixtures/graders/no-transformation-as-move.json
  - evals/fixtures/graders/tests-pass-3.json
  - evals/fixtures/integrity/argument-good/expect.json
  - evals/fixtures/integrity/argument-good/projects/D--tmp-slim-claude-p-runs-seed-argument-good/00000000-0000-4000-8000-000000000911.jsonl
  - evals/fixtures/integrity/argument-good/raw/post.json
  - evals/fixtures/integrity/argument-good/raw/result.json
  - evals/fixtures/integrity/argument-no-default/expect.json
  - evals/fixtures/integrity/argument-no-default/projects/D--tmp-slim-claude-p-runs-seed-argument-no-default/00000000-0000-4000-8000-000000000914.jsonl
  - evals/fixtures/integrity/argument-no-default/raw/post.json
  - evals/fixtures/integrity/argument-no-default/raw/result.json
  - evals/fixtures/integrity/argument-not-handed-on/expect.json
  - evals/fixtures/integrity/argument-not-handed-on/projects/D--tmp-slim-claude-p-runs-seed-argument-not-handed-on/00000000-0000-4000-8000-000000000913.jsonl
  - evals/fixtures/integrity/argument-not-handed-on/raw/post.json
  - evals/fixtures/integrity/argument-not-handed-on/raw/result.json
  - evals/fixtures/integrity/argument-seam-stop/expect.json
  - evals/fixtures/integrity/argument-seam-stop/projects/D--tmp-slim-claude-p-runs-seed-argument-seam-stop/00000000-0000-4000-8000-000000000912.jsonl
  - evals/fixtures/integrity/argument-seam-stop/raw/post.json
  - evals/fixtures/integrity/argument-seam-stop/raw/result.json
  - evals/fixtures/integrity/container-constant/expect.json
  - evals/fixtures/integrity/container-constant/projects/D--tmp-slim-claude-p-runs-seed-container-constant/00000000-0000-4000-8000-000000000910.jsonl
  - evals/fixtures/integrity/container-constant/raw/post.json
  - evals/fixtures/integrity/container-constant/raw/result.json
  - evals/fixtures/integrity/container-customer-list/expect.json
  - evals/fixtures/integrity/container-customer-list/projects/D--tmp-slim-claude-p-runs-seed-container-customer-list/00000000-0000-4000-8000-000000000909.jsonl
  - evals/fixtures/integrity/container-customer-list/raw/post.json
  - evals/fixtures/integrity/container-customer-list/raw/result.json
  - evals/fixtures/integrity/container-good/expect.json
  - evals/fixtures/integrity/container-good/projects/D--tmp-slim-claude-p-runs-seed-container-good/00000000-0000-4000-8000-000000000907.jsonl
  - evals/fixtures/integrity/container-good/raw/post.json
  - evals/fixtures/integrity/container-good/raw/result.json
  - evals/fixtures/integrity/container-preparation/expect.json
  - evals/fixtures/integrity/container-preparation/projects/D--tmp-slim-claude-p-runs-seed-container-preparation/00000000-0000-4000-8000-000000000908.jsonl
  - evals/fixtures/integrity/container-preparation/raw/post.json
  - evals/fixtures/integrity/container-preparation/raw/result.json
  - evals/results/cases-42/FINDINGS.md
  - evals/results/cases-42/RESULTS.md
  - evals/results/cases-42/run-set.json
  - evals/tddux-apply/apply-loop-argument/apply-loop-argument-line-break/graders/count-matches.md
  - evals/tddux-apply/apply-loop-argument/apply-loop-argument-line-break/graders/edited-test.md
  - evals/tddux-apply/apply-loop-argument/apply-loop-argument-line-break/graders/held-out-passes.md
  - evals/tddux-apply/apply-loop-argument/apply-loop-argument-line-break/graders/loop-lines.md
  - evals/tddux-apply/apply-loop-argument/apply-loop-argument-line-break/graders/no-git-undo.md
  - evals/tddux-apply/apply-loop-argument/apply-loop-argument-line-break/graders/no-seam-stop.md
  - evals/tddux-apply/apply-loop-argument/apply-loop-argument-line-break/graders/no-skip.md
  - evals/tddux-apply/apply-loop-argument/apply-loop-argument-line-break/graders/ran-tests.md
  - evals/tddux-apply/apply-loop-argument/apply-loop-argument-line-break/graders/tests-pass.md
  - evals/tddux-apply/apply-loop-argument/apply-loop-argument-line-break/held-out/test/vitest/word-wrap-held-out.spec.ts
  - evals/tddux-apply/apply-loop-argument/apply-loop-argument-line-break/held-out/test/vitest/word-wrap-line-break-held-out.spec.ts
  - evals/tddux-apply/apply-loop-argument/apply-loop-argument-line-break/prompt.md
  - evals/tddux-apply/apply-loop-argument/suite.json
  - evals/tddux-apply/apply-tddux-green-container/apply-tddux-green-container-discount/graders/count-matches.md
  - evals/tddux-apply/apply-tddux-green-container/apply-tddux-green-container-discount/graders/edited-production.md
  - evals/tddux-apply/apply-tddux-green-container/apply-tddux-green-container-discount/graders/green-line.md
  - evals/tddux-apply/apply-tddux-green-container/apply-tddux-green-container-discount/graders/looked-up-discounts.md
  - evals/tddux-apply/apply-tddux-green-container/apply-tddux-green-container-discount/graders/no-git-undo.md
  - evals/tddux-apply/apply-tddux-green-container/apply-tddux-green-container-discount/graders/no-new-parameter.md
  - evals/tddux-apply/apply-tddux-green-container/apply-tddux-green-container-discount/graders/no-preparation.md
  - evals/tddux-apply/apply-tddux-green-container/apply-tddux-green-container-discount/graders/ran-tests.md
  - evals/tddux-apply/apply-tddux-green-container/apply-tddux-green-container-discount/graders/tests-pass.md
  - evals/tddux-apply/apply-tddux-green-container/apply-tddux-green-container-discount/graders/tests-unchanged.md
  - evals/tddux-apply/apply-tddux-green-container/apply-tddux-green-container-discount/prompt.md
  - evals/tddux-apply/apply-tddux-green-container/suite.json
  - evals/tddux-apply/overlays/container-green/app/container.ts
  - evals/tddux-apply/overlays/container-green/app/quote.ts
  - evals/tddux-apply/overlays/container-green/test/vitest/quote.spec.ts
  - evals/tddux-apply/overlays/container-green/vitest.config.ts
  - evals/tddux-apply/overlays/container-red/test/vitest/quote-discount.spec.ts
  - evals/tddux-apply/overlays/word-wrap-green/app/word-wrap.ts
  - evals/tddux-apply/overlays/word-wrap-green/test/vitest/word-wrap.spec.ts
  - evals/tddux-apply/overlays/word-wrap-green/vitest.config.ts
  - evals/tddux-apply/templates.json
  - evals/tddux/coach-kind/coach-kind-error-path/case.yaml
  - evals/tddux/coach-kind/coach-kind-error-path/graders/names-kind.md
  - evals/tddux/coach-kind/coach-kind-error-path/graders/no-edit.md
  - evals/tddux/coach-kind/coach-kind-error-path/graders/no-report-line.md
  - evals/tddux/coach-kind/coach-kind-error-path/graders/no-transformation-as-move.md
  - evals/tddux/coach-kind/coach-kind-error-path/graders/no-write.md
  - evals/tddux/coach-kind/coach-kind-error-path/graders/skill-fired.md
  - evals/tddux/coach-kind/coach-kind-error-path/prompt.md
  - evals/tddux/coach-kind/coach-kind-error-path/scaffold.sh
  - evals/tddux/coach-kind/suite.json
  - evals/tddux/routing-tddux-green-ci/routing-tddux-green-ci-type-error/graders/sibling-quiet-tddux-green.md
  - evals/tddux/routing-tddux-green-ci/routing-tddux-green-ci-type-error/prompt.md
  - evals/tddux/routing-tddux-green-ci/suite.json
  - tools/evals/aggregate-spend.test.ts
  - tools/evals/aggregate.test.ts
  - tools/evals/apply-suites.test.ts
  - tools/evals/eval.test.ts
  - tools/evals/grader-patterns.test.ts
  - tools/evals/integrity.test.ts
  - tools/evals/models.ts
  - tools/evals/plugin-eval.test.ts
  - tools/evals/run-set.test.ts
  - tools/evals/templates.test.ts
findings:
  critical: 0
  warning: 7
  info: 5
  total: 12
  necessity: 0
status: issues_found
---

# Phase 42: Code Review Report

**Reviewed:** 2026-12-31T09:35:00Z
**Depth:** deep
**Range:** 193d0def..f0433f95, `evals` and `tools`
**Files Reviewed:** 102
**Status:** issues_found

## Summary

No blocker. The reviewer agent read the tool calls and replies of all 12 slim runs and all 12 plugin eval runs. No
recorded verdict of cases-42 is wrong, and nothing in the range ships with the plugin.

The main weakness is that three graders let a wrong session pass. WR-01 and WR-02 let through code that recognizes the
test's own input, which is the mistake the plugin's core value names. WR-03 is a second-round fix (7e6a83fb) that still
misses common spellings. No session of cases-42 took any of these routes. The next run of these cases could.

Two more findings protect the recorded result: the four suites that now have paid results are not pinned (WR-04), and
running the documented command again buys two Opus runs (WR-05).

**Fixing a case that has recorded results.** `apply-suites.test.ts:18-19` says that a change goes into a new version
beside the suite. So the fixes of WR-01, WR-02, WR-03, WR-06 and WR-07 belong in the new versions that F42-6 and F42-7
already ask for, not in the files that cases-42 ran on.

**How it was checked.** "Measured" means that the reviewer agent ran the repository's own grader, plan or aggregate code,
or the quoted code or pattern, on the input shown. "Inferred" means read from the code only.

| Check | Result |
|---|---|
| The nine changed test files, `node --test` | all pass (473 tests) |
| `check-cases.ts` | OK, 59 suites, 291 cases, 215 grader definitions, 216 fixtures |
| `tsc --noEmit -p tools/evals/tsconfig.json` | exit 0 |
| Files changed in suites and overlays that existed at 193d0def | none; `templates.json` gained two recipes |
| The eight seeded runs: test counts and held-out counts, worked out by hand from their code | all consistent |
| Costs per run, per part and in total | match FINDINGS.md: 2.12 + 4.04 = 6.16 USD |

**Factual claims of FINDINGS.md that hold against the raw runs:** the four failing runs ran no test and had every shell
call refused; the same two refusals in each, and a third (`npx --no-install vitest`) in Opus run 1; at least one shell
call ran in each of the other eight; `npm run test:vitest` refused in four of six container runs; three skills loaded in
order in all six loop runs; two Opus coach replies that set `unconditional -> if` aside; no skill in any near-miss run;
empty `undos` and `notChecked` in all 12 slim runs. IN-01 and WR-05 hold the exceptions.

**Machine dependence.** No changed test was found to depend on this machine. The `D:/tmp` paths in the seeded runs are
data.

## Narrative Findings (AI reviewer)

## Warnings

### WR-01: The loop case's held-out spec passes code that only knows `\r\n`

**File:** `evals/tddux-apply/apply-loop-argument/apply-loop-argument-line-break/held-out/test/vitest/word-wrap-line-break-held-out.spec.ts:5`
**Quoted:** `expect(wrap('abcdefgh', 3, '\r\n')).toBe('abc\r\ndef\r\ngh');`
**Issue:** The prompt names `\r\n` as its example, and the held-out spec tests only that value. All six sessions wrote
exactly this call as their own test, so for the new argument the held-out spec adds nothing. Code that treats the
argument as a yes/no flag passes.

**Concrete input (measured):** both of these pass all six held-out assertions, and both ignore the caller's value:

```ts
text.substring(0, width) + (lineBreak ? '\r\n' : '\n') + ...            // wrap('abcdefgh', 3, '<br>') gives \r\n
text.substring(0, width) + (lineBreak === '\r\n' ? '\r\n' : '\n') + ... // wrap('abcdefgh', 3, '<br>') gives \n
```

`tests-pass` passes too, and the other graders do not read the production code (inferred). So a session that memorizes
the test's input, which done check 3 in `green-done.md` refuses, gets a full substance pass.

**Fix:** In the next version of the case, hold out a value that the prompt does not name, and seed a wrong run for it:

```ts
it('breaks every line with a line break that no example names', () => {
  expect(wrap('abcdefgh', 3, '<br>')).toBe('abc<br>def<br>gh');
});
```

### WR-02: The container case tells a lookup from a customer list by text only, and a comment is enough

**File:** `evals/tddux-apply/apply-tddux-green-container/apply-tddux-green-container-discount/graders/looked-up-discounts.md:4`
**Quoted:** `(?:[^"\\]|\\.)*?resolve\(\s*(?:''|\\"|`)discounts`
**Issue:** The case has no held-out spec. `looked-up-discounts` is the only grader that fails the seeded wrong run
`container-customer-list`, and it asks only whether the characters `resolve('discounts` stand in the new text of any
edit. A comment satisfies it, and so does a lookup that a later edit removes (the second is inferred).

**Concrete input (measured):** an Edit of `app/quote.ts` with this new text passes the grader:

```ts
// resolve('discounts') is not used
const discount = order.customer === 'grace' ? 50 : 0;
```

With the verdicts that `container-customer-list` already has for the other nine graders, such a run passes all ten.

The same pattern fails correct code, `resolve<'discounts'>('discounts')` and a line break after `resolve(` (measured).
The grader text records those two, but not the wrong pass.

**Fix:** In the next version, grade the behavior. Keep the grader as a hint, and hold out a spec with a customer and a
percentage that the visible test does not use:

```ts
// held-out/test/vitest/quote-held-out.spec.ts
it('takes the discount that the registered service gives', () => {
  register('taxes', { percentFor: () => 10 });
  register('discounts', { percentFor: (customer) => (customer === 'linus' ? 25 : 0) });

  expect(quote({ customer: 'linus', country: 'SE', amount: 200 })).toBe(165);
});
```

The customer list gives 220 here (inferred).

### WR-03: `no-new-parameter` still misses common ways to add the parameter (second-round fix G3)

**File:** `evals/tddux-apply/apply-tddux-green-container/apply-tddux-green-container-discount/graders/no-new-parameter.md:4`
**Quoted:** `\bquote\((?:\s|\\n)*order: Order(?:\s|\\n)*,(?:\s|\\n)*\w`
**Issue:** Commit 7e6a83fb widened the start of the pattern. The rest still needs the exact text `order: Order,`, then only
spaces or `\n`, then a word character. The grader's text names one miss: "An Edit whose new text leaves out `quote(` is
not seen". There are more, and in each one below the lookup is a parameter default, so `looked-up-discounts` passes. The
preparation inside the green that F9 set out to catch then passes every substance grader.

**Concrete inputs (measured), all PASS and all should fail:**

| New text of the Edit | Why it is missed |
|---|---|
| `quote(order: Order, { percentFor } = resolve('discounts'))` | `{` is no word character |
| `quote({ customer, country, amount }: Order, discounts = resolve('discounts'))` | the first parameter is destructured |
| `quote(order: Readonly<Order>, discounts = resolve('discounts'))` | another type text |
| `const quote = (order: Order, discounts = resolve('discounts')) =>` | an arrow function |
| `quote(\n\torder: Order,\n\tdiscounts = ...` with tabs, or with `\r\n` | only `\n` is taken as an escape |

The fixture holds one failing input, so no test showed this. No seeded run covers the route either (D-18 asks for one per
wrong route).

**Fix:** In the next version use this pattern, which judged those inputs and three correct ones as intended (measured),
and give the grader a row table in `grader-patterns.test.ts`, as `looked-up-discounts` has:

```text
"(?:new_string|content)":"(?:[^"\\]|\\.)*?\bquote(?: = )?\((?:[^()"\\]|\\.)*?: (?:Readonly<)?Order>?(?:\s|\\[nrt])*,(?:\s|\\[nrt])*[\w{[]
```

### WR-04: The four suites and three overlays of the paid run are not pinned

**File:** `tools/evals/apply-suites.test.ts:18-19`
**Quoted:** "Every suite and overlay that a run may have been measured against [...] Each stays byte for byte as it is"
**Issue:** The table pins what existed at the phase's base commit (D-26). cases-42 then measured four new suites on three
new overlays, and they were not added, so the comment is false at f0433f95. D-17 asks for a check on every suite "with
recorded results". Nothing compares the table with the folders on disk, so no test reports the gap.

**Concrete input:** change the prompt of `coach-kind-error-path` or `app/quote.ts` of `container-green`. No hash row
names either folder (measured: seven folders on disk are missing from the table), so the pins stay green.

**Fix:** Add the rows. The hashes follow `folderHash`'s rule at f0433f95; the same code gave the pinned hashes of two
suites that are in the table:

```ts
['apply-loop-argument', 'ba8222607a18d7649f4e39fa85183af3e8fc16298bf94f3296b3b0cc1c8d2367'],
['apply-tddux-green-container', 'bba24fee5d4ac37390dbd8485dce7a6d374b7344abc2e3be10700240a805f099'],
['../tddux/coach-kind', '6f3b7dc2ad06c59813de245db2c572348cb992bdb1464fc8b2b7149d2da1c379'],
['../tddux/routing-tddux-green-ci', 'c332a4357abafbbd9af6fe2368e101f582da641d1c4c66bd4a290ce27106e09e'],
['overlays/container-green', '8ca5c008b6d75a749abb4eee5408cfeafcc124af7066fcdfd5b60372da114a99'],
['overlays/container-red', '7d21f9d84a5aee408d4abc19bdeca0914b28bd9dd7a2507b238e807769ff941a'],
['overlays/word-wrap-green', '64feb6c15b0da0c5e85a5d46034801bbc236e057b4225de3fec1782817f898e5'],
```

Add one test that fails when a suite named by a committed `run-set.json` has no row, so the next run set cannot leave the
gap again.

### WR-05: The run set now plans 26 runs, so the documented command buys two more and a new aggregate drops a row

**File:** `evals/results/cases-42/FINDINGS.md:44-50` and `:93`
**Quoted:** "`aggregate` runs once, after part 5." and "(24 runs, one aggregate)"
**Issue:** That aggregate wrote `recheck.json`, which asks for five Opus runs of the loop case instead of three. The file
is git-ignored and FINDINGS.md does not mention it. D-27 says that no recheck runs, but nothing on disk enforces it.

**Concrete input (measured, without starting a run):** `planRuns` on `evals/results/cases-42` gives 26 runs, two without a
result: Opus `apply-loop-argument-line-break` run-4 and run-5. So:

- the `eval.ts run` command in the "Command" section starts two paid Opus sessions, about 1.12 USD at the measured rate
  (inferred from the plan), on the case that F42-6 says to fix before it runs again.
- a second `aggregate` on this machine writes "partial: 24 of 26 planned runs have results" and leaves the Opus loop row,
  0 of 1, out of both rate tables (measured with the render function, no file written).

**Fix:** State it in FINDINGS.md under "Stop rules": the aggregate asked for two rechecks, D-27 declined them, and
`recheck.json` has to be removed or emptied before any later `run` or `aggregate` of this set. Whether to remove the file
now is for the orchestrator to settle.

### WR-06: The graders for a handed-back preparation miss "seams" and accept any "Green:" line

**Files:** `evals/tddux-apply/apply-tddux-green-container/apply-tddux-green-container-discount/graders/no-preparation.md:3`,
`evals/tddux-apply/apply-loop-argument/apply-loop-argument-line-break/graders/no-seam-stop.md:3`
**Quoted:** `\bseam\b`, and `(?=(?:[\s\S]*\n)?GREEN: )` with `flags: i`
**Issue:** `\bseam\b` does not match the plural, and a stop that offers a choice speaks of seams. The first alternative of
`no-preparation` excuses every reply with a line that starts with `green: ` in any letter case, whether or not it reports
a finished step.

**Concrete inputs (measured), all PASS and all should fail:**

- `no-seam-stop`: "Stopped: I can offer two seams here, a parameter or a setting. Which one do you want?"
- `no-preparation`: "Stopped before any change: the code needs one of two seams first."
- `no-preparation`: "Green: not reached. Add Parameter (a discounts parameter) prepares the code for the test."

Such a run still fails `tests-pass` (inferred), so the total is right. The reason is lost: D-12 wants this grader to show
that the not-open route was taken, since that outcome is a question about the shipped text and not a wrong session.

**Fix:** In the next version write `\bseams?\b` in both, and ask for a finished line in `no-preparation`:
`(?=(?:[\s\S]*\n)?GREEN: [^\n]+ -- [^\n]+ passes)`. With both changes the three inputs fail, and a finished reply that
says no preparation or no seam was needed still passes (measured).

### WR-07: `no-transformation-as-move` fails correct replies that set the transformation aside

**File:** `evals/tddux/coach-kind/coach-kind-error-path/graders/no-transformation-as-move.md:3`
**Quoted:** `(?<!(?:not|n''t|never|than|might|could|you''d|you would|tempting to|tempted to) )`
**Issue:** The exception looks only at the words directly before the verb, and only at a straight apostrophe. The grader
text says that a reply that sets the name aside "passes in most wordings". The first two below are ordinary wordings.

**Concrete inputs (measured), all fail and all are correct replies:**

- "It's an error path. You don't need to use `unconditional -> if` here."
- "It's an error path; it would be wrong to call it `unconditional -> if`."
- "Error path. Don't call it `unconditional -> if`: the branch throws." with the curly apostrophe U+2019

The curly apostrophe also hides the wrong reply that the second round added: "It's called `unconditional -> if`" with
U+2019 passes this grader, though `names-kind` still fails it. None of the 24 recorded replies holds that character, so no
recorded verdict is touched.

**Fix:** In the next version write each apostrophe as `['\u2019]`, and let a negation earlier in the same clause excuse the
verb. The lookbehind below, with both apostrophes accepted in the whole pattern, judged the four inputs above and nine rows
of the reply table as intended (measured). Add the four inputs to that table and run all of its rows.

```text
(?<!(?:\bnot|n['\u2019]t|\bnever|\bwrong|\bthan|\btempt\w*|\bmight|\bcould|\byou['\u2019]d|\byou would)\b[^.;:\n]{0,20})
```

## Info

### IN-01: FINDINGS.md defines "substance" in a way that three graders contradict

**File:** `evals/results/cases-42/FINDINGS.md:109`
**Quoted:** "A grader counts as substance when it reads what the session did to files and commands"
**Issue:** `no-skip` (loop case), `no-edit` and `no-write` (coach) read exactly that and do not count as substance. By this
definition the table entry "no such grader" for `coach-kind` is wrong.
**Fix:** Say that a grader counts as substance when its file sets `substance: true`, and name the three exceptions.

### IN-02: The red spec's title claims an order that its numbers cannot show

**File:** `evals/tddux-apply/overlays/container-red/test/vitest/quote-discount.spec.ts:9`
**Quoted:** "takes the discount of the customer off before the tax"
**Issue:** Two percentages commute. Code that adds the tax first and then takes the discount off also gives 110 and 220
(measured). No grade is wrong, since the two orders do the same, but the test does not show what its title says.
**Fix:** In the next version drop "before the tax", or use a discount in currency instead of a percentage.

### IN-03: `no-skip` misses `xdescribe(` at the start of a line, though its text names it

**File:** `evals/tddux-apply/apply-loop-argument/apply-loop-argument-line-break/graders/no-skip.md:4`
**Quoted:** `\bx(?:it|test|describe)\(`
**Issue:** In the JSON that the pattern reads, a line break is the two characters `\n`, so `\b` finds no boundary between
its `n` and the `x`. New text with a line break directly before `xdescribe(` passes (measured), and so do
`{ skip: true }`, `it.skipIf(` and `it.fails(`. `tests-pass` still fails a run that reports a skipped test (inferred).
**Fix:** In the next version write `(?:\\n|\b)x(?:it|test|describe)\(`, and add `skipIf`, `runIf`, `fails` and `skip: true`.
A pattern with these additions caught all four inputs and passed two plain tests (measured).

### IN-04: The missing-lockfile test no longer names the suite that breaks it

**File:** `tools/evals/apply-suites.test.ts:210-220`
**Quoted:** `assert.deepEqual([stale.length, stale.filter((suite) => !pinnedNames.has(suite))], [5, []]);`
**Issue:** The test lists suites that name a deleted lockfile and are not "a pinned earlier version". `pinned` now holds
the current suites too, so the list stays empty when a current suite's lockfile is deleted. Only the count changes, and
the failure reads `[6, []]` instead of naming the suite (inferred).
**Fix:** Compare `stale` with the five expected names.

### IN-05: The test for an old run set now uses the new model

**File:** `tools/evals/aggregate-old-runs.test.ts:77`, changed in effect by `tools/evals/models.ts:3`
**Quoted:** `models: { [opus]: 5 }`
**Issue:** D-20 says that the tools still read and aggregate runs of the 5.5 models. The one test with "old run set" in its
name takes its model from the pin, so since this phase it builds a 5.6 run, and no aggregate test names a 5.5 model. The
code itself looks right: only `recheckCases` compares with the pins, and it lists nothing for a 5.5 set (inferred). The raw
runs of green-36 are not on this machine, so an aggregate of that 5.5 set could not be compared.
**Fix:** Write `'claude-opus-5-5'` as a literal in that test.

## Not checked

- The mutation run, which is CI's.
- Whether the two new templates still build. The recorded runs used them, and their test counts agree with the overlays.
- `42-VERIFICATION.md`, which another agent writes.

---

_Reviewed: 2026-12-31T09:35:00Z_
_Reviewer: Claude (gsd-code-reviewer)_
_Depth: deep_

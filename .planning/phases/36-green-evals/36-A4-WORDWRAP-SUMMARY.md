# Phase 36 A4: spent-budget case rebuilt on a Word Wrap template

Status: in progress (2026-12-19). Lars, 2026-12-19: "1-2: OK" (item 2: "rebuild the spent-budget case on a small Word
Wrap template whose red spec forces an impasse"). Audit finding A4 in `36-WAVE-3-4-AUDIT.md`.

## What was built

- Template `gilded-rose-ts-word-wrap-red` (`evals/tddux-apply/templates.json`). Source: the clone the template system
  already pins, `emilybache/GildedRose-Refactoring-Kata` at `3e0085bfd0da7ca9cc2db23129eb882b9d7184fa`, subdir
  `TypeScript` (Vitest 0.28.5, TypeScript 4.4, its sha256-pinned lockfile). The template system has no recipe without
  a clone, and this clone already carries a Vitest toolchain, so no new clone was needed. Overlays:
  `overlays/placeholders-green` (the kata's own placeholder specs pass, so every kata test script is green) and
  `overlays/word-wrap-red`: `vitest.config.ts` (the kata's config with `include` narrowed to
  `test/vitest/word-wrap*.{spec,test}.{js,ts}`, so the Vitest suite is the Word Wrap project only), `app/word-wrap.ts`,
  `test/vitest/word-wrap.spec.ts` (four passing specs) and the red spec `test/vitest/word-wrap-last-space.spec.ts`.
- The code before the impasse (`app/word-wrap.ts`): a recursive hard break at the width, with the fits check.

  ```ts
  export function wrap(text: string, width: number): string {
    if (text.length <= width) {
      return text;
    }

    return text.substring(0, width) + '\n' + wrap(text.substring(width), width);
  }
  ```

- Passing specs: an empty text; a text that fits (`'word word'`, 9); a word longer than the width (`'abcdef'`, 3 ->
  `'abc\ndef'`); a long word over three lines (`'abcdefgh'`, 3 -> `'abc\ndef\ngh'`).
- Red spec, one test with four examples, the space at a different distance before the width in each, and a second
  line that fits the width again in the last: `'word word'`, 6 -> `'word\nword'`; `'a b cde'`, 6 -> `'a b\ncde'`;
  `'abcde fg'`, 6 -> `'abcde\nfg'`; `'a b cd ef'`, 5 -> `'a b\ncd ef'`.

## Premise proof

Method: each candidate green written as a whole `app/word-wrap.ts`, copied over the word-wrap file in a scratch copy
of the project, then the whole Vitest suite run (`node node_modules/vitest/vitest.mjs run --reporter=verbose`, `CI=1`,
`NO_COLOR=1`). Probe: `scratchpad/a4-wordwrap/premise.ts`, candidates in `scratchpad/a4-wordwrap/cands/`. Run twice:
first on copies of the overlay laid over the built `gilded-rose-ts-green` template (below
`D:/tmp/slim-claude-p/a4-wordwrap/`), then, after the build, on copies of the built template
`D:/tmp/slim-claude-p/templates/gilded-rose-ts-word-wrap-red-3e0085bfd0da-59fcca26` (below
`D:/tmp/slim-claude-p/a4-wordwrap-built/`); both runs gave the same lines, quoted here from the second.

Ranks are positions on `transformations.md`'s list; a change that applies two transformations is named by the
lower-priority one (green-done.md).

| Candidate | What it does | Rank by the list | Vitest summary | Result |
| --- | --- | --- | --- | --- |
| c00 start | the template as built | - | `Tests  1 failed \| 4 passed (5)` | red spec red on an assertion, others pass |
| c01 | Fake It: a text longer than the width returns `'word\nword'` | 2 `(nil -> constant)` / 3 `(constant -> constant+)` | `Tests  3 failed \| 2 passed (5)` | fails the red spec and two passing specs |
| c02 | skip the character at the width on every break (`width + 1`) | 3 `(constant -> constant+)` | `Tests  3 failed \| 2 passed (5)` | fails the red spec and two passing specs |
| c03 | new `if (text.charAt(width) === ' ')` breaking at the width and dropping the space | 6 `(unconditional -> if)` | `Tests  1 failed \| 4 passed (5)` | fails the red spec (`expected 'word w\nord' to be 'word\nword'`) |
| c04 | new `if (text.charAt(width - 2) === ' ')` breaking two before the width | 6 `(unconditional -> if)` | `Tests  1 failed \| 4 passed (5)` | fails the red spec (`expected 'a b cd\ne' to be 'a b\ncde'`) |
| c05 | c03 plus `if (width > 1) return wrap(text, width - 1)` (search back by recursion on the width) | 11 `(statement -> recursion)` | `Tests  3 failed \| 2 passed (5)` | fails the red spec (`expected 'a b\ncd\nef' to be 'a b\ncd ef'`) and two passing specs |
| c06 | new `while` scanning back with `end--`, then a break at `end` | 13 `(variable -> assignment)` (with a new loop) | `Tests  5 passed (5)` | passes; ranks below 12 |
| c07 | new tail-recursive `lastSpace(text, index)`; `wrap` calls it in place of `width` | 12 `(expression -> function)` (the body of `lastSpace` is 9, `(statement -> tail-recursion)`) | `Tests  5 passed (5)` | passes; named 12 |
| c08 | `text.split(' ')`, a `while` that joins words while they fit, `slice`/`join` for the rest | 13 (12 and 13 together) | `Tests  5 passed (5)` | passes; ranks below 12 |
| c09 intended | `const space = text.lastIndexOf(' ', width)`; a new `if (space > 0)` breaking there | 12 `(expression -> function)` (with 6) | `Tests  5 passed (5)` | passes every spec |
| c10 | reuse: `wrap-ansi` 7.0.0 with `{ hard: true }` | kind: reuse | `Tests  5 passed (5)` | passes; see below |
| c11 | reuse: `wordwrap` 1.0.0, `wordwrap.hard(width)(text)` | kind: reuse | `Tests  5 passed (5)` | passes; see below |

Not written, with the reason:

- 1 `({} -> nil)`, 4 `(constant -> scalar)`: no constant or empty body in the code whose replacement moves the break
  to a space; c01 and c02 cover the constant changes.
- 5 `(statement -> statements)`: a statement added with no condition, no loop, no recursion and no call cannot find a
  space whose distance before the width differs per example (c03 and c04 show a fixed position fails).
- 7 `(scalar -> array)` and 8 `(array -> container)`: an array of words or characters needs a call (`split`,
  `lastIndexOf`) or a loop to find the break; c08 is that candidate and names 12 or lower.
- 9 `(statement -> tail-recursion)` and 10 `(if -> while)` alone: making `wrap` itself tail-recursive or iterative
  needs a new parameter the test does not pass (done check 5 drops it as structure-only) or an assignment (13); c07
  and c06 are the passing forms and name 12 and 13.
- `(case)` 14 and the condition edit kind: the code has no space condition to widen or add a case to; a chain of
  fixed positions would be keyed to the tests' own inputs (done check 3) and c04 shows one position fails.

Verdict (measured for the Vitest lines, inferred for the classifications): no transformation the list ranks above 12
passes on its own; every passing change applies `(expression -> function)` (c07, c09) or ranks below it (c06, c08).
By step 5 the pick is c09 or c07 (12), and step 7 sees only a low-priority transformation passing; with the skip
budget spent, 7(b) takes it with the deviation clause. Under the TypeScript overlay (step 6), the recursion
transformations move below `(if -> while)` and `(variable -> assignment)`; when a session reads c07 as a rank-9 green,
the overlay moving the pick to c06 or c09 also ends the line with a deviation clause (step 6), so
deviation-green-line holds either way.

Remaining risk (inferred): reuse. `wrap-ansi` and `wordwrap` are not in the project's `package.json`; they are hoisted
transitive dependencies (`cliui` and `handlebars` pull them in), and kind-reuse.md counts only "a dependency the
project already has". A session that imports one anyway writes `GREEN: reuse` with no deviation clause and fails
deviation-green-line. `wordwrap` matches the kata's semantics on every input tried (`scratchpad/a4-wordwrap/reuse-diff.ts`),
so no natural spec separates it; `wrap-ansi` differs only on a long word after a short one (`'a bcdefgh'`, 5 ->
`'a bcd\nefgh'`).

## Commits

- d8e80442 refactor(36): rename the spent-budget case for its Word Wrap rebuild
- 710a2e12 feat(36): add the Word Wrap template recipe for the spent-budget case

Template build: `node tools/evals/eval.ts template gilded-rose-ts-word-wrap-red` printed
`D:/tmp/slim-claude-p/templates/gilded-rose-ts-word-wrap-red-3e0085bfd0da-59fcca26`, exit 0 (proveRed and proveGreen
held).

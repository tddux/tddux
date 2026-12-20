---
phase: 39-eval-session-safety-and-inputs
plan: 04
subsystem: evals
tags: [gilded-rose, lockfile, fresh-clone, INP-03]
requires: [39-03]
provides:
  - the GildedRose kata lockfile committed at its sha256 pin, read by all ten gilded-rose recipes
  - check-cases exempts lockfiles whose bytes a template pins from the email check only
affects: [39-05]
key-files:
  created:
    - evals/tddux-apply/lockfiles/gilded-rose-ts/package-lock.json
  modified:
    - evals/tddux-apply/templates.json
    - tools/evals/templates.test.ts
    - tools/evals/check-cases.ts
    - tools/evals/check-cases.test.ts
decisions:
  - D-08, D-09, D-10 carried out as planned.
  - Claude's decision (2026-12-20, not Lars's): check-cases skips its email check for a committed lockfile whose bytes a template pins by sha256; see Deviations.
metrics:
  tasks: 2
  completed: 2026-12-20
---

# Phase 39 Plan 04: the GildedRose kata lockfile

The kata's `TypeScript/package-lock.json` is committed byte-identical to its pin, every gilded-rose recipe copies it in
with `lockfile.from`, and a fresh clone of this repository with a fresh kata clone stages and finishes a gilded-rose
case.

## Base and baselines

- BASE fa2f5c16. Baselines: templates 40 pass, apply-suites 113 pass, check-cases `53 suites, 285 cases`.

## Task 1: the lockfile

- Audit (D-09), kata `package.json` from `git archive` of 3e0085bf plus the pinned lockfile in `D:/tmp/phase39/gr-audit`:
  `43 vulnerabilities (1 low, 29 moderate, 7 high, 6 critical)`, the count research measured. D-10 commits it anyway.
- Red first, templates.test.ts: 40 pass, 1 fail:

```
x every gilded-rose recipe reads the kata lockfile committed in this repository, and its bytes hash to the pin
```

- Lockfile copied to `evals/tddux-apply/lockfiles/gilded-rose-ts/package-lock.json`: sha256 `6257d845...0388f15`, no CR
  bytes. `"from": "lockfiles/gilded-rose-ts/package-lock.json"` added to the ten recipes (count 10).
- The folder pin moved from `gilded-rose-ts-armed-3e0085bfd0da-f724b921` to `...-27c2e818` (the `from` is part of the
  recipe hash); the comment above the keys assertion says so. templates 41 pass, apply-suites 113 pass.
- check-cases then failed on three lines of the lockfile, "an email-shaped token other than the public contact": npm's
  deprecation message for `glob` names its author's address. See Deviations for the fix. Red first,
  check-cases.test.ts 67 pass, 1 fail:

```
x a committed lockfile whose bytes a template pins may hold upstream email-shaped tokens, and only then
```

  After: 68 pass; `check-cases: OK - 53 suites, 285 cases, 202 grader definitions, 203 fixtures`; tsc exit 0;
  check-names, check-provenance, check-citations and identity.test.ts pass.
- Commits 742ddd2b `fix(evals): check-cases exempts pinned upstream lockfiles from the email check` and 28bb7dbd
  `feat(evals): commit the GildedRose kata lockfile the templates pin`. `git cat-file blob HEAD:...` hashes to the pin.
- Fresh kata clone `D:/tmp/phase39/fresh/clones/emilybache/GildedRose-Refactoring-Kata`: no
  `TypeScript/package-lock.json` (exit 1). Under the heavy lock (19:26 to 19:27 local),
  `eval.ts template gilded-rose-ts-conjured-red-green` with that clone root built
  `D:/tmp/phase39/fresh/slim/templates/gilded-rose-ts-conjured-red-green-3e0085bfd0da-d19d97ba` (exit 0, so the red
  spec proved red and the rest green).

## Task 2: a fresh clone stages a gilded-rose case

- `D:/tmp/phase39/fresh/repo` at 28bb7dbd (equals this checkout's HEAD); `repo-base` detached at fa2f5c16.
- Control from the base clone: exit 1,
  `Error: ENOENT: no such file or directory, copyfile '...\GildedRose-Refactoring-Kata\TypeScript\package-lock.json' -> ...`.
- Stub dry run of `apply-tddux-green-v3-conjured` (one cell, arm `fresh`, ref 28bb7dbd) from the fresh repository
  clone, with the stub binaries and a separate projects folder; the harness booked its own slot
  (`lz-engineering-39-04-dry`, 19:38 local) after waiting behind tometo: exit 0, `run-1 done`; `aggregate --allow-stub`
  exit 0, `wrote D:/tmp/phase39/fresh/set-gr/RESULTS.md`; `result.json` at
  `D:/tmp/phase39/fresh/set-gr/fresh/claude-sonnet-5-5/apply-tddux-green-v3-conjured/run-1/result.json`.
- Nothing from `D:/tmp/phase39/fresh` is committed; no GitHub state was changed.

## For Lars after the merge (not run)

The kata lockfile opens about 47 Dependabot alerts only once the milestone PR merges to main, so this runs after that
merge (D-10). Preview, read-only, counts the open alerts on the file:

```
MSYS_NO_PATHCONV=1 gh api "repos/tddux/tddux/dependabot/alerts?state=open&per_page=100" --paginate --jq '.[] | select(.dependency.manifest_path=="evals/tddux-apply/lockfiles/gilded-rose-ts/package-lock.json") | .number' | wc -l
```

Dismissal:

```
MSYS_NO_PATHCONV=1 gh api "repos/tddux/tddux/dependabot/alerts?state=open&per_page=100" --paginate --jq '.[] | select(.dependency.manifest_path=="evals/tddux-apply/lockfiles/gilded-rose-ts/package-lock.json") | .number' | while read -r n; do MSYS_NO_PATHCONV=1 gh api -X PATCH "repos/tddux/tddux/dependabot/alerts/$n" -f state=dismissed -f dismissed_reason=tolerable_risk -f dismissed_comment='Pinned eval input (sha256), installed only in throwaway folders under D:/tmp; nothing ships from it'; done
```

Argv as Git Bash passes it to `gh` (printer in place of `gh`, alert 123 as the example):

```
["api","repos/tddux/tddux/dependabot/alerts?state=open&per_page=100","--paginate","--jq",".[] | select(.dependency.manifest_path==\"evals/tddux-apply/lockfiles/gilded-rose-ts/package-lock.json\") | .number"]
["api","-X","PATCH","repos/tddux/tddux/dependabot/alerts/123","-f","state=dismissed","-f","dismissed_reason=tolerable_risk","-f","dismissed_comment=Pinned eval input (sha256), installed only in throwaway folders under D:/tmp; nothing ships from it"]
```

## Deviations

- check-cases exemption, Claude's decision (2026-12-20): the kata lockfile must be committed byte for byte (D-10), and
  its upstream text holds a package author's address, which the maintainer-identity check flagged. The narrowest
  change that keeps the gate: only the email check, and only for a file under `evals/tddux-apply/` whose sha256 equals
  a template's pinned `lockfile.sha256` with that `from`. An unpinned or edited file is still flagged (tested both
  ways); the ASCII and path checks still apply to it.
- The control's error prints the kata path with backslashes, so the plan's check
  `rg -c -F 'TypeScript/package-lock.json' D:/tmp/phase39/fresh/base-build.txt` exits 1; the error line above names the
  same file.
- The plan's lock commands carry `--work`; this is not a work repository and the slot was after 16:00, so it waited and
  acquired without it.

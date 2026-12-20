---
phase: 39-eval-session-safety-and-inputs
plan: 03
subsystem: evals
tags: [srvx, lockfile, dependabot, suite-versions, INP-01, INP-02]
requires: [39-01]
provides:
  - templates srvx-a961c16 and srvx-checks-red-a961c16 with a committed, audit-clean lockfile
  - suites apply-tddux-green-srvx-checks-v2, apply-tddux-red-srvx-v3, apply-tddux-red-srvx-v3-invoke
  - the srvx 0.12.4 lockfile removed from the tree
affects: [39-05]
key-files:
  created:
    - evals/tddux-apply/lockfiles/srvx-a961c16/package-lock.json
    - evals/tddux-apply/apply-tddux-green-srvx-checks-v2/
    - evals/tddux-apply/apply-tddux-red-srvx-v3/
    - evals/tddux-apply/apply-tddux-red-srvx-v3-invoke/
  modified:
    - evals/tddux-apply/templates.json
    - tools/evals/templates.test.ts
    - tools/evals/apply-suites.test.ts
    - tools/evals/grader-patterns.test.ts
  deleted:
    - evals/tddux-apply/lockfiles/srvx/package-lock.json
decisions:
  - D-05, D-06, D-07 carried out as planned; no new decision.
metrics:
  tasks: 3
  completed: 2026-12-20
---

# Phase 39 Plan 03: srvx suites on a961c16, old lockfile deleted

The srvx apply suites have new versions on srvx 1.0.8 (a961c16), whose npm lockfile audits clean, and the old srvx
lockfile behind the 25 Dependabot alerts is gone; the five suites still naming it are hash-pinned.

## Base and baselines

- BASE fda34db3 (after 39-01 and 39-02).
- Baselines: apply-suites 108 pass, templates 39 pass, grader-patterns 14 pass, check-cases
  `50 suites, 282 cases, 202 grader definitions, 203 fixtures`.

## Task 1: srvx-checks-red-a961c16 and apply-tddux-green-srvx-checks-v2

Lockfile, made in `D:/tmp/phase39/srvx-lock` from `git archive` of a961c16 (no `.npmrc`; pnpm files removed),
`npm install --package-lock-only --ignore-scripts` with typescript pinned at `7.0.2`, then again at `^7.0.2`:

- `npm audit --package-lock-only`: `found 0 vulnerabilities`.
- Resolved: typescript 7.0.2, undici 8.14.1, cross-spawn 7.1.2, minimatch 11.0.19.
- No CR bytes; checks out `attr/text=auto eol=lf`.
- sha256 `cb766dfb5de80e3fb1bfe4be27903c5308c73cc01de4a348f68f0c80bbc4c0ea`.

Red first, templates.test.ts: 38 pass, 2 fail:

```
x the committed templates.json pins six GildedRose recipes ..., the srvx recipe with its committed npm lockfile and the srvx-a961c16 recipe
x the committed recipe srvx-checks-red-a961c16 is srvx-a961c16 with the red spec test/content-type.test.ts, the overlays listed and a green proof
```

After the recipes and the lockfile: 40 pass. Commit bf7fca90 `feat(evals): srvx templates at a961c16 with a clean npm
lockfile`.

Build, under the heavy lock (slot 18:51 to 18:52 local, both templates):

- `node tools/evals/eval.ts template srvx-checks-red-a961c16`: exit 0, folder
  `srvx-checks-red-a961c16-a961c164138e-a6fe1fd5`. The build prints only the folder; it throws unless the red spec is
  red on an assertion and every other test file passes, so exit 0 is the red and green proof.
- The red spec alone in that folder: `Tests 1 failed | 2 passed (3)`, the count research measured.
- `npm run typecheck` (`tsc --noEmit --skipLibCheck`): exit 0.

Freeze, then version. `git diff --quiet cbc76f4f -- evals/tddux-apply/apply-tddux-green-srvx-checks` exit 0, then
the pin `['apply-tddux-green-srvx-checks', '88ce001897bf87d69c9c8a90737e515521b8b5107f0e9e5201342f654b4fa128']`.
Before the v2 folder: apply-suites 109 pass, 1 fail:

```
x apply-tddux-green-srvx-checks-v2 is apply-tddux-green-srvx-checks on the template srvx-checks-red-a961c16, its cases byte for byte
```

grader-patterns passed 14 of 14 on its first run (`test-after`): the new `ranTestsColumn` row applies only once a
suite targets the template, and no suite did yet. After the v2 folder it still passes 14 and now grades the v2 suite's
`ran-tests` against column 2.

After: apply-suites 110 pass, grader-patterns 14, check-cases `51 suites, 283 cases`. Commit e24fa059
`feat(evals): srvx checks suite v2 on the a961c16 template`.

## Task 2: apply-tddux-red-srvx-v3 and -v3-invoke

- Build `srvx-a961c16` in the same slot: exit 0, folder `srvx-a961c16-a961c164138e-11651dc2`; `npm run typecheck`
  exit 0; `src/adapters/_node/send.ts` exists (exit 0).
- Red first: apply-suites 110 pass, 2 fail:

```
x apply-tddux-red-srvx-v3 is apply-tddux-red-srvx-v2 on the template srvx-a961c16, its cases byte for byte
x apply-tddux-red-srvx-v3-invoke is apply-tddux-red-srvx-v2-invoke on the template srvx-a961c16, its cases byte for byte
```

  grader-patterns passed 14 before the folders existed (`test-after`, same reason as Task 1).
- After: apply-suites 112, grader-patterns 14, check-cases `53 suites, 285 cases`; the three predecessor folders are
  unchanged since cbc76f4f (`git diff --quiet` exit 0). Commit 6854400e `feat(evals): srvx red suites v3 on the
  a961c16 template`.

## Task 3: the old srvx lockfile (INP-02)

- The `srvx` pin in templates.test.ts asserts the literal sha256
  `0085e799225cfc1a9dabf715723eee1b015d2482622f81920f84288519e0a09a`.
- Red first: apply-suites 112 pass, 1 fail:

```
x every suite whose template names a committed lockfile no longer in the tree is a pinned earlier version
```

- `git rm evals/tddux-apply/lockfiles/srvx/package-lock.json`. After: apply-suites 113, templates 40, check-cases OK,
  tsc exit 0.
- Remaining mentions outside `.planning/`: the two `from` lines of the frozen `srvx` and `srvx-checks-red` recipes and
  the pin's `from` value; nothing current names the file.
- Commit 387c0588 `chore(evals): delete the srvx 0.12.4 lockfile`.
- From a fresh slim root, `eval.ts template srvx` exits 1 with
  `Error: srvx: lockfile missing: commit evals/tddux-apply/lockfiles/srvx/package-lock.json`, before any install.

## After the merge to main (not run)

The alerts close only once `main` no longer carries the file. Before this phase the file's alerts read 25 `dismissed`
and 9 `auto_dismissed` (39-RESEARCH.md). After the milestone merges, run:

```
gh api "repos/tddux/tddux/dependabot/alerts?per_page=100&state=open,fixed,dismissed,auto_dismissed" --paginate --jq '.[] | select(.dependency.manifest_path=="evals/tddux-apply/lockfiles/srvx/package-lock.json") | .state' | sort | uniq -c
```

The expected reading is `fixed` for all 34. Alerts that stay `dismissed` are a finding for Lars, not a failure of this
plan. Nothing here claims the result.

## Deviations

- The plan's lock commands carry `--work`; this repository is not a work repository and the slot was after 16:00, so
  the session waited and acquired without it (lars-shared-machine rule 5).
- Both template builds ran in one 25-minute slot rather than one per task.
- `tar -xf D:/...` read `D:` as a remote host; the archive was extracted with a relative path from `D:/tmp/phase39`.
- The build prints only the template folder, not vitest summary lines; the red count comes from running the red spec
  once in the built folder.

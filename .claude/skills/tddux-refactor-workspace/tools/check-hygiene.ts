// Hygiene checker over the shippable public surface: the skill trees hygieneSkillTrees names (held to the skill
// folders both ways), the plugin-wide README.md, ATTRIBUTION.md and references/, the repository-root README, CHANGELOG
// and LICENSE, and both manifests. Three hard gates:
//   (a) ASCII-only: any non-ASCII byte fails, reported as file@byteN (cp1252 mojibake risk);
//   (b) email allowlist: every email-shaped token other than the approved public gmail fails;
//   (c) no-verbatim: a long double-quoted run fails, as a proxy for quoted prose. It scans a narrower set: the skill
//       trees, the plugin-wide surface and the root README and CHANGELOG, without LICENSE (the verbatim MIT text) and
//       the manifests (short quoted JSON).
// Two floors keep an empty scan from reading as clean: the identity-anchor scan floor and the scope floor (paths each
// scan set must reach, and a file count it must not fall below).
//   node .claude/skills/tddux-refactor-workspace/tools/check-hygiene.ts
import fs from 'node:fs';
import path from 'node:path';

import { isMain } from '../../../../tools/evals/is-main.ts';
import { skillFoldersIn, skillListFindings } from '../../../../tools/evals/step-skills.ts';
import { markdownFiles } from './lib/catalog-walk.ts';
import { printReport } from './lib/leaf-catalog.ts';
import { type ReportLine, row, text } from './lib/report.ts';

// Only the public contact is allowed in the public repo.
const approvedEmails: ReadonlySet<string> = new Set(['larsbrinknielsen@gmail.com']);
const emailRe = /[A-Za-z0-9._%+-]+@[A-Za-z0-9.-]+\.[A-Za-z]{2,}/g;
// Characters inside a single "..." run that trip the no-verbatim gate.
const quoteThreshold = 120;
// The file counts of the two scan sets as measured on the full tree.
export const scopeCounts: HygieneCounts = { wide: 214, verbatim: 211 };
// The skill trees the scan reads, each its SKILL.md and references.
export const hygieneSkillTrees = ['tddux-refactor', 'tddux-green', 'tddux-red', 'tddux-coach'] as const;

export interface HygieneCounts {
  readonly wide: number;
  readonly verbatim: number;
}

export interface HygieneResult {
  // Every line printed before the SUMMARY line, in order.
  readonly lines: readonly ReportLine[];
  readonly counts: HygieneCounts;
}

const existing = (files: readonly string[]): string[] => files.filter((file) => fs.existsSync(file));

// Reads the public surface under repoRoot and returns every line the checker prints before its SUMMARY line.
export function checkHygiene(repoRoot: string): HygieneResult {
  const pluginRoot = path.join(repoRoot, 'plugins', 'tddux');
  const skillDir = (name: string): string => path.join(pluginRoot, 'skills', name);
  const skillMd = path.join(skillDir('tddux-refactor'), 'SKILL.md');
  const greenSkillMd = path.join(skillDir('tddux-green'), 'SKILL.md');
  const greenReferences = path.join(skillDir('tddux-green'), 'references');
  const pluginReferences = path.join(pluginRoot, 'references');
  // Files directly under plugins/tddux that take all three axes; a new one is added here only.
  const pluginRootFiles = [path.join(pluginRoot, 'README.md'), path.join(pluginRoot, 'ATTRIBUTION.md')];
  const rootReadme = path.join(repoRoot, 'README.md');
  const rootChangelog = path.join(repoRoot, 'CHANGELOG.md');
  const pluginManifest = path.join(pluginRoot, '.claude-plugin', 'plugin.json');
  const marketplaceManifest = path.join(repoRoot, '.claude-plugin', 'marketplace.json');
  // Each skill tree's SKILL.md and references, then the plugin-wide surface: the scope floor below fails loud when
  // any of these drops out.
  const shippedProse = [
    ...hygieneSkillTrees.flatMap((name) => [...existing([path.join(skillDir(name), 'SKILL.md')]), ...markdownFiles(path.join(skillDir(name), 'references'))]),
    ...existing(pluginRootFiles),
    ...markdownFiles(pluginReferences),
  ];
  const wideTargets = [...shippedProse, ...existing([rootReadme, rootChangelog, path.join(repoRoot, 'LICENSE'), pluginManifest, marketplaceManifest])];
  const verbatimTargets = [...shippedProse, ...existing([rootReadme, rootChangelog])];
  const rel = (p: string): string => path.relative(repoRoot, p).split(path.sep).join('/');

  // A missing or renamed identity-bearing file would drop out of the scan, and an empty scan reads as clean.
  const missingAnchors = Object.entries({
    'SKILL.md': skillMd,
    'plugin.json': pluginManifest,
    'marketplace.json': marketplaceManifest,
    ...Object.fromEntries(pluginRootFiles.map((file) => [rel(file), file])),
    'plugins/tddux/references/red-green-refactor.md': path.join(pluginReferences, 'red-green-refactor.md'),
  })
    .filter(([, p]) => !fs.existsSync(p))
    .map(([key]) => key);

  // The floor names the paths each set must reach, and scopeCounts gives the file count each set must not fall below:
  // here a new reference file never fails the floor, and a removed one fails it until scopeCounts is lowered on purpose.
  // check-hygiene.test.ts pins the counts exactly, so it fails on a new file too, untracked Markdown included.
  const floorDirs = [pluginReferences, greenReferences];
  const floorFiles = [...pluginRootFiles, greenSkillMd];
  const axes = [
    ['wide', wideTargets, scopeCounts.wide],
    ['verbatim', verbatimTargets, scopeCounts.verbatim],
  ] as const;
  const scopeGaps = axes.flatMap(([axis, targets, floor]) => [
    ...floorDirs.filter((dir) => !targets.some((file) => file.startsWith(dir + path.sep))).map((dir) => `${axis}Targets reaches no file under ${rel(dir)}`),
    ...floorFiles.filter((file) => !targets.includes(file)).map((file) => `${axis}Targets is missing ${rel(file)}`),
    ...(targets.length < floor ? [`${axis}Targets holds ${String(targets.length)} files, below the floor of ${String(floor)}`] : []),
  ]);
  const scopeTotals = `wide ${String(wideTargets.length)} / verbatim ${String(verbatimTargets.length)}`;
  // Every skill folder is scanned, so the hygiene list takes no exemption; the exemption map is for the routing and
  // doing lists.
  // Stryker disable next-line ArrayDeclaration: a filler name exempts only a skill folder of that exact name, and no tree or fixture has one, so it reports what the empty list does
  const treeFindings = skillListFindings('hygieneSkillTrees', hygieneSkillTrees, skillFoldersIn(repoRoot), [], 'skill folder');

  const nonAscii = wideTargets.flatMap((file) => {
    const at = fs.readFileSync(file).findIndex((byte) => byte > 0x7f);

    return at === -1 ? [] : [`${path.relative(repoRoot, file)}@byte${String(at)}`];
  });
  const offending = new Set(
    wideTargets.flatMap((file) =>
      (fs.readFileSync(file, 'utf8').match(emailRe) ?? [])
        .filter((email) => !approvedEmails.has(email.toLowerCase()))
        .map((email) => `${email} (${path.relative(repoRoot, file)})`),
    ),
  );
  const verbatimHits = verbatimTargets.flatMap((file) =>
    [...fs.readFileSync(file, 'utf8').matchAll(/"[^"\n]{1,}"/g)]
      .map((match) => match[0].length - 2)
      .filter((length) => length >= quoteThreshold)
      .map((length) => `${path.relative(repoRoot, file)}: ${String(length)} chars`),
  );

  return {
    lines: [
      text('Hygiene check (ASCII + work-email allowlist + no-verbatim heuristic)'),
      text('  scope: the skill trees + the plugin-wide README/ATTRIBUTION/references + root README/CHANGELOG/LICENSE + both manifests'),
      text(`  files: ${String(wideTargets.length)}`),
      text(''),
      row(
        missingAnchors.length === 0,
        'scan floor -- identity-bearing anchors present (SKILL.md + both manifests + plugin-root files + plugin-wide reference)',
        missingAnchors.length === 0 ? '' : `missing: ${missingAnchors.join(', ')}`,
      ),
      row(
        scopeGaps.length === 0,
        '[cls] hygiene scope floor -- plugin-wide references + README + ATTRIBUTION.md + tddux-green reached',
        scopeGaps.length === 0 ? scopeTotals : `${scopeGaps.join('; ')} -- ${scopeTotals}`,
      ),
      row(
        treeFindings.length === 0,
        'skill trees -- the scan list matches the skill folders',
        treeFindings.length === 0 ? hygieneSkillTrees.join(', ') : treeFindings.join('; '),
      ),
      row(nonAscii.length === 0, 'ASCII-only', nonAscii.length === 0 ? `${String(wideTargets.length)} files clean` : nonAscii.join(', ')),
      row(offending.size === 0, 'no non-allowlisted emails', [...offending].join(', ')),
      row(
        verbatimHits.length === 0,
        'no verbatim-looking quoted runs (DST-04)',
        verbatimHits.length === 0 ? `${String(verbatimTargets.length)} files clean` : verbatimHits.join(', '),
      ),
      text(''),
    ],
    counts: { wide: wideTargets.length, verbatim: verbatimTargets.length },
  };
}

export function summaryLine(counts: HygieneCounts, failures: number): string {
  if (failures === 0) {
    return `SUMMARY: hygiene GREEN -- ASCII + work-email (${String(counts.wide)} files) + no-verbatim (${String(counts.verbatim)} files) all clean`;
  }

  return `SUMMARY: hygiene RED -- ${String(failures)} hard failure(s)`;
}

if (isMain(import.meta.main, import.meta.filename)) {
  const { lines, counts } = checkHygiene(path.resolve(import.meta.dirname, '..', '..', '..', '..'));

  process.exitCode = printReport(lines, (failures) => summaryLine(counts, failures), console.log);
}

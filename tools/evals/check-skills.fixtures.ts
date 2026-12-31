// The clean skill tree, its texts and its line graders that check-skills.test.ts and step-skills.test.ts change and lint.
import { mkdtempSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after } from 'node:test';

import { lintSkills } from './check-skills.ts';
import { put } from './files.fixtures.ts';

export { put };

const root = mkdtempSync(join(tmpdir(), 'tddux-evals-check-skills-')).replaceAll('\\', '/');

after(() => rmSync(root, { recursive: true, force: true }));

// The committed line-grader patterns, as the graders under evals/ hold them.
export const redPattern = String.raw`RED: [^\n]+ -- fails: [^\n]+\s*$`;
const greenNoShellPattern = String.raw`GREEN: [^\n]+ -- [^\n]+ passes[^\n]*\s*$`;
const greenShellPattern = String.raw`GREEN: [^\n]+ -- [^\n]+ passes; \d+ tests green[^\n]*\s*$`;
const refactorPattern = String.raw`REFACTOR: ([^\n]+ -- tests green|none -- [^\n]+)\s*$`;

export function grader(path: string, pattern: string): void {
  put(path, ['---', 'type: regex', `pattern: '${pattern}'`, '---', '', 'What this grader checks.', ''].join('\n'));
}

export interface DoingSkill {
  readonly name: string;
  readonly next: string;
  readonly lines: readonly string[];
}

export const doingSkills: readonly DoingSkill[] = [
  {
    name: 'tddux-red',
    next: 'tddux-green',
    lines: ['RED: adds two numbers -- fails: expected 3, received NaN', 'RED: adds two numbers -- fails: not run (no shell)'],
  },
  {
    name: 'tddux-green',
    next: 'tddux-refactor',
    lines: ['GREEN: (constant -> scalar) -- add passes; 4 tests green', 'GREEN: (constant -> scalar) -- add passes (not run: no shell)'],
  },
  {
    name: 'tddux-refactor',
    next: 'tddux-red',
    lines: ['REFACTOR: Extract Function -- tests green', 'REFACTOR: Extract Function -- tests not run (no shell)'],
  },
];

// The Explain-mode bullet carries the hand-off phrase wrapped across two lines; the Doing section points to it.
export const explainBulletText = [
  '- Explain mode: an ask to explain the step, as a definition rather than as',
  '  which one fits the code, goes to the explaining skill.',
].join('\n');
export const pointerText = 'An ask to explain goes where the Explain-mode bullet above sends it.';
export const runOutputText =
  "Run the tests as one plain command -- no pipe, no redirect, no chained `cd`, no `head`, `tail`, `grep` or other filter, and never watch mode, which does not exit, so the runner's summary lines and first failure line reach you whole. When the tool output is still cut, run again with the runner's own quieter reporter, never a filter.";

export function doingText(skill: DoingSkill, lines: readonly string[] = skill.lines): string {
  return [
    '## Two modes',
    '',
    '- Doing mode: do the step.',
    explainBulletText,
    '',
    '## Doing the step',
    '',
    `Do the step and report it. ${pointerText} For advice only, see tddux-coach. Then ${skill.next} takes the next step. The run rules are in references/run-rules.md.`,
    '',
    '```text',
    ...lines,
    '```',
    '',
  ].join('\n');
}

export const procedureText = ['## Decision procedure', '', '1. Classify the request.', ''].join('\n');

// The tddux-refactor and tddux-coach descriptions carry the hand-off phrase, on a line before the rest of the text.
export const handOffLine = '  An ask as a definition rather than as which one fits the code goes to tddux-coach.';
const handOffSkills = ['tddux-refactor', 'tddux-coach'];

export function skillText(name: string, sections: readonly string[]): string {
  const handOff = handOffSkills.includes(name) ? [handOffLine] : [];

  return ['---', `name: ${name}`, 'description: >-', ...handOff, '  Does one step of TDD.', '---', '', `# ${name}: one step`, '', ...sections].join('\n');
}

export function skillPath(repo: string, name: string): string {
  return `${repo}/plugins/tddux/skills/${name}/SKILL.md`;
}

export function runRulesPath(repo: string): string {
  return `${repo}/plugins/tddux/references/run-rules.md`;
}

export const coachLinks = [
  '- [Choosing the next test](../tddux-red/references/test-selection.md)',
  '- [The transformations](${CLAUDE_PLUGIN_ROOT}/skills/tddux-green/references/transformations.md)',
  '- [Smells](../tddux-refactor/references/smells.md#long-function)',
];

export function coachText(links: readonly string[] = coachLinks): string {
  return skillText('tddux-coach', ['Explains a step of TDD on request.', '', ...links, '']);
}

let count = 0;

// A clean tree: the three doing skills, each with its doing section before its decision procedure, tddux-coach linking
// one reference of each, the run rules they share, and one line grader of each kind for each backend.
export function cleanRepo(): string {
  count += 1;
  const repo = `${root}/repo-${String(count)}`;

  for (const skill of doingSkills) {
    put(skillPath(repo, skill.name), skillText(skill.name, [doingText(skill), procedureText]));
  }

  put(skillPath(repo, 'tddux-coach'), coachText());
  put(runRulesPath(repo), runOutputText);
  put(`${repo}/plugins/tddux/skills/tddux-red/references/test-selection.md`, '# Test selection\n');
  put(`${repo}/plugins/tddux/skills/tddux-green/references/transformations.md`, '# Transformations\n');
  put(`${repo}/plugins/tddux/skills/tddux-refactor/references/smells.md`, '# Smells\n');

  put(`${repo}/evals/tddux/doing-x/suite.json`, '{"backend":"plugin-eval"}\n');
  grader(`${repo}/evals/tddux/doing-x/doing-x-01/graders/red-line.md`, redPattern);
  grader(`${repo}/evals/tddux/doing-x/doing-x-01/graders/green-line.md`, greenNoShellPattern);
  grader(`${repo}/evals/tddux/doing-x/doing-x-01/graders/refactor-line.md`, refactorPattern);
  put(`${repo}/evals/tddux-apply/apply-x/suite.json`, '{"backend":"slim","target":"kata"}\n');
  grader(`${repo}/evals/tddux-apply/apply-x/apply-x-01/graders/red-line.md`, redPattern);
  grader(`${repo}/evals/tddux-apply/apply-x/apply-x-01/graders/green-line.md`, greenShellPattern);
  grader(`${repo}/evals/tddux-apply/apply-x/apply-x-01/graders/refactor-line.md`, refactorPattern);

  return repo;
}

export function problemsAfter(change: (repo: string) => void, only?: readonly string[]): readonly string[] {
  const repo = cleanRepo();
  change(repo);

  return lintSkills(repo, only).problems;
}

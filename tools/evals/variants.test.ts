import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';

import { muirTestEach } from '@muirjs/madrox-node-test';

import { descriptionCap } from './check-skills.ts';
import { armSkills, type Arm } from './green-asks.ts';
import { git } from './stage.ts';
import { namesSibling, pairingProblems, refProblems, runSetProblems, variantProblems, type SkillFiles } from './variants.ts';

const root = mkdtempSync(join(tmpdir(), 'tddux-evals-variants-')).replaceAll('\\', '/');

after(() => rmSync(root, { recursive: true, force: true }));

function put(path: string, text: string): void {
  mkdirSync(join(path, '..'), { recursive: true });
  writeFileSync(path, text);
}

function commitAll(repo: string, message: string): string {
  git(repo, ['add', '-A']);
  git(repo, ['-c', 'user.name=tddux-eval', '-c', 'user.email=larsbrinknielsen@gmail.com', 'commit', '-q', '-m', message]);

  return git(repo, ['rev-parse', 'HEAD']);
}

function writeSkills(repo: string, files: ReadonlyMap<string, string>): void {
  rmSync(`${repo}/plugins/tddux/skills`, { recursive: true, force: true });
  files.forEach((text, path) => put(`${repo}/plugins/tddux/${path}`, text));
}

const variants = ['green-consults-tpp', 'tpp-consult-only', 'full-fold'] as const;

// A repository whose HEAD is the baseline arm and whose three spike/v0.1.2-<arm> branches each hold one valid variant.
function variantRepo(name: string): string {
  const repo = `${root}/${name}`;
  mkdirSync(repo, { recursive: true });
  git(repo, ['init', '-q', '-b', 'main']);
  put(`${repo}/plugins/tddux/.claude-plugin/plugin.json`, '{"name":"tddux"}\n');
  writeSkills(repo, armFiles('baseline'));
  const base = commitAll(repo, 'baseline');

  for (const arm of variants) {
    git(repo, ['checkout', '-q', '-b', `spike/v0.1.2-${arm}`, base]);
    writeSkills(repo, arm === 'tpp-consult-only' ? consultOnlyFiles() : armFiles(arm));
    commitAll(repo, arm);
  }

  git(repo, ['checkout', '-q', 'main']);

  return repo;
}

function skillText(description: string, extra: readonly string[] = []): string {
  return ['---', 'name: x', 'description: >-', `  ${description}`, ...extra, '---', '', '# Body', ''].join('\n');
}

// Every skill of the arm, each description naming all the others.
function armFiles(arm: Arm): Map<string, string> {
  return new Map(armSkills[arm].map((skill) => [`skills/${skill}/SKILL.md`, skillText(`Not for ${armSkills[arm].join(', ')}.`)]));
}

test('a sibling name inside a longer token does not count as naming it', () => {
  assert.equal(namesSibling('hands off to tddux-green-done when it is over', 'tddux-green'), false);
});

muirTestEach(['use tddux-green.', '(tddux-green)', 'tddux-green', 'tddux-red or tddux-green, then'])(
  'a sibling name standing on its own in %j counts as naming it',
  (description) => {
    assert.equal(namesSibling(description, 'tddux-green'), true);
  },
);

test('an arm with each of its skills, each description naming the others, gives no problem', () => {
  const files: SkillFiles = armFiles('full-fold');

  assert.deepEqual(variantProblems('full-fold', files), []);
});

test('a missing skill folder of the arm gives one problem naming it', () => {
  const files = armFiles('green-consults-tpp');
  files.delete('skills/tddux-green/SKILL.md');

  assert.deepEqual(variantProblems('green-consults-tpp', files), ['green-consults-tpp: skills/tddux-green/SKILL.md: missing']);
});

test('a skill folder the arm does not have gives one problem naming it', () => {
  const files = armFiles('full-fold');
  files.set('skills/tddux-tpp/SKILL.md', skillText('Not for tddux-coach, tddux-green, tddux-red, tddux-refactor.'));

  assert.deepEqual(variantProblems('full-fold', files), ['full-fold: skills/tddux-tpp/SKILL.md: not a skill of this arm']);
});

// A full-fold description that names every skill of the arm, padded to the given folded length.
function descriptionOf(length: number): string {
  const names = `Not for ${armSkills['full-fold'].join(', ')}.`;

  return `${names} ${'x'.repeat(length - names.length - 1)}`;
}

test('a description over the cap gives one problem naming its length, counted as check-skills.ts counts it', () => {
  const files = armFiles('full-fold');
  files.set('skills/tddux-red/SKILL.md', skillText(descriptionOf(descriptionCap + 1)));

  assert.deepEqual(variantProblems('full-fold', files), ['full-fold: skills/tddux-red/SKILL.md: description is 1537 chars (cap 1536)']);
});

test('a description of exactly the cap, folded over two lines, gives no problem', () => {
  const files = armFiles('full-fold');
  files.set('skills/tddux-red/SKILL.md', skillText(descriptionOf(descriptionCap).replace(' ', '\n  ')));

  assert.deepEqual(variantProblems('full-fold', files), []);
});

muirTestEach([
  ['no description key', '---\nname: tddux-red\n---\n'],
  ['an empty description', '---\nname: tddux-red\ndescription: ""\n---\n'],
])('%s gives one problem', (_label, text) => {
  const files = armFiles('full-fold');
  files.set('skills/tddux-red/SKILL.md', text);

  assert.deepEqual(variantProblems('full-fold', files), ['full-fold: skills/tddux-red/SKILL.md: no description']);
});

test('a non-ASCII character in a description gives one problem', () => {
  const files = armFiles('full-fold');
  // An e with an acute accent, built from its code so this file stays ASCII.
  files.set('skills/tddux-red/SKILL.md', skillText(`${descriptionOf(100)} caf${String.fromCharCode(0xe9)}`));

  assert.deepEqual(variantProblems('full-fold', files), ['full-fold: skills/tddux-red/SKILL.md: description holds a non-ASCII character']);
});

test('a description that leaves out a sibling of its arm gives one problem naming the sibling', () => {
  const files = armFiles('full-fold');
  files.set('skills/tddux-red/SKILL.md', skillText('Not for tddux-coach or tddux-green-done; use tddux-green.'));

  assert.deepEqual(variantProblems('full-fold', files), ['full-fold: skills/tddux-red/SKILL.md: description does not name tddux-refactor']);
});

test('the order in which a description names its siblings is not checked', () => {
  const files = armFiles('full-fold');
  files.set('skills/tddux-red/SKILL.md', skillText('Not for tddux-refactor, tddux-green or tddux-coach.'));

  assert.deepEqual(variantProblems('full-fold', files), []);
});

test('tddux-tpp under tpp-consult-only without user-invocable false gives one problem', () => {
  const files = armFiles('tpp-consult-only');

  assert.deepEqual(variantProblems('tpp-consult-only', files), ['tpp-consult-only: skills/tddux-tpp/SKILL.md: user-invocable must be false']);
});

// tpp-consult-only with tddux-tpp's user-invocable set to false.
function consultOnlyFiles(): Map<string, string> {
  const files = armFiles('tpp-consult-only');
  files.set('skills/tddux-tpp/SKILL.md', skillText(`Not for ${armSkills['tpp-consult-only'].join(', ')}.`, ['user-invocable: false']));

  return files;
}

muirTestEach([
  ['green-consults-tpp', 'tddux-tpp', 'user-invocable: false'],
  ['tpp-consult-only', 'tddux-green', 'user-invocable: true'],
] as const)('%s with user-invocable set on %s gives one problem', (arm, skill, line) => {
  const files = arm === 'tpp-consult-only' ? consultOnlyFiles() : armFiles(arm);
  files.set(`skills/${skill}/SKILL.md`, skillText(`Not for ${armSkills[arm].join(', ')}.`, [line]));

  assert.deepEqual(variantProblems(arm, files), [`${arm}: skills/${skill}/SKILL.md: user-invocable is set`]);
});

test('tpp-consult-only with tddux-tpp user-invocable false gives no problem', () => {
  assert.deepEqual(variantProblems('tpp-consult-only', consultOnlyFiles()), []);
});

test('disable-model-invocation on any skill gives one problem, since the consult loads the skill', () => {
  const files = consultOnlyFiles();
  files.set(
    'skills/tddux-tpp/SKILL.md',
    skillText(`Not for ${armSkills['tpp-consult-only'].join(', ')}.`, ['user-invocable: false', 'disable-model-invocation: true']),
  );

  assert.deepEqual(variantProblems('tpp-consult-only', files), ['tpp-consult-only: skills/tddux-tpp/SKILL.md: disable-model-invocation is set']);
});

const tppPath = 'skills/tddux-tpp/SKILL.md';
const greenTpp = '---\nname: tddux-tpp\ndescription: >-\n  Narrow.\n---\n\n# tddux-tpp\n';
const consultTpp = '---\nname: tddux-tpp\ndescription: >-\n  Narrow.\nuser-invocable: false\n---\n\n# tddux-tpp\n';

test('tpp-consult-only that adds only the user-invocable line to tddux-tpp gives no pairing problem', () => {
  assert.deepEqual(pairingProblems([tppPath], greenTpp, consultTpp), []);
});

test('a file other than tddux-tpp that differs between the two refs gives one problem naming it', () => {
  assert.deepEqual(pairingProblems(['skills/tddux-green/SKILL.md', tppPath], greenTpp, consultTpp), [
    'tpp-consult-only: skills/tddux-green/SKILL.md differs from green-consults-tpp',
  ]);
});

muirTestEach([
  ['the same text', greenTpp],
  ['the line and another change', consultTpp.replace('Narrow.', 'Wider.')],
  ['the line in the body', `${greenTpp}user-invocable: false\n`],
])('a tddux-tpp that holds %s gives one pairing problem', (_label, consult) => {
  assert.deepEqual(pairingProblems([tppPath], greenTpp, consult), [
    'tpp-consult-only: skills/tddux-tpp/SKILL.md must be green-consults-tpp\'s plus one "user-invocable: false" frontmatter line',
  ]);
});

test('a tddux-tpp that holds the line as its first frontmatter line gives no pairing problem', () => {
  assert.deepEqual(pairingProblems([tppPath], greenTpp, greenTpp.replace('---\n', '---\nuser-invocable: false\n')), []);
});

const pairingProblem = 'tpp-consult-only: skills/tddux-tpp/SKILL.md must be green-consults-tpp\'s plus one "user-invocable: false" frontmatter line';

test('a tddux-tpp that holds the line above its frontmatter or right after its closing marker gives one pairing problem', () => {
  assert.deepEqual(
    [`user-invocable: false\n${greenTpp}`, greenTpp.replace('---\n\n', '---\nuser-invocable: false\n\n')].map((consult) => pairingProblems([tppPath], greenTpp, consult)),
    [[pairingProblem], [pairingProblem]],
  );
});

test('after an empty frontmatter the line is in the body, even above a later --- rule', () => {
  const green = '---\n---\n\nBody.\n\n---\n';

  assert.deepEqual(pairingProblems([tppPath], green, green.replace('---\n---\n', '---\n---\nuser-invocable: false\n')), [pairingProblem]);
});

test('three valid variant branches beside the baseline at HEAD give no problem', () => {
  assert.deepEqual(refProblems(variantRepo('valid')), []);
});

// Commits the change on the variant's branch and returns to main.
function changeBranch(repo: string, arm: string, change: () => void): void {
  git(repo, ['checkout', '-q', `spike/v0.1.2-${arm}`]);
  change();
  commitAll(repo, `change ${arm}`);
  git(repo, ['checkout', '-q', 'main']);
}

test('a variant branch missing a skill folder of its arm gives that problem', () => {
  const repo = variantRepo('missing-folder');
  changeBranch(repo, 'full-fold', () => rmSync(`${repo}/plugins/tddux/skills/tddux-green`, { recursive: true }));

  assert.deepEqual(refProblems(repo), ['full-fold: skills/tddux-green/SKILL.md: missing']);
});

test('a skill folder without a SKILL.md counts as missing', () => {
  const repo = variantRepo('no-skill-file');
  changeBranch(repo, 'full-fold', () => {
    rmSync(`${repo}/plugins/tddux/skills/tddux-green/SKILL.md`);
    put(`${repo}/plugins/tddux/skills/tddux-green/references/notes.md`, 'notes\n');
  });

  assert.deepEqual(refProblems(repo), ['full-fold: skills/tddux-green/SKILL.md: missing']);
});

test('a skills folder that holds no skill folder, only a file, gives every skill of the arm as missing', () => {
  const repo = variantRepo('no-skill-folders');
  changeBranch(repo, 'full-fold', () => {
    rmSync(`${repo}/plugins/tddux/skills`, { recursive: true });
    put(`${repo}/plugins/tddux/skills/SKILL.md`, skillText('Not for tddux-coach.'));
  });

  assert.deepEqual(
    refProblems(repo),
    armSkills['full-fold'].map((skill) => `full-fold: skills/${skill}/SKILL.md: missing`),
  );
});

test('tpp-consult-only on the same tree as green-consults-tpp gives the pairing problem once, beside the shared tree', () => {
  const repo = variantRepo('same-pair');
  git(repo, ['branch', '-q', '-f', 'spike/v0.1.2-tpp-consult-only', 'spike/v0.1.2-green-consults-tpp']);

  assert.deepEqual(refProblems(repo), [
    'tpp-consult-only: skills/tddux-tpp/SKILL.md: user-invocable must be false',
    pairingProblem,
    'green-consults-tpp and tpp-consult-only have the same plugin tree',
  ]);
});

test('a variant branch that does not exist gives one problem naming it', () => {
  const repo = variantRepo('no-branch');
  git(repo, ['branch', '-q', '-D', 'spike/v0.1.2-full-fold']);

  assert.deepEqual(refProblems(repo), ['full-fold: spike/v0.1.2-full-fold names no commit']);
});

test('without the tpp-consult-only branch the pairing is not checked', () => {
  const repo = variantRepo('no-consult-branch');
  git(repo, ['branch', '-q', '-D', 'spike/v0.1.2-tpp-consult-only']);

  assert.deepEqual(refProblems(repo), ['tpp-consult-only: spike/v0.1.2-tpp-consult-only names no commit']);
});

test('tpp-consult-only that also changes another file than green-consults-tpp gives that pairing problem', () => {
  const repo = variantRepo('pairing');
  changeBranch(repo, 'tpp-consult-only', () => put(`${repo}/plugins/tddux/skills/tddux-green/references/extra.md`, 'more\n'));

  assert.deepEqual(refProblems(repo), ['tpp-consult-only: skills/tddux-green/references/extra.md differs from green-consults-tpp']);
});

test('two arms with the same plugin tree give one problem naming both', () => {
  const repo = variantRepo('same-tree');
  git(repo, ['reset', '-q', '--hard', 'spike/v0.1.2-full-fold']);

  assert.deepEqual(refProblems(repo), ['baseline and full-fold have the same plugin tree']);
});

test('two arms next to each other in the arm order with the same plugin tree give one problem naming both', () => {
  const repo = variantRepo('same-tree-next');
  git(repo, ['reset', '-q', '--hard', 'spike/v0.1.2-green-consults-tpp']);

  assert.deepEqual(refProblems(repo), ['baseline and green-consults-tpp have the same plugin tree']);
});

let sharedRepo: string | undefined;

// One valid repository for the run-set tests, which only read it.
function runSetRepo(): string {
  sharedRepo ??= variantRepo('run-sets');

  return sharedRepo;
}

let runSets = 0;

// Writes a run set of the given arm/ref cells in a new folder and returns the folder.
function runSet(cells: ReadonlyArray<readonly [string, string | null]>): string {
  runSets += 1;
  const dir = `${root}/run-set-${String(runSets)}/split-29`;
  const json = cells.map(([arm, ref]) => ({ arm, ref, models: { 'claude-sonnet-5-5': 3 }, suites: [{ suite: `routing-green-${arm}` }] }));
  put(`${dir}/run-set.json`, `${JSON.stringify({ cells: json }, null, 2)}\n`);

  return dir;
}

function tip(repo: string, ref: string): string {
  return git(repo, ['rev-parse', ref]);
}

test('a run set whose cells name arms at their branch tips and the baseline at HEAD gives no problem', () => {
  const repo = runSetRepo();
  const dir = runSet([
    ['baseline', tip(repo, 'HEAD')],
    ['green-consults-tpp', tip(repo, 'spike/v0.1.2-green-consults-tpp')],
    ['full-fold', tip(repo, 'spike/v0.1.2-full-fold')],
  ]);

  assert.deepEqual(runSetProblems(repo, dir), []);
});

test('a run set cell whose ref is not its branch tip gives one problem', () => {
  const repo = runSetRepo();
  const base = tip(repo, 'HEAD');
  const dir = runSet([['full-fold', base]]);

  assert.deepEqual(runSetProblems(repo, dir), [
    `cell full-fold: ref ${base} is not the tip of spike/v0.1.2-full-fold (${tip(repo, 'spike/v0.1.2-full-fold')})`,
  ]);
});

test('a run set cell with an arm the spike does not have gives one problem', () => {
  const repo = runSetRepo();
  const dir = runSet([['extend-tpp', tip(repo, 'HEAD')]]);

  assert.deepEqual(runSetProblems(repo, dir), ['cell extend-tpp: not an arm of the split spike']);
});

test("a run set baseline cell whose plugin tree is not HEAD's gives one problem", () => {
  const repo = runSetRepo();
  const dir = runSet([['baseline', tip(repo, 'spike/v0.1.2-green-consults-tpp')]]);

  assert.deepEqual(runSetProblems(repo, dir), ["cell baseline: plugin tree differs from HEAD's"]);
});

test('a run set baseline cell with no ref gives one problem', () => {
  const repo = runSetRepo();
  const dir = runSet([['baseline', null]]);

  assert.deepEqual(runSetProblems(repo, dir), ['cell baseline: no ref']);
});

// The check run as a script on the named repository.
function script(repo: string, args: readonly string[] = []): readonly [number | null, string] {
  const { status, stdout } = spawnSync(process.execPath, [join(import.meta.dirname, 'variants.ts'), ...args], {
    cwd: repo,
    encoding: 'utf8',
    env: { ...process.env, _TDDUX_INTERNAL_EVAL_REPO: repo },
  });

  return [status, stdout];
}

test('run as a script on valid variants, the check prints the OK line and exits 0', () => {
  assert.deepEqual(script(runSetRepo()), [0, 'variants: 3 variant refs and the baseline OK\n']);
});

test('run as a script with a run set holding a problem, the check prints it and exits 1', () => {
  const repo = runSetRepo();

  assert.deepEqual(script(repo, [runSet([['extend-tpp', tip(repo, 'HEAD')]])]), [1, 'cell extend-tpp: not an arm of the split spike\n']);
});

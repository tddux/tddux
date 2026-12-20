import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';

import { problemsAfter, skillPath, skillText } from './check-skills.fixtures.ts';
import { coachSkill } from './check-skills.ts';
import { skillFoldersIn, skillListFindings, stepSkillExemptions } from './step-skills.ts';

const repo = join(import.meta.dirname, '..', '..');

test('the shipped tree has four skill folders, sorted', () => {
  assert.deepEqual(skillFoldersIn(repo), ['tddux-coach', 'tddux-green', 'tddux-red', 'tddux-refactor']);
});

test('the exemption map names tddux-coach once, with its reason', () => {
  assert.deepEqual([...stepSkillExemptions], [['tddux-coach', 'explains TDD and routes nowhere; held to ASCII by check-skills']]);
});

const shippedList = ['tddux-red', 'tddux-green', 'tddux-refactor'];
const shippedFolders = ['tddux-coach', 'tddux-green', 'tddux-red', 'tddux-refactor'];
const coach = ['tddux-coach'];
const step = 'step-skill folder';

test('a list that matches the folders minus the exemptions has no finding', () => {
  assert.deepEqual(skillListFindings('skillNames', shippedList, shippedFolders, coach, step), []);
});

test('a list entry with no folder is reported', () => {
  assert.deepEqual(skillListFindings('skillNames', [...shippedList, 'tddux-gone'], shippedFolders, coach, step), [
    'skillNames names tddux-gone, which is not a step-skill folder',
  ]);
});

test('a step-skill folder the list lacks is reported', () => {
  assert.deepEqual(skillListFindings('skillNames', shippedList, [...shippedFolders, 'tddux-blue'], coach, step), [
    'skillNames lacks the step-skill folder tddux-blue',
  ]);
});

test('an exempt folder in the list is reported', () => {
  assert.deepEqual(skillListFindings('skillNames', [...shippedList, 'tddux-coach'], shippedFolders, coach, step), [
    'skillNames names tddux-coach, which is not a step-skill folder',
  ]);
});

const scratch = mkdtempSync(join(tmpdir(), 'tddux-evals-step-skills-'));

after(() => rmSync(scratch, { recursive: true, force: true }));

function put(path: string, text: string): void {
  mkdirSync(join(path, '..'), { recursive: true });
  writeFileSync(path, text);
}

test('a folder without a SKILL.md is not a step skill', () => {
  const root = join(scratch, 'notes');
  put(join(root, 'plugins', 'tddux', 'skills', 'tddux-red', 'SKILL.md'), '# tddux-red\n');
  put(join(root, 'plugins', 'tddux', 'skills', 'tddux-notes', 'README.md'), '# notes\n');

  assert.deepEqual(skillFoldersIn(root), ['tddux-red']);
});

test('the list and the folders compare as sets, in any order', () => {
  assert.deepEqual(skillListFindings('skillNames', shippedList.toReversed(), shippedFolders.toReversed(), coach, step), []);
});

test('the findings in each group come out sorted', () => {
  assert.deepEqual(skillListFindings('skillNames', ['tddux-zed', 'tddux-ash'], ['tddux-yew', 'tddux-elm'], coach, step), [
    'skillNames lacks the step-skill folder tddux-elm',
    'skillNames lacks the step-skill folder tddux-yew',
    'skillNames names tddux-ash, which is not a step-skill folder',
    'skillNames names tddux-zed, which is not a step-skill folder',
  ]);
});

test('an unreadable skills folder reads as no folders, so every list entry is reported', () => {
  const folders = skillFoldersIn(join(scratch, 'no-plugins'));

  assert.deepEqual(folders, []);
  assert.deepEqual(skillListFindings('skillNames', shippedList, folders, coach, step), [
    'skillNames names tddux-green, which is not a step-skill folder',
    'skillNames names tddux-red, which is not a step-skill folder',
    'skillNames names tddux-refactor, which is not a step-skill folder',
  ]);
});

test('a full run reports a step-skill folder that doingSkills lacks', () => {
  const problems = problemsAfter((repo) => {
    put(skillPath(repo, 'tddux-blue'), skillText('tddux-blue', ['Does a step.', '']));
  });

  assert.deepEqual(problems, ['doingSkills lacks the step-skill folder tddux-blue']);
});

test('a full run reports a doingSkills entry whose folder was renamed', () => {
  const problems = problemsAfter((repo) => {
    renameSync(`${repo}/plugins/tddux/skills/tddux-refactor`, `${repo}/plugins/tddux/skills/tddux-tidy`);
  });

  assert.deepEqual(
    ['doingSkills lacks the step-skill folder tddux-tidy', 'doingSkills names tddux-refactor, which is not a step-skill folder'].filter(
      (finding) => !problems.includes(finding),
    ),
    [],
  );
});

test('a run filtered to named skills does not compare the lists', () => {
  const problems = problemsAfter(
    (repo) => {
      put(skillPath(repo, 'tddux-blue'), skillText('tddux-blue', ['Does a step.', '']));
    },
    ['tddux-red'],
  );

  assert.deepEqual(problems, []);
});

test('the doing list compares with the folders in any order', () => {
  const problems = problemsAfter((repo) => {
    const skills = `${repo}/plugins/tddux/skills`;
    const names = ['tddux-green', 'tddux-refactor', 'tddux-red'];

    names.forEach((name) => {
      renameSync(`${skills}/${name}`, `${repo}/${name}`);
    });
    names.forEach((name) => {
      renameSync(`${repo}/${name}`, `${skills}/${name}`);
    });
  });

  assert.deepEqual(
    problems.filter((problem) => problem.startsWith('doingSkills')),
    [],
  );
});

test('coachSkill is the one exemption the step-skill lists leave out', () => {
  assert.deepEqual([...stepSkillExemptions.keys()], [coachSkill]);
});

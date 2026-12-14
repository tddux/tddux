import assert from 'node:assert/strict';
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after, test } from 'node:test';

import { skillFoldersIn, skillListFindings, stepSkillExemptions } from './step-skills.ts';

const repo = join(import.meta.dirname, '..', '..');

test('the shipped tree has four skill folders, sorted', () => {
  assert.deepEqual(skillFoldersIn(repo), ['tddux-coach', 'tddux-red', 'tddux-refactor', 'tddux-tpp']);
});

test('the exemption map names tddux-coach once, with its reason', () => {
  assert.deepEqual([...stepSkillExemptions], [['tddux-coach', 'explains TDD and routes nowhere; held to ASCII by check-skills']]);
});

const shippedList = ['tddux-red', 'tddux-tpp', 'tddux-refactor'];
const shippedFolders = ['tddux-coach', 'tddux-red', 'tddux-refactor', 'tddux-tpp'];
const coach = new Set(['tddux-coach']);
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
    'skillNames names tddux-red, which is not a step-skill folder',
    'skillNames names tddux-refactor, which is not a step-skill folder',
    'skillNames names tddux-tpp, which is not a step-skill folder',
  ]);
});

import assert from 'node:assert/strict';
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

import { beck, coachFolder, corpus, red, refactor, refactorFolder, green, greenTransformations } from './targets.ts';

const repoRoot = join(import.meta.dirname, '..', '..', '..', '..', '..');

test('each folder target names a skill folder that holds a SKILL.md in the repository', () => {
  const folders = [coachFolder, refactorFolder];

  assert.deepEqual(
    [folders, folders.filter((rel) => !existsSync(join(repoRoot, ...rel.split('/'), 'SKILL.md')))],
    [['plugins/tddux/skills/tddux-coach', 'plugins/tddux/skills/tddux-refactor'], []],
  );
});

test('each target names its file, and each file exists in the repository', () => {
  const targets = [corpus, red, green, refactor, beck, greenTransformations];

  assert.deepEqual(
    [targets, targets.filter((rel) => !existsSync(join(repoRoot, ...rel.split('/'))))],
    [
      [
        '.claude/skills/tddux-red-workspace/tools/rgr-cases.json',
        'plugins/tddux/skills/tddux-red/SKILL.md',
        'plugins/tddux/skills/tddux-green/SKILL.md',
        'plugins/tddux/skills/tddux-refactor/SKILL.md',
        'plugins/tddux/references/red-green-refactor.md',
        'plugins/tddux/skills/tddux-green/references/transformations.md',
      ],
      [],
    ],
  );
});

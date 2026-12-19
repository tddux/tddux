import assert from 'node:assert/strict';
import { test } from 'node:test';

import { parseEvasions } from './shape.ts';
import { skillFolderEvasions } from './skill-folder-entries.ts';
import { coachFolder, refactorFolder } from './targets.ts';

test('the skill-folder entries, in order, each a well-formed, caught folder operation on a target skill folder', () => {
  assert.deepEqual(
    [
      skillFolderEvasions.map((e) => e.id),
      parseEvasions(skillFolderEvasions).problems,
      skillFolderEvasions.filter((e) => !('op' in e) || ![coachFolder, refactorFolder].includes(e.file) || e.verdict !== 'caught').map((e) => e.id),
    ],
    [['DIR1', 'DIR2'], [], []],
  );
});

import assert from 'node:assert/strict';
import { test } from 'node:test';

import { parseEvasions } from './shape.ts';
import { skillFolderEvasions } from './skill-folder-entries.ts';
import { coachFolder, refactorFolder } from './targets.ts';

test('the skill-folder entries, in order, with every field the suite prints and the folder operation each makes', () => {
  assert.deepEqual(
    skillFolderEvasions.map((e) => ({
      id: e.id,
      tracker: e.tracker,
      verdict: e.verdict,
      label: e.verdict === 'caught' ? e.expect : e.ceiling,
      what: e.what,
      claim: e.claim,
      ...('op' in e ? { file: e.file, op: e.op, to: e.to } : {}),
    })),
    [
      {
        id: 'DIR1',
        tracker: 'closed',
        verdict: 'caught',
        label: 'skill list -- skillNames',
        what: 'add a skill folder that no routing skill list names',
        claim: '[cls-01] skill list -- the routing skill list names every step-skill folder',
        file: coachFolder,
        op: 'copy-skill',
        to: 'tddux-blue',
      },
      {
        id: 'DIR2',
        tracker: 'closed',
        verdict: 'caught',
        label: 'skill list -- skillNames',
        what: 'rename a step-skill folder so the routing skill list names a folder that is gone',
        claim: '[cls-01] skill list -- the routing skill list names nothing but step-skill folders',
        file: refactorFolder,
        op: 'rename-skill',
        to: 'tddux-tidy',
      },
    ],
  );
});

test('each skill-folder entry is well formed', () => {
  assert.deepEqual(parseEvasions(skillFolderEvasions).problems, []);
});

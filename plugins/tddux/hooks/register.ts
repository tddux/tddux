// Refuses a git command that would discard uncommitted work while a tddux step runs, and passes every other call on.
import type { Register } from 'claude-code';

import { idle, isChecked, stepAfter } from './step-window.ts';
import type { StepEvent } from './step-window.ts';
import { findUndo } from './undo-forms.ts';

// Kept in memory only, so a resumed or continued session starts with no step running.
let steps = idle;

function apply(event: StepEvent): void {
  steps = stepAfter(steps, event);
}

export const register: Register = (on) => {
  on('turn.complete', ($, e, next) => {
    apply({ kind: 'turnComplete', agentId: e.agentId });

    return next(e);
  });

  on('session.end', ($, e, next) => {
    apply({ kind: 'sessionEnd' });

    return next(e);
  });

  // Naming three tools keeps the engine's handling of every other tool as it is.
  on('tool.call', { tool: ['Bash', 'PowerShell', 'Skill'] }, async ($, e, next) => {
    if (e.tool === 'Skill') {
      const ran = await next(e);

      if (ran.deny === undefined && ran.isError !== true) {
        apply({ kind: 'skillCalled', agentId: e.agentId, skill: e.skill });
      }

      // The object next gave, since a copy would drop the skill's text.
      return ran;
    }

    if (!isChecked(steps, e.agentId)) {
      return next(e);
    }

    const undo = findUndo(e.command, e.tool === 'PowerShell' ? 'powershell' : 'bash');

    if (undo === undefined) {
      return next(e);
    }

    return {
      deny: `tddux: ${undo} would discard uncommitted work during a tddux step. Put the files back by editing them.`,
    };
  }).catch(($, e, next) => next(e));
};

// Tracks which agent loops run a tddux step, so that git is checked during a step and never outside one.

export interface StepState {
  // The agent ids of the loops; undefined stands for the main loop, whose events carry none.
  readonly armedLoops: ReadonlySet<string | undefined>;
  // A typed step command whose turn has not started yet.
  readonly pendingMainArm: boolean;
}

// Each kind is the engine's own event name; tool.call stands for a Skill call that loaded its skill.
// agentId names a subagent's loop and is absent on the main loop.
export type StepEvent =
  | { readonly kind: 'command.run'; readonly command: string }
  | { readonly kind: 'turn.start'; readonly agentId: string | undefined }
  | { readonly kind: 'tool.call'; readonly agentId: string | undefined; readonly skill: string }
  | { readonly kind: 'turn.complete'; readonly agentId: string | undefined }
  | { readonly kind: 'session.end' };

export const idle: StepState = { armedLoops: new Set(), pendingMainArm: false };

// A step on the main loop covers its subagents too; a subagent's own step covers that subagent alone.
export function isChecked(state: StepState, agentId: string | undefined): boolean {
  return state.armedLoops.has(undefined) || state.armedLoops.has(agentId);
}

// The skills that edit code. tddux-coach only explains, so it starts no step. The engine gives the name with the
// plugin's prefix; the bare name is accepted too.
const stepSkill = /^(?:tddux:)?tddux-(?:red|green|refactor)$/;

function withArmed(state: StepState, loop: string | undefined): StepState {
  return { ...state, armedLoops: new Set([...state.armedLoops, loop]) };
}

export function stepAfter(state: StepState, event: StepEvent): StepState {
  switch (event.kind) {
    // A command can be typed while another turn runs, so it waits for the turn that runs its skill.
    case 'command.run': {
      return stepSkill.test(event.command) ? { ...state, pendingMainArm: true } : state;
    }

    case 'turn.start': {
      return state.pendingMainArm && event.agentId === undefined
        ? { ...withArmed(state, undefined), pendingMainArm: false }
        : state;
    }

    case 'tool.call': {
      return stepSkill.test(event.skill) ? withArmed(state, event.agentId) : state;
    }

    case 'turn.complete': {
      return { ...state, armedLoops: new Set([...state.armedLoops].filter((loop) => loop !== event.agentId)) };
    }

    case 'session.end': {
      return idle;
    }
  }
}

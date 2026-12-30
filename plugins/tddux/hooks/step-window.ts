// Tracks which agent loops run a tddux step, so that git is checked during a step and never outside one.

export interface StepState {
  readonly armedLoops: ReadonlySet<string>;
  // A typed step command whose turn has not started yet.
  readonly pendingMainArm: boolean;
}

// agentId names a subagent's loop and is absent on the main loop.
export type StepEvent =
  | { readonly kind: 'commandSubmitted'; readonly name: string }
  | { readonly kind: 'turnStart'; readonly agentId: string | undefined }
  | { readonly kind: 'skillCalled'; readonly agentId: string | undefined; readonly skill: string }
  | { readonly kind: 'turnComplete'; readonly agentId: string | undefined }
  | { readonly kind: 'sessionEnd' };

export const idle: StepState = { armedLoops: new Set(), pendingMainArm: false };

// Stands for the main loop, whose events carry no agent id. No agent id is empty.
const mainLoop = '';

// A step on the main loop covers its subagents too; a subagent's own step covers that subagent alone.
export function isChecked(state: StepState, agentId: string | undefined): boolean {
  return state.armedLoops.has(mainLoop) || state.armedLoops.has(agentId ?? mainLoop);
}

// The skills that edit code. tddux-coach only explains, so it starts no step.
const doingSkills = new Set(['tddux-red', 'tddux-green', 'tddux-refactor']);

// The engine gives the name with the plugin's prefix; the bare name is accepted too.
export function isDoingSkill(name: string): boolean {
  return doingSkills.has(name.replace(/^tddux:/, ''));
}

function withArmed(state: StepState, loop: string): StepState {
  return { ...state, armedLoops: new Set([...state.armedLoops, loop]) };
}

export function stepAfter(state: StepState, event: StepEvent): StepState {
  switch (event.kind) {
    // A command can be typed while another turn runs, so it waits for the turn that runs its skill.
    case 'commandSubmitted': {
      return isDoingSkill(event.name) ? { ...state, pendingMainArm: true } : state;
    }

    case 'turnStart': {
      return state.pendingMainArm && event.agentId === undefined
        ? { ...withArmed(state, mainLoop), pendingMainArm: false }
        : state;
    }

    case 'skillCalled': {
      return isDoingSkill(event.skill) ? withArmed(state, event.agentId ?? mainLoop) : state;
    }

    case 'turnComplete': {
      const ended = event.agentId ?? mainLoop;

      return { ...state, armedLoops: new Set([...state.armedLoops].filter((loop) => loop !== ended)) };
    }

    case 'sessionEnd': {
      return idle;
    }
  }
}

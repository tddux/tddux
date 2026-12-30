// Tracks which agent loops run a tddux step, so that git is checked during a step and never outside one.

export interface StepState {
  readonly armedLoops: ReadonlySet<string>;
}

// agentId names a subagent's loop and is absent on the main loop.
export type StepEvent =
  | { readonly kind: 'skillCalled'; readonly agentId: string | undefined; readonly skill: string }
  | { readonly kind: 'turnComplete'; readonly agentId: string | undefined }
  | { readonly kind: 'sessionEnd' };

export const idle: StepState = { armedLoops: new Set() };

// Stands for the main loop, whose events carry no agent id. No agent id is empty.
const mainLoop = '';

export function isChecked(state: StepState, _agentId: string | undefined): boolean {
  return state.armedLoops.has(mainLoop);
}

// The skills that edit code. tddux-coach only explains, so it starts no step.
const doingSkills = new Set(['tddux-red', 'tddux-green', 'tddux-refactor']);

// The engine gives the name with the plugin's prefix; the bare name is accepted too.
export function isDoingSkill(name: string): boolean {
  return doingSkills.has(name.replace(/^tddux:/, ''));
}

export function stepAfter(state: StepState, event: StepEvent): StepState {
  switch (event.kind) {
    case 'skillCalled': {
      return isDoingSkill(event.skill) ? { armedLoops: new Set([mainLoop]) } : state;
    }

    case 'turnComplete': {
      return idle;
    }

    case 'sessionEnd': {
      return idle;
    }
  }
}

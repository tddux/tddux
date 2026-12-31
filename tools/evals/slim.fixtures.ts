// Planned runs and slim contexts that slim.test.ts and post-session.test.ts start their stand-in sessions from.
import { join } from 'node:path';

import { z } from 'zod';

import type { Suite } from './cases.ts';
import { sonnet } from './models.ts';
import type { PlannedRun } from './run-set.ts';
import type { CaseInputs, SlimContext } from './slim.ts';
import type { Toolchain } from './templates.ts';

// A result.json's verdicts as written, with no key dropped and no default filled in.
export const writtenArmsSchema = z.object({ arms: z.json() });

export { sonnet };

export function plannedRun(runDir: string, heavy = false): PlannedRun {
  const suite: Suite = {
    name: 'apply',
    dir: 'W:/repo/evals/tddux-apply/apply',
    backend: 'slim',
    ablation: 'none',
    allowTools: [],
    scaffold: false,
    heavy,
    allow: null,
    timeoutMinutes: 20,
    invokeTwin: null,
    target: null,
    skill: null,
    testPaths: [],
    testCommand: null,
    deny: null,
    substance: [],
  };

  return {
    runDir,
    runSetName: 'set',
    arm: 'head',
    ref: '0'.repeat(40),
    model: sonnet,
    suite,
    caseInfo: { name: 'apply-01', dir: 'W:/repo/evals/tddux-apply/apply/apply-01', tags: [], body: 'Make it pass.\n' },
    recorded: { suite: 'apply', case: 'apply-01' },
    k: 2,
    recheck: false,
  };
}

// A toolchain for runs whose suite sets no testCommand: the post step never calls it.
export const noToolchain: Toolchain = {
  install: () => {
    throw new Error('no install in a slim run');
  },
  vitest: () => {
    throw new Error('no testCommand, so no Vitest run');
  },
  run: () => {
    throw new Error('no package script in a slim run');
  },
};

export const stubs = join(import.meta.dirname, 'stubs.ts');
export const trees = { pluginTree: 'p'.repeat(40), casesTree: 'c'.repeat(40) };

// A slim context whose run-slim is the stubs.ts stand-in, which writes its transcripts below <base>/projects.
export function stubContext(base: string, run: PlannedRun, inputs: CaseInputs | null, templates: ReadonlyMap<string, string> = new Map()): SlimContext {
  return {
    stageRoot: `${base}/stage`,
    slimRoot: `${base}/slim`,
    checkout: 'W:/repo',
    runSlim: { file: process.execPath, prefix: [stubs] },
    projectsDir: `${base}/projects`,
    trees: () => trees,
    templates,
    cases: inputs === null ? new Map() : new Map([[run.caseInfo.dir, inputs]]),
    toolchain: noToolchain,
  };
}

// The run-slim stand-in reads where to write transcripts, and whether to end on a usage limit, from the environment the
// spawned session inherits.
export async function withStubProjects<T>(ctx: SlimContext, work: () => Promise<T>, limit = false): Promise<T> {
  process.env['_TDDUX_INTERNAL_EVAL_PROJECTS_DIR'] = ctx.projectsDir;

  if (limit) {
    process.env['_TDDUX_INTERNAL_EVAL_STUB_ERROR'] = 'limit';
  }

  try {
    return await work();
  } finally {
    delete process.env['_TDDUX_INTERNAL_EVAL_PROJECTS_DIR'];
    delete process.env['_TDDUX_INTERNAL_EVAL_STUB_ERROR'];
  }
}

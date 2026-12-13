// Reads which skill each run of a run set loaded first, from the CLI's own trace copied to raw/trace-with.jsonl. A
// tool_used grader counts calls and has no notion of order, so the split spike's primary metric (the first Skill call
// names the expected owner) is read here instead. Repository-only; nothing here ships with the plugin.
//
//   node tools/evals/first-skill.ts <run set dir> [--allow-stub]
//       prints `planned runs: <n>`, then one line per planned run: arm, model, case, run, state, the model the session
//       started on, the first skill loaded (`none` without a Skill call) and its outcome against the case's owner- or
//       avoid- tag (`pass`, `fail`, or `-` for a case with neither); a run not done shows `-` for all three. A dry-run
//       stub result fails the command unless --allow-stub is passed.
import { readFileSync } from 'node:fs';
import { z } from 'zod';
import { isStubBinary } from './aggregate.ts';
import { evalRepo, evalsRoots } from './cases.ts';
import { traceEvidence } from './grade.ts';
import { readJson } from './guards.ts';
import { isMain } from './is-main.ts';
import { planRuns, readRunSet, resultPath, resultSchema, runFolder, runState } from './run-set.ts';

const skillInputSchema = z.object({ skill: z.string() });

// The skills a trace's Skill calls load, in trace order, as `tddux-red` rather than `tddux:tddux-red`.
export function skillCalls(traceText: string): string[] {
  return traceEvidence(traceText)
    .calls.filter((call) => call.name === 'Skill')
    .flatMap((call) => {
      const parsed = skillInputSchema.safeParse(call.input);

      return parsed.success ? [parsed.data.skill.replace(/^[\w-]+:/, '')] : [];
    });
}

// The run's headline verdict from its case tags: an `owner-<skill>` case passes when that skill came first, an
// `avoid-<skill>` case passes when anything else came first, no Skill call included; `-` when the case has neither.
export function firstOutcome(tags: readonly string[], first: string): 'pass' | 'fail' | '-' {
  const owner = tags.find((tag) => tag.startsWith('owner-'));
  const avoid = tags.find((tag) => tag.startsWith('avoid-'));

  if (owner !== undefined) {
    return first === owner.slice('owner-'.length) ? 'pass' : 'fail';
  }

  if (avoid !== undefined) {
    return first === avoid.slice('avoid-'.length) ? 'fail' : 'pass';
  }

  return '-';
}

export function runLines(runSetDir: string, roots: readonly string[], allowStub: boolean): string[] {
  const plan = planRuns(readRunSet(runSetDir), roots);

  return [
    `planned runs: ${String(plan.length)}`,
    ...plan.map((run) => {
      const state = runState(run.runDir);
      const where = `${run.arm} ${run.model} ${run.recorded.case} run-${String(run.k)} ${state}`;

      if (state !== 'done') {
        return `${where} - - -`;
      }

      const result = readJson(resultPath(run.runDir), resultSchema);

      if (isStubBinary(result.binary) && !allowStub) {
        throw new Error(`${runFolder(run.arm, run.model, run.recorded.case, run.k)} is a dry-run stub result; pass --allow-stub to read it`);
      }

      const first = skillCalls(readFileSync(`${run.runDir}/raw/trace-with.jsonl`, 'utf8'))[0] ?? 'none';

      return `${where} ${result.initModel ?? '-'} ${first} ${firstOutcome(run.caseInfo.tags, first)}`;
    }),
  ];
}

if (isMain(import.meta.main, import.meta.filename)) {
  const [dir, ...flags] = process.argv.slice(2);

  if (dir === undefined || flags.some((flag) => flag !== '--allow-stub')) {
    throw new Error('usage: node tools/evals/first-skill.ts <run set dir> [--allow-stub]');
  }

  for (const line of runLines(dir, evalsRoots(evalRepo(process.env)), flags.includes('--allow-stub'))) {
    console.log(line);
  }
}

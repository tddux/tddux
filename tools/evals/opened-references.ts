// Counts, for each suite and model of a run set, the finished runs whose session opened a shared reference: a Read call
// that took effect on a path ending in references/<file name>, by the session or one of its subagents. It reads slim
// runs from their transcripts in the projects folder and plugin-eval runs from their copied with-skill traces, and
// writes nothing. Repository-only; nothing here ships with the plugin.
//
//   node tools/evals/opened-references.ts <run set dir> <file name>
//
// Prints `<suite> <model>: opened <n> of <runs>` for each pair. A finished run whose transcript or trace is gone is
// named, left out of the count, and makes the exit code 1. The environment is eval.ts's.
import { existsSync, readFileSync } from 'node:fs';

import { z } from 'zod';

import { evalRepo, evalsRoots } from './cases.ts';
import { harnessRoots } from './eval.ts';
import { runEvidence, tookEffect, traceEvidence, type Evidence } from './grade.ts';
import { errorMessage } from './guards.ts';
import { isMain } from './is-main.ts';
import { planRuns, readRunSet, runState, type PlannedRun } from './run-set.ts';
import type { ToolCall } from './trace.ts';

export interface OpenedReport {
  // `<suite> <model>: opened <n> of <runs>`, in the order of the plan.
  readonly lines: readonly string[];
  // `<run folder>: <reason>` for each finished run that no line counts.
  readonly unread: readonly string[];
}

const readInputSchema = z.object({ file_path: z.string() });

function opens(call: ToolCall, fileName: string): boolean {
  const path = readInputSchema.safeParse(call.input).data?.file_path;

  // traceEvidence keeps refused and failed calls, as the CLI counts them.
  return call.name === 'Read' && tookEffect(call) && path?.split(/[\\/]/).slice(-2).join('/') === `references/${fileName}`;
}

function evidenceOf(run: PlannedRun, projectsDir: string): Evidence {
  if (run.suite.backend === 'slim') {
    return runEvidence(run.runDir, projectsDir);
  }

  const trace = `${run.runDir}/raw/trace-with.jsonl`;

  if (!existsSync(trace)) {
    throw new Error(`no copied trace ${trace}`);
  }

  return traceEvidence(readFileSync(trace, 'utf8'));
}

// A run whose transcript or trace is gone is in no count, since it would read as one that did not open the file.
export function openedReferences(plan: readonly PlannedRun[], fileName: string, projectsDir: string): OpenedReport {
  const runs = plan
    .filter((run) => runState(run.runDir) === 'done')
    .map((run) => {
      try {
        const opened = evidenceOf(run, projectsDir).calls.some((call) => opens(call, fileName));

        return { group: `${run.recorded.suite} ${run.model}`, opened };
      } catch (error) {
        return { unread: `${run.runDir}: ${errorMessage(error)}` };
      }
    });
  const groups = Map.groupBy(
    runs.filter((run) => 'group' in run),
    ({ group }) => group,
  );

  return {
    lines: [...groups].map(([group, read]) => `${group}: opened ${String(read.filter(({ opened }) => opened).length)} of ${String(read.length)}`),
    unread: runs.flatMap((run) => ('unread' in run ? [run.unread] : [])),
  };
}

if (isMain(import.meta.main, import.meta.filename)) {
  const [runSetDir, fileName, ...rest] = process.argv.slice(2);

  // A path instead of a file name would match no Read call and print a count of 0.
  if (runSetDir === undefined || fileName === undefined || rest.length > 0 || /[\\/]/.test(fileName)) {
    throw new Error('usage: node tools/evals/opened-references.ts <run set dir> <file name>');
  }

  const repo = evalRepo(process.env);
  const { lines, unread } = openedReferences(planRuns(readRunSet(runSetDir), evalsRoots(repo)), fileName, harnessRoots(process.env, repo).projectsDir);

  lines.forEach((line) => {
    console.log(line);
  });
  unread.forEach((run) => {
    console.error(`not counted: ${run}`);
    process.exitCode = 1;
  });
}

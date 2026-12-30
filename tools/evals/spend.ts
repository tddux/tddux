// What a run set cost, read from every run folder's own usage record. Repository-only; nothing here ships with the
// plugin.
import { existsSync, readdirSync } from 'node:fs';
import { sep } from 'node:path';
import { z } from 'zod';
import { readJson } from './guards.ts';
import { outFiles, slimOutputSchema } from './trace.ts';

export interface ModelSpend {
  readonly model: string;
  readonly runs: number;
  readonly usd: number;
}

// What every run folder below the run set cost, set-aside and refused runs included, read from each run's own usage
// record rather than from result.json, which a refused run never writes.
export interface Spend {
  readonly runs: number;
  readonly usd: number;
  readonly byModel: readonly ModelSpend[];
  // The run folders, below the run set and sorted, whose usage record could not be read; each counts at $0.
  readonly unread: readonly string[];
}

// A run's raw/ folder below the run set, as runFolder lays it out, directly or below a set-aside-<n> folder.
const rawFolderPattern = /^(?:set-aside-[0-9]+\/)?[^/]+\/([^/]+)\/[^/]+\/run-[0-9]+\/raw$/;

const sideCostSchema = z.object({ costUsd: z.number().catch(0), judgeCostUsd: z.number().catch(0) });
const sideCostsSchema = z.array(sideCostSchema).nullish().transform((sides) => sides ?? []);

// The side costs of raw/plugin-eval.json; a cost the CLI wrote as anything but a number reads as 0, as plugin-eval.ts
// reads it, and a file without its cases and arms has no cost to read.
const pluginEvalCostSchema = z.object({
  cases: z.array(z.object({ arms: z.object({ with: sideCostsSchema, without: sideCostsSchema }) })),
});

const startedArgvSchema = z.object({ argv: z.array(z.unknown()) });

// A plugin-eval run that died before the CLI wrote plugin-eval.json still has its copied traces, or a started.json whose
// argv runs `plugin eval`.
function ranPluginEval(rawDir: string): boolean {
  if (readdirSync(rawDir).some((name) => /^trace-.+\.jsonl$/.test(name))) {
    return true;
  }

  try {
    const { argv } = readJson(`${rawDir}/started.json`, startedArgvSchema);

    return argv.some((arg, index) => arg === 'plugin' && argv[index + 1] === 'eval');
  } catch {
    return false;
  }
}

// A plugin-eval run's agent and judge costs over both sides, null when a refused run's file is missing, no JSON or has
// no cases; a slim run's latest session cost over its --out files, as slim.ts records it (a resumed session's total
// covers the parts before it), null when one of them is no JSON, as a killed session can leave it.
function rawCost(rawDir: string): number | null {
  const pluginEvalFile = `${rawDir}/plugin-eval.json`;

  if (existsSync(pluginEvalFile) || ranPluginEval(rawDir)) {
    try {
      return readJson(pluginEvalFile, pluginEvalCostSchema)
        .cases.flatMap(({ arms }) => [...arms.with, ...arms.without])
        .reduce((total, side) => total + side.costUsd + side.judgeCostUsd, 0);
    } catch {
      return null;
    }
  }

  try {
    // A part that records no cost adds nothing.
    return Math.max(0, ...outFiles(rawDir).flatMap((file) => readJson(file, slimOutputSchema).result.total_cost_usd ?? []));
  } catch {
    return null;
  }
}

export function spendOf(runSetDir: string): Spend {
  const costs = readdirSync(runSetDir, { recursive: true, encoding: 'utf8' })
    .map((path) => path.replaceAll(sep, '/'))
    .flatMap((path) => {
      const model = rawFolderPattern.exec(path)?.[1];

      return model === undefined ? [] : [{ model, run: path.slice(0, -'/raw'.length), usd: rawCost(`${runSetDir}/${path}`) }];
    });
  const sum = (some: typeof costs): number => some.reduce((total, { usd }) => total + (usd ?? 0), 0);
  const byModel = [...new Set(costs.map(({ model }) => model))].toSorted().map((model) => {
    const ofModel = costs.filter((cost) => cost.model === model);

    return { model, runs: ofModel.length, usd: sum(ofModel) };
  });
  const unread = costs
    .filter(({ usd }) => usd === null)
    .map(({ run }) => run)
    .toSorted();

  return { runs: costs.length, usd: sum(costs), byModel, unread };
}

// `regrade`: grades recorded slim runs again from their own transcripts with the graders of the current cases tree, at
// no model cost, and writes each regraded run's undo record. A run already at that tree is left as it is and gets no
// record, which RESULTS.md says in words. Repository-only; nothing here ships with the plugin.
import { copyFileSync, existsSync, renameSync, writeFileSync } from 'node:fs';
import { z } from 'zod';
import { changedBeyondGraders, gradeRun, readRecordedGraders, runEvidence } from './grade.ts';
import { errorMessage, parseValue, readJson } from './guards.ts';
import { resultPath, resultSchema, type PlannedRun } from './run-set.ts';
import { casesTree } from './stage.ts';
import { undoRecord, writeUndoRecord, type UndoRecord } from './undos.ts';

export interface RegradeReport {
  readonly regraded: readonly string[];
  readonly current: readonly string[];
}

interface RegradedFiles {
  readonly result: Record<string, unknown>;
  readonly undos: UndoRecord | null;
}

// The run's result.json with the verdicts of the graders at `tree`, every other recorded field as it was, and its undo
// record, or null for a run recorded at `tree`; throws the reason a run cannot be regraded.
function regradedFiles(run: PlannedRun, tree: string, projectsDir: string): RegradedFiles | null {
  const recordedName = `${run.recorded.suite}/${run.recorded.case}`;
  const currentName = `${run.suite.name}/${run.caseInfo.name}`;

  // The recorded name is absent from the current tree, so every comparison below would misread the rename.
  if (recordedName !== currentName) {
    throw new Error(
      `the run was recorded under the case name ${recordedName}, now renamed ${currentName}; a renamed case cannot be compared with the cases tree it ran on`,
    );
  }

  const file = resultPath(run.runDir);

  if (!existsSync(file)) {
    throw new Error('no result.json');
  }

  const recorded = readJson(file, z.record(z.string(), z.unknown()));
  const { backend, casesTree: ranOn } = parseValue(recorded, resultSchema, file);

  if (backend !== 'slim') {
    throw new Error(`a ${backend} run has no slim transcript to grade`);
  }

  if (ranOn === null) {
    throw new Error('the result records no cases tree, so the case it ran cannot be compared with the current one');
  }

  if (ranOn === tree) {
    return null;
  }

  const changed = changedBeyondGraders(run.caseInfo.dir, recordedName, ranOn, tree);

  if (changed.length > 0) {
    throw new Error(`the case changed beyond its graders since the run's cases tree: ${changed.join(', ')}`);
  }

  const graders = readRecordedGraders(run.caseInfo.dir, recordedName, tree);
  const verdicts = gradeRun(graders, runEvidence(run.runDir, projectsDir));

  return {
    result: { ...recorded, casesTree: tree, arms: { with: verdicts, without: null } },
    undos: undoRecord(run.runDir, projectsDir),
  };
}

// The first free result.prev-<n>.json of the run, where a regrade keeps the result.json it replaces.
function keptResultPath(runDir: string): string {
  let number = 1;

  while (existsSync(`${runDir}/result.prev-${String(number)}.json`)) {
    number += 1;
  }

  return `${runDir}/result.prev-${String(number)}.json`;
}

// Every run is graded before any is written, so a refused run leaves the whole call unwritten.
export function regradeRuns(repo: string, projectsDir: string, runs: readonly PlannedRun[]): RegradeReport {
  const tree = casesTree(repo);
  const graded = runs.map((run) => {
    try {
      return { run, files: regradedFiles(run, tree, projectsDir) };
    } catch (error) {
      return { run, refused: errorMessage(error) };
    }
  });
  const refused = graded.flatMap((entry) => ('refused' in entry ? [`${entry.run.runDir}: ${entry.refused}`] : []));

  if (refused.length > 0) {
    throw new Error(`cannot regrade, so nothing was written:\n${refused.join('\n')}`);
  }

  // Stryker disable next-line StringLiteral: no entry is refused here, since any refusal threw above; the check only narrows the type
  const accepted = graded.flatMap((entry) => ('refused' in entry ? [] : [entry]));
  const regraded = accepted.flatMap(({ run, files }) => (files === null ? [] : [{ runDir: run.runDir, ...files }]));

  regraded.forEach(({ runDir, result, undos }) => {
    const file = resultPath(runDir);
    // First, since a run that already holds its new result is skipped by the next regrade.
    writeUndoRecord(runDir, undos);
    copyFileSync(file, keptResultPath(runDir));
    writeFileSync(`${file}.tmp`, `${JSON.stringify(result, null, 2)}\n`);
    renameSync(`${file}.tmp`, file);
  });

  return {
    regraded: regraded.map(({ runDir }) => runDir),
    current: accepted.flatMap(({ run, files }) => (files === null ? [run.runDir] : [])),
  };
}

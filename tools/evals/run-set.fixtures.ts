// The temp root, file writer and planner that run-set.test.ts and names.test.ts build their run sets with.
import { mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { after } from 'node:test';

import { planRuns, readRunSet, type PlannedRun } from './run-set.ts';

export const root = mkdtempSync(join(tmpdir(), 'tddux-evals-run-set-')).replaceAll('\\', '/');

after(() => rmSync(root, { recursive: true, force: true }));

export const zeros = '0'.repeat(40);
export const sonnet = 'claude-sonnet-5-5';
export const opus = 'claude-opus-5-5';

export function put(path: string, text: string): void {
  mkdirSync(join(path, '..'), { recursive: true });
  writeFileSync(path, text);
}

export function plan(repo: string, setDir: string): PlannedRun[] {
  return planRuns(readRunSet(setDir), [`${repo}/evals/tddux`, `${repo}/evals/tddux-apply`]);
}

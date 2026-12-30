import assert from 'node:assert/strict';
import { spawnSync } from 'node:child_process';
import { copyFileSync, cpSync, existsSync, mkdirSync, mkdtempSync, readdirSync, readFileSync, rmSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { dirname, join, resolve } from 'node:path';
import { test } from 'node:test';
import { pathToFileURL } from 'node:url';

import { evasions, stayGreen } from './check-rgr-routing.evasions.ts';
import { askClassEvasions } from './evasions/ask-class-entries.ts';
import { bindingEvasions } from './evasions/binding-entries.ts';
import { citationEvasions } from './evasions/citation-entries.ts';
import { claimEvasions } from './evasions/claim-entries.ts';
import { descriptionEvasions } from './evasions/description-entries.ts';
import { exhaustiveEvasions } from './evasions/exhaustive-entries.ts';
import { handoffEvasions } from './evasions/handoff-entries.ts';
import { modeGateEvasions } from './evasions/mode-gate-entries.ts';
import { proseRegionEvasions } from './evasions/prose-region-entries.ts';
import { runEvasions } from './evasions/run.ts';
import { type Evasion, parseEvasions } from './evasions/shape.ts';
import { skillFolderEvasions } from './evasions/skill-folder-entries.ts';
import { corpus } from './evasions/targets.ts';

const repoRoot = resolve(import.meta.dirname, '..', '..', '..', '..');
const suite = join(import.meta.dirname, 'check-rgr-routing.evasions.ts');

// Every field the suite prints of an entry is written out in the test beside its table
// (evasions/<family>-entries.test.ts), so a change to one fails there and the legs below may read the tables. This list
// fixes the rest: the printing order, and what each entry does to the tracked tree. A text entry's numbers are the
// characters its edit takes out of its file and puts in, a pair per edit, so a rewording of the same length passes. A
// folder entry has its operation and target, whether its source holds a SKILL.md, and whether its target exists.
const effects = [
  ['E1', 506, 0],
  ['E7', 29, 191],
  ['M5', 78, 84],
  ['M14', 55, 58],
  ['M4', 59, 165],
  ['M2', 78, 175],
  ['M2b', 78, 219],
  ['M9', 34, 25],
  ['PIN1', 82, 0],
  ['PIN2', 73, 0],
  ['PIN3', 82, 0],
  ['PIN4', 82, 0],
  ['E2', 183, 119],
  ['M19', 29, 210],
  ['F3', 47, 203],
  ['F4', 85, 208],
  ['F4c', 29, 127],
  ['F4b', 85, 154],
  ['E3', 78, 139],
  ['E4', 54, 93],
  ['E6', 44, 79],
  ['M6', 35, 131],
  ['F5', 39, 311],
  ['F5b', 39, 314],
  ['F5c', 39, 329],
  ['F7', 38, 55],
  ['E5', 49, 82],
  ['M8b', 97, 207],
  ['M8c', 97, 157],
  ['M17', 16, 83],
  ['M17b', 16, 83],
  ['M1', 41, 208],
  ['M18a', 49, 49],
  ['M18b', 71, 73],
  ['F1', 54, 75],
  ['M12', 97, 104],
  ['M7b', 103, 103],
  ['M10', 18, 192],
  ['M10b', 18, 88],
  ['M14b', 68, 71],
  ['F2', 95, 146],
  ['F6', 100, 198],
  ['COV1', 56, 111],
  ['COV2', 67, 65],
  ['COV3', 13, 59],
  ['COL1', 82, 119],
  ['COL2', 82, 105],
  ['M16', 29, 95],
  ['M16b', 29, 123],
  ['M16c', 38, 129],
  ['M16d', 81, 118],
  ['CLS5', 26, 0],
  ['CLS6', 35, 108],
  ['CLS6b', 35, 88],
  ['SEAM1', 44, 66],
  ['SEAM2', 22, 85],
  ['SEAM3', 44, 68],
  ['SEAM4', 44, 65],
  ['TOK1', 22, 76],
  ['TOK2', 22, 69],
  ['CLS7', 13, 88],
  ['EDG1', 83, 85],
  ['EDG2', 21, 58],
  ['EDG3', 64, 105],
  ['EDG4', 54, 51, 64, 113],
  ['EDG5', 58, 64],
  ['M11f', 21, 76],
  ['M11', 35, 38],
  ['M11b', 35, 38],
  ['M11c', 35, 70],
  ['M11d', 35, 78],
  ['M11e', 35, 106],
  ['DIR1', 'copy-skill', 'tddux-blue', true, false],
  ['DIR2', 'rename-skill', 'tddux-tidy', true, false],
];

const header = [
  'rgr-routing EVASION suite -- each recorded evasion applied against the real gate',
  '  entries: 74 (63 caught, 0 OPEN work, 11 unclosable ceilings)',
  '',
  '  baseline gate: exit 0 (verified before any mutation)\n',
];

function ceilingLines(entry: Evasion): string[] {
  return [`  [CEILING ] ${entry.id} (${entry.tracker}) -- gate exit 0 (EVADES, unclosable by construction)`, `             ${entry.ceiling}`];
}

function runSuite(args: readonly string[], env: Readonly<Record<string, string>> = {}) {
  return spawnSync(process.execPath, [suite, ...args], { encoding: 'utf8', env: { ...process.env, ...env } });
}

test('the suite runs the rule-family tables in order, and no stay-green entry', () => {
  assert.deepEqual(
    [evasions, stayGreen],
    [
      [
        ...exhaustiveEvasions,
        ...claimEvasions,
        ...proseRegionEvasions,
        ...descriptionEvasions,
        ...modeGateEvasions,
        ...citationEvasions,
        ...bindingEvasions,
        ...askClassEvasions,
        ...handoffEvasions,
        ...skillFolderEvasions,
      ],
      [],
    ],
  );
});

test('the shipped table has no shape problem and no repeated id', () => {
  const ids = evasions.map((e) => e.id);

  assert.deepEqual([parseEvasions(evasions).problems, ids.filter((id, index) => ids.indexOf(id) !== index)], [[], []]);
});

test('each entry takes out of its tracked file, and puts in, the characters it was written for, or copies or renames the folder it was written for', () => {
  assert.deepEqual(
    evasions.map((entry) => {
      if ('op' in entry) {
        const source = join(repoRoot, ...entry.file.split('/'));

        return [entry.id, entry.op, entry.to, existsSync(join(source, 'SKILL.md')), existsSync(join(dirname(source), entry.to))];
      }

      const counts = entry.edits.flatMap(({ file, find, repl }) => {
        const original = readFileSync(join(repoRoot, ...file.split('/')), 'utf8');
        const removed = original.length - original.replace(find, '').length;

        return [removed, original.replace(find, repl).length - original.length + removed];
      });

      return [entry.id, ...counts];
    }),
    effects,
  );
});

test('--list prints each entry with its id, open record, verdict and what, and refuses an --only that names none', () => {
  const listed = runSuite(['--list']);
  const listRefused = runSuite(['--list', '--only', 'no-such-entry']);
  const runRefused = runSuite(['--only', 'no-such-entry']);
  const refusedLine = 'SUMMARY: EVASIONS RED -- --only no-such-entry names no entry; nothing was run\n';

  assert.deepEqual(
    [listed.status, listed.stdout, listRefused.status, listRefused.stdout, runRefused.status, runRefused.stdout],
    [
      0,
      [
        'rgr-routing evasion suite -- recorded reproductions\n',
        ...evasions.map((entry) => `  ${entry.id.padEnd(5)} ${entry.tracker.padEnd(9)} ${entry.verdict.padEnd(10)}  ${entry.what}`),
        '\n74 entries -- 63 caught, 0 open, 11 ceiling.\n',
      ].join('\n'),
      1,
      refusedLine,
      1,
      refusedLine,
    ],
  );
});

// An import is not a run: importing the entry prints nothing.
test('importing the entry runs nothing and prints nothing', () => {
  const result = spawnSync(process.execPath, ['--input-type=module', '--eval', `await import(${JSON.stringify(pathToFileURL(suite).href)});`], {
    encoding: 'utf8',
    env: { ...process.env },
  });

  assert.deepEqual([result.status, result.stdout, result.stderr], [0, '', '']);
});

test('a gate that never fails turns each caught entry into an EVADED report naming its label, claim and what', (t) => {
  const copyRoot = mkdtempSync(join(tmpdir(), 'rgr-evasions-test-'));
  const corpusParts = corpus.split('/');
  const lines: string[] = [];
  const errors: string[] = [];

  t.after(() => rmSync(copyRoot, { recursive: true, force: true }));
  cpSync(join(repoRoot, 'plugins', 'tddux'), join(copyRoot, 'plugins', 'tddux'), { recursive: true });
  mkdirSync(dirname(join(copyRoot, ...corpusParts)), { recursive: true });
  copyFileSync(join(repoRoot, ...corpusParts), join(copyRoot, ...corpusParts));

  const outcome = runEvasions({
    entries: evasions,
    stayGreen,
    only: null,
    runGate: () => ({ code: 0, out: '' }),
    copyRoot,
    print: (line) => lines.push(line),
    printError: (line) => errors.push(line),
  });

  assert.deepEqual(
    [outcome, lines, errors],
    [
      { exitCode: 1, failures: 63, tally: '0 CAUGHT, 0 OPEN, 11 unclosable CEILING' },
      [
        ...header,
        ...evasions.flatMap((entry) =>
          entry.verdict === 'caught'
            ? [
                `  [EVADED  ] ${entry.id} (${entry.tracker}) -- gate exit 0, expected a FAIL line containing "${entry.expect}"`,
                `             claim defeated: ${entry.claim}`,
                `             ${entry.what}`,
              ]
            : ceilingLines(entry),
        ),
        '',
        '  final gate after all restores: exit 0',
        '',
        'SUMMARY: EVASIONS RED -- 63 problem(s); 0 CAUGHT, 0 OPEN, 11 unclosable CEILING',
      ],
      [],
    ],
  );
});

// The one run of the real gate in this file: about ten seconds, so it stays the last leg.
test('the real suite prints each entry verdict line against the real gate, ends GREEN and leaves no temporary folder', (t) => {
  const temp = mkdtempSync(join(tmpdir(), 'rgr-evasions-cli-test-'));

  t.after(() => rmSync(temp, { recursive: true, force: true }));

  const result = runSuite([], { TMPDIR: temp, TMP: temp, TEMP: temp });

  assert.deepEqual(
    [result.status, result.stdout, result.stderr, readdirSync(temp)],
    [
      0,
      [
        ...header,
        ...evasions.flatMap((entry) => (entry.verdict === 'caught' ? [`  [CAUGHT  ] ${entry.id} (${entry.tracker}) -- ${entry.expect}`] : ceilingLines(entry))),
        '',
        '  final gate after all restores: exit 0',
        '',
        'SUMMARY: EVASIONS GREEN -- 63 CAUGHT, 0 OPEN, 11 unclosable CEILING, 0 unexplained\n',
      ].join('\n'),
      '',
      [],
    ],
  );
});

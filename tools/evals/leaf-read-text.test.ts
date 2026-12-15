import assert from 'node:assert/strict';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

import { muirTestEach } from '@muirjs/madrox-node-test';

import { readGraders, gradeRun } from './grade.ts';
import { countMatches, skillText } from './shipped-text.ts';
import type { ToolCall } from './trace.ts';

const root = new URL('../../', import.meta.url);
const tppOpenStep = /Open\s+(references[/][a-z-]+\.md)\s+with\s+the\s+Read\s+tool/;

// The read steps, one where each kind of request lands (the step lists, "Doing the step", the sweep, the loop audit,
// the report line); each must stay in the shipped text exactly once.
const readSentences: ReadonlyArray<[string, RegExp]> = [
  ['tddux-green', /pick\s+the\s+transformation\s+from\s+the\s+list\s+in\s+references[/]transformations\.md/g],
  ['tddux-green', new RegExp(tppOpenStep.source, 'g')],
  ['tddux-green', /not\s+from\s+memory\s+or\s+from\s+this\s+skill's\s+examples/g],
  ['tddux-green', /references[/]transformations\.md\s+\(the\s+list\s+step\s+4\s+reads\)/g],
  ['tddux-green', /\(the\s+list\s+step\s+4\s+reads\),\s+or\s+the\s+kind's\s+move\s+name\s+from\s+references[/]kinds\.md/g],
  ['tddux-refactor', /pick\s+the\s+refactoring\s+and\s+open\s+its\s+catalog\s+leaf\s+with\s+the\s+Read\s+tool/g],
  ['tddux-refactor', /OPEN\s+the\s+candidate\s+refactoring's\s+leaf\s+with\s+the\s+Read\s+tool/g],
  ['tddux-refactor', /open\s+its\s+catalog\s+leaf\s+with\s+the\s+Read\s+tool\s+before\s+its\s+step-4\s+verdict/g],
  ['tddux-refactor', /open\s+the\s+Replace\s+Loop\s+with\s+Pipeline\s+leaf\s+with\s+the\s+Read\s+tool/g],
  ['tddux-refactor', /catalog\s+leaf\s+you\s+opened\s+with\s+the\s+Read\s+tool\s+in\s+this\s+reply/g],
  ['tddux-refactor', /only\s+after\s+you\s+looked\s+for\s+its\s+leaf/g],
];

muirTestEach(readSentences)('%s keeps the read sentence %s exactly once', (name, pattern) => {
  assert.equal(countMatches(skillText(name), pattern), 1);
});

// tddux-green's Decision procedure section, up to the next `## ` heading.
function decisionProcedure(text: string): string {
  return text.split(/^(?=## )/m).find((part) => part.startsWith('## Decision procedure')) ?? '';
}

// tddux-green reads green-done.md once, at step 4 beside the transformation list, so no Read comes between the last
// test run and the GREEN line.
test('tddux-green opens green-done.md with the Read tool in step 4, beside transformations.md, and nowhere else', () => {
  const text = skillText('tddux-green');
  const step4 = /^4\. [\s\S]*?(?=^5\. )/m.exec(decisionProcedure(text))?.[0] ?? '';
  const greenDoneRead = /open\s+`\$\{CLAUDE_PLUGIN_ROOT\}[/]references[/]green-done\.md`\s+with\s+the\s+Read\s+tool/gi;
  const greenDoneSentence =
    /open\s+`\$\{CLAUDE_PLUGIN_ROOT\}[/]references[/]green-done\.md`\s+with\s+the\s+Read\s+tool\s+once\s+in\s+each\s+reply,\s+and\s+drop\s+a\s+candidate\s+its\s+done\s+checks\s+2\s+to\s+5\s+would\s+fail/g;

  assert.deepEqual(
    [countMatches(step4, new RegExp(tppOpenStep.source, 'g')), countMatches(step4, greenDoneSentence), countMatches(text, greenDoneRead)],
    [1, 1, 1],
  );
});

// The kinds index is read in lower case, so the capital-O transformations sentence stays the leaf the eval graders
// expect.
test('tddux-green opens kinds.md with the Read tool in step 4, between the transformation list and green-done.md, and nowhere else', () => {
  const text = skillText('tddux-green');
  const step4 = (/^4\. [\s\S]*?(?=^5\. )/m.exec(decisionProcedure(text))?.[0] ?? '').replace(/\s+/g, ' ');
  const kindsSentence =
    /In\s+the\s+same\s+step,\s+open\s+references[/]kinds\.md\s+with\s+the\s+Read\s+tool\s+once\s+in\s+each\s+reply:\s+a\s+candidate\s+the\s+list\s+has\s+no\s+transformation\s+for\s+is\s+one\s+kind\s+from\s+that\s+index,\s+never\s+both\s+a\s+transformation\s+and\s+a\s+kind/g;
  const positions = [
    step4.search(tppOpenStep),
    step4.indexOf('open references/kinds.md with the Read tool'),
    step4.indexOf('open `${CLAUDE_PLUGIN_ROOT}/references/green-done.md` with the Read tool'),
  ];

  assert.deepEqual([countMatches(step4, kindsSentence), countMatches(text, /open\s+references[/]kinds\.md\s+with\s+the\s+Read\s+tool/gi)], [1, 1]);
  assert.ok(positions.every((position) => position >= 0), `positions ${positions.join(', ')}`);
  assert.deepEqual(positions, [...positions].sort((a, b) => a - b));
});

test('tddux-green step 8 reads no file between the last run and the GREEN line', () => {
  const step8 = /^8\. [\s\S]*/m.exec(decisionProcedure(skillText('tddux-green')))?.[0] ?? '';

  assert.equal(
    countMatches(step8, /Read\s+no\s+file\s+between\s+the\s+last\s+run\s+and\s+the\s+GREEN\s+line:\s+green-done\.md\s+is\s+already\s+open\s+from\s+step\s+4/g),
    1,
  );
});

// A revert guard: the retired example text that handed measured eval cases their answers. It does not catch a new
// example that does the same.
const absentText: ReadonlyArray<[string, RegExp]> = [
  ['tddux-green', /conjured/gi],
  ['tddux-green', /literal\s+1\s+with\s+the\s+parameter\s+n/g],
  ['tddux-green', /GREEN:\s+6\s+\(unconditional\s+->\s+if\)/g],
  ['tddux-green', /GREEN:\s+4\s+\(constant\s+->\s+scalar\)/g],
  ['tddux-green', /GREEN:\s+unconditional\s+->\s+if\b/g],
  ['tddux-green', /GREEN:\s+constant\s+->\s+scalar\b/g],
  ['tddux-green', /trims?\s+the/g],
];

muirTestEach(absentText)('%s carries no %s', (name, pattern) => {
  assert.equal(countMatches(skillText(name), pattern), 0);
});

// The leaf tddux-green's step 4 tells the model to open, as the skill text names it.
const tppLeaf = (): string => {
  const found = tppOpenStep.exec(skillText('tddux-green'))?.[1];

  if (found === undefined) {
    throw new Error('tddux-green names no leaf to open with the Read tool');
  }

  return found;
};

const extractFunctionLeaf = (): string => 'references/refactorings-catalog/extract-function.md';

const leafCases: ReadonlyArray<[string, string, () => string]> = [
  ['evals/tddux-apply/apply-tddux-green/apply-tddux-green-conjured', 'tddux-green', tppLeaf],
  ['evals/tddux-apply/apply-tddux-green-invoke/apply-tddux-green-invoke-conjured', 'tddux-green', tppLeaf],
  ['evals/tddux/doing-tddux-green/doing-tddux-green-01', 'tddux-green', tppLeaf],
  ['evals/tddux/doing-tddux-green-invoke/doing-tddux-green-invoke-01', 'tddux-green', tppLeaf],
  ['evals/tddux-apply/apply-tddux-refactor/apply-tddux-refactor-gr4', 'tddux-refactor', extractFunctionLeaf],
  ['evals/tddux-apply/apply-tddux-refactor-invoke/apply-tddux-refactor-invoke-gr4', 'tddux-refactor', extractFunctionLeaf],
  ['evals/tddux/doing-tddux-refactor/doing-tddux-refactor-00', 'tddux-refactor', extractFunctionLeaf],
  ['evals/tddux/doing-tddux-refactor-invoke/doing-tddux-refactor-invoke-00', 'tddux-refactor', extractFunctionLeaf],
];

const call = (name: string, input: unknown): ToolCall => ({ id: 'call-1', name, input, isError: false, denied: false, exitCode: null });

muirTestEach(leafCases)('%s leaf-read passes a Read of the %s leaf and fails a wrong file, a Grep or no calls', (caseDir, name, leaf) => {
  const grader = readGraders(fileURLToPath(new URL(caseDir, root))).filter((def) => def.name === 'leaf-read');
  const slashPath = `/stage/tddux/skills/${name}/${leaf()}`;
  const path = `C:${slashPath.replaceAll('/', '\\')}`;
  const passed = (calls: readonly ToolCall[]): boolean | undefined => gradeRun(grader, { calls, lastMessage: '' })[0]?.passed;

  assert.equal(grader.length, 1);
  assert.equal(passed([call('Read', { file_path: path })]), true);
  assert.equal(passed([call('Read', { file_path: slashPath })]), true);
  assert.equal(passed([call('Read', { file_path: `C:\\stage\\tddux\\skills\\${name}\\SKILL.md` })]), false);
  assert.equal(passed([call('Read', { file_path: `C:\\stage\\tddux\\skills\\${name}\\references\\not-the-leaf.md` })]), false);
  assert.equal(passed([call('Grep', { pattern: 'x', path })]), false);
  assert.equal(passed([]), false);
});

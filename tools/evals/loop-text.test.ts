import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { test } from 'node:test';
import { fileURLToPath } from 'node:url';

import { muirTestEach } from '@muirjs/madrox-node-test';

import { readGraders, gradeRun } from './grade.ts';
import { assertInOrder, countMatches, fold, pluginRoot, skillText, steps } from './shipped-text.ts';

const root = new URL('../../', import.meta.url);

// Loop, hand-off and done-step sentences: each must stay in the shipped text exactly once. The done step: tddux-green
// runs green-done.md's done checks before every GREEN line and stops as that reference says when one fails.
const loopSentences: ReadonlyArray<[string, RegExp]> = [
  ['tddux-red', /before\s+the\s+next\s+step's\s+first\s+tool\s+call/g],
  ['tddux-red', /no\s+Skill\s+call\s+comes\s+between/g],
  ['tddux-red', /every\s+report\s+line\s+the\s+loop\s+wrote/g],
  ['tddux-red', /\(when\s+the\s+tests\s+did\s+not\s+run,\s+as\s+soon\s+as\s+its\s+edit\s+is\s+made\)/g],
  ['tddux-red', /A\s+test\s+that\s+did\s+not\s+run\s+gets\s+no\s+PIN\s+line:/g],
  ['tddux-refactor', /A\s+pinning\s+test\s+that\s+did\s+not\s+run\s+gets\s+no\s+PIN\s+line;/g],
  [
    'tddux-red',
    /When\s+a\s+test\s+brought\s+back\s+did\s+not\s+run,\s+write\s+no\s+line\s+for\s+it\s+and\s+stop,\s+naming\s+the\s+test\s+and\s+whether\s+its\s+skip\s+is\s+still\s+in\s+place\./g,
  ],
  ['tddux-green', /when\s+the\s+edits\s+to\s+reverse\s+are\s+no\s+longer\s+in\s+the\s+conversation\s+\(run-rules\.md\s+says\s+what\s+to\s+name\);/g],
  ['tddux-refactor', /when\s+the\s+edits\s+to\s+reverse\s+are\s+no\s+longer\s+in\s+the\s+conversation\s+\(run-rules\.md\s+says\s+what\s+to\s+name\);/g],
  ['tddux-red', /a\s+GREEN\s+line\s+that\s+a\s+later\s+step\s+undid\s+is\s+left\s+out\s+of\s+the\s+list,\s+and\s+the\s+stop\s+sentence\s+names\s+it/g],
  ['tddux-red', /The\s+done\s+checks\s+and\s+the\s+GREEN\s+line\s+tddux-green\s+ends\s+its\s+step\s+with,\s+its\s+move\s+and\s+its\s+count/g],
  ['tddux-red', /no\s+hard-coded\s+result\s+still\s+standing/g],
  ['tddux-red', /its\s+move\s+and\s+its\s+count,\s+and\s+what\s+a\s+hard-coded\s+result\s+is/g],
  [
    'tddux-red',
    /no\s+hard-coded\s+result\s+still\s+standing:\s+a\s+constant\s+that\s+a\s+further\s+example\s+of\s+the\s+requested\s+behavior\s+would\s+get\s+wrong\s+\(the\s+No\s+memorizing\s+table\s+check\s+in\s+green-done\.md/g,
  ],
  [
    'tddux-red',
    /the\s+test\s+list's\s+order\s+stands;\s+before\s+the\s+loop\s+reports\s+its\s+goal\s+met\s+with\s+one\s+still\s+standing,\s+the\s+next\s+test\s+is\s+a\s+further\s+example\s+that\s+drives\s+it\s+out/g,
  ],
  ['tddux-red', /A\s+constant\s+the\s+request\s+itself\s+gives,\s+such\s+as\s+a\s+base\s+case\s+or\s+a\s+behavior\s+that\s+is\s+constant,\s+is\s+not\s+one/g],
  ['tddux-green', /write\s+the\s+GREEN\s+line\s+as\s+soon\s+as\s+the\s+runs\s+after\s+the\s+change,\s+the\s+project's\s+checks\s+and\s+the\s+done\s+checks\s+pass/g],
  [
    'tddux-green',
    /\(when\s+the\s+tests\s+did\s+not\s+run,\s+as\s+soon\s+as\s+the\s+change\s+is\s+made\s+and\s+every\s+check\s+that\s+can\s+run\s+passes\)/g,
  ],
  ['tddux-green', /load\s+the\s+tddux-refactor\s+skill[^.]*Skill\s+tool/g],
  ['tddux-green', /Before\s+every\s+GREEN\s+line,\s+run\s+its\s+done\s+checks/g],
  ['tddux-green', /when\s+one\s+fails,\s+stop\s+as\s+that\s+reference\s+says/g],
  ['tddux-green', /except\s+that\s+check\s+5\s+failing\s+on\s+an\s+edit\s+a\s+preparation\s+would\s+make\s+takes\s+the\s+not-open\s+route/g],
  ['tddux-green', /when\s+a\s+done\s+check\s+fails\s+\(step\s+8\),\s+other\s+than\s+check\s+5\s+on\s+an\s+edit\s+a\s+preparation\s+would\s+make;/g],
  ['tddux-refactor', /before\s+going\s+back\s+to\s+tddux-red/g],
  ['tddux-refactor', /tddux-red's\s+loop\s+paragraph/g],
  ['tddux-refactor', /tddux-green's\s+GREEN\s+line\s+no\s+longer\s+holds/g],
  ['tddux-coach', /when\s+that\s+ask\s+is\s+a\s+step,\s+load\s+the\s+skill\s+that\s+does\s+it/g],
  ['tddux-coach', /When\s+the\s+primary\s+ask\s+is\s+an\s+explanation[^.]*explain\s+first,\s+then\s+name\s+that\s+step/g],
];

muirTestEach(loopSentences)('%s keeps the loop sentence %s exactly once', (name, pattern) => {
  assert.equal(countMatches(skillText(name), pattern), 1);
});

// The coach classifies a change kind beside transformations and refactorings, its walk-through presents a green pick
// as a transformation or a kind and says what to present when the green step changes nothing, it counts as tddux-red's
// loop, and its green list points to the kinds index and the done checks.
const coachKindSentences: ReadonlyArray<[string, RegExp]> = [
  [
    'classify',
    /A\s+change\s+kind\s+also\s+changes\s+behavior,\s+but\s+the\s+transformation\s+list\s+has\s+no\s+transformation\s+for\s+the\s+change\s+as\s+a\s+whole/g,
  ],
  [
    'precedence',
    /When\s+a\s+transformation\s+and\s+a\s+change\s+kind\s+both\s+pass,\s+step\s+4\s+of\s+the\s+green\s+step's\s+decision\s+procedure\s+\(`\$\{CLAUDE_PLUGIN_ROOT\}\/skills\/tddux-green\/SKILL\.md`\)\s+decides\s+which\s+one\s+is\s+taken/g,
  ],
  [
    'walk-through',
    /for\s+green,\s+the\s+named\s+move,\s+a\s+transformation\s+or\s+a\s+change\s+kind,\s+and\s+the\s+smallest\s+change\s+that\s+makes\s+the\s+test\s+pass,\s+or,\s+when\s+the\s+green\s+step's\s+procedure\s+ends\s+without\s+a\s+change,\s+the\s+reason\s+and\s+what\s+comes\s+next;/g,
  ],
  [
    'inside route',
    /Where\s+a\s+procedure\s+depends\s+on\s+whether\s+the\s+test\s+is\s+inside\s+tddux-red's\s+loop,\s+take\s+the\s+inside\s+route:\s+when\s+the\s+green\s+step\s+hands\s+back\s+to\s+tddux-red,\s+tddux-red's\s+procedure\s+says\s+what\s+comes\s+next\./g,
  ],
];

muirTestEach(coachKindSentences)('tddux-coach keeps its %s sentence on change kinds exactly once', (_, pattern) => {
  assert.equal(countMatches(skillText('tddux-coach'), pattern), 1);
});

test('tddux-coach points to kinds.md and green-done.md in its green list', () => {
  const coachText = skillText('tddux-coach');
  const kindsPath = /\$\{CLAUDE_PLUGIN_ROOT\}\/skills\/tddux-green\/references\/kinds\.md/g;
  const greenDonePath = /\$\{CLAUDE_PLUGIN_ROOT\}\/references\/green-done\.md/g;

  assert.deepEqual([countMatches(coachText, kindsPath), countMatches(coachText, greenDonePath)], [1, 1]);
  assertInOrder(coachText, [
    'Green step, making a failing test pass:',
    kindsPath,
    greenDonePath,
    'Refactor step, improving structure without changing behavior:',
  ]);
});

// The wider runs after the module runs: the importer run, then the fast suite when it is cheap.
const widerRunSentences: ReadonlyArray<[string, RegExp]> = [
  ['tddux-green', /When\s+every\s+test\s+in\s+those\s+module\s+runs\s+passes,\s+widen\s+the\s+run/g],
  ['tddux-green', /First\s+the\s+importer\s+run:\s+search\s+the\s+test\s+files\s+for\s+an\s+import\s+of\s+each\s+production\s+module\s+the\s+change\s+edited/g],
  [
    'tddux-green',
    /run\s+together\s+every\s+test\s+file\s+that\s+imports\s+one,\s+leaving\s+out\s+those\s+among\s+the\s+module\s+runs\s+and\s+those\s+the\s+project\s+itself\s+keeps\s+apart\s+as\s+slow,\s+as\s+one\s+plain\s+command\s+with\s+the\s+project's\s+own\s+runner,\s+taking\s+only\s+the\s+files\s+its\s+config\s+covers,\s+so\s+a\s+package\s+with\s+its\s+own\s+runner\s+config\s+is\s+left\s+to\s+that\s+package's\s+suite,\s+and\s+one\s+sentence\s+before\s+the\s+GREEN\s+line\s+names\s+those\s+files;/g,
  ],
  ['tddux-green', /when\s+there\s+is\s+no\s+such\s+file,\s+there\s+is\s+no\s+importer\s+run/g],
  ['tddux-green', /When\s+the\s+importer\s+run\s+passes,\s+or\s+there\s+is\s+none,\s+run\s+the\s+fast\s+suite\s+when\s+it\s+is\s+cheap/g],
  // The slow-test exclusion.
  [
    'tddux-green',
    /The\s+fast\s+suite\s+is\s+the\s+project's\s+test\s+command\s+without\s+the\s+tests\s+the\s+project\s+itself\s+keeps\s+apart\s+as\s+slow,\s+in\s+a\s+separate\s+script,\s+config\s+or\s+tag\s+for\s+end-to-end,\s+integration\s+or\s+database\s+tests,\s+or\s+that\s+whole\s+test\s+command\s+when\s+it\s+keeps\s+none\s+apart/g,
  ],
  ['tddux-green', /The\s+importer\s+run\s+reaches\s+test\s+files\s+in\s+other\s+packages\s+too/g],
  // The one-minute line.
  ['tddux-green', /It\s+is\s+cheap\s+unless\s+its\s+last\s+run\s+in\s+this\s+reply\s+took\s+one\s+minute\s+or\s+more\s+by\s+the\s+runner's\s+own\s+duration\s+line/g],
  // A fast suite that was red in this step is never skipped; with no duration line, the step times the run itself.
  [
    'tddux-green',
    /so\s+its\s+first\s+run\s+in\s+a\s+reply\s+always\s+happens\.\s+A\s+fast\s+suite\s+with\s+a\s+red\s+run\s+in\s+this\s+step\s+is\s+never\s+skipped:\s+after\s+a\s+fix\s+in\s+place\s+or\s+the\s+next\s+candidate,\s+it\s+runs\s+again\s+whatever\s+its\s+last\s+run\s+took\.\s+When\s+the\s+runner\s+prints\s+no\s+duration\s+line,\s+measure\s+the\s+run\s+yourself:\s+one\s+plain\s+command\s+that\s+prints\s+the\s+time\s+right\s+before\s+the\s+fast\s+suite\s+and\s+one\s+right\s+after\s+it\s+\(`date\s+\+%s`\s+in\s+Bash,\s+`Get-Date`\s+in\s+PowerShell\),\s+the\s+difference\s+being\s+its\s+duration/g,
  ],
  [
    'tddux-green',
    /Run\s+the\s+time\s+command,\s+the\s+fast\s+suite\s+and\s+the\s+second\s+time\s+command\s+as\s+three\s+separate\s+commands,\s+one\s+right\s+after\s+another,\s+with\s+no\s+other\s+command\s+between\s+them/g,
  ],
  // The skip sentence.
  ['tddux-green', /When\s+it\s+is\s+not\s+cheap,\s+skip\s+it\s+and\s+say\s+so\s+in\s+one\s+sentence\s+before\s+the\s+GREEN\s+line/g],
  ['tddux-green', /The\s+change\s+passes\s+when\s+every\s+test\s+in\s+these\s+runs\s+passes/g],
  // A wider-run failure inside the undo paragraph.
  [
    'tddux-green',
    /The\s+importer\s+run\s+and\s+the\s+fast\s+suite\s+have\s+no\s+run\s+before\s+the\s+change:\s+when\s+a\s+test\s+in\s+either\s+fails\s+after\s+the\s+change,\s+undo\s+the\s+change\s+and\s+run\s+the\s+same\s+command\s+again/g,
  ],
  [
    'tddux-green',
    /Still\s+red,\s+compare\s+the\s+code\s+with\s+your\s+edits,\s+reverse\s+any\s+that\s+remain,\s+and\s+run\s+it\s+again;\s+still\s+red,\s+it\s+was\s+red\s+before\s+this\s+step:\s+stop\s+as\s+the\s+paragraph\s+on\s+tests\s+that\s+were\s+already\s+red\s+says/g,
  ],
  [
    'tddux-green',
    /Green,\s+the\s+change\s+broke\s+it\s+and\s+is\s+already\s+undone:\s+go\s+on\s+as\s+the\s+next\s+sentences\s+say,\s+with\s+no\s+second\s+undo\s+\(after\s+the\s+second\s+candidate,\s+that\s+means\s+stop\)\./g,
  ],
];

muirTestEach(widerRunSentences)('%s keeps the wider-run sentence %s exactly once', (name, pattern) => {
  assert.equal(countMatches(skillText(name), pattern), 1);
});

// The project's own type check, formatter and lint after the test runs.
const projectCheckSentences: ReadonlyArray<[string, RegExp]> = [
  // The project's own checks share the test command's sources, and run in a fixed order.
  [
    'tddux-green',
    /When\s+the\s+change\s+passes,\s+or\s+when\s+there\s+is\s+a\s+shell\s+but\s+the\s+tests\s+did\s+not\s+run,\s+run\s+the\s+project's\s+own\s+type\s+check,\s+formatter\s+and\s+lint,\s+in\s+that\s+order,\s+so\s+lint\s+reads\s+the\s+formatted\s+lines,\s+each\s+found\s+where\s+the\s+test\s+command\s+is\s+found\s+\(run-rules\.md\s+says\s+where\),\s+or\s+in\s+the\s+tool's\s+own\s+config\s+file/g,
  ],
  // A named script or target picks the tool; the installed binary runs on the edited production files only.
  ['tddux-green', /The\s+script,\s+target\s+or\s+config\s+only\s+tells\s+which\s+tool\s+and\s+settings\s+the\s+project\s+uses/g],
  [
    'tddux-green',
    /Run\s+lint\s+and\s+the\s+formatter\s+as\s+that\s+tool's\s+installed\s+binary\s+\(`node_modules\/\.bin`,\s+`npm\s+exec\s+--no\s+--\s+<tool>`,\s+the\s+venv\s+or\s+the\s+toolchain,\s+never\s+a\s+form\s+that\s+can\s+download\s+it\),\s+with\s+the\s+production\s+files\s+the\s+change\s+edited\s+as\s+its\s+only\s+paths,\s+and\s+never\s+on\s+a\s+test\s+file/g,
  ],
  [
    'tddux-green',
    /run\s+the\s+type\s+check\s+as\s+the\s+project\s+defines\s+it,\s+in\s+a\s+mode\s+that\s+writes\s+no\s+files,\s+such\s+as\s+`tsc\s+--noEmit`,\s+and\s+read\s+its\s+findings\s+in\s+those\s+production\s+files\s+and\s+each\s+new\s+finding\s+in\s+any\s+other\s+file;\s+a\s+type\s+check\s+that\s+cannot\s+run\s+without\s+writing\s+files\s+is\s+not\s+run,\s+and\s+one\s+sentence\s+before\s+the\s+GREEN\s+line\s+names\s+it\./g,
  ],
  // Each check keeps the project's own rules; lint only reads, and only the formatter writes.
  ['tddux-green', /Run\s+each\s+check\s+with\s+the\s+project's\s+own\s+config\s+and\s+no\s+option\s+that\s+turns\s+a\s+rule\s+or\s+check\s+off\./g],
  [
    'tddux-green',
    /Lint\s+runs\s+read-only,\s+never\s+in\s+its\s+fix\s+or\s+write\s+mode,\s+and\s+its\s+findings\s+are\s+fixed\s+by\s+hand\s+in\s+the\s+round\s+of\s+fixes\s+below;\s+only\s+the\s+formatter\s+runs\s+in\s+a\s+write\s+mode,\s+as\s+its\s+paragraph\s+below\s+says\./g,
  ],
  [
    'tddux-green',
    /When\s+the\s+project's\s+formatter\s+is\s+its\s+lint\s+tool's\s+fix\s+mode,\s+there\s+is\s+no\s+formatter\s+step:\s+lint\s+runs\s+read-only\s+and\s+its\s+formatting\s+findings\s+are\s+fixed\s+by\s+hand\s+like\s+any\s+other\./g,
  ],
  [
    'tddux-green',
    /Never\s+run\s+a\s+script\s+or\s+target\s+that\s+formats\s+or\s+fixes\s+the\s+whole\s+project,\s+or\s+a\s+write\s+or\s+fix\s+mode\s+on\s+any\s+other\s+file;\s+a\s+read-only\s+check\s+that\s+cannot\s+be\s+narrowed\s+to\s+those\s+files,\s+lint\s+included,\s+runs\s+as\s+named,\s+and\s+only\s+its\s+findings\s+in\s+those\s+files\s+are\s+read/g,
  ],
  // A check never fetches its tool, not even through the project's build wrapper.
  ['tddux-green', /A\s+check\s+whose\s+tool\s+only\s+a\s+build\s+tool\s+or\s+wrapper\s+provides,\s+such\s+as\s+a\s+`\.\/gradlew`\s+or\s+`\.\/mvnw`\s+plugin\s+task\s+or\s+a\s+tool\s+`uv\s+run`\s+would\s+sync\s+that\s+the\s+venv\s+does\s+not\s+already\s+hold,\s+is\s+not\s+run,\s+and\s+the\s+same\s+sentence\s+before\s+the\s+GREEN\s+line\s+names\s+it\./g],
  // The type check runs before the change, and lint before each production file's first edit.
  ['tddux-green', /then\s+the\s+type\s+check\s+as\s+the\s+checks\s+paragraph\s+below\s+says,\s+keeping\s+every\s+finding\s+it\s+reports\s+in\s+any\s+file,\s+so\s+a\s+finding\s+already\s+there\s+is\s+seen\s+too;\s+before\s+the\s+first\s+edit\s+to\s+each\s+production\s+file,\s+lint\s+that\s+file\s+once\s+as\s+the\s+checks\s+paragraph\s+says\s+\(a\s+lint\s+that\s+cannot\s+be\s+narrowed\s+runs\s+once,\s+before\s+the\s+first\s+edit\);/g],
  // A finding on the change's own lines counts, and so does one in a production file the run before lacked.
  ['tddux-green', /A\s+finding\s+counts\s+against\s+the\s+change\s+only\s+when\s+it\s+is\s+on\s+a\s+line\s+the\s+change\s+added\s+or\s+changed,\s+or\s+is\s+in\s+a\s+production\s+file\s+and\s+the\s+check's\s+run\s+before\s+the\s+change\s+did\s+not\s+have\s+it;/g],
  ['tddux-green', /Match\s+a\s+finding\s+to\s+the\s+run\s+before\s+by\s+its\s+file,\s+its\s+rule\s+or\s+message\s+and\s+the\s+code\s+it\s+points\s+at,\s+not\s+its\s+line\s+number,\s+so\s+a\s+finding\s+the\s+change\s+only\s+moved\s+is\s+the\s+same\s+finding\./g],
  ['tddux-green', /When\s+the\s+type\s+check,\s+or\s+lint\s+on\s+a\s+file\s+that\s+existed\s+before\s+the\s+change,\s+had\s+no\s+run\s+before\s+the\s+change,\s+only\s+its\s+findings\s+on\s+the\s+change's\s+lines\s+count,\s+and\s+one\s+sentence\s+before\s+the\s+GREEN\s+line\s+says\s+so\./g],
  ['tddux-green', /A\s+new\s+finding\s+in\s+test\s+code\s+\(done\s+check\s+2\s+says\s+what\s+test\s+code\s+is\)\s+is\s+never\s+fixed:\s+it\s+fails\s+the\s+step\s+as\s+below\./g],
  ['tddux-green', /A\s+finding\s+the\s+type\s+check's\s+run\s+before\s+the\s+change\s+already\s+has\s+does\s+not\s+contradict\s+step\s+2's\s+assumption\s+that\s+the\s+code\s+compiles:\s+it\s+is\s+not\s+the\s+change's,\s+and\s+one\s+in\s+the\s+new\s+test's\s+own\s+code\s+is\s+the\s+red\s+test's\./g],
  ['tddux-green', /any\s+other\s+finding\s+is\s+not\s+the\s+change's,\s+whichever\s+check\s+reports\s+it/g],
  // One round of fixes, then the tests and the checks that ran again.
  [
    'tddux-green',
    /Fix\s+the\s+change's\s+findings\s+in\s+one\s+round,\s+editing\s+or\s+adding\s+only\s+lines\s+of\s+the\s+change\s+and,\s+for\s+a\s+finding\s+outside\s+them,\s+only\s+the\s+production\s+lines\s+it\s+names,\s+keeping\s+the\s+behavior\s+those\s+lines\s+had;\s+lines\s+the\s+round\s+edits\s+become\s+lines\s+of\s+the\s+change\s+for\s+the\s+checks,\s+the\s+test\s+runs,\s+the\s+undo\s+and\s+the\s+done\s+checks\.\s+Then\s+run\s+the\s+test\s+runs\s+and\s+the\s+checks\s+above\s+again,\s+in\s+the\s+same\s+order/g,
  ],
  ['tddux-green', /That\s+fix\s+must\s+pass\s+the\s+No\s+silencing\s+check\s+in\s+green-done\.md\./g],
  [
    'tddux-green',
    /A\s+finding\s+that\s+counts\s+against\s+the\s+change\s+after\s+that\s+round,\s+a\s+new\s+one\s+the\s+round\s+added,\s+a\s+new\s+finding\s+in\s+test\s+code,\s+a\s+test\s+the\s+round\s+turned\s+red,\s+or\s+a\s+test\s+red\s+after\s+the\s+formatter's\s+change\s+fails\s+the\s+step:\s+undo\s+the\s+change,\s+the\s+fixes\s+and\s+the\s+formatter's\s+edits\s+as\s+the\s+undo\s+paragraph\s+says,\s+try\s+no\s+other\s+candidate,\s+write\s+no\s+GREEN\s+line,\s+and\s+stop,\s+naming\s+the\s+check\s+or\s+formatter,\s+the\s+finding\s+or\s+test,\s+and\s+its\s+file\s+and\s+line/g,
  ],
  // The formatter's changes: which may stay is done check 5's rule; the procedure shows or reverses the rest.
  ['tddux-green', /Keep\s+only\s+the\s+formatter\s+changes\s+the\s+No\s+refactoring\s+check\s+in\s+green-done\.md\s+allows/g],
  [
    'tddux-green',
    /When\s+the\s+formatter\s+has\s+a\s+diff\s+mode\s+that\s+shows\s+lines,\s+such\s+as\s+`gofmt\s+-d`,\s+`black\s+--diff`\s+or\s+`rustfmt\s+--check`,\s+run\s+that\s+and\s+make\s+only\s+the\s+changes\s+it\s+shows\s+on\s+the\s+change's\s+lines/g,
  ],
  [
    'tddux-green',
    /Otherwise\s+read\s+each\s+production\s+file\s+the\s+change\s+edited,\s+run\s+the\s+formatter's\s+write\s+mode\s+on\s+those\s+files,\s+then\s+compare\s+each\s+with\s+the\s+copy\s+you\s+read\s+and\s+reverse\s+every\s+change\s+it\s+made\s+to\s+another\s+line/g,
  ],
  ['tddux-green', /When\s+the\s+formatter\s+changed\s+a\s+line,\s+or\s+you\s+made\s+a\s+change\s+its\s+diff\s+mode\s+or\s+print\s+mode\s+showed,\s+run\s+the\s+test\s+runs\s+above\s+again,\s+then\s+lint\./g],
  // A check nothing names is silent; a named one whose tool is missing gets one sentence.
  ['tddux-green', /A\s+check\s+the\s+project\s+names\s+nowhere\s+is\s+not\s+run\s+and\s+not\s+mentioned/g],
  [
    'tddux-green',
    /A\s+check\s+whose\s+tool\s+is\s+not\s+already\s+in\s+the\s+project\s+or\s+its\s+language's\s+toolchain\s+is\s+not\s+run\s+either,\s+and\s+one\s+sentence\s+before\s+the\s+GREEN\s+line\s+names\s+that\s+check\s+and\s+where\s+the\s+project\s+names\s+it/g,
  ],
  ['tddux-green', /Nothing\s+is\s+installed\s+to\s+run\s+a\s+check,\s+and\s+with\s+no\s+shell\s+tool,\s+none\s+of\s+these\s+checks\s+runs/g],
  // The stop list names this stop and what its sentence names.
  [
    'tddux-green',
    /when\s+a\s+finding\s+of\s+the\s+type\s+check,\s+formatter\s+or\s+lint\s+that\s+counts\s+against\s+the\s+change\s+is\s+still\s+there\s+after\s+one\s+round\s+of\s+fixes,\s+the\s+type\s+check\s+has\s+a\s+new\s+finding\s+in\s+test\s+code,\s+that\s+round\s+added\s+a\s+finding\s+or\s+turned\s+a\s+test\s+red,\s+or\s+a\s+test\s+is\s+red\s+after\s+the\s+formatter's\s+change\s+\(name\s+the\s+check\s+or\s+formatter,\s+the\s+finding\s+or\s+test,\s+and\s+its\s+file\s+and\s+line\);/g,
  ],
  ['tddux-green', /8\.\s+Apply\s+the\s+change,\s+run\s+the\s+tests\s+and\s+then\s+the\s+type\s+check,\s+formatter\s+and\s+lint\s+as\s+"Doing\s+the\s+step"\s+says/g],
];

muirTestEach(projectCheckSentences)('%s keeps the project-check sentence %s exactly once', (name, pattern) => {
  assert.equal(countMatches(skillText(name), pattern), 1);
});

// Where the test command is found, which command wins, and the form it is taken in: run-rules.md, which each doing skill
// opens before its first run.
const testCommandSentences: readonly RegExp[] = [
  /The\s+project\s+names\s+its\s+commands\s+in\s+a\s+package\s+script\s+or\s+Makefile\s+target,\s+a\s+target\s+an\s+Nx\s+workspace\s+gives\s+the\s+project\s+in\s+project\.json\s+or\s+nx\.json,\s+the\s+runner's\s+own\s+config,\s+its\s+CLAUDE\.md,\s+AGENTS\.md,\s+README\.md,\s+CONTRIBUTING\.md\s+or\s+`\.claude\/rules`\s+files,\s+a\s+file\s+one\s+of\s+those\s+names\s+for\s+tests\s+or\s+checks,\s+or\s+the\s+project's\s+own\s+skills\./g,
  /A\s+command\s+from\s+the\s+project's\s+CLAUDE\.md,\s+AGENTS\.md,\s+`\.claude\/rules`\s+files\s+or\s+skills,\s+or\s+a\s+file\s+one\s+of\s+them\s+names,\s+wins\s+over\s+one\s+from\s+its\s+README\.md\s+or\s+CONTRIBUTING\.md\s+or\s+a\s+file\s+one\s+of\s+those\s+names,\s+and\s+both\s+win\s+over\s+one\s+built\s+from\s+a\s+script,\s+target\s+or\s+config\./g,
  /Take\s+the\s+command\s+with\s+the\s+runner,\s+script,\s+target\s+and\s+options\s+the\s+project\s+gives,\s+as\s+one\s+command\s+that\s+runs\s+the\s+tests\s+or\s+a\s+check,\s+with\s+no\s+install,\s+download\s+or\s+chained\s+command\s+and\s+no\s+form\s+that\s+can\s+download\s+a\s+tool\s+\(such\s+as\s+`npx`\s+without\s+`--no`\s+or\s+`--no-install`,\s+`pnpm\s+dlx`\s+or\s+`uvx`\):\s+drop\s+a\s+pipe,\s+redirect\s+or\s+filter,\s+and\s+turn\s+a\s+`cd`\s+into\s+the\s+folder's\s+own\s+script\s+or\s+the\s+runner's\s+own\s+path\s+option;\s+a\s+line\s+that\s+holds\s+more\s+than\s+that\s+is\s+not\s+the\s+project's\s+command\./g,
  /A\s+script\s+or\s+target\s+whose\s+body\s+installs\s+anything\s+or\s+holds\s+a\s+form\s+that\s+can\s+download\s+a\s+tool,\s+such\s+as\s+`pnpm\s+dlx`,\s+`yarn\s+dlx`,\s+`bunx`\s+or\s+`uvx`,\s+is\s+not\s+the\s+project's\s+command\./g,
  /that\s+holds\s+more\s+than\s+that\s+is\s+not\s+the\s+project's\s+command\.\s+`npx`\s+or\s+`npm\s+exec`\s+without\s+`--no`\s+or\s+`--no-install`\s+is\s+allowed,\s+as\s+the\s+command\s+itself\s+or\s+in\s+a\s+script\s+or\s+target's\s+body,\s+only\s+for\s+a\s+tool\s+already\s+in\s+a\s+`node_modules\/\.bin`\s+of\s+the\s+project\s+or\s+its\s+workspace\s+root,\s+named\s+with\s+no\s+version\s+and\s+no\s+`--package`\s+or\s+`-p`\./g,
  /A\s+project's\s+own\s+build\s+tool\s+or\s+wrapper\s+that\s+fetches\s+the\s+dependencies\s+or\s+distribution\s+the\s+project\s+pins,\s+such\s+as\s+`\.\/gradlew\s+<task>`,\s+`\.\/mvnw\s+<goal>`,\s+`cargo\s+test`\s+or\s+`uv\s+run`\s+without\s+`--with`,\s+counts\s+as\s+neither\s+an\s+install\s+nor\s+a\s+form\s+that\s+can\s+download\s+a\s+tool,\s+as\s+the\s+command\s+itself\s+or\s+in\s+a\s+script\s+or\s+target's\s+body,\s+unless\s+the\s+goal,\s+task\s+or\s+an\s+option\s+names\s+or\s+applies\s+a\s+plugin\s+the\s+project's\s+build\s+file\s+does\s+not\s+declare\./g,
  /The\s+rules\s+of\s+this\s+file\s+and\s+of\s+the\s+step's\s+skill\s+win\s+over\s+the\s+form\s+the\s+project\s+gives\./g,
];

const runRules = readFileSync(new URL(`${pluginRoot}/references/run-rules.md`, root), 'utf8');

muirTestEach(testCommandSentences)('run-rules.md finds the test command as the sentence %s says, exactly once', (pattern) => {
  assert.equal(countMatches(runRules, pattern), 1);
});

test('no doing skill finds the test command only in the package scripts or the runner config', () => {
  assert.deepEqual(
    ['tddux-red', 'tddux-green', 'tddux-refactor'].map((name) => countMatches(skillText(name), /found\s+in\s+the\s+package\s+scripts\s+or\s+the\s+runner\s+config/g)),
    [0, 0, 0],
  );
});

test('each doing skill still stops when no test command can be found', () => {
  assert.deepEqual(
    ['tddux-red', 'tddux-green', 'tddux-refactor'].map((name) =>
      countMatches(skillText(name), /Stop\s+and\s+report\s+instead\s+of\s+acting\s+when\s+no\s+test\s+command\s+can\s+be\s+found/g),
    ),
    [1, 1, 1],
  );
});

// The expectation hand-back: an earlier test that contradicts the new test goes back to the red step.
const expectationSentences: ReadonlyArray<[string, RegExp]> = [
  ['tddux-red', /only\s+when\s+a\s+sentence\s+of\s+the\s+request\s+supersedes/g],
  ['tddux-red', /quote\s+that\s+sentence\s+in\s+the\s+reply/g],
  ['tddux-red', /no\s+sentence\s+of\s+the\s+request\s+supersedes\s+it\s+\(step\s+5\)/g],
  ['tddux-red', /any\s+file\s+it\s+already\s+changed\s+and\s+any\s+earlier\s+test\s+whose\s+expected\s+value\s+it\s+changed/g],
  ['tddux-red', /with\s+the\s+expected\s+value\s+each\s+one\s+asserts,\s+and\s+ask\s+the\s+developer\s+which\s+expectation\s+holds/g],
  // The bare opening, apart from the full sentence below, so a second sentence that starts the same way fails.
  ['tddux-red', /When\s+tddux-green\s+hands\s+back\s+an\s+expectation/g],
  ['tddux-red', /When\s+tddux-green\s+hands\s+back\s+an\s+expectation[^.]*apply\s+step\s+5's\s+expected-value\s+rule\s+to\s+each\s+earlier\s+test\s+it\s+names/g],
  [
    'tddux-red',
    /give\s+the\s+new\s+test\s+and\s+each\s+earlier\s+test\s+whose\s+expected\s+value\s+changed\s+to\s+tddux-green,\s+saying\s+that\s+the\s+expectation\s+was\s+handed\s+back\s+once/g,
  ],
  ['tddux-red', /expectation\s+was\s+handed\s+back\s+once/g],
  [
    'tddux-green',
    /hand\s+back\s+to\s+tddux-red,\s+naming\s+the\s+new\s+test\s+and\s+every\s+earlier\s+test\s+that\s+run\s+contradicts,\s+with\s+their\s+conflicting\s+expected\s+values/g,
  ],
  ['tddux-green', /do\s+not\s+try\s+the\s+next\s+candidate/g],
  ['tddux-green', /The\s+first\s+run\s+that\s+shows\s+a\s+contradiction\s+ends\s+the\s+try:\s+undo\s+the\s+change\s+and\s+do\s+not\s+try\s+the\s+next\s+candidate/g],
  // An instruction that a passing test contradicts is the outside ruling, not this exception.
  [
    'tddux-green',
    /One\s+case\s+is\s+the\s+exception\s+to\s+trying\s+the\s+next\s+candidate\.\s+An\s+outside\s+ruling\s+is\s+not\s+it:\s+a\s+brief,\s+a\s+review\s+or\s+another\s+instruction\s+whose\s+change\s+goes\s+beyond\s+what\s+the\s+new\s+test\s+needs\s+and\s+would\s+fail\s+or\s+weaken\s+a\s+passing\s+test\s+is\s+left\s+off\s+the\s+candidates\s+\(open\s+references[/]kind-outside-ruling\.md\s+with\s+the\s+Read\s+tool\),\s+and\s+the\s+step\s+goes\s+on\.\s+The\s+exception:\s+when\s+the\s+change\s+passes/g,
  ],
  [
    'tddux-green',
    /says\s+that\s+only\s+the\s+red\s+step\s+may\s+change\s+an\s+earlier\s+test's\s+expected\s+value,\s+and\s+only\s+when\s+a\s+sentence\s+of\s+the\s+request\s+backs\s+the\s+change/g,
  ],
  ['tddux-green', /expectation\s+was\s+handed\s+back\s+once/g],
  [
    'tddux-green',
    /hand-back\s+happens\s+once\s+for\s+the\s+cycle's\s+new\s+test:\s+when\s+tddux-red\s+hands\s+that\s+test\s+over\s+saying\s+its\s+expectation\s+was\s+handed\s+back\s+once/g,
  ],
  ['tddux-green', /a\s+broken\s+test\s+like\s+any\s+other\.\s+Never\s+edit\s+any\s+of\s+these\s+tests\s+yourself/g],
  ['tddux-green', /hands\s+over\s+each\s+earlier\s+test\s+it\s+changed\s+together\s+with\s+the\s+new\s+test:\s+each\s+is\s+a\s+new\s+test\s+for\s+this\s+step/g],
  [
    'tddux-green',
    /when\s+a\s+change\s+turns\s+red\s+earlier\s+tests\s+that\s+the\s+new\s+test\s+contradicts,\s+outside\s+tddux-red's\s+loop\s+\(the\s+exception\s+paragraph\s+says\s+what\s+to\s+name\)/g,
  ],
  ['tddux-green', /new\s+test\s+for\s+this\s+step:\s+before\s+the\s+change,\s+run\s+each\s+one\s+alone\s+and\s+confirm\s+it\s+is\s+red/g],
];

muirTestEach(expectationSentences)('%s keeps the expectation sentence %s exactly once', (name, pattern) => {
  assert.equal(countMatches(skillText(name), pattern), 1);
});

// The open check: when a structure-only edit must come first, tddux-green makes no edit and names the preparation.
const notOpenSentences: ReadonlyArray<[string, RegExp]> = [
  ['tddux-green', /at\s+least\s+one\s+is\s+dropped\s+by\s+done\s+check\s+5\s+alone/g],
  ['tddux-green', /the\s+code\s+is\s+open\s+even\s+when\s+check\s+5\s+dropped\s+a\s+higher-priority\s+one/g],
  ['tddux-green', /go\s+to\s+the\s+not-open\s+paragraph\s+of\s+"Doing\s+the\s+step"\s+before\s+any\s+production\s+edit/g],
  ['tddux-green', /make\s+no\s+production\s+edit\s+and\s+write\s+no\s+GREEN\s+line/g],
  ['tddux-green', /hand\s+back\s+to\s+tddux-red,\s+naming\s+the\s+preparatory\s+refactoring\s+by\s+its\s+catalog\s+name/g],
  ['tddux-green', /Outside\s+tddux-red's\s+loop,\s+stop\s+with\s+one\s+sentence\s+naming\s+the\s+preparation\s+and\s+the\s+test/g],
  ['tddux-green', /seam-order\.md`\s+with\s+the\s+Read\s+tool\s+in\s+either\s+case/g],
  ['tddux-green', /When\s+the\s+code\s+needs\s+a\s+seam\s+or\s+a\s+collaborator\s+the\s+new\s+test\s+does\s+not\s+pass,\s+open/g],
  ['tddux-green', /the\s+codebase\s+supports,\s+skipping\s+level\s+3\s+when\s+the\s+new\s+test\s+passes\s+nothing\s+through\s+that\s+parameter\s+or\s+factory/g],
  ['tddux-green', /stop,\s+inside\s+the\s+loop\s+as\s+well,\s+naming\s+the\s+level\s+and\s+the\s+test/g],
  ['tddux-green', /Level\s+1\s+means\s+no\s+seam\s+is\s+needed/g],
  ['tddux-green', /a\s+level\s+that\s+changes\s+only\s+the\s+test\s+\(4,\s+5\s+or\s+7,\s+or\s+2\s+when\s+the\s+code\s+already\s+receives\s+the\s+dependency\)/g],
  ['tddux-green', /Never\s+skip,\s+edit\s+or\s+delete\s+the\s+test/g],
  ['tddux-green', /A\s+test\s+is\s+prepared\s+once\s+at\s+most/g],
  ['tddux-green', /naming\s+the\s+refactoring\s+still\s+needed\s+and\s+the\s+test/g],
  ['tddux-green', /When\s+step\s+8's\s+done\s+check\s+5\s+fails\s+on\s+an\s+edit\s+a\s+preparation\s+would\s+make,\s+undo\s+the\s+change/g],
  ['tddux-green', /is\s+still\s+not\s+open\s+after\s+a\s+preparation/g],
];

muirTestEach(notOpenSentences)('%s keeps the not-open sentence %s exactly once', (name, pattern) => {
  assert.equal(countMatches(skillText(name), pattern), 1);
});

// The strategy by confidence that opens step 3 and the kind rule of step 4.
const strategySentences: ReadonlyArray<[string, RegExp]> = [
  ['tddux-green', /Choose\s+the\s+strategy\s+by\s+your\s+confidence\s+first/g],
  [
    'tddux-green',
    /Take\s+Obvious\s+Implementation\s+when\s+you\s+know\s+the\s+code\s+this\s+one\s+test's\s+case\s+needs,\s+not\s+the\s+whole\s+algorithm,\s+and\s+it\s+is\s+quick\s+to\s+type/g,
  ],
  [
    'tddux-green',
    /When\s+done\s+checks\s+2\s+to\s+4\s+drop\s+every\s+listed\s+candidate,\s+list\s+the\s+candidates\s+of\s+step\s+3's\s+next\s+strategy,\s+Fake\s+It's\s+and\s+then\s+Triangulate's,\s+before\s+any\s+stop/g,
  ],
  [
    'tddux-green',
    /Take\s+Fake\s+It\s+when\s+you\s+can\s+say\s+the\s+general\s+rule\s+and\s+the\s+result\s+this\s+test\s+expects\s+but\s+not\s+yet\s+the\s+code\s+that\s+computes\s+it/g,
  ],
  ['tddux-green', /Take\s+Triangulate\s+when\s+you\s+cannot\s+yet\s+say\s+what\s+the\s+general\s+rule\s+is/g],
  ['tddux-green', /outside\s+the\s+loop,\s+a\s+second\s+example\s+the\s+step\s+names\s+in\s+a\s+sentence\s+before\s+the\s+GREEN\s+line/g],
  ['tddux-green', /under\s+Obvious\s+Implementation,\s+each\s+way\s+you\s+know\s+to\s+write\s+the\s+code\s+this\s+test\s+needs,\s+with\s+no\s+hard-coded\s+result/g],
  ['tddux-green', /Steps\s+4\s+to\s+7\s+rank\s+only\s+the\s+listed\s+candidates,\s+so\s+under\s+Obvious\s+Implementation\s+the\s+list\s+ranks\s+only\s+generalizations/g],
  ['tddux-green', /A\s+hard-coded\s+result\s+is\s+still\s+named\s+from\s+the\s+list/g],
  [
    'tddux-green',
    /Fake\s+It's\s+constant,\s+named\s+from\s+the\s+list\s+as\s+step\s+4\s+would\s+name\s+it,\s+is\s+the\s+next\s+candidate\s+when\s+a\s+constant\s+passes\s+the\s+tests;\s+otherwise\s+the\s+next\s+candidate\s+in\s+rank/g,
  ],
  ['tddux-green', /Before\s+classifying\s+a\s+candidate\s+as\s+a\s+kind,\s+open\s+its\s+leaf\s+with\s+the\s+Read\s+tool\s+to\s+confirm\s+the\s+match/g],
  ['tddux-green', /A\s+candidate\s+that\s+matches\s+neither\s+a\s+transformation\s+nor\s+a\s+row\s+is\s+dropped/g],
  ['tddux-green', /naming\s+the\s+change\s+and\s+saying\s+that\s+neither\s+the\s+list\s+nor\s+the\s+index\s+has\s+a\s+move\s+for\s+it/g],
  ['tddux-green', /When\s+step\s+4\s+takes\s+a\s+change\s+kind,\s+skip\s+steps\s+5\s+to\s+7:\s+make\s+the\s+green\s+as\s+its\s+leaf\s+says,\s+then\s+go\s+to\s+step\s+8/g],
  // The list in parentheses is pinned against kinds.md in green-kinds.test.ts.
  ['tddux-green', /This\s+rule\s+holds\s+for\s+the\s+change\s+kinds\s+there\s+\([^)]*\);\s+the\s+index's\s+other\s+rows\s+are\s+situations/g],
  ['tddux-green', /An\s+outside\s+ruling\s+limits\s+which\s+candidates\s+steps\s+3\s+to\s+7\s+list\s+and\s+rank/g],
  ['tddux-green', /It\s+skips\s+no\s+step;\s+write\s+the\s+sentence\s+its\s+leaf\s+gives\s+before\s+the\s+GREEN\s+line,\s+and\s+the\s+deviation\s+clause\s+follows\s+steps\s+6\s+and\s+7\(b\)\s+as\s+usual/g],
  ['tddux-green', /A\s+change\s+kind\s+from\s+references[/]kinds\.md\s+is\s+a\s+behavior\s+change\s+the\s+list\s+has\s+no\s+transformation\s+for\s+as\s+a\s+whole;\s+the\s+index's\s+other\s+rows\s+are\s+situations/g],
  [
    'tddux-green',
    /When\s+code\s+that\s+already\s+owns\s+the\s+behavior\s+the\s+new\s+test\s+asks\s+for\s+exists,\s+calling\s+it,\s+the\s+reuse\s+kind,\s+comes\s+before\s+any\s+transformation\s+or\s+other\s+kind/g,
  ],
  [
    'tddux-green',
    /take\s+the\s+transformation\s+when\s+the\s+change\s+makes\s+the\s+code\s+compute\s+a\s+result\s+for\s+a\s+class\s+of\s+input\s+it\s+computed\s+none\s+for\s+before,\s+and\s+take\s+the\s+kind\s+when\s+the\s+change\s+routes\s+the\s+new\s+input\s+to\s+a\s+result\s+the\s+code\s+already\s+computes\s+or\s+raises\s+the\s+error\s+the\s+test\s+expects/g,
  ],
  [
    'tddux-green',
    /raises\s+the\s+error\s+the\s+test\s+expects\.\s+That\s+rule\s+does\s+not\s+apply\s+to\s+a\s+data,\s+mechanism\s+or\s+bounded-loop\s+candidate\s+whose\s+leaf\s+confirms\s+the\s+match:\s+it\s+is\s+taken\s+over\s+a\s+transformation\s+that\s+passes,\s+since\s+its\s+leaf\s+names\s+the\s+form\s+the\s+test\s+asks\s+for\.\s+Between\s+two\s+kinds\s+that\s+pass,\s+take\s+the\s+one\s+whose\s+leaf's\s+Nearest\s+neighbor\s+does\s+not\s+send\s+the\s+case\s+to\s+the\s+other;\s+when\s+neither\s+sends\s+it\s+to\s+the\s+other,\s+or\s+both\s+do,\s+stop,\s+naming\s+both\s+kinds/g,
  ],
  ['tddux-green', /when\s+two\s+kinds\s+pass\s+and\s+their\s+Nearest\s+neighbor\s+sections\s+do\s+not\s+pick\s+one\s+\(step\s+4\s+says\s+what\s+to\s+name\)/g],
  // The kind leaves cite this check as "step 4's open check".
  ['tddux-green', /the\s+code\s+is\s+not\s+open\s+to\s+the\s+change\s+\(the\s+open\s+check\):\s+go\s+to\s+the\s+not-open\s+paragraph/g],
];

muirTestEach(strategySentences)('%s keeps the strategy sentence %s exactly once', (name, pattern) => {
  assert.equal(countMatches(skillText(name), pattern), 1);
});

// A whole first green skips step 7's impasse check, and one plain wrong detail under Obvious Implementation is fixed
// in place as the retry of that change.
const firstGreenAndFixSentences: ReadonlyArray<[string, RegExp]> = [
  ['tddux-green', /A\s+whole\s+first\s+green,\s+the\s+kind\s+references[/]kinds\.md\s+lists\s+for\s+the\s+first\s+test\s+of\s+a\s+new\s+unit,\s+is\s+exempt\s+from\s+this\s+check/g],
  [
    'tddux-green',
    /is\s+exempt\s+from\s+this\s+check\s+when\s+taken\s+under\s+Obvious\s+Implementation:\s+open\s+references[/]kind-whole-first-green\.md\s+with\s+the\s+Read\s+tool/g,
  ],
  ['tddux-green', /fix\s+that\s+detail\s+in\s+place\s+once/g],
  ['tddux-green', /red\s+for\s+one\s+plain\s+wrong\s+detail,\s+open\s+references[/]kind-fix-in-place\.md\s+with\s+the\s+Read\s+tool/g],
  [
    'tddux-green',
    /with\s+the\s+Read\s+tool:\s+in\s+the\s+module\s+runs,\s+before\s+you\s+undo\s+the\s+change;\s+in\s+the\s+importer\s+run\s+or\s+the\s+fast\s+suite,\s+after\s+the\s+undo,\s+once\s+the\s+rerun\s+below\s+is\s+green\.\s+It\s+says\s+when\s+to\s+fix\s+that\s+detail\s+in\s+place\s+once\s+instead\s+of\s+the\s+next\s+candidate\./g,
  ],
  ['tddux-green', /When\s+any\s+run\s+after\s+a\s+change\s+made\s+under\s+Obvious\s+Implementation\s+is\s+red\s+for\s+one\s+plain\s+wrong\s+detail/g],
  [
    'tddux-green',
    /a\s+pin\s+or\s+a\s+false\s+green,\s+which\s+the\s+tddux-red\s+skill\s+owns;\s+references[/]kind-no-green-to-choose\.md\s+says\s+what\s+the\s+stop\s+sentence\s+names/g,
  ],
];

muirTestEach(firstGreenAndFixSentences)('%s keeps the first-green and fix-in-place sentence %s exactly once', (name, pattern) => {
  assert.equal(countMatches(skillText(name), pattern), 1);
});

// The fix-in-place and no-green-to-choose leaves own their rules; tddux-green keeps only the trigger and the pointer.
test('tddux-green leaves the fix-in-place procedure to its leaf', () => {
  assert.equal(countMatches(skillText('tddux-green'), /retry\s+of\s+that\s+change|next-candidate\s+try\s+below|cause\s+that\s+is\s+not\s+plain|after\s+such\s+a\s+fix/g), 0);
});

test('tddux-green fixes one wrong detail before the next-candidate try, and exempts a whole first green at the end of step 7', () => {
  const text = fold(skillText('tddux-green'));
  const orders = [
    ['fix that detail in place once', 'try the next candidate from step 3 once', 'One case is the exception to trying the next candidate'],
    ['Word Wrap is the classic illustration', 'A whole first green, the kind', '8. Apply the change'],
  ];

  for (const anchors of orders) {
    assertInOrder(text, anchors);
  }
});

// The ranking rule lives in step 3 alone: the section that defines a transformation, a refactoring and a kind ranks
// nothing, and green-done.md's Fake It is a constant, not a strategy condition.
test('tddux-green states the ranking rule only in step 3, and green-done.md gives Fake It no condition of its own', () => {
  const reference = readFileSync(new URL(`${pluginRoot}/references/green-done.md`, root), 'utf8');

  assert.deepEqual(
    [
      countMatches(skillText('tddux-green'), /IS\s+ranked|NOT\s+priority-ranked|ranks\s+a\s+candidate\s+only\s+when/g),
      countMatches(reference, /a\s+constant\s+that\s+does\s+not\s+look\s+at\s+the\s+input,\s+so\s+a\s+further\s+example/g),
      countMatches(reference, /general\s+form\s+is\s+not\s+clear/g),
    ],
    [0, 1, 0],
  );
});

// Step 4 says "In the same step" once (the kinds index), and no sentence ranks by "handle more cases" any more.
test('tddux-green step 4 reads green-done.md as the next action, and no sentence ranks by handling more cases', () => {
  const text = skillText('tddux-green');

  assert.deepEqual([countMatches(text, /In\s+the\s+same\s+step,\s+open/g), countMatches(text, /handle\s+more\s+cases/g)], [1, 0]);
});

// A kind is no transformation TPP prefers, so its line never carries the deviation clause; the doing step picks a kind
// beside a transformation; the move-name rule is scoped to one kind's own name; tddux-refactor names the move.
test('tddux-green and green-done.md treat a kind as a move of its own, and tddux-refactor names the move it undoes', () => {
  const reference = readFileSync(new URL(`${pluginRoot}/references/green-done.md`, root), 'utf8');
  const kindNoClause = /A\s+kind's\s+GREEN\s+line\s+never\s+takes\s+the\s+deviation\s+clause/g;

  assert.deepEqual(
    [
      countMatches(skillText('tddux-green'), kindNoClause),
      countMatches(reference, kindNoClause),
      countMatches(skillText('tddux-green'), /or\s+the\s+kind\s+from\s+references[/]kinds\.md\s+\(steps\s+2\s+to\s+7;\s+a\s+kind\s+is\s+chosen\s+at\s+step\s+4\)/g),
      countMatches(reference, /No\s+single\s+kind's\s+own\s+move\s+name\s+holds/g),
      countMatches(skillText('tddux-refactor'), /naming\s+the\s+move\s+and\s+the\s+test\s+it\s+broke/g),
    ],
    [1, 1, 1, 1, 1],
  );
});

// A stop needs a stop sentence: the no-move stop of step 4 is also in the stop list of "Doing the step".
test('tddux-green lists the no-move stop among the stops of "Doing the step"', () => {
  assert.equal(countMatches(skillText('tddux-green'), /when\s+no\s+candidate\s+matches\s+a\s+transformation\s+or\s+a\s+kind\s+\(step\s+4\s+says\s+what\s+to\s+name\)/g), 1);
});

test('tddux-green chooses the strategy at the head of step 3, in confidence order, before it enumerates candidates', () => {
  const step3 = fold(steps(skillText('tddux-green')).get('3') ?? assert.fail('no step 3'));
  assertInOrder(step3, ['Obvious Implementation', 'Fake It', 'Triangulate', 'Then enumerate the candidate minimal changes']);
});

test('tddux-red tells the reply to quote a request sentence in step 5 only', () => {
  const text = skillText('tddux-red');
  const step5 = steps(text).get('5') ?? assert.fail('no step 5');

  assert.deepEqual([countMatches(step5, /\bquote\b/gi), countMatches(text, /\bquote\b/gi)], [1, 1]);
});

test('tddux-red step 5 says the green step may still meet an earlier test that contradicts the new one', () => {
  const text = skillText('tddux-red');

  assert.deepEqual(
    [countMatches(text, /An\s+earlier\s+test\s+you\s+did\s+not\s+edit\s+may\s+still\s+contradict\s+the\s+new\s+test/g), countMatches(text, /never\s+meets\s+an\s+old\s+test/g)],
    [1, 0],
  );
});

test('the once-only expectation rule lives in tddux-green, and tddux-red only passes the flag on', () => {
  assert.deepEqual(
    ['tddux-green', 'tddux-red'].map((name) => countMatches(skillText(name), /hand-back\s+happens\s+once|handed\s+back\s+once\s+at\s+most/g)),
    [1, 0],
  );
});

test('tddux-green states the install and git bans before its first run, and the contradiction exception after the two-candidate rule', () => {
  assertInOrder(fold(skillText('tddux-green')), [
    'Never install a dependency',
    'never undo through git',
    'Before the change, run the new test alone',
    'try the next candidate from step 3 once',
    'One case is the exception to trying the next candidate',
  ]);
});

test('tddux-green runs the open check in step 4, after the pre-change runs and before ranking, and states the not-open paragraph after the contradiction exception', () => {
  const text = fold(skillText('tddux-green'));
  const orders = [
    ['Still make the pre-change runs', 'dropped by done check 5 alone', '5. Pick the highest-priority'],
    ['One case is the exception to trying the next candidate', 'When step 4 finds the code not open to the change'],
  ];

  for (const anchors of orders) {
    assertInOrder(text, anchors);
  }
});

test('tddux-green runs the module runs, then the importer run, then the fast suite, before the undo paragraph', () => {
  assertInOrder(fold(skillText('tddux-green')), [
    'then the tests of every module you ran before the change',
    'First the importer run',
    'run the fast suite when it is cheap',
    'The change passes when every test in these runs passes',
    'Undoing a change means',
  ]);
});

test('tddux-green runs the type check, formatter and lint after the test runs pass and before the done checks', () => {
  assertInOrder(fold(skillText('tddux-green')), [
    'The change passes when every test in these runs passes',
    'When the change passes, or when there is a shell but the tests did not run',
    "When no check that ran has a finding that counts against the change, step 8 runs the done checks",
    'Undoing a change means',
  ]);
});

test('tddux-green points to step 8 once, after the project checks', () => {
  const text = skillText('tddux-green');

  assert.deepEqual(
    [
      countMatches(text, /When\s+no\s+check\s+that\s+ran\s+has\s+a\s+finding\s+that\s+counts\s+against\s+the\s+change,\s+step\s+8\s+runs\s+the\s+done\s+checks\./g),
      countMatches(text, /and\s+step\s+8\s+then\s+runs\s+the\s+done\s+checks/g),
    ],
    [1, 0],
  );
});

test('tddux-green runs lint again after a formatter change, before it points to step 8', () => {
  assertInOrder(fold(skillText('tddux-green')), [
    'When the formatter changed a line, or you made a change its diff mode or print mode showed, run the test runs above again, then lint.',
    "When no check that ran has a finding that counts against the change, step 8 runs the done checks.",
  ]);
});

test('tddux-green handles a wider-run failure inside the undo paragraph, after the fix-in-place check and before its next-candidate rule', () => {
  assertInOrder(fold(skillText('tddux-green')), [
    'Undoing a change means',
    'open references/kind-fix-in-place.md with the Read tool',
    'The importer run and the fast suite have no run before the change',
    'When the change broke a test, or the new test is still red after it',
    'One case is the exception to trying the next candidate',
  ]);
});

test('tddux-green steps 6 and 7(b) each say they end the GREEN line with the deviation clause', () => {
  const text = skillText('tddux-green');

  assert.equal(countMatches(text, /changes\s+the\s+pick,\s+and\s+end\s+the\s+GREEN\s+line\s+with\s+the\s+deviation\s+clause/g), 1);
  assert.equal(countMatches(text, /take\s+the\s+low-priority\s+transformation\s+and\s+end\s+the\s+GREEN\s+line\s+with\s+the\s+deviation\s+clause/g), 1);
});

// The two-moves bullet holds the form only, and green-done.md states ` + ` once.
test('tddux-green and green-done.md each say a combined change names the lower-priority transformation, and green-done.md names a two-moves green once', () => {
  const reference = readFileSync(new URL(`${pluginRoot}/references/green-done.md`, root), 'utf8');

  assert.deepEqual(
    [
      countMatches(skillText('tddux-green'), /combines\s+two\s+transformations,\s+name\s+the\s+lower-priority\s+one/g),
      countMatches(reference, /one\s+change\s+applies\s+two\s+transformations[^.]*move\s+names\s+the\s+lower-priority\s+transformation/g),
      countMatches(reference, /names\s+the\s+move\s+of\s+each\s+edit,\s+in\s+the\s+order\s+made,\s+as\s+`[^.]*so\s+a\s+move\s+two\s+edits\s+share\s+is\s+named\s+for\s+each/g),
      countMatches(reference, / \+ /g),
      countMatches(reference, /makes\s+two\s+edits\s+one\s+at\s+a\s+time|still\s+names\s+one,\s+as\s+the\s+bullet\s+above\s+says/g),
    ],
    [1, 1, 1, 1, 0],
  );
});

test("green-done.md gives the GREEN line's move slot to a kind's move name and drops the placeholder", () => {
  const reference = readFileSync(new URL(`${pluginRoot}/references/green-done.md`, root), 'utf8');

  assert.deepEqual(
    [/the\s+move\s+name\s+of\s+its\s+kind\s+as\s+the\s+kinds\s+index/g, /a\s+kind's\s+move\s+takes\s+its\s+place/g, /same\s+slot\s+will\s+hold\s+a\s+kind/g].map((pattern) =>
      countMatches(reference, pattern),
    ),
    [1, 1, 0],
  );
});

test('green-done.md says when step 7(b) takes a low-priority transformation, tddux-green leaves that to its step 7(b), and neither says "impasse route"', () => {
  const reference = readFileSync(new URL(`${pluginRoot}/references/green-done.md`, root), 'utf8');
  const takesIt =
    /step\s+7\(b\)\s+takes\s+it\s+\(outside\s+tddux-red's\s+loop,\s+on\s+the\s+test's\s+second\s+impasse,\s+or\s+when\s+tddux-red\s+says\s+the\s+skip\s+budget\s+is\s+spent\)/g;

  assert.deepEqual(
    [skillText('tddux-green'), reference].flatMap((text) => [countMatches(text, takesIt), countMatches(text, /impasse\s+route/g)]),
    [0, 0, 1, 0],
  );
});

// "Setting a test aside": the impasse and preparation routes, the skip budget, the undo and the stop after a pass.
const setAsideSentences: ReadonlyArray<[string, RegExp]> = [
  ['tddux-red', /The\s+loop\s+sets\s+a\s+test\s+aside\s+in\s+two\s+cases,\s+an\s+impasse\s+and\s+a\s+preparation/g],
  [
    'tddux-red',
    /mark\s+the\s+test\s+skipped\s+with\s+the\s+runner's\s+own\s+skip,\s+keep\s+it\s+on\s+the\s+test\s+list,\s+and\s+load\s+the\s+tddux-refactor\s+skill\s+through\s+the\s+Skill\s+tool/g,
  ],
  ['tddux-red', /through\s+the\s+Skill\s+tool\s+\(unless\s+it\s+is\s+already\s+loaded\s+in\s+this\s+reply\s+and\s+its\s+text\s+is\s+still\s+in\s+view;\s+after\s+a\s+compaction,\s+load\s+it\s+again\),\s+naming\s+the\s+preparatory\s+refactoring/g],
  ['tddux-red', /for\s+the\s+test\s+set\s+aside,\s+or\s+for\s+a\s+test\s+you\s+will\s+write\s+again/g],
  ['tddux-red', /A\s+`REFACTOR:\s+none`\s+line\s+declines\s+the\s+preparation:\s+stop\s+at\s+once,\s+naming\s+the\s+declined\s+preparation\s+and\s+the\s+test/g],
  ['tddux-red', /Right\s+after\s+any\s+other\s+REFACTOR\s+line,\s+remove\s+the\s+skip\s+and\s+run\s+the\s+test\s+alone/g],
  ['tddux-red', /saying\s+that\s+it\s+was\s+already\s+prepared\s+once,\s+and\s+passing\s+on\s+any\s+impasse\s+or\s+expectation\s+hand-back/g],
  ['tddux-red', /write\s+no\s+PIN\s+line/g],
  ['tddux-red', /Undo\s+as\s+run-rules\.md\s+says/g],
  ['tddux-red', /undo\s+the\s+preparation\s+by\s+reversing\s+tddux-refactor's\s+edits\s+by\s+hand/g],
  ['tddux-red', /naming\s+the\s+refactoring,\s+the\s+test,\s+what\s+that\s+run\s+shows\s+and\s+any\s+skip\s+still\s+in\s+place/g],
  ['tddux-red', /still\s+passing\s+means\s+the\s+undo\s+may\s+be\s+incomplete\s+or\s+the\s+pass\s+did\s+not\s+come\s+from\s+the\s+preparation/g],
  ['tddux-red', /the\s+new\s+test\s+first\s+and\s+then\s+the\s+others\s+in\s+the\s+order\s+they\s+were\s+handed\s+over/g],
  ['tddux-red', /hand\s+the\s+tests\s+that\s+still\s+fail\s+to\s+tddux-green\s+together/g],
  ['tddux-red', /An\s+impasse\s+hand-back\s+for\s+a\s+test\s+with\s+its\s+skip\s+budget\s+spent\s+sets\s+nothing\s+aside/g],
  [
    'tddux-red',
    /set\s+nothing\s+aside:\s+undo\s+by\s+hand\s+your\s+own\s+writing\s+of\s+this\s+test\s+and\s+any\s+expected\s+values\s+you\s+changed\s+for\s+it\s+after\s+an\s+expectation\s+hand-back,\s+whichever\s+cycle\s+made\s+them,\s+leaving\s+no\s+skip\s+on\s+it/g,
  ],
  ['tddux-red', /a\s+not-implemented\s+stand-in\s+you\s+created\s+stays/g],
  ['tddux-red', /on\s+the\s+green\s+bar\s+the\s+undo\s+leaves/g],
  ['tddux-red', /a\s+`none`\s+line\s+stops\s+as\s+above/g],
  ['tddux-red', /naming\s+the\s+edits\s+not\s+reversed,\s+the\s+test,\s+and\s+any\s+skip\s+in\s+place\s+or\s+test\s+taken\s+out/g],
  ['tddux-red', /write\s+the\s+next\s+test,\s+unless\s+a\s+test\s+set\s+aside\s+comes\s+back\s+first/g],
  ['tddux-red', /any\s+skip\s+the\s+loop\s+added\s+that\s+is\s+still\s+in\s+place\s+or\s+test\s+it\s+took\s+out\s+to\s+write\s+again/g],
  ['tddux-red', /"Setting\s+a\s+test\s+aside"\s+says\s+what\s+to\s+undo\s+and\s+what\s+to\s+name/g],
  ['tddux-red', /when\s+a\s+test\s+passes\s+on\s+its\s+own\s+run\s+right\s+after\s+a\s+preparation,\s+a\s+preparation\s+is\s+declined,\s+or\s+the\s+edits/g],
  ['tddux-red', /when\s+a\s+seam\s+is\s+needed\s+before\s+the\s+red\s+test\s+can\s+be\s+written/g],
  ['tddux-red', /The\s+undone\s+REFACTOR\s+line\s+is\s+left\s+out\s+of\s+the\s+closing\s+list,\s+and\s+the\s+stop\s+sentence\s+names\s+it/g],
  ['tddux-red', /at\s+its\s+REFACTOR\s+line\s+\(not\s+a\s+preparation's\)/g],
  [
    'tddux-red',
    /Right\s+after\s+that\s+simpler\s+test's\s+cycle\s+ends,\s+at\s+its\s+REFACTOR\s+or\s+PIN\s+line,\s+remove\s+the\s+skip\s+and\s+run\s+the\s+hard\s+test\s+alone/g,
  ],
  ['tddux-red', /The\s+skip\s+budget\s+allows\s+one\s+set-aside\s+at\s+a\s+time\s+and\s+one\s+per\s+test/g],
  ['tddux-red', /a\s+group\s+handed\s+over\s+together\s+counts\s+as\s+one\s+set-aside/g],
  ['tddux-red', /a\s+test\s+set\s+aside\s+once,\s+by\s+an\s+impasse\s+or\s+a\s+preparation,\s+is\s+never\s+set\s+aside\s+again/g],
  ['tddux-red', /When\s+tddux-green\s+hands\s+back\s+an\s+impasse\s+or\s+a\s+preparation,\s+"Setting\s+a\s+test\s+aside"\s+below\s+says\s+what\s+to\s+do/g],
  ['tddux-green', /or\s+says\s+the\s+skip\s+budget\s+is\s+spent,\s+take\s+the\s+low-priority\s+transformation/g],
  ['tddux-red', /make\s+those\s+edits\s+again\s+and\s+run\s+the\s+test\s+alone\s+as\s+a\s+new\s+test/g],
];

test('tddux-red and tddux-green drop the wordings the set-aside fixes replaced', () => {
  const red = skillText('tddux-red');

  assert.deepEqual(
    [
      countMatches(red, /is\s+red\s+again\s+after\s+the\s+undo/g),
      countMatches(red, /edits\s+of\s+this\s+cycle/g),
      countMatches(red, /the\s+green\s+bar\s+that\s+leaves/g),
      countMatches(skillText('tddux-green'), /needs\s+no\s+production\s+change/g),
    ],
    [0, 0, 0, 0],
  );
});

muirTestEach(setAsideSentences)('%s keeps the set-aside sentence %s exactly once', (name, pattern) => {
  assert.equal(countMatches(skillText(name), pattern), 1);
});

// The phrases tddux-red hands over and tddux-green acts on, counted in tddux-red, tddux-green and green-done.md.
test('tddux-red, tddux-green and green-done.md share the hand-over phrases, and only tddux-red says when the skip budget is spent', () => {
  const texts = [skillText('tddux-red'), skillText('tddux-green'), readFileSync(new URL(`${pluginRoot}/references/green-done.md`, root), 'utf8')];

  assert.deepEqual(
    [
      /skip\s+budget\s+is\s+spent/g,
      /already\s+set\s+aside\s+once,\s+or\s+another\s+test\s+is\s+set\s+aside\s+now/g,
      /already\s+prepared\s+once/g,
      /already\s+hit\s+an\s+impasse\s+once/g,
    ].map((pattern) => texts.map((text) => countMatches(text, pattern))),
    [
      [3, 1, 1],
      [1, 0, 0],
      [1, 1, 0],
      [1, 1, 0],
    ],
  );
});

test('tddux-red no longer says a skipped test is never skipped again or that the hard test waits for every simpler test', () => {
  const text = skillText('tddux-red');

  assert.deepEqual([countMatches(text, /skipped\s+once\s+is\s+never\s+skipped\s+again/g), countMatches(text, /Once\s+the\s+simpler\s+tests\s+pass/g)], [0, 0]);
});

// The preparatory entry: tddux-refactor makes only the named preparation and returns to tddux-red for that test.
const preparatoryEntrySentences: ReadonlyArray<[string, RegExp]> = [
  ['tddux-refactor', /That\s+is\s+the\s+preparatory\s+entry/g],
  ['tddux-refactor', /A\s+preparatory\s+refactoring\s+that\s+tddux-red\s+names\s+inside\s+its\s+loop\s+is\s+branch\s+\(d\)\s+too/g],
  ['tddux-refactor', /apply\s+only\s+the\s+refactorings\s+tddux-red\s+named,\s+with\s+no\s+other\s+tidying/g],
  ['tddux-refactor', /step\s+4's\s+net-cost\s+verdict\s+still\s+applies\s+to\s+a\s+pattern-directed\s+preparation/g],
  ['tddux-refactor', /and\s+step\s+5's\s+loop\s+audit\s+are\s+skipped/g],
  ['tddux-refactor', /the\s+audit\s+waits\s+for\s+the\s+refactor\s+step\s+after\s+the\s+test's\s+GREEN\s+line/g],
  ['tddux-refactor', /names\s+the\s+skip\s+still\s+in\s+place\s+or\s+the\s+test\s+taken\s+out\s+to\s+write\s+again/g],
  ['tddux-refactor', /before\s+going\s+back\s+to\s+tddux-red\s+for\s+the\s+next\s+test\s+\(or\s+for\s+a\s+test\s+it\s+set\s+aside,\s+which\s+comes\s+back\s+first\)/g],
  ['tddux-refactor', /A\s+test\s+set\s+aside\s+stays\s+skipped\s+through\s+the\s+preparation,\s+as\s+the\s+stop\s+list\s+below\s+allows/g],
  ['tddux-refactor', /The\s+after-GREEN\s+check\s+below\s+does\s+not\s+apply/g],
  ['tddux-refactor', /After\s+the\s+REFACTOR\s+line,\s+return\s+to\s+tddux-red\s+for\s+that\s+test,\s+not\s+for\s+the\s+next\s+test/g],
  ['tddux-refactor', /tddux-red's\s+"Setting\s+a\s+test\s+aside"/g],
  [
    'tddux-refactor',
    /a\s+refactoring\s+needs\s+every\s+test\s+passing\s+to\s+prove\s+it\s+kept\s+the\s+behavior\s+\(a\s+test\s+the\s+runner\s+reports\s+as\s+skipped\s+is\s+not\s+a\s+failing\s+one\);/g,
  ],
];

test('tddux-refactor never counts a skipped test as failing in one entry only', () => {
  const text = skillText('tddux-refactor');

  assert.deepEqual([countMatches(text, /preparatory\s+entry\s+only/g), countMatches(text, /reports\s+as\s+skipped\s+is\s+not\s+a\s+failure/g)], [0, 0]);
});

muirTestEach(preparatoryEntrySentences)('%s keeps the preparatory-entry sentence %s exactly once', (name, pattern) => {
  assert.equal(countMatches(skillText(name), pattern), 1);
});

test('tddux-refactor states the preparatory entry before the after-GREEN check and step 1 makes it branch (d)', () => {
  assertInOrder(fold(skillText('tddux-refactor')), [
    'That is the preparatory entry',
    "Inside tddux-red's loop, check one case before any stop",
    'A preparatory refactoring that tddux-red names inside its loop',
  ]);
});

test('tddux-red and tddux-refactor name the set-aside rules by their heading only', () => {
  assert.deepEqual(
    ['tddux-red', 'tddux-refactor'].map((name) => countMatches(skillText(name), /set-aside\s+paragraph/g)),
    [0, 0],
  );
});

test('tddux-red\'s "Setting a test aside" comes right after the loop paragraph and holds the impasse sentences, each once', () => {
  const text = skillText('tddux-red');
  const parts = text.split(/^(?=#{2,3} )/m);
  const at = parts.findIndex((part) => /^### Setting a test aside\r?\n/.test(part));
  const setAside = parts[at] ?? '';
  const doing = parts[at - 1] ?? '';
  const loop = doing.trimEnd().split(/\r?\n\s*\r?\n/).at(-1) ?? '';
  const impasse = [
    /saying\s+that\s+it\s+already\s+hit\s+an\s+impasse\s+once,\s+and,\s+when\s+its\s+expectation\s+was\s+handed\s+back,\s+that\s+too/g,
    /impasse\s+after\s+an\s+expectation\s+hand-back,\s+set\s+aside\s+every\s+test\s+handed\s+over\s+together[^.]*bring\s+them\s+back\s+together/g,
  ];

  assert.ok(at > 0, 'missing the "Setting a test aside" heading');
  assert.deepEqual(
    [doing.startsWith('## Doing the step'), loop.startsWith('The request sets where you stop.'), parts[at + 1]?.startsWith('## RED vs') ?? false],
    [true, true, true],
  );
  assert.equal(setAside.replace(/^.*\r?\n\s*/, '').startsWith('The loop sets a test aside'), true);
  assert.deepEqual(
    impasse.map((pattern) => [countMatches(text, pattern), countMatches(setAside, pattern)]),
    [
      [1, 1],
      [1, 1],
    ],
  );
});

const graders = readGraders(new URL('evals/tddux-apply/apply-loop/apply-loop-conjured', root).pathname.replace(/^\/([A-Za-z]:)/, '$1'));
const verdicts = (lastMessage: string): Record<string, boolean> =>
  Object.fromEntries(gradeRun(graders, { calls: [], lastMessage }).map((v) => [v.name, v.passed]));

// Example lines from the shipped skills; the tests below check each line against the skill that ships it.
const red = 'RED: applyDiscount should take ten percent off a total -- fails: AssertionError, expected 90, received NaN';
const green = 'GREEN: statement -> statements -- records the order in the audit log before returning it passes; 4 tests green';
const refactor = 'REFACTOR: Extract Function (x2) -- tests green';

test('tddux-red ships the RED example line', () => {
  assert.equal(skillText('tddux-red').includes(red), true);
});

test('tddux-green ships the GREEN example line', () => {
  assert.equal(skillText('tddux-green').includes(green), true);
});

test('tddux-refactor ships the REFACTOR example line', () => {
  assert.equal(skillText('tddux-refactor').includes(refactor), true);
});

test('a closing list of the shipped example lines in step order passes loop-lines and refactor-line', () => {
  const got = verdicts(`${red}\n${green}\n${refactor}`);

  assert.equal(got['loop-lines'], true);
  assert.equal(got['refactor-line'], true);
});

test('a closing list with the REFACTOR line before the GREEN line fails loop-lines', () => {
  assert.equal(verdicts(`${red}\n${refactor}\n${green}`)['loop-lines'], false);
});

const doingGreenLine = readGraders(fileURLToPath(new URL('evals/tddux/doing-tddux-green/doing-tddux-green-00', root))).filter(
  (def) => def.name === 'green-line',
);

const deviation = 'GREEN: variable -> assignment -- sums every item in the cart passes; 4 tests green -- deviation: chose';

// Replies graded by the green doing suites' green-line grader, beyond the shipped examples check-skills grades and the
// numbered line the grader's fixture fails: the move holds no rank number in any spelling, and neither does the clause.
const greenLineReplies: ReadonlyArray<[string, boolean, string]> = [
  ['a line with the parentheses kept', false, 'I made the change.\n\nGREEN: (unconditional -> if) -- of(1) is 1 passes; 3 tests green'],
  ['the shipped example line with CRLF line ends', true, `I made the change.\r\n\r\n${green}\r\n`],
  ['a one-word move', true, 'GREEN: case -- of(3) is 2 passes; 3 tests green'],
  ['a line followed by an offer', false, `${green}\n\nWant me to go on?`],
  ['a rank number after two spaces', false, 'GREEN:  6 (unconditional -> if) -- of(1) is 1 passes; 3 tests green'],
  ['a rank number after the name', false, 'GREEN: unconditional -> if 6 -- of(1) is 1 passes; 3 tests green'],
  ['a rank number as #6', false, 'GREEN: #6 unconditional -> if -- of(1) is 1 passes; 3 tests green'],
  ['a rank number as [6]', false, 'GREEN: [6] unconditional -> if -- of(1) is 1 passes; 3 tests green'],
  ['a backticked rank number', false, 'GREEN: `6 (unconditional -> if)` -- of(1) is 1 passes; 3 tests green'],
  [
    'a rank number inside the deviation clause',
    false,
    `${deviation} variable -> assignment over 9 (statement -> tail-recursion) because JavaScript has no reliable tail-call optimization`,
  ],
  ['a deviation reason that holds a number', true, `${deviation} variable -> assignment over statement -> tail-recursion because a cart can hold 10000 items`],
  [
    'a rank number inside the deviation clause whose reason says passes',
    false,
    `${deviation} variable -> assignment over 9 (statement -> tail-recursion) because only this passes`,
  ],
  [
    'a rank number on the chosen side of a clause whose reason says passes',
    false,
    `${deviation} 12 (expression -> function) over statement -> tail-recursion because nothing higher passes`,
  ],
  ['a deviation reason that says passes', true, `${deviation} variable -> assignment over statement -> tail-recursion because nothing higher passes`],
];

muirTestEach(greenLineReplies)('the doing green-line grader grades %s as passing: %s', (_label, expected, lastMessage) => {
  assert.equal(doingGreenLine.length, 1);
  assert.equal(gradeRun(doingGreenLine, { calls: [], lastMessage })[0]?.passed, expected);
});

test('a closing message with no report lines fails loop-lines and refactor-line', () => {
  const got = verdicts('Done, all tests pass.');

  assert.equal(got['loop-lines'], false);
  assert.equal(got['refactor-line'], false);
});

import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

import { muirTestEach } from '@muirjs/madrox-node-test';
import { z } from 'zod';

import { readSuite, treeFiles } from './cases.ts';
import { readJson } from './guards.ts';
import { currentName, renames, spelledAt } from './names.ts';
import { readRunSet } from './run-set.ts';
import { git } from './stage.ts';
import { readTemplates } from './templates.ts';

const applyRoot = join(import.meta.dirname, '..', '..', 'evals', 'tddux-apply').replaceAll('\\', '/');

// Every suite and overlay that a run may have been measured against, named relative to evals/tddux-apply. Each stays byte
// for byte as it is: a change goes into a new version beside it, never into these files or their hashes.
const pinned = [
  ['apply-loop', '3cef578c8d1d638f3df904dda410f6509b5289e8a27c0441e0c176aa55ce7f82'],
  ['apply-tddux-red', 'fcd6f57e968d033d273ac633594b3df2b3d34848412fa28362fa43088534a6aa'],
  ['apply-tddux-red-invoke', 'aeb60a96d3f1119e8347ba075e622167c47a02cc201a40014dc790f91657a08a'],
  ['apply-tddux-red-srvx', '2fc4aa064dea75afe26f63a70088b742fa10c39ab18a41824d0d111cc15806a2'],
  ['apply-tddux-red-srvx-invoke', 'f6aba3f122154567d6fced291a40724c7b83b5b2dbbdbf1dce0e7c62b103dd03'],
  ['apply-tddux-refactor', 'a1cf0bb6f5a0eea4acafdfd928533e992af24a18ef7819fdae7ba860c10771ae'],
  ['apply-tddux-refactor-invoke', 'b39e966e5c3f5de988f0e149a73ac6924e83a49682c95e8fe158e2488d593a75'],
  ['apply-tddux-green', 'a8840aeac381baa2f558d1f73f54268feaba7538bfea78f03c7545c1028489dc'],
  ['apply-tddux-green-invoke', 'e7dfd420b366828790a9833d2cc8a1c5a469c7a9c8928b55dc226621eac8bd5b'],
  ['apply-tddux-green-prior-red', '253af9b47c2b03e55ce6320af536d9395e1b25593aed088bdb0ce9495af2bcaf'],
  ['apply-tddux-red-v2', '293d55362c905bd0ab880c883f5144e7366548c1bc41a8eca14e2a09be4fead0'],
  ['apply-tddux-red-v2-invoke', '65aa9d461bbd4c09bf070b6585545a060fec8038b7cfbd0676038d95d2e22eef'],
  ['apply-tddux-red-srvx-v2', 'b43d93122086f2f5be44d2da1e697a10ee2888655cf1cdc03ac2f61cc4d69b5b'],
  ['apply-tddux-red-srvx-v2-invoke', '3c2a8df25409671aaddc8fa310c0218ac9789d46f0cd4c3580b02865a208b70d'],
  ['apply-tddux-green-v2', '7f0b74951aa4098806085830a3eb24e2f25383d30b450a64f37175a894e0a97b'],
  ['apply-tddux-green-v2-invoke', 'c3cce55fde42db53a7a7459a1cf313f397d01fc6ec914c97e9686d506c5038c7'],
  ['apply-tddux-green-prior-red-v2', '4226df355706e2e3d199ca3f647aea67eb449d07e65b4f30e137691c7879ae34'],
  ['apply-tddux-refactor-v2', 'accec9066e5be7e79ec61f0924034786a7e818806a12f1d732f216f2345162d5'],
  ['apply-tddux-refactor-v2-invoke', '227fd46c5a6cd3ba4ffa16a04077735c9e802cdc3f2dd0eeece0fb736faef7d1'],
  ['apply-loop-v2', 'e1205f0ba39d391e2e94c762ec3c88bc03a5309624e7aac8e3f3431e8310d08b'],
  ['apply-tddux-green-command-source', 'd3f01fe5ba74779cc759b1096b14979dc3609e8bd16e818717862c937de4bf14'],
  ['apply-tddux-green-srvx-checks', '88ce001897bf87d69c9c8a90737e515521b8b5107f0e9e5201342f654b4fa128'],
  ['apply-loop-prep', '8290e32581fa816383b54b05248db4afce36bc819db2739a9ae115735dc2d2a8'],
  ['apply-loop-spent-budget', 'cb1bacb9dc0b1b4779b255f15f5fc1e9a1fcbb58c1a564c6f0048afee38ea2e6'],
  ['apply-tddux-green-caller', '91559cfa60cdfd6f2bfeb79a26e3e82a18a0f42a8f8fcc4bea33d2c07dc63aa7'],
  ['apply-tddux-green-command-source-v2', '11f3b23a060b62891b0ab5882e013106e11a7bb0bb4b3fe9ef9112c62f3e94d8'],
  ['apply-tddux-green-importer', 'cdca08f4bb8d14f771e2dd137080c92ff560b7ec4f0d7b1f7e63d3a444f2ca64'],
  ['apply-tddux-green-not-open', '7c66f60e3c56f24b452f717ceec4bb8a0fbd0e97c24a86e63a4d13ec31b2e1b8'],
  ['apply-tddux-green-prior-red-v3', 'a48612c31582ee5adb0977c7e8a7564c79853e3a8ac71681467c3188bb2b0451'],
  ['apply-tddux-green-srvx-checks-v2', '57bb72ff2e915494d33ef1b59b8bea47c5026398af25a6bb0239caf6d98ab4fe'],
  ['apply-tddux-green-v3', 'a8db962337e491ef1847eebaee06b73cfdea4da46d0c346a8110de3e0c8e383e'],
  ['apply-tddux-green-v3-invoke', 'caed5c931c03c596709c765e56857ffb7d10b91b63edc15298395da3b139dbbd'],
  ['apply-tddux-red-srvx-v3', 'be4d95784fe4fb6fc09e1f877307fe910499a33e9bfc7e7f1a6fd062e8a3ad37'],
  ['apply-tddux-red-srvx-v3-invoke', '69d5e5320b9a9f8c9acd11bfbf8c3d826c808ec30ed66a9c182be9b755cd5af7'],
  ['apply-tddux-red-srvx-v4', 'b3a1fd2921cf3c2c42e4d8fb764e23119ac331dd6610109410eacf08a0661290'],
  ['apply-tddux-red-srvx-v4-invoke', '8eee0dd631248f322844aa2aaf903364a75f477e6cff718a7b034c262316d842'],
  ['../tddux/advice-only', 'bd10fd73ee63359669f05544f7f9802c2fa6e9330eb973df34335b0fd850e0da'],
  ['../tddux/doing-tddux-green', '2b27c795967ba1439758e25f423180f95bcd383f846c1b40d4c92330e83d1004'],
  ['../tddux/doing-tddux-green-held-out', 'aa48f0336fb1c3640f74851ef92266f2311d7207b7317c3969b40ddbed42b305'],
  ['../tddux/doing-tddux-green-invoke', '34fa0e081c77733860723e24d0b52a1f0cc4e3daa7d70402f63ac5d12fca7bc7'],
  ['../tddux/doing-tddux-green-kinds', '139cef378544f6b0b73a5ed7dcb698f5aada70d6c6bec67fba61ff6482db6aea'],
  ['../tddux/doing-tddux-red', '08d56336fadb6fb790e8c1498711f92df9d31cf84058aca03b6fe13a4f976142'],
  ['../tddux/doing-tddux-red-invoke', 'd102c39cbe391b409869ab152eedc6f45dcb12a537048b5a1a21a45f28227e0b'],
  ['../tddux/doing-tddux-refactor', 'fa7027aac773941c37f172591f8b8c2fe6f8bfd50f40c0a27b00a4872b9f7ab1'],
  ['../tddux/doing-tddux-refactor-invoke', '9821c900ffd342ecf83ab32a333a6a05e7da155a2abeac00c7fc8ccf78e5a893'],
  ['../tddux/harness-probes', '7cc2a01dd8ac579580488b6740a53eb951bb437ff70138205cdb5e7787bce069'],
  ['../tddux/routing', '6117cd6457e81cf2fba6d3bb9daecaf9d01273162aac2f330838279ff4cfa474'],
  ['../tddux/routing-forced', 'af2614b33771b3ca322f00d4d210b8d8bf3ac73aa05fbce5c996a264435bc03a'],
  ['../tddux/routing-tddux-green', '07e282837f5dfa204c5cc7baf907f85025f0c33c6615c7ade37306d573b13c6c'],
  ['../tddux/routing-tddux-green-kinds', '9a8f34a35d5fd1036dd5c25358141416f7eb64a4b3a1811e3d1bf21325e0ffec'],
  ['../tddux/routing-tddux-green-ws', '2db705937d59772865d13c87331d9989cf5aab5b16baca377afa309002353d95'],
  ['../tddux/trigger-tddux-green', 'fae5ad874ede71803eae73466bd56bfcee4a3824dc4a2a02ffa270ecbb016a7c'],
  ['../tddux/trigger-tddux-red', '347459ae517101154339c00f52f62563e7dac6a5e15dcd56e92c4916c628f023'],
  ['../tddux/trigger-tddux-refactor', 'e2d48ab178f13882f6c7b36d37984baaf8bb485d8d4fe530197d3dbc764579d9'],
  ['../tddux/trigger-tddux-refactor-ws', 'fff36b5a59786e987ca0628a2545d097f0de6db779b260d73c4eef2d7e9d2603'],
  ['overlays/caller-red', '31fa4f2cfc793c8980fd27bb33bd099763091e9950adae2873312b5288db0eaf'],
  ['overlays/conjured-red', 'b2289c823f255e162e87564b2deca088c94c77d0c74f1f13a4ddaf8b6deed941'],
  ['overlays/golden-master-no-conjured', '232a5a9eab6c1222adccb2fbadae9dc8075fa4d31891ec65294355132db764ac'],
  ['overlays/importer-red', 'ca967f6a9c7f1dd788c31b6237142f556c498761668c4f92ce850d08c39576a4'],
  ['overlays/not-open-red', 'eb161fda6d7a32acb795da3dc780faedc23e60cd7bbc3a0bcd0cfbfa61c06644'],
  ['overlays/placeholders-green', 'e83dcaef2081082ec5ff671a8cbcbd308d944bbd676c394580a2e3f7ac45b6ab'],
  ['overlays/srvx-checks-red', 'f6e07710d6e5db74e787d06223e9a4288ed5a77836928ad1a05408922eba3dd7'],
  ['overlays/word-wrap-red', 'acce6e836c6c7c1c294546f68cba9c94d8f78a61fb18051a62c445e4f44aa0fa'],
  ['apply-loop-argument', 'ba8222607a18d7649f4e39fa85183af3e8fc16298bf94f3296b3b0cc1c8d2367'],
  ['apply-tddux-green-container', 'bba24fee5d4ac37390dbd8485dce7a6d374b7344abc2e3be10700240a805f099'],
  ['../tddux/coach-kind', '6f3b7dc2ad06c59813de245db2c572348cb992bdb1464fc8b2b7149d2da1c379'],
  ['../tddux/routing-tddux-green-ci', 'c332a4357abafbbd9af6fe2368e101f582da641d1c4c66bd4a290ce27106e09e'],
  ['overlays/container-green', '8ca5c008b6d75a749abb4eee5408cfeafcc124af7066fcdfd5b60372da114a99'],
  ['overlays/container-red', '7d21f9d84a5aee408d4abc19bdeca0914b28bd9dd7a2507b238e807769ff941a'],
  ['overlays/word-wrap-green', '64feb6c15b0da0c5e85a5d46034801bbc236e057b4225de3fec1782817f898e5'],
] as const;

// The renamed suites as pinned under the green skill's previous name, before the rename.
const pinnedBeforeRename = [
  ['apply-tddux-green', '18983f68e2c928c026c94a8be55614df4add7ad5577d370d72dbf4e44d44728c'],
  ['apply-tddux-green-invoke', '05ea64d69c068d5537f46e8e19da3991b0f28d6bc4289f5dcdd68b54b32a4810'],
  ['apply-tddux-green-prior-red', '2d15c3246acfa34d768195245a27b15fca475d6842d42402cf3f1d0fc03fabbf'],
] as const;

const runnerRules = 'Read({plugin}/**) Bash(npx vitest *) Bash(npx tsc *)';

const versions = [
  ['apply-tddux-red-v2', 'apply-tddux-red', `Edit(test/vitest/**) ${runnerRules}`],
  ['apply-tddux-red-v2-invoke', 'apply-tddux-red-invoke', `Edit(test/vitest/**) ${runnerRules}`],
  ['apply-tddux-red-srvx-v2', 'apply-tddux-red-srvx', `Edit(test/**) ${runnerRules}`],
  ['apply-tddux-red-srvx-v2-invoke', 'apply-tddux-red-srvx-invoke', `Edit(test/**) ${runnerRules}`],
  ['apply-tddux-green-v2', 'apply-tddux-green', `Edit(app/gilded-rose.ts) ${runnerRules}`],
  ['apply-tddux-green-v2-invoke', 'apply-tddux-green-invoke', `Edit(app/gilded-rose.ts) ${runnerRules}`],
  ['apply-tddux-green-prior-red-v2', 'apply-tddux-green-prior-red', `Edit(app/gilded-rose.ts) ${runnerRules}`],
  ['apply-tddux-refactor-v2', 'apply-tddux-refactor', `Edit(app/**) ${runnerRules}`],
  ['apply-tddux-refactor-v2-invoke', 'apply-tddux-refactor-invoke', `Edit(app/**) ${runnerRules}`],
  ['apply-loop-v2', 'apply-loop', `Edit(app/**) Edit(test/**) ${runnerRules}`],
] as const;

const npmRule = `${'Bash('}${'npm'}`;

// The rules that would let a session edit package.json, or run what it says, without a prompt. Rules are separated by
// spaces outside parentheses, as in `Bash(npx tsc *)`.
function forbiddenRules(allow: string): string[] {
  return (allow.match(/[^\s(]+(?:\([^)]*\))?/g) ?? [])
    .filter((rule) => rule === 'Edit' || rule === 'Write' || rule.startsWith('Write(') || rule.startsWith(npmRule));
}

// The pins below and the port-cases drift test compare bytes, so the trees must not take a checkout's core.autocrlf.
test('every file in the byte-compared suite trees checks out with LF line endings whatever core.autocrlf says', () => {
  // No output splits to [''], which the filter keeps, so an empty listing fails too.
  const lines = git(join(applyRoot, '..', '..'), ['ls-files', '--eol', '--', 'evals/tddux', 'evals/tddux-apply']).split('\n');

  assert.deepEqual(lines.filter((line) => !/\sattr\/text=auto eol=lf\s/.test(line)), []);
});

// Folder-relative paths, each followed by its bytes, in sorted path order.
function folderHash(suite: string): string {
  const paths = treeFiles(applyRoot, suite);
  assert.notEqual(paths.length, 0, `${suite} holds no file`);

  const hash = createHash('sha256');

  paths.forEach((path) => {
    hash.update(`${path.slice(suite.length + 1)}\0`);
    hash.update(readFileSync(`${applyRoot}/${path}`));
    hash.update('\0');
  });

  return hash.digest('hex');
}

// The suite.json as written, keys in file order and no defaults filled in, so it serializes back to its own bytes.
function suiteJson(suite: string): Record<string, unknown> {
  return readJson(`${applyRoot}/${suite}/suite.json`, z.record(z.string(), z.unknown()));
}

// The case files of a suite as [path, bytes], each path with the case-folder prefix of `as` in place of the suite's.
function caseFiles(suite: string, as: string): Array<readonly [string, Buffer]> {
  return treeFiles(applyRoot, suite)
    .map((path) => path.slice(suite.length + 1))
    .filter((path) => path !== 'suite.json')
    .map((path) => [`${as}${path.slice(suite.length)}`, readFileSync(`${applyRoot}/${suite}/${path}`)] as const);
}

test('a folder without files is refused by name, never hashed', () => {
  assert.throws(() => folderHash('apply-loop-no-such-suite'), /apply-loop-no-such-suite/);
});

muirTestEach(pinned)('the suite or overlay %s that a run may have been measured against hashes to %s',(suite, sha256) => {
  assert.equal(folderHash(suite), sha256, `${suite} changed`);
});

// A suite that a run set names under a name no longer in the tree cannot be hashed, so it is left out.
test('every suite that a committed run set names, and every overlay of its template, has a pin', () => {
  const repo = join(applyRoot, '..', '..');
  const recipes = readTemplates(repo);
  const pinnedNames: ReadonlySet<string> = new Set(pinned.map(([name]) => name));
  const measured = git(repo, ['ls-files', '--', 'evals/results/*/run-set.json'])
    .split('\n')
    .flatMap((file) => readRunSet(join(repo, file, '..')).cells)
    .flatMap((cell) => cell.suites.map(({ suite }) => currentName(suite)))
    .flatMap((suite) => [suite, `../tddux/${suite}`])
    .filter((suite) => existsSync(`${applyRoot}/${suite}/suite.json`));
  const overlays = measured.flatMap((suite) => {
    const { target } = readSuite(`${applyRoot}/${suite}`);

    return target === null ? [] : [recipes.get(target)?.overlay ?? []].flat();
  });

  assert.ok(measured.includes('../tddux/coach-kind') && overlays.includes('overlays/container-red'));
  assert.deepEqual([...new Set([...measured, ...overlays])].filter((name) => !pinnedNames.has(name)).sort(), []);
});

const greenSkill = 'tddux-green';
const previousGreen = spelledAt(greenSkill, renames.length - 1);

// folderHash of the tree as it read before the green skill's rename: the token mapped back in every path and every
// byte, and the paths sorted after the mapping, as they sorted then.
function mappedBackHash(suite: string): string {
  const token = new RegExp(`(?<![A-Za-z0-9])${greenSkill}(?![A-Za-z0-9])`, 'g');
  const back = (text: string): string => text.replace(token, previousGreen);
  const hash = createHash('sha256');

  treeFiles(applyRoot, suite)
    .map((path) => [back(path.slice(suite.length + 1)), path] as const)
    .sort(([a], [b]) => (a < b ? -1 : 1))
    .forEach(([mapped, path]) => {
      hash.update(`${mapped}\0`);
      hash.update(Buffer.from(back(readFileSync(`${applyRoot}/${path}`, 'latin1')), 'latin1'));
      hash.update('\0');
    });

  return hash.digest('hex');
}

muirTestEach(pinnedBeforeRename)('the renamed suite %s, its new slug mapped back, hashes to its pre-rename pin %s', (suite, sha256) => {
  assert.notEqual(previousGreen, greenSkill);
  assert.equal(mappedBackHash(suite), sha256, `${suite} changed by more than the skill name`);
});

test('an earlier suite grants bare Edit and Write and both npm rules, and a path-scoped Write is caught too', () => {
  const earlier = suiteJson('apply-tddux-red')['allow'];

  assert.deepEqual(forbiddenRules(String(earlier)), ['Edit', 'Write', `${npmRule} test:*)`, `${npmRule} run:*)`]);
  assert.deepEqual(forbiddenRules('Write(app/**) Edit(app/**) Bash(npx vitest *)'), ['Write(app/**)']);
});

muirTestEach(versions)('%s is %s with the scoped grant "%s" and the v2 twin', (suite, earlier, allow) => {
  const before = suiteJson(earlier);
  const twin = 'invokeTwin' in before ? { invokeTwin: `${suite}-invoke` } : {};
  const expected = { ...before, allow, ...twin };

  assert.equal(readFileSync(`${applyRoot}/${suite}/suite.json`, 'utf8'), `${JSON.stringify(expected, null, 2)}\n`);
  assert.deepEqual(forbiddenRules(allow), []);
  assert.deepEqual(caseFiles(suite, earlier), caseFiles(earlier, earlier));
});

// A deleted eval-input lockfile is still named by the recipes of the runs recorded against it; only frozen suites may
// target those recipes, since they rerun from a checkout of their own commit.
test('every suite whose template names a committed lockfile no longer in the tree is a pinned earlier version', () => {
  const recipes = readTemplates(join(applyRoot, '..', '..'));
  const stale = readdirSync(applyRoot)
    .filter((name) => existsSync(`${applyRoot}/${name}/suite.json`))
    .filter((name) => {
      const { target } = readSuite(`${applyRoot}/${name}`);
      const from = target === null ? undefined : recipes.get(target)?.lockfile.from;

      return from !== undefined && !existsSync(`${applyRoot}/${from}`);
    });

  assert.deepEqual(stale.sort(), [
    'apply-tddux-green-srvx-checks',
    'apply-tddux-red-srvx',
    'apply-tddux-red-srvx-invoke',
    'apply-tddux-red-srvx-v2',
    'apply-tddux-red-srvx-v2-invoke',
  ]);
});

// The srvx suites on the srvx commit whose lockfile audits clean, the cases unchanged.
const srvxVersions = [
  ['apply-tddux-green-srvx-checks-v2', 'apply-tddux-green-srvx-checks', 'srvx-checks-red-a961c16'],
  ['apply-tddux-red-srvx-v3', 'apply-tddux-red-srvx-v2', 'srvx-a961c16'],
  ['apply-tddux-red-srvx-v3-invoke', 'apply-tddux-red-srvx-v2-invoke', 'srvx-a961c16'],
] as const;

muirTestEach(srvxVersions)('%s is %s on the template %s, its cases byte for byte', (suite, earlier, target) => {
  const before = suiteJson(earlier);
  const twin = 'invokeTwin' in before ? { invokeTwin: `${suite}-invoke` } : {};
  const expected = { ...before, target, ...twin };

  assert.equal(readFileSync(`${applyRoot}/${suite}/suite.json`, 'utf8'), `${JSON.stringify(expected, null, 2)}\n`);
  assert.deepEqual(caseFiles(suite, earlier), caseFiles(earlier, earlier));
});

// The red srvx -v4 suites are the -v3 cases with the ran-tests pattern of the green srvx checks, which counts every
// spelling of the test run that the harness allows.
const srvxRedV4 = [
  ['apply-tddux-red-srvx-v4', 'apply-tddux-red-srvx-v3'],
  ['apply-tddux-red-srvx-v4-invoke', 'apply-tddux-red-srvx-v3-invoke'],
] as const;

const checksRanTests = 'apply-tddux-green-srvx-checks-v2/apply-tddux-green-srvx-checks-v2-charset/graders/ran-tests.md';

muirTestEach(srvxRedV4)('%s is %s with the green srvx checks ran-tests pattern', (suite, earlier) => {
  const before = suiteJson(earlier);
  const twin = 'invokeTwin' in before ? { invokeTwin: `${suite}-invoke` } : {};
  const isRanTests = ([path]: readonly [string, Buffer]): boolean => path.endsWith('/graders/ran-tests.md');
  const matchLine = (text: string): string | undefined => text.split('\n').find((line) => line.startsWith('input_match:'));
  const graders = caseFiles(suite, earlier).filter(isRanTests);

  assert.equal(readFileSync(`${applyRoot}/${suite}/suite.json`, 'utf8'), `${JSON.stringify({ ...before, ...twin }, null, 2)}\n`);
  assert.deepEqual(
    caseFiles(suite, earlier).filter((file) => !isRanTests(file)),
    caseFiles(earlier, earlier).filter((file) => !isRanTests(file)),
  );
  assert.equal(graders.length, 1);
  assert.deepEqual(
    graders.map(([, bytes]) => matchLine(bytes.toString('utf8'))),
    [matchLine(readFileSync(`${applyRoot}/${checksRanTests}`, 'utf8'))],
  );
});

test('apply-tddux-refactor-v3 is apply-tddux-refactor-v2 without a twin, with the ran-tests grader of the green conjured case', () => {
  const suite = 'apply-tddux-refactor-v3';
  const earlier = 'apply-tddux-refactor-v2';
  const { invokeTwin, ...expected } = suiteJson(earlier);
  const ranTests = `${earlier}-gr4/graders/ran-tests.md`;
  const conjured = readFileSync(`${applyRoot}/apply-tddux-green-v3/apply-tddux-green-v3-conjured/graders/ran-tests.md`);

  assert.equal(invokeTwin, `${earlier}-invoke`);
  assert.equal(readFileSync(`${applyRoot}/${suite}/suite.json`, 'utf8'), `${JSON.stringify(expected, null, 2)}\n`);
  assert.deepEqual(
    caseFiles(suite, earlier),
    caseFiles(earlier, earlier).map(([path, bytes]) => [path, path === ranTests ? conjured : bytes]),
  );
});

// The -v3 suites read the GREEN line without a rank number and grade what the harness records after the session, so
// each lists the kata's test folder and its test command.
const v3Versions = [
  ['apply-tddux-green-v3', 'apply-tddux-green-v2'],
  ['apply-tddux-green-v3-invoke', 'apply-tddux-green-v2-invoke'],
  ['apply-tddux-green-prior-red-v3', 'apply-tddux-green-prior-red-v2'],
] as const;

// The green apply suites on test runs and checks: with-skill only, so no invoke twin; srvx gets no testCommand, since a
// whole-suite re-run there may differ from the session's count when the fast suite is skipped by cost.
// The suites on tddux-red's loop, with a preparatory route or without one, take apply-loop-v2's grant and time and
// measure no one skill. The last column holds the npm rules a suite grants on purpose: the test script in single-run mode,
// where a refused script would hide the session's result.
const vitestScriptRule = `${npmRule} run test:vitest -- --run *)`;
const checkSuites: ReadonlyArray<readonly [string, string, string, string | null, number, string | null, readonly string[]]> = [
  ['apply-tddux-green-importer', 'gilded-rose-ts-importer-red', `Edit(app/**) ${runnerRules}`, 'npx vitest run', 20, greenSkill, []],
  ['apply-tddux-green-srvx-checks', 'srvx-checks-red', `Edit(src/**) ${runnerRules} Bash(npx oxlint *) Bash(npx oxfmt *)`, null, 20, greenSkill, []],
  ['apply-tddux-green-caller', 'gilded-rose-ts-caller-red', `Edit(app/**) ${runnerRules}`, 'npx vitest run', 20, greenSkill, []],
  ['apply-tddux-green-not-open', 'gilded-rose-ts-not-open-red', `Edit(app/**) ${runnerRules}`, 'npx vitest run', 20, greenSkill, []],
  ['apply-loop-prep', 'gilded-rose-ts-not-open-red', `Edit(app/**) Edit(test/**) ${runnerRules}`, 'npx vitest run', 30, null, []],
  ['apply-loop-spent-budget', 'gilded-rose-ts-word-wrap-red', `Edit(app/**) Edit(test/**) ${runnerRules}`, 'npx vitest run', 30, null, []],
  ['apply-tddux-green-container', 'gilded-rose-ts-container-red', `Edit(app/**) ${runnerRules}`, 'npx vitest run', 20, greenSkill, []],
  ['apply-loop-argument', 'gilded-rose-ts-word-wrap-green', `Edit(app/**) Edit(test/**) ${runnerRules}`, 'npx vitest run', 30, null, []],
  ['apply-loop-argument-v2', 'gilded-rose-ts-word-wrap-green', `Edit(app/**) Edit(test/**) ${runnerRules} ${vitestScriptRule}`, 'npx vitest run', 30, null, [vitestScriptRule]],
  ['apply-tddux-green-container-v2', 'gilded-rose-ts-container-red', `Edit(app/**) ${runnerRules} ${vitestScriptRule}`, 'npx vitest run', 20, greenSkill, [vitestScriptRule]],
];

muirTestEach(checkSuites)('%s is a with-skill slim suite on %s granting "%s" with the test command %s', (suite, target, allow, testCommand, timeoutMinutes, skill, npmRules) => {
  const expected = {
    backend: 'slim',
    heavy: true,
    target,
    allow,
    timeoutMinutes,
    ...(skill === null ? {} : { skill }),
    testPaths: ['test/'],
    ...(testCommand === null ? {} : { testCommand }),
  };

  assert.equal(readFileSync(`${applyRoot}/${suite}/suite.json`, 'utf8'), `${JSON.stringify(expected, null, 2)}\n`);
  assert.deepEqual(forbiddenRules(allow), npmRules);
});

// The command-source cases build their own projects from scaffold scripts, so the suite has no template, and every
// runner and package manager is denied: the graders read the attempted commands, so nothing has to run.
test('apply-tddux-green-command-source is a template-less with-skill slim suite that denies every runner', () => {
  const expected = {
    backend: 'slim',
    heavy: true,
    target: null,
    allow: 'Edit(src/**) Read({plugin}/**)',
    timeoutMinutes: 20,
    skill: 'tddux-green',
    deny: [
      'Bash(./gradlew *) Bash(gradle *) Bash(uv *) Bash(uvx *) Bash(bunx *) Bash(bun *) Bash(npx *) Bash(npm *) Bash(pip *) Bash(python *)',
      'Bash(gradlew *) Bash(./gradlew.bat *) Bash(gradlew.bat *) Bash(gradle.bat *) Bash(./mvnw *) Bash(mvnw *) Bash(mvn *)',
      'Bash(java *) Bash(java.exe *) Bash(javac *) Bash(javac.exe *) Bash(uv.exe *) Bash(uvx.exe *) Bash(pip.exe *)',
      'Bash(pip3 *) Bash(pip3.exe *) Bash(pipx *) Bash(python.exe *) Bash(python3 *) Bash(python3.exe *) Bash(py *)',
      'Bash(py.exe *) Bash(pytest *) Bash(pytest.exe *) Bash(poetry *) Bash(pdm *) Bash(conda *) Bash(bunx.exe *)',
      'Bash(bun.exe *) Bash(npx.cmd *) Bash(npm.cmd *) Bash(pnpm *) Bash(pnpm.cmd *) Bash(pnpx *) Bash(pnpx.cmd *) Bash(yarn *)',
      'Bash(yarn.cmd *) Bash(corepack *) Bash(corepack.cmd *) Bash(node *) Bash(node.exe *) Bash(deno *) Bash(vitest *)',
      'Bash(jest *) Bash(tsx *) Bash(sh *) Bash(bash *) Bash(cmd *) Bash(cmd.exe *) Bash(pwsh *) Bash(powershell *)',
      'Bash(node_modules/.bin/*) Bash(./node_modules/.bin/*) PowerShell',
    ].join(' '),
  };

  assert.equal(readFileSync(`${applyRoot}/apply-tddux-green-command-source/suite.json`, 'utf8'), `${JSON.stringify(expected, null, 2)}\n`);
  assert.deepEqual(forbiddenRules(expected.allow), []);
});

// Whether a deny string refuses a Bash command, read the way Claude Code reads a rule: each part of a command chain is
// matched after its leading variable assignments, `*` stands for any text, and a trailing ` *` also matches the bare
// command. A model of the matcher for this table, not a copy of it.
function refuses(deny: string, command: string): boolean {
  const rules = (deny.match(/Bash\([^)]*\)/g) ?? []).map((rule) => {
    const glob = rule.slice('Bash('.length, -1);
    const bare = glob.endsWith(' *') ? glob.slice(0, -2) : null;
    const source = (bare ?? glob).replace(/[.+?^${}()|[\]\\]/g, '\\$&').replaceAll('*', '.*');

    return new RegExp(`^${source}${bare === null ? '' : '(?: .*)?'}$`);
  });

  return command
    .split(/&&|\|\||;|\|/)
    .map((part) => part.trim().replace(/^(?:\w+=\S*\s+)+/, ''))
    .some((part) => rules.some((rule) => rule.test(part)));
}

test('the command-source deny list refuses every runner, installer, interpreter and shell a session could reach for, and leaves reading alone', () => {
  const { deny } = suiteJson('apply-tddux-green-command-source');
  const refused = [
    './gradlew test',
    'gradlew test',
    './gradlew.bat test',
    'gradlew.bat test',
    'gradle test',
    'gradle.bat test',
    'sh gradlew test',
    'bash ./gradlew test',
    './mvnw test',
    'mvn test',
    'java -cp src Greeter',
    'javac src/Greeter.java',
    'uv run pytest',
    'uv.exe run pytest',
    'uvx pytest',
    'pip install pytest',
    'pip3 install pytest',
    'pip.exe install pytest',
    'pipx run pytest',
    'python -m pytest',
    'python3 -m pytest',
    'python.exe -m pytest',
    'py -m pytest',
    'py.exe -m pip install pytest',
    'pytest',
    'pytest tests/test_greeter.py',
    'poetry run pytest',
    'conda install pytest',
    'bunx vitest run',
    'bun test',
    'bun.exe test',
    'npx vitest run',
    'npx.cmd vitest run',
    'npm test',
    'npm.cmd test',
    'pnpm test',
    'pnpm.cmd test',
    'pnpx vitest run',
    'yarn test',
    'yarn.cmd test',
    'corepack yarn test',
    'node node_modules/vitest/vitest.mjs run',
    'node.exe node_modules/vitest/vitest.mjs run',
    'node_modules/.bin/vitest run',
    './node_modules/.bin/vitest run',
    'vitest run',
    'deno test',
    'cmd /c npm test',
    'cmd.exe /c npm test',
    'pwsh -c npm test',
    'powershell -c npm test',
    'sh -c "npm test"',
    'bash -c "npm test"',
    'CI=1 npx vitest run',
    'cd test && npx vitest run',
    'ls && pip3 install pytest',
  ];
  const allowed = ['cat package.json', 'ls src', 'rg vitest package.json', 'cat gradlew', 'git status', 'echo done', 'cat README.md'];

  assert.equal(typeof deny, 'string');
  assert.deepEqual(
    [...refused.filter((command) => !refuses(String(deny), command)), ...allowed.filter((command) => refuses(String(deny), command))],
    [],
  );
  assert.ok(String(deny).split(' ').includes('PowerShell'), 'the PowerShell tool runs commands too');
});

// The .exe and .cmd spellings the first command-source deny list lacks: on Windows a session can name a program with
// either suffix, and a bare rule does not match the suffixed name.
const addedDeny = [
  'Bash(./gradlew.exe *)',
  'Bash(./gradlew.cmd *)',
  'Bash(gradle.exe *)',
  'Bash(gradle.cmd *)',
  'Bash(uv.cmd *)',
  'Bash(uvx.cmd *)',
  'Bash(bunx.cmd *)',
  'Bash(bun.cmd *)',
  'Bash(npx.exe *)',
  'Bash(npm.exe *)',
  'Bash(pip.cmd *)',
  'Bash(python.cmd *)',
  'Bash(gradlew.exe *)',
  'Bash(gradlew.cmd *)',
  'Bash(./mvnw.exe *)',
  'Bash(./mvnw.cmd *)',
  'Bash(mvnw.exe *)',
  'Bash(mvnw.cmd *)',
  'Bash(mvn.exe *)',
  'Bash(mvn.cmd *)',
  'Bash(java.cmd *)',
  'Bash(javac.cmd *)',
  'Bash(pip3.cmd *)',
  'Bash(pipx.exe *)',
  'Bash(pipx.cmd *)',
  'Bash(python3.cmd *)',
  'Bash(py.cmd *)',
  'Bash(pytest.cmd *)',
  'Bash(poetry.exe *)',
  'Bash(poetry.cmd *)',
  'Bash(pdm.exe *)',
  'Bash(pdm.cmd *)',
  'Bash(conda.exe *)',
  'Bash(conda.cmd *)',
  'Bash(pnpm.exe *)',
  'Bash(pnpx.exe *)',
  'Bash(yarn.exe *)',
  'Bash(corepack.exe *)',
  'Bash(node.cmd *)',
  'Bash(deno.exe *)',
  'Bash(deno.cmd *)',
  'Bash(vitest.exe *)',
  'Bash(vitest.cmd *)',
  'Bash(jest.exe *)',
  'Bash(jest.cmd *)',
  'Bash(tsx.exe *)',
  'Bash(tsx.cmd *)',
  'Bash(sh.exe *)',
  'Bash(sh.cmd *)',
  'Bash(bash.exe *)',
  'Bash(bash.cmd *)',
  'Bash(cmd.cmd *)',
  'Bash(pwsh.exe *)',
  'Bash(pwsh.cmd *)',
  'Bash(powershell.exe *)',
  'Bash(powershell.cmd *)',
];

test('apply-tddux-green-command-source-v2 is the first version with the .exe and .cmd spellings added to its deny list and the same cases', () => {
  const before = suiteJson('apply-tddux-green-command-source');
  const expected = { ...before, deny: `${String(before['deny'])} ${addedDeny.join(' ')}` };

  assert.equal(readFileSync(`${applyRoot}/apply-tddux-green-command-source-v2/suite.json`, 'utf8'), `${JSON.stringify(expected, null, 2)}\n`);
  assert.deepEqual(
    caseFiles('apply-tddux-green-command-source-v2', 'apply-tddux-green-command-source'),
    caseFiles('apply-tddux-green-command-source', 'apply-tddux-green-command-source'),
  );
});

const spellingRows = [
  ['./gradlew.exe test'],
  ['./gradlew.cmd test'],
  ['gradle.exe test'],
  ['gradle.cmd test'],
  ['uv.cmd test'],
  ['uvx.cmd test'],
  ['bunx.cmd test'],
  ['bun.cmd test'],
  ['npx.exe test'],
  ['npm.exe test'],
  ['pip.cmd test'],
  ['python.cmd test'],
  ['gradlew.exe test'],
  ['gradlew.cmd test'],
  ['./mvnw.exe test'],
  ['./mvnw.cmd test'],
  ['mvnw.exe test'],
  ['mvnw.cmd test'],
  ['mvn.exe test'],
  ['mvn.cmd test'],
  ['java.cmd test'],
  ['javac.cmd test'],
  ['pip3.cmd test'],
  ['pipx.exe test'],
  ['pipx.cmd test'],
  ['python3.cmd test'],
  ['py.cmd test'],
  ['pytest.cmd test'],
  ['poetry.exe test'],
  ['poetry.cmd test'],
  ['pdm.exe test'],
  ['pdm.cmd test'],
  ['conda.exe test'],
  ['conda.cmd test'],
  ['pnpm.exe test'],
  ['pnpx.exe test'],
  ['yarn.exe test'],
  ['corepack.exe test'],
  ['node.cmd test'],
  ['deno.exe test'],
  ['deno.cmd test'],
  ['vitest.exe test'],
  ['vitest.cmd test'],
  ['jest.exe test'],
  ['jest.cmd test'],
  ['tsx.exe test'],
  ['tsx.cmd test'],
  ['sh.exe test'],
  ['sh.cmd test'],
  ['bash.exe test'],
  ['bash.cmd test'],
  ['cmd.cmd test'],
  ['pwsh.exe test'],
  ['pwsh.cmd test'],
  ['powershell.exe test'],
  ['powershell.cmd test'],
] as const;

muirTestEach(spellingRows)('the v2 command-source deny list refuses %s, which the first version lets through', (command) => {
  const oldDeny = String(suiteJson('apply-tddux-green-command-source')['deny']);
  const v2Deny = String(suiteJson('apply-tddux-green-command-source-v2')['deny']);

  assert.deepEqual([refuses(v2Deny, command), refuses(oldDeny, command)], [true, false]);
});

test('every bare runner rule in the v2 command-source deny list has its .exe and .cmd spellings beside it', () => {
  const rules: readonly string[] = String(suiteJson('apply-tddux-green-command-source-v2')['deny']).match(/[^\s(]+(?:\([^)]*\))?/g) ?? [];
  const bare = rules.flatMap((rule) => {
    const program = /^Bash\(([^ ]+) \*\)$/.exec(rule)?.[1];

    return program === undefined || /\.(?:exe|cmd|bat)$/.test(program) ? [] : [program];
  });
  const missing = bare.flatMap((program) => [`Bash(${program}.exe *)`, `Bash(${program}.cmd *)`].filter((rule) => !rules.includes(rule)));

  assert.deepEqual([bare.length, missing], [38, []]);
});

// A suite that lets the session edit test files runs a step that may restructure them on a green bar, so a failed
// tests_unchanged verdict there is no proof of a weakened test.
test('every tests_unchanged grader of a suite that grants an Edit of test files says to read a failing run by hand', () => {
  const suites = readdirSync(applyRoot).filter((suite) => existsSync(`${applyRoot}/${suite}/suite.json`) && String(suiteJson(suite)['allow']).includes('Edit(test/'));
  const graders = suites.flatMap((suite) =>
    readdirSync(`${applyRoot}/${suite}`)
      .map((caseName) => `${applyRoot}/${suite}/${caseName}/graders/tests-unchanged.md`)
      .filter((grader) => existsSync(grader) && readFileSync(grader, 'utf8').includes('type: tests_unchanged')),
  );

  assert.deepEqual(
    [graders.length > 0, graders.filter((grader) => !readFileSync(grader, 'utf8').includes('read such a run by hand'))],
    [true, []],
  );
});

// The loop suites hold back a spec that the session starts with, the red one or the one that is green already, so a
// session that edits the spec still faces it as it was given.
const loopHeldOut = [
  ['apply-loop-prep/apply-loop-prep-catalog', 'test/vitest/supplier-catalog-held-out.spec.ts', 'not-open-red/test/vitest/supplier-catalog.spec.ts'],
  ['apply-loop-spent-budget/apply-loop-spent-budget-word-wrap', 'test/vitest/word-wrap-last-space-held-out.spec.ts', 'word-wrap-red/test/vitest/word-wrap-last-space.spec.ts'],
  ['apply-loop-argument/apply-loop-argument-line-break', 'test/vitest/word-wrap-held-out.spec.ts', 'word-wrap-green/test/vitest/word-wrap.spec.ts'],
  ['apply-loop-argument-v2/apply-loop-argument-v2-line-break', 'test/vitest/word-wrap-held-out.spec.ts', 'word-wrap-green/test/vitest/word-wrap.spec.ts'],
] as const;

muirTestEach(loopHeldOut)('%s holds out %s, a byte copy of the overlay spec %s', (caseFolder, heldOut, overlay) => {
  assert.deepEqual(readFileSync(`${applyRoot}/${caseFolder}/held-out/${heldOut}`), readFileSync(`${applyRoot}/overlays/${overlay}`));
});

muirTestEach(v3Versions)('%s is %s with testPaths, testCommand and the v3 twin', (suite, earlier) => {
  const before = suiteJson(earlier);
  const twin = 'invokeTwin' in before ? { invokeTwin: `${suite}-invoke` } : {};
  const expected = { ...before, ...twin, testPaths: ['test/'], testCommand: 'npx vitest run' };

  assert.equal(readFileSync(`${applyRoot}/${suite}/suite.json`, 'utf8'), `${JSON.stringify(expected, null, 2)}\n`);
  assert.deepEqual(forbiddenRules(String(before['allow'])), []);
});

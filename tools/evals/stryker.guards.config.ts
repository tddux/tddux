// Mutation testing of the guards' decision modules: the plugin's git-undo guard and this repository's oracle-firewall
// mod. Repository-only; nothing here ships with the plugin. From tools/evals: npx stryker run stryker.guards.config.ts
import { cpSync, mkdirSync, readdirSync, rmSync } from 'node:fs';
import { muirProteusJsMutators } from '@muirjs/proteus-js';
import { muirProteusNodeMutators } from '@muirjs/proteus-node';
import { base } from './stryker.base.ts';

const guards = [
  { name: 'tddux', hooks: '../../plugins/tddux/hooks/' },
  { name: 'oracle-firewall', hooks: '../../.claude/mods/oracle-firewall/hooks/' },
] as const;

// Stryker's sandbox is a copy of this folder, so a file outside it is never mutated.
const copies = new URL('dist/guards/', import.meta.url);

rmSync(copies, { recursive: true, force: true });

// Every module but the adapter the engine loads, which imports the engine's types.
const copied = guards.flatMap(({ name, hooks }) => {
  const source = new URL(hooks, import.meta.url);
  const target = new URL(`${name}/`, copies);

  mkdirSync(target, { recursive: true });

  return readdirSync(source)
    .filter((file) => file.endsWith('.ts') && !file.startsWith('register.'))
    .map((file) => {
      cpSync(new URL(file, source), new URL(file, target));

      return `dist/guards/${name}/${file}`;
    });
});

await muirProteusNodeMutators({ extended: true, experimental: true });
await muirProteusJsMutators({ extended: true, experimental: true });

export default {
  ...base,
  muirSirynNodeTest: { testFiles: copied.filter((file) => file.endsWith('.test.ts')) },
  tsconfigFile: 'tsconfig.guards-mutation.json',
  // known-misses.ts holds test rows, not decisions.
  mutate: ['dist/guards/**/*.ts', '!dist/guards/**/*.test.ts', '!dist/guards/tddux/known-misses.ts'],
  incrementalFile: 'reports/stryker-incremental/guards.json',
  htmlReporter: { fileName: 'reports/mutation/guards.html' },
  jsonReporter: { fileName: 'reports/mutation/guards.json' },
};

import assert from 'node:assert/strict';
import { readdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';
import { test } from 'node:test';

import { renames } from './names.ts';

const plugin = join(import.meta.dirname, '..', '..', 'plugins', 'tddux');
// Every name a rename retired; check-names.ts polices only the lz tokens, so the later generations need this guard.
const retired = renames.flatMap((table) => Object.keys(table));

test('no shipped plugin file or path names a retired skill name', () => {
  const files = readdirSync(plugin, { recursive: true, withFileTypes: true }).filter((entry) => entry.isFile());
  const hits = files.flatMap((entry) => {
    const path = join(entry.parentPath, entry.name);
    const text = `${path.slice(plugin.length)}\n${readFileSync(path, 'utf8')}`;

    return retired.filter((name) => text.includes(name)).map((name) => `${path}: ${name}`);
  });

  assert.ok(files.length > 0);
  assert.ok(retired.includes('tddux-tpp'));
  assert.deepEqual(hits, []);
});

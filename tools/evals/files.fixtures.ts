// The file writer that the fixtures modules build their trees with; it creates no folder of its own on import.
import { mkdirSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

export function put(path: string, text: string): void {
  mkdirSync(join(path, '..'), { recursive: true });
  writeFileSync(path, text);
}

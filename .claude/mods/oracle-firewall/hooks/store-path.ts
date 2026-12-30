// The folder name of the sealed book store, alone or anywhere in a path, and no longer name that holds it.
const storeName = /(?<![A-Za-z0-9_-])\.oracle(?![A-Za-z0-9_-])/i;

export function namesStore(text: string): boolean {
  return storeName.test(text);
}

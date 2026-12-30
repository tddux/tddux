// The folder name of the sealed book store, alone or anywhere in a path, and no longer name that holds it. A short
// option may stand right in front of it, as in -C or -xf, and so may an escape as JSON prints it, as in \n.
const storeName = /(?:^|[^\w-]|\\[bfnrt])(?:-[a-z]+)?\.oracle(?![\w-])/i;

// A terminal colour code ends in a letter, which would hide a folder name right after it.
const terminalCodes = /\x1b\[[0-?]*[@-~]/g;

export function namesStore(text: string): boolean {
  return storeName.test(text.replace(terminalCodes, ''));
}

// Whether any string or key of a tool input names the store. Each one is tested by itself, because in the serialized
// text an escaped terminal colour code would hide the folder name. Throws on input that has no JSON form.
export function holdsStoreName(input: unknown): boolean {
  let isFound = false;

  JSON.stringify(input, (key, value: unknown) => {
    isFound ||= namesStore(key) || (typeof value === 'string' && namesStore(value));

    return value;
  });

  return isFound;
}

// Whether to refuse a call whose check failed. Input that cannot be read counts as naming the store.
export function refusesOnFailure(input: unknown): boolean {
  try {
    return holdsStoreName(input);
  } catch {
    return true;
  }
}

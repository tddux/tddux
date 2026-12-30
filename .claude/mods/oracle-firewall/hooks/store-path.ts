// The folder name of the sealed book store, alone or anywhere in a path, and no longer name that holds it.
const storeName = /(?<![A-Za-z0-9_-])\.oracle(?![A-Za-z0-9_-])/i;

// A terminal colour code ends in a letter, which would hide a folder name right after it.
const terminalCodes = /\x1b\[[0-?]*[@-~]/g;

export function namesStore(text: string): boolean {
  return storeName.test(text.replace(terminalCodes, ''));
}

// Whether any string or key of a tool input names the store. Each one is tested by itself, because in the serialized
// text an escaped line break would put a letter right before the folder name. Throws on input that has no JSON form.
export function holdsStoreName(input: unknown): boolean {
  let isFound = false;

  JSON.stringify(input, (key, value: unknown) => {
    isFound ||= namesStore(key) || (typeof value === 'string' && namesStore(value));

    return value;
  });

  return isFound;
}

// What to do with a call the guard could not decide. This module imports nothing, so it works when the others fail.
export function refusesOnFailure(input: unknown): boolean {
  try {
    return holdsStoreName(input);
  } catch {
    return true;
  }
}

export function charsetOf(contentType: string): string {
  return "utf-8";
}

export function isJSONType(contentType: string): boolean {
  return /^application\/json/.test(contentType);
}

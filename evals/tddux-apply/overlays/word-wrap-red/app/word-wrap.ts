export function wrap(text: string, width: number): string {
  if (text.length <= width) {
    return text;
  }

  return text.substring(0, width) + '\n' + wrap(text.substring(width), width);
}

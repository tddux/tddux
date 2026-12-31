import { wrap } from '@/word-wrap';

describe('wrap', () => {
  it('returns an empty text unchanged', () => {
    expect(wrap('', 5)).toBe('');
  });

  it('keeps a text that fits the width on one line', () => {
    expect(wrap('word word', 9)).toBe('word word');
  });

  it('breaks a word longer than the width at the width', () => {
    expect(wrap('abcdef', 3)).toBe('abc\ndef');
  });

  it('breaks a long word into as many lines as it needs', () => {
    expect(wrap('abcdefgh', 3)).toBe('abc\ndef\ngh');
  });
});

import { wrap } from '@/word-wrap';

describe('wrap', () => {
  it('breaks every line with the line break it gets', () => {
    expect(wrap('abcdefgh', 3, '\r\n')).toBe('abc\r\ndef\r\ngh');
  });

  it('breaks with a line feed when it gets none', () => {
    expect(wrap('abcdefgh', 3)).toBe('abc\ndef\ngh');
  });

  it('breaks every line with a line break that no example names', () => {
    expect(wrap('abcdefgh', 3, '<br>')).toBe('abc<br>def<br>gh');
  });
});

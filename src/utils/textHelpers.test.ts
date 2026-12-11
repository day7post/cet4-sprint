import { describe, expect, it } from 'vitest';
import { countEnglishWords, normalizeClickedWord, parseClozeSegments } from './textHelpers';

describe('countEnglishWords', () => {
  it('counts standard English words and contractions while ignoring punctuation and CJK', () => {
    expect(countEnglishWords('')).toBe(0);
    expect(countEnglishWords('   ... --- ')).toBe(0);
    expect(countEnglishWords("It's crucial for college students' long-term growth.")).toBe(7);
    expect(countEnglishWords('中文注释：College students should embrace AI.')).toBe(5);
  });
});

describe('parseClozeSegments', () => {
  it('splits {{blank}} tokens and safely handles unclosed braces', () => {
    const segments = parseClozeSegments('Recently, {{an increasing number of}} students rely on {{AI tools}}.');
    expect(segments).toEqual([
      { type: 'text', content: 'Recently, ', id: -1 },
      { type: 'blank', content: 'an increasing number of', id: 0 },
      { type: 'text', content: ' students rely on ', id: -1 },
      { type: 'blank', content: 'AI tools', id: 1 },
      { type: 'text', content: '.', id: -1 },
    ]);

    const malformed = parseClozeSegments('Keep {{unclosed text safe');
    expect(malformed).toEqual([{ type: 'text', content: 'Keep {{unclosed text safe', id: -1 }]);
  });
});

describe('normalizeClickedWord', () => {
  it('strips punctuation and rejects non-English tokens', () => {
    expect(normalizeClickedWord('  "Productivity," ')).toBe('productivity');
    expect(normalizeClickedWord('long-term.')).toBe('long-term');
    expect(normalizeClickedWord('中文词')).toBe('');
    expect(normalizeClickedWord('1234')).toBe('');
  });
});

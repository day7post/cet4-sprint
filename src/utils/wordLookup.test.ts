import { describe, expect, it } from 'vitest';
import { getCandidateLemmas, lookupWordSync } from './wordLookup';

describe('wordLookup', () => {
  it('generates lemmatized candidates for common inflections and irregulars', () => {
    expect(getCandidateLemmas('increasingly')).toContain('increase');
    expect(getCandidateLemmas('policies')).toContain('policy');
    expect(getCandidateLemmas('significantly')).toContain('significant');
    expect(getCandidateLemmas('stopped')).toContain('stop');
  });

  it('finds direct offline CET-4 synonym entries with English synonyms', () => {
    const res = lookupWordSync('significant');
    expect(res).not.toBeNull();
    expect(res!.source).toBe('offline-dict');
    expect(res!.synonyms.length).toBeGreaterThanOrEqual(3);
    expect(res!.zh).toBeTruthy();
  });

  it('resolves inflected words to their base dictionary entry', () => {
    const res = lookupWordSync('significantly');
    expect(res).not.toBeNull();
    expect(res!.matchedLemma).toBe('significant');
    expect(res!.synonyms.length).toBeGreaterThanOrEqual(3);
  });

  it('supports reverse synonym lookup when clicking a synonym word', () => {
    const base = lookupWordSync('alleviate');
    expect(base).not.toBeNull();
    expect(base!.synonyms.length).toBeGreaterThan(0);
    const firstSyn = base!.synonyms[0].word;
    const reverse = lookupWordSync(firstSyn);
    expect(reverse).not.toBeNull();
    expect(reverse!.synonyms.length).toBeGreaterThan(0);
  });

  it('covers function words and single-letter words like the, a, I, and originally', () => {
    for (const w of ['the', 'a', 'I', 'originally', 'submission', 'deadline']) {
      const res = lookupWordSync(w);
      expect(res).not.toBeNull();
      expect(res!.source).not.toBe('unknown');
      expect(res!.zh).toBeTruthy();
    }
  });

  it('returns unknown gracefully for nonsense tokens without throwing', () => {
    const res = lookupWordSync('xyzqwert');
    expect(res).not.toBeNull();
    expect(res!.source).toBe('unknown');
    expect(res!.synonyms).toEqual([]);
  });
});

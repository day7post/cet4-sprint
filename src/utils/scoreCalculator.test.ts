import { describe, expect, it } from 'vitest';
import { calculateCet4Score } from './scoreCalculator';

describe('calculateCet4Score', () => {
  it('computes full 710 score at max inputs', () => {
    const result = calculateCet4Score({
      listeningShort: 15,
      listeningPassage: 10,
      readingCloze: 10,
      readingMatch: 10,
      readingCareful: 10,
      writingBand: 15,
      translationBand: 15,
    });
    expect(result.listening).toBe(249);
    expect(result.reading).toBe(249);
    expect(result.writing).toBe(107);
    expect(result.translation).toBe(107);
    expect(result.passed).toBe(true);
    expect(result.gapToPass).toBe(0);
  });

  it('clamps negative, overflowing, and NaN values safely', () => {
    const result = calculateCet4Score({
      listeningShort: -5,
      listeningPassage: 99,
      readingCloze: Number.NaN,
      readingMatch: 5,
      readingCareful: 20,
      writingBand: -2,
      translationBand: 8,
    });
    expect(result.listening).toBe(142); // 0 + 10 * 14.2
    expect(result.reading).toBe(178); // 0 + 35.5 + 142
    expect(result.writing).toBe(0);
    expect(result.translation).toBe(57);
    expect(result.total).toBe(377);
    expect(result.passed).toBe(false);
    expect(result.gapToPass).toBe(48);
  });

  it('flags score right at 425 as passed', () => {
    const result = calculateCet4Score({
      listeningShort: 9, // 63.9
      listeningPassage: 6, // 85.2 -> 149
      readingCloze: 4, // 14.2
      readingMatch: 6, // 42.6
      readingCareful: 7, // 99.4 -> 156
      writingBand: 9, // 64
      translationBand: 8, // 57
    });
    expect(result.total).toBe(426);
    expect(result.passed).toBe(true);
    expect(result.gapToPass).toBe(0);
  });
});

import { describe, expect, it } from 'vitest';
import { evaluateCet4Essay } from './essayEvaluator';

describe('evaluateCet4Essay', () => {
  it('handles empty drafts gracefully', () => {
    const res = evaluateCet4Essay('   ');
    expect(res.bandScore).toBe(0);
    expect(res.wordCount).toBe(0);
  });

  it('awards high band (11-14) to a clean 3-paragraph 140-word essay with markers and high-band structures', () => {
    const essay = `In response to the university's call for improving campus life, I am writing to put forward several practical proposals to address this issue effectively. With an increasing number of undergraduates relying on digital services, upgrading daily convenience has become urgent.

To begin with, the university should start with a small trial for smart library seat booking so that students save valuable time. Equally important, extending dining hall hours during exam weeks will play a vital role in relieving academic stress. However, clear guidelines must be established to prevent misuse.

In conclusion, only when institutional support is combined with students' active engagement can we truly build a vibrant and welcoming campus. I sincerely hope these practical suggestions will be taken into serious consideration by the university administration.`;

    const res = evaluateCet4Essay(essay);
    expect(res.wordCount).toBeGreaterThanOrEqual(120);
    expect(res.paragraphCount).toBe(3);
    expect(res.issueCount).toBe(0);
    expect(res.bandScore).toBeGreaterThanOrEqual(12);
  });

  it('penalizes spelling and Chinglish grammar errors', () => {
    const weak =
      'In recent year, there have many studnets who very like the enviroment. Although AI is good, but we should to be careful.';
    const res = evaluateCet4Essay(weak);
    expect(res.issueCount).toBeGreaterThanOrEqual(4);
    expect(res.bandScore).toBeLessThanOrEqual(6);
  });
});

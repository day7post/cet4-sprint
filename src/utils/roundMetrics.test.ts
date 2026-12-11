import { describe, expect, it } from 'vitest';
import {
  buildRound2DrillQueue,
  diagnoseRound1,
  EMPTY_MULTI_ROUND_HISTORY,
  EMPTY_ROUND1_METRICS,
  recordCompletedRound,
  type Round1Metrics,
} from './roundMetrics';

describe('roundMetrics & Round 2 targeted drill generator', () => {
  it('identifies the weakest tested module from Round 1 scores', () => {
    const metrics: Round1Metrics = {
      writing: { latestScore: 8, wordCount: 135, errorCount: 2, topIssues: [], updatedAt: 1 },
      reading: { attempts: 1, correct: 4, total: 5, updatedAt: 1 },
      listening: { attempts: 1, correct: 3, total: 4, updatedAt: 1 },
      translation: { completedDrillIds: ['tr-1'], updatedAt: 1 },
      lookedUpWords: ['significant'],
    };
    const diag = diagnoseRound1(metrics);
    expect(diag.hasAnyData).toBe(true);
    expect(diag.weakestModule.key).toBe('translation'); // 45% < 53% writing
    expect(diag.modules.find((m) => m.key === 'writing')?.scorePct).toBe(53);
  });

  it('builds targeted Round 2 drills from mistakes, writing issues, and looked-up words', () => {
    const metrics: Round1Metrics = {
      writing: {
        latestScore: 9,
        wordCount: 140,
        errorCount: 1,
        topIssues: [
          {
            wrong: 'enviroment',
            fix: 'environment',
            reason: '四级高频拼写错误，别漏掉中间的 n',
          },
        ],
        updatedAt: 1,
      },
      reading: { attempts: 1, correct: 3, total: 5, updatedAt: 1 },
      listening: null,
      translation: null,
      lookedUpWords: ['alleviate', 'crucial'],
    };

    const drills = buildRound2DrillQueue(
      metrics,
      [
        {
          id: 'reading-p1-1',
          source: 'reading',
          title: 'Passage 1',
          questionText: 'What is the main benefit of micro-breaks?',
          yourAnswer: 'A. Longer lunch hours',
          correctAnswer: 'B. Sustained focus and less fatigue',
          explanation: '原文第二段同义替换。',
          addedAt: 1,
          resolved: false,
        },
      ],
      []
    );

    expect(drills.some((d) => d.category === 'mistake' && d.relatedMistakeId === 'reading-p1-1')).toBe(
      true
    );
    expect(drills.some((d) => d.category === 'writing')).toBe(true);
    expect(drills.some((d) => d.category === 'synonym')).toBe(true);
    expect(drills.length).toBeGreaterThanOrEqual(4);
  });

  it('always provides fallback high-ROI drills even before Round 1 data exists', () => {
    const drills = buildRound2DrillQueue(EMPTY_ROUND1_METRICS, [], []);
    expect(drills.length).toBeGreaterThanOrEqual(4);
    drills.forEach((d) => {
      expect(d.options.length).toBe(4);
      expect(d.answerIndex).toBeGreaterThanOrEqual(0);
      expect(d.answerIndex).toBeLessThan(4);
    });
  });

  it('prioritizes stubborn wrong answers from prior rounds first in Round 3+', () => {
    const r2 = buildRound2DrillQueue(EMPTY_ROUND1_METRICS, [], [], 6, EMPTY_MULTI_ROUND_HISTORY);
    const missedId = r2[2].id;
    const results: Record<string, boolean> = {};
    r2.forEach((q) => {
      results[q.id] = q.id !== missedId;
    });

    const historyAfterR2 = recordCompletedRound(EMPTY_MULTI_ROUND_HISTORY, 2, results);
    expect(historyAfterR2.completedRounds).toHaveLength(1);
    expect(historyAfterR2.completedRounds[0].missedIds).toEqual([missedId]);

    const r3 = buildRound2DrillQueue(EMPTY_ROUND1_METRICS, [], [], 6, historyAfterR2);
    expect(r3[0].id).toBe(missedId);
    expect(r3[0].reason).toContain('第 2 轮曾答错');
  });
});

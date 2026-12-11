import { describe, expect, it } from 'vitest';
import {
  countUnresolvedMistakes,
  toggleMistakeResolved,
  upsertMistakes,
  type MistakeItem,
} from './mistakeStore';

describe('mistakeStore', () => {
  it('deduplicates by id, toggles resolved state, and counts unresolved items', () => {
    const m1: MistakeItem = {
      id: 'listening-ls-news-energy-1',
      source: 'listening',
      title: '短篇新闻 1',
      questionText: 'Question 1',
      yourAnswer: 'A',
      correctAnswer: 'B',
      explanation: '导语出第1题',
      addedAt: 1000,
      resolved: false,
    };
    const m2: MistakeItem = { ...m1, id: 'reading-cr-ai-1', source: 'reading', addedAt: 2000 };

    let list = upsertMistakes([], [m1, m2]);
    expect(list).toHaveLength(2);
    expect(countUnresolvedMistakes(list)).toBe(2);

    list = toggleMistakeResolved(list, m1.id);
    expect(countUnresolvedMistakes(list)).toBe(1);

    // Re-adding the same wrong question reopens it as unresolved
    list = upsertMistakes(list, [{ ...m1, addedAt: 3000 }]);
    expect(countUnresolvedMistakes(list)).toBe(2);
    expect(list[0].id).toBe(m1.id);
  });
});

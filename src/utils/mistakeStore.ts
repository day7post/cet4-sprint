export type MistakeSource = 'listening' | 'reading' | 'match' | 'cloze' | 'mock';

export interface MistakeItem {
  id: string;
  source: MistakeSource;
  title: string;
  questionText: string;
  yourAnswer: string;
  correctAnswer: string;
  explanation: string;
  addedAt: number;
  resolved: boolean;
}

export function upsertMistakes(existing: MistakeItem[], incoming: MistakeItem[]): MistakeItem[] {
  const map = new Map<string, MistakeItem>();
  for (const item of existing) {
    map.set(item.id, item);
  }
  for (const item of incoming) {
    map.set(item.id, { ...item, resolved: false });
  }
  return Array.from(map.values()).sort((a, b) => b.addedAt - a.addedAt);
}

export function toggleMistakeResolved(existing: MistakeItem[], id: string): MistakeItem[] {
  return existing.map((item) =>
    item.id === id ? { ...item, resolved: !item.resolved } : item
  );
}

export function countUnresolvedMistakes(existing: MistakeItem[]): number {
  return existing.filter((item) => !item.resolved).length;
}

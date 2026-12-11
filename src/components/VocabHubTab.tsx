import type { VocabSubTab } from '../types/cet4';
import { CorpusTab } from './CorpusTab';
import { ResourcesTab } from './ResourcesTab';
import { VocabTab } from './VocabTab';

interface VocabHubTabProps {
  subTab: VocabSubTab;
  onSelectSubTab: (next: VocabSubTab) => void;
  onSaveWord: (word: string, meaning: string, source: string) => void;
  onUseSentenceInWriting: (sentence: string) => void;
}

const META: Record<VocabSubTab, { title: string; desc: string }> = {
  corpus: {
    title: '好词好句与听力场景语料',
    desc: '拒绝死背孤立单词：带 AI 原声朗读、同义替换拆解与挖空自测，听熟直接带进考场写。',
  },
  cards: {
    title: '高频救命词速刷',
    desc: '只刷最影响正确率的核心词、逻辑信号词、同义替换和熟词僻义，拒绝赛博还债式背词。',
  },
  resources: {
    title: '历年真题与懒笔记索引',
    desc: '直达 0609x/CET46-Resources 历年 PDF/音频与懒笔记在线解析，考完四级也可直通六级。',
  },
};

export function VocabHubTab({
  subTab,
  onSelectSubTab,
  onSaveWord,
  onUseSentenceInWriting,
}: VocabHubTabProps) {
  const current = META[subTab] || META.corpus;

  return (
    <div className="space-y-6">
      <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between pt-2">
        <div className="space-y-1.5">
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--ink-primary)]">
            {current.title}
          </h1>
          <p className="text-sm text-[var(--ink-secondary)]">{current.desc}</p>
        </div>

        <div className="inline-flex rounded-xl bg-[var(--apple-fill)] p-1 shrink-0 self-start sm:self-auto">
          {(
            [
              { id: 'corpus', label: '好词好句与语料' },
              { id: 'cards', label: '救命词刷卡' },
              { id: 'resources', label: '真题索引' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectSubTab(item.id)}
              className={`rounded-lg px-3.5 py-1.5 text-xs sm:text-[13px] font-medium transition-all ${
                subTab === item.id
                  ? 'bg-[var(--apple-card)] text-[var(--ink-primary)] shadow-xs'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </section>

      {subTab === 'corpus' && (
        <CorpusTab
          onSaveWord={onSaveWord}
          onUseSentenceInWriting={onUseSentenceInWriting}
        />
      )}
      {subTab === 'cards' && <VocabTab onSaveWord={onSaveWord} />}
      {subTab === 'resources' && <ResourcesTab />}
    </div>
  );
}

import { useEffect, useMemo, useState } from 'react';
import { BookOpen, Eye, EyeOff, Plus, RotateCw, Search } from 'lucide-react';
import { useWordLookup } from '../context/WordLookupContext';
import { VOCAB_ITEMS } from '../data/vocabData';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { VocabDeckId } from '../types/cet4';

interface VocabTabProps {
  onSaveWord: (word: string, meaning: string, source: string) => void;
}

const DECKS: Array<{ id: VocabDeckId; label: string; desc: string }> = [
  { id: 'core', label: `高频核心词 (${VOCAB_ITEMS.filter((v) => v.deck === 'core').length})`, desc: '四级真题出现率最高、最影响句意理解的核心词汇' },
  { id: 'signal', label: `听读信号词 (${VOCAB_ITEMS.filter((v) => v.deck === 'signal').length})`, desc: '决定答案在哪一句的逻辑路标词，听到/看到立刻警觉' },
  { id: 'paraphrase', label: `同义替换 (${VOCAB_ITEMS.filter((v) => v.deck === 'paraphrase').length})`, desc: '仔细阅读正确答案 90% 靠这组词改写原文' },
  { id: 'polysemy', label: `熟词僻义 (${VOCAB_ITEMS.filter((v) => v.deck === 'polysemy').length})`, desc: '认识表面意思却容易选错的考场经典陷阱' },
];

export function VocabTab({ onSaveWord }: VocabTabProps) {
  const { lookupWord } = useWordLookup();
  const [deck, setDeck] = useState<VocabDeckId>('core');
  const [viewMode, setViewMode] = useState<'flashcard' | 'list'>('flashcard');
  const [cardIndex, setCardIndex] = useState(0);
  const [flipped, setFlipped] = useState(false);
  const [hideMeaning, setHideMeaning] = useState(false);
  const [searchQuery, setSearchQuery] = useState('');
  const [knownIds, setKnownIds] = useLocalStorage<string[]>('cet4-vocab-known', []);
  const [fuzzyIds, setFuzzyIds] = useLocalStorage<string[]>('cet4-vocab-fuzzy', []);

  const deckItems = useMemo(() => {
    const items = VOCAB_ITEMS.filter((v) => v.deck === deck);
    if (!searchQuery.trim()) return items;
    const q = searchQuery.trim().toLowerCase();
    return items.filter(
      (i) =>
        i.word.toLowerCase().includes(q) ||
        i.meaning.toLowerCase().includes(q) ||
        i.example.toLowerCase().includes(q)
    );
  }, [deck, searchQuery]);

  const currentItem = deckItems[cardIndex] || deckItems[0];

  useEffect(() => {
    setCardIndex(0);
    setFlipped(false);
  }, [deck, searchQuery]);

  const advanceCard = () => {
    setFlipped(false);
    if (deckItems.length > 0) {
      setCardIndex((prev) => (prev + 1) % deckItems.length);
    }
  };

  const markKnown = () => {
    if (!currentItem) return;
    setKnownIds((prev) => (prev.includes(currentItem.id) ? prev : [...prev, currentItem.id]));
    setFuzzyIds((prev) => prev.filter((id) => id !== currentItem.id));
    advanceCard();
  };

  const markFuzzy = () => {
    if (!currentItem) return;
    setFuzzyIds((prev) => (prev.includes(currentItem.id) ? prev : [...prev, currentItem.id]));
    setKnownIds((prev) => prev.filter((id) => id !== currentItem.id));
    advanceCard();
  };

  const markAndSave = () => {
    if (!currentItem) return;
    onSaveWord(currentItem.word, currentItem.meaning, `救命词:${deck}`);
    markFuzzy();
  };

  useEffect(() => {
    if (viewMode !== 'flashcard') return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.target instanceof HTMLInputElement || e.target instanceof HTMLTextAreaElement) {
        return;
      }
      if (e.code === 'Space') {
        e.preventDefault();
        setFlipped((v) => !v);
      } else if (e.key === '1') {
        markKnown();
      } else if (e.key === '2') {
        markFuzzy();
      } else if (e.key === '3') {
        markAndSave();
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [viewMode, currentItem, deckItems.length]);

  const activeDeckMeta = DECKS.find((d) => d.id === deck)!;
  const knownInDeck = VOCAB_ITEMS.filter(
    (v) => v.deck === deck && knownIds.includes(v.id)
  ).length;
  const totalInDeck = VOCAB_ITEMS.filter((v) => v.deck === deck).length;

  return (
    <div className="space-y-6">
      {/* Deck selector */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2">
          {DECKS.map((d) => (
            <button
              key={d.id}
              type="button"
              onClick={() => setDeck(d.id)}
              className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                deck === d.id
                  ? 'bg-[var(--apple-blue)] text-white'
                  : 'bg-[var(--apple-fill)] text-[var(--ink-primary)] hover:bg-[var(--apple-fill-hover)]'
              }`}
            >
              {d.label}
            </button>
          ))}
        </div>

        <div className="inline-flex rounded-xl bg-[var(--apple-fill)] p-1 text-xs">
          <button
            type="button"
            onClick={() => setViewMode('flashcard')}
            className={`rounded-lg px-3 py-1 font-medium transition-all ${
              viewMode === 'flashcard'
                ? 'bg-[var(--apple-card)] text-[var(--ink-primary)] shadow-xs'
                : 'text-[var(--ink-secondary)]'
            }`}
          >
            极速刷卡
          </button>
          <button
            type="button"
            onClick={() => setViewMode('list')}
            className={`rounded-lg px-3 py-1 font-medium transition-all ${
              viewMode === 'list'
                ? 'bg-[var(--apple-card)] text-[var(--ink-primary)] shadow-xs'
                : 'text-[var(--ink-secondary)]'
            }`}
          >
            列表速览
          </button>
        </div>
      </div>

      {/* Mode 1: Centered Apple Flashcard */}
      {viewMode === 'flashcard' && currentItem && (
        <section className="mx-auto max-w-2xl apple-card rounded-3xl p-6 sm:p-8 space-y-6">
          <div className="flex items-center justify-between text-xs text-[var(--ink-secondary)] tabular-nums">
            <span>
              第 {cardIndex + 1} / {deckItems.length} 张 · 已熟 {knownInDeck}/{totalInDeck}
            </span>
            <span className="rounded-full bg-[var(--apple-blue-soft)] px-2.5 py-0.5 font-semibold text-[var(--apple-blue)]">
              {currentItem.tag}
            </span>
          </div>

          <div
            onClick={() => setFlipped((v) => !v)}
            className="min-h-[260px] flex flex-col items-center justify-center rounded-2xl bg-[var(--apple-bg)] p-8 text-center cursor-pointer select-none"
          >
            <div className="font-passage text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--ink-primary)]">
              {currentItem.word}
            </div>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                lookupWord(currentItem.word, `救命词:${deck}`);
              }}
              className="mt-2.5 inline-flex items-center gap-1 rounded-full bg-[var(--apple-blue-soft)] hover:bg-[var(--apple-blue)] hover:text-white px-3 py-1 text-xs font-semibold text-[var(--apple-blue)] transition-colors"
            >
              <BookOpen className="h-3.5 w-3.5" />
              查英语近义词
            </button>
            {(currentItem.phonetic || currentItem.pos) && (
              <div className="mt-2 text-sm text-[var(--ink-secondary)]">
                {currentItem.phonetic} {currentItem.pos}
              </div>
            )}

            {flipped ? (
              <div className="mt-6 space-y-2 border-t border-[var(--apple-border)] pt-5 w-full max-w-lg">
                <div className="text-lg font-semibold text-[var(--apple-blue)]">
                  {currentItem.meaning}
                </div>
                <div className="font-passage text-sm text-[var(--ink-secondary)]">
                  {currentItem.example}
                </div>
              </div>
            ) : (
              <div className="mt-8 inline-flex items-center gap-1.5 text-xs text-[var(--ink-tertiary)]">
                <RotateCw className="h-3.5 w-3.5" />
                点击卡片或按空格键查看释义
              </div>
            )}
          </div>

          <div className="grid grid-cols-3 gap-3 text-xs sm:text-sm font-semibold">
            <button
              type="button"
              onClick={markKnown}
              className="rounded-2xl bg-[var(--status-green-soft)] py-3 text-[var(--status-green)] hover:opacity-90 transition-opacity"
            >
              [1] 认识
            </button>
            <button
              type="button"
              onClick={markFuzzy}
              className="rounded-2xl bg-[var(--status-amber-soft)] py-3 text-[var(--status-amber)] hover:opacity-90 transition-opacity"
            >
              [2] 模糊 ({fuzzyIds.length})
            </button>
            <button
              type="button"
              onClick={markAndSave}
              className="rounded-2xl bg-[var(--apple-blue)] py-3 text-white hover:bg-[var(--apple-blue-hover)] transition-colors"
            >
              [3] 存生词本
            </button>
          </div>
        </section>
      )}

      {/* Mode 2: List View */}
      {viewMode === 'list' && (
        <section className="apple-card rounded-3xl p-6 space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <p className="text-xs text-[var(--ink-secondary)]">{activeDeckMeta.desc}</p>
            <div className="flex flex-wrap items-center gap-2">
              <div className="relative">
                <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-[var(--ink-tertiary)]" />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="搜索英文或释义……"
                  className="rounded-full border border-[var(--apple-border)] bg-[var(--apple-bg)] pl-8 pr-4 py-1.5 text-xs text-[var(--ink-primary)] focus:border-[var(--apple-blue)] focus:outline-none"
                />
              </div>

              <button
                type="button"
                onClick={() => setHideMeaning((v) => !v)}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold ${
                  hideMeaning
                    ? 'bg-[var(--status-amber-soft)] text-[var(--status-amber)]'
                    : 'bg-[var(--apple-fill)] text-[var(--ink-primary)]'
                }`}
              >
                {hideMeaning ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                {hideMeaning ? '隐藏中文中' : '遮住中文自测'}
              </button>
            </div>
          </div>

          <div className="divide-y divide-[var(--apple-border)] rounded-2xl bg-[var(--apple-bg)] overflow-hidden">
            {deckItems.map((item) => (
              <div
                key={item.id}
                className="flex flex-col gap-1.5 px-5 py-3.5 sm:flex-row sm:items-center sm:justify-between"
              >
                <div>
                  <div className="flex flex-wrap items-baseline gap-2">
                    <button
                      type="button"
                      onClick={() => lookupWord(item.word, `救命词:${deck}`)}
                      title="点击查看英语近义词与释义"
                      className="font-passage text-[15px] font-semibold text-[var(--ink-primary)] hover:text-[var(--apple-blue)] hover:underline text-left"
                    >
                      {item.word}
                    </button>
                    <span className="text-xs text-[var(--ink-tertiary)]">
                      {item.phonetic} {item.pos}
                    </span>
                  </div>
                  <div className="text-xs text-[var(--ink-secondary)] font-passage">
                    {item.example}
                  </div>
                </div>

                <div className="flex items-center gap-2.5 shrink-0">
                  <span
                    className={`text-sm ${
                      hideMeaning
                        ? 'rounded-lg bg-[var(--apple-fill)] text-transparent select-none px-2.5 py-0.5'
                        : 'text-[var(--apple-blue)] font-medium'
                    }`}
                  >
                    {item.meaning}
                  </span>
                  <button
                    type="button"
                    onClick={() => onSaveWord(item.word, item.meaning, `救命词:${deck}`)}
                    className="rounded-full bg-[var(--apple-card)] border border-[var(--apple-border)] p-1.5 text-[var(--apple-blue)] hover:border-[var(--apple-blue)]"
                    title="收藏到生词本"
                  >
                    <Plus className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        </section>
      )}
    </div>
  );
}

import { useState } from 'react';
import { Check, CheckCircle2, Circle, Copy, Trash2, X } from 'lucide-react';
import type { SavedWord } from '../types/cet4';
import type { MistakeItem } from '../utils/mistakeStore';

interface VocabDrawerProps {
  open: boolean;
  onClose: () => void;
  words: SavedWord[];
  onRemoveWord: (word: string) => void;
  onClearAll: () => void;
  mistakes: MistakeItem[];
  onToggleMistakeResolved: (id: string) => void;
  onClearMistakes: () => void;
}

const SOURCE_LABELS: Record<MistakeItem['source'], string> = {
  listening: '听力',
  reading: '仔细阅读',
  match: '长篇匹配',
  cloze: '选词填空',
  mock: '模考',
};

export function VocabDrawer({
  open,
  onClose,
  words,
  onRemoveWord,
  onClearAll,
  mistakes,
  onToggleMistakeResolved,
  onClearMistakes,
}: VocabDrawerProps) {
  const [drawerTab, setDrawerTab] = useState<'words' | 'mistakes'>('words');
  const [copied, setCopied] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);

  if (!open) return null;

  const unresolvedCount = mistakes.filter((m) => !m.resolved).length;

  const handleCopyAll = async () => {
    const text =
      drawerTab === 'words'
        ? words.map((w) => `${w.word}${w.meaning ? ` — ${w.meaning}` : ''} (${w.source})`).join('\n')
        : mistakes
            .map(
              (m) =>
                `[${SOURCE_LABELS[m.source]}] ${m.title} | ${m.questionText}\n你的选择: ${m.yourAnswer} | 正确答案: ${m.correctAnswer}\n解析: ${m.explanation}`
            )
            .join('\n\n');
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs no-print">
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />
      <aside className="relative z-10 flex h-full w-full max-w-md flex-col sm:rounded-l-3xl apple-card overflow-hidden">
        <div className="flex items-center justify-between border-b border-[var(--apple-border)] px-6 py-4">
          <div className="inline-flex rounded-xl bg-[var(--apple-fill)] p-1 text-xs">
            <button
              type="button"
              onClick={() => {
                setDrawerTab('words');
                setConfirmClear(false);
              }}
              className={`rounded-lg px-3 py-1.5 font-semibold transition-all ${
                drawerTab === 'words'
                  ? 'bg-[var(--apple-card)] text-[var(--ink-primary)] shadow-xs'
                  : 'text-[var(--ink-secondary)]'
              }`}
            >
              生词本 ({words.length})
            </button>
            <button
              type="button"
              onClick={() => {
                setDrawerTab('mistakes');
                setConfirmClear(false);
              }}
              className={`rounded-lg px-3 py-1.5 font-semibold transition-all ${
                drawerTab === 'mistakes'
                  ? 'bg-[var(--apple-card)] text-[var(--ink-primary)] shadow-xs'
                  : 'text-[var(--ink-secondary)]'
              }`}
            >
              错题急救 ({unresolvedCount})
            </button>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="关闭抽屉"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--apple-fill)] hover:bg-[var(--apple-fill-hover)] text-[var(--ink-secondary)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex items-center justify-between gap-2 border-b border-[var(--apple-border)] bg-[var(--apple-bg)] px-6 py-3">
          <button
            type="button"
            disabled={drawerTab === 'words' ? words.length === 0 : mistakes.length === 0}
            onClick={handleCopyAll}
            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--apple-card)] border border-[var(--apple-border)] px-3.5 py-1.5 text-xs font-medium text-[var(--apple-blue)] disabled:opacity-40"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? '已复制到剪贴板' : drawerTab === 'words' ? '复制全部生词' : '复制错题复盘'}
          </button>

          {(drawerTab === 'words' ? words.length > 0 : mistakes.length > 0) &&
            (confirmClear ? (
              <div className="flex items-center gap-2 text-xs">
                <span className="text-[var(--status-red)] font-medium">确定清空？</span>
                <button
                  type="button"
                  onClick={() => {
                    if (drawerTab === 'words') onClearAll();
                    else onClearMistakes();
                    setConfirmClear(false);
                  }}
                  className="rounded-full bg-[var(--status-red)] px-3 py-1 text-white font-medium"
                >
                  清空
                </button>
                <button
                  type="button"
                  onClick={() => setConfirmClear(false)}
                  className="text-[var(--ink-secondary)]"
                >
                  取消
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => setConfirmClear(true)}
                className="text-xs text-[var(--ink-secondary)] hover:text-[var(--status-red)]"
              >
                清空
              </button>
            ))}
        </div>

        <div className="flex-1 overflow-y-auto divide-y divide-[var(--apple-border)] px-6 py-3">
          {drawerTab === 'words' ? (
            words.length === 0 ? (
              <div className="py-20 text-center text-sm text-[var(--ink-secondary)] space-y-2">
                <p className="font-medium text-[var(--ink-primary)]">还没有收藏生词</p>
                <p className="text-xs">
                  去「考前押题」「专项训练」或「词卡与真题」里点一下不熟的表达，明早进场前最后刷一遍这里。
                </p>
              </div>
            ) : (
              words.map((item) => (
                <div key={item.word} className="flex items-start justify-between gap-3 py-3.5">
                  <div className="min-w-0">
                    <div className="font-passage text-[15px] font-semibold text-[var(--ink-primary)]">
                      {item.word}
                    </div>
                    {item.meaning && (
                      <div className="mt-0.5 text-xs text-[var(--apple-blue)]">{item.meaning}</div>
                    )}
                    <div className="mt-1 text-[11px] text-[var(--ink-tertiary)]">
                      来源：{item.source}
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemoveWord(item.word)}
                    aria-label={`移除 ${item.word}`}
                    className="rounded-full p-1.5 text-[var(--ink-tertiary)] hover:bg-[var(--status-red-soft)] hover:text-[var(--status-red)] transition-colors"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                </div>
              ))
            )
          ) : mistakes.length === 0 ? (
            <div className="py-20 text-center text-sm text-[var(--ink-secondary)] space-y-2">
              <p className="font-medium text-[var(--ink-primary)]">目前零错题记录</p>
              <p className="text-xs">
                在「听力」或「阅读」交卷后，做错的题目会自动收录到这里，方便睡前集中清零。
              </p>
            </div>
          ) : (
            mistakes.map((m) => (
              <div key={m.id} className="py-4 space-y-2">
                <div className="flex items-start justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="rounded-full bg-[var(--apple-blue-soft)] px-2 py-0.5 text-[10px] font-semibold text-[var(--apple-blue)]">
                      {SOURCE_LABELS[m.source]}
                    </span>
                    <span className="text-xs font-semibold text-[var(--ink-primary)]">
                      {m.title}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={() => onToggleMistakeResolved(m.id)}
                    className="inline-flex items-center gap-1 text-xs font-medium shrink-0"
                  >
                    {m.resolved ? (
                      <>
                        <CheckCircle2 className="h-4 w-4 text-[var(--status-green)]" />
                        <span className="text-[var(--status-green)]">已攻克</span>
                      </>
                    ) : (
                      <>
                        <Circle className="h-4 w-4 text-[var(--ink-tertiary)]" />
                        <span className="text-[var(--ink-secondary)]">标攻克</span>
                      </>
                    )}
                  </button>
                </div>
                <p
                  className={`font-passage text-xs leading-relaxed ${
                    m.resolved ? 'line-through text-[var(--ink-tertiary)]' : 'text-[var(--ink-primary)]'
                  }`}
                >
                  {m.questionText}
                </p>
                <div className="flex flex-wrap gap-2 text-[11px]">
                  <span className="rounded bg-[var(--status-red-soft)] px-2 py-0.5 text-[var(--status-red)]">
                    你选：{m.yourAnswer}
                  </span>
                  <span className="rounded bg-[var(--status-green-soft)] px-2 py-0.5 text-[var(--status-green)]">
                    正解：{m.correctAnswer}
                  </span>
                </div>
                <p className="text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {m.explanation}
                </p>
              </div>
            ))
          )}
        </div>
      </aside>
    </div>
  );
}

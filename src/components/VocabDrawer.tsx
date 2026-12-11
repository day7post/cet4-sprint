import { useState } from 'react';
import { Check, Copy, Trash2, X } from 'lucide-react';
import type { SavedWord } from '../types/cet4';

interface VocabDrawerProps {
  open: boolean;
  onClose: () => void;
  words: SavedWord[];
  onRemoveWord: (word: string) => void;
  onClearAll: () => void;
}

export function VocabDrawer({
  open,
  onClose,
  words,
  onRemoveWord,
  onClearAll,
}: VocabDrawerProps) {
  const [copied, setCopied] = useState(false);
  const [confirmClear, setConfirmClear] = useState(false);

  if (!open) return null;

  const handleCopyAll = async () => {
    const text = words
      .map((w) => `${w.word}${w.meaning ? ` — ${w.meaning}` : ''} (${w.source})`)
      .join('\n');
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
        <div className="flex items-center justify-between border-b border-[var(--apple-border)] px-6 py-5">
          <div>
            <h2 className="text-lg font-semibold text-[var(--ink-primary)]">
              个人生词本（{words.length}）
            </h2>
            <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
              阅读双击收词、押题词块与救命词卡都会自动汇总在这里
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭生词本"
            className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--apple-fill)] hover:bg-[var(--apple-fill-hover)] text-[var(--ink-secondary)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <div className="flex items-center justify-between gap-2 border-b border-[var(--apple-border)] bg-[var(--apple-bg)] px-6 py-3">
          <button
            type="button"
            disabled={words.length === 0}
            onClick={handleCopyAll}
            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--apple-card)] border border-[var(--apple-border)] px-3.5 py-1.5 text-xs font-medium text-[var(--apple-blue)] disabled:opacity-40"
          >
            {copied ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />}
            {copied ? '已复制到剪贴板' : '复制全部词条'}
          </button>

          {words.length > 0 &&
            (confirmClear ? (
              <div className="flex items-center gap-2 text-xs">
                <span className="text-[var(--status-red)] font-medium">确定清空？</span>
                <button
                  type="button"
                  onClick={() => {
                    onClearAll();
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
          {words.length === 0 ? (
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
          )}
        </div>
      </aside>
    </div>
  );
}

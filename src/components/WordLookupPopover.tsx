import { useEffect, useState } from 'react';
import {
  ArrowLeft,
  BookOpen,
  BookPlus,
  Loader2,
  Sparkles,
  Volume2,
  X,
} from 'lucide-react';
import {
  fetchOnlineWordFallback,
  lookupWordSync,
  type WordLookupResult,
} from '../utils/wordLookup';

interface WordLookupPopoverProps {
  word: string | null;
  sourceLabel: string;
  history: string[];
  onClose: () => void;
  onSelectSynonym: (synonymWord: string) => void;
  onBack: () => void;
  onSaveWord: (word: string, meaning: string, source: string) => void;
}

export function WordLookupPopover({
  word,
  sourceLabel,
  history,
  onClose,
  onSelectSynonym,
  onBack,
  onSaveWord,
}: WordLookupPopoverProps) {
  const [result, setResult] = useState<WordLookupResult | null>(null);
  const [loadingOnline, setLoadingOnline] = useState(false);

  useEffect(() => {
    if (!word) {
      setResult(null);
      return;
    }

    const syncResult = lookupWordSync(word);
    setResult(syncResult);

    // Only call online dictionary when offline dictionary didn't have synonyms
    const needsOnline =
      !syncResult ||
      syncResult.source === 'unknown' ||
      (syncResult.synonyms.length === 0 && !syncResult.enDefinition);

    if (!needsOnline) {
      setLoadingOnline(false);
      return;
    }

    const controller = new AbortController();
    setLoadingOnline(true);

    fetchOnlineWordFallback(word, controller.signal).then((online) => {
      if (controller.signal.aborted) return;
      setLoadingOnline(false);
      if (!online) return;
      setResult((prev) => {
        if (!prev) return prev;
        return {
          ...prev,
          phonetic: prev.phonetic || online.phonetic,
          pos: prev.pos || online.pos,
          enDefinition: prev.enDefinition || online.enDefinition,
          synonyms: prev.synonyms.length > 0 ? prev.synonyms : online.synonyms || [],
          source: prev.source === 'unknown' ? 'online' : prev.source,
        };
      });
    });

    return () => {
      controller.abort();
    };
  }, [word]);

  useEffect(() => {
    if (!word) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [word, onClose]);

  if (!word || !result) return null;

  const speakWord = (text: string) => {
    if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
    try {
      window.speechSynthesis.cancel();
      const u = new SpeechSynthesisUtterance(text);
      u.lang = 'en-US';
      u.rate = 0.95;
      window.speechSynthesis.speak(u);
    } catch {
      // ignore speech errors
    }
  };

  const meaningToSave =
    result.zh ||
    result.enDefinition ||
    (result.synonyms.length > 0
      ? `近义词：${result.synonyms.map((s) => s.word).join(', ')}`
      : '阅读/听力点击收录词');

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/40 backdrop-blur-xs p-0 sm:p-4 no-print"
      role="dialog"
      aria-modal="true"
      aria-label={`单词近义词查询：${result.word}`}
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      <div className="relative z-10 w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl apple-card p-5 sm:p-6 shadow-2xl space-y-4 max-h-[85vh] overflow-y-auto">
        {/* Top Row: Back + Word + Phonetic + Pronounce + Close */}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              {history.length > 0 && (
                <button
                  type="button"
                  onClick={onBack}
                  aria-label="返回上一个词"
                  className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[var(--apple-fill)] hover:bg-[var(--apple-fill-hover)] text-[var(--ink-secondary)]"
                >
                  <ArrowLeft className="h-3.5 w-3.5" />
                </button>
              )}
              <h3 className="text-2xl font-bold tracking-tight text-[var(--ink-primary)]">
                {result.word}
              </h3>
              {result.pos && (
                <span className="rounded-full bg-[var(--apple-blue-soft)] px-2.5 py-0.5 text-xs font-semibold text-[var(--apple-blue)]">
                  {result.pos}
                </span>
              )}
              {result.phonetic && (
                <span className="text-xs font-mono text-[var(--ink-secondary)]">
                  {result.phonetic}
                </span>
              )}
              <button
                type="button"
                onClick={() => speakWord(result.word)}
                aria-label={`朗读 ${result.word}`}
                className="inline-flex h-7 w-7 items-center justify-center rounded-full bg-[var(--apple-fill)] hover:bg-[var(--apple-fill-hover)] text-[var(--apple-blue)]"
              >
                <Volume2 className="h-3.5 w-3.5" />
              </button>
            </div>
            {result.matchedLemma !== result.word && (
              <p className="mt-1 text-xs text-[var(--ink-tertiary)]">
                已自动识别词根原形：<span className="font-semibold">{result.matchedLemma}</span>
              </p>
            )}
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="关闭近义词弹窗"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--apple-fill)] hover:bg-[var(--apple-fill-hover)] text-[var(--ink-secondary)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Meaning Box */}
        <div className="rounded-2xl bg-[var(--apple-bg)] p-3.5 space-y-1.5">
          {result.zh ? (
            <p className="text-[15px] font-medium text-[var(--ink-primary)]">{result.zh}</p>
          ) : loadingOnline ? (
            <div className="flex items-center gap-2 text-xs text-[var(--ink-secondary)]">
              <Loader2 className="h-3.5 w-3.5 animate-spin text-[var(--apple-blue)]" />
              <span>正在联网补充英文释义与近义词...</span>
            </div>
          ) : (
            <p className="text-sm text-[var(--ink-secondary)]">
              {result.enDefinition || '离线词库暂未收录该词，可一键加入生词本集中复盘。'}
            </p>
          )}
          {result.enDefinition && result.zh && (
            <p className="text-xs text-[var(--ink-secondary)] leading-relaxed">
              EN: {result.enDefinition}
            </p>
          )}
        </div>

        {/* Synonyms Section */}
        <div className="space-y-2.5">
          <div className="flex items-center justify-between">
            <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ink-primary)]">
              <Sparkles className="h-3.5 w-3.5 text-[var(--apple-blue)]" />
              <span>英语近义词与同义替换（点击可继续连查）</span>
            </div>
            {result.synonyms.length > 0 && (
              <span className="text-[11px] text-[var(--ink-tertiary)]">
                共 {result.synonyms.length} 个
              </span>
            )}
          </div>

          {result.synonyms.length > 0 ? (
            <div className="grid gap-2 sm:grid-cols-2">
              {result.synonyms.map((syn) => (
                <button
                  key={syn.word}
                  type="button"
                  onClick={() => onSelectSynonym(syn.word)}
                  className="group rounded-2xl border border-[var(--apple-border)] bg-[var(--apple-bg)] hover:border-[var(--apple-blue)]/50 hover:bg-[var(--apple-blue-soft)]/40 p-3 text-left transition-all"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[var(--apple-blue)] group-hover:underline">
                      {syn.word}
                    </span>
                    <span className="text-[11px] text-[var(--ink-tertiary)]">点此连查 →</span>
                  </div>
                  <p className="mt-0.5 text-xs text-[var(--ink-primary)]">{syn.zh}</p>
                  {syn.nuance && (
                    <p className="mt-0.5 text-[11px] text-[var(--ink-secondary)]">{syn.nuance}</p>
                  )}
                </button>
              ))}
            </div>
          ) : loadingOnline ? (
            <div className="rounded-2xl border border-dashed border-[var(--apple-border)] p-4 text-center text-xs text-[var(--ink-secondary)]">
              正在查找更多英文近义词...
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-[var(--apple-border)] p-4 text-center text-xs text-[var(--ink-secondary)]">
              暂无匹配近义词（可点击其他实词，如 significant、alleviate、crucial、boost）
            </div>
          )}
        </div>

        {/* CET-4 Exam Tip */}
        {result.cet4Tip && (
          <div className="rounded-2xl bg-[var(--status-amber-soft)] px-3.5 py-2.5 text-xs text-[var(--status-amber)] leading-relaxed flex items-start gap-2">
            <BookOpen className="h-3.5 w-3.5 mt-0.5 shrink-0" />
            <span>
              <strong>四级考场提示：</strong>
              {result.cet4Tip}
            </span>
          </div>
        )}

        {/* Footer Actions */}
        <div className="flex items-center justify-between gap-2 pt-2 border-t border-[var(--apple-border)]">
          <span className="text-[11px] text-[var(--ink-tertiary)] truncate">
            来源：{sourceLabel}
          </span>
          <button
            type="button"
            onClick={() => onSaveWord(result.word, meaningToSave, sourceLabel)}
            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--apple-blue)] hover:bg-[var(--apple-blue-hover)] px-4 py-2 text-xs font-semibold text-white transition-colors shrink-0"
          >
            <BookPlus className="h-3.5 w-3.5" />
            加入生词本
          </button>
        </div>
      </div>
    </div>
  );
}

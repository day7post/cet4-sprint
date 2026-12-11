import { useEffect, useRef, useState } from 'react';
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

type AccentMode = 'US' | 'UK';

function speakWithBrowserTts(text: string, accent: AccentMode) {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
    const u = new SpeechSynthesisUtterance(text);
    const targetLang = accent === 'UK' ? 'en-GB' : 'en-US';
    u.lang = targetLang;
    u.rate = 0.92;
    const voices = window.speechSynthesis.getVoices();
    const preferred =
      voices.find(
        (v) =>
          v.lang.toLowerCase() === targetLang.toLowerCase() &&
          /(natural|neural|aria|guy|sonia|libby|samantha|daniel|google)/i.test(v.name)
      ) || voices.find((v) => v.lang.toLowerCase().startsWith(targetLang.toLowerCase()));
    if (preferred) u.voice = preferred;
    window.speechSynthesis.speak(u);
  } catch {
    // ignore speech errors
  }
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
  const [playingAccent, setPlayingAccent] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);

  useEffect(() => {
    if (!word) {
      setResult(null);
      return;
    }

    const syncResult = lookupWordSync(word);
    setResult(syncResult);

    // Enrich missing IPA phonetic or rare words silently when online
    const needsOnline =
      !syncResult ||
      syncResult.source === 'unknown' ||
      !syncResult.phonetic ||
      (syncResult.synonyms.length === 0 && !syncResult.enDefinition);

    if (!needsOnline) {
      setLoadingOnline(false);
      return;
    }

    const controller = new AbortController();
    setLoadingOnline(syncResult?.source === 'unknown');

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

  useEffect(() => {
    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, []);

  if (!word || !result) return null;

  // Exam-standard US/UK studio pronunciation via Youdao DictVoice with automatic browser Neural TTS fallback
  const playExamAudio = (targetWord: string, accent: AccentMode, tagKey: string) => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current = null;
    }
    setPlayingAccent(tagKey);

    const typeCode = accent === 'UK' ? 1 : 2; // 1 = UK British, 2 = US American
    const url = `https://dict.youdao.com/dictvoice?audio=${encodeURIComponent(targetWord)}&type=${typeCode}`;

    try {
      const audio = new Audio(url);
      audioRef.current = audio;
      let settled = false;

      const fallback = () => {
        if (settled) return;
        settled = true;
        speakWithBrowserTts(targetWord, accent);
        window.setTimeout(() => setPlayingAccent((cur) => (cur === tagKey ? null : cur)), 900);
      };

      const failTimer = window.setTimeout(fallback, 2200);

      audio.onended = () => {
        settled = true;
        window.clearTimeout(failTimer);
        setPlayingAccent((cur) => (cur === tagKey ? null : cur));
      };
      audio.onerror = () => {
        window.clearTimeout(failTimer);
        fallback();
      };
      audio.play().catch(() => {
        window.clearTimeout(failTimer);
        fallback();
      });
    } catch {
      speakWithBrowserTts(targetWord, accent);
      window.setTimeout(() => setPlayingAccent((cur) => (cur === tagKey ? null : cur)), 900);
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
      aria-label={`单词释义与近义词：${result.word}`}
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      <div className="relative z-10 w-full sm:max-w-lg rounded-t-3xl sm:rounded-3xl apple-card p-5 sm:p-6 shadow-2xl space-y-4 max-h-[85vh] overflow-y-auto">
        {/* Top Row: Back + Word + POS + IPA + Close */}
        <div className="flex items-start justify-between gap-3">
          <div className="min-w-0 space-y-2">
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
            </div>

            {/* Standard CET-4 Exam Pronunciation Controls: US & UK */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => playExamAudio(result.word, 'US', 'head-US')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                  playingAccent === 'head-US'
                    ? 'bg-[var(--apple-blue)] text-white'
                    : 'bg-[var(--apple-blue-soft)] text-[var(--apple-blue)] hover:opacity-90'
                }`}
              >
                <Volume2 className="h-3.5 w-3.5" />
                美音 US（考场标准）
              </button>
              <button
                type="button"
                onClick={() => playExamAudio(result.word, 'UK', 'head-UK')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                  playingAccent === 'head-UK'
                    ? 'bg-[var(--apple-blue)] text-white'
                    : 'bg-[var(--apple-fill)] text-[var(--ink-primary)] hover:bg-[var(--apple-fill-hover)]'
                }`}
              >
                <Volume2 className="h-3.5 w-3.5" />
                英音 UK（考场标准）
              </button>
            </div>

            {result.matchedLemma !== result.word && (
              <p className="text-xs text-[var(--ink-tertiary)]">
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
                <div
                  key={syn.word}
                  className="group rounded-2xl border border-[var(--apple-border)] bg-[var(--apple-bg)] hover:border-[var(--apple-blue)]/50 hover:bg-[var(--apple-blue-soft)]/40 p-3 transition-all"
                >
                  <div className="flex items-center justify-between gap-1.5">
                    <button
                      type="button"
                      onClick={() => onSelectSynonym(syn.word)}
                      className="text-sm font-semibold text-[var(--apple-blue)] group-hover:underline text-left"
                    >
                      {syn.word}
                    </button>
                    <button
                      type="button"
                      onClick={() => playExamAudio(syn.word, 'US', `syn-${syn.word}`)}
                      aria-label={`朗读 ${syn.word}`}
                      title="听标准美音"
                      className={`inline-flex h-6 w-6 items-center justify-center rounded-full transition-colors ${
                        playingAccent === `syn-${syn.word}`
                          ? 'bg-[var(--apple-blue)] text-white'
                          : 'bg-[var(--apple-card)] text-[var(--ink-secondary)] hover:text-[var(--apple-blue)]'
                      }`}
                    >
                      <Volume2 className="h-3 w-3" />
                    </button>
                  </div>
                  <button
                    type="button"
                    onClick={() => onSelectSynonym(syn.word)}
                    className="mt-0.5 block w-full text-left"
                  >
                    <p className="text-xs text-[var(--ink-primary)]">{syn.zh}</p>
                    {syn.nuance && (
                      <p className="mt-0.5 text-[11px] text-[var(--ink-secondary)]">{syn.nuance}</p>
                    )}
                  </button>
                </div>
              ))}
            </div>
          ) : loadingOnline ? (
            <div className="rounded-2xl border border-dashed border-[var(--apple-border)] p-4 text-center text-xs text-[var(--ink-secondary)]">
              正在查找更多英文近义词...
            </div>
          ) : (
            <div className="rounded-2xl border border-dashed border-[var(--apple-border)] p-3.5 text-center text-xs text-[var(--ink-secondary)]">
              该词为功能词/专有名词，无常见同义替换（点击实词如 significant、alleviate 可看完整同义替换）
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

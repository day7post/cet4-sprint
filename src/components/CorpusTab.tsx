import { useEffect, useRef, useState } from 'react';
import { ArrowRight, Eye, EyeOff, Headphones, Pause, Play, Plus, Volume2 } from 'lucide-react';
import { CORPUS_AUDIO } from '../data/corpusAudioManifest';
import { LISTENING_CORPUS, WRITING_SENTENCES } from '../data/corpusData';
import { useWordLookup } from '../context/WordLookupContext';
import { parseClozeSegments } from '../utils/textHelpers';
import { ClickableEnglishText } from './ClickableEnglishText';

interface CorpusTabProps {
  onSaveWord: (word: string, meaning: string, source: string) => void;
  onUseSentenceInWriting: (sentence: string) => void;
}

export function CorpusTab({ onSaveWord, onUseSentenceInWriting }: CorpusTabProps) {
  const { lookupWord } = useWordLookup();
  const [section, setSection] = useState<'listening' | 'writing'>('listening');
  const [sceneFilter, setSceneFilter] = useState<string>('全部');
  const [clozeMode, setClozeMode] = useState(true);
  const [revealedIds, setRevealedIds] = useState<string[]>([]);

  const audioRef = useRef<HTMLAudioElement | null>(null);
  const [playingId, setPlayingId] = useState<string | null>(null);
  const [playingAll, setPlayingAll] = useState(false);
  const [stopAtSec, setStopAtSec] = useState<number | null>(null);

  const trackMeta = section === 'listening' ? CORPUS_AUDIO.listening : CORPUS_AUDIO.writing;
  const resolvedTrackSrc = `${import.meta.env.BASE_URL}${trackMeta.audioUrl.replace(/^\//, '')}`;
  const scenes = ['全部', ...Array.from(new Set(LISTENING_CORPUS.map((i) => i.scene)))];
  const filteredListening =
    sceneFilter === '全部'
      ? LISTENING_CORPUS
      : LISTENING_CORPUS.filter((i) => i.scene === sceneFilter);

  useEffect(() => {
    setPlayingId(null);
    setPlayingAll(false);
    setStopAtSec(null);
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
  }, [section]);

  const playSingleItem = (itemId: string) => {
    const el = audioRef.current;
    const timing = (trackMeta.timings as Record<string, { start: number; end: number }>)[itemId];
    if (!el || !timing) return;
    if (playingId === itemId && !el.paused) {
      el.pause();
      setPlayingId(null);
      setStopAtSec(null);
      return;
    }
    setPlayingAll(false);
    setPlayingId(itemId);
    setStopAtSec(timing.end);
    el.currentTime = timing.start;
    void el.play();
  };

  const togglePlayAll = () => {
    const el = audioRef.current;
    if (!el) return;
    if (playingAll && !el.paused) {
      el.pause();
      setPlayingAll(false);
      setPlayingId(null);
      return;
    }
    setStopAtSec(null);
    setPlayingAll(true);
    el.currentTime = 0;
    void el.play();
  };

  const toggleReveal = (key: string) => {
    setRevealedIds((prev) => (prev.includes(key) ? prev.filter((x) => x !== key) : [...prev, key]));
  };

  return (
    <div id="corpus-main-section" className="space-y-6 scroll-mt-24">
      <audio
        ref={audioRef}
        key={section}
        src={resolvedTrackSrc}
        preload="metadata"
        onTimeUpdate={() => {
          const el = audioRef.current;
          if (!el) return;
          if (stopAtSec !== null && el.currentTime >= stopAtSec) {
            el.pause();
            setPlayingId(null);
            setStopAtSec(null);
            return;
          }
          if (playingAll) {
            const t = el.currentTime;
            for (const [id, range] of Object.entries(
              trackMeta.timings as Record<string, { start: number; end: number }>
            )) {
              if (t >= range.start - 0.08 && t <= range.end + 0.15) {
                setPlayingId(id);
                break;
              }
            }
          }
        }}
        onEnded={() => {
          setPlayingAll(false);
          setPlayingId(null);
          setStopAtSec(null);
        }}
      />

      {/* Top Controls: Switch between Listening Corpus & Good Writing Sentences + Continuous AI Play */}
      <div className="apple-card rounded-3xl p-5 flex flex-wrap items-center justify-between gap-4">
        <div className="inline-flex rounded-xl bg-[var(--apple-fill)] p-1 text-xs sm:text-[13px]">
          <button
            type="button"
            onClick={() => setSection('listening')}
            className={`rounded-lg px-4 py-1.5 font-medium transition-all ${
              section === 'listening'
                ? 'bg-[var(--apple-card)] text-[var(--ink-primary)] shadow-xs'
                : 'text-[var(--ink-secondary)]'
            }`}
          >
            听力高频场景语料 ({LISTENING_CORPUS.length}句)
          </button>
          <button
            type="button"
            onClick={() => setSection('writing')}
            className={`rounded-lg px-4 py-1.5 font-medium transition-all ${
              section === 'writing'
                ? 'bg-[var(--apple-card)] text-[var(--ink-primary)] shadow-xs'
                : 'text-[var(--ink-secondary)]'
            }`}
          >
            写作/翻译高分好句 ({WRITING_SENTENCES.length}句)
          </button>
        </div>

        <div className="flex flex-wrap items-center gap-2.5">
          {section === 'writing' && (
            <button
              type="button"
              onClick={() => {
                setClozeMode((v) => !v);
                setRevealedIds([]);
              }}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors ${
                clozeMode
                  ? 'bg-[var(--status-amber-soft)] text-[var(--status-amber)]'
                  : 'bg-[var(--apple-fill)] text-[var(--ink-primary)]'
              }`}
            >
              {clozeMode ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              {clozeMode ? '挖空自测中（点蓝块揭晓）' : '开启挖空背诵'}
            </button>
          )}

          <button
            type="button"
            onClick={togglePlayAll}
            className="inline-flex items-center gap-1.5 rounded-full bg-[var(--apple-blue)] hover:bg-[var(--apple-blue-hover)] px-4 py-2 text-xs font-semibold text-white transition-colors"
          >
            {playingAll ? <Pause className="h-3.5 w-3.5" /> : <Headphones className="h-3.5 w-3.5" />}
            {playingAll ? '暂停连播' : 'AI 连续磨耳朵'}
          </button>
        </div>
      </div>

      {/* Section A: Listening High-Frequency Corpus */}
      {section === 'listening' && (
        <div className="space-y-4">
          <div className="flex flex-wrap gap-2">
            {scenes.map((sc) => (
              <button
                key={sc}
                type="button"
                onClick={() => setSceneFilter(sc)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  sceneFilter === sc
                    ? 'bg-[var(--apple-blue)] text-white'
                    : 'bg-[var(--apple-fill)] text-[var(--ink-primary)] hover:bg-[var(--apple-fill-hover)]'
                }`}
              >
                {sc}
              </button>
            ))}
          </div>

          <div className="grid gap-4 md:grid-cols-2">
            {filteredListening.map((item) => {
              const isPlaying = playingId === item.id;
              return (
                <article
                  key={item.id}
                  className={`apple-card rounded-3xl p-5 space-y-3 border transition-colors ${
                    isPlaying ? 'border-[var(--apple-blue)]' : 'border-transparent'
                  }`}
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[var(--apple-fill)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--ink-secondary)]">
                      {item.scene}
                    </span>
                    <button
                      type="button"
                      onClick={() => playSingleItem(item.id)}
                      className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                        isPlaying
                          ? 'bg-[var(--apple-blue)] text-white'
                          : 'bg-[var(--apple-blue-soft)] text-[var(--apple-blue)]'
                      }`}
                    >
                      {isPlaying ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
                      {isPlaying ? '播音中' : '听 AI 原声'}
                    </button>
                  </div>

                  <p className="font-passage text-[15px] leading-relaxed text-[var(--ink-primary)]">
                    <ClickableEnglishText
                      text={item.en}
                      source={`听力语料:${item.scene}`}
                    />
                  </p>
                  <p className="text-xs text-[var(--ink-secondary)]">{item.zh}</p>

                  <div className="rounded-xl bg-[var(--status-amber-soft)]/70 px-3 py-2 text-xs text-[var(--ink-primary)]">
                    <span className="font-semibold text-[var(--status-amber)]">考场替换点：</span>
                    {item.paraphrase}
                  </div>

                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {item.keywords.map((kw) => (
                      <div
                        key={kw}
                        className="inline-flex items-center rounded-full bg-[var(--apple-fill)] text-[11px] font-medium text-[var(--ink-primary)] overflow-hidden"
                      >
                        <button
                          type="button"
                          onClick={() => lookupWord(kw, `听力语料:${item.scene}`)}
                          title="点击查英语近义词"
                          className="px-2.5 py-1 hover:bg-[var(--apple-blue-soft)] hover:text-[var(--apple-blue)] transition-colors"
                        >
                          {kw}
                        </button>
                        <button
                          type="button"
                          onClick={() => onSaveWord(kw, item.paraphrase, `听力语料:${item.scene}`)}
                          aria-label={`收藏 ${kw}`}
                          title="加入生词本"
                          className="pr-2 pl-1 py-1 hover:bg-[var(--apple-fill-hover)] text-[var(--apple-blue)]"
                        >
                          <Plus className="h-3 w-3" />
                        </button>
                      </div>
                    ))}
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      )}

      {/* Section B: High-Score Writing & Translation Sentences */}
      {section === 'writing' && (
        <div className="space-y-4">
          {WRITING_SENTENCES.map((sent) => {
            const isPlaying = playingId === sent.id;
            const segments = parseClozeSegments(sent.template);
            return (
              <article
                key={sent.id}
                className={`apple-card rounded-3xl p-6 space-y-3 border transition-colors ${
                  isPlaying ? 'border-[var(--apple-blue)]' : 'border-transparent'
                }`}
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <span className="rounded-full bg-[var(--apple-blue-soft)] px-3 py-0.5 text-xs font-semibold text-[var(--apple-blue)]">
                      {sent.category}
                    </span>
                    <span className="text-xs text-[var(--ink-secondary)]">{sent.useCase}</span>
                  </div>

                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => playSingleItem(sent.id)}
                      className={`inline-flex items-center gap-1 rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                        isPlaying
                          ? 'bg-[var(--apple-blue)] text-white'
                          : 'bg-[var(--apple-fill)] text-[var(--ink-primary)] hover:bg-[var(--apple-fill-hover)]'
                      }`}
                    >
                      <Volume2 className="h-3.5 w-3.5" />
                      {isPlaying ? '朗读中' : '听读背诵'}
                    </button>
                    <button
                      type="button"
                      onClick={() => onSaveWord(sent.plainEn, sent.zh, `高分好句:${sent.category}`)}
                      className="inline-flex items-center gap-1 rounded-full bg-[var(--apple-fill)] hover:bg-[var(--apple-fill-hover)] px-3 py-1 text-xs font-medium text-[var(--ink-primary)]"
                    >
                      <Plus className="h-3.5 w-3.5 text-[var(--apple-blue)]" />
                      收藏好句
                    </button>
                    <button
                      type="button"
                      onClick={() => onUseSentenceInWriting(sent.plainEn)}
                      className="inline-flex items-center gap-1 rounded-full bg-[var(--apple-blue-soft)] px-3 py-1 text-xs font-semibold text-[var(--apple-blue)] hover:opacity-90"
                    >
                      带去写作台
                      <ArrowRight className="h-3 w-3" />
                    </button>
                  </div>
                </div>

                <div className="font-passage text-[16px] leading-8 text-[var(--ink-primary)]">
                  {segments.map((seg, idx) => {
                    if (seg.type === 'text') {
                      return (
                        <ClickableEnglishText
                          key={idx}
                          text={seg.content}
                          source={`高分好句:${sent.category}`}
                        />
                      );
                    }
                    const key = `${sent.id}-${seg.id}`;
                    const shown = !clozeMode || revealedIds.includes(key);
                    return (
                      <button
                        key={idx}
                        type="button"
                        onClick={() => clozeMode && toggleReveal(key)}
                        className={`cloze-blank mx-1 inline-block rounded-lg px-2 py-0.5 text-[15px] align-baseline ${
                          shown
                            ? 'bg-[var(--status-amber-soft)] text-[var(--ink-primary)]'
                            : 'bg-[var(--apple-blue-soft)] text-transparent select-none hover:bg-[var(--apple-blue)]/20'
                        }`}
                      >
                        {seg.content}
                      </button>
                    );
                  })}
                </div>

                <p className="text-sm text-[var(--ink-secondary)]">{sent.zh}</p>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}

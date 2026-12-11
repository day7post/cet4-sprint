import { useEffect, useRef, useState } from 'react';
import {
  Eye,
  EyeOff,
  FileAudio,
  Headphones,
  Pause,
  Play,
  Repeat,
  RotateCcw,
  Volume2,
} from 'lucide-react';
import { AUDIO_MANIFEST } from '../data/audioManifest';
import {
  LISTENING_IRON_RULES,
  LISTENING_SECTIONS,
  LISTENING_SETS,
} from '../data/listeningData';
import type { MistakeItem } from '../utils/mistakeStore';
import { ClickableEnglishText } from './ClickableEnglishText';

interface ListeningTabProps {
  onRecordMistakes?: (items: MistakeItem[]) => void;
  onReportListeningMetric?: (correct: number, total: number) => void;
}

type ListeningSubTab = 'drill' | 'tactics' | 'local';

function formatTime(sec: number): string {
  if (!Number.isFinite(sec) || sec < 0) return '00:00';
  const m = Math.floor(sec / 60);
  const s = Math.floor(sec % 60);
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

export function ListeningTab({
  onRecordMistakes,
  onReportListeningMetric,
}: ListeningTabProps) {
  const [subTab, setSubTab] = useState<ListeningSubTab>('drill');
  const [activeSetId, setActiveSetId] = useState(LISTENING_SETS[0].id);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const [showTranscript, setShowTranscript] = useState(false);

  // Built-in AI Exam Audio player state
  const examAudioRef = useRef<HTMLAudioElement | null>(null);
  const [examPlaying, setExamPlaying] = useState(false);
  const [examTime, setExamTime] = useState(0);
  const [examDuration, setExamDuration] = useState(0);
  const [examRate, setExamRate] = useState(1);
  const [stopAtSec, setStopAtSec] = useState<number | null>(null);

  // Local MP3 Player state
  const localAudioRef = useRef<HTMLAudioElement | null>(null);
  const [audioUrl, setAudioUrl] = useState<string | null>(null);
  const [audioName, setAudioName] = useState<string>('');
  const [mp3Playing, setMp3Playing] = useState(false);
  const [mp3Rate, setMp3Rate] = useState(1);
  const [currentTime, setCurrentTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [loopA, setLoopA] = useState<number | null>(null);
  const [loopB, setLoopB] = useState<number | null>(null);

  const activeSet = LISTENING_SETS.find((s) => s.id === activeSetId) || LISTENING_SETS[0];
  const totalListeningQuestions = LISTENING_SETS.reduce((sum, s) => sum + s.questions.length, 0);
  const audioMeta = AUDIO_MANIFEST[activeSet.id];
  const resolvedAudioSrc = `${import.meta.env.BASE_URL}${(audioMeta?.audioUrl || `/audio/${activeSet.id}.mp3`).replace(/^\//, '')}`;

  useEffect(() => {
    setAnswers({});
    setSubmitted(false);
    setShowTranscript(false);
    setExamPlaying(false);
    setExamTime(0);
    setStopAtSec(null);
    if (examAudioRef.current) {
      examAudioRef.current.pause();
      examAudioRef.current.currentTime = 0;
      examAudioRef.current.playbackRate = examRate;
    }
  }, [activeSetId, examRate]);

  useEffect(() => {
    return () => {
      if (audioUrl) URL.revokeObjectURL(audioUrl);
    };
  }, [audioUrl]);

  const toggleExamPlay = () => {
    const el = examAudioRef.current;
    if (!el) return;
    setStopAtSec(null);
    if (el.paused) {
      el.playbackRate = examRate;
      void el.play();
      setExamPlaying(true);
    } else {
      el.pause();
      setExamPlaying(false);
    }
  };

  const playExactRange = (start: number, end: number) => {
    const el = examAudioRef.current;
    if (!el) return;
    el.currentTime = start;
    el.playbackRate = examRate;
    setStopAtSec(end);
    void el.play();
    setExamPlaying(true);
  };

  // Detect currently speaking line or question from manifest timestamps
  let activeLineId: number | null = null;
  let activeQuestionId: number | null = null;
  if (audioMeta) {
    for (const [lid, range] of Object.entries(audioMeta.lineTimings)) {
      if (examTime >= range.start - 0.08 && examTime <= range.end + 0.15) {
        activeLineId = Number(lid);
        break;
      }
    }
    for (const [qid, range] of Object.entries(audioMeta.questionTimings)) {
      if (examTime >= range.start - 0.08 && examTime <= range.end + 0.15) {
        activeQuestionId = Number(qid);
        break;
      }
    }
  }

  const handleLoadFile = (file: File | undefined) => {
    if (!file) return;
    if (audioUrl) URL.revokeObjectURL(audioUrl);
    const nextUrl = URL.createObjectURL(file);
    setAudioUrl(nextUrl);
    setAudioName(file.name);
    setLoopA(null);
    setLoopB(null);
    setMp3Playing(false);
  };

  const correctCount = activeSet.questions.filter(
    (q) => answers[q.id] === q.answerIndex
  ).length;

  return (
    <div id="listening-main-section" className="space-y-6 scroll-mt-24">
      {/* Sub-navigation */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl bg-[var(--apple-fill)] p-1 text-xs sm:text-[13px]">
          {(
            [
              { id: 'drill', label: `AI 仿考场精听 (${LISTENING_SETS.length}套/${totalListeningQuestions}题)` },
              { id: 'tactics', label: '考场 6 条铁律' },
              { id: 'local', label: '导入本地真题 MP3' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setSubTab(item.id)}
              className={`rounded-lg px-3.5 py-1.5 font-medium transition-all ${
                subTab === item.id
                  ? 'bg-[var(--apple-card)] text-[var(--ink-primary)] shadow-xs'
                  : 'text-[var(--ink-secondary)]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>

        <span className="rounded-full bg-[var(--status-red-soft)] px-3 py-1 text-xs font-semibold text-[var(--status-red)]">
          红线：10:05 结束立刻收答题卡 1，务必边听边涂
        </span>
      </div>

      {/* 1. AI Neural Exam Listening Drill */}
      {subTab === 'drill' && (
        <section className="apple-card rounded-3xl p-6 space-y-6">
          {/* 6 Set Switcher */}
          <div className="flex flex-wrap gap-2">
            {LISTENING_SETS.map((set) => (
              <button
                key={set.id}
                type="button"
                onClick={() => setActiveSetId(set.id)}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  set.id === activeSet.id
                    ? 'bg-[var(--apple-blue)] text-white'
                    : 'bg-[var(--apple-fill)] text-[var(--ink-primary)] hover:bg-[var(--apple-fill-hover)]'
                }`}
              >
                {set.type} · {set.topicTag}
              </button>
            ))}
          </div>

          {/* Apple Broadcast AI Audio Player */}
          <div className="rounded-2xl bg-[var(--apple-bg)] p-5 space-y-4">
            <audio
              ref={examAudioRef}
              key={activeSet.id}
              src={resolvedAudioSrc}
              preload="metadata"
              onLoadedMetadata={() => {
                setExamDuration(examAudioRef.current?.duration || audioMeta?.totalDuration || 0);
              }}
              onTimeUpdate={() => {
                const el = examAudioRef.current;
                if (!el) return;
                setExamTime(el.currentTime);
                if (stopAtSec !== null && el.currentTime >= stopAtSec) {
                  el.pause();
                  setExamPlaying(false);
                  setStopAtSec(null);
                }
              }}
              onEnded={() => {
                setExamPlaying(false);
                setStopAtSec(null);
              }}
            />

            <div className="flex flex-wrap items-start justify-between gap-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="inline-flex items-center gap-1 rounded-full bg-[var(--apple-blue-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--apple-blue)]">
                    <Headphones className="h-3 w-3" />
                    {activeSet.voiceCast}
                  </span>
                  {examPlaying && activeLineId !== null && (
                    <span className="rounded-full bg-[var(--status-green-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--status-green)]">
                      正在播报：正文第 {activeLineId} 句
                    </span>
                  )}
                  {examPlaying && activeQuestionId !== null && (
                    <span className="rounded-full bg-[var(--status-amber-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--status-amber)]">
                      正在播报：第 {activeQuestionId} 题提问
                    </span>
                  )}
                </div>
                <h2 className="mt-2 text-base font-semibold text-[var(--ink-primary)]">
                  {activeSet.title}
                </h2>
                <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                  含考场原版导语 + 真人质感 AI 播音 + 结尾逐题英文提问，完全模拟四级真考盲听。
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {[0.85, 0.95, 1, 1.15].map((r) => (
                  <button
                    key={r}
                    type="button"
                    onClick={() => {
                      setExamRate(r);
                      if (examAudioRef.current) examAudioRef.current.playbackRate = r;
                    }}
                    className={`rounded-full px-2.5 py-1 text-xs font-medium tabular-nums transition-colors ${
                      examRate === r
                        ? 'bg-[var(--apple-blue)] text-white'
                        : 'bg-[var(--apple-card)] border border-[var(--apple-border)] text-[var(--ink-primary)]'
                    }`}
                  >
                    {r === 1 ? '1.0x 原速' : `${r}x`}
                  </button>
                ))}
              </div>
            </div>

            <div className="flex items-center gap-3">
              <button
                type="button"
                onClick={toggleExamPlay}
                className="inline-flex items-center gap-1.5 rounded-full bg-[var(--apple-blue)] hover:bg-[var(--apple-blue-hover)] px-5 py-2 text-xs font-semibold text-white transition-colors shrink-0"
              >
                {examPlaying ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                {examPlaying ? '暂停' : '开始仿考播音'}
              </button>

              <button
                type="button"
                onClick={() => {
                  if (examAudioRef.current) {
                    const next = Math.max(0, examAudioRef.current.currentTime - 5);
                    examAudioRef.current.currentTime = next;
                    setExamTime(next);
                  }
                }}
                className="rounded-full bg-[var(--apple-card)] border border-[var(--apple-border)] px-3 py-1.5 text-xs font-medium shrink-0"
              >
                -5s
              </button>
              <button
                type="button"
                onClick={() => {
                  if (examAudioRef.current) {
                    const maxD = examDuration || audioMeta?.totalDuration || 60;
                    const next = Math.min(maxD, examAudioRef.current.currentTime + 5);
                    examAudioRef.current.currentTime = next;
                    setExamTime(next);
                  }
                }}
                className="rounded-full bg-[var(--apple-card)] border border-[var(--apple-border)] px-3 py-1.5 text-xs font-medium shrink-0"
              >
                +5s
              </button>

              <input
                type="range"
                min={0}
                max={examDuration || audioMeta?.totalDuration || 100}
                step={0.2}
                value={examTime}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  setStopAtSec(null);
                  if (examAudioRef.current) examAudioRef.current.currentTime = val;
                  setExamTime(val);
                }}
                className="flex-1 accent-[var(--apple-blue)] cursor-pointer"
                aria-label="播放进度"
              />

              <span className="text-xs font-semibold tabular-nums text-[var(--ink-secondary)] shrink-0">
                {formatTime(examTime)} / {formatTime(examDuration || audioMeta?.totalDuration || 0)}
              </span>
            </div>
          </div>

          {/* Questions + Transcript Split */}
          <div className="grid gap-6 lg:grid-cols-12">
            <div className="lg:col-span-6 space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-sm font-semibold text-[var(--ink-primary)]">
                  答题区（盲听时仅展示 A–D 选项，交卷后显示英文提问）
                </h3>
                {submitted && (
                  <span className="text-xs font-semibold tabular-nums text-[var(--apple-blue)]">
                    答对 {correctCount} / {activeSet.questions.length}
                  </span>
                )}
              </div>

              {activeSet.questions.map((q) => {
                const chosen = answers[q.id];
                const qTiming = audioMeta?.questionTimings[q.id];
                const isSpeakingThisQ = activeQuestionId === q.id;
                return (
                  <div
                    key={q.id}
                    className={`rounded-2xl p-4 space-y-2.5 border transition-colors ${
                      isSpeakingThisQ
                        ? 'border-[var(--apple-blue)] bg-[var(--apple-blue-soft)]/50'
                        : 'border-transparent bg-[var(--apple-bg)]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2 text-xs font-semibold text-[var(--ink-primary)]">
                      <div className="flex items-center gap-2">
                        <span>Question {q.id}</span>
                        {qTiming && (
                          <button
                            type="button"
                            onClick={() => playExactRange(qTiming.start, qTiming.end)}
                            className="inline-flex items-center gap-1 rounded-full bg-[var(--apple-card)] border border-[var(--apple-border)] px-2 py-0.5 text-[11px] font-medium text-[var(--apple-blue)] hover:border-[var(--apple-blue)]"
                          >
                            <Volume2 className="h-3 w-3" />
                            重听提问
                          </button>
                        )}
                      </div>
                      {submitted && (
                        <span className="rounded-full bg-[var(--status-amber-soft)] px-2.5 py-0.5 text-[11px] text-[var(--status-amber)]">
                          {q.tacticTag}
                        </span>
                      )}
                    </div>

                    {(submitted || showTranscript) && (
                      <p className="font-passage text-sm font-medium text-[var(--apple-blue)]">
                        {q.questionText}
                      </p>
                    )}

                    <div className="space-y-2">
                      {q.options.map((opt, idx) => {
                        const letter = String.fromCharCode(65 + idx);
                        const isPicked = chosen === idx;
                        const isCorrect = q.answerIndex === idx;
                        let styleClass =
                          'bg-[var(--apple-card)] border-[var(--apple-border)] text-[var(--ink-primary)] hover:border-[var(--apple-blue)]';
                        if (submitted) {
                          if (isCorrect) {
                            styleClass =
                              'bg-[var(--status-green-soft)] border-[var(--status-green)] text-[var(--status-green)] font-medium';
                          } else if (isPicked && !isCorrect) {
                            styleClass =
                              'bg-[var(--status-red-soft)] border-[var(--status-red)] text-[var(--status-red)]';
                          }
                        } else if (isPicked) {
                          styleClass =
                            'bg-[var(--apple-blue-soft)] border-[var(--apple-blue)] text-[var(--apple-blue)] font-medium';
                        }

                        return (
                          <button
                            key={letter}
                            type="button"
                            onClick={() =>
                              !submitted && setAnswers((prev) => ({ ...prev, [q.id]: idx }))
                            }
                            className={`w-full text-left rounded-xl border px-3.5 py-2.5 text-sm font-passage transition-colors ${styleClass}`}
                          >
                            <span className="font-sans font-semibold mr-2">{letter}.</span>
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {submitted && (
                      <p className="text-xs leading-relaxed text-[var(--ink-secondary)] pt-2 border-t border-[var(--apple-border)]">
                        <strong className="text-[var(--ink-primary)]">解析：</strong>
                        {q.explanation}
                      </p>
                    )}
                  </div>
                );
              })}

              <div className="flex flex-wrap gap-2.5">
                {!submitted ? (
                  <button
                    type="button"
                    onClick={() => {
                      setSubmitted(true);
                      setShowTranscript(true);
                      const correctCount = activeSet.questions.filter(
                        (q) => answers[q.id] === q.answerIndex
                      ).length;
                      onReportListeningMetric?.(correctCount, activeSet.questions.length);
                      if (onRecordMistakes) {
                        const wrong: MistakeItem[] = activeSet.questions
                          .filter((q) => answers[q.id] !== q.answerIndex)
                          .map((q) => ({
                            id: `listening-${activeSet.id}-${q.id}`,
                            source: 'listening',
                            title: activeSet.title,
                            questionText: `Q${q.id}. ${q.questionText}`,
                            yourAnswer:
                              answers[q.id] !== undefined
                                ? `${String.fromCharCode(65 + answers[q.id])}. ${q.options[answers[q.id]]}`
                                : '未作答',
                            correctAnswer: `${String.fromCharCode(65 + q.answerIndex)}. ${q.options[q.answerIndex]}`,
                            explanation: q.explanation,
                            addedAt: Date.now(),
                            resolved: false,
                          }));
                        if (wrong.length > 0) onRecordMistakes(wrong);
                      }
                    }}
                    className="rounded-full bg-[var(--apple-blue)] hover:bg-[var(--apple-blue-hover)] px-5 py-2.5 text-xs font-semibold text-white transition-colors"
                  >
                    交卷并高亮原文考点
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setAnswers({});
                      setSubmitted(false);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--apple-fill)] hover:bg-[var(--apple-fill-hover)] px-4 py-2.5 text-xs font-semibold text-[var(--ink-primary)]"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    重做本套
                  </button>
                )}

                <button
                  type="button"
                  onClick={() => setShowTranscript((v) => !v)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--apple-fill)] hover:bg-[var(--apple-fill-hover)] px-4 py-2.5 text-xs font-semibold text-[var(--ink-primary)]"
                >
                  {showTranscript ? (
                    <EyeOff className="h-3.5 w-3.5" />
                  ) : (
                    <Eye className="h-3.5 w-3.5" />
                  )}
                  {showTranscript ? '隐藏原文（保持盲听）' : '查看原文与考点'}
                </button>
              </div>
            </div>

            <div className="lg:col-span-6 space-y-3">
              <h3 className="text-sm font-semibold text-[var(--ink-primary)]">
                同步精听原文（点卡片重听该句 AI 原音 · 点任意英文词查近义词）
              </h3>

              {!showTranscript ? (
                <div className="rounded-2xl bg-[var(--apple-bg)] p-10 text-center text-sm text-[var(--ink-secondary)] space-y-2">
                  <p className="font-medium text-[var(--ink-primary)]">当前为盲听模拟模式</p>
                  <p className="text-xs">
                    点击上方「开始仿考播音」像真考场一样先盲听选出 A–D，交卷后再核对原文与出题信号句。
                  </p>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {activeSet.transcript.map((line) => {
                    const timing = audioMeta?.lineTimings[line.id];
                    const isActive = activeLineId === line.id;
                    const hasClue = line.clueFor && line.clueFor.length > 0;
                    return (
                      <div
                        key={line.id}
                        onClick={() => timing && playExactRange(timing.start, timing.end)}
                        className={`cursor-pointer rounded-2xl border p-4 transition-colors ${
                          isActive
                            ? 'border-[var(--apple-blue)] bg-[var(--apple-blue-soft)]'
                            : hasClue
                              ? 'border-transparent bg-[var(--status-amber-soft)]/70 hover:border-[var(--apple-blue)]/40'
                              : 'border-transparent bg-[var(--apple-bg)] hover:border-[var(--apple-border)]'
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2 text-xs">
                          <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--apple-blue)]">
                            <Volume2 className="h-3.5 w-3.5" />
                            {line.speaker.replace(/ (US|UK)$/, '')}
                          </span>
                          {hasClue && (
                            <span className="rounded-full bg-[var(--apple-card)] px-2.5 py-0.5 font-semibold text-[var(--status-amber)]">
                              第 {line.clueFor?.join(',')} 题出题句
                            </span>
                          )}
                        </div>
                        <p className="mt-1.5 font-passage text-[15px] leading-relaxed text-[var(--ink-primary)]">
                          <ClickableEnglishText
                            text={line.text}
                            source={`听力:${activeSet.title}`}
                          />
                        </p>
                        <p className="mt-1 text-xs text-[var(--ink-secondary)]">{line.cn}</p>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          </div>
        </section>
      )}

      {/* 2. Tactics */}
      {subTab === 'tactics' && (
        <div className="space-y-5">
          <section className="apple-card rounded-3xl p-6 space-y-4">
            <h2 className="text-lg font-semibold text-[var(--ink-primary)]">
              考场 6 条抢分铁律
            </h2>
            <div className="grid gap-3 sm:grid-cols-2">
              {LISTENING_IRON_RULES.map((rule) => (
                <div
                  key={rule}
                  className="rounded-2xl bg-[var(--apple-bg)] p-4 text-sm leading-relaxed text-[var(--ink-primary)]"
                >
                  {rule}
                </div>
              ))}
            </div>
          </section>

          <div className="grid gap-4 md:grid-cols-3">
            {LISTENING_SECTIONS.map((sec) => (
              <div key={sec.id} className="apple-card rounded-3xl p-5 space-y-2.5">
                <div className="text-xs font-semibold text-[var(--apple-blue)]">{sec.weight}</div>
                <h3 className="text-base font-semibold text-[var(--ink-primary)]">{sec.name}</h3>
                <ul className="space-y-1.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {sec.tactics.map((t) => (
                    <li key={t}>• {t}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* 3. Local MP3 Player */}
      {subTab === 'local' && (
        <section className="apple-card rounded-3xl p-6 space-y-5">
          <div>
            <h2 className="text-lg font-semibold text-[var(--ink-primary)]">
              本地真题 MP3 精听台（倍速 + A-B 循环复读）
            </h2>
            <p className="mt-1 text-sm text-[var(--ink-secondary)]">
              选择你从 CET46-Resources 下载的真题 MP3 音频，纯本地播放不上传服务器。
            </p>
          </div>

          <label className="flex flex-col items-center justify-center gap-2.5 rounded-2xl border-2 border-dashed border-[var(--apple-border)] bg-[var(--apple-bg)] p-8 cursor-pointer hover:border-[var(--apple-blue)] transition-colors">
            <FileAudio className="h-8 w-8 text-[var(--apple-blue)]" />
            <span className="text-sm font-medium text-[var(--ink-primary)]">
              {audioName ? `已载入：${audioName}` : '点击选择本地 MP3 / WAV / M4A 音频'}
            </span>
            <input
              type="file"
              accept="audio/*"
              onChange={(e) => handleLoadFile(e.target.files?.[0])}
              className="hidden"
            />
          </label>

          {audioUrl && (
            <div className="rounded-2xl bg-[var(--apple-bg)] p-5 space-y-4">
              <audio
                ref={localAudioRef}
                src={audioUrl}
                onLoadedMetadata={() => setDuration(localAudioRef.current?.duration || 0)}
                onTimeUpdate={() => {
                  const el = localAudioRef.current;
                  if (!el) return;
                  setCurrentTime(el.currentTime);
                  if (loopA !== null && loopB !== null && loopB > loopA && el.currentTime >= loopB) {
                    el.currentTime = loopA;
                  }
                }}
                onEnded={() => setMp3Playing(false)}
              />

              <div className="flex items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    const el = localAudioRef.current;
                    if (!el) return;
                    if (el.paused) {
                      void el.play();
                      setMp3Playing(true);
                    } else {
                      el.pause();
                      setMp3Playing(false);
                    }
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--apple-blue)] px-4 py-2 text-xs font-semibold text-white"
                >
                  {mp3Playing ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
                  {mp3Playing ? '暂停' : '播放'}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    if (localAudioRef.current)
                      localAudioRef.current.currentTime = Math.max(0, currentTime - 5);
                  }}
                  className="rounded-full bg-[var(--apple-card)] border border-[var(--apple-border)] px-3 py-1.5 text-xs font-medium"
                >
                  -5s
                </button>
                <button
                  type="button"
                  onClick={() => {
                    if (localAudioRef.current)
                      localAudioRef.current.currentTime = Math.min(duration, currentTime + 5);
                  }}
                  className="rounded-full bg-[var(--apple-card)] border border-[var(--apple-border)] px-3 py-1.5 text-xs font-medium"
                >
                  +5s
                </button>

                <span className="ml-auto text-xs font-semibold tabular-nums text-[var(--ink-secondary)]">
                  {formatTime(currentTime)} / {formatTime(duration)}
                </span>
              </div>

              <input
                type="range"
                min={0}
                max={duration || 100}
                step={0.5}
                value={currentTime}
                onChange={(e) => {
                  const val = Number(e.target.value);
                  if (localAudioRef.current) localAudioRef.current.currentTime = val;
                  setCurrentTime(val);
                }}
                className="w-full accent-[var(--apple-blue)]"
              />

              <div className="flex flex-wrap items-center justify-between gap-3 text-xs">
                <div className="flex items-center gap-1.5">
                  <span className="text-[var(--ink-secondary)]">倍速：</span>
                  {[0.75, 0.9, 1, 1.15, 1.3].map((r) => (
                    <button
                      key={r}
                      type="button"
                      onClick={() => {
                        setMp3Rate(r);
                        if (localAudioRef.current) localAudioRef.current.playbackRate = r;
                      }}
                      className={`rounded-full px-2.5 py-1 tabular-nums font-medium ${
                        mp3Rate === r
                          ? 'bg-[var(--apple-blue)] text-white'
                          : 'bg-[var(--apple-card)] border border-[var(--apple-border)]'
                      }`}
                    >
                      {r}x
                    </button>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <Repeat className="h-3.5 w-3.5 text-[var(--apple-blue)]" />
                  <button
                    type="button"
                    onClick={() => setLoopA(currentTime)}
                    className="rounded-full bg-[var(--apple-card)] border border-[var(--apple-border)] px-3 py-1"
                  >
                    设 A 点 {loopA !== null ? `(${formatTime(loopA)})` : ''}
                  </button>
                  <button
                    type="button"
                    onClick={() => setLoopB(currentTime)}
                    className="rounded-full bg-[var(--apple-card)] border border-[var(--apple-border)] px-3 py-1"
                  >
                    设 B 点 {loopB !== null ? `(${formatTime(loopB)})` : ''}
                  </button>
                  {(loopA !== null || loopB !== null) && (
                    <button
                      type="button"
                      onClick={() => {
                        setLoopA(null);
                        setLoopB(null);
                      }}
                      className="font-medium text-[var(--status-red)] hover:underline"
                    >
                      清除
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </section>
      )}
    </div>
  );
}

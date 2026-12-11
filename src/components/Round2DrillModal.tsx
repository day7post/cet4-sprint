import { useEffect, useMemo, useState } from 'react';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  RotateCcw,
  Sparkles,
  Target,
  TrendingUp,
  Trophy,
  X,
  XCircle,
} from 'lucide-react';
import { useWordLookup } from '../context/WordLookupContext';
import type { SavedWord } from '../types/cet4';
import type { MistakeItem } from '../utils/mistakeStore';
import {
  buildRound2DrillQueue,
  diagnoseRound1,
  type MultiRoundHistory,
  type Round1Metrics,
} from '../utils/roundMetrics';

interface Round2DrillModalProps {
  open: boolean;
  onClose: () => void;
  metrics: Round1Metrics;
  mistakes: MistakeItem[];
  savedWords: SavedWord[];
  history: MultiRoundHistory;
  onCompleteRound: (roundNumber: number, results: Record<string, boolean>) => void;
  onResolveMistake: (mistakeId: string) => void;
}

export function Round2DrillModal({
  open,
  onClose,
  metrics,
  mistakes,
  savedWords,
  history,
  onCompleteRound,
  onResolveMistake,
}: Round2DrillModalProps) {
  const { lookupWord } = useWordLookup();
  const [activeRoundNumber, setActiveRoundNumber] = useState(
    () => history.completedRounds.length + 2
  );
  const [sessionQueue, setSessionQueue] = useState(() =>
    buildRound2DrillQueue(metrics, mistakes, savedWords, 8, history)
  );
  const [retryOnlyWrongIds, setRetryOnlyWrongIds] = useState<string[] | null>(null);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [pickedIndex, setPickedIndex] = useState<number | null>(null);
  const [results, setResults] = useState<Record<string, boolean>>({});
  const [finished, setFinished] = useState(false);

  const diagnosis = useMemo(() => diagnoseRound1(metrics), [metrics]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [open, onClose]);

  const activeQueue = useMemo(() => {
    if (!retryOnlyWrongIds) return sessionQueue;
    return sessionQueue.filter((q) => retryOnlyWrongIds.includes(q.id));
  }, [sessionQueue, retryOnlyWrongIds]);

  if (!open) return null;

  const currentQuestion = activeQueue[currentIdx];
  const answeredCount = Object.keys(results).length;
  const correctCount = Object.values(results).filter(Boolean).length;
  const wrongIds = Object.entries(results)
    .filter(([, ok]) => !ok)
    .map(([id]) => id);
  const currentAccuracy =
    activeQueue.length > 0 ? Math.round((correctCount / activeQueue.length) * 100) : 0;

  const masteredTotal = Object.values(history.questionStats).filter(
    (s) => s.lastCorrect && s.correct >= 2
  ).length;
  const stubbornWrongTotal = Object.values(history.questionStats).filter((s) => !s.lastCorrect).length;

  const handleChoose = (optionIdx: number) => {
    if (!currentQuestion || pickedIndex !== null) return;
    setPickedIndex(optionIdx);
    const isRight = optionIdx === currentQuestion.answerIndex;
    setResults((prev) => ({ ...prev, [currentQuestion.id]: isRight }));
    if (isRight && currentQuestion.relatedMistakeId) {
      onResolveMistake(currentQuestion.relatedMistakeId);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 < activeQueue.length) {
      setCurrentIdx((i) => i + 1);
      setPickedIndex(null);
    } else {
      onCompleteRound(activeRoundNumber, results);
      setFinished(true);
    }
  };

  const handleStartNextCumulativeRound = () => {
    const nextRound = activeRoundNumber + 1;
    // Build fresh queue using the just-updated cumulative history (parent updates `history` on onCompleteRound)
    const nextQueue = buildRound2DrillQueue(metrics, mistakes, savedWords, 8, history);
    setActiveRoundNumber(nextRound);
    setSessionQueue(nextQueue);
    setRetryOnlyWrongIds(null);
    setCurrentIdx(0);
    setPickedIndex(null);
    setResults({});
    setFinished(false);
  };

  const handleRetryWrongOnly = () => {
    if (wrongIds.length === 0) return;
    setRetryOnlyWrongIds(wrongIds);
    setCurrentIdx(0);
    setPickedIndex(null);
    setResults({});
    setFinished(false);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/45 backdrop-blur-xs p-0 sm:p-6 no-print"
      role="dialog"
      aria-modal="true"
      aria-label={`第 ${activeRoundNumber} 轮定点补漏`}
    >
      <div className="fixed inset-0" onClick={onClose} aria-hidden="true" />

      <div className="relative z-10 w-full max-w-3xl max-h-[90vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl apple-card p-5 sm:p-7 shadow-2xl space-y-5">
        {/* Header */}
        <div className="flex items-start justify-between gap-3 pb-4 border-b border-[var(--apple-border)]">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--apple-blue-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--apple-blue)]">
                <Target className="h-3.5 w-3.5" />
                第 {activeRoundNumber} 轮补漏 · 基于前 {activeRoundNumber - 1} 轮全部记录
              </span>
              {masteredTotal > 0 && (
                <span className="rounded-full bg-[var(--status-green-soft)] px-2 py-0.5 text-[11px] font-semibold text-[var(--status-green)]">
                  累计已攻克 {masteredTotal} 项
                </span>
              )}
              {stubbornWrongTotal > 0 && (
                <span className="rounded-full bg-[var(--status-red-soft)] px-2 py-0.5 text-[11px] font-semibold text-[var(--status-red)]">
                  待复仇弱项 {stubbornWrongTotal} 项
                </span>
              )}
            </div>
            <h2 className="text-xl font-semibold text-[var(--ink-primary)]">
              {diagnosis.headline}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="关闭多轮补漏弹窗"
            className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-[var(--apple-fill)] hover:bg-[var(--apple-fill-hover)] text-[var(--ink-secondary)]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Cumulative Multi-Round Trajectory Strip */}
        {history.completedRounds.length > 0 && (
          <div className="flex flex-wrap items-center gap-2 rounded-2xl bg-[var(--apple-bg)] px-4 py-2.5 border border-[var(--apple-border)] text-xs">
            <span className="inline-flex items-center gap-1 font-semibold text-[var(--ink-primary)]">
              <TrendingUp className="h-3.5 w-3.5 text-[var(--status-green)]" />
              历轮提分轨迹：
            </span>
            {history.completedRounds.map((r) => (
              <span
                key={`${r.roundNumber}-${r.completedAt}`}
                className="rounded-full bg-[var(--apple-card)] border border-[var(--apple-border)] px-2.5 py-0.5 tabular-nums text-[var(--ink-secondary)]"
              >
                第 {r.roundNumber} 轮{' '}
                <strong
                  className={
                    r.accuracyPct >= 80
                      ? 'text-[var(--status-green)]'
                      : 'text-[var(--status-amber)]'
                  }
                >
                  {r.accuracyPct}%
                </strong>
              </span>
            ))}
            {!finished && (
              <span className="rounded-full bg-[var(--apple-blue-soft)] px-2.5 py-0.5 font-semibold text-[var(--apple-blue)]">
                → 第 {activeRoundNumber} 轮进行中
              </span>
            )}
          </div>
        )}

        {/* Round 1 Score Telemetry Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
          {diagnosis.modules.map((mod) => {
            const badgeColor =
              mod.status === 'weak'
                ? 'bg-[var(--status-red-soft)] text-[var(--status-red)]'
                : mod.status === 'strong'
                  ? 'bg-[var(--status-green-soft)] text-[var(--status-green)]'
                  : mod.status === 'ok'
                    ? 'bg-[var(--status-amber-soft)] text-[var(--status-amber)]'
                    : 'bg-[var(--apple-fill)] text-[var(--ink-tertiary)]';
            return (
              <div
                key={mod.key}
                className="rounded-2xl bg-[var(--apple-bg)] p-3 space-y-1 border border-[var(--apple-border)]"
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-semibold text-[var(--ink-primary)]">
                    {mod.label}
                  </span>
                  <span className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${badgeColor}`}>
                    {mod.scorePct !== null ? `${mod.scorePct}%` : '未测'}
                  </span>
                </div>
                <p className="text-[11px] text-[var(--ink-secondary)] leading-snug">{mod.summary}</p>
              </div>
            );
          })}
        </div>

        {/* Main Drill Body */}
        {!finished && currentQuestion ? (
          <div className="rounded-3xl bg-[var(--apple-bg)] p-5 sm:p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
              <div className="flex items-center gap-2">
                <span className="rounded-full bg-[var(--apple-blue)] px-2.5 py-0.5 font-semibold text-white tabular-nums">
                  第 {activeRoundNumber} 轮 · {currentIdx + 1} / {activeQueue.length}
                </span>
                <span className="rounded-full bg-[var(--apple-card)] border border-[var(--apple-border)] px-2.5 py-0.5 font-medium text-[var(--ink-secondary)]">
                  {currentQuestion.badge}
                </span>
              </div>
              <span className="text-[var(--ink-tertiary)]">
                本轮已答对 {correctCount} / {answeredCount}
              </span>
            </div>

            <div className="flex items-center gap-1.5 text-xs text-[var(--apple-blue)] font-medium">
              <Sparkles className="h-3.5 w-3.5 shrink-0" />
              <span>智能出题依据：{currentQuestion.reason}</span>
            </div>

            <div className="space-y-1.5">
              <h3 className="text-base sm:text-lg font-semibold text-[var(--ink-primary)] leading-snug">
                {currentQuestion.prompt}
              </h3>
              {currentQuestion.context && (
                <p className="text-xs text-[var(--ink-secondary)]">{currentQuestion.context}</p>
              )}
            </div>

            <div className="space-y-2.5">
              {currentQuestion.options.map((opt, idx) => {
                const letter = String.fromCharCode(65 + idx);
                const isPicked = pickedIndex === idx;
                const isCorrect = idx === currentQuestion.answerIndex;
                let styleClass =
                  'bg-[var(--apple-card)] border-[var(--apple-border)] text-[var(--ink-primary)] hover:border-[var(--apple-blue)]';
                if (pickedIndex !== null) {
                  if (isCorrect) {
                    styleClass =
                      'bg-[var(--status-green-soft)] border-[var(--status-green)] text-[var(--status-green)] font-semibold';
                  } else if (isPicked && !isCorrect) {
                    styleClass =
                      'bg-[var(--status-red-soft)] border-[var(--status-red)] text-[var(--status-red)]';
                  } else {
                    styleClass =
                      'bg-[var(--apple-card)] border-[var(--apple-border)] text-[var(--ink-tertiary)] opacity-75';
                  }
                }

                return (
                  <button
                    key={letter}
                    type="button"
                    disabled={pickedIndex !== null}
                    onClick={() => handleChoose(idx)}
                    className={`w-full text-left rounded-2xl border px-4 py-3 text-sm transition-all flex items-start gap-2.5 ${styleClass}`}
                  >
                    <span className="font-semibold shrink-0">{letter}.</span>
                    <span className="flex-1 font-passage">{opt}</span>
                    {pickedIndex !== null && isCorrect && (
                      <CheckCircle2 className="h-4 w-4 shrink-0 mt-0.5" />
                    )}
                    {pickedIndex !== null && isPicked && !isCorrect && (
                      <XCircle className="h-4 w-4 shrink-0 mt-0.5" />
                    )}
                  </button>
                );
              })}
            </div>

            {pickedIndex !== null && (
              <div className="space-y-3 pt-2 border-t border-[var(--apple-border)]">
                <div className="rounded-2xl bg-[var(--apple-card)] p-3.5 text-xs sm:text-sm text-[var(--ink-primary)] leading-relaxed">
                  <strong className="text-[var(--apple-blue)]">考场速记口诀：</strong>
                  {currentQuestion.explanation}
                  {currentQuestion.relatedMistakeId &&
                    pickedIndex === currentQuestion.answerIndex && (
                      <span className="ml-2 inline-flex items-center gap-1 rounded-full bg-[var(--status-green-soft)] px-2 py-0.5 text-[11px] font-semibold text-[var(--status-green)]">
                        已自动攻克并消掉该错题
                      </span>
                    )}
                </div>

                <div className="flex flex-wrap items-center justify-between gap-2">
                  {currentQuestion.targetWord ? (
                    <button
                      type="button"
                      onClick={() =>
                        lookupWord(currentQuestion.targetWord!, `第${activeRoundNumber}轮补漏`)
                      }
                      className="inline-flex items-center gap-1.5 rounded-full bg-[var(--apple-blue-soft)] px-3.5 py-2 text-xs font-semibold text-[var(--apple-blue)] hover:opacity-90"
                    >
                      <BookOpen className="h-3.5 w-3.5" />
                      查看「{currentQuestion.targetWord}」近义词与美/英发音
                    </button>
                  ) : (
                    <span />
                  )}

                  <button
                    type="button"
                    onClick={handleNext}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--apple-blue)] hover:bg-[var(--apple-blue-hover)] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white transition-colors"
                  >
                    {currentIdx + 1 < activeQueue.length
                      ? '下一道定点追问'
                      : `结算第 ${activeRoundNumber} 轮战报`}
                    <ArrowRight className="h-4 w-4" />
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : (
          /* Cumulative Round Summary Report */
          <div className="rounded-3xl bg-[var(--apple-bg)] p-6 text-center space-y-4">
            <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[var(--status-green-soft)] text-[var(--status-green)]">
              <Trophy className="h-6 w-6" />
            </div>
            <div className="space-y-1">
              <h3 className="text-xl font-semibold text-[var(--ink-primary)]">
                第 {activeRoundNumber} 轮补漏完成 · 命中 {correctCount} / {activeQueue.length} 题（{currentAccuracy}%）
              </h3>
              <p className="text-sm text-[var(--ink-secondary)]">
                {wrongIds.length === 0
                  ? `本轮全对！系统已记录本轮掌握度，开启第 ${activeRoundNumber + 1} 轮会自动切换尚未测过或需要间隔巩固的薄弱点。`
                  : `本轮有 ${wrongIds.length} 道薄弱点没答稳，已自动置顶到下一轮优先复仇队列。`}
              </p>
            </div>
            <div className="flex flex-wrap items-center justify-center gap-2.5 pt-2">
              <button
                type="button"
                onClick={handleStartNextCumulativeRound}
                className="inline-flex items-center gap-1.5 rounded-full bg-[var(--apple-blue)] hover:bg-[var(--apple-blue-hover)] px-5 py-2.5 text-xs sm:text-sm font-semibold text-white shadow-xs"
              >
                <Target className="h-4 w-4" />
                开启第 {activeRoundNumber + 1} 轮补漏（按累计记录重排弱项）
                <ArrowRight className="h-4 w-4" />
              </button>
              {wrongIds.length > 0 && (
                <button
                  type="button"
                  onClick={handleRetryWrongOnly}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--status-red-soft)] px-4 py-2.5 text-xs sm:text-sm font-semibold text-[var(--status-red)]"
                >
                  <RotateCcw className="h-4 w-4" />
                  仅重刷刚才错的 {wrongIds.length} 题
                </button>
              )}
              <button
                type="button"
                onClick={onClose}
                className="rounded-full bg-[var(--apple-fill)] hover:bg-[var(--apple-fill-hover)] px-4 py-2.5 text-xs sm:text-sm font-medium text-[var(--ink-primary)]"
              >
                先回首页
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

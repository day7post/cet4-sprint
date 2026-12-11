import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  BookOpen,
  Calculator,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Compass,
  Sparkles,
  Target,
  X,
} from 'lucide-react';
import { useWordLookup } from '../context/WordLookupContext';
import { EXAM_TIMELINE, GUIDED_SPRINT_STEPS } from '../data/sprintPlan';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { GuidedSprintStep, PracticeSubTab, ScoreInputs, TabId, VocabSubTab } from '../types/cet4';
import {
  diagnoseRound1,
  type MultiRoundHistory,
  type Round1Metrics,
} from '../utils/roundMetrics';
import { calculateCet4Score } from '../utils/scoreCalculator';
import { PRESET_HIGH_500, ScoreSimulator } from './ScoreSimulator';
import { SprintCoach } from './SprintCoach';

interface OverviewTabProps {
  doneStepIds: string[];
  doneMicroTaskIds: string[];
  round1Metrics: Round1Metrics;
  multiRoundHistory: MultiRoundHistory;
  unresolvedMistakeCount: number;
  onToggleStep: (stepId: string) => void;
  onResetSteps: () => void;
  onOpenRound2: () => void;
  onNavigateStep: (tab: TabId, practiceSub?: PracticeSubTab, vocabSub?: VocabSubTab) => void;
}

const DEMO_SYNONYM_WORDS = ['significant', 'alleviate', 'crucial', 'boost', 'sustainable'];

export function OverviewTab({
  doneStepIds,
  doneMicroTaskIds,
  round1Metrics,
  multiRoundHistory,
  unresolvedMistakeCount,
  onToggleStep,
  onResetSteps,
  onOpenRound2,
  onNavigateStep,
}: OverviewTabProps) {
  const { lookupWord } = useWordLookup();
  const [savedScoreInputs] = useLocalStorage<ScoreInputs>('cet4-score-inputs', PRESET_HIGH_500);
  const [activeModal, setActiveModal] = useState<'coach' | 'score' | 'timeline' | null>(null);

  const scorePreview = calculateCet4Score(savedScoreInputs);
  const round1Diag = diagnoseRound1(round1Metrics);
  const nextDrillRound = multiRoundHistory.completedRounds.length + 2;

  const nextStep: GuidedSprintStep | undefined = GUIDED_SPRINT_STEPS.find(
    (s) => !doneStepIds.includes(s.id)
  );
  const completedCount = GUIDED_SPRINT_STEPS.filter((s) => doneStepIds.includes(s.id)).length;
  const progressPct = Math.round((completedCount / GUIDED_SPRINT_STEPS.length) * 100);

  return (
    <div className="space-y-8">
      {/* Clean Hero Header */}
      <section className="space-y-2 pt-2">
        <div className="inline-flex items-center gap-1.5 rounded-full bg-[var(--apple-blue-soft)] px-3 py-1 text-xs font-semibold text-[var(--apple-blue)]">
          <Sparkles className="h-3.5 w-3.5" />
          <span>保 425 · 冲 500+ · 6 步傻瓜式带学冲刺</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--ink-primary)] leading-tight">
          不知道从哪开始？只需跟着这 6 步一步步走。
        </h1>
        <p className="text-sm sm:text-base text-[var(--ink-secondary)] max-w-2xl">
          进入每一关后，页面顶部都会常驻「分步向导条」告诉你本页只需做哪 2 件事；打完勾点「完成本步」就会自动带你进入下一关。
        </p>
      </section>

      {/* Primary Focus Card: Current Next Step */}
      <section className="apple-card rounded-3xl p-6 sm:p-8 border border-[var(--apple-blue)]/20">
        {nextStep ? (
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="space-y-3 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                <span className="rounded-full bg-[var(--apple-blue)] px-3 py-1 text-white">
                  现在只做这一步 · 第 {nextStep.stepNumber} / {GUIDED_SPRINT_STEPS.length} 步
                </span>
                <span className="text-[var(--ink-secondary)]">{nextStep.durationLabel}</span>
                <span className="text-[var(--ink-tertiary)]">·</span>
                <span className="text-[var(--ink-secondary)]">总进度 {progressPct}%</span>
              </div>
              <h2 className="text-2xl font-semibold tracking-tight text-[var(--ink-primary)]">
                {nextStep.title}
              </h2>
              <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">{nextStep.why}</p>
              <div className="space-y-1.5 pt-1">
                {nextStep.microTasks.map((task, idx) => {
                  const done = doneMicroTaskIds.includes(task.id);
                  return (
                    <div
                      key={task.id}
                      className="flex items-start gap-2 text-xs sm:text-[13px] text-[var(--ink-primary)]"
                    >
                      <span
                        className={`mt-0.5 inline-flex h-4 w-4 shrink-0 items-center justify-center rounded-full text-[10px] font-bold ${
                          done
                            ? 'bg-[var(--status-green)] text-white'
                            : 'bg-[var(--apple-blue-soft)] text-[var(--apple-blue)]'
                        }`}
                      >
                        {done ? '✓' : idx + 1}
                      </span>
                      <span className={done ? 'line-through text-[var(--ink-tertiary)]' : ''}>
                        {task.label}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() =>
                  onNavigateStep(nextStep.targetTab, nextStep.practiceSubTab, nextStep.vocabSubTab)
                }
                className="inline-flex items-center gap-2 rounded-full bg-[var(--apple-blue)] hover:bg-[var(--apple-blue-hover)] px-6 py-3.5 text-sm font-semibold text-white transition-colors shadow-xs"
              >
                {nextStep.ctaLabel}
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onToggleStep(nextStep.id)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[var(--apple-fill)] hover:bg-[var(--apple-fill-hover)] px-4 py-3 text-xs sm:text-sm font-medium text-[var(--ink-primary)] transition-colors"
              >
                <Check className="h-4 w-4 text-[var(--status-green)]" />
                跳过并标已完成
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--status-green)]">
                <CheckCircle2 className="h-5 w-5" />
                <span>全部 6 步高分冲刺已完成</span>
              </div>
              <h2 className="text-2xl font-semibold text-[var(--ink-primary)]">
                考前准备就绪，今晚 23:30 前早点休息。
              </h2>
              <p className="text-sm text-[var(--ink-secondary)]">
                第一轮 6 步已全部打通！现在直接开启第二轮，系统会按你第一轮的评分、错题和点查过的词做精准定点追问。
              </p>
            </div>
            <div className="flex flex-wrap items-center gap-2.5 shrink-0">
              <button
                type="button"
                onClick={onOpenRound2}
                className="inline-flex items-center gap-2 rounded-full bg-[var(--apple-blue)] hover:bg-[var(--apple-blue-hover)] px-5 py-3 text-sm font-semibold text-white shadow-xs"
              >
                <Target className="h-4 w-4" />
                开启第二轮 · 按评分定点补漏
              </button>
              <button
                type="button"
                onClick={onResetSteps}
                className="rounded-full bg-[var(--apple-fill)] hover:bg-[var(--apple-fill-hover)] px-4 py-2.5 text-xs font-medium text-[var(--ink-secondary)]"
              >
                重置第一轮
              </button>
            </div>
          </div>
        )}
      </section>

      {/* Round 2 Closed-Loop Targeted Follow-up Banner */}
      <section className="apple-card rounded-3xl p-5 sm:p-6 border border-[var(--status-green)]/25 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
        <div className="space-y-2 min-w-0">
          <div className="flex flex-wrap items-center gap-2">
            <span className="inline-flex items-center gap-1 rounded-full bg-[var(--status-green-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--status-green)]">
              <Target className="h-3.5 w-3.5" />
              多轮闭环 · 当前第 {nextDrillRound} 轮定点补漏
            </span>
            {multiRoundHistory.completedRounds.length > 0 && (
              <span className="rounded-full bg-[var(--apple-blue-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--apple-blue)]">
                已完成 {multiRoundHistory.completedRounds.length} 轮补漏（上次{' '}
                {multiRoundHistory.completedRounds[multiRoundHistory.completedRounds.length - 1].accuracyPct}%）
              </span>
            )}
            {unresolvedMistakeCount > 0 && (
              <span className="rounded-full bg-[var(--status-red-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--status-red)]">
                待攻克错题 {unresolvedMistakeCount} 道
              </span>
            )}
            <span className="text-xs text-[var(--ink-tertiary)]">
              预计快速提分 {round1Diag.estimatedGain}
            </span>
          </div>
          <h3 className="text-base sm:text-lg font-semibold text-[var(--ink-primary)]">
            {round1Diag.headline}
          </h3>
          <div className="flex flex-wrap gap-2 pt-0.5">
            {round1Diag.modules.map((m) => (
              <span
                key={m.key}
                className={`rounded-full px-2.5 py-1 text-[11px] font-medium ${
                  m.status === 'weak'
                    ? 'bg-[var(--status-red-soft)] text-[var(--status-red)]'
                    : m.status === 'strong'
                      ? 'bg-[var(--status-green-soft)] text-[var(--status-green)]'
                      : 'bg-[var(--apple-fill)] text-[var(--ink-secondary)]'
                }`}
              >
                {m.label}：{m.scorePct !== null ? `${m.scorePct}%` : '待测'}
              </span>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={onOpenRound2}
          className="self-start md:self-center shrink-0 inline-flex items-center gap-2 rounded-full bg-[var(--ink-primary)] hover:opacity-90 px-5 py-3 text-xs sm:text-sm font-semibold text-[var(--apple-card)] transition-opacity"
        >
          <Target className="h-4 w-4" />
          开启第 {nextDrillRound} 轮定点补漏
          <ArrowRight className="h-4 w-4" />
        </button>
      </section>

      {/* Quick Demo Strip for Click-to-Lookup Synonyms */}
      <section className="rounded-3xl bg-[var(--apple-card)] border border-[var(--apple-border)] px-5 py-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5 min-w-0">
          <div className="inline-flex h-8 w-8 shrink-0 items-center justify-center rounded-2xl bg-[var(--apple-blue-soft)] text-[var(--apple-blue)]">
            <BookOpen className="h-4 w-4" />
          </div>
          <div className="text-xs sm:text-[13px] text-[var(--ink-secondary)]">
            <strong className="text-[var(--ink-primary)]">新功能 · 点词秒查英语近义词：</strong>
            在阅读、听力、语料、词卡中<span className="font-medium text-[var(--ink-primary)]">单击任意英文单词</span>，立刻看英文近义词、释义与四级同义替换。点右边词试一下：
          </div>
        </div>
        <div className="flex flex-wrap items-center gap-1.5">
          {DEMO_SYNONYM_WORDS.map((w) => (
            <button
              key={w}
              type="button"
              onClick={() => lookupWord(w, '首页近义词体验')}
              className="rounded-full bg-[var(--apple-blue-soft)] hover:bg-[var(--apple-blue)] hover:text-white px-3 py-1 text-xs font-semibold text-[var(--apple-blue)] transition-colors"
            >
              {w}
            </button>
          ))}
        </div>
      </section>

      {/* 6-Step Guided Sprint Track */}
      <section className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-lg font-semibold tracking-tight text-[var(--ink-primary)]">
            考前 6 步冲刺闯关路线
          </h2>
          <div className="flex items-center gap-3">
            <div className="hidden sm:block h-2 w-28 rounded-full bg-[var(--apple-fill)] overflow-hidden">
              <div
                className="h-full rounded-full bg-[var(--apple-blue)] transition-all"
                style={{ width: `${progressPct}%` }}
              />
            </div>
            <span className="text-xs font-medium tabular-nums text-[var(--ink-secondary)]">
              已完成 {completedCount} / {GUIDED_SPRINT_STEPS.length}（{progressPct}%）
            </span>
          </div>
        </div>

        <div className="apple-card rounded-3xl divide-y divide-[var(--apple-border)] overflow-hidden">
          {GUIDED_SPRINT_STEPS.map((step) => {
            const done = doneStepIds.includes(step.id);
            const isCurrent = nextStep?.id === step.id;
            const microDone = step.microTasks.filter((t) => doneMicroTaskIds.includes(t.id)).length;
            return (
              <div
                key={step.id}
                className={`flex flex-col gap-3 px-5 py-4 sm:px-6 sm:py-5 sm:flex-row sm:items-center sm:justify-between transition-colors ${
                  isCurrent ? 'bg-[var(--apple-blue-soft)]/50' : ''
                }`}
              >
                <div className="flex items-start gap-3.5 min-w-0">
                  <button
                    type="button"
                    onClick={() => onToggleStep(step.id)}
                    aria-label={done ? `取消完成第${step.stepNumber}步` : `完成第${step.stepNumber}步`}
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      done
                        ? 'border-[var(--status-green)] bg-[var(--status-green)] text-white'
                        : isCurrent
                          ? 'border-[var(--apple-blue)] bg-[var(--apple-blue)] text-white text-xs font-bold'
                          : 'border-[var(--ink-tertiary)]/50 text-[var(--ink-tertiary)] text-xs font-semibold hover:border-[var(--apple-blue)]'
                    }`}
                  >
                    {done ? <Check className="h-3.5 w-3.5" /> : step.stepNumber}
                  </button>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`text-[15px] font-semibold ${
                          done ? 'line-through text-[var(--ink-tertiary)]' : 'text-[var(--ink-primary)]'
                        }`}
                      >
                        第 {step.stepNumber} 步 · {step.title}
                      </span>
                      <span className="text-xs text-[var(--ink-tertiary)]">{step.durationLabel}</span>
                      {isCurrent && (
                        <span className="rounded-full bg-[var(--apple-blue)] px-2 py-0.5 text-[10px] font-semibold text-white">
                          当前建议
                        </span>
                      )}
                      {!done && microDone > 0 && (
                        <span className="rounded-full bg-[var(--status-green-soft)] px-2 py-0.5 text-[10px] font-semibold text-[var(--status-green)]">
                          子任务 {microDone}/{step.microTasks.length}
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-xs sm:text-sm text-[var(--ink-secondary)] leading-relaxed">
                      过关标准：{step.passCriteria}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onNavigateStep(step.targetTab, step.practiceSubTab, step.vocabSubTab)
                  }
                  className={`self-start sm:self-center shrink-0 inline-flex items-center gap-1 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                    isCurrent
                      ? 'bg-[var(--apple-blue)] text-white hover:bg-[var(--apple-blue-hover)]'
                      : 'bg-[var(--apple-fill)] hover:bg-[var(--apple-fill-hover)] text-[var(--apple-blue)]'
                  }`}
                >
                  {done ? '去复习' : step.ctaLabel}
                  <ChevronRight className="h-3.5 w-3.5" />
                </button>
              </div>
            );
          })}
        </div>
      </section>

      {/* Three Clean Utility Entry Cards */}
      <section className="grid gap-4 md:grid-cols-3">
        <button
          type="button"
          onClick={() => setActiveModal('coach')}
          className="apple-card group rounded-3xl p-6 text-left transition-transform hover:-translate-y-0.5"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--status-green-soft)] text-[var(--status-green)]">
              <Compass className="h-5 w-5" />
            </div>
            <span className="rounded-full bg-[var(--status-green-soft)] px-3 py-1 text-xs font-semibold text-[var(--status-green)]">
              摸底 + 番茄 + 防崩
            </span>
          </div>
          <h3 className="mt-4 text-lg font-semibold text-[var(--ink-primary)] group-hover:text-[var(--apple-blue)] transition-colors">
            考前智能冲刺教练
          </h3>
          <p className="mt-1.5 text-sm text-[var(--ink-secondary)] leading-relaxed">
            1 分钟生成你的专属冲刺处方、绑任务番茄计时，并备好 5 大考场突发止损口诀。
          </p>
          <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[var(--apple-blue)]">
            打开冲刺教练
            <ChevronRight className="h-3.5 w-3.5" />
          </div>
        </button>

        <button
          type="button"
          onClick={() => setActiveModal('score')}
          className="apple-card group rounded-3xl p-6 text-left transition-transform hover:-translate-y-0.5"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--apple-blue-soft)] text-[var(--apple-blue)]">
              <Calculator className="h-5 w-5" />
            </div>
            <span className="rounded-full bg-[var(--apple-fill)] px-3 py-1 text-xs font-semibold tabular-nums text-[var(--ink-primary)]">
              当前预估 {scorePreview.total} 分
            </span>
          </div>
          <h3 className="mt-4 text-lg font-semibold text-[var(--ink-primary)] group-hover:text-[var(--apple-blue)] transition-colors">
            425 保底 / 500+ 高分算分器
          </h3>
          <p className="mt-1.5 text-sm text-[var(--ink-secondary)] leading-relaxed">
            按各题型真实权重反推明天的目标正确率，一眼看清哪一科最容易冲高分。
          </p>
          <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[var(--apple-blue)]">
            打开算分模拟器
            <ChevronRight className="h-3.5 w-3.5" />
          </div>
        </button>

        <button
          type="button"
          onClick={() => setActiveModal('timeline')}
          className="apple-card group rounded-3xl p-6 text-left transition-transform hover:-translate-y-0.5"
        >
          <div className="flex items-start justify-between gap-3">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-[var(--status-red-soft)] text-[var(--status-red)]">
              <Clock className="h-5 w-5" />
            </div>
            <span className="rounded-full bg-[var(--status-red-soft)] px-3 py-1 text-xs font-semibold text-[var(--status-red)]">
              10:05 立刻收答题卡 1
            </span>
          </div>
          <h3 className="mt-4 text-lg font-semibold text-[var(--ink-primary)] group-hover:text-[var(--apple-blue)] transition-colors">
            明早 08:45–11:20 考场时间红线
          </h3>
          <p className="mt-1.5 text-sm text-[var(--ink-secondary)] leading-relaxed">
            09:40 作文强切听力 · 听力边听边涂卡 · 阅读按「仔细 → 匹配 → 选词」顺序抢分。
          </p>
          <div className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[var(--apple-blue)]">
            查看完整时间轴
            <ChevronRight className="h-3.5 w-3.5" />
          </div>
        </button>
      </section>

      {/* Apple Modal Sheet for Score Simulator or Exam Timeline */}
      {activeModal && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-black/45 backdrop-blur-xs p-0 sm:p-6">
          <div
            className="fixed inset-0"
            onClick={() => setActiveModal(null)}
            aria-hidden="true"
          />
          <div className="relative z-10 w-full max-w-4xl max-h-[88vh] overflow-y-auto rounded-t-3xl sm:rounded-3xl apple-card p-6 sm:p-7">
            <div className="flex items-center justify-between gap-3 pb-4 border-b border-[var(--apple-border)]">
              <div>
                <h2 className="text-xl font-semibold text-[var(--ink-primary)]">
                  {activeModal === 'coach'
                    ? '考前智能冲刺教练'
                    : activeModal === 'score'
                      ? '目标分数模拟器（保 425 · 冲 500+）'
                      : '明早考场 08:45–11:20 作战时间红线'}
                </h2>
                <p className="mt-0.5 text-xs text-[var(--ink-secondary)]">
                  {activeModal === 'coach'
                    ? '按弱项定制今晚处方、专注番茄计时与考场应急止损'
                    : activeModal === 'score'
                      ? '按四级 710 分制真实题型权重实时测算'
                      : '守住每一条交卷红线，不丢一分冤枉分'}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setActiveModal(null)}
                aria-label="关闭弹窗"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--apple-fill)] hover:bg-[var(--apple-fill-hover)] text-[var(--ink-secondary)]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-5">
              {activeModal === 'coach' ? (
                <SprintCoach
                  onNavigate={onNavigateStep}
                  onClose={() => setActiveModal(null)}
                />
              ) : activeModal === 'score' ? (
                <ScoreSimulator />
              ) : (
                <div className="space-y-3">
                  {EXAM_TIMELINE.map((stage) => (
                    <div
                      key={stage.time}
                      className="rounded-2xl bg-[var(--apple-bg)] p-4 space-y-1.5"
                    >
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="rounded-full bg-[var(--apple-blue-soft)] px-2.5 py-0.5 text-xs font-semibold tabular-nums text-[var(--apple-blue)]">
                          {stage.time}
                        </span>
                        <span className="text-sm font-semibold text-[var(--ink-primary)]">
                          {stage.title}
                        </span>
                        <span className="text-xs text-[var(--ink-tertiary)]">{stage.duration}</span>
                      </div>
                      <p className="text-sm text-[var(--ink-secondary)] leading-relaxed">
                        {stage.action}
                      </p>
                      {stage.warning && (
                        <div className="mt-2 flex items-start gap-2 rounded-xl bg-[var(--status-red-soft)] px-3 py-2 text-xs font-medium text-[var(--status-red)]">
                          <AlertTriangle className="mt-0.5 h-3.5 w-3.5 shrink-0" />
                          <span>{stage.warning}</span>
                        </div>
                      )}
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

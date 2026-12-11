import { useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Calculator,
  Check,
  CheckCircle2,
  ChevronRight,
  Clock,
  Compass,
  Sparkles,
  X,
} from 'lucide-react';
import { EXAM_TIMELINE, GUIDED_SPRINT_STEPS } from '../data/sprintPlan';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { GuidedSprintStep, PracticeSubTab, ScoreInputs, TabId, VocabSubTab } from '../types/cet4';
import { calculateCet4Score } from '../utils/scoreCalculator';
import { PRESET_HIGH_500, ScoreSimulator } from './ScoreSimulator';
import { SprintCoach } from './SprintCoach';

interface OverviewTabProps {
  onNavigateStep: (tab: TabId, practiceSub?: PracticeSubTab, vocabSub?: VocabSubTab) => void;
}

export function OverviewTab({ onNavigateStep }: OverviewTabProps) {
  const [doneStepIds, setDoneStepIds] = useLocalStorage<string[]>('cet4-guided-steps-done', []);
  const [savedScoreInputs] = useLocalStorage<ScoreInputs>('cet4-score-inputs', PRESET_HIGH_500);
  const [activeModal, setActiveModal] = useState<'coach' | 'score' | 'timeline' | null>(null);

  const scorePreview = calculateCet4Score(savedScoreInputs);

  const toggleStep = (id: string) => {
    setDoneStepIds((prev) => (prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]));
  };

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
          <span>保 425 · 冲 500+ 高标准考前冲刺</span>
        </div>
        <h1 className="text-3xl sm:text-4xl font-semibold tracking-tight text-[var(--ink-primary)] leading-tight">
          今晚不用盲目刷题，按这 5 步稳扎稳打。
        </h1>
        <p className="text-sm sm:text-base text-[var(--ink-secondary)] max-w-2xl">
          我们把最容易拉分的押题、模板、翻译、阅读和信号词排成了 5 关。每次只需专注眼前这一步。
        </p>
      </section>

      {/* Primary Focus Card: Current Next Step */}
      <section className="apple-card rounded-3xl p-6 sm:p-8">
        {nextStep ? (
          <div className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
            <div className="space-y-2.5 max-w-2xl">
              <div className="flex flex-wrap items-center gap-2 text-xs font-semibold">
                <span className="rounded-full bg-[var(--apple-blue)] px-2.5 py-0.5 text-white">
                  当前建议 · 第 {nextStep.stepNumber} 步
                </span>
                <span className="text-[var(--ink-secondary)]">{nextStep.durationLabel}</span>
              </div>
              <h2 className="text-2xl font-semibold tracking-tight text-[var(--ink-primary)]">
                {nextStep.title}
              </h2>
              <p className="text-[15px] leading-relaxed text-[var(--ink-secondary)]">
                {nextStep.why}
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3 shrink-0">
              <button
                type="button"
                onClick={() =>
                  onNavigateStep(nextStep.targetTab, nextStep.practiceSubTab, nextStep.vocabSubTab)
                }
                className="inline-flex items-center gap-2 rounded-full bg-[var(--apple-blue)] hover:bg-[var(--apple-blue-hover)] px-6 py-3 text-sm font-medium text-white transition-colors shadow-xs"
              >
                {nextStep.ctaLabel}
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => toggleStep(nextStep.id)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[var(--apple-fill)] hover:bg-[var(--apple-fill-hover)] px-4 py-3 text-sm font-medium text-[var(--ink-primary)] transition-colors"
              >
                <Check className="h-4 w-4 text-[var(--status-green)]" />
                标记已完成
              </button>
            </div>
          </div>
        ) : (
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div className="space-y-1.5">
              <div className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--status-green)]">
                <CheckCircle2 className="h-5 w-5" />
                <span>全部 5 步高分冲刺已完成</span>
              </div>
              <h2 className="text-2xl font-semibold text-[var(--ink-primary)]">
                考前准备就绪，今晚 23:30 前早点休息。
              </h2>
              <p className="text-sm text-[var(--ink-secondary)]">
                明早进考场前打开右上角「生词本」扫一眼收藏的词块，稳住节奏直接冲 500+。
              </p>
            </div>
            <button
              type="button"
              onClick={() => setDoneStepIds([])}
              className="self-start sm:self-center rounded-full bg-[var(--apple-fill)] hover:bg-[var(--apple-fill-hover)] px-4 py-2 text-xs font-medium text-[var(--ink-secondary)]"
            >
              重新开始勾选
            </button>
          </div>
        )}
      </section>

      {/* 5-Step Guided Sprint Track */}
      <section className="space-y-4">
        <div className="flex items-center justify-between px-1">
          <h2 className="text-lg font-semibold tracking-tight text-[var(--ink-primary)]">
            考前 5 步冲刺路线
          </h2>
          <div className="flex items-center gap-3">
            <span className="text-xs font-medium tabular-nums text-[var(--ink-secondary)]">
              已完成 {completedCount} / {GUIDED_SPRINT_STEPS.length}（{progressPct}%）
            </span>
          </div>
        </div>

        <div className="apple-card rounded-3xl divide-y divide-[var(--apple-border)] overflow-hidden">
          {GUIDED_SPRINT_STEPS.map((step) => {
            const done = doneStepIds.includes(step.id);
            const isCurrent = nextStep?.id === step.id;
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
                    onClick={() => toggleStep(step.id)}
                    aria-label={done ? `取消完成第${step.stepNumber}步` : `完成第${step.stepNumber}步`}
                    className={`mt-0.5 flex h-6 w-6 shrink-0 items-center justify-center rounded-full border transition-colors ${
                      done
                        ? 'border-[var(--status-green)] bg-[var(--status-green)] text-white'
                        : isCurrent
                          ? 'border-[var(--apple-blue)] text-[var(--apple-blue)]'
                          : 'border-[var(--ink-tertiary)]/50 text-transparent hover:border-[var(--apple-blue)]'
                    }`}
                  >
                    <Check className="h-3.5 w-3.5" />
                  </button>

                  <div className="min-w-0">
                    <div className="flex flex-wrap items-center gap-2">
                      <span
                        className={`text-[15px] font-semibold ${
                          done ? 'line-through text-[var(--ink-tertiary)]' : 'text-[var(--ink-primary)]'
                        }`}
                      >
                        {step.stepNumber}. {step.title}
                      </span>
                      <span className="text-xs text-[var(--ink-tertiary)]">{step.durationLabel}</span>
                    </div>
                    <p className="mt-1 text-sm text-[var(--ink-secondary)] leading-relaxed">
                      {step.why}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() =>
                    onNavigateStep(step.targetTab, step.practiceSubTab, step.vocabSubTab)
                  }
                  className="self-start sm:self-center shrink-0 inline-flex items-center gap-1 rounded-full bg-[var(--apple-fill)] hover:bg-[var(--apple-fill-hover)] px-4 py-2 text-xs font-semibold text-[var(--apple-blue)] transition-colors"
                >
                  {step.ctaLabel}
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

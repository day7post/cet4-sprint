import { useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Compass,
  Sparkles,
} from 'lucide-react';
import { GUIDED_SPRINT_STEPS } from '../data/sprintPlan';
import type { GuidedSprintMicroTask, GuidedSprintStep } from '../types/cet4';

interface GuidedSprintBarProps {
  currentStepIndex: number;
  doneStepIds: string[];
  doneMicroTaskIds: string[];
  onToggleMicroTask: (taskId: string) => void;
  onJumpMicroTask: (task: GuidedSprintMicroTask) => void;
  onSelectStep: (step: GuidedSprintStep) => void;
  onCompleteAndAdvance: (step: GuidedSprintStep) => void;
}

export function GuidedSprintBar({
  currentStepIndex,
  doneStepIds,
  doneMicroTaskIds,
  onToggleMicroTask,
  onJumpMicroTask,
  onSelectStep,
  onCompleteAndAdvance,
}: GuidedSprintBarProps) {
  const [collapsed, setCollapsed] = useState(false);

  const step = GUIDED_SPRINT_STEPS[currentStepIndex] ?? GUIDED_SPRINT_STEPS[0];
  const prevStep = currentStepIndex > 0 ? GUIDED_SPRINT_STEPS[currentStepIndex - 1] : null;
  const nextStep =
    currentStepIndex < GUIDED_SPRINT_STEPS.length - 1
      ? GUIDED_SPRINT_STEPS[currentStepIndex + 1]
      : null;

  const isStepDone = doneStepIds.includes(step.id);
  const completedMicroCount = step.microTasks.filter((t) => doneMicroTaskIds.includes(t.id)).length;
  const allMicroDone = completedMicroCount === step.microTasks.length;

  return (
    <section
      aria-label="分步复习向导"
      className="mb-6 apple-card rounded-3xl overflow-hidden no-print"
    >
      {/* Top Strip: Current Step + Progress Dots + Collapse Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-3 px-4 py-3 sm:px-5 bg-[var(--apple-blue-soft)]/55">
        <div className="flex flex-wrap items-center gap-2.5 min-w-0">
          <span className="inline-flex items-center gap-1.5 rounded-full bg-[var(--apple-blue)] px-2.5 py-1 text-[11px] font-semibold text-white shrink-0">
            <Compass className="h-3.5 w-3.5" />
            第 {step.stepNumber} / {GUIDED_SPRINT_STEPS.length} 步
          </span>
          <h2 className="text-sm sm:text-[15px] font-semibold text-[var(--ink-primary)] truncate">
            {step.title}
          </h2>
          <span className="text-xs text-[var(--ink-secondary)] hidden sm:inline">
            · {step.durationLabel}
          </span>
          {isStepDone && (
            <span className="inline-flex items-center gap-1 rounded-full bg-[var(--status-green-soft)] px-2 py-0.5 text-[11px] font-semibold text-[var(--status-green)]">
              <CheckCircle2 className="h-3 w-3" />
              已完成
            </span>
          )}
        </div>

        <div className="flex items-center gap-2 shrink-0">
          {/* Stepper dots */}
          <div className="hidden md:flex items-center gap-1.5 mr-1" role="navigation" aria-label="步骤切换">
            {GUIDED_SPRINT_STEPS.map((s, idx) => {
              const done = doneStepIds.includes(s.id);
              const active = idx === currentStepIndex;
              return (
                <button
                  key={s.id}
                  type="button"
                  onClick={() => onSelectStep(s)}
                  title={`第 ${s.stepNumber} 步：${s.shortTitle}`}
                  className={`h-6 rounded-full px-2 text-[11px] font-semibold transition-all ${
                    active
                      ? 'bg-[var(--apple-blue)] text-white shadow-xs'
                      : done
                        ? 'bg-[var(--status-green-soft)] text-[var(--status-green)] hover:opacity-85'
                        : 'bg-[var(--apple-card)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {done && !active ? '✓' : s.stepNumber}
                </button>
              );
            })}
          </div>

          <button
            type="button"
            onClick={() => setCollapsed((v) => !v)}
            className="inline-flex items-center gap-1 rounded-full bg-[var(--apple-card)] px-2.5 py-1 text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
          >
            {collapsed ? (
              <>
                展开本步任务
                <ChevronDown className="h-3.5 w-3.5" />
              </>
            ) : (
              <>
                收起
                <ChevronUp className="h-3.5 w-3.5" />
              </>
            )}
          </button>
        </div>
      </div>

      {/* Body: Concrete Micro-Tasks + Next Step CTA */}
      {!collapsed && (
        <div className="px-4 py-3.5 sm:px-5 sm:py-4 flex flex-col gap-3.5 lg:flex-row lg:items-center lg:justify-between">
          <div className="space-y-2 min-w-0 flex-1">
            <div className="flex items-center gap-2 text-xs font-medium text-[var(--ink-secondary)]">
              <Sparkles className="h-3.5 w-3.5 text-[var(--apple-blue)] shrink-0" />
              <span>本页只需完成下面 {step.microTasks.length} 件事（{completedMicroCount}/{step.microTasks.length}），打勾后直接点右侧进入下一步：</span>
            </div>
            <div className="grid gap-1.5 sm:grid-cols-2">
              {step.microTasks.map((task) => {
                const checked = doneMicroTaskIds.includes(task.id);
                return (
                  <div
                    key={task.id}
                    className={`flex items-start justify-between gap-2 rounded-2xl px-3 py-2 text-xs sm:text-[13px] transition-colors ${
                      checked
                        ? 'bg-[var(--status-green-soft)]/70 text-[var(--ink-secondary)]'
                        : 'bg-[var(--apple-bg)] text-[var(--ink-primary)]'
                    }`}
                  >
                    <button
                      type="button"
                      onClick={() => onToggleMicroTask(task.id)}
                      className="flex items-start gap-2 text-left flex-1 min-w-0"
                    >
                      <span
                        className={`mt-0.5 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-colors ${
                          checked
                            ? 'border-[var(--status-green)] bg-[var(--status-green)] text-white'
                            : 'border-[var(--ink-tertiary)]/60 text-transparent'
                        }`}
                      >
                        <Check className="h-2.5 w-2.5" />
                      </span>
                      <span className={checked ? 'line-through' : ''}>{task.label}</span>
                    </button>
                    {task.anchorId && (
                      <button
                        type="button"
                        onClick={() => onJumpMicroTask(task)}
                        className="shrink-0 rounded-full bg-[var(--apple-blue-soft)] hover:bg-[var(--apple-blue)] hover:text-white px-2.5 py-0.5 text-[11px] font-semibold text-[var(--apple-blue)] transition-colors"
                      >
                        定位 →
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 shrink-0">
            {prevStep && (
              <button
                type="button"
                onClick={() => onSelectStep(prevStep)}
                className="inline-flex items-center gap-1 rounded-full bg-[var(--apple-fill)] hover:bg-[var(--apple-fill-hover)] px-3.5 py-2 text-xs font-medium text-[var(--ink-secondary)]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                上一步
              </button>
            )}
            <button
              type="button"
              onClick={() => onCompleteAndAdvance(step)}
              className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs sm:text-[13px] font-semibold text-white transition-all shadow-xs ${
                allMicroDone
                  ? 'bg-[var(--status-green)] hover:opacity-90'
                  : 'bg-[var(--apple-blue)] hover:bg-[var(--apple-blue-hover)]'
              }`}
            >
              {nextStep ? (
                <>
                  完成本步 → 第 {nextStep.stepNumber} 步：{nextStep.shortTitle}
                  <ArrowRight className="h-3.5 w-3.5" />
                </>
              ) : (
                <>
                  <CheckCircle2 className="h-3.5 w-3.5" />
                  完成第一轮 → 开启第二轮定点补漏
                </>
              )}
            </button>
          </div>
        </div>
      )}
    </section>
  );
}

import { useEffect, useState } from 'react';
import {
  ArrowRight,
  Compass,
  Pause,
  Play,
  RotateCcw,
  ShieldAlert,
  Timer,
} from 'lucide-react';
import {
  EMERGENCY_SCENARIOS,
  GOAL_OPTIONS,
  HOURS_OPTIONS,
  POMODORO_PRESETS,
  WEAKNESS_OPTIONS,
  generateSprintPrescription,
  type GoalTier,
  type HoursAvailable,
  type WeaknessKey,
} from '../data/coachData';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { PracticeSubTab, TabId, VocabSubTab } from '../types/cet4';

interface SprintCoachProps {
  onNavigate: (tab: TabId, practiceSub?: PracticeSubTab, vocabSub?: VocabSubTab) => void;
  onClose?: () => void;
}

type CoachTab = 'diagnose' | 'pomodoro' | 'emergency';

export function SprintCoach({ onNavigate, onClose }: SprintCoachProps) {
  const [coachTab, setCoachTab] = useState<CoachTab>('diagnose');

  // 1-Min Diagnosis state (persisted)
  const [weakness, setWeakness] = useLocalStorage<WeaknessKey>('cet4-coach-weakness', 'writing');
  const [goal, setGoal] = useLocalStorage<GoalTier>('cet4-coach-goal', 'high500');
  const [hours, setHours] = useLocalStorage<HoursAvailable>('cet4-coach-hours', '2to3h');

  // Pomodoro state
  const [presetId, setPresetId] = useState(POMODORO_PRESETS[0].id);
  const activePreset =
    POMODORO_PRESETS.find((p) => p.id === presetId) || POMODORO_PRESETS[0];
  const [secondsLeft, setSecondsLeft] = useState(activePreset.minutes * 60);
  const [running, setRunning] = useState(false);

  // Emergency accordion state
  const [openEmergencyId, setOpenEmergencyId] = useState<string>(EMERGENCY_SCENARIOS[0].id);

  useEffect(() => {
    setRunning(false);
    setSecondsLeft(activePreset.minutes * 60);
  }, [activePreset.id, activePreset.minutes]);

  useEffect(() => {
    if (!running) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running]);

  const prescriptions = generateSprintPrescription(weakness, goal, hours);
  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');

  const jumpAndClose = (tab: TabId, p?: PracticeSubTab, v?: VocabSubTab) => {
    onNavigate(tab, p, v);
    onClose?.();
  };

  return (
    <div className="space-y-6">
      {/* Segmented switcher */}
      <div className="inline-flex flex-wrap rounded-xl bg-[var(--apple-fill)] p-1 text-xs sm:text-[13px]">
        {(
          [
            { id: 'diagnose', label: '1 分钟摸底处方', icon: Compass },
            { id: 'pomodoro', label: '专注冲刺番茄钟', icon: Timer },
            { id: 'emergency', label: '考场防崩急救卡', icon: ShieldAlert },
          ] as const
        ).map((item) => {
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => setCoachTab(item.id)}
              className={`inline-flex items-center gap-1.5 rounded-lg px-3.5 py-1.5 font-medium transition-all ${
                coachTab === item.id
                  ? 'bg-[var(--apple-card)] text-[var(--ink-primary)] shadow-xs'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              <Icon className="h-3.5 w-3.5" />
              {item.label}
            </button>
          );
        })}
      </div>

      {/* 1. 1-Min Self-Diagnosis */}
      {coachTab === 'diagnose' && (
        <div className="space-y-6">
          <div className="rounded-2xl bg-[var(--apple-bg)] p-5 space-y-4">
            <div className="space-y-2">
              <div className="text-xs font-semibold text-[var(--ink-secondary)]">
                1. 你目前最虚的是哪一块？
              </div>
              <div className="flex flex-wrap gap-2">
                {WEAKNESS_OPTIONS.map((opt) => (
                  <button
                    key={opt.id}
                    type="button"
                    onClick={() => setWeakness(opt.id)}
                    className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                      weakness === opt.id
                        ? 'bg-[var(--apple-blue)] text-white'
                        : 'bg-[var(--apple-card)] border border-[var(--apple-border)] text-[var(--ink-primary)]'
                    }`}
                  >
                    {opt.label}
                  </button>
                ))}
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <div className="text-xs font-semibold text-[var(--ink-secondary)]">
                  2. 明天的目标分数？
                </div>
                <div className="flex flex-wrap gap-2">
                  {GOAL_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setGoal(opt.id)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                        goal === opt.id
                          ? 'bg-[var(--apple-blue)] text-white'
                          : 'bg-[var(--apple-card)] border border-[var(--apple-border)] text-[var(--ink-primary)]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2">
                <div className="text-xs font-semibold text-[var(--ink-secondary)]">
                  3. 今晚还能专心学多久？
                </div>
                <div className="flex flex-wrap gap-2">
                  {HOURS_OPTIONS.map((opt) => (
                    <button
                      key={opt.id}
                      type="button"
                      onClick={() => setHours(opt.id)}
                      className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                        hours === opt.id
                          ? 'bg-[var(--apple-blue)] text-white'
                          : 'bg-[var(--apple-card)] border border-[var(--apple-border)] text-[var(--ink-primary)]'
                      }`}
                    >
                      {opt.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="text-sm font-semibold text-[var(--ink-primary)]">
              为你生成的今晚专属冲刺处方（按回报率从高到低）：
            </div>
            <div className="space-y-3">
              {prescriptions.map((rx) => (
                <div
                  key={rx.id}
                  className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between rounded-2xl border border-[var(--apple-border)] bg-[var(--apple-bg)] p-4"
                >
                  <div className="space-y-1">
                    <div className="flex flex-wrap items-center gap-2">
                      <span className="rounded-full bg-[var(--apple-blue-soft)] px-2.5 py-0.5 text-xs font-semibold text-[var(--apple-blue)]">
                        优先级 {rx.order}
                      </span>
                      <span className="text-xs text-[var(--ink-tertiary)]">{rx.durationLabel}</span>
                    </div>
                    <div className="text-[15px] font-semibold text-[var(--ink-primary)]">
                      {rx.title}
                    </div>
                    <p className="text-xs leading-relaxed text-[var(--ink-secondary)]">
                      {rx.whyNow}
                    </p>
                  </div>

                  <button
                    type="button"
                    onClick={() => jumpAndClose(rx.targetTab, rx.practiceSubTab, rx.vocabSubTab)}
                    className="self-start sm:self-center shrink-0 inline-flex items-center gap-1.5 rounded-full bg-[var(--apple-blue)] hover:bg-[var(--apple-blue-hover)] px-4 py-2 text-xs font-semibold text-white transition-colors"
                  >
                    {rx.ctaLabel}
                    <ArrowRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              ))}
            </div>
          </div>
        </div>
      )}

      {/* 2. Focus Pomodoro */}
      {coachTab === 'pomodoro' && (
        <div className="space-y-5">
          <div className="flex flex-wrap gap-2">
            {POMODORO_PRESETS.map((p) => (
              <button
                key={p.id}
                type="button"
                onClick={() => setPresetId(p.id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  p.id === activePreset.id
                    ? 'bg-[var(--apple-blue)] text-white'
                    : 'bg-[var(--apple-fill)] text-[var(--ink-primary)] hover:bg-[var(--apple-fill-hover)]'
                }`}
              >
                {p.minutes} 分钟 · {p.title}
              </button>
            ))}
          </div>

          <div className="rounded-3xl bg-[var(--apple-bg)] p-6 sm:p-8 text-center space-y-5">
            <div className="space-y-1">
              <div className="text-sm font-semibold text-[var(--apple-blue)]">
                {activePreset.title}
              </div>
              <div className="text-xs text-[var(--ink-secondary)]">{activePreset.subtitle}</div>
            </div>

            <div className="text-6xl font-bold tracking-tight tabular-nums text-[var(--ink-primary)]">
              {mm}:{ss}
            </div>

            <p className="mx-auto max-w-md text-xs sm:text-sm leading-relaxed text-[var(--ink-secondary)]">
              {activePreset.focusTip}
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-1">
              <button
                type="button"
                onClick={() => setRunning((v) => !v)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[var(--apple-blue)] hover:bg-[var(--apple-blue-hover)] px-6 py-2.5 text-sm font-semibold text-white"
              >
                {running ? <Pause className="h-4 w-4" /> : <Play className="h-4 w-4" />}
                {running ? '暂停计时' : '开始专注'}
              </button>
              <button
                type="button"
                onClick={() => {
                  setRunning(false);
                  setSecondsLeft(activePreset.minutes * 60);
                }}
                className="inline-flex items-center gap-1.5 rounded-full bg-[var(--apple-card)] border border-[var(--apple-border)] px-4 py-2.5 text-xs font-semibold text-[var(--ink-primary)]"
              >
                <RotateCcw className="h-3.5 w-3.5" />
                重置
              </button>
              <button
                type="button"
                onClick={() =>
                  jumpAndClose(
                    activePreset.targetTab,
                    activePreset.practiceSubTab,
                    activePreset.vocabSubTab
                  )
                }
                className="inline-flex items-center gap-1 rounded-full bg-[var(--apple-blue-soft)] px-4 py-2.5 text-xs font-semibold text-[var(--apple-blue)]"
              >
                打开对应练习页
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* 3. Exam Hall Emergency Decision Tree */}
      {coachTab === 'emergency' && (
        <div className="space-y-3">
          <p className="text-xs text-[var(--ink-secondary)]">
            明天考场上最容易慌的 5 个瞬间——今晚提前看一遍止损口诀，遇上就能稳住不崩盘。
          </p>
          {EMERGENCY_SCENARIOS.map((sc) => {
            const expanded = openEmergencyId === sc.id;
            return (
              <div
                key={sc.id}
                className="rounded-2xl border border-[var(--apple-border)] bg-[var(--apple-bg)] overflow-hidden"
              >
                <button
                  type="button"
                  onClick={() => setOpenEmergencyId(expanded ? '' : sc.id)}
                  className="flex w-full items-center justify-between gap-3 px-5 py-4 text-left"
                >
                  <span className="text-sm font-semibold text-[var(--ink-primary)]">
                    {sc.trigger}
                  </span>
                  <span className="shrink-0 text-xs font-semibold text-[var(--apple-blue)]">
                    {expanded ? '收起' : '看止损口诀'}
                  </span>
                </button>

                {expanded && (
                  <div className="px-5 pb-5 pt-1 space-y-3 border-t border-[var(--apple-border)]">
                    <div className="rounded-xl bg-[var(--apple-blue-soft)] px-3.5 py-2.5 text-xs font-medium text-[var(--apple-blue)]">
                      冷静原则：{sc.calmLine}
                    </div>
                    <ol className="space-y-2 text-sm text-[var(--ink-primary)] leading-relaxed">
                      {sc.steps.map((st, idx) => (
                        <li key={st} className="flex items-start gap-2.5">
                          <span className="mt-0.5 inline-flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[var(--apple-card)] border border-[var(--apple-border)] text-xs font-semibold text-[var(--apple-blue)]">
                            {idx + 1}
                          </span>
                          <span>{st}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

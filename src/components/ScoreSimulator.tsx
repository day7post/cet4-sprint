import { RotateCcw } from 'lucide-react';
import { useLocalStorage } from '../hooks/useLocalStorage';
import type { ScoreInputs } from '../types/cet4';
import { calculateCet4Score } from '../utils/scoreCalculator';

export const PRESET_PASS_425: ScoreInputs = {
  listeningShort: 9,
  listeningPassage: 6,
  readingCloze: 4,
  readingMatch: 6,
  readingCareful: 7,
  writingBand: 9,
  translationBand: 8,
};

export const PRESET_HIGH_500: ScoreInputs = {
  listeningShort: 11,
  listeningPassage: 7,
  readingCloze: 5,
  readingMatch: 8,
  readingCareful: 8,
  writingBand: 11,
  translationBand: 10,
};

export const PRESET_EXCELLENT_550: ScoreInputs = {
  listeningShort: 12,
  listeningPassage: 8,
  readingCloze: 6,
  readingMatch: 9,
  readingCareful: 9,
  writingBand: 12,
  translationBand: 11,
};

interface SliderRowProps {
  label: string;
  hint: string;
  value: number;
  max: number;
  unitLabel: string;
  onChange: (val: number) => void;
}

function SliderRow({ label, hint, value, max, unitLabel, onChange }: SliderRowProps) {
  return (
    <div className="space-y-2 py-2.5 border-b border-[var(--apple-border)] last:border-b-0">
      <div className="flex items-center justify-between gap-2 text-sm">
        <div>
          <span className="font-medium text-[var(--ink-primary)]">{label}</span>
          <span className="ml-2 text-xs text-[var(--ink-secondary)]">{hint}</span>
        </div>
        <span className="shrink-0 font-semibold tabular-nums text-[var(--apple-blue)]">
          {value} / {max} {unitLabel}
        </span>
      </div>
      <input
        type="range"
        min={0}
        max={max}
        step={1}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="w-full accent-[var(--apple-blue)] cursor-pointer"
      />
    </div>
  );
}

export function ScoreSimulator() {
  const [inputs, setInputs] = useLocalStorage<ScoreInputs>('cet4-score-inputs', PRESET_HIGH_500);
  const breakdown = calculateCet4Score(inputs);

  const updateField = (key: keyof ScoreInputs, value: number) => {
    setInputs((prev) => ({ ...prev, [key]: value }));
  };

  const tierLabel =
    breakdown.total >= 550
      ? '达到 550+ 优秀线'
      : breakdown.total >= 500
        ? '达到 500+ 高分线'
        : breakdown.passed
          ? `已过 425 保底线 · 距 500 差 ${500 - breakdown.total} 分`
          : `距 425 保底线还差 ${breakdown.gapToPass} 分`;

  const tierBadgeStyle =
    breakdown.total >= 500
      ? 'bg-[var(--status-green-soft)] text-[var(--status-green)]'
      : breakdown.passed
        ? 'bg-[var(--apple-blue-soft)] text-[var(--apple-blue)]'
        : 'bg-[var(--status-red-soft)] text-[var(--status-red)]';

  return (
    <div className="space-y-5">
      {/* Quick Goal Presets */}
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap gap-2">
          <button
            type="button"
            onClick={() => setInputs(PRESET_PASS_425)}
            className="rounded-full bg-[var(--apple-fill)] hover:bg-[var(--apple-fill-hover)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink-primary)] transition-colors"
          >
            425 保底配分
          </button>
          <button
            type="button"
            onClick={() => setInputs(PRESET_HIGH_500)}
            className="rounded-full bg-[var(--apple-blue-soft)] px-3.5 py-1.5 text-xs font-semibold text-[var(--apple-blue)] hover:opacity-90 transition-opacity"
          >
            500+ 冲刺配分（推荐）
          </button>
          <button
            type="button"
            onClick={() => setInputs(PRESET_EXCELLENT_550)}
            className="rounded-full bg-[var(--apple-fill)] hover:bg-[var(--apple-fill-hover)] px-3.5 py-1.5 text-xs font-medium text-[var(--ink-primary)] transition-colors"
          >
            550+ 优秀配分
          </button>
        </div>

        <button
          type="button"
          onClick={() => setInputs(PRESET_HIGH_500)}
          className="inline-flex items-center gap-1 text-xs text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
        >
          <RotateCcw className="h-3.5 w-3.5" />
          重置
        </button>
      </div>

      <div className="grid gap-6 lg:grid-cols-12">
        {/* Left sliders */}
        <div className="lg:col-span-7">
          <SliderRow
            label="听力 · 短篇新闻 + 长对话"
            hint="第 1–15 题（7.1分/题）"
            value={inputs.listeningShort}
            max={15}
            unitLabel="题"
            onChange={(v) => updateField('listeningShort', v)}
          />
          <SliderRow
            label="听力 · 听力篇章"
            hint="第 16–25 题（14.2分/题）"
            value={inputs.listeningPassage}
            max={10}
            unitLabel="题"
            onChange={(v) => updateField('listeningPassage', v)}
          />
          <SliderRow
            label="阅读 · 仔细阅读"
            hint="第 46–55 题（14.2分/题 · 最值钱）"
            value={inputs.readingCareful}
            max={10}
            unitLabel="题"
            onChange={(v) => updateField('readingCareful', v)}
          />
          <SliderRow
            label="阅读 · 长篇匹配"
            hint="第 36–45 题（7.1分/题）"
            value={inputs.readingMatch}
            max={10}
            unitLabel="题"
            onChange={(v) => updateField('readingMatch', v)}
          />
          <SliderRow
            label="阅读 · 选词填空"
            hint="第 26–35 题（3.55分/题 · 放最后）"
            value={inputs.readingCloze}
            max={10}
            unitLabel="题"
            onChange={(v) => updateField('readingCloze', v)}
          />
          <SliderRow
            label="写作预估档位"
            hint="原始 15 分制（10–12 分为高分档）"
            value={inputs.writingBand}
            max={15}
            unitLabel="分"
            onChange={(v) => updateField('writingBand', v)}
          />
          <SliderRow
            label="翻译预估档位"
            hint="原始 15 分制（10–11 分为高分档）"
            value={inputs.translationBand}
            max={15}
            unitLabel="分"
            onChange={(v) => updateField('translationBand', v)}
          />
        </div>

        {/* Right summary */}
        <div className="lg:col-span-5 flex flex-col justify-between rounded-2xl bg-[var(--apple-bg)] p-5">
          <div>
            <div className="flex flex-wrap items-center justify-between gap-2">
              <span className="text-sm font-medium text-[var(--ink-secondary)]">预估总分</span>
              <span className={`rounded-full px-2.5 py-0.5 text-xs font-semibold ${tierBadgeStyle}`}>
                {tierLabel}
              </span>
            </div>

            <div className="mt-2 flex items-baseline gap-2">
              <span className="text-5xl font-bold tracking-tight tabular-nums text-[var(--ink-primary)]">
                {breakdown.total}
              </span>
              <span className="text-sm text-[var(--ink-secondary)]">/ 710</span>
            </div>

            {/* Dual threshold bar (425 & 500) */}
            <div className="mt-4 relative h-2.5 w-full rounded-full bg-[var(--apple-fill)] overflow-hidden">
              <div
                className="h-full rounded-full transition-all duration-200"
                style={{
                  width: `${Math.min(100, Math.round((breakdown.total / 710) * 100))}%`,
                  backgroundColor:
                    breakdown.total >= 500
                      ? 'var(--status-green)'
                      : breakdown.passed
                        ? 'var(--apple-blue)'
                        : 'var(--status-red)',
                }}
              />
              <div
                className="absolute top-0 bottom-0 w-0.5 bg-[var(--ink-secondary)]"
                style={{ left: `${(425 / 710) * 100}%` }}
                title="425 保底线"
              />
              <div
                className="absolute top-0 bottom-0 w-0.5 bg-[var(--status-green)]"
                style={{ left: `${(500 / 710) * 100}%` }}
                title="500 高分线"
              />
            </div>
            <div className="mt-1.5 flex justify-between text-[11px] text-[var(--ink-tertiary)] tabular-nums">
              <span>0</span>
              <span>425 过级</span>
              <span>500 高分</span>
              <span>710</span>
            </div>

            <div className="mt-5 grid grid-cols-2 gap-2.5 text-sm">
              {[
                { label: '听力', max: '248.5', val: breakdown.listening },
                { label: '阅读', max: '248.5', val: breakdown.reading },
                { label: '写作', max: '106.5', val: breakdown.writing },
                { label: '翻译', max: '106.5', val: breakdown.translation },
              ].map((s) => (
                <div
                  key={s.label}
                  className="rounded-xl bg-[var(--apple-card)] border border-[var(--apple-border)] px-3.5 py-2.5"
                >
                  <div className="text-xs text-[var(--ink-secondary)]">
                    {s.label} <span className="text-[var(--ink-tertiary)]">/ {s.max}</span>
                  </div>
                  <div className="mt-0.5 text-lg font-bold tabular-nums text-[var(--ink-primary)]">
                    {s.val}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-5 rounded-xl bg-[var(--status-amber-soft)] p-3.5 text-xs leading-relaxed text-[var(--ink-primary)]">
            <span className="font-semibold text-[var(--status-amber)]">提分诊断：</span>
            {breakdown.advice}
          </div>
        </div>
      </div>
    </div>
  );
}

import { useEffect, useState } from 'react';
import { BookMarked, Clock, Moon, Sun } from 'lucide-react';
import type { TabId } from '../types/cet4';
import { formatCountdown } from '../utils/timeHelpers';

interface HeaderProps {
  activeTab: TabId;
  onSelectTab: (tab: TabId) => void;
  theme: 'light' | 'dark';
  onToggleTheme: () => void;
  savedCount: number;
  onOpenVocabDrawer: () => void;
  examTimeIso: string;
  onChangeExamTime: (nextIso: string) => void;
}

const NAV_ITEMS: Array<{ id: TabId; label: string }> = [
  { id: 'home', label: '今日冲刺' },
  { id: 'forecast', label: '考前押题' },
  { id: 'practice', label: '专项训练' },
  { id: 'vocab', label: '词卡与真题' },
];

export function Header({
  activeTab,
  onSelectTab,
  theme,
  onToggleTheme,
  savedCount,
  onOpenVocabDrawer,
  examTimeIso,
  onChangeExamTime,
}: HeaderProps) {
  const [nowMs, setNowMs] = useState(() => Date.now());
  const [editingTime, setEditingTime] = useState(false);

  useEffect(() => {
    const id = window.setInterval(() => setNowMs(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, []);

  const countdown = formatCountdown(examTimeIso, nowMs);
  const localInputDefault = examTimeIso.slice(0, 16);

  return (
    <header className="sticky top-0 z-30 apple-nav no-print">
      <div className="mx-auto max-w-5xl px-4 sm:px-6">
        <div className="flex h-16 items-center justify-between gap-3">
          {/* Left: Brand + Countdown */}
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => onSelectTab('home')}
              className="flex items-center gap-2 text-left focus:outline-none shrink-0"
            >
              <span className="inline-flex h-7 w-7 items-center justify-center rounded-lg bg-[var(--apple-blue)] text-xs font-bold text-white shadow-xs">
                4
              </span>
              <span className="text-[15px] font-semibold tracking-tight text-[var(--ink-primary)]">
                四级冲刺
              </span>
            </button>

            <div className="relative">
              <button
                type="button"
                onClick={() => setEditingTime((v) => !v)}
                title="点击调整开考时间"
                className="inline-flex items-center gap-1.5 rounded-full bg-[var(--apple-fill)] hover:bg-[var(--apple-fill-hover)] px-3 py-1 text-xs font-medium transition-colors"
              >
                <Clock className="h-3.5 w-3.5 text-[var(--status-red)]" />
                <span className="hidden sm:inline text-[var(--ink-secondary)]">距开考</span>
                <span className="font-semibold tabular-nums text-[var(--ink-primary)]">
                  {countdown.label}
                </span>
              </button>

              {editingTime && (
                <div className="absolute left-0 top-full mt-2 w-64 rounded-2xl apple-card p-4 z-40">
                  <label className="block text-xs font-semibold text-[var(--ink-primary)] mb-2">
                    调整开考时间
                  </label>
                  <input
                    type="datetime-local"
                    defaultValue={localInputDefault}
                    onChange={(e) => {
                      if (e.target.value) {
                        onChangeExamTime(`${e.target.value}:00+08:00`);
                      }
                    }}
                    className="w-full rounded-xl border border-[var(--apple-border)] bg-[var(--apple-bg)] px-3 py-2 text-xs text-[var(--ink-primary)] focus:border-[var(--apple-blue)] focus:outline-none"
                  />
                  <div className="mt-3 flex justify-end">
                    <button
                      type="button"
                      onClick={() => setEditingTime(false)}
                      className="rounded-full bg-[var(--apple-blue)] px-3.5 py-1.5 text-xs font-medium text-white hover:bg-[var(--apple-blue-hover)]"
                    >
                      完成
                    </button>
                  </div>
                </div>
              )}
            </div>
          </div>

          {/* Center: 4-Pillar Apple Segmented Navigation (Desktop) */}
          <nav
            aria-label="主导航"
            className="hidden md:flex items-center rounded-full bg-[var(--apple-fill)] p-1"
          >
            {NAV_ITEMS.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  className={`rounded-full px-4 py-1.5 text-[13px] font-medium transition-all ${
                    active
                      ? 'bg-[var(--apple-card)] text-[var(--ink-primary)] shadow-xs'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          {/* Right: Vocab Pill + Theme Toggle */}
          <div className="flex items-center gap-2 shrink-0">
            <button
              type="button"
              onClick={onOpenVocabDrawer}
              aria-label="打开生词本"
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--apple-fill)] hover:bg-[var(--apple-fill-hover)] px-3 py-1.5 text-xs font-medium text-[var(--ink-primary)] transition-colors"
            >
              <BookMarked className="h-3.5 w-3.5 text-[var(--apple-blue)]" />
              <span className="hidden sm:inline">生词本</span>
              <span className="rounded-full bg-[var(--apple-card)] px-1.5 py-0.5 text-[11px] font-semibold tabular-nums text-[var(--apple-blue)] shadow-2xs">
                {savedCount}
              </span>
            </button>

            <button
              type="button"
              onClick={onToggleTheme}
              aria-label={theme === 'dark' ? '切换浅色外观' : '切换深色外观'}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--apple-fill)] hover:bg-[var(--apple-fill-hover)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)] transition-colors"
            >
              {theme === 'dark' ? <Sun className="h-4 w-4" /> : <Moon className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {/* Mobile 4-Pillar Segmented Navigation */}
        <div className="pb-2.5 md:hidden">
          <nav
            aria-label="移动端主导航"
            className="grid grid-cols-4 gap-1 rounded-xl bg-[var(--apple-fill)] p-1"
          >
            {NAV_ITEMS.map((item) => {
              const active = activeTab === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onSelectTab(item.id)}
                  className={`rounded-lg py-1.5 text-xs font-medium transition-all ${
                    active
                      ? 'bg-[var(--apple-card)] text-[var(--ink-primary)] shadow-xs'
                      : 'text-[var(--ink-secondary)]'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>
        </div>
      </div>
    </header>
  );
}

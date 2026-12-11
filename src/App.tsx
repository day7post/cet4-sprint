import { Suspense, lazy, useCallback, useEffect, useMemo, useState } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { GuidedSprintBar } from './components/GuidedSprintBar';
import { Header } from './components/Header';
import { OverviewTab } from './components/OverviewTab';
import { WordLookupContext } from './context/WordLookupContext';
import { GUIDED_SPRINT_STEPS } from './data/sprintPlan';
import { useLocalStorage } from './hooks/useLocalStorage';
import type {
  GuidedSprintMicroTask,
  GuidedSprintStep,
  PracticeSubTab,
  SavedWord,
  TabId,
  VocabSubTab,
} from './types/cet4';
import {
  countUnresolvedMistakes,
  toggleMistakeResolved,
  upsertMistakes,
  type MistakeItem,
} from './utils/mistakeStore';
import {
  EMPTY_MULTI_ROUND_HISTORY,
  EMPTY_ROUND1_METRICS,
  recordCompletedRound,
  type MultiRoundHistory,
  type Round1Metrics,
  type WritingIssueBrief,
} from './utils/roundMetrics';
import { normalizeClickedWord } from './utils/textHelpers';

const ForecastTab = lazy(() =>
  import('./components/ForecastTab').then((m) => ({ default: m.ForecastTab }))
);
const PracticeTab = lazy(() =>
  import('./components/PracticeTab').then((m) => ({ default: m.PracticeTab }))
);
const VocabHubTab = lazy(() =>
  import('./components/VocabHubTab').then((m) => ({ default: m.VocabHubTab }))
);
const VocabDrawer = lazy(() =>
  import('./components/VocabDrawer').then((m) => ({ default: m.VocabDrawer }))
);
const WordLookupPopover = lazy(() =>
  import('./components/WordLookupPopover').then((m) => ({ default: m.WordLookupPopover }))
);
const Round2DrillModal = lazy(() =>
  import('./components/Round2DrillModal').then((m) => ({ default: m.Round2DrillModal }))
);

const VALID_TABS: TabId[] = ['home', 'forecast', 'practice', 'vocab'];

function TabSkeleton() {
  return (
    <div className="space-y-4 animate-pulse pt-2" aria-busy="true" aria-label="加载模块中">
      <div className="h-8 w-56 rounded-2xl bg-[var(--apple-fill)]" />
      <div className="h-4 w-96 max-w-full rounded-xl bg-[var(--apple-fill)]" />
      <div className="h-64 w-full rounded-3xl bg-[var(--apple-card)] border border-[var(--apple-border)]" />
    </div>
  );
}

export default function App() {
  const [rawActiveTab, setRawActiveTab] = useLocalStorage<string>('cet4-active-tab', 'home');
  const activeTab: TabId = VALID_TABS.includes(rawActiveTab as TabId)
    ? (rawActiveTab as TabId)
    : 'home';

  const [practiceSubTab, setPracticeSubTab] = useLocalStorage<PracticeSubTab>(
    'cet4-practice-subtab',
    'writing'
  );
  const [vocabSubTab, setVocabSubTab] = useLocalStorage<VocabSubTab>(
    'cet4-vocab-subtab',
    'corpus'
  );

  // Shared 6-step guided progress state (syncs Homepage <-> GuidedSprintBar)
  const [doneStepIds, setDoneStepIds] = useLocalStorage<string[]>('cet4-guided-steps-done', []);
  const [doneMicroTaskIds, setDoneMicroTaskIds] = useLocalStorage<string[]>(
    'cet4-guided-microtasks-done',
    []
  );

  const [theme, setTheme] = useState<'light' | 'dark'>(() => {
    if (typeof document !== 'undefined' && document.documentElement.classList.contains('dark')) {
      return 'dark';
    }
    return 'light';
  });

  const [examTimeIso, setExamTimeIso] = useLocalStorage<string>(
    'cet4-exam-time-iso',
    '2026-12-12T09:00:00+08:00'
  );
  const [savedWords, setSavedWords] = useLocalStorage<SavedWord[]>('cet4-saved-words', []);
  const [mistakes, setMistakes] = useLocalStorage<MistakeItem[]>('cet4-mistakes', []);
  const [round1Metrics, setRound1Metrics] = useLocalStorage<Round1Metrics>(
    'cet4-round1-metrics',
    EMPTY_ROUND1_METRICS
  );
  const [multiRoundHistory, setMultiRoundHistory] = useLocalStorage<MultiRoundHistory>(
    'cet4-multi-round-history',
    EMPTY_MULTI_ROUND_HISTORY
  );
  const [round2Open, setRound2Open] = useState(false);
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  // Global click-to-lookup English synonyms popover state
  const [lookupState, setLookupState] = useState<{
    word: string | null;
    source: string;
    history: string[];
  }>({
    word: null,
    source: '全站查词',
    history: [],
  });

  const [writingTarget, setWritingTarget] = useState<{
    templateId?: string;
    promptId?: string;
  }>({});
  const [injectedSentence, setInjectedSentence] = useState<{
    text: string;
    nonce: number;
  } | null>(null);
  const [translationDrillId, setTranslationDrillId] = useState<string | undefined>(undefined);
  const [forecastViewTarget, setForecastViewTarget] = useState<{
    view: 'writing' | 'translation' | 'trends';
    nonce: number;
  } | null>(null);

  useEffect(() => {
    const root = document.documentElement;
    if (theme === 'dark') {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    try {
      window.localStorage.setItem('cet4-theme', theme);
    } catch {
      // ignore storage errors
    }
  }, [theme]);

  // Debounced (800ms) optional local backend backup sync with AbortController (silent no-op on static GitHub Pages)
  useEffect(() => {
    if (typeof window === 'undefined' || window.location.hostname !== 'localhost') return;
    const controller = new AbortController();
    const timer = window.setTimeout(() => {
      fetch('http://127.0.0.1:5174/api/progress', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ savedWords, mistakes, doneStepIds, doneMicroTaskIds }),
        signal: controller.signal,
      }).catch(() => {
        // Local API server not running; localStorage remains primary store
      });
    }, 800);
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [savedWords, mistakes, doneStepIds, doneMicroTaskIds]);

  const lookupWord = useCallback((rawWord: string, sourceLabel = '全站查词') => {
    const clean = normalizeClickedWord(rawWord);
    if (!clean || (clean.length < 2 && clean !== 'a' && clean !== 'i')) return;
    setLookupState({ word: clean, source: sourceLabel, history: [] });
    if (clean.length >= 3) {
      setRound1Metrics((prev) => {
        if (prev.lookedUpWords.includes(clean)) return prev;
        return {
          ...prev,
          lookedUpWords: [clean, ...prev.lookedUpWords].slice(0, 30),
        };
      });
    }
  }, [setRound1Metrics]);

  const handleSelectSynonym = useCallback((synWord: string) => {
    const clean = normalizeClickedWord(synWord);
    if (!clean || clean.length < 2) return;
    setLookupState((prev) => ({
      word: clean,
      source: prev.source,
      history: prev.word ? [...prev.history, prev.word] : prev.history,
    }));
  }, []);

  const handleLookupBack = useCallback(() => {
    setLookupState((prev) => {
      if (prev.history.length === 0) return prev;
      const nextHistory = [...prev.history];
      const previousWord = nextHistory.pop() ?? null;
      return { ...prev, word: previousWord, history: nextHistory };
    });
  }, []);

  // Global double-click fallback on any English word outside inputs/textareas
  useEffect(() => {
    const onDblClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null;
      if (
        !target ||
        target.closest('input, textarea, [contenteditable="true"], [role="dialog"]')
      ) {
        return;
      }
      const selected = window.getSelection()?.toString().trim() || '';
      if (selected && /^[A-Za-z'-]{2,32}$/.test(selected)) {
        lookupWord(selected, '双击查词');
      }
    };
    document.addEventListener('dblclick', onDblClick);
    return () => document.removeEventListener('dblclick', onDblClick);
  }, [lookupWord]);

  const selectTab = (tab: TabId) => {
    setRawActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((current) => (current === msg ? null : current));
    }, 2400);
  };

  const handleSaveWord = (word: string, meaning: string, source: string) => {
    const normalized = word.trim();
    if (!normalized) return;
    setSavedWords((prev) => {
      const exists = prev.some((item) => item.word.toLowerCase() === normalized.toLowerCase());
      if (exists) {
        showToast(`「${normalized}」已在生词本中`);
        return prev;
      }
      showToast(`已收录「${normalized}」到生词本`);
      return [{ word: normalized, meaning, source, addedAt: Date.now() }, ...prev];
    });
  };

  const handleRemoveWord = (word: string) => {
    setSavedWords((prev) => prev.filter((item) => item.word !== word));
  };

  const handleNavigateStep = (
    tab: TabId,
    nextPractice?: PracticeSubTab,
    nextVocab?: VocabSubTab
  ) => {
    if (nextPractice) setPracticeSubTab(nextPractice);
    if (nextVocab) setVocabSubTab(nextVocab);
    selectTab(tab);
  };

  const handleToggleStep = (stepId: string) => {
    setDoneStepIds((prev) =>
      prev.includes(stepId) ? prev.filter((id) => id !== stepId) : [...prev, stepId]
    );
  };

  const handleToggleMicroTask = (taskId: string) => {
    setDoneMicroTaskIds((prev) =>
      prev.includes(taskId) ? prev.filter((id) => id !== taskId) : [...prev, taskId]
    );
  };

  const handleJumpMicroTask = (task: GuidedSprintMicroTask) => {
    if (task.forecastSubView) {
      setForecastViewTarget({ view: task.forecastSubView, nonce: Date.now() });
    }
    if (!task.anchorId) return;
    window.setTimeout(() => {
      const el = document.getElementById(task.anchorId!);
      if (!el) return;
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
      el.classList.remove('glass-anchor-focus');
      void el.offsetWidth;
      el.classList.add('glass-anchor-focus');
      window.setTimeout(() => el.classList.remove('glass-anchor-focus'), 3400);
    }, 120);
  };

  const handleSelectGuidedStep = (step: GuidedSprintStep) => {
    handleNavigateStep(step.targetTab, step.practiceSubTab, step.vocabSubTab);
  };

  const handleCompleteAndAdvance = (step: GuidedSprintStep) => {
    setDoneStepIds((prev) => (prev.includes(step.id) ? prev : [...prev, step.id]));
    const taskIds = step.microTasks.map((t) => t.id);
    setDoneMicroTaskIds((prev) => Array.from(new Set([...prev, ...taskIds])));

    const idx = GUIDED_SPRINT_STEPS.findIndex((s) => s.id === step.id);
    const nextStep = idx >= 0 ? GUIDED_SPRINT_STEPS[idx + 1] : undefined;
    if (nextStep) {
      handleNavigateStep(nextStep.targetTab, nextStep.practiceSubTab, nextStep.vocabSubTab);
      showToast(`第 ${step.stepNumber} 步已通关！进入第 ${nextStep.stepNumber} 步：${nextStep.shortTitle}`);
    } else {
      selectTab('home');
      setRound2Open(true);
      showToast('第一轮 6 步已通关！已为你生成第二轮定点补漏追问！');
    }
  };

  const handleReportWritingMetric = useCallback(
    (data: {
      latestScore: number;
      wordCount: number;
      errorCount: number;
      topIssues: WritingIssueBrief[];
    }) => {
      setRound1Metrics((prev) => ({
        ...prev,
        writing: { ...data, updatedAt: Date.now() },
      }));
    },
    [setRound1Metrics]
  );

  const handleReportReadingMetric = useCallback(
    (correct: number, total: number) => {
      setRound1Metrics((prev) => ({
        ...prev,
        reading: {
          attempts: (prev.reading?.attempts ?? 0) + 1,
          correct: (prev.reading?.correct ?? 0) + correct,
          total: (prev.reading?.total ?? 0) + total,
          updatedAt: Date.now(),
        },
      }));
    },
    [setRound1Metrics]
  );

  const handleReportListeningMetric = useCallback(
    (correct: number, total: number) => {
      setRound1Metrics((prev) => ({
        ...prev,
        listening: {
          attempts: (prev.listening?.attempts ?? 0) + 1,
          correct: (prev.listening?.correct ?? 0) + correct,
          total: (prev.listening?.total ?? 0) + total,
          updatedAt: Date.now(),
        },
      }));
    },
    [setRound1Metrics]
  );

  const handleReportTranslationMetric = useCallback(
    (drillId: string) => {
      setRound1Metrics((prev) => {
        const existing = prev.translation?.completedDrillIds ?? [];
        if (existing.includes(drillId)) return prev;
        return {
          ...prev,
          translation: {
            completedDrillIds: [...existing, drillId],
            updatedAt: Date.now(),
          },
        };
      });
    },
    [setRound1Metrics]
  );

  // Infer which guided step matches the current page (or fallback to first incomplete step)
  const activeGuidedStepIndex = useMemo(() => {
    const exact = GUIDED_SPRINT_STEPS.findIndex((s) => {
      if (s.targetTab !== activeTab) return false;
      if (activeTab === 'practice') return s.practiceSubTab === practiceSubTab;
      if (activeTab === 'vocab') return s.vocabSubTab === vocabSubTab;
      return true;
    });
    if (exact >= 0) return exact;
    const firstTodo = GUIDED_SPRINT_STEPS.findIndex((s) => !doneStepIds.includes(s.id));
    return firstTodo >= 0 ? firstTodo : GUIDED_SPRINT_STEPS.length - 1;
  }, [activeTab, practiceSubTab, vocabSubTab, doneStepIds]);

  const handleRecordMistakes = (incoming: MistakeItem[]) => {
    setMistakes((prev) => upsertMistakes(prev, incoming));
    showToast(`已自动收录 ${incoming.length} 道错题到错题急救本`);
  };

  const handleJumpToWriting = (templateId: string, promptId: string) => {
    setWritingTarget({ templateId, promptId });
    setPracticeSubTab('writing');
    selectTab('practice');
  };

  const handleUseSentenceInWriting = (sentence: string) => {
    setInjectedSentence({ text: sentence, nonce: Date.now() });
    setPracticeSubTab('writing');
    selectTab('practice');
    showToast('已将该好句插入写作默写框');
  };

  const handleJumpToTranslation = (drillId?: string) => {
    if (drillId) setTranslationDrillId(drillId);
    setPracticeSubTab('translation');
    selectTab('practice');
  };

  const lookupContextValue = useMemo(() => ({ lookupWord }), [lookupWord]);

  return (
    <WordLookupContext.Provider value={lookupContextValue}>
      <div className="min-h-screen flex flex-col text-[var(--ink-primary)]">
        <Header
          activeTab={activeTab}
          onSelectTab={selectTab}
          theme={theme}
          onToggleTheme={() => setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'))}
          savedCount={savedWords.length + countUnresolvedMistakes(mistakes)}
          onOpenVocabDrawer={() => setDrawerOpen(true)}
          examTimeIso={examTimeIso}
          onChangeExamTime={setExamTimeIso}
        />

        <main className="mx-auto w-full max-w-5xl flex-1 px-4 sm:px-6 py-8">
          {activeTab !== 'home' && (
            <GuidedSprintBar
              currentStepIndex={activeGuidedStepIndex}
              doneStepIds={doneStepIds}
              doneMicroTaskIds={doneMicroTaskIds}
              onToggleMicroTask={handleToggleMicroTask}
              onJumpMicroTask={handleJumpMicroTask}
              onSelectStep={handleSelectGuidedStep}
              onCompleteAndAdvance={handleCompleteAndAdvance}
            />
          )}

          {activeTab === 'home' && (
            <ErrorBoundary scopeName="今日冲刺">
              <OverviewTab
                doneStepIds={doneStepIds}
                doneMicroTaskIds={doneMicroTaskIds}
                round1Metrics={round1Metrics}
                multiRoundHistory={multiRoundHistory}
                unresolvedMistakeCount={countUnresolvedMistakes(mistakes)}
                onToggleStep={handleToggleStep}
                onResetSteps={() => {
                  setDoneStepIds([]);
                  setDoneMicroTaskIds([]);
                }}
                onOpenRound2={() => setRound2Open(true)}
                onNavigateStep={handleNavigateStep}
              />
            </ErrorBoundary>
          )}
          {activeTab === 'forecast' && (
            <ErrorBoundary scopeName="考前押题">
              <Suspense fallback={<TabSkeleton />}>
                <ForecastTab
                  externalView={forecastViewTarget}
                  onJumpToWriting={handleJumpToWriting}
                  onJumpToTranslation={handleJumpToTranslation}
                  onSaveWord={handleSaveWord}
                />
              </Suspense>
            </ErrorBoundary>
          )}
          {activeTab === 'practice' && (
            <ErrorBoundary scopeName="专项训练">
              <Suspense fallback={<TabSkeleton />}>
                <PracticeTab
                  subTab={practiceSubTab}
                  onSelectSubTab={setPracticeSubTab}
                  writingTarget={writingTarget}
                  injectedSentence={injectedSentence}
                  translationDrillId={translationDrillId}
                  onSaveWord={handleSaveWord}
                  onRecordMistakes={handleRecordMistakes}
                  onReportWritingMetric={handleReportWritingMetric}
                  onReportReadingMetric={handleReportReadingMetric}
                  onReportListeningMetric={handleReportListeningMetric}
                  onReportTranslationMetric={handleReportTranslationMetric}
                />
              </Suspense>
            </ErrorBoundary>
          )}
          {activeTab === 'vocab' && (
            <ErrorBoundary scopeName="词卡与真题">
              <Suspense fallback={<TabSkeleton />}>
                <VocabHubTab
                  subTab={vocabSubTab}
                  onSelectSubTab={setVocabSubTab}
                  onSaveWord={handleSaveWord}
                  onUseSentenceInWriting={handleUseSentenceInWriting}
                />
              </Suspense>
            </ErrorBoundary>
          )}
        </main>

        <footer className="py-8 text-center text-xs text-[var(--ink-tertiary)] no-print">
          四级高分冲刺 · 任意英文单词单击/双击可查英语近义词 · 保 425 · 冲 500+
        </footer>

        {lookupState.word && (
          <Suspense fallback={null}>
            <WordLookupPopover
              word={lookupState.word}
              sourceLabel={lookupState.source}
              history={lookupState.history}
              onClose={() => setLookupState((prev) => ({ ...prev, word: null, history: [] }))}
              onSelectSynonym={handleSelectSynonym}
              onBack={handleLookupBack}
              onSaveWord={handleSaveWord}
            />
          </Suspense>
        )}

        {round2Open && (
          <Suspense fallback={null}>
            <Round2DrillModal
              open={round2Open}
              onClose={() => setRound2Open(false)}
              metrics={round1Metrics}
              mistakes={mistakes}
              savedWords={savedWords}
              history={multiRoundHistory}
              onCompleteRound={(roundNum, res) =>
                setMultiRoundHistory((prev) => recordCompletedRound(prev, roundNum, res))
              }
              onResolveMistake={(id) =>
                setMistakes((prev) =>
                  prev.map((m) => (m.id === id ? { ...m, resolved: true } : m))
                )
              }
            />
          </Suspense>
        )}

        {drawerOpen && (
          <Suspense fallback={null}>
            <VocabDrawer
              open={drawerOpen}
              onClose={() => setDrawerOpen(false)}
              words={savedWords}
              onRemoveWord={handleRemoveWord}
              onClearAll={() => setSavedWords([])}
              mistakes={mistakes}
              onToggleMistakeResolved={(id) => setMistakes((prev) => toggleMistakeResolved(prev, id))}
              onClearMistakes={() => setMistakes([])}
            />
          </Suspense>
        )}

        {toast && (
          <div className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 rounded-full bg-[var(--ink-primary)] px-4 py-2 text-xs font-medium text-[var(--apple-card)] shadow-lg">
            {toast}
          </div>
        )}
      </div>
    </WordLookupContext.Provider>
  );
}

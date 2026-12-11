import { Suspense, lazy, useEffect, useState } from 'react';
import { ErrorBoundary } from './components/ErrorBoundary';
import { Header } from './components/Header';
import { OverviewTab } from './components/OverviewTab';
import { useLocalStorage } from './hooks/useLocalStorage';
import type { PracticeSubTab, SavedWord, TabId, VocabSubTab } from './types/cet4';
import {
  countUnresolvedMistakes,
  toggleMistakeResolved,
  upsertMistakes,
  type MistakeItem,
} from './utils/mistakeStore';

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
  const [drawerOpen, setDrawerOpen] = useState(false);
  const [toast, setToast] = useState<string | null>(null);

  const [writingTarget, setWritingTarget] = useState<{
    templateId?: string;
    promptId?: string;
  }>({});
  const [injectedSentence, setInjectedSentence] = useState<{
    text: string;
    nonce: number;
  } | null>(null);
  const [translationDrillId, setTranslationDrillId] = useState<string | undefined>(undefined);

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
        body: JSON.stringify({ savedWords, mistakes }),
        signal: controller.signal,
      }).catch(() => {
        // Local API server not running; localStorage remains primary store
      });
    }, 800);
    return () => {
      window.clearTimeout(timer);
      controller.abort();
    };
  }, [savedWords, mistakes]);

  const selectTab = (tab: TabId) => {
    setRawActiveTab(tab);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const showToast = (msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((current) => (current === msg ? null : current));
    }, 2200);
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
      showToast(`已收录「${normalized}」`);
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

  return (
    <div className="min-h-screen flex flex-col bg-[var(--apple-bg)] text-[var(--ink-primary)]">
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
        {activeTab === 'home' && (
          <ErrorBoundary scopeName="今日冲刺">
            <OverviewTab onNavigateStep={handleNavigateStep} />
          </ErrorBoundary>
        )}
        {activeTab === 'forecast' && (
          <ErrorBoundary scopeName="考前押题">
            <Suspense fallback={<TabSkeleton />}>
              <ForecastTab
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
        四级高分冲刺 · 本地离线缓存支持，进度自动保存 · 保 425 · 冲 500+
      </footer>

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
  );
}

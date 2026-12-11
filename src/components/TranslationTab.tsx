import { useEffect, useState } from 'react';
import { AlertCircle, CheckCircle2, Circle, Eye, EyeOff, Plus, ShieldCheck, Wrench } from 'lucide-react';
import { useWordLookup } from '../context/WordLookupContext';
import {
  OFFICIAL_HINT_BOUNDARIES,
  TRANSLATION_CONVERSION_IRON_RULES,
  TRANSLATION_SYNTAX_12,
} from '../data/empiricalReportData';
import { TRANSLATION_DRILLS, TRANSLATION_RULES, TRANSLATION_THEMES } from '../data/translationData';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { applyWritingFix, checkCet4Writing } from '../utils/writingChecker';
import { ClickableEnglishText } from './ClickableEnglishText';

interface TranslationTabProps {
  externalDrillId?: string;
  onSaveWord: (word: string, meaning: string, source: string) => void;
  onReportTranslationMetric?: (drillId: string) => void;
}

type TransSubTab = 'terms' | 'syntax' | 'rules' | 'drills';

export function TranslationTab({
  externalDrillId,
  onSaveWord,
  onReportTranslationMetric,
}: TranslationTabProps) {
  const { lookupWord } = useWordLookup();
  const [subTab, setSubTab] = useState<TransSubTab>(externalDrillId ? 'drills' : 'terms');
  const [selectedThemeId, setSelectedThemeId] = useState(TRANSLATION_THEMES[0].id);
  const [hideEnglish, setHideEnglish] = useState(false);
  const [revealedTermIds, setRevealedTermIds] = useState<string[]>([]);
  const [masteredTermIds, setMasteredTermIds] = useLocalStorage<string[]>('cet4-trans-mastered', []);

  const [selectedDrillId, setSelectedDrillId] = useState(
    externalDrillId || TRANSLATION_DRILLS[0].id
  );
  const [userAttempts, setUserAttempts] = useLocalStorage<Record<string, string>>(
    'cet4-trans-attempts',
    {}
  );
  const [revealedSentences, setRevealedSentences] = useState<string[]>([]);

  useEffect(() => {
    if (externalDrillId) {
      setSelectedDrillId(externalDrillId);
      setSubTab('drills');
    }
  }, [externalDrillId]);

  const activeTheme =
    TRANSLATION_THEMES.find((t) => t.id === selectedThemeId) || TRANSLATION_THEMES[0];
  const activeDrill =
    TRANSLATION_DRILLS.find((d) => d.id === selectedDrillId) || TRANSLATION_DRILLS[0];

  const toggleMastered = (id: string) => {
    setMasteredTermIds((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
  };

  const toggleSentenceReveal = (id: string) => {
    setRevealedSentences((prev) =>
      prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id]
    );
    onReportTranslationMetric?.(activeDrill.id);
  };

  return (
    <div id="translation-main-section" className="space-y-6 scroll-mt-24">
      {/* Sub-control */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl bg-[var(--apple-fill)] p-1 text-xs sm:text-[13px]">
          {(
            [
              { id: 'terms', label: '高频热词闪卡' },
              { id: 'syntax', label: '12 句式与提示边界' },
              { id: 'rules', label: '5 条降级口诀' },
              { id: 'drills', label: '押题逐句自测' },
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

        <span className="text-xs font-medium text-[var(--ink-secondary)] tabular-nums">
          已掌握热词：{masteredTermIds.length} 组
        </span>
      </div>

      {/* 1. Theme Flashcards */}
      {subTab === 'terms' && (
        <section className="apple-card rounded-3xl p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              {TRANSLATION_THEMES.map((theme) => (
                <button
                  key={theme.id}
                  type="button"
                  onClick={() => {
                    setSelectedThemeId(theme.id);
                    setRevealedTermIds([]);
                  }}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    theme.id === activeTheme.id
                      ? 'bg-[var(--apple-blue)] text-white'
                      : 'bg-[var(--apple-fill)] text-[var(--ink-primary)] hover:bg-[var(--apple-fill-hover)]'
                  }`}
                >
                  {theme.name}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => {
                setHideEnglish((v) => !v);
                setRevealedTermIds([]);
              }}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                hideEnglish
                  ? 'bg-[var(--status-amber-soft)] text-[var(--status-amber)]'
                  : 'bg-[var(--apple-fill)] text-[var(--ink-primary)]'
              }`}
            >
              {hideEnglish ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
              {hideEnglish ? '自测中（点卡片揭晓）' : '遮挡英文自测'}
            </button>
          </div>

          <p className="text-sm text-[var(--ink-secondary)]">{activeTheme.desc}</p>

          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {activeTheme.terms.map((term) => {
              const mastered = masteredTermIds.includes(term.id);
              const showEn = !hideEnglish || revealedTermIds.includes(term.id);
              return (
                <div
                  key={term.id}
                  className={`rounded-2xl p-4 transition-colors ${
                    mastered
                      ? 'bg-[var(--status-green-soft)]/70'
                      : 'bg-[var(--apple-bg)]'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2">
                    <span className="text-[15px] font-semibold text-[var(--ink-primary)]">
                      {term.zh}
                    </span>
                    <div className="flex items-center gap-1 shrink-0">
                      <button
                        type="button"
                        onClick={() => onSaveWord(term.en, term.zh, `翻译热词:${activeTheme.name}`)}
                        title="收藏到生词本"
                        className="rounded-full p-1 text-[var(--ink-secondary)] hover:bg-[var(--apple-card)] hover:text-[var(--apple-blue)]"
                      >
                        <Plus className="h-3.5 w-3.5" />
                      </button>
                      <button
                        type="button"
                        onClick={() => toggleMastered(term.id)}
                        title={mastered ? '取消已掌握' : '标记已掌握'}
                        className="rounded-full p-1 text-[var(--ink-secondary)] hover:text-[var(--status-green)]"
                      >
                        {mastered ? (
                          <CheckCircle2 className="h-4 w-4 text-[var(--status-green)]" />
                        ) : (
                          <Circle className="h-4 w-4" />
                        )}
                      </button>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={() =>
                      hideEnglish &&
                      setRevealedTermIds((prev) =>
                        prev.includes(term.id) ? prev : [...prev, term.id]
                      )
                    }
                    className={`mt-2.5 block w-full text-left font-passage text-sm rounded-xl px-3 py-2 transition-colors ${
                      showEn
                        ? 'bg-[var(--apple-card)] text-[var(--apple-blue)] border border-[var(--apple-border)]'
                        : 'bg-[var(--apple-blue-soft)] text-transparent select-none'
                    }`}
                  >
                    {showEn ? term.en : '点击揭晓'}
                  </button>
                </div>
              );
            })}
          </div>
        </section>
      )}

      {/* 1.5. 12 High-Frequency Syntax Patterns + Official Hint Boundaries (46-set empirical) */}
      {subTab === 'syntax' && (
        <div className="space-y-6">
          <section className="apple-card rounded-3xl p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-semibold text-[var(--ink-primary)]">
                  翻译 12 大高频通用汉英句式全表（46 套真题精确统计）
                </h2>
                <p className="text-xs text-[var(--ink-secondary)] mt-0.5">
                  逾半数真题以「近年来/如今」起笔；点击任意英文单词可查近义词与美/英音发音
                </p>
              </div>
              <span className="rounded-full bg-[var(--apple-blue-soft)] px-3 py-1 text-xs font-semibold text-[var(--apple-blue)]">
                2020–2026 全量校验
              </span>
            </div>

            <div className="grid gap-3 md:grid-cols-2">
              {TRANSLATION_SYNTAX_12.map((item) => (
                <div
                  key={item.rank}
                  className="rounded-2xl bg-[var(--apple-bg)] p-4 space-y-2 border border-[var(--apple-border)]"
                >
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-sm font-semibold text-[var(--ink-primary)]">
                      #{item.rank} {item.zhPattern}
                    </span>
                    <span className="shrink-0 rounded-full bg-[var(--status-amber-soft)] px-2.5 py-0.5 text-[11px] font-bold tabular-nums text-[var(--status-amber)]">
                      {item.hits} ({item.pct}%)
                    </span>
                  </div>
                  <div className="text-xs font-medium text-[var(--apple-blue)] leading-relaxed">
                    <ClickableEnglishText text={item.enPattern} source={`翻译12句式#${item.rank}`} />
                  </div>
                  <div className="rounded-xl bg-[var(--apple-card)] px-3 py-2 text-xs font-passage text-[var(--ink-primary)]">
                    <span className="font-sans text-[11px] text-[var(--ink-tertiary)] mr-1.5">
                      真题示范 ({item.sessionNote}):
                    </span>
                    <ClickableEnglishText text={item.exampleEn} source={`翻译真题示范#${item.rank}`} />
                  </div>
                </div>
              ))}
            </div>

            <div className="rounded-2xl bg-[var(--status-amber-soft)]/70 p-4 space-y-1.5">
              <div className="text-xs font-semibold text-[var(--status-amber)]">
                四级翻译四大汉英结构转化铁律：
              </div>
              <ul className="space-y-1 text-xs text-[var(--ink-primary)] leading-relaxed">
                {TRANSLATION_CONVERSION_IRON_RULES.map((r, i) => (
                  <li key={i}>
                    {i + 1}. {r}
                  </li>
                ))}
              </ul>
            </div>
          </section>

          <section className="apple-card rounded-3xl p-6 space-y-4">
            <div>
              <h2 className="text-lg font-semibold text-[var(--ink-primary)]">
                官方括号提示词边界（别背错重点！）
              </h2>
              <p className="text-xs text-[var(--ink-secondary)] mt-0.5">
                整理自 46 篇原题：左侧是命题人会给括号提示的专名（今晚不用死背），右侧是官方绝不给提示的必背核心词（点击可直接查近义词与发音）
              </p>
            </div>

            <div className="space-y-3">
              {OFFICIAL_HINT_BOUNDARIES.map((row) => (
                <div
                  key={row.period}
                  className="rounded-2xl bg-[var(--apple-bg)] p-4 border border-[var(--apple-border)] space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="rounded-full bg-[var(--apple-card)] border border-[var(--apple-border)] px-3 py-0.5 text-xs font-semibold text-[var(--ink-primary)]">
                      {row.period}
                    </span>
                    <span className="text-xs text-[var(--ink-secondary)]">{row.ruleNote}</span>
                  </div>
                  <div className="grid gap-3 md:grid-cols-2">
                    <div className="space-y-1.5">
                      <div className="text-[11px] font-semibold text-[var(--ink-tertiary)]">
                        官方卷面会给提示（不用死背）
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {row.givenHints.map((w) => (
                          <span
                            key={w}
                            className="rounded-full bg-[var(--apple-fill)] px-2.5 py-1 text-xs text-[var(--ink-secondary)]"
                          >
                            {w}
                          </span>
                        ))}
                      </div>
                    </div>
                    <div className="space-y-1.5">
                      <div className="text-[11px] font-semibold text-[var(--status-red)]">
                        官方绝不给提示 · 今晚必背（点击查词/发音）
                      </div>
                      <div className="flex flex-wrap gap-1.5">
                        {row.mustMemorize.map((w) => (
                          <div
                            key={w}
                            className="inline-flex items-center rounded-full bg-[var(--status-red-soft)] text-xs font-semibold text-[var(--status-red)] overflow-hidden"
                          >
                            <button
                              type="button"
                              onClick={() => lookupWord(w.split(' ')[0], `官方不给提示必背词:${row.period}`)}
                              className="px-2.5 py-1 hover:opacity-80"
                            >
                              {w}
                            </button>
                            <button
                              type="button"
                              onClick={() => onSaveWord(w, `官方不给提示必背核心词 (${row.period})`, '翻译提示边界')}
                              aria-label={`收藏 ${w}`}
                              className="pr-2 pl-1 py-1 hover:opacity-80"
                            >
                              <Plus className="h-3 w-3" />
                            </button>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}

      {/* 2. 5 Fallback Rules */}
      {subTab === 'rules' && (
        <section className="space-y-4">
          {TRANSLATION_RULES.map((rule) => (
            <div key={rule.id} className="apple-card rounded-3xl p-6 space-y-3">
              <div className="flex items-center gap-2">
                <ShieldCheck className="h-5 w-5 text-[var(--apple-blue)] shrink-0" />
                <h2 className="text-base font-semibold text-[var(--ink-primary)]">{rule.title}</h2>
              </div>
              <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">{rule.summary}</p>
              <div className="grid gap-3 sm:grid-cols-2 pt-1 text-sm">
                <div className="rounded-2xl bg-[var(--status-red-soft)] px-4 py-3 text-[var(--status-red)]">
                  {rule.badExample}
                </div>
                <div className="rounded-2xl bg-[var(--status-green-soft)] px-4 py-3 text-[var(--status-green)]">
                  {rule.goodExample}
                </div>
              </div>
            </div>
          ))}
        </section>
      )}

      {/* 3. Sentence Drills */}
      {subTab === 'drills' && (
        <section className="apple-card rounded-3xl p-6 space-y-5">
          <div className="flex flex-wrap gap-2">
            {TRANSLATION_DRILLS.map((drill) => (
              <button
                key={drill.id}
                type="button"
                onClick={() => setSelectedDrillId(drill.id)}
                className={`rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  drill.id === activeDrill.id
                    ? 'bg-[var(--apple-blue)] text-white'
                    : 'bg-[var(--apple-fill)] text-[var(--ink-primary)] hover:bg-[var(--apple-fill-hover)]'
                }`}
              >
                {drill.title}
              </button>
            ))}
          </div>

          <div className="space-y-4">
            {activeDrill.sentences.map((sent, idx) => {
              const revealed = revealedSentences.includes(sent.id);
              const attempt = userAttempts[sent.id] || '';
              const sentenceIssues = checkCet4Writing(attempt);
              return (
                <div key={sent.id} className="rounded-2xl bg-[var(--apple-bg)] p-5 space-y-3">
                  <div className="text-[15px] font-semibold text-[var(--ink-primary)] leading-relaxed">
                    <span className="mr-2 inline-block rounded-full bg-[var(--apple-blue-soft)] px-2.5 py-0.5 text-xs font-semibold text-[var(--apple-blue)]">
                      第 {idx + 1} 句
                    </span>
                    {sent.zh}
                  </div>

                  <textarea
                    rows={2}
                    lang="en"
                    spellCheck={true}
                    value={attempt}
                    onChange={(e) =>
                      setUserAttempts((prev) => ({ ...prev, [sent.id]: e.target.value }))
                    }
                    placeholder="先写英文主干（自动检测拼写与常见中式语法错），再点击下方查看拆解……"
                    className="w-full rounded-xl border border-[var(--apple-border)] bg-[var(--apple-card)] px-4 py-2.5 font-passage text-[15px] text-[var(--ink-primary)] focus:border-[var(--apple-blue)] focus:outline-none"
                  />

                  {sentenceIssues.length > 0 && (
                    <div className="space-y-1.5">
                      {sentenceIssues.map((issue) => (
                        <div
                          key={issue.id}
                          className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[var(--status-red-soft)]/70 px-3 py-2 text-xs"
                        >
                          <div className="flex items-center gap-1.5 text-[var(--status-red)]">
                            <AlertCircle className="h-3.5 w-3.5 shrink-0" />
                            <span>{issue.message}</span>
                          </div>
                          {issue.canAutoFix && (
                            <button
                              type="button"
                              onClick={() =>
                                setUserAttempts((prev) => ({
                                  ...prev,
                                  [sent.id]: applyWritingFix(attempt, issue),
                                }))
                              }
                              className="inline-flex items-center gap-1 rounded-full bg-[var(--apple-card)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--apple-blue)]"
                            >
                              <Wrench className="h-3 w-3" />
                              修正
                            </button>
                          )}
                        </div>
                      ))}
                    </div>
                  )}

                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <span className="text-xs text-[var(--ink-secondary)]">
                      句型提示：{sent.structureHint}
                    </span>
                    <button
                      type="button"
                      onClick={() => toggleSentenceReveal(sent.id)}
                      className="rounded-full bg-[var(--apple-card)] border border-[var(--apple-border)] px-3.5 py-1.5 text-xs font-semibold text-[var(--apple-blue)] hover:border-[var(--apple-blue)]"
                    >
                      {revealed ? '收起参考译文' : '查看拆解与参考译文'}
                    </button>
                  </div>

                  {revealed && (
                    <div className="rounded-2xl bg-[var(--status-amber-soft)]/70 p-4 space-y-2.5">
                      <div className="flex flex-wrap gap-1.5">
                        {sent.keyTerms.map((kt) => (
                          <button
                            key={kt.en}
                            type="button"
                            onClick={() => onSaveWord(kt.en, kt.zh, `翻译真题:${activeDrill.title}`)}
                            className="inline-flex items-center gap-1 rounded-full bg-[var(--apple-card)] px-2.5 py-1 text-xs"
                          >
                            <span className="text-[var(--ink-secondary)]">{kt.zh}</span>
                            <span className="font-medium text-[var(--ink-primary)]">{kt.en}</span>
                            <Plus className="h-3 w-3 text-[var(--apple-blue)]" />
                          </button>
                        ))}
                      </div>
                      <p className="font-passage text-[15px] leading-relaxed text-[var(--ink-primary)]">
                        <ClickableEnglishText
                          text={sent.referenceEn}
                          source={`翻译真题:${activeDrill.title}`}
                        />
                      </p>
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </section>
      )}
    </div>
  );
}

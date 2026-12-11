import { useDeferredValue, useEffect, useMemo, useRef, useState } from 'react';
import { AlertCircle, Check, CheckCircle2, Eye, EyeOff, Pause, Play, RotateCcw, Sparkles, Wrench } from 'lucide-react';
import { WRITING_FUNCTIONAL_PHRASES_15 } from '../data/empiricalReportData';
import { UPGRADE_PHRASES, WRITING_PROMPTS, WRITING_TEMPLATES } from '../data/writingData';
import { useLocalStorage } from '../hooks/useLocalStorage';
import { countEnglishWords, parseClozeSegments } from '../utils/textHelpers';
import { applyWritingFix, checkCet4Writing } from '../utils/writingChecker';
import { evaluateCet4Essay } from '../utils/essayEvaluator';
import type { WritingIssueBrief } from '../utils/roundMetrics';
import { ClickableEnglishText } from './ClickableEnglishText';

interface WritingTabProps {
  externalTemplateId?: string;
  externalPromptId?: string;
  injectedSentence?: { text: string; nonce: number } | null;
  onReportWritingMetric?: (data: {
    latestScore: number;
    wordCount: number;
    errorCount: number;
    topIssues: WritingIssueBrief[];
  }) => void;
}

type MemorizeMode = 'read' | 'cloze' | 'blind';

export function WritingTab({
  externalTemplateId,
  externalPromptId,
  injectedSentence,
  onReportWritingMetric,
}: WritingTabProps) {
  const [selectedTemplateId, setSelectedTemplateId] = useState(
    externalTemplateId || WRITING_TEMPLATES[0].id
  );
  const [selectedPromptId, setSelectedPromptId] = useState(
    externalPromptId || WRITING_PROMPTS[0].id
  );
  const [mode, setMode] = useState<MemorizeMode>('cloze');
  const [revealedBlanks, setRevealedBlanks] = useState<number[]>([]);
  const [memorizedIds, setMemorizedIds] = useLocalStorage<string[]>('cet4-writing-memorized', []);
  const [drafts, setDrafts] = useLocalStorage<Record<string, string>>('cet4-writing-drafts', {});
  const [showOutline, setShowOutline] = useState(true);
  const [phraseStage, setPhraseStage] = useState<'opening' | 'body' | 'closing'>('opening');

  const [secondsLeft, setSecondsLeft] = useState(30 * 60);
  const [timerRunning, setTimerRunning] = useState(false);
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    if (externalTemplateId) setSelectedTemplateId(externalTemplateId);
  }, [externalTemplateId]);

  useEffect(() => {
    if (externalPromptId) setSelectedPromptId(externalPromptId);
  }, [externalPromptId]);

  useEffect(() => {
    if (!injectedSentence?.text) return;
    setDrafts((prev) => {
      const existing = prev[selectedPromptId] || '';
      const next = existing.trim() ? `${existing.trim()}\n${injectedSentence.text}` : injectedSentence.text;
      return { ...prev, [selectedPromptId]: next };
    });
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [injectedSentence?.nonce]);

  useEffect(() => {
    setRevealedBlanks([]);
  }, [selectedTemplateId, mode]);

  useEffect(() => {
    if (!timerRunning) return;
    const id = window.setInterval(() => {
      setSecondsLeft((prev) => {
        if (prev <= 1) {
          setTimerRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning]);

  const activeTemplate =
    WRITING_TEMPLATES.find((t) => t.id === selectedTemplateId) || WRITING_TEMPLATES[0];
  const activePrompt =
    WRITING_PROMPTS.find((p) => p.id === selectedPromptId) || WRITING_PROMPTS[0];

  const segments = useMemo(
    () => parseClozeSegments(activeTemplate.templateText),
    [activeTemplate.templateText]
  );

  const currentDraft = drafts[activePrompt.id] || '';
  const deferredDraft = useDeferredValue(currentDraft);
  const wordCount = useMemo(() => countEnglishWords(currentDraft), [currentDraft]);
  const writingIssues = useMemo(() => checkCet4Writing(deferredDraft), [deferredDraft]);
  const essayEval = useMemo(() => evaluateCet4Essay(deferredDraft), [deferredDraft]);

  useEffect(() => {
    if (!onReportWritingMetric || wordCount < 25) return;
    onReportWritingMetric({
      latestScore: essayEval.bandScore,
      wordCount,
      errorCount: writingIssues.length,
      topIssues: writingIssues
        .filter((i) => i.suggestion)
        .slice(0, 3)
        .map((i) => ({
          wrong: i.match,
          fix: i.suggestion!,
          reason: i.message,
        })),
    });
  }, [essayEval.bandScore, wordCount, writingIssues, onReportWritingMetric]);

  const toggleBlank = (id: number) => {
    setRevealedBlanks((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const toggleMemorized = (id: string) => {
    setMemorizedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id]
    );
  };

  const insertPhrase = (phrase: string) => {
    const el = textareaRef.current;
    if (!el) {
      setDrafts((prev) => ({
        ...prev,
        [activePrompt.id]: `${currentDraft}${currentDraft ? ' ' : ''}${phrase}`,
      }));
      return;
    }
    const start = el.selectionStart ?? currentDraft.length;
    const end = el.selectionEnd ?? currentDraft.length;
    const nextText = `${currentDraft.slice(0, start)}${phrase}${currentDraft.slice(end)}`;
    setDrafts((prev) => ({ ...prev, [activePrompt.id]: nextText }));
    window.requestAnimationFrame(() => {
      el.focus();
      const pos = start + phrase.length;
      el.setSelectionRange(pos, pos);
    });
  };

  const mm = String(Math.floor(secondsLeft / 60)).padStart(2, '0');
  const ss = String(secondsLeft % 60).padStart(2, '0');

  const wordStatusClass =
    wordCount >= 120 && wordCount <= 180
      ? 'text-[var(--status-green)]'
      : wordCount > 180
        ? 'text-[var(--status-amber)]'
        : 'text-[var(--ink-secondary)]';

  return (
    <div className="space-y-6">
      {/* Step 1: Templates & Cloze */}
      <section id="writing-template-section" className="apple-card rounded-3xl p-6 sm:p-7 space-y-5 scroll-mt-24">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-[var(--ink-primary)]">
              第一步 · 背熟高分万能骨架（点击蓝色空块自测）
            </h2>
            <p className="mt-0.5 text-sm text-[var(--ink-secondary)]">
              已掌握 {memorizedIds.length} / {WRITING_TEMPLATES.length} 套模板
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="inline-flex rounded-xl bg-[var(--apple-fill)] p-1 text-xs">
              {(
                [
                  { id: 'read', label: '原文' },
                  { id: 'cloze', label: '挖空默写' },
                  { id: 'blind', label: '全隐背诵' },
                ] as const
              ).map((item) => (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => setMode(item.id)}
                  className={`rounded-lg px-3 py-1.5 font-medium transition-all ${
                    mode === item.id
                      ? 'bg-[var(--apple-card)] text-[var(--ink-primary)] shadow-xs'
                      : 'text-[var(--ink-secondary)]'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>

            <button
              type="button"
              onClick={() => toggleMemorized(activeTemplate.id)}
              className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                memorizedIds.includes(activeTemplate.id)
                  ? 'bg-[var(--status-green-soft)] text-[var(--status-green)]'
                  : 'bg-[var(--apple-fill)] text-[var(--ink-primary)] hover:bg-[var(--apple-fill-hover)]'
              }`}
            >
              <Check className="h-3.5 w-3.5" />
              {memorizedIds.includes(activeTemplate.id) ? '已背熟' : '标记已背熟'}
            </button>
          </div>
        </div>

        {/* Genre Pills */}
        <div className="flex flex-wrap gap-2">
          {WRITING_TEMPLATES.map((tpl) => {
            const active = tpl.id === activeTemplate.id;
            const done = memorizedIds.includes(tpl.id);
            return (
              <button
                key={tpl.id}
                type="button"
                onClick={() => setSelectedTemplateId(tpl.id)}
                className={`inline-flex items-center gap-1.5 rounded-full px-4 py-2 text-xs font-semibold transition-colors ${
                  active
                    ? 'bg-[var(--apple-blue)] text-white'
                    : 'bg-[var(--apple-fill)] text-[var(--ink-primary)] hover:bg-[var(--apple-fill-hover)]'
                }`}
              >
                {done && <Check className="h-3.5 w-3.5" />}
                <span>{tpl.genre.split('（')[0]}</span>
              </button>
            );
          })}
        </div>

        {/* Active Template Box */}
        <div className="rounded-2xl bg-[var(--apple-bg)] p-5 sm:p-6 space-y-4">
          <div className="space-y-1">
            <div className="flex flex-wrap items-center gap-2">
              <span className="text-base font-semibold text-[var(--ink-primary)]">
                {activeTemplate.genre}
              </span>
              <span className="rounded-full bg-[var(--status-amber-soft)] px-2.5 py-0.5 text-xs font-semibold text-[var(--status-amber)]">
                {activeTemplate.badge}
              </span>
            </div>
            <p className="text-xs text-[var(--ink-secondary)]">
              适用：{activeTemplate.whenToUse}
            </p>
            <p className="text-xs text-[var(--apple-blue)] font-medium">
              结构：{activeTemplate.structureTip}
            </p>
          </div>

          <div className="font-passage text-[16px] leading-8 whitespace-pre-line text-[var(--ink-primary)]">
            {mode === 'blind' ? (
              <div className="rounded-2xl bg-[var(--apple-card)] border border-[var(--apple-border)] p-8 text-center">
                <p className="text-sm text-[var(--ink-secondary)] font-sans">
                  全隐背诵模式：请对照上方「三段结构」，直接在下方写作框中默出骨架。
                </p>
                <button
                  type="button"
                  onClick={() => setMode('cloze')}
                  className="mt-4 inline-flex items-center gap-1.5 rounded-full bg-[var(--apple-blue)] px-4 py-2 text-xs font-sans font-semibold text-white"
                >
                  <Eye className="h-3.5 w-3.5" />
                  切回挖空核对
                </button>
              </div>
            ) : (
              segments.map((seg, idx) => {
                if (seg.type === 'text') {
                  return (
                    <ClickableEnglishText
                      key={idx}
                      text={seg.content}
                      source={`写作模板:${activeTemplate.genre}`}
                    />
                  );
                }
                const isShown = mode === 'read' || revealedBlanks.includes(seg.id);
                return (
                  <button
                    key={idx}
                    type="button"
                    onClick={() => mode === 'cloze' && toggleBlank(seg.id)}
                    className={`cloze-blank mx-1 inline-block rounded-lg px-2 py-0.5 text-[15px] align-baseline ${
                      isShown
                        ? 'bg-[var(--status-amber-soft)] text-[var(--ink-primary)]'
                        : 'bg-[var(--apple-blue-soft)] text-transparent select-none hover:bg-[var(--apple-blue)]/20'
                    }`}
                  >
                    {seg.content}
                  </button>
                );
              })
            )}
          </div>

          {mode === 'cloze' && (
            <div className="flex items-center justify-between pt-2 text-xs text-[var(--ink-secondary)]">
              <span>轻点任意蓝色块可单独揭晓</span>
              <button
                type="button"
                onClick={() =>
                  setRevealedBlanks(
                    revealedBlanks.length > 0
                      ? []
                      : segments.filter((s) => s.type === 'blank').map((s) => s.id)
                  )
                }
                className="font-semibold text-[var(--apple-blue)] hover:underline"
              >
                {revealedBlanks.length > 0 ? '全部重新遮住' : '一键显示全部'}
              </button>
            </div>
          )}
        </div>
      </section>

      {/* Step 2: 30-Minute Timed Writing Studio */}
      <section id="writing-editor-section" className="apple-card rounded-3xl p-6 sm:p-7 space-y-5 scroll-mt-24">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-[var(--ink-primary)]">
              第二步 · 30 分钟卡表默写实战
            </h2>
            <p className="mt-0.5 text-sm text-[var(--ink-secondary)]">
              写满 140–160 词最稳，草稿自动保存在本地。
            </p>
          </div>

          <div className="flex items-center gap-2 rounded-full bg-[var(--apple-fill)] px-3 py-1.5">
            <span
              className={`px-2 text-sm font-bold tabular-nums ${
                secondsLeft <= 300 ? 'text-[var(--status-red)]' : 'text-[var(--ink-primary)]'
              }`}
            >
              {mm}:{ss}
            </span>
            <button
              type="button"
              onClick={() => setTimerRunning((v) => !v)}
              className="inline-flex items-center gap-1 rounded-full bg-[var(--apple-blue)] px-3.5 py-1 text-xs font-semibold text-white"
            >
              {timerRunning ? <Pause className="h-3.5 w-3.5" /> : <Play className="h-3.5 w-3.5" />}
              {timerRunning ? '暂停' : '开始'}
            </button>
            <button
              type="button"
              onClick={() => {
                setTimerRunning(false);
                setSecondsLeft(30 * 60);
              }}
              className="rounded-full p-1 text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
              title="重置 30 分钟"
            >
              <RotateCcw className="h-3.5 w-3.5" />
            </button>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-12">
          <div className="lg:col-span-5 space-y-3">
            <div className="max-h-72 overflow-y-auto rounded-2xl bg-[var(--apple-bg)] divide-y divide-[var(--apple-border)]">
              {WRITING_PROMPTS.map((p) => {
                const selected = p.id === activePrompt.id;
                const written = countEnglishWords(drafts[p.id] || '');
                return (
                  <button
                    key={p.id}
                    type="button"
                    onClick={() => {
                      setSelectedPromptId(p.id);
                      setSelectedTemplateId(p.genreId);
                    }}
                    className={`w-full text-left px-4 py-3 transition-colors ${
                      selected ? 'bg-[var(--apple-blue-soft)]' : 'hover:bg-[var(--apple-fill)]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`rounded-full px-2 py-0.5 text-[11px] font-semibold ${
                          p.tag === '2026.12 押题'
                            ? 'bg-[var(--status-red-soft)] text-[var(--status-red)]'
                            : 'bg-[var(--apple-card)] text-[var(--apple-blue)]'
                        }`}
                      >
                        {p.tag}
                      </span>
                      {written > 0 && (
                        <span className="text-[11px] font-medium tabular-nums text-[var(--ink-secondary)]">
                          已写 {written} 词
                        </span>
                      )}
                    </div>
                    <div className="mt-1.5 text-sm font-semibold text-[var(--ink-primary)]">
                      {p.title}
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="rounded-2xl bg-[var(--apple-bg)] p-4 space-y-2.5">
              <p className="font-passage text-sm leading-relaxed text-[var(--ink-primary)]">
                {activePrompt.promptEn}
              </p>
              <button
                type="button"
                onClick={() => setShowOutline((v) => !v)}
                className="inline-flex items-center gap-1 text-xs font-semibold text-[var(--apple-blue)]"
              >
                {showOutline ? <EyeOff className="h-3.5 w-3.5" /> : <Eye className="h-3.5 w-3.5" />}
                {showOutline ? '隐藏三段提纲' : '查看三段提纲'}
              </button>
              {showOutline && (
                <ul className="space-y-1 text-xs text-[var(--ink-secondary)] pt-2 border-t border-[var(--apple-border)]">
                  {activePrompt.outlines.map((line) => (
                    <li key={line}>{line}</li>
                  ))}
                </ul>
              )}
            </div>
          </div>

          <div className="lg:col-span-7 flex flex-col space-y-3">
            <div className="flex flex-wrap items-center justify-between gap-2 text-sm">
              <span className="font-semibold text-[var(--ink-primary)]">{activePrompt.title}</span>
              <span className={`font-semibold tabular-nums ${wordStatusClass}`}>
                {wordCount} 词（目标 120–180）
              </span>
            </div>

            <textarea
              ref={textareaRef}
              value={currentDraft}
              lang="en"
              spellCheck={true}
              onChange={(e) =>
                setDrafts((prev) => ({ ...prev, [activePrompt.id]: e.target.value }))
              }
              rows={11}
              placeholder="在此默写你的三段式作文……（已开启四级高频拼写、中式英语语法与标点实时体检）"
              className="w-full rounded-2xl border border-[var(--apple-border)] bg-[var(--apple-bg)] p-4 font-passage text-[16px] leading-8 text-[var(--ink-primary)] focus:border-[var(--apple-blue)] focus:outline-none"
            />

            {/* Real-time CET-4 Grammar & Spelling Checker */}
            {currentDraft.trim().length > 0 && (
              <div className="rounded-2xl bg-[var(--apple-bg)] p-4 space-y-2.5">
                <div className="flex items-center justify-between gap-2 text-xs">
                  {writingIssues.length === 0 ? (
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--status-green)]">
                      <CheckCircle2 className="h-4 w-4" />
                      语法与高频拼写体检通过（未发现常见中式语法硬伤）
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[var(--status-red)]">
                      <AlertCircle className="h-4 w-4" />
                      发现 {writingIssues.length} 处疑似拼写/语法扣分点（考场重点避坑）
                    </span>
                  )}
                </div>

                {writingIssues.length > 0 && (
                  <div className="space-y-2">
                    {writingIssues.map((issue) => (
                      <div
                        key={issue.id}
                        className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between rounded-xl bg-[var(--apple-card)] border border-[var(--apple-border)] px-3.5 py-2.5 text-xs"
                      >
                        <div className="space-y-0.5">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span
                              className={`rounded-full px-2 py-0.5 text-[10px] font-semibold ${
                                issue.severity === 'spelling'
                                  ? 'bg-[var(--status-amber-soft)] text-[var(--status-amber)]'
                                  : issue.severity === 'grammar'
                                    ? 'bg-[var(--status-red-soft)] text-[var(--status-red)]'
                                    : 'bg-[var(--apple-fill)] text-[var(--ink-secondary)]'
                              }`}
                            >
                              {issue.severity === 'spelling'
                                ? '拼写'
                                : issue.severity === 'grammar'
                                  ? '语法'
                                  : '标点'}
                            </span>
                            <code className="rounded bg-[var(--apple-fill)] px-1.5 py-0.5 font-mono text-[11px] text-[var(--status-red)]">
                              {issue.match}
                            </code>
                            {issue.suggestion && (
                              <span className="text-[var(--status-green)] font-semibold">
                                → {issue.suggestion}
                              </span>
                            )}
                          </div>
                          <p className="text-[var(--ink-secondary)]">{issue.message}</p>
                        </div>

                        {issue.canAutoFix && (
                          <button
                            type="button"
                            onClick={() =>
                              setDrafts((prev) => ({
                                ...prev,
                                [activePrompt.id]: applyWritingFix(currentDraft, issue),
                              }))
                            }
                            className="self-start sm:self-center shrink-0 inline-flex items-center gap-1 rounded-full bg-[var(--apple-blue-soft)] px-3 py-1 text-[11px] font-semibold text-[var(--apple-blue)] hover:opacity-90"
                          >
                            <Wrench className="h-3 w-3" />
                            一键修正
                          </button>
                        )}
                      </div>
                    ))}
                  </div>
                )}

                {/* 15-point official band instant grader */}
                <div className="pt-3 border-t border-[var(--apple-border)] space-y-2">
                  <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[var(--ink-primary)]">
                      四级 15 分制实时估分：
                      <span className="ml-1 text-[var(--apple-blue)] tabular-nums">
                        {essayEval.bandScore} / 15 分（折合 {essayEval.reportedScore} / 107）
                      </span>
                    </span>
                    <span className="rounded-full bg-[var(--apple-blue-soft)] px-2.5 py-0.5 font-semibold text-[var(--apple-blue)]">
                      {essayEval.tierLabel}
                    </span>
                  </div>
                  {essayEval.strengths.length > 0 && (
                    <ul className="space-y-0.5 text-xs text-[var(--status-green)]">
                      {essayEval.strengths.map((s) => (
                        <li key={s}>✓ {s}</li>
                      ))}
                    </ul>
                  )}
                  {essayEval.improvements.length > 0 && (
                    <ul className="space-y-0.5 text-xs text-[var(--ink-secondary)]">
                      {essayEval.improvements.map((imp) => (
                        <li key={imp}>• {imp}</li>
                      ))}
                    </ul>
                  )}
                </div>
              </div>
            )}

            <div className="h-1.5 w-full rounded-full bg-[var(--apple-fill)] overflow-hidden">
              <div
                className="h-full rounded-full transition-all"
                style={{
                  width: `${Math.min(100, Math.round((wordCount / 180) * 100))}%`,
                  backgroundColor:
                    wordCount >= 120 && wordCount <= 180
                      ? 'var(--status-green)'
                      : wordCount > 180
                        ? 'var(--status-amber)'
                        : 'var(--apple-blue)',
                }}
              />
            </div>

            <div className="rounded-2xl bg-[var(--apple-bg)] p-4 space-y-2.5">
              <div className="flex items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ink-primary)]">
                  <Sparkles className="h-3.5 w-3.5 text-[var(--status-amber)]" />
                  高分替换词块（点击直接插入）
                </span>
                {currentDraft.length > 0 && (
                  <button
                    type="button"
                    onClick={() =>
                      setDrafts((prev) => ({ ...prev, [activePrompt.id]: '' }))
                    }
                    className="text-xs font-medium text-[var(--status-red)] hover:underline"
                  >
                    清空草稿
                  </button>
                )}
              </div>
              <div className="flex flex-wrap gap-1.5 max-h-32 overflow-y-auto">
                {UPGRADE_PHRASES.map((up) => (
                  <button
                    key={up.advanced}
                    type="button"
                    onClick={() => insertPhrase(up.advanced)}
                    className="rounded-full bg-[var(--apple-card)] border border-[var(--apple-border)] px-3 py-1 text-xs hover:border-[var(--apple-blue)] transition-colors"
                    title={`替换 ${up.basic}`}
                  >
                    <span className="font-medium text-[var(--apple-blue)]">{up.advanced}</span>
                    <span className="ml-1 text-[var(--ink-secondary)]">{up.meaning}</span>
                  </button>
                ))}
              </div>
            </div>
            {/* 15 High-Reuse Functional Phrases Ledger (from 46-set empirical report) */}
            <div className="rounded-2xl bg-[var(--apple-bg)] p-4 space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-[var(--ink-primary)]">
                  <Sparkles className="h-3.5 w-3.5 text-[var(--apple-blue)]" />
                  46 套真题 15 句高复用功能句式账本（点击一键插入写作框）
                </span>
                <div className="inline-flex rounded-lg bg-[var(--apple-fill)] p-0.5 text-[11px]">
                  {(
                    [
                      { id: 'opening', label: '① 开篇 (5)' },
                      { id: 'body', label: '② 论证 (5)' },
                      { id: 'closing', label: '③ 举措与收尾 (5)' },
                    ] as const
                  ).map((st) => (
                    <button
                      key={st.id}
                      type="button"
                      onClick={() => setPhraseStage(st.id)}
                      className={`rounded-md px-2.5 py-1 font-semibold transition-all ${
                        phraseStage === st.id
                          ? 'bg-[var(--apple-card)] text-[var(--apple-blue)] shadow-xs'
                          : 'text-[var(--ink-secondary)]'
                      }`}
                    >
                      {st.label}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-2 max-h-56 overflow-y-auto pr-1">
                {WRITING_FUNCTIONAL_PHRASES_15.filter((p) => p.stage === phraseStage).map((p) => (
                  <div
                    key={p.id}
                    className="rounded-xl bg-[var(--apple-card)] border border-[var(--apple-border)] p-3 space-y-1.5"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <span className="text-[11px] font-semibold text-[var(--apple-blue)]">
                        {p.useCase}
                      </span>
                      <button
                        type="button"
                        onClick={() => insertPhrase(p.en)}
                        className="rounded-full bg-[var(--apple-blue-soft)] hover:bg-[var(--apple-blue)] hover:text-white px-2.5 py-0.5 text-[11px] font-semibold text-[var(--apple-blue)] transition-colors shrink-0"
                      >
                        + 插入写作框
                      </button>
                    </div>
                    <p className="font-passage text-xs leading-relaxed text-[var(--ink-primary)]">
                      <ClickableEnglishText text={p.en} source={`高复用句式:${p.useCase}`} />
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

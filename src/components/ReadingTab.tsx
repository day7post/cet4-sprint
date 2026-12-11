import { useRef, useState } from 'react';
import { BookPlus, CheckCircle2, HelpCircle, RotateCcw, Sparkles } from 'lucide-react';
import {
  BANKED_CLOZE_DRILL,
  CAREFUL_PASSAGES,
  LONG_MATCH_DRILL,
} from '../data/readingData';
import { VOCAB_ITEMS } from '../data/vocabData';
import type { MistakeItem } from '../utils/mistakeStore';
import { normalizeClickedWord } from '../utils/textHelpers';

interface ReadingTabProps {
  onSaveWord: (word: string, meaning: string, source: string) => void;
  onRecordMistakes?: (items: MistakeItem[]) => void;
}

type ReadingMode = 'careful' | 'match' | 'cloze';

const MODE_META: Record<ReadingMode, { label: string; tip: string }> = {
  careful: {
    label: '仔细阅读 · 14.2分/题',
    tip: '最值钱板块（建议 20 分钟做 2 篇）：题文同序，答案 90% 是原文定位句的同义替换。',
  },
  match: {
    label: '长篇匹配 · 7.1分/题',
    tip: '别通读全文（建议 13 分钟）：先划题干里的专有名词/数字/实词，再去段落扫读秒配。',
  },
  cloze: {
    label: '选词填空 · 3.55分/题',
    tip: '分值最低放最后（最多 7 分钟）：先判空缺词性（n./v./adj./adv.），再从同词性候选词秒选。',
  },
};

export function ReadingTab({ onSaveWord, onRecordMistakes }: ReadingTabProps) {
  const [mode, setMode] = useState<ReadingMode>('careful');
  const [tapLookupMode, setTapLookupMode] = useState(false);
  const [lookupBanner, setLookupBanner] = useState<{ word: string; meaning: string } | null>(null);

  // Careful reading
  const [passageIdx, setPassageIdx] = useState(0);
  const [carefulAnswers, setCarefulAnswers] = useState<Record<number, number>>({});
  const [carefulSubmitted, setCarefulSubmitted] = useState(false);
  const [activeEvidenceId, setActiveEvidenceId] = useState<string | null>(null);
  const sentenceRefs = useRef<Record<string, HTMLSpanElement | null>>({});

  // Long match
  const [matchAnswers, setMatchAnswers] = useState<Record<number, string>>({});
  const [matchSubmitted, setMatchSubmitted] = useState(false);

  // Banked cloze
  const [clozeAnswers, setClozeAnswers] = useState<Record<number, string>>({});
  const [clozeSubmitted, setClozeSubmitted] = useState(false);
  const [showPosTags, setShowPosTags] = useState(true);
  const [activeBlankId, setActiveBlankId] = useState<number>(1);

  const activePassage = CAREFUL_PASSAGES[passageIdx];

  const handleWordCapture = (rawToken: string, sourceLabel: string) => {
    const clean = normalizeClickedWord(rawToken);
    if (!clean) return;
    const found = VOCAB_ITEMS.find((v) => v.word.toLowerCase() === clean);
    const meaning = found ? found.meaning : '已收集阅读生词（可在右上角生词本查看）';
    setLookupBanner({ word: clean, meaning });
    onSaveWord(clean, meaning, sourceLabel);
  };

  const handlePassageDoubleClick = (sourceLabel: string) => {
    const selection = window.getSelection()?.toString() || '';
    if (selection) {
      handleWordCapture(selection, sourceLabel);
    }
  };

  const scrollToEvidence = (sentenceId: string) => {
    setActiveEvidenceId(sentenceId);
    const el = sentenceRefs.current[sentenceId];
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
  };

  const renderClickableTokens = (text: string, sourceLabel: string) => {
    if (!tapLookupMode) return text;
    return text.split(/(\s+)/).map((part, idx) => {
      if (/^\s+$/.test(part)) return part;
      return (
        <span
          key={idx}
          onClick={(e) => {
            e.stopPropagation();
            handleWordCapture(part, sourceLabel);
          }}
          className="cursor-pointer rounded px-0.5 hover:bg-[var(--status-amber-soft)]"
        >
          {part}
        </span>
      );
    });
  };

  return (
    <div className="space-y-5">
      {/* Mode Segmented Bar + Word Capture */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="inline-flex rounded-xl bg-[var(--apple-fill)] p-1 text-xs sm:text-[13px]">
          {(['careful', 'match', 'cloze'] as const).map((m) => (
            <button
              key={m}
              type="button"
              onClick={() => setMode(m)}
              className={`rounded-lg px-3.5 py-1.5 font-medium transition-all ${
                mode === m
                  ? 'bg-[var(--apple-card)] text-[var(--ink-primary)] shadow-xs'
                  : 'text-[var(--ink-secondary)]'
              }`}
            >
              {MODE_META[m].label}
            </button>
          ))}
        </div>

        <button
          type="button"
          onClick={() => setTapLookupMode((v) => !v)}
          className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
            tapLookupMode
              ? 'bg-[var(--status-amber-soft)] text-[var(--status-amber)]'
              : 'bg-[var(--apple-fill)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
          }`}
        >
          <BookPlus className="h-3.5 w-3.5" />
          {tapLookupMode ? '单点收词已开启' : '双击收生词（点此切单点）'}
        </button>
      </div>

      {/* Crisp 1-line strategy banner */}
      <div className="rounded-2xl bg-[var(--apple-blue-soft)] px-4 py-3 text-xs sm:text-sm text-[var(--ink-primary)]">
        <span className="font-semibold text-[var(--apple-blue)]">做题策略：</span>
        {MODE_META[mode].tip}
      </div>

      {lookupBanner && (
        <div className="flex items-center justify-between rounded-2xl bg-[var(--status-amber-soft)] px-4 py-2.5 text-xs sm:text-sm">
          <div>
            <strong className="text-[var(--ink-primary)]">{lookupBanner.word}</strong>
            <span className="ml-2 text-[var(--ink-secondary)]">{lookupBanner.meaning}</span>
            <span className="ml-2 font-semibold text-[var(--status-green)]">已存生词本</span>
          </div>
          <button
            type="button"
            onClick={() => setLookupBanner(null)}
            className="text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
          >
            关闭
          </button>
        </div>
      )}

      {/* Mode 1: Careful Reading */}
      {mode === 'careful' && (
        <section className="apple-card rounded-3xl p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap gap-2">
              {CAREFUL_PASSAGES.map((p, idx) => (
                <button
                  key={p.id}
                  type="button"
                  onClick={() => {
                    setPassageIdx(idx);
                    setCarefulAnswers({});
                    setCarefulSubmitted(false);
                    setActiveEvidenceId(null);
                  }}
                  className={`rounded-full px-4 py-1.5 text-xs font-semibold transition-colors ${
                    idx === passageIdx
                      ? 'bg-[var(--apple-blue)] text-white'
                      : 'bg-[var(--apple-fill)] text-[var(--ink-primary)] hover:bg-[var(--apple-fill-hover)]'
                  }`}
                >
                  Passage {idx + 1} · {p.topicTag}
                </button>
              ))}
            </div>
            {carefulSubmitted && (
              <span className="text-sm font-semibold tabular-nums text-[var(--apple-blue)]">
                正确：{activePassage.questions.filter((q) => carefulAnswers[q.id] === q.answerIndex).length} / {activePassage.questions.length}
              </span>
            )}
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            {/* Passage */}
            <div
              onDoubleClick={() => handlePassageDoubleClick(activePassage.title)}
              className="lg:col-span-6 rounded-2xl bg-[var(--apple-bg)] p-5 sm:p-6 space-y-4"
            >
              <h2 className="text-base font-semibold text-[var(--ink-primary)]">
                {activePassage.title}
              </h2>
              <div className="space-y-4 font-passage text-[16px] leading-8 text-[var(--ink-primary)]">
                {activePassage.paragraphs.map((para, pIdx) => (
                  <p key={pIdx}>
                    {para.sentences.map((sent) => {
                      const isEvidence =
                        carefulSubmitted &&
                        (activeEvidenceId === sent.id ||
                          activePassage.questions.some((q) => q.evidenceSentenceId === sent.id));
                      const isFocused = activeEvidenceId === sent.id;
                      return (
                        <span
                          key={sent.id}
                          ref={(el) => {
                            sentenceRefs.current[sent.id] = el;
                          }}
                          className={`mr-1 rounded px-1 transition-colors ${
                            isFocused
                              ? 'bg-amber-300/80 dark:bg-amber-600/50 underline decoration-[var(--status-red)] decoration-2'
                              : isEvidence
                                ? 'bg-[var(--status-amber-soft)]'
                                : ''
                          }`}
                        >
                          {renderClickableTokens(sent.text, activePassage.title)}
                        </span>
                      );
                    })}
                  </p>
                ))}
              </div>
            </div>

            {/* Questions */}
            <div className="lg:col-span-6 space-y-4">
              {activePassage.questions.map((q) => {
                const picked = carefulAnswers[q.id];
                return (
                  <div key={q.id} className="rounded-2xl bg-[var(--apple-bg)] p-4 space-y-2.5">
                    <div className="font-passage text-[15px] font-semibold text-[var(--ink-primary)]">
                      {q.id}. {q.stem}
                    </div>
                    <div className="space-y-2">
                      {q.options.map((opt, idx) => {
                        const letter = String.fromCharCode(65 + idx);
                        const isSelected = picked === idx;
                        const isRight = q.answerIndex === idx;
                        let cls =
                          'bg-[var(--apple-card)] border-[var(--apple-border)] text-[var(--ink-primary)] hover:border-[var(--apple-blue)]';
                        if (carefulSubmitted) {
                          if (isRight) {
                            cls =
                              'bg-[var(--status-green-soft)] border-[var(--status-green)] text-[var(--status-green)] font-medium';
                          } else if (isSelected && !isRight) {
                            cls =
                              'bg-[var(--status-red-soft)] border-[var(--status-red)] text-[var(--status-red)]';
                          }
                        } else if (isSelected) {
                          cls =
                            'bg-[var(--apple-blue-soft)] border-[var(--apple-blue)] text-[var(--apple-blue)] font-medium';
                        }

                        return (
                          <button
                            key={letter}
                            type="button"
                            onClick={() =>
                              !carefulSubmitted &&
                              setCarefulAnswers((prev) => ({ ...prev, [q.id]: idx }))
                            }
                            className={`w-full text-left rounded-xl border px-3.5 py-2 font-passage text-sm transition-colors ${cls}`}
                          >
                            <span className="font-sans font-semibold mr-2">{letter}.</span>
                            {opt}
                          </button>
                        );
                      })}
                    </div>

                    {carefulSubmitted && (
                      <div className="pt-2.5 border-t border-[var(--apple-border)] space-y-1.5 text-xs">
                        <div className="flex items-center justify-between gap-2">
                          <span className="font-semibold text-[var(--status-green)]">
                            正确答案：{String.fromCharCode(65 + q.answerIndex)}
                          </span>
                          <button
                            type="button"
                            onClick={() => scrollToEvidence(q.evidenceSentenceId)}
                            className="rounded-full bg-[var(--status-amber-soft)] px-3 py-1 text-[11px] font-semibold text-[var(--status-amber)]"
                          >
                            定位原文证据句
                          </button>
                        </div>
                        <p className="text-[var(--ink-secondary)] leading-relaxed">{q.explanation}</p>
                      </div>
                    )}
                  </div>
                );
              })}

              <div>
                {!carefulSubmitted ? (
                  <button
                    type="button"
                    onClick={() => {
                      setCarefulSubmitted(true);
                      setActiveEvidenceId(activePassage.questions[0].evidenceSentenceId);
                      if (onRecordMistakes) {
                        const wrong: MistakeItem[] = activePassage.questions
                          .filter((q) => carefulAnswers[q.id] !== q.answerIndex)
                          .map((q) => ({
                            id: `reading-${activePassage.id}-${q.id}`,
                            source: 'reading',
                            title: activePassage.topicTag,
                            questionText: `${q.id}. ${q.stem}`,
                            yourAnswer:
                              carefulAnswers[q.id] !== undefined
                                ? `${String.fromCharCode(65 + carefulAnswers[q.id])}. ${q.options[carefulAnswers[q.id]]}`
                                : '未作答',
                            correctAnswer: `${String.fromCharCode(65 + q.answerIndex)}. ${q.options[q.answerIndex]}`,
                            explanation: q.explanation,
                            addedAt: Date.now(),
                            resolved: false,
                          }));
                        if (wrong.length > 0) onRecordMistakes(wrong);
                      }
                    }}
                    className="rounded-full bg-[var(--apple-blue)] hover:bg-[var(--apple-blue-hover)] px-5 py-2.5 text-xs font-semibold text-white transition-colors"
                  >
                    提交并高亮全部定位句
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setCarefulAnswers({});
                      setCarefulSubmitted(false);
                      setActiveEvidenceId(null);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--apple-fill)] hover:bg-[var(--apple-fill-hover)] px-4 py-2.5 text-xs font-semibold"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    重做本篇
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Mode 2: Long Match */}
      {mode === 'match' && (
        <section className="apple-card rounded-3xl p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <h2 className="text-base font-semibold text-[var(--ink-primary)]">
              {LONG_MATCH_DRILL.title}
            </h2>
            {matchSubmitted && (
              <span className="text-sm font-semibold tabular-nums text-[var(--apple-blue)]">
                正确：{LONG_MATCH_DRILL.statements.filter((s) => matchAnswers[s.id] === s.answerLabel).length} / {LONG_MATCH_DRILL.statements.length}
              </span>
            )}
          </div>

          <div className="grid gap-6 lg:grid-cols-12">
            <div
              onDoubleClick={() => handlePassageDoubleClick(LONG_MATCH_DRILL.title)}
              className="lg:col-span-6 space-y-4 rounded-2xl bg-[var(--apple-bg)] p-5"
            >
              {LONG_MATCH_DRILL.paragraphs.map((para) => (
                <div
                  key={para.label}
                  className="font-passage text-[15px] leading-7 text-[var(--ink-primary)]"
                >
                  <span className="mr-2 inline-flex h-6 w-6 items-center justify-center rounded-full bg-[var(--apple-blue)] font-sans text-xs font-semibold text-white">
                    {para.label}
                  </span>
                  {renderClickableTokens(para.text, LONG_MATCH_DRILL.title)}
                </div>
              ))}
            </div>

            <div className="lg:col-span-6 space-y-3.5">
              {LONG_MATCH_DRILL.statements.map((st) => {
                const picked = matchAnswers[st.id] || '';
                const right = st.answerLabel === picked;
                return (
                  <div key={st.id} className="rounded-2xl bg-[var(--apple-bg)] p-4 space-y-2.5">
                    <p className="font-passage text-sm leading-relaxed text-[var(--ink-primary)]">
                      <span className="font-sans font-semibold mr-1.5">{st.id}.</span>
                      {st.statement}
                    </p>
                    <div className="flex flex-wrap items-center justify-between gap-2">
                      <div className="flex flex-wrap gap-1.5">
                        {st.keywords.map((k) => (
                          <span
                            key={k}
                            className="rounded-full bg-[var(--status-amber-soft)] px-2.5 py-0.5 text-[11px] font-medium text-[var(--status-amber)]"
                          >
                            {k}
                          </span>
                        ))}
                      </div>
                      <select
                        disabled={matchSubmitted}
                        value={picked}
                        onChange={(e) =>
                          setMatchAnswers((prev) => ({ ...prev, [st.id]: e.target.value }))
                        }
                        className="rounded-full border border-[var(--apple-border)] bg-[var(--apple-card)] px-3 py-1.5 text-xs font-semibold text-[var(--ink-primary)]"
                      >
                        <option value="">选择段落</option>
                        {LONG_MATCH_DRILL.paragraphs.map((p) => (
                          <option key={p.label} value={p.label}>
                            {p.label} 段
                          </option>
                        ))}
                      </select>
                    </div>
                    {matchSubmitted && (
                      <div
                        className={`text-xs pt-2 border-t border-[var(--apple-border)] ${
                          right ? 'text-[var(--status-green)]' : 'text-[var(--status-red)]'
                        }`}
                      >
                        <strong>{right ? '✓ 正确' : `✗ 应选 ${st.answerLabel} 段`}：</strong>
                        <span className="text-[var(--ink-secondary)]">{st.explanation}</span>
                      </div>
                    )}
                  </div>
                );
              })}

              <div>
                {!matchSubmitted ? (
                  <button
                    type="button"
                    onClick={() => setMatchSubmitted(true)}
                    className="rounded-full bg-[var(--apple-blue)] hover:bg-[var(--apple-blue-hover)] px-5 py-2.5 text-xs font-semibold text-white"
                  >
                    核对匹配结果
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      setMatchAnswers({});
                      setMatchSubmitted(false);
                    }}
                    className="inline-flex items-center gap-1.5 rounded-full bg-[var(--apple-fill)] px-4 py-2.5 text-xs font-semibold"
                  >
                    <RotateCcw className="h-3.5 w-3.5" />
                    重做匹配
                  </button>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      {/* Mode 3: Banked Cloze */}
      {mode === 'cloze' && (
        <section className="apple-card rounded-3xl p-6 space-y-5">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <h2 className="text-base font-semibold text-[var(--ink-primary)]">
                {BANKED_CLOZE_DRILL.title}
              </h2>
              <p className="text-xs text-[var(--ink-secondary)]">
                当前选中第 {activeBlankId} 空，点击下方词库单词自动填入。
              </p>
            </div>
            <button
              type="button"
              onClick={() => setShowPosTags((v) => !v)}
              className="inline-flex items-center gap-1.5 rounded-full bg-[var(--apple-fill)] px-3.5 py-1.5 text-xs font-semibold text-[var(--apple-blue)]"
            >
              <HelpCircle className="h-3.5 w-3.5" />
              {showPosTags ? '隐藏词性提示' : '显示词性提示'}
            </button>
          </div>

          <div className="rounded-2xl bg-[var(--apple-bg)] p-5 font-passage text-[16px] leading-9 text-[var(--ink-primary)]">
            {BANKED_CLOZE_DRILL.segments.map((seg, idx) => {
              if (seg.type === 'text') return <span key={idx}>{seg.text}</span>;
              const blankMeta = BANKED_CLOZE_DRILL.blanks.find((b) => b.id === seg.blankId)!;
              const pickedLetter = clozeAnswers[seg.blankId];
              const pickedWord = BANKED_CLOZE_DRILL.wordBank.find((w) => w.letter === pickedLetter);
              const isCorrect = pickedLetter === blankMeta.answerLetter;
              return (
                <button
                  key={idx}
                  type="button"
                  onClick={() => setActiveBlankId(seg.blankId)}
                  className={`mx-1 inline-flex items-center gap-1 rounded-lg px-2.5 py-0.5 font-sans text-xs font-semibold align-baseline transition-colors ${
                    clozeSubmitted
                      ? isCorrect
                        ? 'bg-[var(--status-green-soft)] text-[var(--status-green)]'
                        : 'bg-[var(--status-red-soft)] text-[var(--status-red)]'
                      : activeBlankId === seg.blankId
                        ? 'bg-[var(--apple-blue)] text-white'
                        : 'bg-[var(--apple-card)] border border-[var(--apple-border)] text-[var(--apple-blue)]'
                  }`}
                >
                  <span>({seg.blankId})</span>
                  <span>
                    {pickedWord
                      ? `${pickedWord.letter}.${pickedWord.word}`
                      : showPosTags
                        ? blankMeta.expectedPos
                        : '___'}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-5 gap-2">
            {BANKED_CLOZE_DRILL.wordBank.map((w) => {
              const usedInBlank = Object.entries(clozeAnswers).find(
                ([, val]) => val === w.letter
              )?.[0];
              return (
                <button
                  key={w.letter}
                  type="button"
                  disabled={clozeSubmitted}
                  onClick={() => {
                    setClozeAnswers((prev) => ({ ...prev, [activeBlankId]: w.letter }));
                    if (activeBlankId < 10) setActiveBlankId(activeBlankId + 1);
                  }}
                  className={`rounded-xl border px-3 py-2 text-left text-xs transition-colors ${
                    usedInBlank
                      ? 'border-[var(--apple-blue)] bg-[var(--apple-blue-soft)] text-[var(--apple-blue)]'
                      : 'border-[var(--apple-border)] bg-[var(--apple-bg)] text-[var(--ink-primary)] hover:border-[var(--apple-blue)]'
                  }`}
                >
                  <div className="flex items-center justify-between gap-1">
                    <span className="font-semibold">
                      {w.letter}. {w.word}
                    </span>
                    {showPosTags && (
                      <span className="text-[10px] text-[var(--ink-secondary)]">{w.pos}</span>
                    )}
                  </div>
                  {clozeSubmitted && (
                    <div className="mt-0.5 text-[11px] text-[var(--ink-secondary)]">{w.zh}</div>
                  )}
                </button>
              );
            })}
          </div>

          <div>
            {!clozeSubmitted ? (
              <button
                type="button"
                onClick={() => setClozeSubmitted(true)}
                className="inline-flex items-center gap-1.5 rounded-full bg-[var(--apple-blue)] hover:bg-[var(--apple-blue-hover)] px-5 py-2.5 text-xs font-semibold text-white"
              >
                <Sparkles className="h-3.5 w-3.5" />
                交卷看词性解析
              </button>
            ) : (
              <div className="flex items-center gap-3">
                <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-[var(--status-green)]">
                  <CheckCircle2 className="h-4 w-4" />
                  得分：
                  {BANKED_CLOZE_DRILL.blanks.filter((b) => clozeAnswers[b.id] === b.answerLetter).length} / 10
                </span>
                <button
                  type="button"
                  onClick={() => {
                    setClozeAnswers({});
                    setClozeSubmitted(false);
                    setActiveBlankId(1);
                  }}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--apple-fill)] px-4 py-2 text-xs font-semibold"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  重做选词
                </button>
              </div>
            )}
          </div>

          {clozeSubmitted && (
            <div className="grid gap-2.5 sm:grid-cols-2">
              {BANKED_CLOZE_DRILL.blanks.map((b) => {
                const ansWord = BANKED_CLOZE_DRILL.wordBank.find((w) => w.letter === b.answerLetter);
                return (
                  <div key={b.id} className="rounded-2xl bg-[var(--apple-bg)] p-3.5 text-xs">
                    <span className="font-semibold text-[var(--apple-blue)]">
                      第 {b.id} 空（{b.expectedPos}）→ {b.answerLetter}. {ansWord?.word}：
                    </span>
                    <span className="text-[var(--ink-secondary)]">{b.explanation}</span>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      )}
    </div>
  );
}

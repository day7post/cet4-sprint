import { useEffect, useState } from 'react';
import { ArrowRight, ChevronDown, ChevronUp, Plus, Star } from 'lucide-react';
import {
  CAREFUL_QUESTION_TYPES,
  EMPIRICAL_KPIS,
  READING_DOMAIN_STATS,
} from '../data/empiricalReportData';
import {
  OBJECTIVE_HOTSPOTS,
  PAST_TOPIC_RECORDS,
  TRANSLATION_PREDICTIONS,
  WRITING_GENRE_STATS,
  WRITING_PREDICTIONS,
} from '../data/forecastData';
import { ClickableEnglishText } from './ClickableEnglishText';

interface ForecastTabProps {
  externalView?: { view: 'writing' | 'translation' | 'trends'; nonce: number } | null;
  onJumpToWriting: (templateId: string, promptId: string) => void;
  onJumpToTranslation: (drillId?: string) => void;
  onSaveWord: (word: string, meaning: string, source: string) => void;
}

type ForecastView = 'writing' | 'translation' | 'trends';

export function ForecastTab({
  externalView,
  onJumpToWriting,
  onJumpToTranslation,
  onSaveWord,
}: ForecastTabProps) {
  const [view, setView] = useState<ForecastView>('writing');

  useEffect(() => {
    if (externalView?.view) {
      setView(externalView.view);
    }
  }, [externalView?.nonce, externalView?.view]);
  const [showPastTable, setShowPastTable] = useState(false);
  const [expandedTransId, setExpandedTransId] = useState<string | null>('tp-digital-life');

  return (
    <div className="space-y-7">
      {/* Page Title & Segmented Control */}
      <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between pt-2">
        <div className="space-y-1.5">
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--ink-primary)]">
            2026.12 考前押题预测
          </h1>
          <p className="text-sm text-[var(--ink-secondary)]">
            基于近 4 届（12 套）四级真题轮动规律整理。先看懂高概率场景，点按钮可直接带题开练。
          </p>
        </div>

        <div className="inline-flex rounded-xl bg-[var(--apple-fill)] p-1 shrink-0 self-start sm:self-auto">
          {(
            [
              { id: 'writing', label: '写作押题 (5)' },
              { id: 'translation', label: '翻译押题 (6)' },
              { id: 'trends', label: '规律与听读热点' },
            ] as const
          ).map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => setView(item.id)}
              className={`rounded-lg px-3.5 py-1.5 text-xs sm:text-[13px] font-medium transition-all ${
                view === item.id
                  ? 'bg-[var(--apple-card)] text-[var(--ink-primary)] shadow-xs'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </section>

      {/* View 1: Writing Top 5 */}
      {view === 'writing' && (
        <section id="forecast-writing-top" className="grid gap-5 md:grid-cols-2 scroll-mt-24">
          {WRITING_PREDICTIONS.map((item) => (
            <article
              key={item.id}
              className="apple-card flex flex-col justify-between rounded-3xl p-6 space-y-5"
            >
              <div className="space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      item.rank <= 2
                        ? 'bg-[var(--status-red-soft)] text-[var(--status-red)]'
                        : 'bg-[var(--apple-blue-soft)] text-[var(--apple-blue)]'
                    }`}
                  >
                    {item.rank === 1
                      ? 'Top 1 最高危必背'
                      : item.rank === 2
                        ? 'Top 2 高危必背'
                        : `Top ${item.rank}`}{' '}
                    · {item.genre}
                  </span>
                  <span className="inline-flex items-center gap-0.5 text-[var(--status-amber)]">
                    {Array.from({ length: item.stars }).map((_, idx) => (
                      <Star key={idx} className="h-3.5 w-3.5 fill-current" />
                    ))}
                  </span>
                </div>

                <h2 className="text-lg font-semibold text-[var(--ink-primary)] leading-snug">
                  {item.title}
                </h2>
                <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                  {item.rationale}
                </p>

                <div className="rounded-2xl bg-[var(--apple-bg)] p-4 border border-[var(--apple-border)]">
                  <div className="text-xs font-semibold text-[var(--apple-blue)] mb-1.5">
                    开头万能钩子句（直接背 · 考场通用，点词查近义词与发音）
                  </div>
                  <p className="font-passage text-[15px] leading-relaxed text-[var(--ink-primary)]">
                    <ClickableEnglishText
                      text={item.openingHook}
                      source={`写作押题#${item.rank}`}
                    />
                  </p>
                </div>

                <div className="flex flex-wrap gap-2 pt-1">
                  {item.keyPhrases.map((kp) => (
                    <button
                      key={kp.en}
                      type="button"
                      onClick={() => onSaveWord(kp.en, kp.zh, `写作押题#${item.rank}`)}
                      title="点击收藏到生词本"
                      className="inline-flex items-center gap-1.5 rounded-full bg-[var(--apple-fill)] hover:bg-[var(--apple-fill-hover)] px-3 py-1 text-left text-xs text-[var(--ink-primary)] transition-colors"
                    >
                      <span className="font-medium">{kp.en}</span>
                      <span className="text-[var(--ink-secondary)]">{kp.zh}</span>
                      <Plus className="h-3 w-3 shrink-0 text-[var(--apple-blue)]" />
                    </button>
                  ))}
                </div>
              </div>

              <div className="pt-4 border-t border-[var(--apple-border)] flex justify-end">
                <button
                  type="button"
                  onClick={() => onJumpToWriting(item.linkedTemplateId, item.linkedPromptId)}
                  className="inline-flex items-center gap-1.5 rounded-full bg-[var(--apple-blue)] hover:bg-[var(--apple-blue-hover)] px-5 py-2.5 text-xs font-semibold text-white transition-colors"
                >
                  带这题去套模板默写
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </article>
          ))}
        </section>
      )}

      {/* View 2: Translation Top 6 */}
      {view === 'translation' && (
        <section id="forecast-translation-top" className="grid gap-5 md:grid-cols-2 scroll-mt-24">
          {TRANSLATION_PREDICTIONS.map((tp) => {
            const expanded = expandedTransId === tp.id;
            return (
              <article
                key={tp.id}
                className="apple-card flex flex-col justify-between rounded-3xl p-6 space-y-4"
              >
                <div className="space-y-3">
                  <div className="flex items-center justify-between gap-2">
                    <span className="rounded-full bg-[var(--apple-fill)] px-3 py-1 text-xs font-semibold text-[var(--ink-primary)]">
                      #{tp.rank} {tp.category}
                    </span>
                    <span className="text-xs text-[var(--status-amber)]">
                      {'★'.repeat(tp.stars)}
                    </span>
                  </div>

                  <h2 className="text-lg font-semibold text-[var(--ink-primary)]">{tp.title}</h2>
                  <p className="text-sm leading-relaxed text-[var(--ink-secondary)]">
                    {tp.rationale}
                  </p>

                  <div className="flex flex-wrap gap-2">
                    {tp.keywords.map((kw) => (
                      <button
                        key={kw.en}
                        type="button"
                        onClick={() => onSaveWord(kw.en, kw.zh, `翻译押题#${tp.rank}`)}
                        className="inline-flex items-center gap-1 rounded-full bg-[var(--apple-fill)] hover:bg-[var(--apple-fill-hover)] px-3 py-1 text-xs transition-colors"
                      >
                        <span className="text-[var(--ink-secondary)]">{kw.zh}</span>
                        <span className="font-medium text-[var(--ink-primary)]">{kw.en}</span>
                        <Plus className="h-3 w-3 text-[var(--apple-blue)]" />
                      </button>
                    ))}
                  </div>

                  {expanded && (
                    <div className="rounded-2xl bg-[var(--apple-bg)] p-4 space-y-2">
                      <p className="text-sm font-medium text-[var(--ink-primary)]">
                        {tp.sampleSentence.zh}
                      </p>
                      <p className="font-passage text-[15px] leading-relaxed text-[var(--apple-blue)]">
                        <ClickableEnglishText
                          text={tp.sampleSentence.en}
                          source={`翻译押题#${tp.rank}`}
                        />
                      </p>
                    </div>
                  )}
                </div>

                <div className="pt-4 border-t border-[var(--apple-border)] flex items-center justify-between">
                  <button
                    type="button"
                    onClick={() => setExpandedTransId(expanded ? null : tp.id)}
                    className="text-xs font-medium text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]"
                  >
                    {expanded ? '收起高分例句' : '查看高分例句'}
                  </button>

                  {tp.linkedDrillId && (
                    <button
                      type="button"
                      onClick={() => onJumpToTranslation(tp.linkedDrillId)}
                      className="inline-flex items-center gap-1 rounded-full bg-[var(--apple-blue-soft)] px-4 py-2 text-xs font-semibold text-[var(--apple-blue)] hover:opacity-90"
                    >
                      去逐句自测
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  )}
                </div>
              </article>
            );
          })}
        </section>
      )}

      {/* View 3: Past Trends & Objective Hotspots */}
      {view === 'trends' && (
        <div className="space-y-6">
          {/* 7-Year 16-Exam 46-Set Empirical KPI Banner */}
          <section className="apple-card rounded-3xl p-6 space-y-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div>
                <h2 className="text-lg font-semibold text-[var(--ink-primary)]">
                  七年十六考 · 46 套真题实证全景解码（2020.07–2026.06）
                </h2>
                <p className="text-xs text-[var(--ink-secondary)] mt-0.5">
                  基于 0609x/CET46-Resources 全量去重校验：160 篇独立阅读 / 405 题、46 篇写作、46 篇翻译
                </p>
              </div>
              <span className="rounded-full bg-[var(--apple-blue-soft)] px-3 py-1 text-xs font-semibold text-[var(--apple-blue)]">
                实证计量统计
              </span>
            </div>

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
              {EMPIRICAL_KPIS.map((kpi) => {
                const accent =
                  kpi.tone === 'amber'
                    ? 'text-[var(--status-amber)]'
                    : kpi.tone === 'green'
                      ? 'text-[var(--status-green)]'
                      : kpi.tone === 'red'
                        ? 'text-[var(--status-red)]'
                        : 'text-[var(--apple-blue)]';
                return (
                  <div
                    key={kpi.label}
                    className="rounded-2xl bg-[var(--apple-bg)] p-4 space-y-1 border border-[var(--apple-border)]"
                  >
                    <div className={`text-2xl font-bold tabular-nums tracking-tight ${accent}`}>
                      {kpi.value}
                    </div>
                    <div className="text-xs font-semibold text-[var(--ink-primary)]">{kpi.label}</div>
                    <div className="text-[11px] text-[var(--ink-secondary)] leading-snug">{kpi.sub}</div>
                  </div>
                );
              })}
            </div>

            {/* Reading 7-domain distribution + Careful Reading 405 Qs breakdown */}
            <div className="grid gap-5 lg:grid-cols-12 pt-2">
              <div className="lg:col-span-7 rounded-2xl bg-[var(--apple-bg)] p-5 space-y-3">
                <h3 className="text-sm font-semibold text-[var(--ink-primary)]">
                  160 篇独立阅读七大题材占比（前三大占 58.8%）
                </h3>
                <div className="space-y-2.5">
                  {READING_DOMAIN_STATS.map((row, idx) => (
                    <div key={row.domain} className="space-y-1">
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-medium text-[var(--ink-primary)]">{row.domain}</span>
                        <span className="tabular-nums font-semibold text-[var(--ink-secondary)]">
                          {row.count} 篇 ({row.share}%)
                        </span>
                      </div>
                      <div className="h-1.5 w-full rounded-full bg-[var(--apple-fill)] overflow-hidden">
                        <div
                          className="h-full rounded-full"
                          style={{
                            width: `${row.share * 4}%`,
                            backgroundColor:
                              idx < 3 ? 'var(--status-amber)' : 'var(--apple-blue)',
                          }}
                        />
                      </div>
                      <p className="text-[11px] text-[var(--ink-tertiary)]">{row.examples}</p>
                    </div>
                  ))}
                </div>
              </div>

              <div className="lg:col-span-5 rounded-2xl bg-[var(--apple-bg)] p-5 space-y-3">
                <h3 className="text-sm font-semibold text-[var(--ink-primary)]">
                  仔细阅读 405 题设问分布（86.9% 考细节因果）
                </h3>
                <div className="space-y-2.5">
                  {CAREFUL_QUESTION_TYPES.map((q, idx) => (
                    <div
                      key={q.type}
                      className="rounded-xl bg-[var(--apple-card)] p-3 border border-[var(--apple-border)] space-y-1"
                    >
                      <div className="flex items-center justify-between text-xs">
                        <span className="font-semibold text-[var(--ink-primary)]">{q.type}</span>
                        <span
                          className={`tabular-nums font-bold ${
                            idx === 0 ? 'text-[var(--status-amber)]' : 'text-[var(--ink-secondary)]'
                          }`}
                        >
                          {q.share}% ({q.count}题)
                        </span>
                      </div>
                      <p className="text-[11px] text-[var(--ink-secondary)] leading-relaxed">
                        {q.tip}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </section>

          <div className="grid gap-5 lg:grid-cols-12">
            <section className="lg:col-span-7 apple-card rounded-3xl p-6 space-y-4">
              <h2 className="text-lg font-semibold text-[var(--ink-primary)]">
                近 12 套写作体裁分布（2024.12 – 2026.06）
              </h2>
              <div className="space-y-3.5">
                {WRITING_GENRE_STATS.map((row) => (
                  <div key={row.genre} className="space-y-1.5">
                    <div className="flex items-center justify-between text-sm">
                      <span className="font-medium text-[var(--ink-primary)]">{row.genre}</span>
                      <span className="tabular-nums font-semibold text-[var(--apple-blue)]">
                        {row.share}%
                      </span>
                    </div>
                    <div className="h-2 w-full rounded-full bg-[var(--apple-fill)] overflow-hidden">
                      <div
                        className="h-full rounded-full bg-[var(--apple-blue)]"
                        style={{ width: `${row.share}%` }}
                      />
                    </div>
                    <p className="text-xs text-[var(--ink-secondary)]">{row.note}</p>
                  </div>
                ))}
              </div>
            </section>

            <section className="lg:col-span-5 apple-card rounded-3xl p-6 flex flex-col justify-between space-y-4">
              <div className="space-y-3">
                <h2 className="text-lg font-semibold text-[var(--ink-primary)]">
                  为什么押这些话题？
                </h2>
                <ul className="space-y-2.5 text-sm leading-relaxed text-[var(--ink-secondary)]">
                  <li>
                    <strong className="text-[var(--ink-primary)]">写作高度稳定：</strong>近 4 次考试 75% 以上考「提案建议」和「论坛/调查观点」，场景全围绕校园生活与科技赋能。
                  </li>
                  <li>
                    <strong className="text-[var(--ink-primary)]">翻译明显轮动：</strong>2026.06 四级 3 套罕见全考传统礼仪，本期极易回摆向数字出行、新能源汽车与文旅融合。
                  </li>
                </ul>
              </div>

              <button
                type="button"
                onClick={() => setShowPastTable((v) => !v)}
                className="inline-flex items-center justify-center gap-1.5 rounded-full bg-[var(--apple-fill)] hover:bg-[var(--apple-fill-hover)] px-4 py-2.5 text-xs font-semibold text-[var(--ink-primary)] transition-colors"
              >
                {showPastTable ? '收起近 12 套真题明细' : '展开查看 2024.12–2026.06 真实考题明细'}
                {showPastTable ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
              </button>
            </section>
          </div>

          {showPastTable && (
            <section className="apple-card rounded-3xl overflow-hidden">
              <div className="overflow-x-auto">
                <table className="w-full text-left text-sm">
                  <thead className="bg-[var(--apple-bg)] text-xs text-[var(--ink-secondary)]">
                    <tr>
                      <th className="px-5 py-3 font-semibold">考次</th>
                      <th className="px-5 py-3 font-semibold">套号</th>
                      <th className="px-5 py-3 font-semibold">写作真题主题</th>
                      <th className="px-5 py-3 font-semibold">体裁</th>
                      <th className="px-5 py-3 font-semibold">翻译主题</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-[var(--apple-border)]">
                    {PAST_TOPIC_RECORDS.map((rec) => (
                      <tr key={`${rec.session}-${rec.setLabel}`}>
                        <td className="px-5 py-3 font-semibold tabular-nums">{rec.session}</td>
                        <td className="px-5 py-3 text-[var(--ink-secondary)]">{rec.setLabel}</td>
                        <td className="px-5 py-3 text-[var(--ink-primary)]">{rec.writingTopic}</td>
                        <td className="px-5 py-3">
                          <span className="rounded-full bg-[var(--apple-blue-soft)] px-2.5 py-0.5 text-xs font-medium text-[var(--apple-blue)]">
                            {rec.writingGenre}
                          </span>
                        </td>
                        <td className="px-5 py-3 text-[var(--ink-secondary)]">
                          {rec.translationTopic}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </section>
          )}

          {/* Listening & Reading Hotspots */}
          <section className="space-y-4">
            <div>
              <h2 className="text-lg font-semibold text-[var(--ink-primary)]">
                听力 &amp; 阅读高频话题触发词
              </h2>
              <p className="text-sm text-[var(--ink-secondary)]">
                点击任意英文词块可直接收藏到右上角生词本。
              </p>
            </div>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {OBJECTIVE_HOTSPOTS.map((spot) => (
                <div key={spot.id} className="apple-card rounded-2xl p-5 space-y-3">
                  <div className="flex items-center justify-between gap-2 text-xs">
                    <span className="font-semibold text-[var(--apple-blue)]">
                      {spot.sections.join(' · ')}
                    </span>
                    <span className="rounded-full bg-[var(--apple-fill)] px-2.5 py-0.5 text-[var(--ink-secondary)]">
                      {spot.shareLabel}
                    </span>
                  </div>
                  <h3 className="text-base font-semibold text-[var(--ink-primary)]">
                    {spot.theme}
                  </h3>
                  <ul className="space-y-1 text-xs leading-relaxed text-[var(--ink-secondary)]">
                    {spot.questionAngles.map((angle) => (
                      <li key={angle}>• {angle}</li>
                    ))}
                  </ul>
                  <div className="flex flex-wrap gap-1.5 pt-1">
                    {spot.triggerWords.map((tw) => (
                      <button
                        key={tw.en}
                        type="button"
                        onClick={() => onSaveWord(tw.en, tw.zh, `话题雷达:${spot.theme}`)}
                        className="rounded-full bg-[var(--apple-fill)] hover:bg-[var(--apple-fill-hover)] px-2.5 py-1 text-xs text-[var(--ink-primary)] transition-colors"
                      >
                        {tw.en}{' '}
                        <span className="text-[var(--ink-secondary)]">{tw.zh}</span>
                      </button>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>
        </div>
      )}
    </div>
  );
}

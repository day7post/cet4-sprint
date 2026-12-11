import { useMemo, useState } from 'react';
import {
  ArrowRight,
  Award,
  BookOpen,
  ChevronDown,
  ChevronUp,
  ExternalLink,
  FileText,
  Globe,
  Search,
  Sparkles,
} from 'lucide-react';
import {
  AUTHORITATIVE_LITERATURE,
  BAND_8_TO_11_UPGRADES,
  CET4_RESOURCE_ROWS,
  CET6_QUICK_LINKS,
  CURATED_EXTERNAL_GUIDES,
  OFFICIAL_RUBRIC_BANDS,
  type LiteratureCategoryId,
  type OfficialRubricBand,
} from '../data/resourcesData';

type ReferencePanelTab = 'rubric' | 'literature';
type RubricSubject = 'writing' | 'translation';

function getTierStyles(tier: OfficialRubricBand['tier']) {
  switch (tier) {
    case 'excellent':
      return {
        badge: 'bg-[var(--status-green-soft)] text-[var(--status-green)]',
        ring: 'border-[var(--status-green)]/30',
        dot: 'bg-[var(--status-green)]',
      };
    case 'high':
      return {
        badge: 'bg-[var(--apple-blue-soft)] text-[var(--apple-blue)]',
        ring: 'border-[var(--apple-blue)]/35',
        dot: 'bg-[var(--apple-blue)]',
      };
    case 'pass':
      return {
        badge: 'bg-[var(--status-amber-soft)] text-[var(--status-amber)]',
        ring: 'border-[var(--status-amber)]/30',
        dot: 'bg-[var(--status-amber)]',
      };
    case 'risk':
      return {
        badge: 'bg-[var(--status-red-soft)] text-[var(--status-red)]',
        ring: 'border-[var(--status-red)]/25',
        dot: 'bg-[var(--status-red)]',
      };
    case 'fail':
      return {
        badge: 'bg-[var(--apple-fill)] text-[var(--ink-secondary)]',
        ring: 'border-[var(--apple-border)]',
        dot: 'bg-[var(--ink-tertiary)]',
      };
  }
}

function getCategoryIcon(id: LiteratureCategoryId) {
  switch (id) {
    case 'official':
      return <Award className="h-4 w-4 text-[var(--apple-blue)]" />;
    case 'papers':
      return <FileText className="h-4 w-4 text-[var(--status-green)]" />;
    case 'corpus':
      return <Globe className="h-4 w-4 text-[var(--status-amber)]" />;
  }
}

export function ResourcesTab() {
  const [query, setQuery] = useState('');
  const [onlyAudio, setOnlyAudio] = useState(false);
  const [showCet6, setShowCet6] = useState(false);

  const [showAuthorityPanel, setShowAuthorityPanel] = useState(true);
  const [activePanelTab, setActivePanelTab] = useState<ReferencePanelTab>('rubric');
  const [rubricSubject, setRubricSubject] = useState<RubricSubject>('writing');
  const [selectedBand, setSelectedBand] = useState<number>(11);
  const [litCategory, setLitCategory] = useState<'all' | LiteratureCategoryId>('all');

  const filteredRows = useMemo(() => {
    const trimmed = query.trim().toLowerCase();
    return CET4_RESOURCE_ROWS.filter((row) => {
      if (onlyAudio && row.audioCount === 0) return false;
      if (
        trimmed &&
        !row.session.toLowerCase().includes(trimmed) &&
        !(row.highlight || '').toLowerCase().includes(trimmed)
      ) {
        return false;
      }
      return true;
    });
  }, [query, onlyAudio]);

  const visibleLiteratureGroups = useMemo(() => {
    if (litCategory === 'all') return AUTHORITATIVE_LITERATURE;
    return AUTHORITATIVE_LITERATURE.filter((g) => g.id === litCategory);
  }, [litCategory]);

  const activeRubricBand = useMemo(
    () => OFFICIAL_RUBRIC_BANDS.find((b) => b.band === selectedBand) ?? OFFICIAL_RUBRIC_BANDS[1],
    [selectedBand]
  );

  return (
    <div className="space-y-6">
      {/* Official Rubric & Authoritative Literature Panel */}
      <section className="apple-card rounded-3xl p-6 space-y-5">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="space-y-1">
            <div className="flex items-center gap-2">
              <span className="inline-flex items-center gap-1 rounded-full bg-[var(--apple-blue-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--apple-blue)]">
                <BookOpen className="h-3 w-3" />
                官方大纲与权威参考
              </span>
              <span className="text-[11px] font-medium text-[var(--ink-tertiary)]">
                NEEA 阅卷标准 · 精选免费资料库
              </span>
            </div>
            <h2 className="text-lg font-semibold tracking-tight text-[var(--ink-primary)]">
              官方评分细则 &amp; 权威参考库
            </h2>
            <p className="text-xs leading-relaxed text-[var(--ink-secondary)]">
              先看懂阅卷老师怎么给 8 分与 11 分划线，再用官方考纲与高口碑免费语料库精准提分。
            </p>
          </div>

          <div className="flex items-center gap-2">
            {showAuthorityPanel && (
              <div
                role="tablist"
                aria-label="官方评分细则与权威参考库切换"
                className="inline-flex rounded-full bg-[var(--apple-fill)] p-1"
              >
                <button
                  type="button"
                  role="tab"
                  aria-selected={activePanelTab === 'rubric'}
                  onClick={() => setActivePanelTab('rubric')}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    activePanelTab === 'rubric'
                      ? 'bg-[var(--apple-card)] text-[var(--ink-primary)] shadow-sm'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  写作/翻译 5 档标准
                </button>
                <button
                  type="button"
                  role="tab"
                  aria-selected={activePanelTab === 'literature'}
                  onClick={() => setActivePanelTab('literature')}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-all ${
                    activePanelTab === 'literature'
                      ? 'bg-[var(--apple-card)] text-[var(--ink-primary)] shadow-sm'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  权威文献与资料库
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={() => setShowAuthorityPanel((v) => !v)}
              aria-label={showAuthorityPanel ? '收起官方评分细则与权威参考库' : '展开官方评分细则与权威参考库'}
              className="inline-flex h-8 w-8 items-center justify-center rounded-full bg-[var(--apple-fill)] text-[var(--ink-secondary)] hover:bg-[var(--apple-fill-hover)] hover:text-[var(--ink-primary)] transition-colors"
            >
              {showAuthorityPanel ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
            </button>
          </div>
        </div>

        {showAuthorityPanel && activePanelTab === 'rubric' && (
          <div className="space-y-5 pt-1">
            {/* Subject Switch + Band Pills */}
            <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--apple-border)] pt-4">
              <div className="inline-flex rounded-full bg-[var(--apple-bg)] p-1 border border-[var(--apple-border)]">
                <button
                  type="button"
                  onClick={() => setRubricSubject('writing')}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                    rubricSubject === 'writing'
                      ? 'bg-[var(--apple-blue)] text-white'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  写作阅卷标准（15%）
                </button>
                <button
                  type="button"
                  onClick={() => setRubricSubject('translation')}
                  className={`rounded-full px-3 py-1 text-xs font-semibold transition-colors ${
                    rubricSubject === 'translation'
                      ? 'bg-[var(--apple-blue)] text-white'
                      : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                  }`}
                >
                  翻译阅卷标准（15%）
                </button>
              </div>

              <div className="flex flex-wrap items-center gap-1.5">
                {OFFICIAL_RUBRIC_BANDS.map((band) => {
                  const isSelected = band.band === selectedBand;
                  const styles = getTierStyles(band.tier);
                  return (
                    <button
                      key={band.band}
                      type="button"
                      onClick={() => setSelectedBand(band.band)}
                      className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold tabular-nums transition-all ${
                        isSelected
                          ? `${styles.badge} ring-1 ring-current/25`
                          : 'bg-[var(--apple-bg)] text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
                      }`}
                    >
                      <span className={`h-1.5 w-1.5 rounded-full ${styles.dot}`} />
                      {band.band}分档
                    </button>
                  );
                })}
              </div>
            </div>

            {/* Selected Band Spotlight */}
            {(() => {
              const styles = getTierStyles(activeRubricBand.tier);
              const criteria =
                rubricSubject === 'writing'
                  ? activeRubricBand.writingCriteria
                  : activeRubricBand.translationCriteria;
              return (
                <div className={`rounded-2xl border ${styles.ring} bg-[var(--apple-bg)] p-5 space-y-3`}>
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-center gap-2.5">
                      <span className={`rounded-full px-3 py-1 text-xs font-semibold ${styles.badge}`}>
                        {activeRubricBand.label}
                      </span>
                      <span className="text-xs font-medium tabular-nums text-[var(--ink-secondary)]">
                        原始分 {activeRubricBand.scoreRange}
                      </span>
                    </div>
                    <span className="text-xs font-semibold tabular-nums text-[var(--ink-primary)]">
                      折合报道分：{activeRubricBand.reportedRange}
                    </span>
                  </div>

                  <p className="text-sm leading-relaxed text-[var(--ink-primary)]">{criteria}</p>

                  <div className="flex items-start gap-2 rounded-xl bg-[var(--apple-card)] px-3.5 py-2.5 border border-[var(--apple-border)]">
                    <Sparkles className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[var(--apple-blue)]" />
                    <p className="text-xs leading-relaxed text-[var(--ink-secondary)]">
                      <span className="font-semibold text-[var(--ink-primary)]">档位分水岭：</span>
                      {activeRubricBand.keyDifferentiator}
                    </p>
                  </div>
                </div>
              );
            })()}

            {/* Compact 5-Band Overview Strip */}
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-5">
              {OFFICIAL_RUBRIC_BANDS.map((band) => {
                const styles = getTierStyles(band.tier);
                const isSelected = band.band === selectedBand;
                return (
                  <button
                    key={band.band}
                    type="button"
                    onClick={() => setSelectedBand(band.band)}
                    className={`rounded-2xl border p-3.5 text-left transition-all ${
                      isSelected
                        ? `${styles.ring} bg-[var(--apple-card)] shadow-sm`
                        : 'border-[var(--apple-border)] bg-[var(--apple-bg)]/60 hover:bg-[var(--apple-bg)]'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1">
                      <span className={`rounded-full px-2 py-0.5 text-[11px] font-semibold tabular-nums ${styles.badge}`}>
                        {band.band} 分
                      </span>
                      <span className="text-[11px] tabular-nums text-[var(--ink-tertiary)]">
                        {band.reportedRange}
                      </span>
                    </div>
                    <p className="mt-2 text-xs font-semibold text-[var(--ink-primary)]">
                      {band.label.replace(`${band.band}分 · `, '')}
                    </p>
                    <p className="mt-1 line-clamp-2 text-[11px] leading-relaxed text-[var(--ink-secondary)]">
                      {rubricSubject === 'writing' ? band.writingCriteria : band.translationCriteria}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* 8 -> 11+ Jump Guide */}
            <div className="rounded-2xl bg-[var(--apple-blue-soft)]/60 border border-[var(--apple-blue)]/15 p-5 space-y-3.5">
              <div className="flex flex-wrap items-center justify-between gap-2">
                <div className="flex items-center gap-2">
                  <span className="inline-flex h-6 w-6 items-center justify-center rounded-full bg-[var(--apple-blue)] text-white">
                    <ArrowRight className="h-3.5 w-3.5" />
                  </span>
                  <h3 className="text-sm font-semibold text-[var(--ink-primary)]">
                    怎么从 8 分保底档跃迁到 11–14 分高分档？
                  </h3>
                </div>
                <span className="text-[11px] font-medium text-[var(--apple-blue)]">
                  单科 +21 报道分 · 写作翻译合计 +42 分
                </span>
              </div>

              <div className="grid gap-3 md:grid-cols-2">
                {BAND_8_TO_11_UPGRADES.map((item) => (
                  <div
                    key={item.dimension}
                    className="rounded-xl bg-[var(--apple-card)] border border-[var(--apple-border)] p-3.5 space-y-2"
                  >
                    <div className="text-xs font-semibold text-[var(--ink-primary)]">
                      {item.dimension}
                    </div>
                    <div className="space-y-1.5 text-xs leading-relaxed">
                      <p className="text-[var(--ink-secondary)]">
                        <span className="mr-1.5 inline-block rounded bg-[var(--status-amber-soft)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--status-amber)]">
                          8分常见
                        </span>
                        {item.band8Typical}
                      </p>
                      <p className="text-[var(--ink-primary)]">
                        <span className="mr-1.5 inline-block rounded bg-[var(--status-green-soft)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--status-green)]">
                          11+ 突破
                        </span>
                        {item.band11PlusUpgrade}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {showAuthorityPanel && activePanelTab === 'literature' && (
          <div className="space-y-5 border-t border-[var(--apple-border)] pt-4">
            {/* Category Filter Pills */}
            <div className="flex flex-wrap items-center gap-2">
              <button
                type="button"
                onClick={() => setLitCategory('all')}
                className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                  litCategory === 'all'
                    ? 'bg-[var(--apple-blue)] text-white'
                    : 'bg-[var(--apple-fill)] text-[var(--ink-primary)] hover:bg-[var(--apple-fill-hover)]'
                }`}
              >
                全部资料库（10）
              </button>
              {AUTHORITATIVE_LITERATURE.map((group) => (
                <button
                  key={group.id}
                  type="button"
                  onClick={() => setLitCategory(group.id)}
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                    litCategory === group.id
                      ? 'bg-[var(--apple-blue)] text-white'
                      : 'bg-[var(--apple-fill)] text-[var(--ink-primary)] hover:bg-[var(--apple-fill-hover)]'
                  }`}
                >
                  {group.title}（{group.items.length}）
                </button>
              ))}
            </div>

            {/* Categorized Cards */}
            <div className="space-y-5">
              {visibleLiteratureGroups.map((group) => (
                <div key={group.id} className="space-y-3">
                  <div className="flex flex-wrap items-baseline justify-between gap-2">
                    <div className="flex items-center gap-2">
                      {getCategoryIcon(group.id)}
                      <h3 className="text-sm font-semibold text-[var(--ink-primary)]">
                        {group.title}
                      </h3>
                    </div>
                    <p className="text-xs text-[var(--ink-tertiary)]">{group.subtitle}</p>
                  </div>

                  <div className="grid gap-3 md:grid-cols-2 lg:grid-cols-3">
                    {group.items.map((item) => (
                      <a
                        key={item.id}
                        href={item.url}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex flex-col justify-between rounded-2xl border border-[var(--apple-border)] bg-[var(--apple-bg)] p-4 transition-all hover:-translate-y-0.5 hover:border-[var(--apple-blue)]/40 hover:bg-[var(--apple-card)]"
                      >
                        <div className="space-y-2">
                          <div className="flex items-center justify-between gap-2">
                            <span className="rounded-full bg-[var(--apple-blue-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--apple-blue)]">
                              {item.badge}
                            </span>
                            <ExternalLink className="h-3.5 w-3.5 text-[var(--ink-tertiary)] group-hover:text-[var(--apple-blue)] transition-colors" />
                          </div>
                          <h4 className="text-[14px] font-semibold text-[var(--ink-primary)] group-hover:text-[var(--apple-blue)] transition-colors">
                            {item.title}
                          </h4>
                          <p className="text-xs leading-relaxed text-[var(--ink-secondary)]">
                            {item.summary}
                          </p>
                        </div>

                        <div className="mt-3 pt-2.5 border-t border-[var(--apple-border)] space-y-1">
                          <p className="text-[11px] leading-relaxed text-[var(--ink-secondary)]">
                            <span className="font-semibold text-[var(--ink-primary)]">用法：</span>
                            {item.usageTip}
                          </p>
                          <p className="text-[11px] font-medium text-[var(--ink-tertiary)]">
                            {item.domain}
                          </p>
                        </div>
                      </a>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </section>

      {/* 2018-2026 CET-4 Archive Table */}
      <section className="apple-card rounded-3xl p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-[var(--ink-primary)]">
              2018–2026 四级历年真题考次清单
            </h2>
            <p className="text-xs text-[var(--ink-secondary)]">
              共 {CET4_RESOURCE_ROWS.length} 个考次 · 同步自 0609x/CET46-Resources 仓库目录与懒笔记在线解析
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-[var(--ink-tertiary)]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="搜考次如 2025.06 / 2019..."
                className="rounded-full border border-[var(--apple-border)] bg-[var(--apple-bg)] pl-8 pr-4 py-1.5 text-xs text-[var(--ink-primary)] focus:border-[var(--apple-blue)] focus:outline-none"
              />
            </div>

            <button
              type="button"
              onClick={() => setOnlyAudio((v) => !v)}
              className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition-colors ${
                onlyAudio
                  ? 'bg-[var(--apple-blue)] text-white'
                  : 'bg-[var(--apple-fill)] text-[var(--ink-primary)]'
              }`}
            >
              仅看含听力音频
            </button>
          </div>
        </div>

        <div className="overflow-x-auto rounded-2xl bg-[var(--apple-bg)]">
          <table className="w-full text-left text-sm">
            <thead className="text-xs text-[var(--ink-secondary)] border-b border-[var(--apple-border)]">
              <tr>
                <th className="px-4 py-3 font-semibold">考次</th>
                <th className="px-4 py-3 font-semibold">PDF</th>
                <th className="px-4 py-3 font-semibold">解析</th>
                <th className="px-4 py-3 font-semibold">音频</th>
                <th className="px-4 py-3 font-semibold">说明</th>
                <th className="px-4 py-3 font-semibold text-right">直达</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-[var(--apple-border)]">
              {filteredRows.map((row) => (
                <tr key={row.session}>
                  <td className="px-4 py-3 font-semibold tabular-nums text-[var(--ink-primary)]">
                    {row.session}
                  </td>
                  <td className="px-4 py-3 tabular-nums text-[var(--ink-secondary)]">{row.pdfCount}</td>
                  <td className="px-4 py-3 tabular-nums text-[var(--ink-secondary)]">{row.answerCount}</td>
                  <td className="px-4 py-3 tabular-nums">
                    {row.audioCount > 0 ? (
                      <span className="rounded-full bg-[var(--status-green-soft)] px-2.5 py-0.5 text-xs font-semibold text-[var(--status-green)]">
                        {row.audioCount} 个
                      </span>
                    ) : (
                      <span className="text-[var(--ink-tertiary)]">0</span>
                    )}
                  </td>
                  <td className="px-4 py-3 text-xs text-[var(--ink-secondary)]">
                    {row.highlight || '—'}
                  </td>
                  <td className="px-4 py-3 text-right whitespace-nowrap text-xs font-medium space-x-3">
                    <a
                      href={row.githubPath}
                      target="_blank"
                      rel="noreferrer"
                      className="text-[var(--apple-blue)] hover:underline"
                    >
                      GitHub
                    </a>
                    {row.lazynoteSlug && (
                      <a
                        href={row.lazynoteSlug}
                        target="_blank"
                        rel="noreferrer"
                        className="text-[var(--status-amber)] hover:underline"
                      >
                        懒笔记
                      </a>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {/* External Curated Guides */}
      <section className="space-y-3">
        <div className="px-1">
          <h3 className="text-sm font-semibold text-[var(--ink-primary)]">考前高频专题直达</h3>
          <p className="text-xs text-[var(--ink-secondary)]">
            直接打开 2024–2026 写作翻译笔记、最新参考答案与听力原文合集
          </p>
        </div>
        <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {CURATED_EXTERNAL_GUIDES.map((guide) => (
            <a
              key={guide.title}
              href={guide.url}
              target="_blank"
              rel="noreferrer"
              className="apple-card group flex flex-col justify-between rounded-2xl p-5 transition-transform hover:-translate-y-0.5"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="rounded-full bg-[var(--apple-blue-soft)] px-2.5 py-0.5 text-[11px] font-semibold text-[var(--apple-blue)]">
                    {guide.tag}
                  </span>
                  <ExternalLink className="h-4 w-4 text-[var(--ink-tertiary)] group-hover:text-[var(--apple-blue)] transition-colors" />
                </div>
                <h4 className="mt-3 text-[15px] font-semibold text-[var(--ink-primary)] group-hover:text-[var(--apple-blue)] transition-colors">
                  {guide.title}
                </h4>
                <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                  {guide.desc}
                </p>
              </div>
            </a>
          ))}
        </div>
      </section>

      {/* Collapsible CET-6 Section */}
      <section className="apple-card rounded-3xl p-5">
        <button
          type="button"
          onClick={() => setShowCet6((v) => !v)}
          className="flex w-full items-center justify-between text-left text-sm font-semibold text-[var(--ink-primary)]"
        >
          <span>考完四级后直通六级资源区（2013–2026 真题与笔记）</span>
          {showCet6 ? <ChevronUp className="h-4 w-4" /> : <ChevronDown className="h-4 w-4" />}
        </button>

        {showCet6 && (
          <div className="mt-4 grid gap-2.5 sm:grid-cols-2 lg:grid-cols-4 pt-4 border-t border-[var(--apple-border)]">
            {CET6_QUICK_LINKS.map((link) => (
              <a
                key={link.title}
                href={link.url}
                target="_blank"
                rel="noreferrer"
                className="flex items-center justify-between rounded-xl bg-[var(--apple-bg)] px-3.5 py-2.5 text-xs font-medium text-[var(--apple-blue)] hover:bg-[var(--apple-blue-soft)] transition-colors"
              >
                <span>{link.title}</span>
                <ExternalLink className="h-3.5 w-3.5 shrink-0" />
              </a>
            ))}
          </div>
        )}
      </section>
    </div>
  );
}

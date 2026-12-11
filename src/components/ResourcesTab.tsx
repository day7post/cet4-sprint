import { useMemo, useState } from 'react';
import { ChevronDown, ChevronUp, ExternalLink, Search } from 'lucide-react';
import {
  CET4_RESOURCE_ROWS,
  CET6_QUICK_LINKS,
  CURATED_EXTERNAL_GUIDES,
} from '../data/resourcesData';

export function ResourcesTab() {
  const [query, setQuery] = useState('');
  const [onlyAudio, setOnlyAudio] = useState(false);
  const [showCet6, setShowCet6] = useState(false);

  const filteredRows = useMemo(() => {
    return CET4_RESOURCE_ROWS.filter((row) => {
      if (onlyAudio && row.audioCount === 0) return false;
      if (
        query.trim() &&
        !row.session.includes(query.trim()) &&
        !(row.highlight || '').includes(query.trim())
      ) {
        return false;
      }
      return true;
    });
  }, [query, onlyAudio]);

  return (
    <div className="space-y-6">
      {/* External Curated Guides */}
      <section className="grid gap-4 md:grid-cols-2 lg:grid-cols-3">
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
              <h2 className="mt-3 text-[15px] font-semibold text-[var(--ink-primary)] group-hover:text-[var(--apple-blue)] transition-colors">
                {guide.title}
              </h2>
              <p className="mt-1.5 text-xs leading-relaxed text-[var(--ink-secondary)]">
                {guide.desc}
              </p>
            </div>
          </a>
        ))}
      </section>

      {/* 2020-2026 CET-4 Archive Table */}
      <section className="apple-card rounded-3xl p-6 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-lg font-semibold text-[var(--ink-primary)]">
              2020–2026 四级历年真题考次清单
            </h2>
            <p className="text-xs text-[var(--ink-secondary)]">
              同步自 0609x/CET46-Resources 仓库目录与懒笔记在线解析
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            <div className="relative">
              <Search className="absolute left-3 top-2.5 h-3.5 w-3.5 text-[var(--ink-tertiary)]" />
              <input
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="搜考次如 2025.06..."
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

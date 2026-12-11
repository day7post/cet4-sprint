import type { PracticeSubTab } from '../types/cet4';
import type { MistakeItem } from '../utils/mistakeStore';
import type { WritingIssueBrief } from '../utils/roundMetrics';
import { ListeningTab } from './ListeningTab';
import { ReadingTab } from './ReadingTab';
import { TranslationTab } from './TranslationTab';
import { WritingTab } from './WritingTab';

interface PracticeTabProps {
  subTab: PracticeSubTab;
  onSelectSubTab: (next: PracticeSubTab) => void;
  writingTarget: { templateId?: string; promptId?: string };
  injectedSentence?: { text: string; nonce: number } | null;
  translationDrillId?: string;
  onSaveWord: (word: string, meaning: string, source: string) => void;
  onRecordMistakes: (items: MistakeItem[]) => void;
  onReportWritingMetric?: (data: {
    latestScore: number;
    wordCount: number;
    errorCount: number;
    topIssues: WritingIssueBrief[];
  }) => void;
  onReportReadingMetric?: (correct: number, total: number) => void;
  onReportListeningMetric?: (correct: number, total: number) => void;
  onReportTranslationMetric?: (drillId: string) => void;
}

const SUB_TABS: Array<{ id: PracticeSubTab; label: string; guide: string }> = [
  {
    id: 'writing',
    label: '写作冲刺',
    guide: '怎么拿高分：先用“挖空默写”背熟 2 套万能模板，再卡表 30 分钟默写 1 篇 140–160 词押题作文。',
  },
  {
    id: 'translation',
    label: '翻译冲刺',
    guide: '怎么拿高分：过一遍高频主题热词和 5 条降级口诀，遇长难句拆主干、保语法零硬伤。',
  },
  {
    id: 'listening',
    label: '听力冲刺',
    guide: '怎么拿高分：先记 6 条抢分铁律，再用盲听训练“预读划词 + 视听一致 + 转折重听”，也可拖入真题 MP3。',
  },
  {
    id: 'reading',
    label: '阅读冲刺',
    guide: '怎么拿高分：按「仔细阅读 14.2分 → 长篇匹配 7.1分 → 选词填空 3.55分」顺序刷，双击生词自动收藏。',
  },
];

export function PracticeTab({
  subTab,
  onSelectSubTab,
  writingTarget,
  injectedSentence,
  translationDrillId,
  onSaveWord,
  onRecordMistakes,
  onReportWritingMetric,
  onReportReadingMetric,
  onReportListeningMetric,
  onReportTranslationMetric,
}: PracticeTabProps) {
  const currentMeta = SUB_TABS.find((t) => t.id === subTab) || SUB_TABS[0];

  return (
    <div className="space-y-6">
      {/* Studio Header + Segmented Switch */}
      <section className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between pt-2">
        <div className="space-y-1.5">
          <h1 className="text-2xl sm:text-3xl font-semibold tracking-tight text-[var(--ink-primary)]">
            专项提分工作台
          </h1>
          <p className="text-sm text-[var(--ink-secondary)]">{currentMeta.guide}</p>
        </div>

        <div className="inline-flex rounded-xl bg-[var(--apple-fill)] p-1 shrink-0 self-start sm:self-auto">
          {SUB_TABS.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectSubTab(item.id)}
              className={`rounded-lg px-3.5 py-1.5 text-xs sm:text-[13px] font-medium transition-all ${
                subTab === item.id
                  ? 'bg-[var(--apple-card)] text-[var(--ink-primary)] shadow-xs'
                  : 'text-[var(--ink-secondary)] hover:text-[var(--ink-primary)]'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </section>

      {subTab === 'writing' && (
        <WritingTab
          externalTemplateId={writingTarget.templateId}
          externalPromptId={writingTarget.promptId}
          injectedSentence={injectedSentence}
          onReportWritingMetric={onReportWritingMetric}
        />
      )}
      {subTab === 'translation' && (
        <TranslationTab
          externalDrillId={translationDrillId}
          onSaveWord={onSaveWord}
          onReportTranslationMetric={onReportTranslationMetric}
        />
      )}
      {subTab === 'listening' && (
        <ListeningTab
          onRecordMistakes={onRecordMistakes}
          onReportListeningMetric={onReportListeningMetric}
        />
      )}
      {subTab === 'reading' && (
        <ReadingTab
          onSaveWord={onSaveWord}
          onRecordMistakes={onRecordMistakes}
          onReportReadingMetric={onReportReadingMetric}
        />
      )}
    </div>
  );
}
